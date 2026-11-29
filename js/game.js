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

  let INSET_B = 140;
  const INSET_T = 72, MAXZ = 3.4, HINTS = 3, MISS_SEC = 5, HINT_SEC = 10;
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
  };
  let soundOn = store.get('sound', true);
  const music = $('#picnicMusic');
  music.volume = 0.32;
  function syncMusic() {
    if (soundOn && mode === 'play' && st.theme?.id === 'picnic' && !st.done && !document.hidden) {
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
    miss() { tone(170, 0, 0.16, 'sawtooth', 0.06); tone(120, 0.08, 0.18, 'sawtooth', 0.06); },
    hint() { tone(880, 0, 0.18, 'sine'); tone(1320, 0.1, 0.3, 'sine'); },
    win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.3)); },
  };

  /* ---------- 카메라 ---------- */
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth; vh = window.innerHeight;
    canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
    if (scene) { calcMinZ(); if (mode === 'play') { cam.z = clamp(cam.z, minZ, MAXZ); clampCam(); } }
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
  function render(now) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#263050'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!scene) return;
    const z = cam.z, ox = vw / 2 - cam.x * z, oy = vh / 2 - cam.y * z;
    ctx.setTransform(dpr * z, 0, 0, dpr * z, dpr * ox, dpr * oy);
    ctx.fillStyle = 'rgba(10,12,30,.35)'; ctx.fillRect(-8, -4, scene.W + 32, scene.H + 32);
    ctx.fillStyle = '#fffaf0'; ctx.fillRect(-16, -16, scene.W + 32, scene.H + 32);
    if (cache && z * dpr <= cacheS * 1.12) {
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(cache, 0, 0, scene.W, scene.H);
    } else scene.paint(ctx, { x0: -ox / z, y0: -oy / z, x1: (vw - ox) / z, y1: (vh - oy) / z });
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.strokeRect(0, 0, scene.W, scene.H);
    if (mode === 'play') {
      drawOverlays(now, z);
      if (lens && mouse.inside) drawLens();
    }
    drawConfetti();
  }
  const effectImages = {};
  for (const name of ['hint-ring', 'found-ring', 'miss-mark', 'lens-rim', 'confetti']) {
    const image = new Image();
    image.onload = () => { effectImages[name] = image; dirty = true; };
    image.src = 'assets/ui/effects/' + name + '.svg';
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
    ctx.fillStyle = '#263050'; ctx.fillRect(mouse.x - R, mouse.y - R, 2 * R, 2 * R);
    ctx.setTransform(dpr * lz, 0, 0, dpr * lz, dpr * (mouse.x - w.x * lz), dpr * (mouse.y - w.y * lz));
    ctx.fillStyle = '#fffaf0'; ctx.fillRect(-16, -16, scene.W + 32, scene.H + 32);
    scene.paint(ctx, { x0: w.x - R / lz, y0: w.y - R / lz, x1: w.x + R / lz, y1: w.y + R / lz });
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
    if (dirty) { dirty = false; render(now); }
    requestAnimationFrame(frame);
  }

  /* ---------- 진행 ---------- */
  const fmt = s => { s = Math.max(0, Math.floor(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const elapsed = () => st.done ? st.final : (performance.now() - st.t0 - st.pausedMs) / 1000 + st.penalty;
  const starsFor = (th, t) => t <= th.par ? 3 : t <= th.par * 2 ? 2 : 1;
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
  function toast(msg, duration = 2600) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), duration);
  }
  function updateHud() {
    if (mode !== 'play') return;
    $('#time').textContent = fmt(elapsed());
    $('#count').textContent = scene.targets.filter(t => t.found).length + ' / ' + scene.targets.length;
    $('#hintN').textContent = st.hints;
    $('#btnHint').disabled = st.hints <= 0 || st.done;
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
      card.appendChild(portrait(t.def, 'tray', 68, 'assets/scenes/' + scene.theme.id + '/ui/tray/' + t.id + '.png'));
      card.appendChild(el('div', 'nm', t.name));
      tray.appendChild(card);
    }
  }

  function startLevel(th) {
    if (!th.build && !sceneImages[th.id]) {
      toast('피크닉 그림을 불러오지 못했어요. 새로고침해 주세요.');
      return;
    }
    initAudio();
    $('#loading').classList.remove('hidden');
    setTimeout(() => {
      const picnic = th.id === 'picnic' ? picnicEditor.readProject() : null;
      const sc = buildScene(th, (Math.random() * 2147483647) | 0, picnic?.zones, picnic?.look);
      setScene(sc);
      mode = 'play';
      Object.assign(st, { theme: th, t0: performance.now(), pausedMs: 0, penalty: 0, misses: 0, hints: HINTS, hintsUsed: 0, done: false, final: 0 });
      music.currentTime = 0;
      syncMusic();
      marks = []; confetti = []; hint = null;
      buildTray();
      $('#tray').classList.remove('hidden'); INSET_B = $('#tray').offsetHeight + 28; calcMinZ();
      $('#lvName').textContent = th.name;
      $('#title').classList.add('hidden'); $('#result').classList.add('hidden');
      $('#hud').classList.remove('hidden'); $('#tray').classList.remove('hidden');
      $('#loading').classList.add('hidden');
      fit(); updateHud();
      toast('숨은 친구와 물건 ' + sc.targets.length + '가지를 모두 찾아보세요!');
    }, 60);
  }
  function toTitle() {
    mode = 'title'; camAnim = null; hint = null; marks = []; confetti = [];
    clearTimeout(toastTimer); $('#toast').classList.remove('show');
    syncMusic();
    $('#hud').classList.add('hidden'); $('#tray').classList.add('hidden'); $('#result').classList.add('hidden');
    $('#title').classList.remove('hidden');
    refreshBest(); dirty = true;
  }

  function clickAt(sx, sy) {
    if (mode !== 'play' || st.done) return;
    const p = s2w(sx, sy);
    if (p.x < 0 || p.y < 0 || p.x > scene.W || p.y > scene.H) return;
    const tol = 5 + 9 / cam.z; let best = null, bd = 1e9, onFound = false;
    for (const t of scene.targets) {
      const e = t.ent;
      if (p.x < e.bx0 - tol || p.x > e.bx1 + tol || p.y < e.by0 - tol || p.y > e.by1 + tol) continue;
      if (t.found) { onFound = true; continue; }
      const d = Math.hypot(p.x - (e.bx0 + e.bx1) / 2, p.y - (e.by0 + e.by1) / 2);
      if (d < bd) { bd = d; best = t; }
    }
    if (best) { found(best, sx, sy); return; }
    const stories = scene.stories || [];
    const underPointer = stories.filter(({ ent: e }) =>
      p.x >= e.bx0 && p.x <= e.bx1 && p.y >= e.by0 && p.y <= e.by1);
    const story = underPointer.findLast(s => !s.seen) || underPointer.at(-1);
    if (story) {
      if (!story.seen) burst(sx, sy, 10, 2);
      story.seen = true;
      const count = stories.filter(s => s.seen).length;
      const label = story.chapter || story.zone?.name || '그림 속 이야기';
      toast(label + ' (' + count + '/' + stories.length + ') · ' + story.caption, 5800);
      return;
    }
    const landmark = scene.ents.find(e => e.landmark && p.x >= e.bx0 && p.x <= e.bx1 && p.y >= e.by0 && p.y <= e.by1);
    if (landmark) { toast(landmark.zone.name + ' · ' + landmark.zone.concept, 5800); return; }
    if (!onFound) {
      st.misses++; st.penalty += MISS_SEC;
      marks.push({ x: p.x, y: p.y, t0: performance.now(), dur: 800 });
      sfx.miss(); flashPenalty(MISS_SEC); updateHud(); dirty = true;
    }
  }
  function found(t, sx, sy) {
    t.found = true; t.foundAt = performance.now();
    sfx.found(); burst(sx, sy, 30, 5);
    const card = document.querySelector('#tray .card[data-id="' + t.id + '"]'); if (card) card.classList.add('found');
    const left = scene.targets.filter(q => !q.found).length;
    updateHud();
    if (left) toast(t.name + ' 발견! 앞으로 ' + left + '가지 남았어요');
    else finish();
    dirty = true;
  }
  function useHint() {
    if (mode !== 'play' || st.done || st.hints <= 0) return;
    const rest = scene.targets.filter(t => !t.found); if (!rest.length) return;
    const t = rest[Math.floor(Math.random() * rest.length)], e = t.ent;
    st.hints--; st.hintsUsed++; st.penalty += HINT_SEC;
    const R = 175, a = Math.random() * TAU, d = Math.random() * R * 0.55;
    hint = { x: (e.bx0 + e.bx1) / 2 + Math.cos(a) * d, y: (e.by0 + e.by1) / 2 + Math.sin(a) * d, r: R, t0: performance.now(), dur: 10000, target: t };
    flyTo(hint.x, hint.y, clamp(Math.min(vw, vh - INSET_T - INSET_B) / (R * 2.7), minZ, 1.5));
    sfx.hint(); flashPenalty(HINT_SEC); updateHud();
    toast(t.name + ' — 노란 원 안 어딘가에 숨어 있어요');
    dirty = true;
  }
  function finish() {
    st.final = elapsed(); st.done = true;
    syncMusic();
    const th = st.theme, stars = starsFor(th, st.final);
    const best = store.get('best.' + th.id, null), isBest = !best || st.final < best.t;
    if (isBest) store.set('best.' + th.id, { t: st.final, stars });
    sfx.win(); updateHud();
    clearTimeout(toastTimer); $('#toast').classList.remove('show');
    for (let i = 0; i < 6; i++) setTimeout(() => burst(vw * (0.12 + i * 0.152), vh * 0.3, 26, 7), i * 130);
    setTimeout(() => {
      if (mode !== 'play' || !st.done) return;
      showStars($('#resStars'), stars);
      $('#resTime').textContent = fmt(st.final);
      $('#resMiss').textContent = st.misses + '번';
      $('#resHint').textContent = st.hintsUsed + '번';
      $('#resBest').textContent = isBest ? '새 최고 기록!' : '최고 기록 ' + fmt(best.t);
      $('#resBest').classList.toggle('new', isBest);
      $('#resPar').textContent = '별 3개 기준 ' + fmt(th.par) + ' 이내 · 헛짚으면 +' + MISS_SEC + '초 · 힌트 +' + HINT_SEC + '초';
      const i = THEMES.indexOf(th), next = THEMES[i + 1];
      $('#btnNext').classList.toggle('hidden', !next);
      if (next) $('#btnNext span').textContent = '다음: ' + next.name;
      $('#result').classList.remove('hidden');
      (next ? $('#btnNext') : $('#btnAgain')).focus();
    }, 1300);
  }

  /* ---------- 입력 ---------- */
  const ptrs = new Map(); let drag = null, pinch = null;
  const pinchState = () => { const a = [...ptrs.values()]; return { d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1, cx: (a[0].x + a[1].x) / 2, cy: (a[0].y + a[1].y) / 2 }; };
  canvas.addEventListener('pointerdown', e => {
    if (mode !== 'play') return;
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
  $('#btnNext').addEventListener('click', () => { const n = THEMES[THEMES.indexOf(st.theme) + 1]; if (n) startLevel(n); });
  $('#btnAgain').addEventListener('click', () => startLevel(st.theme));
  $('#btnHome').addEventListener('click', toTitle);
  document.addEventListener('visibilitychange', () => {
    syncMusic();
    if (document.hidden) st.hiddenAt = performance.now();
    else if (st.hiddenAt) { st.pausedMs += performance.now() - st.hiddenAt; st.hiddenAt = 0; }
  });
  window.addEventListener('resize', resize);
  setInterval(updateHud, 250);

  /* ---------- 타이틀 ---------- */
  function refreshBest() {
    for (const th of THEMES) {
      const b = store.get('best.' + th.id, null), e = document.querySelector('.level[data-id="' + th.id + '"] .best');
      if (!e) continue;
      if (b) {
        showStars(e, b.stars);
        e.append('  ' + fmt(b.t));
      } else e.textContent = '아직 기록 없음';
    }
  }
  function buildTitle() {
    const cast = $('#cast');
    for (const def of CAST_LIST) {
      const c = el('div', 'who');
      c.appendChild(portrait(def, 'cast', 92)); c.appendChild(el('b', null, def.name)); c.appendChild(el('span', null, def.desc));
      cast.appendChild(c);
    }
    const levels = $('#levels');
    THEMES.forEach((th, i) => {
      const b = el('button', 'level'); b.type = 'button'; b.dataset.id = th.id;
      b.style.setProperty('--sw', th.swatch);
      const preview = el('img', 'pv');
      preview.src = 'assets/scenes/' + th.id + '/ui/preview.png';
      preview.alt = '';
      b.appendChild(preview);
      b.appendChild(el('span', 'no', '스테이지 ' + (i + 1)));
      b.appendChild(el('b', null, th.name));
      b.appendChild(el('span', 'sub', th.sub));
      b.appendChild(el('span', 'best', ''));
      b.addEventListener('click', () => startLevel(th));
      levels.appendChild(b);
      if (i === 0 && mode === 'title' && !scene) setScene(buildScene(th, 1000));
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
  loadSprites(() => { $('#loading').classList.add('hidden'); buildTitle(); $('#editPicnic').disabled = !sceneImages.picnic; });
})();
