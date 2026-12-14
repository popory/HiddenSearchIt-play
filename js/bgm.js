/* 꼭꼭 숨어라! — 게임 안에서 바로 연주하는 배경 음악
   음악 파일 없이 Web Audio로 오르골·종·플루트·마림바·아코디언 소리를 만들어 스테이지마다 다른 곡을 연주한다.
   곡은 코드 줄과 멜로디 줄(글자)로 적는다. 한 바퀴마다 화음·반짝 소리를 조금씩 바꿔 반복이 덜 지루하게 한다.
   피크닉을 포함한 13곳의 악보와 반주 패턴을 함께 관리한다.
   사용: KkokBgm.has(id) / KkokBgm.play(audioContext, id) / KkokBgm.stop() / KkokBgm.render(offline, id, 초) */
(function () {
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  /* 'C#5' → 73, 'Bb4' → 70 */
  function noteNum(s) {
    const m = /^([A-G])(#|b)?(\d)$/.exec(s);
    if (!m) throw new Error('bgm: 음 이름 ' + s);
    return 12 * (+m[3] + 1) + PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  }
  /* 코드 이름 → { bass, tones } . 반주 음은 E3~D#4 사이에 모은다 */
  const QUALITY = { '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10] };
  function chord(name) {
    const m = /^([A-G])(#|b)?(maj7|m7|m|7)?$/.exec(name);
    if (!m) throw new Error('bgm: 코드 이름 ' + name);
    const pc = (PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12) % 12;
    let bass = 36 + pc; if (bass < 40) bass += 12;
    const tones = QUALITY[m[3] || ''].map(i => { let n = 48 + (pc + i) % 12; if (n < 52) n += 12; return n; }).sort((a, b) => a - b);
    return { bass, tones, third: bass + QUALITY[m[3] || ''][1] + 12 };
  }
  /* 'A4:1 C5:1 F5:1 | E5:2 D5:1' → 마디마다 [[음, 박], ...] (r은 쉼표) */
  function melody(text) {
    return text.split('|').map(bar => bar.trim().split(/\s+/).filter(Boolean).map(tok => {
      const [n, b] = tok.split(':');
      return [n === 'r' ? null : noteNum(n), +b];
    }));
  }

  /* 곡 목록.
     beats: 한 마디 박 수(6이면 8분음표 6개로 세는 6/8), bpm: 그 박의 빠르기
     lead: 멜로디 악기(box 오르골, bell 종, flute 플루트, marimba 마림바, reed 아코디언)
     rhythm/backing: 반주 악보와 악기, answer/reply: 악절 끝의 응답 선율과 악기
     extra: 바탕 소리(waves 파도, rain 빗방울, sleigh 썰매 방울, steam 김) */
  const THEMES = {
    /* 사과 수레와 찻집을 지나 나무 그늘 음악회로 가는 3박자 소풍 */
    picnic: {
      rhythm: '0:B 1:3 1.5:5 2:3', backing: 'pluck', reply: 'box', answer: '1:G5 1.5:B5 2:D6', room: 0.19,
      beats: 3, bpm: 96, lead: 'marimba', gain: 1.55, sparkle: ['G5', 'B5', 'D6'], spark: 0.1,
      chords: 'G D Em C Am D7 G D G Bm C G Am D7 G G',
      melody: `B4:0.5 D5:0.5 G5:1 D5:1 | A4:1.5 F#4:0.5 A4:1 | B4:1 G4:1 E4:1 | G4:2 r:1 |
               A4:0.5 C5:0.5 E5:1 C5:1 | D5:1 A4:1 F#4:1 | G4:2 B4:1 | A4:2 r:1 |
               D5:1 B4:0.5 D5:0.5 G5:1 | F#5:2 D5:1 | E5:1 G5:1 E5:1 | D5:2 B4:1 |
               C5:1 E5:0.5 D5:0.5 C5:1 | A4:1 F#4:1 A4:1 | B4:1 A4:1 G4:1 | G4:2 r:1`,
    },
    /* 벚꽃 강변 뱃놀이 — 노 젓는 느린 오르골 왈츠 */
    'blossom-river': {
      rhythm: '0:B 0.5:5 1.5:3 2.5:5', backing: 'pluck', reply: 'flute', answer: '1:A4 2:C5', room: 0.26,
      beats: 3, bpm: 90, lead: 'box', gain: 1.7, sparkle: ['C6', 'D6', 'F6', 'G6'], spark: 0.18,
      chords: 'F Dm Bb C F Am Bb C7 Bb C Am Dm Gm C F F',
      melody: `A4:1 C5:1 F5:1 | E5:2 D5:1 | D5:1 C5:1 Bb4:1 | C5:2 G4:1 | A4:1 C5:1 F5:1 | G5:2 E5:1 | F5:1 D5:1 Bb4:1 | C5:3 |
               D5:1.5 C5:0.5 Bb4:1 | C5:1 E5:1 G5:1 | A5:2 G5:1 | F5:2 D5:1 | Bb4:1 D5:1 G5:1 | E5:1.5 F5:0.5 G5:1 | F5:1 A5:1 G5:1 | F5:3`,
    },
    /* 등대 언덕의 저녁 피크닉 — 노을 바닷바람, 6/8 플루트와 하프, 파도 */
    lighthouse: {
      rhythm: '0:B 1:5 2:8 3:F 4:3 5:5', backing: 'pluck', reply: 'flute', answer: '0:A4 3:D5', room: 0.36,
      beats: 6, bpm: 150, lead: 'flute', gain: 1.15, extra: 'waves', sparkle: ['D6', 'E6', 'F#6', 'A6'], spark: 0.12,
      chords: 'D G D A Bm G A D G A F#m Bm G Em A D',
      melody: `A4:2 D5:1 F#5:3 | G5:2 F#5:1 E5:3 | F#5:2 E5:1 D5:2 A4:1 | E5:6 | D5:2 F#5:1 B5:3 | A5:2 G5:1 D5:3 | E5:2 F#5:1 G5:2 E5:1 | D5:6 |
               B4:2 D5:1 G5:3 | A5:2 G5:1 E5:3 | F#5:2 E5:1 C#5:3 | D5:2 F#5:1 B4:3 | D5:2 E5:1 G5:3 | G5:2 F#5:1 E5:3 | C#5:2 E5:1 A5:2 G5:1 | F#5:6`,
    },
    /* 비 오는 날 유리 온실 — 유리에 톡톡 빗방울, 느긋한 마림바 */
    greenhouse: {
      rhythm: '0:B 0.75:5 1.5:3 2.75:8 3.5:5', backing: 'marimba', reply: 'bell', answer: '0.5:G5 2:E5 3:C5', room: 0.25,
      beats: 4, bpm: 76, lead: 'marimba', gain: 1.9, extra: 'rain', sparkle: ['C6', 'E6', 'G6', 'A6', 'C7'], spark: 0.5,
      chords: 'C Am F G C Em F G F G Em Am Dm G C C',
      melody: `E5:1 G5:1 E5:1 C5:1 | A4:2 C5:1 E5:1 | F5:1.5 E5:0.5 D5:1 C5:1 | D5:4 | E5:1 G5:1 C6:1 G5:1 | B5:2 G5:1 E5:1 | A5:1 G5:1 F5:1 D5:1 | G5:4 |
               A5:1.5 G5:0.5 F5:1 A5:1 | G5:2 D5:2 | E5:1 G5:1 B5:1 G5:1 | A5:2 E5:2 | F5:1 E5:1 D5:1 F5:1 | B4:2 D5:1 G5:1 | E5:1 D5:1 C5:2 | C5:4`,
    },
    /* 리본 꽃시장 골목 — 「꽃잎에 묶은 리본」, 두 번 흔들리는 6/8박의 작은 작업 노래 */
    'flower-market': {
      rhythm: '0:B 1:3 2.5:5 3:F 4:8 5:3', backing: 'marimba', reply: 'box', answer: '1:Bb4 2:G5 4:Eb5', room: 0.21,
      beats: 6, bpm: 164, lead: 'flute', gain: 1.13, sparkle: ['Eb6', 'F6', 'G6', 'Bb6'], spark: 0.13,
      chords: 'Eb Gm Ab Bb7 Cm Fm7 Bb7 Eb Ab Eb Fm7 Bb7 Cm Ab Bb7 Eb',
      melody: `r:1 Bb4:1 Eb5:1 G5:2 F5:1 | D5:2 Bb4:1 G4:2 r:1 | C5:1 Eb5:1 Ab5:1 G5:2 Eb5:1 | F5:3 D5:2 r:1 |
               G4:1 Bb4:1 C5:1 Eb5:2 G5:1 | Ab5:2 F5:1 C5:2 Ab4:1 | Bb4:1 D5:1 F5:1 Ab5:1 G5:1 F5:1 | Eb5:4 r:2 |
               Ab5:3 G5:1 Eb5:1 C5:1 | Bb4:2 Eb5:1 G5:2 Bb5:1 | Ab5:2 C6:1 Ab5:1 F5:1 Eb5:1 | D5:3 F5:2 r:1 |
               G5:1 Eb5:1 C5:1 Bb4:2 G4:1 | Ab4:1 C5:1 Eb5:1 Ab5:2 G5:1 | F5:2 D5:1 Bb4:1 D5:1 F5:1 | Eb5:4 r:2`,
    },
    /* 장미 정원의 작은 결혼식 — 금빛 오후, 종소리 행진과 하프 */
    'garden-wedding': {
      rhythm: '0:B 0.5:3 1:5 1.5:8 2:F 3:C', backing: 'pluck', reply: 'bell', answer: '0:Bb4 2:F5', room: 0.32,
      beats: 4, bpm: 72, lead: 'bell', gain: 1.5, sparkle: ['Bb6', 'D7', 'F7'], spark: 0.15, pad: 0.016,
      chords: 'Bb F Gm Eb Bb F Eb F Gm Dm Eb Bb Eb F Bb Bb',
      melody: `D5:2 F5:1 Bb5:1 | A5:2 F5:2 | G5:1 Bb5:1 D6:1 Bb5:1 | G5:3 r:1 | F5:1 D5:1 F5:1 Bb5:1 | C6:2 A5:2 | G5:1 F5:1 Eb5:1 G5:1 | F5:4 |
               D5:1 G5:1 Bb5:2 | A5:1 F5:1 D5:2 | Eb5:1 G5:1 Bb5:1 G5:1 | F5:3 D5:1 | G5:2 Bb5:1 G5:1 | A5:2 C6:1 A5:1 | Bb5:2 F5:1 D5:1 | Bb5:4`,
    },
    /* 소풍 기차역 — 여름 아침, 칙칙폭폭 반주에 휘파람 플루트 */
    'station-departure': {
      rhythm: '0:B 0.5:5 1:C 1.75:3 2:F 2.5:5 3:C 3.75:5', backing: 'marimba', reply: 'flute', answer: '1:E5 1.75:A5', room: 0.13,
      beats: 4, bpm: 120, lead: 'flute', gain: 1.15, sparkle: ['A6', 'C#7', 'E7'], spark: 0.1, whistle: true,
      chords: 'A D E A A F#m B7 E D E C#m F#m D E7 A A',
      melody: `E5:1 A5:1 C#6:1 A5:1 | F#5:1 A5:1 D6:2 | B5:1 G#5:1 E5:1 G#5:1 | A5:2 E5:2 | C#5:0.5 E5:0.5 A5:1 C#6:1 A5:1 | F#5:1 A5:1 C#6:2 | B5:1 A5:1 F#5:1 D#5:1 | E5:3 r:1 |
               F#5:1 A5:1 D6:1 A5:1 | G#5:1 B5:1 E6:2 | E5:1 G#5:1 C#6:1 G#5:1 | A5:2 F#5:2 | F#5:1 E5:1 D5:1 F#5:1 | E5:1 G#5:1 B5:1 D6:1 | C#6:2 A5:1 E5:1 | A5:2 r:2`,
    },
    /* 해바라기 밭 열기구 축제 — 둥실 떠오르는 한여름 행진 */
    'sunflower-balloons': {
      rhythm: '0:B 0.75:3 1.5:5 2.25:8 3:5', backing: 'pluck', reply: 'flute', answer: '0:E5 1.5:G5 3:C6', room: 0.28,
      beats: 4, bpm: 104, lead: 'flute', gain: 1.15, sparkle: ['C6', 'E6', 'G6', 'C7'], spark: 0.2,
      chords: 'C G Am F C G F G F G Em Am F G C C',
      melody: `G4:1 C5:1 E5:1 G5:1 | D5:1 G5:1 B5:2 | C6:1 B5:1 A5:1 E5:1 | F5:3 r:1 | E5:1 G5:1 C6:1 G5:1 | B5:1 A5:1 G5:1 D5:1 | A5:1 G5:1 F5:1 A5:1 | G5:4 |
               A5:1 C6:1 A5:1 F5:1 | G5:1 B5:1 D6:2 | E6:1 D6:1 B5:1 G5:1 | A5:2 E5:2 | F5:1 A5:1 C6:1 A5:1 | B5:1 D6:1 G5:2 | E5:1 G5:1 C6:2 | C6:3 r:1`,
    },
    /* 반딧불 연못의 여름밤 — 6/8 자장가, 반딧불처럼 깜박이는 종 */
    'firefly-pond': {
      rhythm: '0:B 2:5 3:3 5:8', backing: 'box', reply: 'bell', answer: '1:G5 4:D6', room: 0.35,
      beats: 6, bpm: 120, lead: 'bell', gain: 1.45, sparkle: ['G6', 'B6', 'D7', 'E7'], spark: 0.55, pad: 0.016,
      chords: 'G Em C D G Em Am D C D Bm Em C D G G',
      melody: `B4:3 D5:2 B4:1 | G5:3 E5:3 | E5:2 D5:1 C5:2 E5:1 | D5:6 | B4:2 D5:1 G5:3 | B5:2 A5:1 G5:3 | E5:2 G5:1 A5:2 C6:1 | A5:6 |
               G5:2 E5:1 C5:3 | F#5:2 A5:1 D5:3 | D5:2 F#5:1 B5:3 | G5:6 | E5:2 G5:1 C6:3 | A5:2 F#5:1 D5:3 | B4:2 D5:1 G5:3 | G5:6`,
    },
    /* 가을 숲 수확 장터 — 신나는 마림바 폴카 */
    'harvest-fair': {
      rhythm: '0:B 0.5:C 1:5 1.5:C 2:F 2.5:C 3.5:3', backing: 'marimba', reply: 'reed', answer: '1:D5 1.5:F#5 2:A5 3:F#5', room: 0.12,
      beats: 4, bpm: 132, lead: 'marimba', gain: 1.65, sparkle: ['D6', 'F#6', 'A6'], spark: 0.1,
      chords: 'D A D A D G A D G D A D G A7 D D',
      melody: `F#5:0.5 G5:0.5 A5:1 F#5:1 D5:1 | E5:0.5 F#5:0.5 G5:1 E5:1 C#5:1 | D5:0.5 E5:0.5 F#5:1 A5:1 D6:1 | C#6:2 A5:2 |
               F#5:0.5 G5:0.5 A5:1 F#5:1 D5:1 | B5:1 G5:1 D5:1 B4:1 | A5:1 G5:0.5 F#5:0.5 E5:1 C#5:1 | D5:2 r:2 |
               B5:0.5 A5:0.5 G5:1 D5:1 G5:1 | A5:0.5 G5:0.5 F#5:1 D5:1 F#5:1 | E5:1 A5:1 C#6:1 A5:1 | D6:2 A5:2 |
               G5:0.5 A5:0.5 B5:1 G5:1 E5:1 | C#5:1 E5:1 G5:1 E5:1 | F#5:1 A5:1 D6:1 A5:1 | D6:2 r:2`,
    },
    /* 호박 등불 가장 놀이 밤 — 살금살금 장난스러운 단조 행진 */
    'pumpkin-night': {
      rhythm: '0:B 0.75:5 1.5:C 2.5:F 3.25:3', backing: 'pluck', reply: 'marimba', answer: '0:D5 0.75:F5 2:A4 3:D5', room: 0.23,
      beats: 4, bpm: 100, lead: 'marimba', gain: 1.8, sparkle: ['D6', 'F6', 'A6'], spark: 0.12,
      chords: 'Dm A7 Dm A7 Dm Gm A7 Dm Bb F Gm A7 Dm Gm A7 Dm',
      melody: `D5:0.5 r:0.5 F5:0.5 r:0.5 A5:1 F5:1 | E5:0.5 r:0.5 G5:0.5 r:0.5 C#5:2 | D5:0.5 r:0.5 F5:0.5 r:0.5 A5:1 D6:1 | C#6:1 A5:1 E5:2 |
               F5:1 E5:1 D5:1 A4:1 | Bb4:1 D5:1 G5:2 | A5:1 G5:0.5 F5:0.5 E5:1 C#5:1 | D5:2 r:2 |
               F5:1 Bb5:1 D6:1 Bb5:1 | A5:1 C6:1 F5:2 | G5:1 Bb5:1 D5:1 G5:1 | E5:1 C#5:1 A4:2 |
               D5:0.5 E5:0.5 F5:1 A5:1 F5:1 | G5:0.5 A5:0.5 Bb5:1 D6:1 Bb5:1 | A5:1 G5:1 E5:1 C#5:1 | D5:1 r:1 D4:1 r:1`,
    },
    /* 첫눈 오는 빵집 — 썰매 방울과 오르골 */
    'first-snow-bakery': {
      rhythm: '0:B 1:3 1.5:5 2:F 3:8', backing: 'box', reply: 'box', answer: '1:Bb5 2:G5 3:Eb5', room: 0.19,
      beats: 4, bpm: 96, lead: 'box', gain: 1.6, extra: 'sleigh', sparkle: ['Eb6', 'G6', 'Bb6'], spark: 0.2,
      chords: 'Eb Cm Ab Bb Eb Gm Ab Bb Cm Gm Ab Eb Fm Bb Eb Eb',
      melody: `G5:1 Bb5:1 Eb6:1 Bb5:1 | C6:2 G5:2 | Ab5:1 C6:1 Eb6:1 C6:1 | D6:2 Bb5:2 | G5:1 F5:1 Eb5:1 G5:1 | Bb5:1 G5:1 D5:2 | C6:1 Bb5:1 Ab5:1 F5:1 | Bb5:4 |
               Eb5:1 G5:1 C6:2 | D6:1 Bb5:1 G5:2 | C6:1 Eb6:1 C6:1 Ab5:1 | G5:3 r:1 | Ab5:1 C6:1 F5:1 Ab5:1 | Bb5:1 D6:1 F5:2 | Eb6:1 Bb5:1 G5:1 Bb5:1 | Eb6:4`,
    },
    /* 눈 산장 온천 — 김이 모락모락, 느긋한 플루트 */
    'snow-lodge-spa': {
      rhythm: '0:B 1.5:5 2.5:3', backing: 'pluck', reply: 'flute', answer: '0:C5 2:A4', room: 0.32,
      beats: 4, bpm: 66, lead: 'flute', gain: 0.9, extra: 'steam', sparkle: ['A5', 'C6', 'E6', 'G6'], spark: 0.15, pad: 0.016,
      chords: 'Fmaj7 Em7 Dm7 Cmaj7 Fmaj7 Em7 Dm7 G7 Bbmaj7 Am7 Gm7 C7 Fmaj7 Gm7 C7 Fmaj7',
      melody: `A4:2 C5:1 E5:1 | D5:3 B4:1 | C5:2 A4:1 F4:1 | E5:4 | A5:2 G5:1 E5:1 | G5:2 D5:2 | F5:1 E5:1 D5:1 C5:1 | B4:2 D5:2 |
               D5:2 F5:1 A5:1 | G5:2 E5:2 | F5:1 D5:1 Bb4:1 D5:1 | E5:2 G5:1 Bb5:1 | A5:3 G5:1 | F5:2 D5:2 | E5:1 G5:1 Bb5:1 G5:1 | A5:4`,
    },
  };
  for (const th of Object.values(THEMES)) {
    th.bars = th.chords.trim().split(/\s+/).map(chord);
    th.mel = melody(th.melody);
    th.pulses = th.rhythm.split(' ').map(token => {
      const [beat, part] = token.split(':');
      return [Number(beat), part];
    });
    th.answers = th.answer.split(' ').map(token => {
      const [beat, note] = token.split(':');
      return [Number(beat), noteNum(note)];
    });
    th.sparks = th.sparkle.map(noteNum);
    if (th.bars.length !== th.mel.length) throw new Error('bgm: 코드와 멜로디 마디 수가 달라요');
  }

  let ctx = null, master = null, send = null, timer = null, noise = null;
  let theme = null, themeId = null, nextT = 0, bar = 0, loop = 0, intro = false;

  function makeBus() {
    master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(theme.gain, ctx.currentTime + 1.5); // 피크닉 음악(소리 0.32)과 비슷한 크기
    const tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 5200;
    master.connect(tone); tone.connect(ctx.destination);
    // Keep the direct notes centered; only the softer room reflections spread out.
    send = ctx.createGain(); send.gain.value = theme.room;
    const stereo = ctx.createChannelMerger(2);
    stereo.connect(master);
    const roomTime = 0.65 + theme.room * 1.6;
    for (const [channel, seconds, level, cutoff] of [
      [0, 0.029, 0.68, 3600], [1, 0.043, 0.65, 3300],
      [1, 0.087, 0.41, 2500], [0, 0.123, 0.38, 2200],
      [0, 0.213, 0.18, 1500], [1, 0.271, 0.16, 1300],
    ]) {
      const delay = ctx.createDelay(1), gain = ctx.createGain();
      delay.delayTime.value = seconds * roomTime; gain.gain.value = level;
      send.connect(delay); delay.connect(lowpass(cutoff, gain)); gain.connect(stereo, 0, channel);
    }
    if (!noise || noise.sampleRate !== ctx.sampleRate) {
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
  }

  function voice(t, len, peak, attack, wet = true) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + len);
    g.connect(master); if (wet) g.connect(send);
    return g;
  }
  function osc(type, f, t, end, dest, detune) {
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
    if (detune) o.detune.value = detune;
    o.connect(dest); o.start(t); o.stop(end);
    return o;
  }
  function lowpass(f, dest) { const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = f; lp.connect(dest); return lp; }

  /* ---------- 악기 ---------- */
  /* 오르골: 맑은 기음 + 빨리 사라지는 배음 + 아주 짧은 '틱' */
  function box(t, m, vol, len = 1.6) {
    const f = hz(m);
    osc('sine', f, t, t + len + 0.1, voice(t, len, vol, 0.004));
    osc('sine', f * 2.003, t, t + len * 0.4, voice(t, len * 0.35, vol * 0.24, 0.003));
    osc('sine', f * 3.01, t, t + 0.19, voice(t, 0.16, vol * 0.085, 0.002));
    osc('sine', f * 4.02, t, t + 0.08, voice(t, 0.05, vol * 0.07, 0.002));
  }
  /* 종: 어긋난 배음으로 맑게 */
  function bell(t, m, vol, len = 2) {
    const f = hz(m);
    osc('sine', f, t, t + len + 0.2, voice(t, len, vol, 0.003));
    osc('sine', f * 1.004, t + 0.009, t + len + 0.1, voice(t + 0.009, len * 0.82, vol * 0.14, 0.012));
    osc('sine', f * 2.76, t, t + len * 0.45, voice(t, len * 0.4, vol * 0.3, 0.002));
  }
  /* 마림바: 나무 두드리는 짧은 소리 */
  function marimba(t, m, vol) {
    const f = hz(m);
    const ring = Math.max(0.34, Math.min(1.15, 0.86 * Math.pow(2, (67 - m) / 36)));
    osc('sine', f, t, t + ring + 0.02, voice(t, ring, vol, 0.006));
    osc('sine', f * 3.98, t, t + 0.19, voice(t, 0.17, vol * 0.24, 0.002));
    osc('sine', f * 9.86, t, t + 0.045, voice(t, 0.038, vol * 0.055, 0.001));
  }
  /* 플루트: 천천히 부풀고 살짝 떨리는 소리 */
  function flute(t, m, vol, dur) {
    const f = hz(m), g = ctx.createGain(), hold = Math.max(0.12, dur - 0.08);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.06);
    g.gain.setValueAtTime(vol * 0.85, t + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + hold + 0.3);
    g.connect(master); g.connect(send);
    const o = osc('sine', f, t, t + hold + 0.35, g);
    osc('triangle', f * 2, t, t + hold + 0.35, voice(t, hold, vol * 0.06, 0.08));
    const lfo = ctx.createOscillator(), depth = ctx.createGain();
    lfo.frequency.value = 5.1;
    depth.gain.setValueAtTime(0, t);
    depth.gain.linearRampToValueAtTime(f * 0.0035, t + 0.36);
    lfo.connect(depth); depth.connect(o.frequency); lfo.start(t + 0.15); lfo.stop(t + hold + 0.35);
  }
  /* 아코디언: 두 줄 톱니파를 어긋나게 겹쳐 둥글게 깎음 */
  function reed(t, m, vol, dur) {
    const f = hz(m), g = ctx.createGain(), hold = Math.max(0.1, dur - 0.06);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.03);
    g.gain.setValueAtTime(vol * 0.8, t + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + hold + 0.12);
    g.connect(master); g.connect(send);
    const lp = lowpass(1700, g);
    lp.frequency.setValueAtTime(1050, t);
    lp.frequency.linearRampToValueAtTime(2100, t + 0.045);
    lp.frequency.exponentialRampToValueAtTime(1350, t + hold + 0.11);
    osc('sawtooth', f, t, t + hold + 0.15, lp, -7); osc('sawtooth', f, t, t + hold + 0.15, lp, 7);
  }
  function pluck(t, m, vol, len = 0.75) {
    const f = hz(m), lp = lowpass(700, voice(t, len, vol, 0.005));
    lp.frequency.setValueAtTime(Math.min(4300, 9 * f), t);
    lp.frequency.exponentialRampToValueAtTime(Math.min(1250, 2.4 * f), t + len * 0.65);
    osc('triangle', f, t, t + len + 0.04, lp);
  }
  function pad(t, notes, dur, vol) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.5);
    g.gain.setValueAtTime(vol, t + dur - 0.2);
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.5);
    g.connect(master); g.connect(send);
    const lp = lowpass(1100, g);
    for (const m of notes) { osc('triangle', hz(m), t, t + dur + 0.6, lp, -6); osc('triangle', hz(m), t, t + dur + 0.6, lp, 6); }
  }
  /* 잡음으로 만드는 소리(파도·김·방울·칙칙) */
  function hiss(t, dur, vol, type, freq, q, attack) {
    const src = ctx.createBufferSource(); src.buffer = noise; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q || 0.7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.05);
  }

  function lead(t, m, vol, dur) {
    switch (theme.lead) {
      case 'bell': return bell(t, m, vol * 0.9, Math.max(1.4, dur * 1.3));
      case 'flute': return flute(t, m, vol * 0.7, dur);
      case 'marimba': return marimba(t, m, vol * 1.05);
      case 'reed': return reed(t, m, vol * 0.32, dur);
      default: return box(t, m, vol, Math.max(1.2, dur * 1.4));
    }
  }

  const jitter = () => (Math.random() - 0.5) * 0.016;
  const vel = v => v * (0.85 + Math.random() * 0.3);
  /* 멜로디 음 바로 아래의 코드 음(3~9반음 아래)을 화음으로 */
  function harmonyBelow(m, tones) {
    for (let d = 3; d <= 9; d++) if (tones.some(c => (c - (m - d)) % 12 === 0)) return m - d;
    return null;
  }

  /* ---------- 반주 ---------- */
  const instruments = { pluck, marimba, reed, box, flute, bell };
  // B/F: 베이스와 5도, 3/5/8: 윗성부의 코드음, C: 짧은 화음.
  function accompany(t, ch, beat) {
    const upper = { '3': ch.third, '5': ch.bass + 19, '8': ch.bass + 24 };
    const playNote = instruments[theme.backing];
    for (const [at, part] of theme.pulses) {
      const when = t + at * beat + jitter();
      if (part === 'B' || part === 'F') {
        pluck(when, ch.bass + (part === 'F' ? 7 : 0), vel(0.071), beat * 1.2);
      } else if (part === 'C') {
        ch.tones.forEach((m, i) => playNote(when + i * 0.009, m, vel(0.012), beat * 0.45));
      } else {
        playNote(when, upper[part], vel(0.027), beat * 0.85);
      }
    }
    if (theme.whistle) {
      for (const off of [0.5, 1.75, 2.5, 3.75]) hiss(t + off * beat, 0.065, 0.011, 'highpass', 4100, 0.7, 0.006);
    }
  }

  /* ---------- 바탕 소리 ---------- */
  function ambience(t, len, beat) {
    switch (theme.extra) {
      case 'waves': if (bar % 2 === 0) hiss(t, len * 1.8, 0.012, 'lowpass', 600, 0.5, len * 0.8); break;
      case 'steam': if (bar % 4 === 0) hiss(t, len * 2.5, 0.006, 'bandpass', 1800, 0.6, len); break;
      case 'sleigh':
        for (let b = 1.5; b < theme.beats; b += 2) hiss(t + b * beat, 0.06, 0.006, 'bandpass', 7500, 3, 0.003);
        break;
      case 'rain': for (let i = 0; i < 3; i++) if (Math.random() < 0.6) bell(t + Math.random() * len, theme.sparks[Math.floor(Math.random() * theme.sparks.length)], 0.006, 0.5); break;
    }
  }

  function scheduleBar(t) {
    const beat = 60 / theme.bpm, len = beat * theme.beats;
    const ch = intro ? theme.bars[0] : theme.bars[bar];
    accompany(t, ch, beat);
    const phraseBar = bar % 4;
    const lift = [0.93, 1, 1.07, 0.95][phraseBar];
    // Leave the opening light, then bring the sustained harmony back in.
    if (!intro && (bar >= 2 || loop % 2 === 1)) pad(t, ch.tones, len, (theme.pad || 0.011) * lift);
    ambience(t, len, beat);
    if (!intro) {
      let at = 0;
      for (const [m, beats] of theme.mel[bar]) {
        if (m != null) {
          const when = t + at * beat + jitter();
          lead(when, m, vel(0.075 * lift * (at === 0 ? 1.06 : 0.96)), beats * beat);
          if (loop % 2 === 1 && beats >= 1.5) {
            const h = harmonyBelow(m, ch.tones);
            if (h) instruments[theme.reply](when + beat * 0.5, h, vel(0.019), beat * 0.82);
          }
        }
        at += beats;
      }
      /* 반짝 소리: 가끔 한 음, 바퀴 끝에는 또르르 내려가기 */
      if (Math.random() < theme.spark * (loop % 2 ? 1.6 : 1)) bell(t + beat * (1 + Math.floor(Math.random() * (theme.beats - 1))) + beat / 2, theme.sparks[Math.floor(Math.random() * theme.sparks.length)], 0.016);
      if (bar === theme.bars.length - 1 || (bar === 7 && loop % 2 === 1)) {
        for (const [offset, pitch] of theme.answers) {
          instruments[theme.reply](t + offset * beat, pitch, 0.026, beat * 0.72);
        }
      }
    }
    if (intro) intro = false;
    else if (++bar >= theme.bars.length) { bar = 0; loop++; }
    return len;
  }

  function tick() {
    if (!ctx || !theme) return;
    if (nextT < ctx.currentTime) nextT = ctx.currentTime + 0.03;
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

  function start(audio, id, at) {
    ctx = audio; theme = THEMES[id]; themeId = id;
    makeBus();
    bar = 0; loop = 0; intro = true; nextT = at;
  }

  function play(audio, id) {
    if (!audio || !THEMES[id]) { stop(); return; }
    if (themeId === id && timer) return;
    stop();
    start(audio, id, audio.currentTime + 0.15);
    tick(); timer = setInterval(tick, 120);
  }

  /* 점검용: OfflineAudioContext에 seconds초만큼 미리 그려 둔다(음량 맞추기·들어 보기) */
  function render(offline, id, seconds) {
    stop(); start(offline, id, 0.05);
    while (nextT < seconds) nextT += scheduleBar(nextT);
    const done = offline.startRendering();
    theme = themeId = null; master = send = null;
    return done;
  }

  window.KkokBgm = { has: id => !!THEMES[id], play, stop, render, playing: () => themeId, ids: () => Object.keys(THEMES) };
})();
