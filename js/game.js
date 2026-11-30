/* ============================================================
   꼭꼭 숨어라! — 게임 진행 · 카메라 · 입력 · 화면
   ============================================================ */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const canvas = $('#view'), ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let INSET_B = 140, INSET_T = 72;
  const MAXZ = 3.4, HINTS = 3, MISS_SEC = 5, HINT_SEC = 10;
  let vw = 0, vh = 0, dpr = 1, minZ = 0.2;
  let scene = null, cache = null, cacheS = 1;
  const cam = { x: 0, y: 0, z: 1 };
  let mode = 'title';
  const st = { theme: null, t0: 0, pausedMs: 0, hiddenAt: 0, penalty: 0, misses: 0, hints: HINTS, hintsUsed: 0, done: false, final: 0 };
  let marks = [], confetti = [], hint = null, camAnim = null, dirty = true;
  let lens = false; const mouse = { x: 0, y: 0, inside: false };

  /* ---------- 저장 ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('kkok.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('kkok.' + k, JSON.stringify(v)); } catch (e) { /* 저장 불가 환경은 무시 */ } },
    del(k) { try { localStorage.removeItem('kkok.' + k); } catch (e) { /* 무시 */ } },
  };

  /* ---------- 이어하기 저장 ----------
     스테이지마다 한 칸(kkok.save.<id>). 그림은 seed 로 똑같이 다시 만들고, 찾은 것·본 이야기·시간·보던 자리만 얹는다.
     편집기에서 배치를 바꿔 그림이 달라졌으면(sig 불일치) 저장을 버리고 새로 시작한다. */
  const sceneSig = sc => sc.targets.map(t => t.id + ':' + Math.round(t.ent.bx0) + ':' + Math.round(t.ent.by0)).join(',')
    + '|' + (sc.stories || []).length + '|' + sc.ents.length;
  function saveProgress() {
    if (mode !== 'play' || !scene || !st.theme || !st.sig) return;
    const idx = (list, ok) => list.map((x, i) => ok(x) ? i : -1).filter(i => i >= 0);
    store.set('save.' + st.theme.id, {
      v: 1, seed: st.seed, sig: st.sig, at: Date.now(), time: elapsed(), done: st.done,
      misses: st.misses, hints: st.hints, hintsUsed: st.hintsUsed,
      found: scene.targets.filter(t => t.found).map(t => t.id), total: scene.targets.length,
      seen: idx(scene.stories || [], s => s.seen), stories: (scene.stories || []).length,
      checked: idx(scene.ents, e => e.checked),
      cam: { x: cam.x, y: cam.y, z: cam.z },
    });
    store.set('save.last', st.theme.id);
  }
  const loadSave = th => { const s = store.get('save.' + th.id, null); return s && s.v === 1 && Array.isArray(s.found) ? s : null; };
  function clearSave(th) { store.del('save.' + th.id); if (store.get('save.last', '') === th.id) store.del('save.last'); }
  let soundOn = store.get('sound', true);
  const music = $('#picnicMusic');
  music.volume = 0.32;
  function syncMusic() {
    if (soundOn && mode === 'play' && st.theme?.id === 'picnic' && (!st.done || st.browse) && !document.hidden) {
      if (music.paused) music.play().catch(() => { /* Browser may require another user gesture. */ });
    } else music.pause();
  }

  /* ---------- 소리 ---------- */
  let ac = null;
  function initAudio() {
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = null; } }
    if (ac && ac.state === 'suspended') ac.resume();
  }
  function tone(freq, at, dur, type, vol) {
    if (!soundOn || !ac) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
    o.type = type || 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.16, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.03);
  }
  const sfx = {
    found() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.07, 0.22)); },
    miss() { tone(300, 0, 0.1, 'sine', 0.06); tone(240, 0.07, 0.12, 'sine', 0.05); },
    hint() { tone(880, 0, 0.18, 'sine'); tone(1320, 0.1, 0.3, 'sine'); },
    story() { tone(784, 0, 0.14, 'sine', 0.1); tone(1047, 0.08, 0.2, 'sine', 0.1); },
    series() { [659, 784, 988, 1319].forEach((f, i) => tone(f, i * 0.09, 0.28, 'sine')); },
    win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.3)); },
  };

  /* ---------- 카메라 ---------- */
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const wasFit = Math.abs(cam.z - minZ) < .0001;
    vw = canvas.clientWidth; vh = canvas.clientHeight;
    if (mode === 'play') {
      const tray = $('#tray');
      INSET_B = getComputedStyle(tray).display === 'grid' ? 14 : tray.offsetHeight + 28;
      INSET_T = Math.ceil($('#hud').getBoundingClientRect().bottom) + 10;
    }
    canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
    if (scene) { calcMinZ(); if (mode === 'play') { cam.z = wasFit ? minZ : clamp(cam.z, minZ, MAXZ); clampCam(); } }
    dirty = true;
  }
  function calcMinZ() {
    minZ = Math.max(0.06, Math.min((vw - 24) / (scene.W + 40), (vh - INSET_T - INSET_B) / (scene.H + 40)));
  }
  function clampCam() {
    const z = cam.z, hw = vw / 2 / z, top = (vh / 2 - INSET_T) / z, bot = (vh / 2 - INSET_B) / z, m = 40;
    if (scene.W + 2 * m <= 2 * hw) cam.x = scene.W / 2; else cam.x = clamp(cam.x, hw - m, scene.W + m - hw);
    if (scene.H + 2 * m <= top + bot) cam.y = scene.H / 2 - (bot - top) / 2; else cam.y = clamp(cam.y, top - m, scene.H + m - bot);
  }
  const s2w = (sx, sy) => ({ x: cam.x + (sx - vw / 2) / cam.z, y: cam.y + (sy - vh / 2) / cam.z });
  function zoomAt(sx, sy, f) {
    const w = s2w(sx, sy);
    cam.z = clamp(cam.z * f, minZ, MAXZ);
    cam.x = w.x - (sx - vw / 2) / cam.z; cam.y = w.y - (sy - vh / 2) / cam.z;
    clampCam(); camAnim = null; dirty = true;
  }
  function fit() { cam.z = minZ; cam.x = scene.W / 2; cam.y = scene.H / 2; clampCam(); camAnim = null; dirty = true; }
  function flyTo(x, y, z) { camAnim = { fx: cam.x, fy: cam.y, fz: cam.z, tx: x, ty: y, tz: clamp(z, minZ, MAXZ), t0: performance.now(), dur: 700 }; }

  /* ---------- 장면 캐시 ---------- */
  function setScene(sc) {
    scene = sc; cache = null;
    cacheS = Math.min(1.5, Math.sqrt(11e6 / (sc.W * sc.H)));
    const c = document.createElement('canvas');
    c.width = Math.round(sc.W * cacheS); c.height = Math.round(sc.H * cacheS);
    const cc = c.getContext('2d'); cc.scale(cacheS, cacheS);
    sc.paint(cc, { x0: 0, y0: 0, x1: sc.W, y1: sc.H });
    cache = c; calcMinZ(); dirty = true;
  }

  /* ---------- 그리기 ---------- */
  let currentAirFrame = -1;
  function render(now) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = scene?.theme.id === 'picnic' ? '#304b3d' : '#263050'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!scene) return;
    const z = cam.z, ox = vw / 2 - cam.x * z, oy = vh / 2 - cam.y * z;
    ctx.setTransform(dpr * z, 0, 0, dpr * z, dpr * ox, dpr * oy);
    ctx.fillStyle = 'rgba(10,12,30,.35)'; ctx.fillRect(-8, -4, scene.W + 32, scene.H + 32);
    ctx.fillStyle = '#fffaf0'; ctx.fillRect(-16, -16, scene.W + 32, scene.H + 32);
    if (cache && z * dpr <= cacheS * 1.12) {
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(cache, 0, 0, scene.W, scene.H);
      paintPicnicCorners(ctx, scene, currentAirFrame);
      /* 캐시 그림 위에서는 폴짝 뛰는 친구 둘레만 다시 그린다 */
      for (const e of pokes) {
        const h = e.by1 - e.by0, x0 = e.bx0 - 12, y0 = e.by0 - h * .16 * (e.pokePower || 1) - 12, x1 = e.bx1 + 12, y1 = e.by1 + 6;
        ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
        scene.paint(ctx, { x0, y0, x1, y1 }, currentAirFrame); ctx.restore();
      }
    } else scene.paint(ctx, { x0: -ox / z, y0: -oy / z, x1: (vw - ox) / z, y1: (vh - oy) / z }, currentAirFrame);
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.strokeRect(0, 0, scene.W, scene.H);
    if (mode === 'play') {
      drawPicnicAir(ctx, scene, currentAirFrame);
      drawOverlays(now, z);
      if (lens && mouse.inside) drawLens();
    }
    drawConfetti();
    if (pokes.length) { pokes = pokes.filter(e => now - e.pokeAt < POKE_MS + 40); dirty = true; }
    placeBubble();
  }

  /* ---------- 눌렀을 때 반응: 폴짝, 떠오르는 기호, 말풍선 ---------- */
  let pokes = [], emotes = [];
  function poke(e, power = 1) {
    if (reduceMotion || !entAlive(e)) return;
    e.pokeAt = performance.now(); e.pokePower = power;
    if (!pokes.includes(e)) pokes.push(e);
    dirty = true;
  }
  function emote(e, kind) {
    if (reduceMotion) return;
    emotes.push({ x: (e.bx0 + e.bx1) / 2, y: e.by0, kind, t0: performance.now(), lean: Math.random() - .5 });
    dirty = true;
  }
  const emoteOf = e => ['heart', 'heart', 'note', 'spark'][Math.abs(Math.round(e.bx0 * 3 + e.by0)) % 4];
  function drawEmotes(now, z) {
    emotes = emotes.filter(m => now - m.t0 < 1150);
    for (const m of emotes) {
      const k = (now - m.t0) / 1150, s = clamp(11 / z, 5, 16) * (k < .18 ? .4 + .6 * easeOut(k / .18) : 1);
      ctx.save();
      ctx.translate(m.x + m.lean * s * 2.2 * k + Math.sin(k * 7) * s * .25, m.y - s * (.7 + 2.6 * easeOut(k)));
      ctx.rotate(m.lean * .5); ctx.scale(s, s); ctx.globalAlpha = k > .7 ? (1 - k) / .3 : 1;
      ctx.lineWidth = .22; ctx.lineJoin = 'round'; ctx.strokeStyle = '#fffdf5';
      ctx.beginPath();
      if (m.kind === 'heart') {
        ctx.moveTo(0, .85); ctx.bezierCurveTo(-1.5, -.2, -1.1, -1.25, 0, -.45); ctx.bezierCurveTo(1.1, -1.25, 1.5, -.2, 0, .85);
        ctx.fillStyle = '#f2708a';
      } else if (m.kind === 'note') {
        ctx.ellipse(-.35, .6, .5, .38, -.4, 0, TAU); ctx.rect(.02, -1, .2, 1.6);
        ctx.moveTo(.02, -1); ctx.quadraticCurveTo(.9, -.9, .95, -.1); ctx.quadraticCurveTo(.7, -.6, .22, -.55); ctx.closePath();
        ctx.fillStyle = '#5d7fbf';
      } else {
        for (let i = 0; i < 8; i++) { const a = i * TAU / 8 - TAU / 4, r = i % 2 ? .38 : 1; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        ctx.closePath(); ctx.fillStyle = '#f3b83a';
      }
      ctx.stroke(); ctx.fill(); ctx.restore();
      dirty = true;
    }
  }
  /* 말풍선은 말하는 친구 머리 위에 붙어서 그림을 움직여도 따라간다 */
  const bubble = el('div', 'bubble'); bubble.append(el('b'), el('span')); document.body.appendChild(bubble);
  let bubbleEnt = null, bubbleTimer = 0;
  function say(e, text, ms, title) {
    clearTimeout(toastTimer); $('#toast').classList.remove('show');
    bubble.firstChild.textContent = title || ''; bubble.lastChild.textContent = text;
    bubbleEnt = e; bubble.classList.remove('show'); void bubble.offsetWidth; bubble.classList.add('show');
    clearTimeout(bubbleTimer); bubbleTimer = setTimeout(hushBubble, ms);
    placeBubble();
  }
  function hushBubble() { clearTimeout(bubbleTimer); bubbleEnt = null; bubble.classList.remove('show'); }
  function placeBubble() {
    const e = bubbleEnt; if (!e) return;
    const box = canvas.getBoundingClientRect(), w = bubble.offsetWidth, h = bubble.offsetHeight;
    const sx = box.left + ((e.bx0 + e.bx1) / 2 - cam.x) * cam.z + vw / 2;
    const top = box.top + (e.by0 - cam.y) * cam.z + vh / 2, bottom = box.top + (e.by1 - cam.y) * cam.z + vh / 2;
    const left = clamp(sx - w / 2, 8, Math.max(8, window.innerWidth - w - 8));
    const below = top - h - 14 < INSET_T;
    bubble.classList.toggle('below', below);
    bubble.style.left = left + 'px'; bubble.style.top = (below ? bottom + 14 : top - h - 14) + 'px';
    bubble.style.setProperty('--tail', clamp(sx - left, 18, w - 18) + 'px');
  }
  const effectImages = {};
  for (const name of ['hint-ring', 'found-ring', 'miss-mark', 'lens-rim', 'confetti']) {
    const image = new Image();
    image.onload = () => { effectImages[name] = image; dirty = true; };
    image.src = 'assets/ui/effects/' + name + '.svg' + (name === 'found-ring' ? '?v=2' : '');
  }
  function drawEffect(name, x, y, radius) {
    const image = effectImages[name];
    if (image) ctx.drawImage(image, x - radius, y - radius, radius * 2, radius * 2);
  }
  const easeOut = k => 1 - Math.pow(1 - k, 3);
  function drawOverlays(now, z) {
    ctx.lineCap = 'round';
    if (hint) {
      if (now - hint.t0 > hint.dur || hint.target.found) hint = null;
      else {
        const r = hint.r * (1 + Math.sin(now / 220) * 0.035);
        ctx.save();
        ctx.translate(hint.x, hint.y);
        ctx.rotate(now / 2400);
        drawEffect('hint-ring', 0, 0, r);
        ctx.restore();
        dirty = true;
      }
    }
    for (const t of scene.targets) {
      if (!t.found) continue;
      const e = t.ent, cx = (e.bx0 + e.bx1) / 2, cy = (e.by0 + e.by1) / 2;
      let r = Math.max(e.bx1 - e.bx0, e.by1 - e.by0) / 2 + 8;
      const age = (now - t.foundAt) / 450;
      if (age < 1) { r *= 1 + (1 - easeOut(age)) * 1.8; dirty = true; }
      drawEffect('found-ring', cx, cy, r * 1.08);
    }
    /* 찾아보기에서 이미 센 친구에게 작은 체크 표시 */
    for (const e of new Set((scene.quests || []).flatMap(q => q.ents))) {
      if (!e.checked) continue;
      const r = clamp(9 / z, 5, 15), x = e.bx1 - r * 0.7, y = e.by0 + r * 0.7;
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = '#40664d'; ctx.fill();
      ctx.lineWidth = r * 0.22; ctx.strokeStyle = '#f5e9c9'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - r * 0.45, y); ctx.lineTo(x - r * 0.1, y + r * 0.38); ctx.lineTo(x + r * 0.5, y - r * 0.38);
      ctx.lineWidth = r * 0.3; ctx.lineJoin = 'round'; ctx.stroke();
    }
    drawEmotes(now, z);
    marks = marks.filter(f => now - f.t0 < f.dur);
    for (const f of marks) {
      const s = 9 / z; ctx.globalAlpha = 1 - (now - f.t0) / f.dur;
      drawEffect('miss-mark', f.x, f.y, s * 1.3);
      ctx.globalAlpha = 1; dirty = true;
    }
  }
  function drawLens() {
    const R = Math.min(125, vw * 0.24), lz = clamp(cam.z * 2.3, 1.5, 5), w = s2w(mouse.x, mouse.y);
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.beginPath(); ctx.arc(mouse.x, mouse.y, R, 0, TAU); ctx.clip();
    ctx.fillStyle = scene?.theme.id === 'picnic' ? '#304b3d' : '#263050'; ctx.fillRect(mouse.x - R, mouse.y - R, 2 * R, 2 * R);
    ctx.setTransform(dpr * lz, 0, 0, dpr * lz, dpr * (mouse.x - w.x * lz), dpr * (mouse.y - w.y * lz));
    ctx.fillStyle = '#fffaf0'; ctx.fillRect(-16, -16, scene.W + 32, scene.H + 32);
    scene.paint(ctx, { x0: w.x - R / lz, y0: w.y - R / lz, x1: w.x + R / lz, y1: w.y + R / lz }, currentAirFrame);
    drawPicnicAir(ctx, scene, currentAirFrame);
    ctx.restore();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawEffect('lens-rim', mouse.x, mouse.y, R / .96);
  }
  function burst(sx, sy, n, spread) {
    if (reduceMotion) n = Math.ceil(n / 4);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU, v = (0.4 + Math.random()) * spread;
      confetti.push({ x: sx, y: sy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, r: Math.random() * TAU, vr: (Math.random() - 0.5) * 0.4, tile: i % 6, life: 60 + Math.random() * 50, w: 6 + Math.random() * 6 });
    }
    dirty = true;
  }
  function drawConfetti() {
    if (!confetti.length) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const p of confetti) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.22; p.vx *= 0.985; p.r += p.vr; p.life--;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.min(1, p.life / 20);
      if (effectImages.confetti) ctx.drawImage(effectImages.confetti, p.tile * 16, 0, 16, 8, -p.w / 2, -p.w / 4, p.w, p.w / 2);
      ctx.restore();
    }
    confetti = confetti.filter(p => p.life > 0 && p.y < vh + 30);
    dirty = true;
  }
  function frame(now) {
    if (mode === 'title' && scene) {
      const t = reduceMotion ? 0 : now / 1000;
      cam.z = Math.max(vw / (scene.W * 0.54), vh / (scene.H * 0.56));
      cam.x = scene.W / 2 + Math.cos(t * 0.045) * scene.W * 0.2; cam.y = scene.H / 2 + Math.sin(t * 0.06) * scene.H * 0.18;
      if (!reduceMotion) dirty = true;
    }
    if (camAnim) {
      const k = clamp((now - camAnim.t0) / camAnim.dur, 0, 1), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      cam.z = camAnim.fz * Math.pow(camAnim.tz / camAnim.fz, e);
      cam.x = camAnim.fx + (camAnim.tx - camAnim.fx) * e; cam.y = camAnim.fy + (camAnim.ty - camAnim.fy) * e;
      clampCam(); if (k >= 1) camAnim = null; dirty = true;
    }
    const nextAirFrame = mode === 'play' ? picnicAirFrame(scene, now) : -1;
    if (nextAirFrame !== currentAirFrame) { currentAirFrame = nextAirFrame; dirty = true; }
    if (dirty) { dirty = false; render(now); }
    requestAnimationFrame(frame);
  }

  /* ---------- 진행 ---------- */
  const fmt = s => { s = Math.max(0, Math.floor(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  /* 이야기 문장이 떠 있는 동안은 시계를 세지 않는다 */
  const reading = now => st.readFrom ? Math.max(0, Math.min(now, st.readTo) - st.readFrom) : 0;
  const elapsed = () => { const now = performance.now(); return st.done ? st.final : (now - st.t0 - st.pausedMs - reading(now)) / 1000 + st.penalty; };
  function stopReading() { st.pausedMs += reading(performance.now()); st.readFrom = st.readTo = 0; }
  function startReading(ms) { stopReading(); if (st.done) return; st.readFrom = performance.now(); st.readTo = st.readFrom + ms; }
  /* 별은 빠르기가 아니라 얼마나 구경했는지로 준다: 모두 찾기 1개, 이야기 절반 2개, 이야기 전부 3개 */
  function starsNow() {
    if (scene.targets.some(t => !t.found)) return 0;
    const s = scene.stories || [], n = s.filter(q => q.seen).length;
    return !s.length || n === s.length ? 3 : n * 2 >= s.length ? 2 : 1;
  }
  /* 예전 기록의 stars 는 시간 기준이라 이어받지 않고, look 값으로 새로 센다 */
  function saveBest() {
    const s = scene.stories || [], seen = s.filter(q => q.seen).length, stars = starsNow();
    const b = store.get('best.' + st.theme.id, null) || {};
    store.set('best.' + st.theme.id, { look: Math.max(b.look || 0, stars), t: b.t == null ? st.final : Math.min(b.t, st.final),
      seen: Math.max(b.seen || 0, seen), total: s.length });
    return stars > (b.look || 0);
  }
  function showStars(element, count) {
    element.replaceChildren();
    for (let i = 0; i < 3; i++) {
      const image = new Image();
      image.src = 'assets/ui/result/star-' + (i < count ? 'filled' : 'empty') + '.svg';
      image.alt = i === 0 ? '별 ' + count + '개' : '';
      element.appendChild(image);
    }
  }

  let toastTimer = 0;
  function toast(msg, duration = 2600, title) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show'); hushBubble();
    if (title) { const head = el('b', 'toast-title'); head.textContent = title; t.prepend(head); }
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), duration);
  }
  function updateHud() {
    if (mode !== 'play') return;
    $('#time').textContent = fmt(elapsed());
    $('#count').textContent = scene.targets.filter(t => t.found).length + ' / ' + scene.targets.length;
    $('#hintN').textContent = st.hints;
    $('#btnHint').disabled = st.hints <= 0 || st.done;
    const stories = scene.stories || [];
    $('#storyChip').classList.toggle('hidden', !stories.length);
    $('#storyN').textContent = stories.filter(s => s.seen).length + ' / ' + stories.length;
    $('#timeChip').classList.toggle('paused', !st.done && reading(performance.now()) > 0 && performance.now() < st.readTo);
  }
  function flashPenalty(sec) {
    const c = $('#timeChip'), p = $('#penalty');
    p.textContent = '+' + sec + '초'; c.classList.remove('penalty'); void c.offsetWidth; c.classList.add('penalty');
  }

  function portrait(def, group, size, src) {
    const image = el('img', 'portrait');
    image.src = src || 'assets/ui/portraits/' + group + '/' + def.id + '.png';
    image.alt = '';
    image.width = image.height = size;
    return image;
  }
  function buildTray() {
    const tray = $('#tray'); tray.innerHTML = '';
    for (const t of scene.targets) {
      const card = el('div', 'card'); card.dataset.id = t.id; card.title = t.desc;
      card.appendChild(portrait(t.def, 'tray', 68, 'assets/scenes/' + scene.theme.id + '/ui/tray/' + t.id + (scene.theme.id === 'picnic' ? '.png?v=picnic2' : '.png')));
      card.appendChild(el('div', 'nm', t.name));
      tray.appendChild(card);
    }
    tray.scrollLeft = 0; tray.scrollTop = 0;
  }
  /* 목록이 옆으로 더 이어지면 그쪽 가장자리를 흐리게 해 밀어 볼 수 있음을 알린다 */
  function syncTrayEdges() {
    const tray = $('#tray'), max = tray.scrollWidth - tray.clientWidth;
    tray.classList.toggle('more-l', tray.scrollLeft > 4);
    tray.classList.toggle('more-r', tray.scrollLeft < max - 4);
  }
  $('#tray').addEventListener('scroll', syncTrayEdges, { passive: true });
  window.addEventListener('resize', syncTrayEdges);

  /* fresh 가 아니면 저장된 판이 있을 때 그 판을 이어서 연다 */
  function startLevel(th, fresh) {
    if (!playableThemes.includes(th)) return;
    if (!th.build && !sceneImages[th.id]) {
      toast('피크닉 그림을 불러오지 못했어요. 새로고침해 주세요.');
      return;
    }
    initAudio();
    $('#loading').classList.remove('hidden');
    setTimeout(() => {
      const picnic = th.id === 'picnic' ? picnicEditor.readProject() : null;
      let save = fresh ? null : loadSave(th);
      const seed = save ? save.seed : (Math.random() * 2147483647) | 0;
      const sc = buildScene(th, seed, picnic?.zones, picnic?.look);
      const sig = sceneSig(sc), stale = !!save && save.sig !== sig;
      if (stale) save = null;
      setScene(sc);
      mode = 'play';
      document.body.classList.toggle('picnic-play', th.id === 'picnic');
      Object.assign(st, { theme: th, t0: performance.now(), pausedMs: 0, hiddenAt: 0, penalty: 0, misses: 0, hints: HINTS, hintsUsed: 0, done: false, final: 0, readFrom: 0, readTo: 0, browse: false, seed, sig });
      if (save) {
        for (const t of sc.targets) if (save.found.includes(t.id)) t.found = true;
        for (const i of save.seen || []) if (sc.stories?.[i]) sc.stories[i].seen = true;
        for (const i of save.checked || []) if (sc.ents[i]) sc.ents[i].checked = 1;
        const done = !!save.done && sc.targets.every(t => t.found);
        Object.assign(st, { t0: performance.now() - (save.time || 0) * 1000, misses: save.misses || 0, hints: save.hints ?? HINTS, hintsUsed: save.hintsUsed || 0,
          done, browse: done, final: done ? save.time || 0 : 0 });
      }
      $('#btnDone').classList.toggle('hidden', !st.done); $('#notebook').classList.add('hidden');
      sc.quests = buildQuests();
      music.currentTime = 0;
      syncMusic();
      marks = []; confetti = []; hint = null; emotes = []; pokes = []; hushBubble();
      buildTray();
      $('#tray').classList.remove('hidden'); INSET_B = $('#tray').offsetHeight + 28; calcMinZ();
      $('#lvName').textContent = th.name;
      $('#title').classList.add('hidden'); $('#result').classList.add('hidden');
      $('#hud').classList.remove('hidden'); $('#tray').classList.remove('hidden');
      $('#loading').classList.add('hidden');
      updateHud(); resize(); fit(); syncTrayEdges();
      if (save) {
        for (const t of sc.targets) if (t.found) document.querySelector('#tray .card[data-id="' + t.id + '"]')?.classList.add('found');
        if (save.cam) { cam.x = save.cam.x; cam.y = save.cam.y; cam.z = clamp(save.cam.z, minZ, MAXZ); clampCam(); dirty = true; }
        const left = sc.targets.filter(t => !t.found).length, more = (sc.stories || []).filter(s => !s.seen).length;
        toast(left ? '앞으로 ' + left + '가지 남았어요. 보던 자리에서 이어서 찾아보세요!' : '남은 이야기 ' + more + '개를 마저 구경해요. 다 봤으면 ‘마치기’를 눌러요.', 3600, '이어서 하기');
      } else toast((stale ? '그림 배치가 바뀌어 새 판으로 시작해요. ' : '') + '숨은 친구와 물건 ' + sc.targets.length + '가지를 모두 찾아보세요!');
      saveProgress();
    }, 60);
  }
  function toTitle() {
    saveProgress();
    mode = 'title'; camAnim = null; hint = null; marks = []; confetti = []; emotes = []; hushBubble();
    clearTimeout(toastTimer); $('#toast').classList.remove('show');
    syncMusic();
    $('#hud').classList.add('hidden'); $('#tray').classList.add('hidden'); $('#result').classList.add('hidden');
    $('#btnDone').classList.add('hidden'); $('#notebook').classList.add('hidden');
    $('#title').classList.remove('hidden');
    document.body.classList.remove('picnic-play'); resize();
    refreshBest(); dirty = true;
  }

  const STORY_MS = 5800;
  const seriesOf = story => story.chapter ? story.chapter.split(' · ')[0] : '';
  function seriesDone() {
    const groups = new Map();
    for (const s of scene.stories || []) { const k = seriesOf(s); if (k) groups.set(k, (groups.get(k) ?? true) && s.seen); }
    return { done: [...groups.values()].filter(Boolean).length, total: groups.size };
  }
  function readStory(story, sx, sy) {
    const stories = scene.stories, first = !story.seen;
    story.seen = true;
    const count = stories.filter(s => s.seen).length, series = seriesOf(story);
    let title = story.chapter || story.zone?.name || '그림 속 이야기';
    if (first) {
      burst(sx, sy, 10, 2);
      const best = store.get('stories.' + st.theme.id, 0);
      if (count > best) store.set('stories.' + st.theme.id, count);
      if (count === stories.length) {
        title = '이야기를 모두 모았어요! · ' + title;
        sfx.win(); for (let i = 0; i < 4; i++) setTimeout(() => burst(vw * (0.2 + i * 0.2), vh * 0.3, 22, 7), i * 130);
      } else if (series && stories.every(s => seriesOf(s) !== series || s.seen)) {
        title = '연작 완성! · ' + title;
        sfx.series(); burst(vw / 2, vh * 0.28, 36, 7);
      } else sfx.story();
      if (st.done) {
        newStar = saveBest() || newStar;
        if (count === stories.length) setTimeout(showResult, STORY_MS);
      }
    }
    startReading(STORY_MS);
    poke(story.ent, .6);
    toast(story.caption, STORY_MS, title);
    updateHud(); refreshNotebook(); saveProgress();
  }
  /* 찾는 대상이 아닌 친구나 소품을 눌렀을 때는 이름을 알려 준다 */
  function bystanderAt(p) {
    /* 겹쳐 있으면 누른 자리가 가운데에 가장 가까운 것을 고른다 */
    let e = null, bd = 1e9;
    for (const c of scene.ents) {
      const x = p.x - hammockShift(c.restingOn, currentAirFrame);
      if (c.landmark || c.isTarget || x < c.bx0 || x > c.bx1 || p.y < c.by0 || p.y > c.by1) continue;
      if (behindScenery(scene, c.depth, p.x, p.y)) continue;
      if (!c.tid && !/^(animals|props)\//.test(c.editObject?.art || '')) continue;
      const d = Math.hypot(x - (c.bx0 + c.bx1) / 2, p.y - (c.by0 + c.by1) / 2) / Math.max(c.bx1 - c.bx0, c.by1 - c.by0);
      if (d < bd) { bd = d; e = c; }
    }
    if (!e) return null;
    const art = e.editObject?.art;
    if (art && art.startsWith('animals/')) return { name: picnicEditor.label(art), key: art.slice(8), ent: e };
    if (art && art.startsWith('props/')) return { name: picnicEditor.label(art), prop: art.slice(6), ent: e };
    return { name: CAST_LIST.find(d => d.id === e.tid)?.name || '이 친구', ent: e };
  }
  /* 찾아보기 목록: bystanders.js 의 picnicQuests 에서 지금 그림에 실제로 있는 동물만 추려 자동으로 센다 */
  function buildQuests() {
    if (st.theme.id !== 'picnic' || typeof picnicQuests === 'undefined') return [];
    return picnicQuests.map(q => ({ ...q, ents: scene.ents.filter(e => !e.isTarget && e.editObject?.art?.startsWith('animals/') && q.who.includes(e.editObject.art.slice(8))) }))
      .filter(q => q.ents.length);
  }
  const questsDone = () => (scene.quests || []).filter(q => q.ents.every(e => e.checked)).length;
  function meetBystander(who, sx, sy) {
    const line = (who.key && typeof picnicBystanderLines !== 'undefined' && picnicBystanderLines[who.key]) ||
      (who.prop && typeof picnicPropLines !== 'undefined' && picnicPropLines[who.prop]) || '';
    let title = who.name;
    const e = who.ent, mine = e.checked ? [] : (scene.quests || []).filter(q => q.ents.includes(e));
    if (mine.length) {
      e.checked = performance.now(); burst(sx, sy, 8, 2);
      const whole = mine.find(q => q.ents.every(x => x.checked));
      if (whole) { title = '찾아보기 완성! · ' + whole.text; sfx.series(); burst(vw / 2, vh * 0.28, 36, 7); }
      else { title += ' · ' + mine.map(q => q.text + ' ' + q.ents.filter(x => x.checked).length + '/' + q.ents.length).join(' · '); sfx.story(); }
    }
    const text = line || (st.done ? '반가워요! 천천히 구경해요.' : bystanderLine(who));
    poke(e); if (entAlive(e)) emote(e, mine.some(q => q.id === 'music') ? 'note' : emoteOf(e));
    /* 동물의 말은 그 친구 옆 말풍선으로, 소품 안내는 위쪽 알림으로 */
    if (who.prop || !entAlive(e)) toast(text, line ? 4200 : 2600, title);
    else say(e, text, line ? 4200 : 2600, title);
    refreshNotebook(); dirty = true; saveProgress();
  }
  /* 구경 수첩: 이야기·연작·찾아보기 진행을 한곳에서 본다 */
  function refreshNotebook() {
    const box = $('#notebook'); if (box.classList.contains('hidden') || !scene) return;
    const stories = scene.stories || [], rows = [];
    const row = (text, n, total) => { const li = el('li', n >= total ? 'done' : ''); li.append(el('span', null, ''), el('b', null, n + ' / ' + total)); li.firstChild.textContent = text; return li; };
    const section = (title, items) => { if (!items.length) return; const h = el('h3'); h.textContent = title; const ul = el('ul'); ul.append(...items); rows.push(h, ul); };
    section('그림 속 이야기', [row('찾은 이야기', stories.filter(s => s.seen).length, stories.length)]);
    const groups = new Map();
    for (const s of stories) { const k = seriesOf(s); if (!k) continue; const g = groups.get(k) || { n: 0, total: 0 }; g.total++; if (s.seen) g.n++; groups.set(k, g); }
    section('이어지는 이야기', [...groups].map(([k, g]) => row(k, g.n, g.total)));
    section('찾아보기', (scene.quests || []).map(q => row(q.text, q.ents.filter(e => e.checked).length, q.ents.length)));
    box.replaceChildren(...rows);
  }
  /* 찾는 물건과 헷갈리기 쉬운 소품. 누르면 벌점 대신 어떤 것을 찾아야 하는지 알려 준다 */
  const LOOKALIKES = {
    apple: ['fruit-crates', 'market-barrow', 'jam-hamper', 'fruit-press', 'tart-stand', 'pastry-cart', 'picnic-blanket', 'apple-tree', 'apple-handcart'],
    teacup: ['tea-set', 'tea-table', 'washing-tub', 'tea-chest', 'lemonade', 'prep-table', 'flower-teahouse', 'garden-parasol'],
    book: ['picture-books', 'music-stand', 'painting-easels', 'park-bench'],
  };
  const topic = word => word + ((word.charCodeAt(word.length - 1) - 0xAC00) % 28 ? '은' : '는');
  function bystanderLine(who) {
    if (!who.prop) return '찾는 친구는 아니에요. 천천히 구경해요!';
    const t = scene.targets.find(t => !t.found && LOOKALIKES[t.id]?.includes(who.prop));
    return t ? '찾는 ' + topic(t.name) + ' 여기 말고, 바닥에 혼자 놓여 있어요.' : '찾는 물건은 아니에요. 천천히 구경해요!';
  }

  /* 찾을 대상을 찾았을 때 나오는 한 줄 (bystanders.js 의 picnicTargetLines). 찾은 뒤에 다시 눌러도 볼 수 있다 */
  const TARGET_MS = 4800;
  const targetLine = t => (st.theme.id === 'picnic' && typeof picnicTargetLines !== 'undefined' && picnicTargetLines[t.id]) || '';

  function clickAt(sx, sy) {
    if (mode !== 'play' || (st.done && !st.browse)) return;
    const p = s2w(sx, sy);
    if (p.x < 0 || p.y < 0 || p.x > scene.W || p.y > scene.H) return;
    const tol = 5 + 9 / cam.z; let best = null, bd = 1e9, onFound = false, again = null;
    for (const t of scene.targets) {
      const e = t.ent;
      if (p.x < e.bx0 - tol || p.x > e.bx1 + tol || p.y < e.by0 - tol || p.y > e.by1 + tol) continue;
      if (behindScenery(scene, e.depth, p.x, p.y)) continue;
      if (t.found) { onFound = true; again = t; continue; }
      const d = Math.hypot(p.x - (e.bx0 + e.bx1) / 2, p.y - (e.by0 + e.by1) / 2);
      if (d < bd) { bd = d; best = t; }
    }
    if (best) { found(best, sx, sy); return; }
    const stories = scene.stories || [];
    const underPointer = stories.filter(({ ent: e }) =>
      p.x >= e.bx0 && p.x <= e.bx1 && p.y >= e.by0 && p.y <= e.by1 && !behindScenery(scene, e.depth, p.x, p.y));
    const story = underPointer.findLast(s => !s.seen) || underPointer.at(-1);
    /* 이야기 장면과 구경꾼이 겹치면 누른 자리에 더 가까운 쪽을 고른다. 그래야 가려진 친구도 누를 수 있다 */
    const who = bystanderAt(p);
    const far = e => Math.hypot(p.x - (e.bx0 + e.bx1) / 2, p.y - (e.by0 + e.by1) / 2) / Math.max(e.bx1 - e.bx0, e.by1 - e.by0);
    if (story && !(who && far(who.ent) < far(story.ent))) { readStory(story, sx, sy); return; }
    if (who) { meetBystander(who, sx, sy); return; }
    const courier = scene.gateCourier;
    if (courier && Math.abs(p.x * 600 / scene.W - courier.x) < courier.width * .43 &&
        p.y * 400 / scene.H > courier.y - courier.height && p.y * 400 / scene.H < courier.y &&
        !behindScenery(scene, 0, p.x, p.y)) {
      toast(picnicBystanderLines['rose-postmouse'], 4200, '장미문 우편배달 생쥐'); return;
    }
    if (again && targetLine(again)) { poke(again.ent); emote(again.ent, 'heart'); say(again.ent, targetLine(again), TARGET_MS, again.name); return; }
    /* 배경 그림 속 명소(연못, 참나무 문)는 bystanders.js 의 picnicSpots 자리를 누르면 글이 나온다 */
    const ux = p.x * 600 / scene.W, uy = p.y * 400 / scene.H;
    const spot = st.theme.id === 'picnic' && typeof picnicSpots !== 'undefined' &&
      picnicSpots.find(s => Math.abs(ux - s.x) <= s.w / 2 && Math.abs(uy - s.y) <= s.h / 2);
    if (spot) { startReading(4600); sfx.story(); toast(spot.text, 4600, spot.name); return; }
    const landmark = scene.ents.findLast(e => e.landmark && !e.paintedInBackdrop && !behindScenery(scene, e.depth, p.x, p.y) && p.x >= e.bx0 && p.x <= e.bx1 && p.y >= e.by0 && p.y <= e.by1);
    if (landmark) {
      const alike = st.done ? null : scene.targets.find(t => !t.found && LOOKALIKES[t.id]?.includes(landmark.landmark.prop));
      startReading(STORY_MS);
      toast(landmark.zone.concept + (alike ? ' (찾는 ' + topic(alike.name) + ' 바닥에 혼자 놓여 있어요.)' : ''), STORY_MS, landmark.zone.name);
      return;
    }
    if (!onFound && !st.done) {
      st.misses++;
      marks.push({ x: p.x, y: p.y, t0: performance.now(), dur: 800 });
      sfx.miss(); updateHud(); dirty = true;
    }
  }
  function found(t, sx, sy) {
    t.found = true; t.foundAt = performance.now();
    stopReading();
    sfx.found(); burst(sx, sy, 30, 5);
    const card = document.querySelector('#tray .card[data-id="' + t.id + '"]'); if (card) card.classList.add('found');
    const left = scene.targets.filter(q => !q.found).length;
    updateHud();
    const line = targetLine(t);
    poke(t.ent, 1.5); emote(t.ent, 'spark');
    if (!left) cleared(line);
    else if (line) { startReading(TARGET_MS); say(t.ent, line, TARGET_MS, t.name + ' 발견! · 앞으로 ' + left + '가지'); }
    else toast(t.name + ' 발견! 앞으로 ' + left + '가지 남았어요');
    dirty = true; saveProgress();
  }
  function useHint() {
    if (mode !== 'play' || st.done || st.hints <= 0) return;
    const rest = scene.targets.filter(t => !t.found); if (!rest.length) return;
    const t = rest[Math.floor(Math.random() * rest.length)], e = t.ent;
    st.hints--; st.hintsUsed++;
    const R = 175, a = Math.random() * TAU, d = Math.random() * R * 0.55;
    hint = { x: (e.bx0 + e.bx1) / 2 + Math.cos(a) * d, y: (e.by0 + e.by1) / 2 + Math.sin(a) * d, r: R, t0: performance.now(), dur: 10000, target: t };
    flyTo(hint.x, hint.y, clamp(Math.min(vw, vh - INSET_T - INSET_B) / (R * 2.7), minZ, 1.5));
    sfx.hint(); updateHud();
    toast(t.name + ' — 노란 원 안 어딘가에 숨어 있어요');
    dirty = true; saveProgress();
  }
  /* 모두 찾아도 끝내지 않는다. 남은 이야기를 구경하다가 '마치기'로 결과를 본다 */
  let newStar = false;
  function cleared(line) {
    st.final = elapsed(); st.done = true; st.browse = true; st.readFrom = st.readTo = 0;
    syncMusic();
    newStar = saveBest();
    sfx.win(); updateHud();
    for (let i = 0; i < 6; i++) setTimeout(() => burst(vw * (0.12 + i * 0.152), vh * 0.3, 26, 7), i * 130);
    const left = (scene.stories || []).filter(s => !s.seen).length;
    if (!left) { clearTimeout(toastTimer); $('#toast').classList.remove('show'); setTimeout(showResult, 1300); return; }
    $('#btnDone').classList.remove('hidden');
    toast((line ? line + ' ' : '') + '남은 이야기 ' + left + '개도 천천히 구경해 보세요. 다 봤으면 ‘마치기’를 눌러요.', 6500, scene.targets.length + '가지를 모두 찾았어요!');
  }
  function showResult() {
    {
      if (mode !== 'play' || !st.done) return;
      const th = st.theme, stars = starsNow();
      newStar = saveBest() || newStar;
      clearTimeout(toastTimer); $('#toast').classList.remove('show'); hushBubble();
      showStars($('#resStars'), stars);
      $('#resTime').textContent = fmt(st.final);
      $('#resMiss').textContent = st.misses + '번';
      $('#resHint').textContent = st.hintsUsed + '번';
      $('#resBest').textContent = newStar ? '새 별을 얻었어요!' : '';
      $('#resBest').classList.toggle('new', newStar); newStar = false;
      $('#resPar').textContent = '별 1개 모두 찾기 · 2개 이야기 절반 보기 · 3개 이야기 전부 보기';
      const i = playableThemes.indexOf(th), next = playableThemes[i + 1];
      $('#btnNext').classList.toggle('hidden', !next);
      if (next) $('#btnNext span').textContent = '다음: ' + next.name;
      const stories = scene.stories || [], seen = stories.filter(s => s.seen).length, sd = seriesDone();
      $('#resStory').classList.toggle('hidden', !stories.length);
      const quests = scene.quests || [], questLine = quests.length ? ' · 찾아보기 ' + questsDone() + ' / ' + quests.length : '';
      $('#resStory').textContent = (seen === stories.length ? '그림 속 이야기 ' + seen + '개를 모두 모았어요!'
        : '그림 속 이야기 ' + seen + ' / ' + stories.length + (sd.total ? ' · 연작 ' + sd.done + ' / ' + sd.total + ' 완성' : '')) + questLine;
      $('#btnBrowse').classList.toggle('hidden', seen === stories.length);
      /* 더 볼 것이 없으면 저장을 지우고, 이야기가 남았으면 나중에 마저 볼 수 있게 남겨 둔다 */
      if (seen === stories.length) { clearSave(th); st.sig = ''; } else saveProgress();
      $('#result').classList.remove('hidden');
      (next ? $('#btnNext') : $('#btnAgain')).focus();
    }
  }

  /* ---------- 입력 ---------- */
  const ptrs = new Map(); let drag = null, pinch = null;
  const pinchState = () => { const a = [...ptrs.values()]; return { d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1, cx: (a[0].x + a[1].x) / 2, cy: (a[0].y + a[1].y) / 2 }; };
  canvas.addEventListener('pointerdown', e => {
    if (mode !== 'play') return;
    $('#notebook').classList.add('hidden');
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 1) drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), moved: false };
    else if (ptrs.size === 2) { pinch = pinchState(); if (drag) drag.moved = true; }
    camAnim = null; canvas.classList.add('grabbing');
  });
  canvas.addEventListener('pointermove', e => {
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.inside = e.pointerType === 'mouse';
    if (lens) dirty = true;
    const p = ptrs.get(e.pointerId); if (!p) return;
    p.x = e.clientX; p.y = e.clientY;
    if (ptrs.size === 1 && drag) {
      if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) drag.moved = true;
      if (drag.moved) { cam.x -= (e.clientX - drag.x) / cam.z; cam.y -= (e.clientY - drag.y) / cam.z; clampCam(); dirty = true; }
      drag.x = e.clientX; drag.y = e.clientY;
    } else if (ptrs.size === 2 && pinch) {
      const n = pinchState();
      zoomAt(n.cx, n.cy, n.d / pinch.d);
      cam.x -= (n.cx - pinch.cx) / cam.z; cam.y -= (n.cy - pinch.cy) / cam.z; clampCam();
      pinch = n;
    }
  });
  function pointerUp(e) {
    if (!ptrs.delete(e.pointerId)) return;
    if (ptrs.size === 0) {
      canvas.classList.remove('grabbing');
      if (drag && !drag.moved && e.type === 'pointerup' && performance.now() - drag.t < 700) clickAt(e.clientX, e.clientY);
      drag = null; pinch = null;
    } else if (ptrs.size === 1) {
      const p = [...ptrs.values()][0];
      drag = { x: p.x, y: p.y, sx: p.x, sy: p.y, t: 0, moved: true }; pinch = null;
    }
  }
  canvas.addEventListener('pointerup', pointerUp);
  canvas.addEventListener('pointercancel', pointerUp);
  canvas.addEventListener('pointerleave', () => { mouse.inside = false; if (lens) dirty = true; });
  canvas.addEventListener('wheel', e => {
    if (mode !== 'play') return;
    e.preventDefault();
    const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
    zoomAt(e.clientX, e.clientY, Math.exp(-clamp(d, -240, 240) * 0.0016));
  }, { passive: false });
  canvas.addEventListener('contextmenu', e => e.preventDefault());

  function setLens(on) {
    lens = on; $('#btnLens').classList.toggle('on', on); $('#btnLens').setAttribute('aria-pressed', on);
    canvas.classList.toggle('lens', on); dirty = true;
  }
  function setSound(on) {
    soundOn = on; store.set('sound', on);
    syncMusic();
    $('#btnSnd img').src = 'assets/ui/icons/sound-' + (on ? 'on' : 'off') + '.svg'; $('#btnSnd').setAttribute('aria-pressed', on);
  }
  window.addEventListener('keydown', e => {
    if (mode !== 'play' || e.ctrlKey || e.metaKey || e.altKey) return;
    const step = 110 / cam.z; let used = true;
    /* 한글 입력 상태에서도 되도록 물리 키(code)를 우선하고, 없으면 글자(key)로 판단 */
    const KEYS = { '+': 'Equal', '=': 'Equal', '-': 'Minus', '_': 'Minus', '0': 'Digit0', h: 'KeyH', H: 'KeyH', 'ㅗ': 'KeyH', m: 'KeyM', M: 'KeyM', 'ㅡ': 'KeyM' };
    switch (e.code || KEYS[e.key] || e.key) {
      case 'ArrowLeft': case 'KeyA': camAnim = null; cam.x -= step; break;
      case 'ArrowRight': case 'KeyD': camAnim = null; cam.x += step; break;
      case 'ArrowUp': case 'KeyW': camAnim = null; cam.y -= step; break;
      case 'ArrowDown': case 'KeyS': camAnim = null; cam.y += step; break;
      case 'Equal': case 'NumpadAdd': zoomAt(vw / 2, vh / 2, 1.3); break;
      case 'Minus': case 'NumpadSubtract': zoomAt(vw / 2, vh / 2, 1 / 1.3); break;
      case 'Digit0': case 'Numpad0': fit(); break;
      case 'KeyH': useHint(); break;
      case 'KeyM': setLens(!lens); break;
      default: used = false;
    }
    if (used) { e.preventDefault(); clampCam(); dirty = true; }
  });
  $('#btnMenu').addEventListener('click', toTitle);
  $('#btnHint').addEventListener('click', useHint);
  $('#btnLens').addEventListener('click', () => setLens(!lens));
  $('#btnSnd').addEventListener('click', () => { initAudio(); setSound(!soundOn); });
  $('#zIn').addEventListener('click', () => zoomAt(vw / 2, vh / 2, 1.4));
  $('#zOut').addEventListener('click', () => zoomAt(vw / 2, vh / 2, 1 / 1.4));
  $('#zFit').addEventListener('click', fit);
  $('#btnNext').addEventListener('click', () => { const n = playableThemes[playableThemes.indexOf(st.theme) + 1]; if (n) startLevel(n); });
  $('#btnAgain').addEventListener('click', () => startLevel(st.theme, true));
  $('#btnResume').addEventListener('click', () => { const th = lastSaved(); if (th) startLevel(th); });
  $('#btnRestart').addEventListener('click', () => { const th = lastSaved(); if (th) startLevel(th, true); });
  $('#btnHome').addEventListener('click', toTitle);
  /* 다 찾은 뒤에도 남은 이야기를 시간 걱정 없이 둘러본다 */
  $('#btnBrowse').addEventListener('click', () => {
    st.browse = true; $('#result').classList.add('hidden'); syncMusic();
    const left = scene.stories.filter(s => !s.seen).length;
    toast('남은 이야기 ' + left + '개를 찾아보세요. 다 봤으면 ‘마치기’를 눌러요.', 3600);
  });
  $('#btnDone').addEventListener('click', showResult);
  $('#storyChip').addEventListener('click', () => { $('#notebook').classList.toggle('hidden'); refreshNotebook(); });
  document.addEventListener('visibilitychange', () => {
    syncMusic();
    if (document.hidden) { stopReading(); saveProgress(); }
    if (document.hidden) st.hiddenAt = performance.now();
    else if (st.hiddenAt) { st.pausedMs += performance.now() - st.hiddenAt; st.hiddenAt = 0; }
  });
  window.addEventListener('resize', resize);
  setInterval(updateHud, 250);
  /* 시간과 보던 자리는 5초마다, 창을 닫을 때도 한 번 더 저장한다 */
  setInterval(saveProgress, 5000);
  window.addEventListener('pagehide', saveProgress);

  /* ---------- 타이틀 ---------- */
  const lastSaved = () => { const th = playableThemes.find(t => t.id === store.get('save.last', '')); return th && loadSave(th) ? th : playableThemes.find(t => loadSave(t)) || null; };
  const saveText = s => (s.done ? '' : '찾은 것 ' + s.found.length + '/' + s.total) + (s.stories ? (s.done ? '' : ' · ') + '이야기 ' + s.seen.length + '/' + s.stories : '');
  function refreshBest() {
    for (const th of playableThemes) {
      const b = store.get('best.' + th.id, null), e = document.querySelector('.level[data-id="' + th.id + '"] .best');
      if (!e) continue;
      if (b) {
        showStars(e, b.look || 0);
        if (b.total) e.append('  이야기 ' + b.seen + '/' + b.total);
      } else e.textContent = '아직 기록 없음';
      const s = loadSave(th);
      if (s) { const tag = el('span', 'resume-tag'); tag.textContent = '이어하기 · ' + saveText(s); e.append(tag); }
    }
    const last = lastSaved(), s = last && loadSave(last);
    $('#resumeRow').classList.toggle('hidden', !s);
    $('#playPicnic').classList.toggle('hidden', !!s && last.id === 'picnic');
    if (s) $('#btnResume').textContent = (s.done ? '이야기 마저 보기: ' : '이어하기: ') + last.name + ' (' + saveText(s) + ')';
  }
  function buildTitle() {
    const cast = $('#cast');
    for (const def of CAST_LIST) {
      const c = el('div', 'who');
      const picnicCast = picnicTheme.cast.some(member => member.id === def.id);
      c.appendChild(portrait(def, 'cast', 92, picnicCast ? 'assets/scenes/picnic/ui/tray/' + def.id + '.png?v=picnic2' : undefined)); c.appendChild(el('b', null, def.name)); c.appendChild(el('span', null, def.desc));
      cast.appendChild(c);
    }
    const levels = $('#levels');
    playableThemes.forEach((th, i) => {
      const b = el('button', 'level'); b.type = 'button'; b.dataset.id = th.id;
      b.style.setProperty('--sw', th.swatch);
      const preview = el('img', 'pv');
      preview.src = 'assets/scenes/' + th.id + '/ui/preview.png';
      preview.alt = '';
      b.appendChild(preview);
      if (playableThemes.length > 1) b.appendChild(el('span', 'no', '스테이지 ' + (i + 1)));
      b.appendChild(el('b', null, th.name));
      b.appendChild(el('span', 'sub', th.sub));
      b.appendChild(el('span', 'best', ''));
      b.addEventListener('click', () => startLevel(th));
      levels.appendChild(b);
      if (i === 0 && mode === 'title' && !scene && sceneImages[th.id]) setScene(buildScene(th, 1000));
    });
    refreshBest();
  }

  /* 주소 끝에 #debug 를 붙이면 점검용 핸들이 열린다 */
  if (location.hash.indexOf('debug') >= 0) {
    window.__kkok = { scene: () => scene, cam, state: st, look(x, y, z) { cam.x = x; cam.y = y; cam.z = z; clampCam(); dirty = true; return { x: (x - cam.x) * cam.z + vw / 2, y: (y - cam.y) * cam.z + vh / 2 }; } };
  }

  resize();
  setSound(soundOn);
  requestAnimationFrame(frame);
  $('#loading').classList.remove('hidden');
  const picnicTheme = playableThemes.find(th => th.id === 'picnic');
  const playPicnic = $('#playPicnic');
  playPicnic.addEventListener('click', () => startLevel(picnicTheme));
  loadSprites(() => {
    $('#loading').classList.add('hidden');
    buildTitle();
    $('#editPicnic').disabled = playPicnic.disabled = !sceneImages.picnic;
    if (!playPicnic.disabled && new URLSearchParams(location.search).get('stage') === 'picnic') {
      startLevel(picnicTheme);
    }
  });
})();
