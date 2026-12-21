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
  let lens = false, touchLens = null;
  const mouse = { x: 0, y: 0, inside: false };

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
    store.set('save.' + st.theme.id, {
      v: 1, seed: st.seed, sig: st.sig, request: st.request?.id, at: Date.now(), time: elapsed(), done: st.done,
      misses: st.misses, hints: st.hints, hintsUsed: st.hintsUsed,
      found: scene.targets.filter(t => t.found).map(t => t.id), total: scene.targets.length,
      cam: { x: cam.x, y: cam.y, z: cam.z }, place: st.place, hide: st.hide, rainbow: scene.rainbow || undefined, sparkle: st.sparkle || undefined,
    });
    store.set('save.last', st.theme.id);
  }
  const loadSave = th => { const s = store.get('save.' + th.id, null); return s && s.v === 1 && Array.isArray(s.found) ? s : null; };
  function clearSave(th) { store.del('save.' + th.id); if (store.get('save.last', '') === th.id) store.del('save.last'); }
  let soundOn = store.get('sound', true);
  const music = $('#picnicMusic');
  const soundPanel = $('#soundPanel');
  const musicLevel = $('#musicLevel'), fxLevel = $('#fxLevel');
  let musicBus, fxBus;

  // 기존 곡과 효과음의 크기를 각각 100%로 두고, 재생 중인 소리도 함께 조절한다.
  function applyLevels() {
    const bg = soundOn ? musicLevel.valueAsNumber / 100 : 0;
    const fx = soundOn ? fxLevel.valueAsNumber / 100 : 0;
    music.volume = .32 * bg;
    if (musicBus) {
      musicBus.gain.setTargetAtTime(bg, ac.currentTime, .012);
      fxBus.gain.setTargetAtTime(fx, ac.currentTime, .012);
    }
    $('#btnSnd img').src = 'assets/ui/icons/sound-' + (bg || fx ? 'on' : 'off') + '.svg';
  }
  function syncMusic() {
    const on = soundOn && mode === 'play' && (!st.done || st.browse) && !document.hidden;
    const synth = on && ac && window.KkokBgm?.has(st.theme?.id);
    if (on && !synth && st.theme?.id === 'picnic') {
      if (music.paused) music.play().catch(() => { /* Browser may require another user gesture. */ });
    } else music.pause();
    if (synth) window.KkokBgm.play(ac, st.theme.id, musicBus);
    else window.KkokBgm?.stop();
  }

  /* ---------- 소리 ---------- */
  let ac = null;
  function initAudio() {
    if (!ac) {
      try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
      musicBus = ac.createGain();
      fxBus = ac.createGain();
      musicBus.gain.value = soundOn ? musicLevel.valueAsNumber / 100 : 0;
      fxBus.gain.value = soundOn ? fxLevel.valueAsNumber / 100 : 0;
      musicBus.connect(ac.destination);
      fxBus.connect(ac.destination);
      setTimeout(syncMusic);
    }
    if (ac && ac.state === 'suspended') ac.resume();
  }
  function tone(freq, at, dur, type, vol) {
    if (!soundOn || !ac) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
    o.type = type || 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.16, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(fxBus); o.start(t); o.stop(t + dur + 0.03);
  }
  const sfx = {
    found() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.07, 0.22)); },
    miss() { tone(300, 0, 0.1, 'sine', 0.06); tone(240, 0.07, 0.12, 'sine', 0.05); },
    hint() { tone(880, 0, 0.18, 'sine'); tone(1320, 0.1, 0.3, 'sine'); },
    story() { tone(784, 0, 0.14, 'sine', 0.1); tone(1047, 0.08, 0.2, 'sine', 0.1); },
    series() { [659, 784, 988, 1319].forEach((f, i) => tone(f, i * 0.09, 0.28, 'sine')); },
    win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.3)); },
  };

  /* 강변 효과음 · 시작 시각, 음높이, 잔향 길이, 세기. 배경곡의 도·레·미·솔·라를 쓴다. */
  const riverCues = {
    found: [[0, 72, .34, .099], [.094, 76, .39, .089], [.205, 79, .55, .092]],
    miss: [[0, 64, .19, .068], [.093, 60, .25, .063]],
    hint: [[0, 74, .38, .084], [.165, 81, .56, .076]],
    story: [[0, 67, .32, .073], [.132, 72, .43, .067]],
    win: [[0, 72, .38, .095], [.095, 76, .42, .087], [.205, 79, .52, .083],
      [.47, 81, .4, .075], [.61, 79, .42, .065], [.83, 72, .86, .061],
      [.85, 76, .78, .053], [.88, 84, .92, .068]],
  };
  let riverBus = null;
  function fadeCue() {
    if (!riverBus) return;
    const previous = riverBus;
    riverBus = null;
    previous.gain.setTargetAtTime(0, ac.currentTime, .018);
    setTimeout(() => previous.disconnect(), 140);
  }

  function cue(kind) {
    if (!soundOn) return;
    if (!ac || ac.state === 'suspended') initAudio();
    if (!ac) return;
    if (st.theme?.id !== 'blossom-river') return sfx[kind]();
    fadeCue();
    const bus = ac.createGain(), start = ac.currentTime + .005;
    riverBus = bus;
    bus.connect(fxBus);
    const drop = kind === 'miss', wood = kind === 'story' || drop;
    /* 나무를 두드리는 짧은 울림과 맑게 남는 윗음을 구분한다. */
    const partials = wood ? [[1, 1, 1], [2.01, .26, .52], [3.96, .14, .27]]
      : [[1, 1, 1], [2.002, .26, .65], [2.76, .13, .38], [4.06, .055, .22]];
    for (const [offset, key, length, level] of riverCues[kind]) {
      const t = start + offset, pitch = 440 * 2 ** ((key - 69) / 12);
      for (const [ratio, strength, decay] of partials) {
        const o = ac.createOscillator(), amp = ac.createGain();
        const f = pitch * ratio, end = t + length * decay;
        o.frequency.setValueAtTime(f * (drop ? .81 : 1.009), t);
        o.frequency.exponentialRampToValueAtTime(f, t + (drop ? .036 : .016));
        amp.gain.setValueAtTime(0, t);
        amp.gain.linearRampToValueAtTime(level * strength, t + .008);
        amp.gain.exponentialRampToValueAtTime(level * strength * .36, t + length * decay * .29);
        amp.gain.exponentialRampToValueAtTime(.00001, end);
        o.connect(amp); amp.connect(bus); o.start(t); o.stop(end + .005);
      }
    }
  }

  /* ---------- 카메라 ---------- */
  function resize() {
    // 휴대폰 화면은 1.5배까지만 선명하게 그린다(수채화라 차이는 거의 없고, 그릴 점 수가 절반 가까이 준다)
    dpr = Math.min(window.devicePixelRatio || 1, Math.min(innerWidth, innerHeight) < 600 ? 1.5 : 2);
    const wasFit = Math.abs(cam.z - minZ) < .0001;
    vw = canvas.clientWidth; vh = canvas.clientHeight;
    if (mode === 'play') {
      INSET_B = trayInset();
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
    scene = sc; cache = null; sceneSeq++;
    cacheS = Math.min(1.5, Math.sqrt(11e6 / (sc.W * sc.H)));
    const c = document.createElement('canvas');
    c.width = Math.round(sc.W * cacheS); c.height = Math.round(sc.H * cacheS);
    const cc = c.getContext('2d'); cc.scale(cacheS, cacheS);
    // 강변은 움직이는 물과 꽃잎을 먼저 그릴 수 있도록 캐시에 동물과 소품만 넣는다.
    sc.paint(cc, { x0: 0, y0: 0, x1: sc.W, y1: sc.H }, -1, !!sc.river);
    cache = c; calcMinZ(); dirty = true;
  }

  /* ---------- 그리기 ---------- */
  let currentAirFrame = -1, viewBuf = null, viewKey = '', sceneSeq = 0, titleAt = 0;
  function render(now) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = stages[scene?.theme.id]?.surround || '#304b3d'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!scene) return;
    const z = cam.z, ox = vw / 2 - cam.x * z, oy = vh / 2 - cam.y * z;
    if (scene.river) {
      const { fiddle, chorus } = scene.river;
      const visible = (e, topMargin = 0) => e && e.bx0 * z + ox >= 0 && e.bx1 * z + ox <= vw &&
        (e.by0 - topMargin) * z + oy >= INSET_T && e.by1 * z + oy <= vh - INSET_B;
      scene.river.duetVisible = visible(fiddle) && visible(chorus, 7 * scene.H / 400);
    }
    ctx.setTransform(dpr * z, 0, 0, dpr * z, dpr * ox, dpr * oy);
    ctx.fillStyle = 'rgba(10,12,30,.35)'; ctx.fillRect(-8, -4, scene.W + 32, scene.H + 32);
    ctx.fillStyle = '#fffaf0'; ctx.fillRect(-16, -16, scene.W + 32, scene.H + 32);
    // 제목 화면 뒤 그림은 패널에 가려지므로 늘 캐시 한 장으로 그린다(모바일에서 매 프레임 전체를 다시 그리지 않게)
    // 끌거나 집어서 움직이는 동안에도 캐시로 그리고(조금 흐려도 부드럽게), 손을 떼면 선명하게 다시 그린다
    const moving = !!pinch || !!drag?.moved || !!camAnim;
    if (cache && (mode !== 'play' || moving || z * dpr <= cacheS * 1.12)) {
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      if (scene.river) drawRiverGround(ctx, scene, mode === 'play' ? currentAirFrame : -1);
      ctx.drawImage(cache, 0, 0, scene.W, scene.H);
      paintPicnicCorners(ctx, scene, currentAirFrame);
      /* 캐시 그림 위에서는 폴짝 뛰는 친구 둘레만 다시 그린다 */
      for (const e of pokes) {
        const h = e.by1 - e.by0, x0 = e.bx0 - 12, y0 = e.by0 - h * .16 * (e.pokePower || 1) - 12, x1 = e.bx1 + 12, y1 = e.by1 + 6;
        ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
        scene.paint(ctx, { x0, y0, x1, y1 }, currentAirFrame); ctx.restore();
      }
    } else {
      /* 확대해서 볼 때 장면 전체를 다시 그리는 일이 가장 무겁다(특히 모바일). 카메라가 그대로이고 배경 움직임만 바뀌었으면
         먼저 그려 둔 화면(viewBuf)을 다시 쓰고, 그 위에 하늘·바람 효과만 새로 그린다.
         장면 속 그림이 바뀌는 움직임(숨쉬기, 빨래, 흔들리는 그림)은 모든 스테이지에서 0.12초마다 새로 그린다.
         (새 스테이지를 0.7초로 늦췄더니 확대했을 때 숨쉬기·몸짓이 뚝뚝 끊겼다. 2026-12-03 재 보니 새 스테이지 한 장 그리기가 2~7ms로 피크닉 3~15ms보다 가볍다) */
      const view = { x0: -ox / z, y0: -oy / z, x1: (vw - ox) / z, y1: (vh - oy) / z };
      if (pokes.length) scene.paint(ctx, view, currentAirFrame);
      else {
        if (!viewBuf || viewBuf.width !== canvas.width || viewBuf.height !== canvas.height) {
          viewBuf = document.createElement('canvas'); viewBuf.width = canvas.width; viewBuf.height = canvas.height; viewKey = '';
        }
        const step = currentAirFrame < 0 ? -1 : Math.floor(currentAirFrame / 3);
        const key = [sceneSeq, cam.x, cam.y, z, dpr, step].join(',');
        if (key !== viewKey) {
          const b = viewBuf.getContext('2d');
          b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, viewBuf.width, viewBuf.height);
          b.setTransform(dpr * z, 0, 0, dpr * z, dpr * ox, dpr * oy);
          scene.paint(b, view, currentAirFrame, !!scene.river);
          viewKey = key;
        }
        if (scene.river) drawRiverGround(ctx, scene, currentAirFrame);
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(viewBuf, 0, 0);
        ctx.setTransform(dpr * z, 0, 0, dpr * z, dpr * ox, dpr * oy);
      }
    }
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.strokeRect(0, 0, scene.W, scene.H);
    if (mode === 'play') {
      drawSceneAir();
      if (scene.sparkle) drawSparkleGlint(ctx, scene.sparkle);
      drawTouchPlaces(now);
      drawOverlays(now, z);
      if (lens && (touchLens || mouse.inside)) drawLens();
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
    drawEmotes(now, z);
    marks = marks.filter(f => now - f.t0 < f.dur);
    for (const f of marks) {
      const s = 9 / z; ctx.globalAlpha = 1 - (now - f.t0) / f.dur;
      drawEffect('miss-mark', f.x, f.y, s * 1.3);
      ctx.globalAlpha = 1; dirty = true;
    }
  }
  function drawSceneAir() {
    if (!scene.river) return drawPicnicAir(ctx, scene, currentAirFrame);
    ctx.save(); ctx.scale(scene.W / 600, scene.H / 400);
    drawRiverReaction(ctx, scene, currentAirFrame, true);
    ctx.restore();
  }
  // 손가락 아래를 읽되 확대 원은 손가락과 조작부를 피해 띄운다.
  function drawLens() {
    const point = touchLens || mouse;
    const room = vh - INSET_T - INSET_B;
    const R = Math.min(125, vw * .24, touchLens ? Math.max(36, room * .25) : 125);
    const lz = clamp(cam.z * 2.3, 1.5, 5), w = s2w(point.x, point.y);
    let { x, y } = point;
    if (touchLens) {
      const top = INSET_T + R + 4, bottom = vh - INSET_B - R - 4;
      const offset = R + 28;
      x = clamp(x, R + 5, vw - R - 5);
      const above = y - offset >= top || (y + offset > bottom && y > (top + bottom) / 2);
      y = clamp(above ? y - offset : y + offset, top, bottom);
    }
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.clip();
    ctx.fillStyle = stages[scene?.theme.id]?.surround || '#304b3d'; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    ctx.setTransform(dpr * lz, 0, 0, dpr * lz, dpr * (x - w.x * lz), dpr * (y - w.y * lz));
    ctx.fillStyle = '#fffaf0'; ctx.fillRect(-16, -16, scene.W + 32, scene.H + 32);
    scene.paint(ctx, { x0: w.x - R / lz, y0: w.y - R / lz, x1: w.x + R / lz, y1: w.y + R / lz }, currentAirFrame);
    drawSceneAir();
    drawTouchPlaces(performance.now());
    if (scene.sparkle) drawSparkleGlint(ctx, scene.sparkle);
    ctx.restore();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawEffect('lens-rim', x, y, R / .96);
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
    // 제목 화면 뒤 그림은 천천히 흐르기만 하므로 초당 20번만 다시 그린다
    if (mode === 'title' && scene && now - titleAt > 50) {
      titleAt = now;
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
  /* 별은 빠르기가 아니라 스스로 찾았는지로 준다: 힌트 없이 3개, 힌트 1~2번 2개, 그보다 많으면 1개 */
  function starsNow() {
    if (scene.targets.some(t => !t.found)) return 0;
    return st.hintsUsed === 0 ? 3 : st.hintsUsed <= 2 ? 2 : 1;
  }
  /* 예전 기록의 stars 는 시간 기준이라 이어받지 않고, look 값으로 새로 센다 */
  function saveBest() {
    const stars = starsNow();
    const b = store.get('best.' + st.theme.id, null) || {};
    store.set('best.' + st.theme.id, { look: Math.max(b.look || 0, stars), t: b.t == null ? st.final : Math.min(b.t, st.final) });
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
  function toast(msg, duration = 2600, title, atTray = false) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show'); hushBubble();
    t.classList.toggle('river-caption', atTray && !$('#tray').classList.contains('hidden'));
    if (title) { const head = el('b', 'toast-title'); head.textContent = title; t.prepend(head); }
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), duration);
  }
  function updateHud() {
    if (mode !== 'play') return;
    $('#time').textContent = fmt(elapsed());
    $('#count').textContent = scene.targets.filter(t => t.found).length + ' / ' + scene.targets.length;
    $('#hintN').textContent = st.hints;
    $('#btnHint').disabled = st.hints <= 0 || st.done;
    acornTick();
    $('#acornN').textContent = st.acorns;
    $('#acornChip').classList.toggle('hidden', st.done);
    $('#acornChip').classList.toggle('empty', !st.done && st.acorns <= 0);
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
  function openNote(title, text, src) {
    const note = $('#fieldNote'), image = $('#notePicture');
    $('#noteTitle').textContent = title;
    $('#noteText').textContent = text;
    image.hidden = !src;
    if (src) image.src = src;
    note.showModal();
    startReading(Infinity);
  }
  $('#fieldNote').addEventListener('close', stopReading);
  $('#lvName').addEventListener('click', () => {
    const req = st.request;
    if (req) openNote(req.from + '의 부탁 · ' + req.title, req.text);
  });

  const friendClues = {
    'tuba-otter': '커다란 금빛 튜바에 입을 대고 있어요.',
    'walnut-drummer': '양손에 북채를 하나씩 들고 호두 북을 쳐요.',
    'accordion-frog': '두 앞발 사이에 주름진 아코디언이 보여요.',
    'jam-lick': '달콤한 잼을 몰래 맛보는 다람쥐예요.',
    'cream-whiskers': '고양이 수염에 하얀 크림이 묻었어요.',
    'honey-run': '꿀병을 안고 뛰어요. 벌들이 뒤따라와요!',
    'apple-squirrel': '사과를 모으느라 두 볼이 빵빵해요.',
    'harvest-rabbit': '긴 귀를 쫑긋 세우고 사과를 따요.',
    'plum-catch': '앞발을 벌리고 떨어지는 자두를 받아요.'
  };
  /* 고정 친구 목록 그림은 원래 캐릭터 그림을 줄여 쓰므로, 투명 여백을 잘라 정사각에 꽉 차게 보여 준다(옆으로 긴 그림이 작아 보이지 않게) */
  /* 목록 그림은 모자이크로 가려 둔다. 색과 몸집만 보이고, 찾으면 또렷한 그림으로 바뀐다(revealCard).
     고정 친구 그림은 먼저 투명 여백을 자른 뒤 가린다. */
  const MOSAIC_CELLS = 12;
  function trayFace(img, crop, mosaic) {
    const step = () => {
      if (!img.naturalWidth || img.dataset.clear) return;
      if (crop && !img.dataset.cropped) { cropNow(img); if (img.dataset.cropped) return; }
      if (!mosaic) return;
      const w = img.naturalWidth, h = img.naturalHeight, cw = MOSAIC_CELLS, ch = Math.max(1, Math.round(MOSAIC_CELLS * h / w));
      // 한 번에 줄이면 칸 색이 한 점에서만 뽑혀 지저분해서, 4배 크기를 거쳐 두 번 줄인다
      const mid = document.createElement('canvas'); mid.width = cw * 4; mid.height = ch * 4;
      mid.getContext('2d').drawImage(img, 0, 0, mid.width, mid.height);
      const small = document.createElement('canvas'); small.width = cw; small.height = ch;
      const sg = small.getContext('2d', { willReadFrequently: true }); sg.drawImage(mid, 0, 0, cw, ch);
      // 가장자리 칸이 반투명이면 색이 바래 보여서, 몸이 조금이라도 걸친 칸은 진하게 채운다(실루엣이 힌트가 된다)
      try {
        const px = sg.getImageData(0, 0, cw, ch), d = px.data;
        for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 50 ? 255 : 0;
        sg.putImageData(px, 0, 0);
      } catch (err) {}
      const k = Math.ceil(140 / Math.max(cw, ch)), out = document.createElement('canvas');
      out.width = cw * k; out.height = ch * k;
      const g = out.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(small, 0, 0, out.width, out.height);
      img.dataset.clear = img.src;
      try { img.src = out.toDataURL(); } catch (err) { delete img.dataset.clear; }
    };
    img.addEventListener('load', step);
    if (img.complete) step();
  }
  function revealCard(card) {
    const im = card?.querySelector('img.portrait');
    if (im?.dataset.clear && im.src !== im.dataset.clear) { im.src = im.dataset.clear; card.classList.add('unveil'); }
  }
  function cropNow(img) {
    {
      if (img.dataset.cropped || !img.naturalWidth) return;
      const w = img.naturalWidth, h = img.naturalHeight, c = document.createElement('canvas');
      c.width = w; c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
      let d; try { d = g.getImageData(0, 0, w, h).data; } catch (err) { return; }
      let x0 = w, y0 = h, x1 = -1, y1 = -1;
      for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 24) {
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
      if (x1 < 0) return;
      const side = Math.max(x1 - x0, y1 - y0) + 8, out = document.createElement('canvas');
      out.width = out.height = side;
      out.getContext('2d').drawImage(c, x0, y0, x1 - x0 + 1, y1 - y0 + 1, (side - (x1 - x0)) / 2, (side - (y1 - y0)) / 2, x1 - x0 + 1, y1 - y0 + 1);
      img.dataset.cropped = '1';
      img.src = out.toDataURL();
    }
  }
  function buildTray() {
    const tray = $('#tray'); tray.innerHTML = '';
    for (const t of scene.targets) {
      const card = el(st.request ? 'button' : 'div', 'card'); card.dataset.id = t.id; card.title = t.desc;
      if (t.touchPlace) card.appendChild(el('small', 'hide-tag', '소품 속'));
      if (t.bystander) card.classList.add('request-friend');
      const face = portrait(t.def, 'tray', 68, t.tray || localArt(scene.theme, 'ui/tray/' + t.id));
      trayFace(face, t.bystander, !t.found);
      card.appendChild(face);
      card.appendChild(el('div', 'nm', t.name));
      card.addEventListener('mouseenter', () => showClue(t, 9000));
      card.addEventListener('focus', () => showClue(t, 9000));
      if (st.request) {
        card.type = 'button';
        card.setAttribute('aria-label', t.name + ' · 생김새 보기');
        // 찾기 전에는 쪽지에도 모자이크 그림과 생김새 힌트만 보여 준다
        card.addEventListener('click', () => t.found && yearReady(t) ? showYearEnding(t)
          : openNote(t.name, t.found ? t.desc : '생김새 힌트 · ' + clueText(t), t.found ? t.touchPlace?.inside.src || t.ent.art?.src || card.querySelector('img').src : card.querySelector('img').src));
      }
      tray.appendChild(card);
    }
    tray.scrollLeft = 0; tray.scrollTop = 0;
    clueAt = 0; clueHold = 0; showClue(null);
  }
  /* 목록 위 "생김새 쪽지": 아직 못 찾은 친구의 외형 힌트를 몇 초마다 하나씩 돌려 보여 준다.
     목록 그림에 손을 올리면 그 친구 힌트로 바로 바뀐다. */
  let clueAt = 0, clueHold = 0, clueId = null;
  function clueText(t) {
    const d = (t.desc || '').replace(/\s*어딘가 속에 숨어 있어요.*$/, '').trim();
    return d.split(/(?<=[.!?])\s+/)[0];
  }
  function showClue(t, hold) {
    const box = $('#clue');
    if (mode !== 'play' || !scene) { box.classList.add('hidden'); return; }
    const left = scene.targets.filter(q => !q.found);
    if (!t || t.found) t = left.length ? left[(left.findIndex(q => q.id === clueId) + 1) % left.length] : null;
    document.querySelectorAll('#tray .card.clue-on').forEach(c => c.classList.remove('clue-on'));
    if (!t) { clueId = null; box.classList.add('hidden'); syncTrayInset(); return; }
    clueId = t.id; clueAt = performance.now(); if (hold) clueHold = clueAt + hold;
    box.replaceChildren(el('small', null, '생김새 힌트'), el('b', null, t.name), el('span', null, clueText(t)));
    box.classList.remove('hidden');
    document.querySelector('#tray .card[data-id="' + t.id + '"]')?.classList.add('clue-on');
    syncTrayInset();
  }
  setInterval(() => {
    if (mode !== 'play' || !scene || $('#clue').classList.contains('hidden') || document.hidden) return;
    const now = performance.now();
    if (now > clueHold && now - clueAt > 5200) showClue(null);
  }, 500);
  /* 쪽지는 목록 바로 위(넓은 화면의 옆 목록이면 목록 아래)에 붙이고, 그만큼 그림판 아래 여백을 늘린다 */
  function trayInset() {
    const tray = $('#tray'), box = $('#clue'), grid = getComputedStyle(tray).display === 'grid';
    const r = tray.getBoundingClientRect(), shown = !box.classList.contains('hidden');
    box.classList.toggle('side', grid);
    if (grid) { box.style.top = Math.round(r.bottom + 8) + 'px'; box.style.bottom = ''; }
    else { box.style.top = ''; box.style.bottom = Math.round(innerHeight - r.top + 8) + 'px'; }
    // 강변의 작은 장면은 대사로 주위 얼굴을 가리지 않도록 기존 힌트 자리에서 읽는다.
    const message = $('#toast');
    message.classList.toggle('side', grid);
    message.style.setProperty('--tray-edge', grid ? box.style.top : box.style.bottom);
    return grid ? 14 : tray.offsetHeight + 28 + (shown ? box.offsetHeight + 8 : 0);
  }
  function syncTrayInset() {
    if (mode === 'play' && trayInset() !== INSET_B) resize();
  }
  /* 목록이 옆으로 더 이어지면 그쪽 가장자리를 흐리게 해 밀어 볼 수 있음을 알린다 */
  function syncTrayEdges() {
    const tray = $('#tray'), max = tray.scrollWidth - tray.clientWidth;
    tray.classList.toggle('more-l', tray.scrollLeft > 4);
    tray.classList.toggle('more-r', tray.scrollLeft < max - 4);
  }
  $('#tray').addEventListener('scroll', syncTrayEdges, { passive: true });
  window.addEventListener('resize', syncTrayEdges);

  /* 부탁과 성장 기록은 장소별로 나누고 숨는 손님은 같은 원화와 목록 그림을 쓴다. */
  const stages = {
    picnic: {
      requests: picnicRequests, spot: picnicMySpot, label: art => picnicEditor.label(art),
      clues: friendClues, voices: picnicBystanderLines, props: picnicPropLines, guests: picnicTargetLines,
      friendLines: picnicFriendLines, surround: '#304b3d'
    },
    lighthouse: {
      requests: lighthouseRequests, spot: lighthouseMySpot, label: art => lighthouseLabels[art] || picnicEditor.label(art),
      clues: lighthouseClues, voices: lighthouseBystanderLines, props: lighthousePropLines,
      guests: lighthouseTargetLines, surround: '#455a5a'
    },
    greenhouse: {
      requests: greenhouseRequests, spot: greenhouseMySpot, label: art => greenhouseLabels[art] || picnicEditor.label(art),
      clues: greenhouseClues, voices: greenhouseBystanderLines, props: greenhousePropLines,
      guests: greenhouseTargetLines, surround: '#3d5148'
    }
  };
  for (const pack of stagePackList()) {
    stages[pack.id] = {
      requests: pack.requests, spot: pack.mySpot, label: art => pack.labels[art] || picnicEditor.label(art),
      clues: pack.clues, voices: { ...picnicBystanderLines, ...pack.voices }, props: pack.propLines, guests: pack.guestLines, surround: pack.surround
    };
  }
  function nextRequest(theme = st.theme) {
    const list = stages[theme.id].requests;
    const previous = store.get('request.' + theme.id, '');
    return list[(list.findIndex(r => r.id === previous) + 1) % list.length];
  }
  function localArt(theme, art) {
    return sceneArtUrl(theme.id, art);
  }
  const growth = (theme = st.theme) => {
    const g = store.get('growth.' + theme.id, null) || {};
    return { done: g.done || {}, gifts: g.gifts || [], guests: g.guests || [], met: g.met || {}, place: { props: g.place?.props || [], guests: g.place?.guests || [] } };
  };
  const saveGrowth = (g, theme = st.theme) => store.set('growth.' + theme.id, g);
  function spotDecor(place, spot) {
    if (!spot) return [];
    const b = spot.blanket, list = [{ art: b.art, x: b.x, y: b.y, size: b.size }];
    place.props.slice(0, spot.propSlots.length).forEach((art, i) => {
      const [x, y] = spot.propSlots[i]; list.push({ art, x, y, size: spot.propSize?.[art.slice(6)] || (art.startsWith('props/sparkle-') ? 8 : 14) });
    });
    place.guests.slice(0, spot.guestSlots.length).forEach((id, i) => {
      const [x, y] = spot.guestSlots[i]; list.push({ art: 'targets/' + id, x, y, guest: id, size: spot.guestScale || 1 });
    });
    return list;
  }
  /* 친해진 정도: 0 처음, 1 세 번째 만남부터, 2 여섯 번째 만남부터(사연) */
  const FRIEND_STEPS = [3, 6];
  const friendStage = id => { const n = growth().met[id] || 0; return n >= FRIEND_STEPS[1] ? 2 : n >= FRIEND_STEPS[0] ? 1 : 0; };
  /* 숨는 손님마다 숨는 솜씨: 1 친해짐(3번째 만남부터), 2 단짝(6번째부터). 솜씨가 좋을수록 소품 뒤에 반쯤 가려진 자리를 고른다 */
  const hideSkills = th => { const met = growth(th).met, out = {}; for (const def of th.cast || []) { const n = met[def.id] || 0; if (n >= FRIEND_STEPS[0]) out[def.id] = n >= FRIEND_STEPS[1] ? 2 : 1; } return out; };
  function requestTheme(th, req, place, hide, crouch) {
    if (!req) return th;
    const seated = place.guests, spot = stages[th.id].spot;
    // 내 자리에 앉은 손님은 이번 판에 숨지 않는다. 같은 친구가 둘 보이면 헷갈리기 때문이다.
    return { ...th, requestId: req.id, searchCount: req.guests, items: [], cast: (th.cast || CAST_LIST).filter(d => !seated.includes(d.id)),
      decor: spotDecor(place, spot), hides: spot?.hides || [], hideSkill: hide || {}, crouch: crouch || {} };
  }
  function addRequestTargets(sc, req) {
    if (!req) return;
    const fixed = [];
    for (const key of req.fixed) {
      const ent = sc.ents.find(e => e.editObject?.art === 'animals/' + key && !e.isTarget);
      if (!ent) continue;
      ent.isTarget = true;
      const stage = stages[sc.theme.id];
      const name = stage.label('animals/' + key);
      fixed.push({ id: key, name, desc: stage.clues[key] || name, ent, found: false, foundAt: 0, bystander: true,
        tray: localArt(sc.theme, 'animals/' + key) });
    }
    sc.targets = fixed.concat(sc.targets);
  }
  /* fresh 가 아니면 저장된 판이 있을 때 그 판을 이어서 연다. reqId 를 주면 그 부탁으로 새 판을 연다 */
  function setStageAddress(id) {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    const url = new URL(location.href);
    if (id) url.searchParams.set('stage', id);
    else url.searchParams.delete('stage');
    if (url.href !== location.href) history.replaceState(history.state, '', url);
  }
  function prepareTouchPlaces(sc, req) {
    if (!req || !touchPlaces[sc.theme.id]) return;
    const unit = sc.H / 400;
    const planned = !!stagePacks[sc.theme.id]?.guestPlan;
    const occupied = planned ? null : sc.ents.filter(e => e.art && !e.paintedInBackdrop);
    sc.touchables = [];
    for (const [key, px, py, size, line] of touchPlaces[sc.theme.id]) {
      const path = sc.theme.id + '/touch/' + key;
      const closed = layerImages[path + '-closed'], open = layerImages[path + '-open'];
      if (!closed || !open) continue;
      const cw = closed.sourceWidth || closed.naturalWidth, ch = closed.sourceHeight || closed.naturalHeight;
      const h = size * unit, w = Math.min(h * cw / ch, 36 * unit);
      const height = w * ch / cw;
      if (planned) {
        const x = px * sc.W / 600, y = py * unit;
        sc.touchables.push({ x, y, bx0: x - w / 2, bx1: x + w / 2, by0: y - height, by1: y,
          key, closed, open, art: closed, line, until: 0 });
        continue;
      }
      // 원래 구역 안에서 다른 친구의 얼굴과 겹치는 면적이 가장 작은 자리를 찾는다.
      let best = null, cost = Infinity;
      for (let dy = -20; dy <= 20; dy += 4) for (let dx = -24; dx <= 24; dx += 4) {
        const x = (px + dx) * sc.W / 600, y = (py + dy) * unit;
        const spot = { x, y, bx0: x - w / 2, bx1: x + w / 2, by0: y - height, by1: y };
        if ((dx || dy) && (spot.bx0 < 0 || spot.bx1 > sc.W || spot.by0 < 0 || y > sc.H ||
            stagePacks[sc.theme.id]?.onAwning?.(px + dx, py + dy) || behindScenery(sc, y, x, y - height / 2))) continue;
        let overlap = .03 * (dx * dx + dy * dy);
        for (const e of occupied) {
          const area = Math.max(0, Math.min(spot.bx1, e.bx1) - Math.max(spot.bx0, e.bx0)) *
            Math.max(0, Math.min(y, e.by1) - Math.max(spot.by0, e.by0)) / (unit * unit);
          // 작은 소품이 통째로 가려지는 경우를 넓은 그림의 가장자리가 겹칠 때보다 무겁게 센다.
          const fraction = area * unit * unit / ((e.bx1 - e.bx0) * (e.by1 - e.by0));
          overlap += area * (e.isTarget || e.isStory ? 8 : 1) + 900 * fraction ** 2;
        }
        if (overlap < cost) { best = spot; cost = overlap; }
      }
      const place = Object.assign(best, { key, closed, open, art: closed, line, until: 0 });
      occupied.push(place);
      sc.touchables.push(place);
    }
    if (!sc.touchables.length) return;
    const shuffled = planned ? null : shuffledCast(sc.rng, sc.touchables);
    const guests = sc.targets.filter(t => !t.bystander && t.ent.art);
    const t = planned ? guests.find(guest => guest.inside)
      : guests.length && sc.rng.chance(.75) ? sc.rng.pick(guests) : null;
    const place = planned ? sc.touchables.find(p => p.key === t?.inside) : shuffled[0];
    if (t && place) {
      const original = t.ent;
      sc.paintOrder = sc.paintOrder.filter(e => e !== original);
      sc.ents = sc.ents.filter(e => e !== original);
      place.target = t;
      place.inside = original.standArt || original.art;
      // 이번 판에 숨은 한 손님의 놀란 모습만 미리 읽는다.
      cachedPicture(sceneArtUrl('picnic', 'targets/' + t.id + '-surprised')).then(image => {
        if (image.ok) { place.reaction = image; dirty = true; }
      });
      t.touchPlace = place;
      t.ent = place;
      t.desc += ' 어딘가 속에 숨어 있어요. 소품을 눌러 보세요.';
    }
    if (!planned) {
      const neighbors = shuffledCast(sc.rng, sc.ents.filter(e => !e.isTarget && e.editObject?.art?.startsWith('animals/') &&
        sceneArtOwner(sc.theme.id, e.editObject.art) === sc.theme.id));
      shuffled.slice(1, 4).forEach((place, i) => {
        const e = neighbors[i];
        if (!e) return;
        place.inside = e.art;
        const id = e.editObject.art.slice(8);
        place.line = stages[sc.theme.id].voices[id] || '쉿, 여기가 제 비밀 쉼터예요!';
      });
    }
    /* 소품은 장면 위에 따로 그리므로, 소품보다 앞(발이 아래)에 선 그림을 기억해 두었다가 소품 위에 다시 그린다.
       그래야 앞에 선 친구·찾을 대상이 소품에 가려지지 않고, 그 친구를 누르면 소품 대신 그 친구가 눌린다 */
    for (const place of sc.touchables) {
      const top = place.by1 - (place.by1 - place.by0) * 1.25;
      place.front = (sc.paintOrder || sc.ents).filter(e => e.art && !e.paintedInBackdrop && !e.path && !e.visitor &&
        e.by1 > place.by1 + 1 && e.bx1 > place.bx0 && e.bx0 < place.bx1 && e.by1 > top && e.by0 < place.by1);
    }
    sc.touchGuideUntil = store.get('touch.tried', false) ? 0 : performance.now() + 17000;
  }

  function drawTouchPlaces(now) {
    for (const place of scene.touchables || []) {
      const w = place.bx1 - place.bx0, h = place.by1 - place.by0;
      const open = now < place.until;
      place.art = open ? place.open : place.closed;
      ctx.save();
      ctx.translate(place.x, place.y);
      if (open && !reduceMotion) {
        const age = now - place.openedAt;
        if (age < 600) ctx.rotate(.085 * Math.sin(age / 48) * (1 - age / 600));
      }
      ctx.drawImage(place.art, -w / 2, -h, w, h);
      if (open && place.inside) {
        const face = place.reaction || place.inside;
        const ph = h * .87, pw = ph * face.naturalWidth / face.naturalHeight;
        ctx.drawImage(face, -pw / 2, -h * 1.23, pw, ph);
      }
      if (scene.touchGuideUntil > now && place === scene.touchables[0]) {
        ctx.fillStyle = '#fff2ae'; ctx.font = 'bold ' + Math.round(h * .5) + 'px serif';
        ctx.globalAlpha = reduceMotion ? 1 : .7 + .3 * Math.sin(now / 260);
        ctx.fillText('✦', w * .22, -h * .78);
      }
      ctx.restore();
      const fg = foregroundCutout(scene);
      if (place.front?.length || fg) {
        const top = place.by1 - h * 1.25;
        ctx.save(); ctx.beginPath(); ctx.rect(place.bx0 - w * .1, top, w * 1.2, place.by1 - top + 2); ctx.clip();
        for (const e of place.front || []) drawEnt(ctx, e, currentAirFrame);
        if (fg) ctx.drawImage(fg, 0, 0, scene.W, scene.H);
        ctx.restore();
      }
      if (open) dirty = true;
    }
  }

  function tryTouchPlace(p, sx, sy) {
    const now = performance.now();
    const place = scene.touchables?.findLast(e => {
      // 열자마자 생긴 빈 공간이나 튀어나온 친구를 다시 눌러도 같은 소품 반응으로 처리한다.
      if (now < e.until) return p.x >= e.bx0 && p.x <= e.bx1 &&
        p.y >= e.by0 - (e.inside ? .23 * (e.by1 - e.by0) : 0) && p.y <= e.by1;
      return opaqueAt({ ...e, art: e.closed }, p.x, p.y) && !e.front?.some(f => opaqueAt(f, p.x, p.y));
    });
    if (!place) return false;
    if (now < place.until) return true;
    scene.touchGuideUntil = 0;
    store.set('touch.tried', true);
    place.openedAt = now; place.until = now + 2500; dirty = true;
    if (place.target && !place.target.found) found(place.target, sx, sy);
    else if (place.target && yearReady(place.target)) showYearEnding(place.target);
    else { cue('story'); say(place, place.target ? targetLine(place.target) : place.line, 2600, '들춰 보니…'); }
    return true;
  }

  // 첫 화면을 바로 조작할 수 있게 한 다음 확대용 원화를 같은 그림 객체에 교체한다.
  let riverDetails, detailRetries = 0;
  function prepareRiverDetails() {
    if (riverDetails) return;
    const images = Object.values(layerImages).filter(im => im.overview);
    if (!images.length) return;
    const original = riverLoader(riverFiles);
    const label = $('#downloadLabel');
    const bar = $('#downloadBar'), count = $('#downloadCount');
    let done = 0;
    label.textContent = '플레이 가능 · 확대용 그림 준비 중';
    bar.max = images.length;
    bar.value = 0;
    count.textContent = '0% · 0/' + images.length + '장';
    riverDetails = Promise.all(images.map(async image => {
      const full = await original(image.artPath);
      if (!full.ok) return false;
      const previous = image.src;
      image.src = full.src;
      try {
        await image.decode();
      } catch {
        image.src = previous;
        return false;
      }
      bar.value = ++done;
      count.textContent = Math.floor(100 * done / images.length) + '% · ' + done + '/' + images.length + '장';
      delete image.overview;
      toneCache.delete(image);
      alphaCache.delete(image);
      URL.revokeObjectURL(previous);
      dirty = true;
      viewKey = '';
      return true;
    })).then(results => {
      if (scene?.theme.id === 'blossom-river') setScene(scene);
      if (results.every(Boolean)) {
        label.textContent = '그림 다운로드 완료';
        $('#download').classList.add('hidden');
      } else if (detailRetries++ < 1) {
        riverDetails = null;
        label.textContent = '플레이 가능 · 일부 확대용 그림을 다시 받습니다';
        setTimeout(prepareRiverDetails, 15000);
      } else label.textContent = '플레이 가능 · 일부 확대용 그림을 받지 못했어요';
    });
  }

  let waitingForStage = false;
  async function prepareStage(th) {
    const box = $('#download'), label = $('#downloadLabel'), bar = $('#downloadBar');
    box.classList.remove('hidden');
    label.textContent = waitingForStage ? '다운로드 후 바로 시작해요' : '기본 화면 다운로드 중';
    const ready = await loadStage(th, '', (done, total) => {
      bar.max = total;
      bar.value = done;
      $('#downloadCount').textContent = Math.floor(100 * done / total) + '% · ' + done + '/' + total + '장';
    });
    label.textContent = ready ? '플레이 준비 완료' : '그림을 받지 못했어요. 스테이지를 다시 눌러 주세요.';
    if (ready && th.id === 'blossom-river') setTimeout(prepareRiverDetails, 220);
    return ready;
  }

  function startLevel(th, fresh, reqId) {
    if (!playableThemes.includes(th) || waitingForStage || !$('#loading').classList.contains('hidden')) return;
    // 미리 받는 중에 눌러도 같은 다운로드를 기다렸다가 한 번만 시작한다.
    if (!th.build && !sceneImages[th.id]) {
      waitingForStage = true;
      prepareStage(th).then(ok => {
        waitingForStage = false;
        if (ok) startLevel(th, fresh, reqId);
      });
      return;
    }
    initAudio();
    $('#loading').classList.remove('hidden');
    setTimeout(async () => {
      const picnic = th.id === 'picnic' ? picnicEditor.readProject() : null;
      let save = fresh ? null : loadSave(th);
      const planned = !!stagePacks[th.id]?.guestPlan;
      const seed = planned ? 1000 : save ? save.seed : (Math.random() * 2147483647) | 0;
      const requests = stages[th.id].requests;
      const req = requests.find(r => r.id === (save ? save.request : reqId)) || (save ? null : nextRequest(th));
      // 예전 편집본에서 빠진 부탁 친구만 이번 판의 기본 자리에 되돌린다.
      if (req && picnic) {
        const placed = new Set(picnic.zones.flatMap(z => z.objects.map(o => o.art)));
        const missing = new Set(req.fixed.map(id => 'animals/' + id).filter(art => !placed.has(art)));
        if (missing.size) for (const base of picnicStoryZones) {
          const zone = picnic.zones.find(z => z.id === base.id);
          for (const obj of picnicObjects(base)) if (missing.delete(obj.art)) zone.objects.push(obj);
        }
      }
      // 이번 부탁에서 받은 선물과 손님은 다음 판에 앉는다. 이어하기는 판을 열 때의 배치를 쓴다.
      const place = req ? save?.place || growth(th).place : undefined;
      // 꼭꼭 숨는 친구: 판을 열 때의 친해진 정도로 손님이 숨는 솜씨를 정한다. 이어하기는 그때 값을 쓴다.
      const hide = req ? save?.hide || hideSkills(th) : undefined;
      // 단짝 솜씨(R65)로 숨는 손님은 웅크린 그림으로 숨는다. 그림을 받은 뒤에 자리를 고른다
      const crouch = hide ? await crouchArt(th, hide) : null;
      const sc = buildScene(requestTheme(th, req, place, hide, crouch), seed, picnic?.zones, picnic?.look);
      if (finaleDone(th)) sc.aurora = true;
      addRequestTargets(sc, req);
      if (!planned) liftStories(sc, th);
      if (req && sc.targets.length !== req.fixed.length + req.guests) {
        $('#loading').classList.add('hidden');
        toast(th.name + '의 친구 그림을 모두 불러오지 못했어요. 새로고침해 주세요.');
        return;
      }
      const sig = sceneSig(sc), stale = !!save && save.sig !== sig;
      // 고정 배치로 바뀌어도 같은 부탁에서 이미 찾은 친구의 기록은 이어 간다.
      if (stale && (!planned || !req || save.request !== req.id)) save = null;
      prepareTouchPlaces(sc, req);
      st.sparkle = req ? placeSparkle(sc, th, save?.sparkle) : null;
      if (req) store.set('request.' + th.id, req.id);
      st.request = req;
      st.place = place;
      st.hide = hide;
      st.reward = null;
      setScene(sc);
      mode = 'play';
      setStageAddress(th.id);
      document.body.classList.add('picnic-play');
      Object.assign(st, { theme: th, t0: performance.now(), pausedMs: 0, hiddenAt: 0, penalty: 0, misses: 0, hints: HINTS, hintsUsed: 0, done: false, final: 0, readFrom: 0, readTo: 0, browse: false, seed, sig });
      if (save) {
        for (const t of sc.targets) if (save.found.includes(t.id)) { t.found = true; standUp(t); }
        const done = (!!save.done || stale) && sc.targets.every(t => t.found);
        if (done && th.id === 'greenhouse' && save.rainbow) sc.rainbow = true;
        Object.assign(st, { t0: performance.now() - (save.time || 0) * 1000, misses: save.misses || 0, hints: save.hints ?? HINTS, hintsUsed: save.hintsUsed || 0,
          done, browse: done, final: done ? save.time || 0 : 0 });
      }
      $('#btnDone').classList.toggle('hidden', !st.done);
      music.currentTime = 0;
      syncMusic();
      marks = []; confetti = []; hint = null; emotes = []; pokes = []; st.acorns = ACORNS; st.acornAt = performance.now(); hushBubble();
      buildTray();
      syncQuestButton();
      $('#tray').classList.remove('hidden'); INSET_B = trayInset(); calcMinZ();
      const title = $('#lvName');
      title.disabled = !req;
      title.replaceChildren(el('span', 'full-title', req ? req.title : th.name), el('span', 'short-title', '부탁'));
      title.setAttribute('aria-label', req ? req.title + ' · 부탁 다시 읽기' : th.name);
      $('#title').classList.add('hidden'); $('#result').classList.add('hidden'); $('#decor').classList.add('hidden');
      $('#hud').classList.remove('hidden'); $('#tray').classList.remove('hidden');
      $('#loading').classList.add('hidden');
      updateHud(); resize(); fit(); syncTrayEdges();
      // 세로 휴대폰은 현재 부탁의 구역을 넓게 보여 주고, 이어하기에서는 저장한 시점을 유지한다.
      if (!save && req && vw <= 560 && vh > vw) {
        const group = sc.targets.filter(t => t.bystander);
        const room = vh - INSET_T - INSET_B;
        cam.z = Math.max(minZ, Math.min(minZ * 2.5, (room - 20) / sc.H));
        if (group.length) cam.x = group.reduce((sum, t) => sum + t.ent.x, 0) / group.length;
        clampCam();
      }
      if (save) {
        for (const t of sc.targets) if (t.found) document.querySelector('#tray .card[data-id="' + t.id + '"]')?.classList.add('found');
        if (save.cam) { cam.x = save.cam.x; cam.y = save.cam.y; cam.z = clamp(save.cam.z, minZ, MAXZ); clampCam(); dirty = true; }
        const left = sc.targets.filter(t => !t.found).length;
        toast(left ? '앞으로 ' + left + '가지 남았어요. 보던 자리에서 이어서 찾아보세요!' : '모두 찾았어요. 천천히 구경하다가 ‘마치기’를 눌러요.', 3600, stale ? '새 배치에서 같은 친구의 발견 기록을 이어가요' : '이어서 하기');
      } else if (req) {
        startReading(7000);
        toast((stale ? '그림 배치가 바뀌어 새 판으로 시작해요. ' : '') + req.text, 7000, req.from + '의 부탁');
      } else toast((stale ? '그림 배치가 바뀌어 새 판으로 시작해요. ' : '') + '숨은 친구와 물건 ' + sc.targets.length + '가지를 모두 찾아보세요!');
      saveProgress();
    }, 60);
  }
  function toTitle() {
    saveProgress(); setStageAddress(null);
    resetPointers();
    mode = 'title'; camAnim = null; hint = null; marks = []; confetti = []; emotes = []; hushBubble();
    clearTimeout(toastTimer); $('#toast').classList.remove('show');
    syncMusic();
    $('#hud').classList.add('hidden'); $('#tray').classList.add('hidden'); $('#clue').classList.add('hidden'); $('#result').classList.add('hidden'); $('#decor').classList.add('hidden');
    $('#btnDone').classList.add('hidden');
    $('#title').classList.remove('hidden');
    document.body.classList.remove('picnic-play'); resize();
    refreshBest(); showQuest(); dirty = true;
  }

  const STORY_MS = 5800;
  /* 이야기 장면은 세거나 모으지 않는다. 누르면 그 장면의 글만 보여 준다 */
  function readStory(story) {
    cue('story');
    startReading(STORY_MS);
    const reacting = startRiverReaction(scene, story.ent);
    if (!reacting) poke(story.ent, .6);
    toast(story.caption, STORY_MS, story.chapter || story.zone?.name || '그림 속 이야기', reacting);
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
    if (art && art.startsWith('animals/')) return { name: stages[st.theme.id].label(art), key: art.slice(8), ent: e };
    if (art && art.startsWith('props/')) return { name: stages[st.theme.id].label(art), prop: art.slice(6), ent: e };
    return { name: CAST_LIST.find(d => d.id === e.tid)?.name || '이 친구', ent: e };
  }
  function meetBystander(who) {
    const stage = stages[st.theme.id];
    const line = (who.key && stage.voices[who.key]) || (who.prop && (stage.props[who.prop] || picnicPropLines[who.prop])) || '';
    const title = who.name, e = who.ent;
    const text = line || (st.done ? '반가워요! 천천히 구경해요.' : bystanderLine(who));
    const reacting = startRiverReaction(scene, e);
    if (!reacting) { poke(e); if (entAlive(e)) emote(e, emoteOf(e)); }
    /* 강변 연출 중에는 힌트 자리에, 그 밖의 동물은 머리 위에, 소품 안내는 위쪽 알림에 띄운다. */
    if (reacting || who.prop || !entAlive(e)) toast(text, line ? 4200 : 2600, title, reacting);
    else say(e, text, line ? 4200 : 2600, title);
    dirty = true; saveProgress();
  }
  /* 찾는 물건과 헷갈리기 쉬운 소품. 누르면 벌점 대신 어떤 것을 찾아야 하는지 알려 준다 */
  const LOOKALIKES = {
    apple: ['fruit-crates', 'market-barrow', 'jam-hamper', 'fruit-press', 'tart-stand', 'pastry-cart', 'picnic-blanket', 'apple-tree', 'apple-handcart', 'apple-pear-basket', 'plum-barrow', 'pie-box'],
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
  const targetLine = t => {
    const stage = stages[st.theme.id], level = friendStage(t.id);
    const special = level && stage.friendLines?.[t.id]?.[level - 1];
    return special || (t.bystander ? stage.voices : stage.guests)[t.id] || '';
  };
  // 장소별 기존 만남 기록을 그대로 읽으므로 이전에 찾은 손님도 이어진다.
  const yearReady = t => !t.bystander && !!yearEndings[t.id] && seasonThemes.every(th => growth(th).met[t.id] > 0);
  function showYearEnding(t) {
    openNote(t.name + ' · 한 해의 마지막 장', yearEndings[t.id], sceneArtUrl('picnic', 'stories/year-' + t.id));
  }
  const friendTitle = t => t.name + ['', ' · 친해졌어요', ' · 단짝이 됐어요'][friendStage(t.id)];
  /* 단짝 사연 장면(R8): 피크닉 고정 친구가 단짝이 되는 순간(여섯 번째 만남) 사연 그림을 펼쳐 보인다. 다시 누르면 또 볼 수 있다 */
  const FRIEND_STORIES = { picnic: ['tuba-otter', 'walnut-drummer', 'accordion-frog', 'jam-lick', 'cream-whiskers', 'honey-run', 'apple-squirrel', 'harvest-rabbit', 'plum-catch'] };
  const friendStory = t => t.bystander && friendStage(t.id) === 2 && FRIEND_STORIES[st.theme.id]?.includes(t.id) &&
    'assets/scenes/' + st.theme.id + '/stories/friend-' + t.id + '.png' + (sceneImageVersions[st.theme.id] || '');

  /* 도토리 기회: 찾는 중에 찾을 대상이 아닌 곳(빈 땅, 구경꾼, 소품, 이야기)을 누르면 하나씩 든다.
     4초마다 하나씩 다시 차고, 다 쓰면 하나가 찰 때까지 누를 수 없다. 판이 끝나지는 않는다.
     찾을 대상을 맞히는 클릭과, 다 찾은 뒤 구경하는 클릭에는 들지 않는다 */
  const ACORNS = 8, ACORN_MS = 4000;
  function acornTick(now = performance.now()) {
    if (st.acorns >= ACORNS) { st.acornAt = now; return; }
    while (st.acorns < ACORNS && now - st.acornAt >= ACORN_MS) { st.acorns++; st.acornAt += ACORN_MS; }
    if (st.acorns >= ACORNS) st.acornAt = now;
  }
  function outOfAcorns() {
    if (st.done) return false;
    acornTick();
    if (st.acorns > 0) return false;
    cue('miss'); hushBubble(); shakeAcorns();
    toast('도토리를 다 썼어요. 다람쥐가 주워 올 때까지 눈으로 찾아봐요!', 2400, '잠깐만요');
    return true;
  }
  function spendAcorn() {
    if (st.done) return;
    acornTick();
    st.acorns = Math.max(0, st.acorns - 1);
    if (!st.acorns) shakeAcorns();
    updateHud();
  }
  function shakeAcorns() { const c = $('#acornChip'); c.classList.remove('penalty'); void c.offsetWidth; c.classList.add('penalty'); }
  /* 그림의 그 자리 픽셀이 불투명한지 본다. 그림마다 한 번만 픽셀을 읽어 둔다 */
  const alphaCache = new WeakMap();
  function alphaOf(img) {
    let a = alphaCache.get(img);
    if (!a) {
      const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
      if (!w || !h) return null;
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(img, 0, 0);
      try { a = { w, h, d: g.getImageData(0, 0, w, h).data }; } catch (err) { return null; }
      alphaCache.set(img, a);
    }
    return a;
  }
  /* 그림에서 처음으로 불투명한 줄이 캔버스 위에서 몇 할 아래에 있는지(0~1) */
  function opaqueTop(img) {
    const a = alphaOf(img);
    if (!a) return 0;
    for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) if (a.d[(y * a.w + x) * 4 + 3] > 40) return y / a.h;
    return 0;
  }
  function opaqueAt(e, x, y) {
    if (!e.art || x < e.bx0 || x > e.bx1 || y < e.by0 || y > e.by1) return false;
    const a = alphaOf(e.art);
    if (!a) return true;
    let u = (x - e.bx0) / (e.bx1 - e.bx0);
    if (e.flip) u = 1 - u;
    const px = Math.min(a.w - 1, Math.floor(u * a.w)), py = Math.min(a.h - 1, Math.floor((y - e.by0) / (e.by1 - e.by0) * a.h));
    return a.d[(py * a.w + px) * 4 + 3] > 40;
  }
  function clickAt(sx, sy) {
    if (mode !== 'play' || (st.done && !st.browse)) return;
    const p = s2w(sx, sy);
    if (p.x < 0 || p.y < 0 || p.x > scene.W || p.y > scene.H) return;
    if (tryTouchPlace(p, sx, sy)) return;
    if (outOfAcorns()) return;
    const tol = 5 + 9 / cam.z; let best = null, bd = 1e9, onFound = false, again = null;
    /* 다른 그림의 보이는 픽셀을 누르면 그 그림을 누른 것으로 본다. 찾을 대상 둘레의 여유 판정은 빈 곳을 눌렀을 때만 쓴다 */
    const blocker = scene.ents.find(o => !o.isTarget && !o.paintedInBackdrop && opaqueAt(o, p.x, p.y));
    for (const t of scene.targets) {
      const e = t.ent;
      if (t.touchPlace) continue;
      // 웅크린 단짝은 캔버스 위쪽이 비어 있으므로, 몸이 있는 높이(hitTop)부터만 누른 것으로 본다
      const top = e.hitTop ?? e.by0;
      if (p.x < e.bx0 - tol || p.x > e.bx1 + tol || p.y < top - tol || p.y > e.by1 + tol) continue;
      if (behindScenery(scene, e.depth, p.x, p.y)) continue;
      if (blocker && !opaqueAt(e, p.x, p.y)) continue;
      if (t.found) { onFound = true; again = t; continue; }
      const d = Math.hypot(p.x - (e.bx0 + e.bx1) / 2, p.y - (top + e.by1) / 2);
      if (d < bd) { bd = d; best = t; }
    }
    if (best) { found(best, sx, sy); return; }
    const quest = questStoryAt(p);
    if (quest) { solveQuest(quest, sx, sy); return; }
    const sp = scene.sparkle;
    if (sp && !st.sparkle?.taken && (opaqueAt(sp, p.x, p.y) || Math.hypot(p.x - (sp.bx0 + sp.bx1) / 2, p.y - (sp.by0 + sp.by1) / 2) < tol + (sp.bx1 - sp.bx0) / 2)) { takeSparkle(sx, sy); return; }
    // 단짝 친구의 보이는 부분을 다시 누르면 겹친 구경꾼보다 먼저 사연 그림을 펼친다
    if (again && friendStory(again) && opaqueAt(again.ent, p.x, p.y)) { poke(again.ent); emote(again.ent, 'heart'); openNote(friendTitle(again), targetLine(again), friendStory(again)); return; }
    if (again && yearReady(again) && opaqueAt(again.ent, p.x, p.y)) { showYearEnding(again); return; }
    spendAcorn();
    const stories = scene.stories || [];
    const underPointer = stories.filter(({ ent: e }) =>
      p.x >= e.bx0 && p.x <= e.bx1 && p.y >= e.by0 && p.y <= e.by1 && !behindScenery(scene, e.depth, p.x, p.y));
    const story = underPointer.at(-1);
    /* 이야기 장면과 구경꾼이 겹치면 누른 자리에 더 가까운 쪽을 고른다. 그래야 가려진 친구도 누를 수 있다 */
    const who = bystanderAt(p);
    const far = e => Math.hypot(p.x - (e.bx0 + e.bx1) / 2, p.y - (e.by0 + e.by1) / 2) / Math.max(e.bx1 - e.bx0, e.by1 - e.by0);
    if (story && !(who && far(who.ent) < far(story.ent))) { readStory(story); return; }
    if (who) { meetBystander(who); return; }
    const courier = scene.gateCourier;
    if (courier && Math.abs(p.x * 600 / scene.W - courier.x) < courier.width * .43 &&
        p.y * 400 / scene.H > courier.y - courier.height && p.y * 400 / scene.H < courier.y &&
        !behindScenery(scene, 0, p.x, p.y)) {
      toast(picnicBystanderLines['rose-postmouse'], 4200, '장미문 우편배달 생쥐'); return;
    }
    if (again && targetLine(again)) { poke(again.ent); emote(again.ent, 'heart'); say(again.ent, targetLine(again), TARGET_MS, friendTitle(again)); return; }
    /* 배경 그림 속 명소(연못, 참나무 문)는 bystanders.js 의 picnicSpots 자리를 누르면 글이 나온다 */
    const ux = p.x * 600 / scene.W, uy = p.y * 400 / scene.H;
    const spot = st.theme.id === 'picnic' && typeof picnicSpots !== 'undefined' &&
      picnicSpots.find(s => Math.abs(ux - s.x) <= s.w / 2 && Math.abs(uy - s.y) <= s.h / 2);
    if (spot) { startReading(4600); cue('story'); toast(spot.text, 4600, spot.name); return; }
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
      cue('miss'); updateHud(); dirty = true;
    }
  }
  /* 웅크려 숨은 단짝(R65)이 들키면 깜짝 놀란 얼굴로 벌떡 일어났다가, 잠시 뒤 원래 서 있는 그림으로 돌아온다 */
  function standUp(t, surprised) {
    const e = t.ent;
    if (!e.standArt || e.art === e.standArt) return;
    e.art = e.standArt; delete e.hitTop; dirty = true;
    if (!surprised) return;
    cachedPicture(sceneArtUrl('picnic', 'targets/' + t.id + '-surprised')).then(image => {
      if (!image.ok || e.art !== e.standArt) return;
      e.art = image; dirty = true;
      setTimeout(() => { if (e.art === image) { e.art = e.standArt; dirty = true; } }, 2600);
    });
  }
  /* 단짝 솜씨로 숨는 손님의 웅크린 그림을 판을 열기 전에 받아 둔다. 서 있는 그림과 캔버스 크기·발 위치가 같다.
     ratio: 서 있을 때보다 몸이 몇 할 높이인지(숨기 자리 고를 때 가려짐 계산에 쓴다), top: 캔버스에서 몸이 시작하는 높이 */
  async function crouchArt(th, hide) {
    const out = {};
    await Promise.all(Object.keys(hide || {}).filter(id => hide[id] === 2).map(async id => {
      const stand = layerImages[th.id + '/targets/' + id];
      // 스테이지 전용 손님 그림(호박 밤의 분장 등)은 웅크린 그림이 없어 서 있는 그대로 숨는다
      if (!stand || sceneArtOwner(th.id, 'targets/' + id) !== 'picnic') return;
      const art = await cachedPicture(sceneArtUrl('picnic', 'targets/' + id + '-crouch'));
      if (!art.ok) return;
      const top = opaqueTop(art);
      out[id] = { art, top, ratio: (1 - top) / Math.max(.2, 1 - opaqueTop(stand)) };
    }));
    return out;
  }
  const HIDE_QUIPS = ['', '앗, 꽤 잘 숨었는데 들켰네요!', '이번엔 진짜 잘 숨었는데! 역시 단짝은 다르네요.'];
  function found(t, sx, sy) {
    t.found = true; t.foundAt = performance.now();
    stopReading();
    burst(sx, sy, 30, 5);
    const card = document.querySelector('#tray .card[data-id="' + t.id + '"]'); if (card) { card.classList.add('found'); revealCard(card); }
    if (clueId === t.id || !clueId) showClue(null);
    const left = scene.targets.filter(q => !q.found).length;
    if (left || st.theme.id !== 'blossom-river') cue('found');
    updateHud();
    const firstHere = st.request && !t.bystander && !growth().met[t.id];
    let bond = false;
    if (st.request) { const g = growth(); g.met[t.id] = (g.met[t.id] || 0) + 1; bond = g.met[t.id] === FRIEND_STEPS[1]; saveGrowth(g); }
    // 꼭꼭 숨는 친구가 들켰을 때의 한마디를 원래 대사 앞에 붙인다
    const quip = !t.bystander && HIDE_QUIPS[st.hide?.[t.id] || 0];
    const line = (quip ? quip + ' ' : '') + ((firstHere && stages[st.theme.id].guests[t.id]) || targetLine(t));
    standUp(t, true);
    poke(t.ent, 1.5); emote(t.ent, friendStage(t.id) ? 'heart' : 'spark');
    const story = bond && friendStory(t);
    if (story) openNote(t.name + ' · 단짝이 됐어요', line, story);
    if (!left) cleared(line);
    else if (line) { startReading(TARGET_MS); say(t.ent, line, TARGET_MS, friendTitle(t) + ' · 앞으로 ' + left + '가지'); }
    else toast(t.name + ' 발견! 앞으로 ' + left + '가지 남았어요');
    if (yearReady(t) && !store.get('year.shown.' + t.id, false)) {
      store.set('year.shown.' + t.id, true);
      showYearEnding(t);
    }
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
    cue('hint'); updateHud();
    toast(t.name + ' — 노란 원 안 어딘가에 숨어 있어요');
    dirty = true; saveProgress();
  }
  /* 부탁을 끝내면 처음 한 번 선물을 받고, 찾아 준 손님은 내 피크닉에 초대된다.
     내 자리에 빈 곳이 있으면 새 선물과 손님을 바로 놓아 둔다(꾸미기에서 바꿀 수 있다) */
  // 마무리 연출이 있는 스테이지(산장 온천 오로라)에서 세 부탁을 모두 한 번 이상 끝냈는지
  const finaleDone = th => !!stagePacks[th.id]?.finale && stages[th.id].requests.every(r => growth(th).done[r.id]);
  function giveReward(req) {
    const g = growth(), spot = stages[st.theme.id].spot;
    const firstPostcard = !g.done[req.id] && stages[st.theme.id].requests.every(r => r.id === req.id || g.done[r.id]);
    g.done[req.id] = (g.done[req.id] || 0) + 1;
    if (st.theme.id === 'greenhouse' && req.id === 'leaky-roof' && g.done[req.id] === 1) {
      scene.rainbow = true;
      fit();
    }
    // 처음 끝내면 gift, 다시 끝낼 때마다 moreGifts 를 하나씩(R11 봄 꽃 선물). 이미 받은 것은 건너뛴다
    const gift = [req.gift, ...(req.moreGifts || [])].slice(0, g.done[req.id]).find(a => a && !g.gifts.includes(a)) || null;
    if (gift) { g.gifts.push(gift); if (spot && g.place.props.length < spot.propSlots.length) g.place.props.push(gift); }
    const guests = scene.targets.filter(t => !t.bystander && !g.guests.includes(t.id)).map(t => t.id);
    for (const id of guests) { g.guests.push(id); if (spot && g.place.guests.length < spot.guestSlots.length) g.place.guests.push(id); }
    saveGrowth(g);
    return { gift, guests, firstPostcard };
  }
  /* 반짝 숨은 선물(R12): 부탁 판마다 목록에 없는 반짝이 소품 하나가 숨는다. 찾으면 그 스테이지 꾸미기 소품이 된다.
     8가지를 스테이지마다 따로 모으고, 다 모으면 더 숨지 않는다. 눌러도 도토리가 들지 않는다 */
  function placeSparkle(sc, th, saved) {
    if (saved?.taken) return saved;
    let pick = saved;
    const fixed = stagePacks[th.id]?.guestPlan?.[sc.theme.requestId]?.sparkle;
    if (fixed) {
      const art = saved?.art || SPARKLE_ART.find(a => !growth(th).gifts.includes(a));
      if (!art) return null;
      pick = { art, x: fixed[0], y: fixed[1] };
    } else if (!pick) {
      const left = SPARKLE_ART.filter(a => !growth(th).gifts.includes(a));
      const kx = 600 / sc.W, ky = 400 / sc.H, busy = sc.ents.filter(e => e.isTarget || e.isStory || e.isDecor);
      const spots = (sceneSpots[th.id] || []).filter(([x, y]) => !busy.some(e => Math.hypot((e.bx0 + e.bx1) / 2 * kx - x, e.by1 * ky - y) < 22));
      if (!left.length || !spots.length) return null;
      // 작은 선물은 주위 동물과 열리는 소품 사이에서 실제로 누를 수 있는 틈에 놓는다.
      const obstacles = sc.ents.filter(e => e.art && !e.paintedInBackdrop).concat(sc.touchables || []);
      const start = Math.floor(sc.rng() * spots.length);
      let best = Infinity, x, y;
      for (let n = 0; n < spots.length && best > 0; n++) {
        const [sx, sy] = spots[(start + n) % spots.length];
        for (const [dx, dy] of [[6, 0], [-6, 0], [0, 8], [0, -8]]) {
          const px = sx + dx, py = sy + dy;
          if (px < 5 || px > 595 || py < 8 || py > 398 || stagePacks[th.id]?.onAwning?.(px, py)) continue;
          let cost = behindScenery(sc, py / ky, px / kx, (py - 4) / ky) ? 100 : 0;
          for (const e of obstacles) {
            const w = Math.min(px + 5, e.bx1 * kx) - Math.max(px - 5, e.bx0 * kx);
            const h = Math.min(py, e.by1 * ky) - Math.max(py - 8, e.by0 * ky);
            if (w > 0 && h > 0) cost += w * h;
          }
          if (cost < best) { best = cost; x = px; y = py; }
          if (best === 0) break;
        }
      }
      if (!Number.isFinite(best)) return null;
      pick = { art: left[Math.floor(sc.rng() * left.length)], x, y };
    }
    const ent = addImageLayer(sc, pick.art, pick.x * sc.W / 600, pick.y * sc.H / 400, 7 * sc.H / 400);
    if (!ent) return null;
    ent.isSparkle = true; ent.depth = ent.y; sc.sparkle = ent;
    if (sc.paintOrder) { const i = sc.paintOrder.findIndex(e => e.depth > ent.depth); sc.paintOrder.splice(i < 0 ? sc.paintOrder.length : i, 0, ent); }
    return pick;
  }
  const objectMark = w => w + ((w.charCodeAt(w.length - 1) - 0xAC00) % 28 ? '을' : '를');
  function takeSparkle(sx, sy) {
    const sp = scene.sparkle, g = growth(), spot = stages[st.theme.id].spot, art = st.sparkle.art;
    st.sparkle.taken = true; scene.sparkle = null;
    scene.ents.splice(scene.ents.indexOf(sp), 1);
    if (scene.paintOrder) scene.paintOrder.splice(scene.paintOrder.indexOf(sp), 1);
    viewKey = '';
    if (!g.gifts.includes(art)) { g.gifts.push(art); if (spot && g.place.props.length < spot.propSlots.length) g.place.props.push(art); saveGrowth(g); }
    cue('found'); burst(sx, sy, 40, 6);
    toast(objectMark(stages[st.theme.id].label(art)) + ' 주웠어요! 목록에 없는 반짝 선물이에요. 내 자리 꾸미기에 놓을 수 있어요.', 4600, '반짝 숨은 선물 · ' + g.gifts.filter(a => SPARKLE_ART.includes(a)).length + '/' + SPARKLE_ART.length);
    dirty = true; saveProgress();
  }
  const castName = id => CAST_LIST.find(d => d.id === id)?.name || id;
  /* 모두 찾으면 마지막 친구의 한 줄을 보여 준 뒤 결과를 띄운다. 결과에서 '더 구경하기'로 그림에 돌아올 수 있다 */
  let newStar = false;
  function cleared(line) {
    st.final = elapsed(); st.done = true; st.readFrom = st.readTo = 0;
    syncMusic();
    newStar = saveBest();
    cue('win'); updateHud();
    for (let i = 0; i < 6; i++) setTimeout(() => burst(vw * (0.12 + i * 0.152), vh * 0.3, 26, 7), i * 130);
    const req = st.request, text = req ? req.thanks : line || '모두 찾았어요!', ms = text.length > 12 ? TARGET_MS : 1800;
    st.reward = req ? giveReward(req) : null;
    // 스테이지마다 다른 축하 프레임이 화면 가득 쏟아진다(pack.celebrate). 마무리 연출(pack.finale)은 세 부탁을 처음 다 끝냈을 때 켜진다.
    scene.celebrateAt = performance.now();
    const firstFinale = req && !scene.aurora && finaleDone(st.theme);
    if (firstFinale) scene.aurora = true;
    const message = scene.rainbow ? text + ' 비가 그치고 유리 너머로 무지개가 떴어요!' : firstFinale ? text + ' 그때 밤하늘에 오로라가 일렁였어요. 한 해 소풍, 정말 고마웠어요!' : text;
    toast(message, ms, req ? req.from + ' · 부탁 완료!' : scene.targets.length + '가지를 모두 찾았어요!');
    setTimeout(showResult, ms);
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
      $('#resPar').textContent = '별 3개 힌트 없이 · 2개 힌트 1~2번 · 1개 그보다 많이';
      /* 부탁 판이면 다음 부탁을, 아니면 다음 스테이지를 권한다 */
      const req = st.request && nextRequest(), next = req || playableThemes[playableThemes.indexOf(th) + 1];
      $('#btnNext').classList.toggle('hidden', !next);
      if (next) $('#btnNext span').textContent = req ? '다음 부탁: ' + req.title : '다음: ' + next.name;
      $('#btnBrowse').classList.remove('hidden');
      /* 받은 선물과 새로 초대한 손님 */
      const r = st.reward, giftLine = r && [r.gift && '선물: ' + stages[th.id].label(r.gift), r.guests.length && '새로 초대한 친구: ' + r.guests.map(castName).join(', ')].filter(Boolean).join(' · ');
      const postcard = $('#resPostcard');
      postcard.classList.toggle('hidden', !r?.firstPostcard);
      if (r?.firstPostcard) {
        const image = postcard.querySelector('img');
        image.alt = th.name + '의 친구들이 함께 찍은 기념 엽서';
        image.src = localArt(th, 'ui/postcard');
      }
      $('#resGift').textContent = r ? (giftLine ? giftLine + ' · 다음 판부터 내 피크닉 자리에 나와요' : '손님들이 또 놀러 와 줬어요!') : '';
      $('#resGift').classList.toggle('hidden', !r);
      const g = growth();
      $('#btnDecor').textContent = r?.gift || r?.guests.length ? '선물과 손님 보기' : '내 자리 꾸미기';
      $('#btnDecor').classList.toggle('hidden', !stages[th.id].spot || !st.request || !(g.gifts.length || g.guests.length));
      // 처음 비가 갠 판은 다음 부탁을 시작할 때까지 무지개를 다시 구경할 수 있다.
      if (scene.rainbow) saveProgress();
      else {
        clearSave(th);
        st.sig = '';
      }
      $('#result').classList.remove('hidden');
      (next ? $('#btnNext') : $('#btnAgain')).focus();
    }
  }

  /* ---------- 입력 ---------- */
  const ptrs = new Map(); let drag = null, pinch = null;
  function resetPointers() {
    ptrs.clear();
    drag = pinch = touchLens = null;
    mouse.inside = false;
    canvas.classList.remove('grabbing');
    dirty = true;
  }
  window.addEventListener('blur', resetPointers);
  const pinchState = () => { const a = [...ptrs.values()]; return { d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1, cx: (a[0].x + a[1].x) / 2, cy: (a[0].y + a[1].y) / 2 }; };
  canvas.addEventListener('pointerdown', e => {
    if (mode !== 'play') return;
    initAudio(); // 주소로 바로 들어와 소리가 잠겨 있으면 첫 손길에 배경 음악을 깨운다
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
    const point = { x: e.clientX, y: e.clientY };
    ptrs.set(e.pointerId, point);
    if (e.pointerType !== 'mouse') mouse.inside = false;
    touchLens = lens && e.pointerType !== 'mouse' && ptrs.size === 1 ? point : null;
    $('#toast').classList.remove('show');
    dirty = true;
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
      if (drag.moved && !touchLens) { cam.x -= (e.clientX - drag.x) / cam.z; cam.y -= (e.clientY - drag.y) / cam.z; clampCam(); dirty = true; }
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
    const tapLimit = touchLens ? 280 : 700;
    touchLens = null;
    if (ptrs.size === 0) {
      canvas.classList.remove('grabbing');
      if (drag && !drag.moved && e.type === 'pointerup' && performance.now() - drag.t < tapLimit &&
          Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) <= 6) clickAt(e.clientX, e.clientY);
      drag = null; pinch = null; dirty = true;
    } else if (ptrs.size === 1) {
      const p = [...ptrs.values()][0];
      drag = { x: p.x, y: p.y, sx: p.x, sy: p.y, t: 0, moved: true }; pinch = null;
    }
  }
  canvas.addEventListener('pointerup', pointerUp);
  canvas.addEventListener('pointercancel', pointerUp);
  canvas.addEventListener('lostpointercapture', pointerUp);
  canvas.addEventListener('pointerleave', () => { mouse.inside = false; if (lens) dirty = true; });
  canvas.addEventListener('wheel', e => {
    if (mode !== 'play') return;
    e.preventDefault();
    const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
    zoomAt(e.clientX, e.clientY, Math.exp(-clamp(d, -240, 240) * 0.0016));
  }, { passive: false });
  canvas.addEventListener('contextmenu', e => e.preventDefault());

  function setLens(on) {
    if (!on) touchLens = null;
    lens = on; $('#btnLens').classList.toggle('on', on); $('#btnLens').setAttribute('aria-pressed', on);
    canvas.classList.toggle('lens', on); dirty = true;
  }
  function setSound(on) {
    if (!on) fadeCue();
    soundOn = on; store.set('sound', on);
    $('#muteAll').checked = !on;
    applyLevels();
    syncMusic();
  }
  window.addEventListener('keydown', e => {
    if (soundPanel.open || $('#fieldNote').open || mode !== 'play' || e.ctrlKey || e.metaKey || e.altKey) return;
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
  for (const slider of [musicLevel, fxLevel]) {
    const saved = store.get(slider.id, 100);
    slider.value = Number.isFinite(saved) ? saved : 100;
    const showLevel = () => {
      const text = slider.value + '%';
      slider.setAttribute('aria-valuetext', text);
      slider.previousElementSibling.value = text;
    };
    showLevel();
    slider.addEventListener('input', () => {
      showLevel();
      store.set(slider.id, slider.valueAsNumber);
      applyLevels();
    });
  }
  fxLevel.addEventListener('change', () => {
    if (fxLevel.valueAsNumber && soundOn) cue('found');
  });
  $('#muteAll').addEventListener('change', e => setSound(!e.target.checked));
  $('#btnSnd').addEventListener('click', () => {
    initAudio();
    soundPanel.showModal();
  });
  soundPanel.addEventListener('click', e => {
    if (e.target !== soundPanel) return;
    const box = soundPanel.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) soundPanel.close();
  });
  $('#zIn').addEventListener('click', () => zoomAt(vw / 2, vh / 2, 1.4));
  $('#zOut').addEventListener('click', () => zoomAt(vw / 2, vh / 2, 1 / 1.4));
  $('#zFit').addEventListener('click', fit);
  $('#btnNext').addEventListener('click', () => {
    if (st.request) { startLevel(st.theme, true, nextRequest()?.id); return; }
    const n = playableThemes[playableThemes.indexOf(st.theme) + 1]; if (n) startLevel(n);
  });
  $('#btnAgain').addEventListener('click', () => startLevel(st.theme, true, st.request?.id));
  $('#btnResume').addEventListener('click', () => { const th = lastSaved(); if (th) startLevel(th); });
  $('#btnRestart').addEventListener('click', () => {
    const th = lastSaved();
    if (th) startLevel(th, true, loadSave(th)?.request);
  });
  $('#btnHome').addEventListener('click', toTitle);
  /* 다 찾은 뒤에도 그림을 시간 걱정 없이 둘러본다 */
  $('#btnBrowse').addEventListener('click', () => {
    st.browse = true; $('#result').classList.add('hidden'); $('#btnDone').classList.remove('hidden'); syncMusic();
    toast('천천히 구경해요. 다 봤으면 ‘마치기’를 눌러요.', 3000);
  });
  $('#btnDone').addEventListener('click', showResult);
  /* 내 피크닉 자리 꾸미기: 받은 선물과 초대한 친구를 골라 돗자리 둘레의 자리에 놓는다 */
  let decorTheme = null, decorFrom = 'result'; // 꾸미기를 연 스테이지와 연 곳(결과 창 / 제목 화면)
  function renderDecor(note) {
    const th = decorTheme || st.theme, g = growth(th), stage = stages[th.id], spot = stage.spot;
    const item = (src, name, on, order, toggle) => {
      const b = el('button', 'decor-item' + (on ? ' on' : '')); b.type = 'button'; b.dataset.order = order;
      const img = el('img'); img.src = src; img.alt = ''; b.append(img, el('span', null, name));
      b.addEventListener('click', toggle); return b;
    };
    const toggleIn = (list, value, max) => {
      const i = list.indexOf(value);
      if (i >= 0) { list.splice(i, 1); return ''; }
      if (list.length >= max) return '자리가 꽉 찼어요. 놓인 것을 하나 빼고 골라 주세요.';
      list.push(value); return '';
    };
    const preview = $('#spotPreview');
    const placed = spotDecor(g.place, spot);
    // 가장 바깥에 앉은 친구와 선물까지 실제 게임과 같은 비율로 보여 준다.
    const width = spot.preview?.width || 100, height = width * .65;
    const bottom = spot.preview?.bottom ?? spot.blanket.y + 12;
    preview.replaceChildren(...placed.sort((a,b) => a.y - b.y).map(d => {
      const img = el('img');
      img.src = localArt(th, d.art);
      img.alt = '';
      img.style.left = (50 + (d.x - spot.blanket.x) / width * 100) + '%';
      img.style.bottom = (bottom - d.y) / height * 100 + '%';
      img.style.height = (d.guest ? (spot.preview ? figureHeight(d.y) : 24) * d.size : d.size) / height * 100 + '%';
      return img;
    }));
    preview.setAttribute('aria-label', ['내 돗자리', ...g.place.props.map(art => stage.label(art)), ...g.place.guests.map(castName)].join(', '));
    const P = spot.propSlots.length, G = spot.guestSlots.length;
    $('#decorPropN').textContent = g.place.props.length + ' / ' + P;
    $('#decorGuestN').textContent = g.place.guests.length + ' / ' + G;
    $('#decorProps').replaceChildren(...g.gifts.map(art => item(localArt(th, art), stage.label(art),
      g.place.props.includes(art), g.place.props.indexOf(art) + 1, () => { const msg = toggleIn(g.place.props, art, P); saveGrowth(g, th); renderDecor(msg); })));
    $('#decorGuests').replaceChildren(...g.guests.map(id => item(localArt(th, 'ui/tray/' + id), castName(id),
      g.place.guests.includes(id), g.place.guests.indexOf(id) + 1, () => { const msg = toggleIn(g.place.guests, id, G); saveGrowth(g, th); renderDecor(msg); })));
    $('#decorHint').textContent = note || (stagePacks[th.id]?.guestPlan
      ? '다음 판부터 고른 순서대로 돗자리 둘레에 앉아요. 초대한 친구가 찾기 대상이면 미리 정한 다른 친구가 그 자리를 맡아요.'
      : '고른 순서대로 돗자리 둘레에 놓여요. 다음 판부터 그림에 나오고, 숨는 손님이 그 사이에 숨기도 해요. 자리에 앉은 친구는 그 판에 숨지 않아요.');
  }
  /* 결과 창에서 열면 방금 판의 스테이지, 제목 화면에서 열면 고른 스테이지의 자리를 꾸민다 */
  function openDecor(th, from) {
    if (waitingForStage) return;
    decorTheme = th; decorFrom = from;
    $('#decorTitle').textContent = from === 'title' ? th.name + ' · 내 자리' : '내 피크닉 자리';
    $('#decorGo').textContent = from === 'title' ? '이 자리로 소풍 가기' : '이 자리로 다음 부탁';
    $('#decorBack').textContent = from === 'title' ? '메뉴로 돌아가기' : '결과로 돌아가기';
    $('#result').classList.add('hidden'); $('#decor').classList.remove('hidden'); renderDecor();
  }
  $('#btnDecor').addEventListener('click', () => openDecor(st.theme, 'result'));
  $('#decorBack').addEventListener('click', () => {
    $('#decor').classList.add('hidden');
    if (decorFrom === 'title') { decorTheme = null; refreshBest(); } else $('#result').classList.remove('hidden');
  });
  $('#decorGo').addEventListener('click', () => {
    const th = decorTheme || st.theme, from = decorFrom; decorTheme = null;
    $('#decor').classList.add('hidden');
    if (from === 'title') startLevel(th); // 하던 판이 있으면 이어 하고, 없으면 다음 부탁으로
    else startLevel(th, true, nextRequest(th)?.id);
  });
  document.addEventListener('visibilitychange', () => {
    syncMusic();
    if (document.hidden) { stopReading(); saveProgress(); }
    if (document.hidden) st.hiddenAt = performance.now();
    else if (st.hiddenAt) { st.pausedMs += performance.now() - st.hiddenAt; st.hiddenAt = 0; if ($('#fieldNote').open) startReading(Infinity); }
  });
  window.addEventListener('resize', resize);
  setInterval(updateHud, 250);
  /* 시간과 보던 자리는 5초마다, 창을 닫을 때도 한 번 더 저장한다 */
  setInterval(saveProgress, 5000);
  window.addEventListener('pagehide', saveProgress);

  /* ---------- 수수께끼 쪽지 퀘스트 (js/quests.js) ----------
     메인 화면에 쪽지가 한 장 무작위로 날아온다. 쪽지 글로 어느 스테이지의 어느 이야기 장면인지 짐작해서 그 장면을 누르면 풀린다.
     모든 쪽지가 한 번씩 나온 뒤에야 같은 쪽지가 다시 온다. 푼 개수는 세지 않는다 */
  const questList = () => (typeof QUESTS === 'undefined' ? [] : QUESTS).filter(q => playableThemes.some(th => th.id === q.stage));
  const currentQuest = () => questList().find(q => q.id === store.get('quest.now', ''));
  function newQuest(skip) {
    const all = questList(); if (!all.length) return null;
    let seen = store.get('quest.seen', []).filter(id => all.some(q => q.id === id));
    let pool = all.filter(q => !seen.includes(q.id) && q.id !== skip);
    if (!pool.length) { seen = []; pool = all.filter(q => q.id !== skip); }
    const q = pool[Math.floor(Math.random() * pool.length)];
    seen.push(q.id);
    store.set('quest.seen', seen); store.set('quest.now', q.id); store.set('quest.hint', false);
    return q;
  }
  function showQuest(arrive) {
    let q = currentQuest(), fresh = false;
    if (!q) { q = newQuest(); fresh = true; }
    const box = $('#quest');
    box.classList.toggle('hidden', !q);
    if (!q) return;
    const hinted = store.get('quest.hint', false);
    $('#questTitle').textContent = fresh || arrive ? '수수께끼 쪽지가 날아왔어요!' : '수수께끼 쪽지';
    $('#questFrom').textContent = '· ' + q.from;
    $('#questText').textContent = q.text;
    $('#questMore').textContent = '힌트: ' + q.more;
    $('#questMore').classList.toggle('hidden', !hinted);
    $('#questHint').disabled = hinted;
    if (fresh || arrive) { box.classList.remove('arrive'); void box.offsetWidth; box.classList.add('arrive'); }
  }
  $('#questHint').addEventListener('click', () => { store.set('quest.hint', true); showQuest(); });
  $('#questSwap').addEventListener('click', () => { newQuest(currentQuest()?.id); showQuest(true); });
  /* 판 안에서는 위쪽 쪽지 단추로 다시 읽는다. 어느 스테이지인지는 알려 주지 않는다 */
  const syncQuestButton = () => $('#btnQuest').classList.toggle('hidden', !currentQuest());
  $('#btnQuest').addEventListener('click', () => {
    const q = currentQuest(); if (!q) return;
    openNote(q.from + '의 수수께끼 쪽지', q.text + (store.get('quest.hint', false) ? ' (힌트: ' + q.more + ')' : ''));
  });
  /* 쪽지의 정답 장면을 눌렀는지. 장면 그림의 보이는 부분(조금 여유를 두고)을 눌러야 한다 */
  function questStoryAt(p) {
    const q = currentQuest();
    if (!q || q.stage !== st.theme.id) return null;
    const s = (scene.stories || []).find(s => (s.ent.art?.artPath || s.ent.art?.src)?.includes('/stories/' + q.story + '.png'));
    const e = s?.ent;
    if (!e || p.x < e.bx0 || p.x > e.bx1 || p.y < e.by0 || p.y > e.by1 || behindScenery(scene, e.depth, p.x, p.y)) return null;
    const r = 4 / Math.max(cam.z, .5);
    return [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].some(([dx, dy]) => opaqueAt(e, p.x + dx, p.y + dy)) ? { q, s } : null;
  }
  /* 이야기 장면은 구경거리라, 앞에 선 구경꾼(이번 판에 찾을 대상이 아닌 동물)에게 많이 가려지면 장면을 그 위로 올려 그린다.
     울타리·찾을 대상·다른 이야기 장면과의 앞뒤는 지킨다. 개수와 자리는 그대로라 이어하기 저장이 깨지지 않는다.
     쪽지 정답 장면은 조금만 가려도 올린다 */
  function liftStories(sc, th) {
    const q = currentQuest(), questArt = q && q.stage === th.id ? '/stories/' + q.story + '.png' : null;
    const crowdLike = o => !o.isTarget && !o.isStory && (o.tid || (o.editObject?.art || '').startsWith('animals/'));
    let moved = false;
    for (const s of sc.stories || []) {
      const e = s.ent, quest = questArt && (e.art?.artPath || e.art?.src)?.includes(questArt);
      const front = sc.ents.filter(o => o !== e && o.art && !o.paintedInBackdrop && o.depth > e.depth && o.bx1 > e.bx0 && o.bx0 < e.bx1 && o.by1 > e.by0 && o.by0 < e.by1);
      const cover = front.filter(crowdLike);
      if (!cover.length) continue;
      // 그림 픽셀을 읽으면 휴대폰에서 판을 여는 데 오래 걸려서, 그림 가운데 몸통 상자끼리 겹친 넓이로 어림한다
      const core = o => { const w = o.bx1 - o.bx0, h = o.by1 - o.by0; return [o.bx0 + w * .1, o.by0 + h * .08, o.bx1 - w * .1, o.by1]; };
      const [sx0, sy0, sx1, sy1] = core(e);
      let tot = 0, hid = 0;
      for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) {
        const x = sx0 + (i + .5) * (sx1 - sx0) / 10, y = sy0 + (j + .5) * (sy1 - sy0) / 10;
        tot++;
        if (cover.some(o => { const [x0, y0, x1, y1] = core(o); return x > x0 && x < x1 && y > y0 && y < y1; })) hid++;
      }
      if (hid / tot < (quest ? .03 : .12)) continue;
      const top = Math.max(...cover.map(o => o.depth));
      const keep = front.filter(o => !crowdLike(o) && o.depth <= top + .01);
      const depth = keep.length ? Math.min(...keep.map(o => o.depth)) - .001 : top + .01;
      if (depth > e.depth) { e.depth = depth; moved = true; }
    }
    if (moved && sc.paintOrder) sc.paintOrder.sort((a, b) => a.depth - b.depth);
  }
  function solveQuest({ q, s }, sx, sy) {
    store.del('quest.now'); store.del('quest.hint');
    cue('found'); burst(sx, sy, 40, 6);
    poke(s.ent, 1.5);
    syncQuestButton();
    openNote('쪽지 수수께끼를 풀었어요!', q.answer + ' 메인 화면으로 돌아가면 새 쪽지가 날아와요.', s.ent.art.src);
    dirty = true;
  }

  /* ---------- 타이틀 ---------- */
  const lastSaved = () => { const th = playableThemes.find(t => t.id === store.get('save.last', '')); return th && loadSave(th) ? th : playableThemes.find(t => loadSave(t)) || null; };
  const saveText = (s, th) => (stages[th.id].requests.find(r => r.id === s.request)?.title.concat(' · ') || '') + (s.done ? '모두 찾음' : '찾은 것 ' + s.found.length + '/' + s.total);
  function refreshPostcards() {
    const album = $('#postcardAlbum');
    const cards = playableThemes.filter(th => {
      const requests = stages[th.id]?.requests, done = growth(th).done;
      return requests?.length && requests.every(r => done[r.id]);
    });
    album.classList.toggle('hidden', !cards.length);
    album.querySelector('summary').textContent = '기념 엽서'; // 진행 개수는 세지 않는다(도감·수집 세기는 빼기로 한 사용자 결정)
    album.querySelector('.postcards').replaceChildren(...cards.map(th => {
      const card = el('figure'), img = el('img'), caption = el('figcaption');
      img.loading = 'lazy'; img.width = 640; img.height = 420;
      img.src = localArt(th, 'ui/postcard'); img.alt = th.name + ' 단체 기념사진';
      caption.textContent = th.name; card.append(img, caption); return card;
    }));
  }
  function refreshBest() {
    refreshPostcards();
    for (const th of playableThemes) {
      const b = store.get('best.' + th.id, null), e = document.querySelector('.level[data-id="' + th.id + '"] .best');
      if (!e) continue;
      if (b) {
        showStars(e, b.look || 0);
      } else e.textContent = '아직 기록 없음';
      const s = loadSave(th);
      if (s) { const tag = el('span', 'resume-tag'); tag.textContent = '이어하기 · ' + saveText(s, th); e.append(tag); }
    }
    /* 선물이나 초대한 친구가 있는 스테이지는 제목 화면에서 바로 내 자리를 꾸미러 갈 수 있다 */
    const spots = playableThemes.filter(th => { if (!stages[th.id]?.spot) return false; const g = growth(th); return g.gifts.length || g.guests.length; });
    $('#spotRow').classList.toggle('hidden', !spots.length);
    $('#spotLinks').replaceChildren(...spots.map(th => {
      const g = growth(th), b = el('button', 'btn spot-link'); b.type = 'button';
      b.textContent = th.name; b.title = '선물 ' + g.gifts.length + ' · 친구 ' + g.guests.length;
      b.setAttribute('aria-label', th.name + ' 내 자리 꾸미기 (' + b.title + ')');
      b.disabled = !sceneImages[th.id];
      b.addEventListener('click', () => openDecor(th, 'title'));
      return b;
    }));
    const last = lastSaved(), s = last && loadSave(last);
    $('#resumeRow').classList.toggle('hidden', !s);
    if (s) $('#btnResume').textContent = (s.done ? '구경 이어 하기: ' : '이어하기: ') + last.name + ' (' + saveText(s, last) + ')';
  }
  function buildTitle() {
    const cast = $('#cast');
    cast.closest('details').querySelector('summary').textContent = '친구 도감 · ' + picnicCast.length + '명';
    $('#editPicnic').classList.toggle('hidden', !playableThemes.some(th => th.id === 'picnic'));
    for (const def of picnicCast) { // 지금 스테이지들이 함께 쓰는 숨는 손님 10종만 보여 준다
      const c = el('div', 'who');
      c.appendChild(portrait(def, 'cast', 92, 'assets/scenes/picnic/ui/tray/' + def.id + '.png?v=picnic2')); c.appendChild(el('b', null, def.name)); c.appendChild(el('span', null, def.desc));
      cast.appendChild(c);
    }
    const levels = $('#levels');
    playableThemes.forEach(th => {
      const b = el('button', 'level'); b.type = 'button'; b.dataset.id = th.id;
      b.style.setProperty('--sw', th.swatch);
      const preview = el('img', 'pv');
      preview.loading = th === playableThemes[0] ? 'eager' : 'lazy';
      const pack = stagePacks[th.id];
      const version = th.id === 'greenhouse' ? sceneImageVersions.greenhouse : pack?.previewVersion || pack?.backdropVersion || '';
      preview.src = 'assets/scenes/' + th.id + (pack ? '/ui/preview.jpg' : '/ui/preview.png') + version;
      preview.alt = '';
      b.appendChild(preview);
      b.appendChild(el('b', null, th.name));
      b.appendChild(el('span', 'sub', th.sub));
      b.appendChild(el('span', 'best', ''));
      b.addEventListener('click', () => startLevel(th));
      levels.appendChild(b);
    });
    refreshBest();
    showQuest();
  }

  /* 주소 끝에 #debug 를 붙이면 점검용 핸들이 열린다 */
  if (location.hash.indexOf('debug') >= 0) {
    window.__kkok = { scene: () => scene, cam, state: st, look(x, y, z) { cam.x = x; cam.y = y; cam.z = z; clampCam(); dirty = true; return { x: (x - cam.x) * cam.z + vw / 2, y: (y - cam.y) * cam.z + vh / 2 }; } };
  }

  resize();
  setSound(soundOn);
  requestAnimationFrame(frame);
  // 메뉴를 먼저 열고 무거운 장면은 선택과 별개로 준비한다.
  buildTitle();
  const stageId = new URLSearchParams(location.search).get('stage');
  const direct = playableThemes.find(th => th.id === stageId);
  if (direct) startLevel(direct);
  else {
    const first = playableThemes[0];
    prepareStage(first).then(ok => {
      $('#editPicnic').disabled = !sceneImages.picnic;
      if (ok && !waitingForStage && mode === 'title' && !scene) {
        refreshBest();
        setScene(buildScene(first, 1000));
      }
    });
  }
})();
