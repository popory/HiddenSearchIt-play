/* 꼭꼭 숨어라! — 게임 안에서 바로 연주하는 배경 음악
   음악 파일 없이 Web Audio로 오르골·피치카토·패드 소리를 만들어 스테이지마다 다른 곡을 연주한다.
   곡은 마디 목록(코드 + 멜로디)으로 적고, 한 바퀴마다 화음·반짝 소리를 조금씩 바꿔 반복이 덜 지루하게 한다.
   사용: KkokBgm.has(id) / KkokBgm.play(audioContext, id) / KkokBgm.stop() */
(function () {
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  /* 코드 이름 → [베이스 음, 반주 음들] (MIDI 번호) */
  const CHORDS = {
    F: [41, [53, 57, 60]], Dm: [38, [50, 53, 57]], Bb: [46, [50, 53, 58]], C: [48, [52, 55, 60]],
    Am: [45, [52, 57, 60]], C7: [48, [52, 55, 58]], Gm: [43, [50, 55, 58]],
  };

  /* 곡: 박자(beats), 빠르기(bpm), 마디마다 [코드, [[음, 박], ...]]. 음이 null이면 쉼표 */
  const THEMES = {
    /* 벚꽃 강변 뱃놀이 — 노 젓는 느린 왈츠, F장조. 한 바퀴 16마디(약 32초) */
    'blossom-river': {
      beats: 3, bpm: 90, sparkle: [84, 86, 89, 91], intro: 'F',
      bars: [
        ['F', [[69, 1], [72, 1], [77, 1]]],
        ['Dm', [[76, 2], [74, 1]]],
        ['Bb', [[74, 1], [72, 1], [70, 1]]],
        ['C', [[72, 2], [67, 1]]],
        ['F', [[69, 1], [72, 1], [77, 1]]],
        ['Am', [[79, 2], [76, 1]]],
        ['Bb', [[77, 1], [74, 1], [70, 1]]],
        ['C7', [[72, 3]]],
        ['Bb', [[74, 1.5], [72, 0.5], [70, 1]]],
        ['C', [[72, 1], [76, 1], [79, 1]]],
        ['Am', [[81, 2], [79, 1]]],
        ['Dm', [[77, 2], [74, 1]]],
        ['Gm', [[70, 1], [74, 1], [79, 1]]],
        ['C', [[76, 1.5], [77, 0.5], [79, 1]]],
        ['F', [[77, 1], [81, 1], [79, 1]]],
        ['F', [[77, 3]]],
      ],
    },
  };

  let ctx = null, master = null, send = null, timer = null;
  let theme = null, themeId = null, nextT = 0, bar = 0, loop = 0, intro = false;

  function makeBus() {
    master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(1.7, ctx.currentTime + 1.5); // 피크닉 음악(소리 0.32)과 비슷한 크기
    const tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 5200;
    master.connect(tone); tone.connect(ctx.destination);
    /* 물가에 울리는 듯한 짧은 메아리 */
    send = ctx.createGain(); send.gain.value = 0.32;
    const delay = ctx.createDelay(1); delay.delayTime.value = 0.31;
    const damp = ctx.createBiquadFilter(); damp.type = 'lowpass'; damp.frequency.value = 2400;
    const fb = ctx.createGain(); fb.gain.value = 0.34;
    send.connect(delay); delay.connect(damp); damp.connect(fb); fb.connect(delay); damp.connect(master);
  }

  function voice(t, len, peak, attack) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + len);
    g.connect(master); g.connect(send);
    return g;
  }
  function osc(type, f, t, end, dest, detune) {
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
    if (detune) o.detune.value = detune;
    o.connect(dest); o.start(t); o.stop(end);
  }
  /* 오르골: 맑은 기음 + 빨리 사라지는 배음 + 아주 짧은 '틱' */
  function musicBox(t, m, vol, len = 1.6) {
    const f = hz(m);
    osc('sine', f, t, t + len + 0.1, voice(t, len, vol, 0.004));
    osc('sine', f * 2, t, t + len * 0.4, voice(t, len * 0.35, vol * 0.28, 0.003));
    osc('sine', f * 4.02, t, t + 0.08, voice(t, 0.05, vol * 0.07, 0.002));
  }
  /* 피치카토 베이스 */
  function pluck(t, m, vol) {
    const g = voice(t, 0.75, vol, 0.008);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700; lp.connect(g);
    osc('triangle', hz(m), t, t + 0.9, lp);
  }
  /* 종소리(꽃잎 반짝): 어긋난 배음으로 맑게 */
  function bell(t, m, vol) {
    const f = hz(m);
    osc('sine', f, t, t + 2.2, voice(t, 2, vol, 0.003));
    osc('sine', f * 2.76, t, t + 0.9, voice(t, 0.8, vol * 0.3, 0.002));
  }
  /* 부드러운 바탕 화음 */
  function pad(t, notes, dur, vol) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.5);
    g.gain.setValueAtTime(vol, t + dur - 0.2);
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.5);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100;
    lp.connect(g); g.connect(master); g.connect(send);
    for (const m of notes) { osc('triangle', hz(m), t, t + dur + 0.6, lp, -6); osc('triangle', hz(m), t, t + dur + 0.6, lp, 6); }
  }

  const jitter = () => (Math.random() - 0.5) * 0.016;
  const vel = v => v * (0.85 + Math.random() * 0.3);

  /* 멜로디 음 바로 아래의 코드 음(3~9반음 아래)을 화음으로 */
  function harmonyBelow(m, tones) {
    for (let d = 3; d <= 9; d++) if (tones.some(c => (c - (m - d)) % 12 === 0)) return m - d;
    return null;
  }

  function scheduleBar(t) {
    const beat = 60 / theme.bpm, len = beat * theme.beats;
    const [name, melody] = intro ? [theme.intro, []] : theme.bars[bar];
    const [root, tones] = CHORDS[name];
    pluck(t + jitter(), root, vel(0.075));
    for (let b = 1; b < theme.beats; b++) for (const m of tones.slice(1)) musicBox(t + b * beat + jitter(), m, vel(0.022), 0.9);
    pad(t, tones, len, 0.011);
    let at = 0;
    for (const [m, beats] of melody) {
      if (m != null) {
        const when = t + at * beat + jitter();
        musicBox(when, m, vel(0.075), Math.max(1.2, beats * beat * 1.4));
        if (loop % 2 === 1) { const h = harmonyBelow(m, tones); if (h) musicBox(when + 0.01, h, vel(0.03), 1.1); }
      }
      at += beats;
    }
    /* 꽃잎이 반짝 떨어지는 소리: 가끔 한 음, 바퀴 끝에는 또르르 내려가기 */
    if (!intro && Math.random() < (loop % 2 ? 0.35 : 0.18)) bell(t + beat * (1 + Math.floor(Math.random() * 2)) + beat / 2, theme.sparkle[Math.floor(Math.random() * theme.sparkle.length)], 0.018);
    if (!intro && bar === theme.bars.length - 1) [...theme.sparkle].reverse().forEach((m, i) => bell(t + beat * 1.5 + i * 0.11, m, 0.016));
    if (intro) intro = false;
    else if (++bar >= theme.bars.length) { bar = 0; loop++; }
    return len;
  }

  function tick() {
    if (!ctx || !theme) return;
    while (nextT < ctx.currentTime + 0.6) nextT += scheduleBar(nextT);
  }

  function stop() {
    clearInterval(timer); timer = null;
    if (master && ctx) {
      const m = master, now = ctx.currentTime;
      m.gain.cancelScheduledValues(now); m.gain.setValueAtTime(Math.max(m.gain.value, 0.0001), now);
      m.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      setTimeout(() => m.disconnect(), 3500);
    }
    master = send = null; theme = themeId = null;
  }

  function play(audio, id) {
    if (!audio || !THEMES[id]) { stop(); return; }
    if (themeId === id && timer) return;
    stop();
    ctx = audio; theme = THEMES[id]; themeId = id;
    makeBus();
    bar = 0; loop = 0; intro = true; nextT = ctx.currentTime + 0.15;
    tick(); timer = setInterval(tick, 120);
  }

  /* 점검용: OfflineAudioContext에 seconds초만큼 미리 그려 둔다(음량·들어 보기용 WAV 만들기) */
  function render(offline, id, seconds) {
    stop(); ctx = offline; theme = THEMES[id]; themeId = id; makeBus();
    bar = 0; loop = 0; intro = true; nextT = 0.05;
    while (nextT < seconds) nextT += scheduleBar(nextT);
    const done = offline.startRendering();
    theme = themeId = null; master = send = null;
    return done;
  }

  window.KkokBgm = { has: id => !!THEMES[id], play, stop, render, playing: () => themeId };
})();
