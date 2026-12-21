'use strict';
/* ============================================================
   꼭꼭 숨어라! — 장면 생성
   시드 하나로 북적북적한 그림 한 장을 통째로 만들어 낸다.
   ============================================================ */
const PAL = {
  skin: ['#fbd3b0', '#f6c9a0', '#eab58a', '#d49a6a', '#b9774b', '#8d5a3b', '#6f452c'],
  hair: ['#2b2330', '#4a2f1d', '#7a4a21', '#a8672e', '#d9a441', '#f0d264', '#c0492b', '#8e8e99', '#e9e4da'],
  funHair: ['#3aa0e8', '#47c486', '#9a6be0'],
  shirt: ['#e8453c', '#f08a24', '#ffd23f', '#8ccf3f', '#35b56a', '#19b5a5', '#3bb8ea', '#2f7fe0', '#5a56d6', '#9a6be0',
    '#e867b0', '#ff9ec4', '#ffffff', '#f4efe2', '#8d99ae', '#3a3350', '#a7e0d0', '#ffc9a3'],
  pants: ['#2f4a7a', '#3a3350', '#5b6b8c', '#7b4f2c', '#4a6b3a', '#8d99ae', '#c9b28a', '#1f6f8b', '#b0413e', '#f4efe2'],
  shoes: ['#3a3350', '#7b4f2c', '#e8453c', '#ffffff', '#2f7fe0', '#35b56a', '#ffd23f'],
  bright: ['#e8453c', '#f08a24', '#ffd23f', '#35b56a', '#19b5a5', '#2f7fe0', '#9a6be0', '#e867b0'],
};
const TEAL = '#19b5a5', NANA_PINK = '#ff7fb0';
const HAIRS = ['short', 'short', 'short', 'long', 'long', 'bob', 'pony', 'bun', 'afro', 'spiky', 'spiky', 'bald', 'buns'];
const FACES = ['smile', 'smile', 'smile', 'grin', 'open', 'o', 'smile'];
const PATS = ['solid', 'solid', 'solid', 'solid', 'solid', 'solid', 'hstripe', 'vstripe', 'dots', 'check', 'half', 'band', 'band'];
const POSES = ['stand', 'stand', 'stand', 'stand', 'walk', 'walk', 'walk', 'wave', 'cheer', 'hold', 'hold'];
const GOODS = [['#e8453c', '#ffd23f', '#35b56a', '#f08a24'], ['#f08a24', '#f08a24', '#ffd23f'], ['#9a6be0', '#e867b0', '#ff9ec4'], ['#8ccf3f', '#35b56a', '#e8453c'], ['#d9a066', '#f4d7a0', '#b07a45']];

/* ---------- 찾아야 할 주인공들 ---------- */
/* 찾는 대상은 전부 그림 파일(assets/targets/아이디.png)로 그린다 */
const mkT = (id, name, desc, kind) => ({ id, name, desc, kind });
const CAST_LIST = [
  mkT('red', '빨간 망토', '빨간 두건 망토를 두른 소녀', 'char'),
  mkT('boy', '숲속 소년', '초록 모자와 초록 조끼를 입은 소년', 'char'),
  mkT('fairy', '꽃 요정', '꽃 화관을 쓰고 날개가 달린 요정', 'char'),
  mkT('wizard', '마법사', '파란 뾰족모자와 흰 수염의 할아버지', 'char'),
  mkT('rabbit', '토끼', '초록 조끼를 입은 갈색 토끼', 'char'),
  mkT('fox', '여우', '빨간 목도리를 두른 여우', 'char'),
  mkT('baker', '제빵사', '하얀 모자를 쓰고 빵을 안고 있어요', 'char'),
  mkT('raincoat', '우비 소녀', '노란 우비를 입고 우산을 들었어요', 'char'),
  mkT('sailor', '뱃사람', '줄무늬 셔츠에 하얀 수염이 있어요', 'char'),
  mkT('gardener', '꽃집 할머니', '챙 넓은 모자를 쓰고 꽃다발을 들었어요', 'char'),
  mkT('violinist', '바이올린 소년', '턱에 바이올린을 대고 연주해요', 'char'),
  mkT('courier', '편지 배달부', '초록 모자를 쓰고 편지를 들었어요', 'char'),
  mkT('astronomer', '별지기', '보라색 옷을 입고 망원경을 들여다봐요', 'char'),
  mkT('clockmaker', '시계 장인', '한 손에 커다란 돋보기를 들었어요', 'char'),
  mkT('hedgehog', '고슴도치 일꾼', '노란 앞치마 위로 가시가 삐죽 나왔어요', 'char'),
  mkT('otter', '수달 낚시꾼', '파란 모자를 쓰고 물고기를 들었어요', 'char'),
  mkT('badger', '오소리 사진사', '줄무늬 얼굴 아래로 카메라를 들었어요', 'char'),
  mkT('squirrel', '다람쥐 화가', '빨간 베레모를 쓰고 팔레트를 들었어요', 'char'),
  mkT('frog', '개구리 왕자', '금빛 왕관을 쓰고 망토를 둘렀어요', 'char'),
  mkT('owl', '부엉이 사서', '동그란 안경을 쓰고 책을 펼쳤어요', 'char'),
  mkT('mouse', '생쥐 재봉사', '커다란 귀에 빨간 실타래를 들었어요', 'char'),
  mkT('lanterncat', '등불 고양이', '노란 망토를 입고 등불을 들었어요', 'char'),
];
function shuffledCast(rng, candidates = CAST_LIST) {
  const cast = candidates.slice();
  for (let i = cast.length - 1; i > 0; i--) {
    const j = rng.int(0, i);
    [cast[i], cast[j]] = [cast[j], cast[i]];
  }
  return cast;
}
const SEARCH_CAST_COUNT = 8;
const ITEMS = {};
[['key', '황금 열쇠', '고리가 달린 금빛 열쇠'], ['crown', '왕관', '보석이 박힌 금 왕관'], ['potion', '파란 물약', '코르크 마개를 한 둥근 물약병'], ['pouch', '주머니', '빨간 끈으로 묶은 천 주머니'],
  ['apple', '빨간 사과', '초록 잎이 달린 사과'], ['mushroom', '빨간 버섯', '흰 점박이 빨간 버섯'], ['acorn', '도토리', '모자를 쓴 도토리'], ['feather', '깃털', '끝이 파란 깃털'],
  ['bell', '황금 종', '나무 손잡이가 달린 종'], ['wand', '별 지팡이', '끝에 금빛 별이 달린 지팡이'], ['watch', '회중시계', '금테를 두른 둥근 시계'], ['book', '마법책', '금장식이 있는 빨간 책'],
  ['mitten', '털장갑', '눈꽃 무늬 빨간 벙어리장갑'], ['teacup', '찻잔', '장미가 그려진 찻잔'], ['slipper', '유리 구두', '투명한 파란 유리 구두'], ['chest', '보물 상자', '금테를 두른 나무 상자'],
].forEach(a => { ITEMS[a[0]] = mkT(a[0], a[1], a[2], 'item'); });

/* ---------- 엑스트라 한 명 뽑기 ---------- */
function randPerson(rng, mode, o) {
  o = o || {};
  const p = { skin: rng.pick(PAL.skin), flip: rng.chance(0.5), s: rng.range(0.93, 1.07) };
  p.hair = rng.chance(0.05) ? rng.pick(PAL.funHair) : rng.pick(PAL.hair);
  p.hairStyle = rng.pick(HAIRS);
  p.face = rng.pick(FACES);
  const c1 = rng.pick(PAL.shirt); let c2 = rng.pick(PAL.shirt);
  if (c2 === c1) c2 = c1 === '#ffffff' ? '#2f7fe0' : '#ffffff';
  let pat = rng.pick(PATS);
  if (pat === 'check' && (c1 === TEAL || c2 === TEAL)) pat = 'dots';           // 핍 전용 무늬
  const light = c => c === '#ffffff' || c === '#f4efe2';
  if (pat === 'hstripe' && ((c1 === '#e8453c' && light(c2)) || (c2 === '#e8453c' && light(c1)))) pat = 'half';
  p.top = { c1, c2, pat };
  const bt = rng.pick(['pants', 'pants', 'pants', 'shorts', 'shorts', 'skirt']);
  p.bottom = { type: bt, c: bt === 'skirt' ? rng.pick(PAL.shirt) : rng.pick(PAL.pants) };
  if (rng.chance(0.09)) p.bottom = { type: 'dress' };
  p.shoes = rng.pick(PAL.shoes);
  p.sleeve = rng.chance(0.4) ? 'long' : 'short';
  if (rng.chance(0.28)) p.hat = { type: rng.pick(mode.hats), c1: rng.pick(PAL.bright), c2: rng.pick(['#ffffff', '#3a3350', '#ffd23f', '#f4efe2']) };
  p.acc = [];
  if (rng.chance(0.1)) p.acc.push('glasses'); else if (rng.chance(mode.shades || 0.05)) p.acc.push('sunglasses');
  if (rng.chance(mode.packs || 0.07)) { p.acc.push('backpack'); p.packC = rng.pick(PAL.bright); }
  if (rng.chance(0.05)) p.beard = p.hair;
  if (rng.chance(0.25)) p.cheeks = true;
  p.pose = o.pose || rng.pick(POSES);
  if (p.pose === 'hold' && !('item' in o)) p.item = rng.pick(mode.items);
  p.itemC = rng.pick(PAL.bright);
  if (mode.tweak) mode.tweak(p, rng);
  return Object.assign(p, o);
}

/* ============================================================
   Scene
   ============================================================ */
function Scene(theme, seed) {
  this.theme = theme; this.seed = seed; this.W = theme.W; this.H = theme.H; this.rng = makeRng(seed);
  this.g = {};            // 테마별 지형 데이터
  this.flats = []; this.ents = []; this.targets = [];
  this.blocks = [];       // 설 수 없는 자리(타원)
  this.clear = [];        // 주인공이 가려지면 안 되는 영역
  this.hideSpots = [];    // 뒤에 숨기 좋은 소품 위치
  this.grid = new Map();
  this.srng = makeRng((seed ^ 0x5bd1e995) >>> 0);   // 그림 고르기 전용 난수
}
const GRID = 40;
Scene.prototype.mark = function (x, y) {
  const k = (Math.floor(x / GRID) + 8) * 4096 + Math.floor(y / GRID) + 8, c = this.grid.get(k);
  if (c) c.push(x, y); else this.grid.set(k, [x, y]);
};
/* 근처(r 이내)에 이미 뭔가 있는가 — 세로는 1.7배 촘촘히 허용해 겹쳐 보이는 군중을 만든다 */
Scene.prototype.near = function (x, y, r) {
  const gx = Math.floor(x / GRID), gy = Math.floor(y / GRID), R = Math.ceil(r / GRID), r2 = r * r;
  for (let i = gx - R; i <= gx + R; i++) for (let j = gy - R; j <= gy + R; j++) {
    const c = this.grid.get((i + 8) * 4096 + j + 8); if (!c) continue;
    for (let n = 0; n < c.length; n += 2) { const dx = x - c[n], dy = (y - c[n + 1]) * 1.7; if (dx * dx + dy * dy < r2) return true; }
  }
  return false;
};
Scene.prototype.blocked = function (x, y) {
  for (const b of this.blocks) { const dx = (x - b.x) / b.rx, dy = (y - b.y) / b.ry; if (dx * dx + dy * dy < 1) return true; }
  return false;
};
/* e가 주인공의 보호 영역을 가리는가 */
Scene.prototype.occludes = function (e) {
  for (const c of this.clear) if (e.y > c.y && e.bx0 < c.x1 && e.bx1 > c.x0 && e.by0 < c.y1 && e.by1 > c.y0) return true;
  return false;
};
/* rect가 이미 놓인 것들(y보다 앞에 그려지는 것)에 가려지는가 */
Scene.prototype.covered = function (r, y) {
  for (const e of this.ents) if (e.y > y && e.bx0 < r.x1 && e.bx1 > r.x0 && e.by0 < r.y1 && e.by1 > r.y0) return true;
  return false;
};
Scene.prototype.addFlat = function (type, x, y, o) {
  this.flats.push(Object.assign({ type, x, y, r: 32, layer: 1 }, o));
};
/* 찾는 대상의 기준 상자 [x0, y0, x1, y1]. 물건의 크기와 가려지면 안 되는 영역을 정할 때 쓴다. */
const TARGET_BOX = {
  baker: [-16.3,-52.5,16.3,1.5], raincoat: [-13.8,-52.5,13.8,1.5], sailor: [-15.8,-52.5,15.8,1.5], gardener: [-18.3,-52.5,18.3,1.5],
  violinist: [-18.9,-52.5,18.9,1.5], courier: [-18.5,-52.5,18.5,1.5], astronomer: [-22.0,-52.5,22.0,1.5], clockmaker: [-16.9,-52.5,16.9,1.5],
  hedgehog: [-19.1,-52.5,19.1,1.5], otter: [-22.4,-52.5,22.4,1.5], badger: [-19.7,-52.5,19.7,1.5], squirrel: [-20.9,-52.5,20.9,1.5], frog:
  [-20.4,-52.5,20.4,1.5], owl: [-20.4,-52.5,20.4,1.5], mouse: [-21.2,-52.5,21.2,1.5], lanterncat: [-20.1,-52.5,20.1,1.5], acorn:
  [-9.7,-22.5,9.7,1.5], apple: [-10.8,-22.5,10.8,1.5], bell: [-9.1,-22.5,9.1,1.5], book: [-11.8,-22.5,11.8,1.5], boy: [-11.6,-52.5,11.6,1.5],
  chest: [-12,-19,12,1.5], crown: [-12,-18,12,1.5], fairy: [-20.5,-52.5,20.5,1.5], feather: [-10.8,-22.5,10.8,1.5], fox: [-19,-52.5,19,1.5],
  key: [-11.2,-22.5,11.2,1.5], mitten: [-11.3,-22.5,11.3,1.5], mushroom: [-12,-22.4,12,1.5], potion: [-9.5,-22.5,9.5,1.5], pouch:
  [-10.6,-22.5,10.6,1.5], rabbit: [-15,-52.5,15,1.5], red: [-17.6,-52.5,17.6,1.5], slipper: [-12,-19,12,1.5], teacup: [-12,-15.4,12,1.5],
  wand: [-9.5,-22.5,9.5,1.5], watch: [-9.4,-22.5,9.4,1.5], wizard: [-18.2,-52.5,18.2,1.5],
};
const sceneImages = {};
// 600 × 400 좌표계. 사람·동물·이야기의 네 번째 값은 서 있는 캐릭터 키 대비
// 전체 그림 높이(자세와 소품 포함)이고, 배경 소품은 직접 지정한 높이다.

const sceneLayers = {
  lighthouse: [],
  picnic: [
    ...picnicStoryZones.flatMap(zone => (zone.scenery || []).map(([name, dx, dy, size]) =>
      [name, zone.x + dx, zone.y + dy, size])),
  ],
};
const layerImages = {};
const storyLayers = {
};

function picnicObjects(zone) {
  return zone.scenery.map(([art, dx, dy, scale, savedId, depthOffset = 0]) => {
    const x = zone.x + dx, y = zone.y + dy;
    return { id: savedId || art + '@' + dx + ',' + dy, art, x, y, depthOffset, size: art.startsWith('animals/') ? figureHeight(y) * scale : scale };
  });
}

const storyZonesByStage = { picnic: picnicStoryZones, lighthouse: lighthouseStoryZones, greenhouse: greenhouseStoryZones };
for (const pack of stagePackList()) storyZonesByStage[pack.id] = pack.zones;
function* sceneStories(id, zones = storyZonesByStage[id]) {
  if (zones) {
    for (const zone of zones) {
      for (const event of zone.events) {
        yield { ...event, zone, layout: event.layout, x: event.layout?.x ?? zone.x + event.dx, y: event.layout?.y ?? zone.y + event.dy };
      }
    }
  } else {
    for (const [image, x, y, scale, caption] of storyLayers[id] || []) {
      yield { image, x, y, scale, caption };
    }
  }
}
/* 삽화에서 발을 디딜 수 있는 자리. 좌표는 600 × 400 미리보기 기준이다. */
const sceneSpots = {
  greenhouse: greenhouseHideSpots,
  lighthouse: lighthouseHideSpots,
  picnic: [[134,81],[171,69],[254,66],[299,62],[347,80],[373,54],[448,87],[494,131],[539,160],[398,117],[374,136],[254,121],[233,95],[172,120],[71,160],[185,158],[211,162],[245,207],[291,228],[337,203],[384,184],[417,209],[524,248],[496,313],[392,305],[319,333],[200,340],[170,228],[61,242],[293,279]],
};
for (const pack of stagePackList()) sceneSpots[pack.id] = pack.hides;
function loadPicture(url) {
  return new Promise(resolve => {
    const im = new Image();
    im.onload = () => { im.ok = true; resolve(im); };
    im.onerror = () => resolve(im);
    im.src = url;
  });
}
const sceneImageVersions = { picnic: '?v=picnic-1202-gpt', lighthouse: '?v=lighthouse-1203-r58', greenhouse: '?v=greenhouse-1202-soft' };
for (const pack of stagePackList()) if (pack.version) sceneImageVersions[pack.id] = pack.version;
/* 원화와 정원 장식을 한 번 합성해 가림 레이어와 돋보기가 같은 그림을 사용한다. */
async function loadSceneBackdrop(id, base) {
  const dir = base + 'assets/scenes/' + id + '/';
  const version = id === 'picnic' ? '?v=picnic-seated' : stagePacks[id]?.backdropVersion || sceneImageVersions[id] || '';
  const picture = loadPicture(dir + 'background.jpg' + version);
  if (id === draftStageId) return picture.then(im => im.ok ? im : draftBackdrop(stagePacks[id]));
  if (id !== 'picnic') return picture;
  const [original, details] = await Promise.all([picture, loadPicture(dir + 'garden-details.svg?v=cc451a7c45')]);
  if (!original.ok || !details.ok) return original;
  const canvas = document.createElement('canvas');
  canvas.width = original.naturalWidth;
  canvas.height = original.naturalHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(original, 0, 0);
  ctx.drawImage(details, 0, 0, canvas.width, canvas.height);
  return canvas;
}
/* 그림이 오기 전 뼈대 점검용(?draft): 크림색 도면에 구역 상자·숨는 자리·등불 자리를 옅게 그린다. */
function draftBackdrop(pack) {
  const canvas = document.createElement('canvas');
  canvas.width = 1536; canvas.height = 1024;
  const ctx = canvas.getContext('2d'), k = canvas.width / 600;
  ctx.fillStyle = '#f3e6cf'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 3;
  pack.zones.forEach((zone, i) => {
    const xs = zone.objects.map(o => o.x), ys = zone.objects.map(o => o.y);
    const x0 = Math.min(...xs) - 20, x1 = Math.max(...xs) + 20, y0 = Math.min(...ys) - 40, y1 = Math.max(...ys) + 10;
    ctx.fillStyle = ['rgba(184,214,170,.35)', 'rgba(170,200,224,.35)', 'rgba(232,190,200,.35)'][i % 3];
    ctx.strokeStyle = 'rgba(110,80,60,.35)';
    ctx.fillRect(x0 * k, y0 * k, (x1 - x0) * k, (y1 - y0) * k);
    ctx.strokeRect(x0 * k, y0 * k, (x1 - x0) * k, (y1 - y0) * k);
  });
  ctx.fillStyle = 'rgba(110,80,60,.3)';
  for (const [x, y] of pack.hides) { ctx.beginPath(); ctx.arc(x * k, y * k, 6, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(230,160,60,.5)';
  for (const [x, y, r] of pack.lights || []) { ctx.beginPath(); ctx.arc(x * k, y * k, r * k, 0, 7); ctx.stroke(); }
  canvas.ok = true;
  return canvas;
}
/* 아직 없는 그림 자리에 같은 크기 비율의 자리표를 둔다. 탭 판정과 숨는 자리 점수가 실제처럼 돌아가게 불투명하게 칠한다. */
function draftSprite(name) {
  const kind = name.split('/')[0];
  const [w, h] = { animals: [240, 300], props: [300, 210], stories: [380, 270], ambient: [80, 80] }[kind] || [200, 200];
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = { animals: '#e9b98f', props: '#c9d6a8', stories: '#d9c2e0', ambient: '#bcd8e6' }[kind] || '#ddd';
  ctx.strokeStyle = '#6b4a35'; ctx.lineWidth = 8;
  ctx.beginPath();
  if (kind === 'animals') ctx.ellipse(w / 2, h * .55, w * .42, h * .42, 0, 0, 7);
  else ctx.roundRect(6, 6, w - 12, h - 12, 30);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4a3326'; ctx.font = 'bold 30px sans-serif'; ctx.textAlign = 'center';
  name.split('/')[1].split('-').forEach((part, i, all) => ctx.fillText(part, w / 2, h * .55 + (i - (all.length - 1) / 2) * 34));
  canvas.naturalWidth = w; canvas.naturalHeight = h; canvas.ok = true;
  return canvas;
}
/* 반짝 숨은 선물(R12)과 봄 꽃 선물(R11)은 피크닉 폴더 그림을 모든 스테이지가 같이 쓴다 */
const SPARKLE_ART = ['acorn', 'brooch', 'shell', 'candy-jar', 'button', 'cookie', 'bell', 'clover'].map(n => 'props/sparkle-' + n);
function sceneArtOwner(id, art) {
  if (SPARKLE_ART.includes(art) || picnicRequests.some(req => req.moreGifts?.includes(art))) return 'picnic';
  if (storyZonesByStage[id] && ((art.startsWith('targets/') && !stagePacks[id]?.ownTargets) || art.startsWith('ui/tray/'))) return 'picnic';
  if (id === 'lighthouse' && lighthouseSharedArt.has(art)) return 'picnic';
  if (id === 'greenhouse') return greenhouseSharedArt.get(art) || id;
  if (stagePacks[id]) return stagePacks[id].sharedArt.get(art) || id;
  return id;
}
// 같은 경로로 교체한 그림은 이전 그림을 캐시한 브라우저에서도 새 원화를 읽는다.
const updatedArtVersions = {
  'blossom-river/stories/bridge-handoff': '?v=da702678e678',
  'picnic/props/picnic-blanket': '?v=7cb4a044d37c',
  'blossom-river/stories/duck-convoy': '?v=9d96b6bccb',
  'blossom-river/stories/blossom-crown': '?v=e2e4d2e0d4',
  'blossom-river/stories/bridge-fishing': '?v=8ca31ac28f',
  'blossom-river/stories/nap-boat': '?v=c1430050b2',
  'blossom-river/stories/petal-catch': '?v=eff28e81ea',
  'blossom-river/stories/rope-tangle': '?v=53734c5e66',
  'blossom-river/stories/splash-photo': '?v=afeaedef46',
  'flower-market/stories/bouquet-tower': '?v=45104b9b74',
  'flower-market/stories/ribbon-jumprope': '?v=cb3fe215fe',
  'flower-market/stories/sneeze-chain': '?v=2ce1fda059',
  'garden-wedding/stories/band-mixup': '?v=38427358bd',
  'garden-wedding/stories/cake-sneak': '?v=ba8a82df2b',
  'garden-wedding/stories/petal-rain': '?v=d764def7f4',
  'garden-wedding/stories/ring-dig': '?v=ef3db7442f',
  'garden-wedding/stories/veil-kite': '?v=7159371d60',
  'greenhouse/stories/shake-chain': '?v=b0f0afbe05',
  'station-departure/stories/bench-pile': '?v=e8ed96888a',
  'station-departure/stories/bento-swap': '?v=523ec84d3b',
  'station-departure/stories/goodbye-hankies': '?v=071560613b',
  'station-departure/stories/luggage-nap': '?v=ac31f8a1f3',
  'station-departure/stories/ticket-hat': '?v=be569bf7f2',
  'station-departure/stories/whistle-surprise': '?v=6651f8e1ef',
  'sunflower-balloons/stories/basket-picnic': '?v=344733c242',
  'sunflower-balloons/stories/binocular-wave': '?v=457b12355d',
  'sunflower-balloons/stories/fabric-tent': '?v=f60c4be2d7',
  'sunflower-balloons/stories/hat-parade': '?v=1c1a8f1cbf',
  'sunflower-balloons/stories/maze-meet': '?v=1561facf0e',
  'sunflower-balloons/stories/scarecrow-ride': '?v=9b26a6e9dc',
  'sunflower-balloons/stories/seed-shower': '?v=bb8477a613',
  'sunflower-balloons/stories/cloud-portrait': '?v=e97bedad89',
  'sunflower-balloons/stories/valve-whistle': '?v=0a4a6935df',
  'sunflower-balloons/stories/basket-lining': '?v=9325a9d90d',
  'sunflower-balloons/stories/cloud-spoon': '?v=494c13c9b1',
  'sunflower-balloons/stories/basket-knock': '?v=42ee6e84de',
  'sunflower-balloons/stories/patch-pockets': '?v=f93234ff71',
  'sunflower-balloons/stories/picnic-post': '?v=19ca452261',
  'sunflower-balloons/stories/leaf-door': '?v=9b94ab5921',
  'sunflower-balloons/stories/tall-short': '?v=c32bfccd5e',
  'station-departure/stories/window-chin': '?v=371f28abdf',
  'station-departure/stories/sleeper-pocket': '?v=df1eabc3be',
  'station-departure/stories/rack-sandwich': '?v=1cfbd2b744',
  'first-snow-bakery/stories/bread-steam': '?v=e9728e8630',
  'first-snow-bakery/animals/runner-oil': '?v=67fec729c5',
  'snow-lodge-spa/stories/ladle-cloud': '?v=1f08a79ce0',
  'snow-lodge-spa/stories/steam-glasses': '?v=89c0cc93dc',
  'snow-lodge-spa/stories/tub-ducks': '?v=a6b9abe874',
  'blossom-river/stories/bubble-porthole': '?v=21aa78a68a',
  'blossom-river/stories/mirror-carp': '?v=eb2a9062ae',
  'picnic/stories/year-squirrel': '?v=46a830eac3',
  'harvest-fair/animals/stage-curtain': '?v=945d01d4a1',
  'greenhouse/animals/gutter-elbow': '?v=e8717f2e33',
  'firefly-pond/stories/melon-sieve': '?v=5108ae5e0a',
  'garden-wedding/stories/mirror-pose': '?v=1f6635d497',
  'lighthouse/stories/bread-binocular': '?v=e73caba833',
  'flower-market/stories/bell-duet': '?v=591d5dc526',
  'flower-market/stories/basket-puppy': '?v=51ddd71d12',
  'flower-market/stories/stamp-paws': '?v=25764ec5c0',
  'pumpkin-night/stories/mask-eyes': '?v=be09ea596c',
  'picnic/props/teacup-planter': '?v=r59',
  'pumpkin-night/props/potion-shelf': '?v=r59',
  'snow-lodge-spa/props/bath-pail-stack': '?v=r59',
};
function sceneArtUrl(id, art) {
  const owner = sceneArtOwner(id, art);
  if ((id === 'greenhouse' && art.startsWith('touch/umbrella-')) ||
      (id === 'flower-market' && art === 'touch/hamper-closed')) {
    return 'assets/scenes/' + owner + '/' + art + '.png?v=r54';
  }
  const version = owner === 'picnic' && art.startsWith('ui/tray/') ? '?v=picnic2' : sceneImageVersions[owner] || '';
  return 'assets/scenes/' + owner + '/' + art + '.png' + (updatedArtVersions[owner + '/' + art] || version);
}
/* 여러 스테이지가 같이 쓰는 원화(피크닉 구경꾼, 숨는 손님)는 주소마다 한 번만 내려받는다. */
const pictureCache = new Map();
// 전송용 묶음을 한 번씩만 읽는다. 주소나 버전이 달라진 원화는 기존 PNG 경로를 사용한다.
function riverLoader(files) {
  const pending = new Map();
  return async url => {
    const entry = files.entries[url];
    if (!entry) return loadPicture(url);
    const [number, start, length] = entry;
    if (!pending.has(number)) {
      pending.set(number, fetch(files.bundles[number])
        .then(response => response.ok ? response.blob() : null).catch(() => null));
    }
    const data = await pending.get(number);
    if (data && data.size >= start + length) {
      // 찾은 뒤에도 도감과 쪽지에서 같은 주소를 사용한다.
      const src = URL.createObjectURL(data.slice(start, start + length, 'image/webp'));
      const image = await loadPicture(src);
      if (image.ok) {
        // 쪽지 정답과 이야기 장면을 찾을 때는 임시 주소 대신 원화 경로를 쓴다.
        image.artPath = url;
        if (entry.length === 5) {
          image.overview = true;
          image.sourceWidth = entry[3];
          image.sourceHeight = entry[4];
        }
        return image;
      }
      URL.revokeObjectURL(src);
    }
    return loadPicture(url);
  };
}
function cachedPicture(url, loader = loadPicture) {
  if (!pictureCache.has(url)) {
    // 실패한 그림은 기억하지 않아 다음에 그 스테이지를 열 때 다시 받는다.
    pictureCache.set(url, loader(url).then(im => { if (!im.ok) pictureCache.delete(url); return im; }));
  }
  return pictureCache.get(url);
}
/* 스테이지 하나의 배경과 그림을 불러온다. 스테이지를 누를 때 처음 한 번만 읽고, 다 읽은 뒤에 sceneImages 에 올려 판을 연다. */
const flyingGuests = {
  picnic: 'butterfly-pair', lighthouse: 'gull-glide', greenhouse: 'dragonfly',
  'blossom-river': 'swallow', 'flower-market': 'bee-ribbon', 'garden-wedding': 'dove-ring',
  'station-departure': 'pigeon-hat', 'sunflower-balloons': 'sparrow-seed', 'firefly-pond': 'owl-flight',
  'harvest-fair': 'crow-scarf', 'pumpkin-night': 'bat-candy', 'first-snow-bakery': 'robin-bun',
  'snow-lodge-spa': 'owl-scarf',
};
const stageLoads = {};
function loadStage(theme, base = '', onProgress = () => {}) {
  const id = theme.id;
  return stageLoads[id] ??= (async () => {
    const names = new Set((sceneLayers[id] || []).map(([name]) => name));
    for (const [key] of touchPlaces[id] || []) {
      names.add('touch/' + key + '-closed');
      names.add('touch/' + key + '-open');
    }
    if (flyingGuests[id]) for (const pose of ['a', 'b']) names.add('ambient/' + flyingGuests[id] + '-' + pose);
    if (id === 'picnic') {
      names.add('animals/rose-postmouse');
      names.add(picnicMySpot.blanket.art);
      for (const pose of ['sparrow-perch', 'sparrow-rise', 'sparrow-fall', 'blue-wing', 'gold-wing', 'ladybug', 'ladybug-up', 'ladybug-down', 'petal-a', 'petal-b', 'bee-up', 'bee-down']) names.add('ambient/' + pose);
      for (const zone of picnicStoryZones) for (const item of zone.landmarks) names.add('props/' + item.prop);
    }
    if (id === 'lighthouse' || id === 'greenhouse') {
      for (const zone of storyZonesByStage[id]) for (const obj of zone.objects) names.add(obj.art);
      const spot = id === 'greenhouse' ? greenhouseMySpot : lighthouseMySpot;
      names.add(spot.blanket.art);
      const ambient = id === 'greenhouse' ? ['drop-a', 'drop-b', 'steam-a', 'steam-b'] : ['tern-up', 'tern-down', 'firefly-a', 'firefly-b'];
      if (id === 'lighthouse') names.add('props/laundry-line-b');
      for (const pose of ambient) names.add('ambient/' + pose);
    }
    const pack = stagePacks[id];
    if (pack) {
      for (const zone of pack.zones) for (const obj of zone.objects) names.add(obj.art);
      for (const req of pack.requests) names.add(req.gift);
      names.add(pack.mySpot.blanket.art);
      for (const pose of pack.ambient || []) names.add('ambient/' + pose);
      for (const fx of pack.effects || []) for (const fr of fx.frames) names.add('ambient/' + fr);
      for (const fr of pack.celebrate || []) names.add('ambient/' + fr);
    }
    for (const art of SPARKLE_ART) names.add(art);
    if (id === 'picnic') for (const r of picnicRequests) for (const art of r.moreGifts || []) names.add(art);
    for (const event of sceneStories(id)) names.add('stories/' + event.image);
    for (const def of theme.cast || CAST_LIST) names.add('targets/' + def.id);
    for (const tid of theme.items) names.add('targets/' + tid);
    const packed = id === 'blossom-river' && !base && location.protocol !== 'file:' && typeof riverFiles !== 'undefined';
    const loader = packed ? riverLoader(riverFiles.small || riverFiles) : loadPicture;
    const queue = [...names];
    // 배경도 한 장으로 세고, 나머지 그림과 동시에 받는다.
    const total = queue.length + 1;
    let completed = 0;
    onProgress(0, total);
    const background = loadSceneBackdrop(id, base).then(image => {
      if (image.width) onProgress(++completed, total);
      return image;
    });
    async function worker() {
      while (queue.length) {
        const name = queue.shift();
        const url = base + sceneArtUrl(id, name);
        let image = await cachedPicture(url, loader);
        // 요청이 몰려 한 장이 끊기는 경우가 있어 한 번 더 받아 본다.
        if (!image.ok && id !== draftStageId) image = await new Promise(r => setTimeout(r, 400)).then(() => cachedPicture(url));
        if (image.ok) layerImages[id + '/' + name] = image;
        else if (id === draftStageId) layerImages[id + '/' + name] = draftSprite(name);
        if (image.ok || id === draftStageId) onProgress(++completed, total);
      }
    }
    await Promise.all(Array.from({ length: packed ? queue.length : Math.min(8, queue.length) }, worker));
    const backdrop = await background;
    if (completed !== total) {
      delete stageLoads[id];
      return false;
    }
    sceneImages[id] = backdrop;
    return true;
  })();
}
function personKey(themeId, p) {
  if (p.tid) return 'targets/' + p.tid;
  const base = p.decoy ? 'decoy-' + p.decoy : (p.pose || 'stand') + (p.item ? '-' + p.item : '');
  return 'people/' + themeId + '/' + base + (p.lift ? '_up' : '');
}
function propKey(e) {
  if (e.tid) return 'targets/' + e.tid;
  let k = e.type; if (e.snow) k += '-snow'; if (e.type === 'pile' && e.c1) k += '-sand'; if (e.type === 'rope') k += '-' + e.len;
  return 'props/' + k;
}
/* 사람의 경계 상자 [x0,y0,x1,y1] — 뒤집기·크기 적용 전 */
function personBox(p) {
  let x0 = -14, x1 = 14, y0 = -50, y1 = 4;
  if (p.kind === 'cat') return [-16, -23, 14, 3];
  if (p.kind === 'robot') return [-15, -55, 17, 4];
  const ht = p.hat && p.hat.type;
  if (ht === 'tophat' || ht === 'party' || ht === 'propeller') y0 = -61; else if (ht) y0 = -55;
  if (p.pose === 'wave' || p.pose === 'cheer') { x1 = 18; if (p.pose === 'cheer') x0 = -18; }
  if (p.item === 'balloon') { y0 = p.pose === 'wave' ? -90 : -76; x1 = 27; }
  else if (p.item === 'flag' || p.item === 'net') { y0 = Math.min(y0, -66); x1 = 30; }
  else if (p.item === 'umbrella') { y0 = -76; x1 = 35; }
  else if (p.item === 'rod') { x1 = 42; y0 = Math.min(y0, -54); y1 = 8; }
  else if (p.item) x1 = Math.max(x1, 30);
  if (p.acc && p.acc.includes('board')) { x0 = -20; y0 = Math.min(y0, -56); }
  if (p.pose === 'lie') { x0 = -22; x1 = 44; y0 = -18; y1 = 3; }
  else if (p.pose === 'swim') { x0 = -19; x1 = 19; y0 = ht ? -42 : -34; y1 = 7; }
  else if (p.pose === 'sit') { y0 += 9; x1 = Math.max(x1, 19); }
  return [x0, y0, x1, y1];
}
/* e에 쓸 그림을 고르고 그 그림의 경계 상자를 돌려준다(없으면 null) */
Scene.prototype.sprite = function (e, key) {
  return (key.indexOf('targets/') === 0 && TARGET_BOX[key.slice(8)]) || null;
};
Scene.prototype.addProp = function (type, x, y, o) {
  const def = PROPS[type], e = Object.assign({ k: 'prop', type, x, y, s: 1 }, o);
  const s = e.s, l = e.lift || 0;
  let b = this.sprite(e, propKey(e)) || def.box;
  if (e.flip) b = [-b[2], b[1], -b[0], b[3]];
  e.bx0 = x + b[0] * s; e.bx1 = x + b[2] * s; e.by0 = y + b[1] * s - l; e.by1 = y + b[3] * s - l;
  if (!e.force && this.occludes(e)) return null;
  this.ents.push(e); this.mark(x, y);
  const f = def.foot;
  if (f && !e.nofoot) this.blocks.push({ x, y: y + (f[2] != null ? f[2] : -f[1] * 0.5) * s, rx: f[0] * s, ry: f[1] * s });
  if (def.hide) this.hideSpots.push({ x, y });
  return e;
};
Scene.prototype.addPerson = function (p) {
  p.k = 'person';
  const s = p.s || 1, b = this.sprite(p, personKey(this.theme.id, p)) || personBox(p);
  let x0 = b[0], y0 = b[1], x1 = b[2], y1 = b[3];
  if (p.flip) { const t = x0; x0 = -x1; x1 = -t; }
  const l = p.lift || 0;
  p.bx0 = p.x + x0 * s; p.bx1 = p.x + x1 * s; p.by0 = p.y + y0 * s - l; p.by1 = p.y + y1 * s - l;
  if (!p.force && this.occludes(p)) return null;
  this.ents.push(p); this.mark(p.x, p.y);
  return p;
};
/* 조건에 맞는 빈 자리를 n군데 찾아 fn(x, y) 실행 */
Scene.prototype.scatter = function (n, r, fn, o) {
  o = o || {}; const rng = this.rng, th = this.theme; let ok = 0;
  const y0 = o.y0 != null ? o.y0 : th.minY, y1 = o.y1 != null ? o.y1 : this.H - 14;
  const x0 = o.x0 != null ? o.x0 : 30, x1 = o.x1 != null ? o.x1 : this.W - 30;
  const zone = o.zone || 'land';
  for (let t = 0; ok < n && t < n * 30 + 60; t++) {
    const x = rng.range(x0, x1), y = rng.range(y0, y1);
    if (th.zone(this, x, y) !== zone) continue;
    if (this.blocked(x, y) || this.near(x, y, r)) continue;
    if (fn(x, y) !== false) ok++;
  }
  return ok;
};

/* ---------- 작은 이야기(미니 장면) ---------- */
Scene.prototype.queue = function (x, y, n, dx, mode) {
  const rng = this.rng;
  for (let i = 0; i < n; i++) {
    const px = x + i * dx + rng.range(-2, 2), py = y + rng.range(-3, 3) + Math.sin(i * 0.8) * 4;
    if (px < 20 || px > this.W - 20) break;
    this.addPerson(randPerson(rng, mode, { x: px, y: py, pose: rng.pick(['stand', 'stand', 'stand', 'hold', 'wave']), flip: dx > 0 }));
  }
};
Scene.prototype.ring = function (cx, cy, rx, ry, n, mode, o) {
  const rng = this.rng;
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU + 0.2;
    this.addPerson(randPerson(rng, mode, Object.assign({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry, pose: 'cheer', flip: Math.cos(a) > 0 }, o)));
  }
};
Scene.prototype.audience = function (x0, y0, cols, rows, dx, dy, mode) {
  const rng = this.rng;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (rng.chance(0.12)) continue;
    const x = x0 + c * dx + (r % 2) * dx / 2 + rng.range(-3, 3), y = y0 + r * dy + rng.range(-3, 3);
    if (x < 16 || x > this.W - 16 || y > this.H - 6) continue;
    this.addPerson(randPerson(rng, mode, { x, y, pose: rng.pick(['cheer', 'cheer', 'wave', 'stand', 'hold']) }));
  }
};
Scene.prototype.tug = function (x, y, n, mode) {
  const rng = this.rng;
  this.addProp('rope', x, y + 0.5, { len: 26 + n * 19 });
  for (const sx of [-1, 1]) for (let i = 0; i < n; i++) {
    this.addPerson(randPerson(rng, mode, { x: x + sx * (28 + i * 19), y: y + rng.range(-1.5, 1.5) - 1, pose: 'hold', item: null, flip: sx > 0, s: 1, face: rng.pick(['open', 'grin', 'o']) }));
  }
};
Scene.prototype.picnic = function (x, y, mode) {
  const rng = this.rng;
  this.addFlat('rug', x, y, { c1: rng.pick(PAL.bright), c2: '#ffffff', rot: rng.range(-0.1, 0.1), r: 50 });
  const spots = [[-26, 4, false], [26, 6, true], [-6, -14, false], [10, 18, true]], n = rng.int(2, 4);
  for (let i = 0; i < n; i++) this.addPerson(randPerson(rng, mode, { x: x + spots[i][0], y: y + spots[i][1], pose: 'sit', flip: spots[i][2] }));
  this.addProp('basket', x + rng.range(-5, 5), y + 3, {});
};
Scene.prototype.sunbather = function (x, y, mode) {
  const rng = this.rng, fl = rng.chance(0.5);
  this.addFlat('towel', x, y - 7, { c1: rng.pick(PAL.bright), c2: rng.pick(['#ffffff', '#ffd23f', '#f4efe2']), rot: rng.range(-0.06, 0.06) });
  this.addPerson(randPerson(rng, mode, { x: x + (fl ? 11 : -11), y: y + 1, pose: 'lie', flip: fl, face: rng.pick(['sleep', 'smile', 'sleep']), acc: rng.chance(0.5) ? ['sunglasses'] : [] }));
};
Scene.prototype.parasolSet = function (x, y, mode) {
  const rng = this.rng, side = rng.chance(0.5) ? 1 : -1;
  this.addProp('parasol', x, y, { c1: rng.pick(PAL.bright), c2: rng.pick(['#ffffff', '#ffffff', '#ffd23f', '#f4efe2']), s: rng.range(0.95, 1.15) });
  const tx = x + side * 28;
  this.addFlat('towel', tx, y + 9, { c1: rng.pick(PAL.bright), c2: '#ffffff', rot: rng.range(-0.08, 0.08) });
  if (rng.chance(0.5)) {
    const fl = rng.chance(0.5);
    this.addPerson(randPerson(rng, mode, { x: tx + (fl ? 11 : -11), y: y + 17, pose: 'lie', flip: fl, acc: rng.chance(0.6) ? ['sunglasses'] : [], face: rng.chance(0.4) ? 'sleep' : 'smile' }));
  } else this.addPerson(randPerson(rng, mode, { x: tx, y: y + 15, pose: 'sit', flip: side > 0 }));
  if (rng.chance(0.55)) this.addPerson(randPerson(rng, mode, { x: x - side * 22, y: y + rng.range(6, 16), pose: rng.pick(['sit', 'stand', 'wave']) }));
  if (rng.chance(0.3)) this.addProp('pail', x - side * rng.range(32, 42), y + rng.range(14, 22), { c1: rng.pick(PAL.bright) });
};
Scene.prototype.stallSet = function (x, y, mode) {
  const rng = this.rng;
  if (this.blocked(x, y) || this.near(x, y, 70)) return false;
  this.addProp('stall', x, y, { c1: rng.pick(PAL.bright), goods: rng.pick(GOODS) });
  this.addPerson(randPerson(rng, mode, { x: x + rng.range(-14, 14), y: y - 10, pose: rng.pick(['wave', 'stand', 'stand']), s: 1 }));
  const n = rng.int(1, 4);
  for (let i = 0; i < n; i++) this.addPerson(randPerson(rng, mode, { x: x - 30 + i * 20 + rng.range(-3, 3), y: y + rng.range(12, 26), pose: rng.pick(['stand', 'hold', 'wave']) }));
  if (rng.chance(0.6)) this.addProp('crate', x + rng.pick([-56, 56]), y + rng.range(2, 8), { fruit: rng.pick(['#e8453c', '#f08a24', '#35b56a']) });
  return true;
};
Scene.prototype.forestBand = function (snow) {
  const rng = this.rng, W = this.W;
  for (const row of [[62, 94, 36, 58], [106, 132, 42, 72]]) {
    for (let x = rng.range(0, 30); x < W; x += rng.range(row[2], row[3])) {
      const o = { s: rng.range(0.9, 1.25), force: true, nofoot: true };
      if (snow || rng.chance(0.45)) this.addProp('pine', x, rng.range(row[0], row[1]), Object.assign(o, { snow, c1: rng.pick(['#2f8f5b', '#2a7f52', '#3a9a62']) }));
      else this.addProp('tree', x, rng.range(row[0], row[1]), Object.assign(o, { c1: rng.pick(['#4fae4a', '#3f9d58', '#6bbf4a']) }));
    }
  }
};

/* ---------- 그리기 ---------- */
const bandPoses = new WeakMap();
const accordionReach = 55;
function makeBandPose(art, instrument, phase) {
  const c = document.createElement('canvas');
  c.width = art.naturalWidth + (instrument === 'animals/accordion-frog' ? accordionReach : 0);
  c.height = art.naturalHeight;
  const g = c.getContext('2d'), w = art.naturalWidth, h = art.naturalHeight;
  const beat = Math.cos(phase);
  if (instrument === 'animals/accordion-frog') {
    // 왼손과 발은 제자리에 두고 오른손과 주름통이 원화 바깥까지 펼쳐지게 한다.
    const extension = (accordionReach + 49) * (1 + beat) * .5 - 49;
    for (let y = 0; y < h; y += 2) {
      const rows = Math.min(2, h - y);
      // 얼굴의 오른쪽 윤곽과 아래쪽 조끼를 지나서만 주름통을 변형한다.
      if (y < 68 || y >= 166) {
        g.drawImage(art, 0, y, w, rows, 0, y, w, rows);
        continue;
      }
      const cheekEdge = Math.max(106, 157 - Math.max(0, y - 80) * 1.6);
      const left = Math.ceil(Math.max(cheekEdge, 106 + Math.max(0, y - 149) * 3));
      const right = 187;
      const weight = Math.min(1, (166 - y) / 10);
      const end = right + Math.max(extension, left + 6 - right) * weight;
      g.drawImage(art, 0, y, left, rows, 0, y, left, rows);
      g.drawImage(art, left, y, right-left, rows, left, y, end-left, rows);
      g.drawImage(art, right, y, w-right, rows, end, y, w-right, rows);
    }
  } else if (instrument === 'animals/walnut-drummer') {
    g.drawImage(art, 0, 0);
    // 원화의 두 북채를 걷어내고 가슴 털과 빈 배경을 복원한다.
    g.save(); g.beginPath(); g.moveTo(109,141); g.lineTo(130,117);
    g.bezierCurveTo(128,100,154,105,149,122); g.lineTo(143,129); g.lineTo(115,149);
    g.closePath(); g.clip(); g.drawImage(art, -22, 1); g.restore();
    g.save(); g.beginPath(); g.moveTo(190,118); g.lineTo(201,93);
    g.bezierCurveTo(193,70,225,69,226,87); g.quadraticCurveTo(225,97,216,100);
    g.lineTo(204,125); g.closePath(); g.clip(); g.clearRect(187,67,45,61); g.restore();
    for (const [x,y,endX,raised,down,stroke] of [[112,144,133,79,167,(1+beat)/2],[196,126,212,51,160,(1-beat)/2]]) {
      const hit = stroke ** 3;
      const tipX = endX + ((x === 112 ? 153 : 192) - endX) * hit, tipY = raised + (down-raised)*hit;
      g.lineCap = 'round';
      for (const [color,width] of [['#83532e',8.5],['#d0a158',5]]) {
        g.strokeStyle=color; g.lineWidth=width; g.beginPath(); g.moveTo(x,y); g.lineTo(tipX,tipY); g.stroke();
      }
      const shine=g.createRadialGradient(tipX-2,tipY-3,1,tipX,tipY,8);
      shine.addColorStop(0,'#ffe2a0'); shine.addColorStop(.48,'#d7a450'); shine.addColorStop(1,'#96602e');
      g.fillStyle=shine; g.beginPath(); g.ellipse(tipX,tipY,9,9.6,-.2,0,Math.PI*2); g.fill();
      if (hit > .88) {
        g.strokeStyle='#fff0bb'; g.lineWidth=2.4; g.beginPath(); g.ellipse(tipX,tipY+3,13,3,0,0,Math.PI*2); g.stroke();
      }
    }
  } else {
    // 입과 발은 고정하고 나팔 끝으로 갈수록 크게 내려와 숨을 고르는 자세를 만든다.
    const mouthX = w * .49, gripY = Math.round(h * .51), hipY = Math.round(h * .82);
    const downbeat = (1 - beat) * .5;
    for (let x = 0; x < w; x += 2) {
      const strip = Math.min(2, w - x);
      const lever = Math.max(0, (x - mouthX) / (w - mouthX));
      const drop = Math.round(h * .18 * downbeat * lever);
      g.drawImage(art, x, 0, strip, gripY, x, drop, strip, gripY);
      g.drawImage(art, x, gripY, strip, hipY - gripY, x, gripY + drop, strip, hipY - gripY - drop);
    }
    g.drawImage(art, 0, hipY, w, h - hipY, 0, hipY, w, h - hipY);
  }
  return c;
}

function bandPose(e, frame) {
  if (!e.instrument || frame < 0 || leafMotion.matches) return e.art;
  let poses = bandPoses.get(e.art);
  if (!poses) { poses = []; bandPoses.set(e.art, poses); }
  const count = 24, step = frame % count;
  return poses[step] ??= makeBandPose(e.art, e.instrument, step * Math.PI * 2 / count);
}

/* 레몬을 누른 뒤 두 방울이 차례로 떨어지고 다음 박자까지 잠깐 쉰다. */
function lemonPressure(frame) {
  if (frame < 0 || leafMotion.matches) return 0;
  const tick = frame % 65;
  return Math.max(0, Math.min(1, (tick - 6) / 7, (38 - tick) / 10));
}

const lemonPoses = new WeakMap();
function lemonPose(art, frame) {
  let poses = lemonPoses.get(art);
  if (!poses) { poses = []; lemonPoses.set(art, poses); }
  const step = Math.round(lemonPressure(frame) * 8);
  if (poses[step]) return poses[step];
  const c = document.createElement('canvas');
  c.width = art.naturalWidth; c.height = art.naturalHeight;
  const g = c.getContext('2d');
  // 원화 속 받침 그릇과 고정된 방울은 실제 주전자로 대체한다.
  const outline = new Path2D('M0 0 H226 V197 H184 L182 191 L173 192 L172 197 Q149 196 130 204 Q127 218 145 235 L149 252 H0 Z');
  g.scale(c.width / 226, c.height / 252); g.clip(outline);
  for (let y = 0; y < 252; y += 2) {
    const weight = Math.max(0, Math.min(1, (y - 134) / 14, (198 - y) / 8));
    const shift = step * 1.9 * weight;
    // 등과 얼굴은 고정하고 양 앞발이 레몬 쪽으로 모이게 한다.
    g.drawImage(art, 0, y, 110, 2, 0, y, 110, 2);
    g.drawImage(art, 110, y, 48, 2, 110, y, 48 + shift * .4, 2);
    g.drawImage(art, 158, y, 68, 2, 158 + shift * .4, y, 68 - shift, 2);
  }
  poses[step] = c;
  return c;
}

function drawLemonDrops(ctx, stand, frame) {
  if (frame < 0 || leafMotion.matches) return;
  const { seller, jug } = stand;
  const fromX = seller.bx0 + (seller.bx1 - seller.bx0) * .78;
  const fromY = seller.by0 + (seller.by1 - seller.by0) * .76;
  const toX = jug.bx0 + (jug.bx1 - jug.bx0) * .61;
  const toY = jug.by0 + (jug.by1 - jug.by0) * .065;
  const h = seller.by1 - seller.by0;
  if (toY <= fromY || Math.hypot(toX-fromX, toY-fromY) > h * 1.65) return;
  for (const release of [14, 31]) {
    const age = frame % 65 - release;
    if (age < 0 || age >= 25) continue;
    const r = h * .103;
    ctx.save();
    if (age >= 17) {
      // 주전자 입구에서 작은 즙방울 둘이 짧은 포물선을 그린다.
      const p = (age - 17) / 8;
      const spread = Math.min(r * 1.75, (jug.bx1 - jug.bx0) * .29);
      ctx.translate(toX, toY);
      ctx.globalAlpha *= 1 - p * p;
      ctx.fillStyle = '#ffe57a'; ctx.strokeStyle = '#98672d'; ctx.lineWidth = r * .22;
      for (const side of [-1, 1]) {
        const x = side * spread * (.22 + .78 * p);
        const y = -r * (.24 + (side < 0 ? 1.3 : 1.7) * 4 * p * (1 - p));
        ctx.beginPath(); ctx.ellipse(x, y, r * .38, r * .55, side * .45, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      }
      ctx.restore(); continue;
    }
    const t = age / 17;
    ctx.translate(fromX + (toX-fromX)*t, fromY + (toY-fromY)*t*t);
    ctx.scale(r,r); ctx.beginPath(); ctx.moveTo(0,-1.55);
    ctx.bezierCurveTo(.36,-.7,1,.02,.84,.59);
    ctx.bezierCurveTo(.61,1.52,-.77,1.38,-.87,.52);
    ctx.quadraticCurveTo(-.95,-.05,0,-1.55);
    ctx.fillStyle='#ffdc4e'; ctx.strokeStyle='#915a20'; ctx.lineWidth=.28;
    ctx.fill(); ctx.stroke();
    ctx.fillStyle='#fff9d6'; ctx.beginPath(); ctx.arc(-.25,.24,.26,0,Math.PI*2); ctx.fill(); ctx.restore();
  }
}

/* 살아 있는 느낌: 동물은 숨 쉬듯 아주 조금 움직이고, 눌리면(game.js 가 e.pokeAt 을 적는다) 폴짝 뛴다.
   발 위치를 기준으로 움직여서 그림자와 자리는 그대로다. */
const POKE_MS = 620;
function entAlive(e) {
  return e.alive ??= !!e.art && !e.instrument && !e.squeezesLemon && !e.isShadowProp &&
    (!!e.isStory || !!e.editObject?.art?.startsWith('animals/') || CAST_LIST.some(d => d.id === e.tid && d.kind === 'char'));
}
/* 대사 속 개그를 몸짓으로도 보여 준다. 머리에 인 친구는 가끔 크게 휘청, 꽃 냄새 맡는 비버는 숨을 들이켰다 에취,
   트라이앵글 고슴도치는 한참 가만히 있다가 딱 한 번 땡 하고 폴짝, 박수 치는 비버는 박자에 맞춰 통통 튄다. */
const GAG_OF = { 'tray-balance': 'wobble', 'pear-wobble': 'wobble', 'apple-dance': 'wobble',
  'daisy-sniff': 'sneeze', 'triangle-player': 'ding', 'applauding-beaver': 'clap' };
function gagMotion(e, t) {
  const kind = e.gag ??= GAG_OF[(e.editObject?.art || '').replace('animals/', '')] || '';
  if (!kind) return null;
  const seed = (e.bx0 * 7 % 10) / 10, h = e.by1 - e.by0, dir = e.flip ? -1 : 1;
  if (kind === 'wobble') {
    const c = (t / 6.5 + seed) % 1, burst = c < .2 ? Math.sin(c / .2 * Math.PI) : 0;
    return { tilt: .018 * Math.sin(t * 1.9 + seed * 6) + .1 * burst * Math.sin(c * 55), hop: 0, s: 0 };
  }
  if (kind === 'sneeze') {
    const T = ((t / 7 + seed) % 1) * 7;
    if (T < 1.1) { const k = Math.sin(T / 1.1 * Math.PI / 2); return { tilt: -.07 * k * dir, hop: 0, s: .035 * k }; }
    if (T < 1.6) { const k = 1 - (T - 1.1) / .5; return { tilt: .12 * k * dir, hop: h * .03 * k, s: -.06 * k }; }
    return null;
  }
  if (kind === 'ding') {
    const T = ((t / 9 + seed) % 1) * 9;
    if (T >= .55) return null;
    const k = Math.sin(T / .55 * Math.PI);
    return { tilt: .05 * k * Math.sin(T * 25), hop: h * .08 * k, s: .03 * k };
  }
  return { tilt: 0, hop: h * .025 * Math.abs(Math.sin(t * 5.5 + seed * 6)), s: 0 };
}
function entMotion(e, frame) {
  if (leafMotion.matches || !entAlive(e)) return null;
  const age = e.pokeAt ? (performance.now() - e.pokeAt) / POKE_MS : 1;
  if (frame < 0 && age >= 1) return null;
  let sx = 1, sy = 1, hop = 0, tilt = 0;
  if (frame >= 0) {
    // 친구마다 박자와 빠르기가 조금씩 다르다
    const breath = Math.sin(frame * .04 * (1.5 + (e.bx0 * 7 % 10) / 14) + e.by0);
    sy += .013 * breath; sx -= .007 * breath;
    const gag = gagMotion(e, frame * .04);
    if (gag) { tilt += gag.tilt; hop += gag.hop; sy += gag.s; sx -= gag.s * .6; }
  }
  if (age < 1) {
    const power = e.pokePower || 1;
    // 움츠렸다가 뛰어오르고, 내려앉으며 한 번 더 작게 튄다
    const up = age < .62 ? Math.sin(Math.PI * age / .62) : .28 * Math.sin(Math.PI * (age - .62) / .38);
    hop = (e.by1 - e.by0) * .14 * power * up;
    const stretch = age < .1 ? -.08 * Math.sin(Math.PI * age / .1) : .07 * up;
    sy += stretch; sx -= stretch * .6;
    tilt = .09 * power * Math.sin(age * Math.PI * 3) * (1 - age);
  }
  return { sx, sy, hop, tilt };
}
// 양 끝 매듭을 고정하고 가운데 천과 그 위의 토끼에 같은 수평 변위를 적용한다.
function hammockShift(bed, frame) {
  if (!bed || frame < 0 || leafMotion.matches) return 0;
  return (bed.bx1 - bed.bx0) * .056 * Math.sin(frame * .04 * 2 * Math.PI / 3.8);
}
const hammockLayers = new WeakMap();
function drawHammock(ctx, bed, shift) {
  const art = bed.art, w = art.naturalWidth, h = art.naturalHeight;
  let layers = hammockLayers.get(art);
  if (!layers) {
    const cloth = document.createElement('canvas'), posts = document.createElement('canvas');
    cloth.width = posts.width = w; cloth.height = posts.height = h;
    const c = cloth.getContext('2d'), p = posts.getContext('2d');
    // 매듭 바로 아래에서 천을 분리하고 기둥과 뿌리 앞의 꽃은 고정한다.
    c.save(); c.scale(w / 470, h / 390); c.beginPath();
    const edge = [[65,130],[78,130],[147,164],[236,198],[339,143],[404,100],[416,99],
      [400,171],[398,209],[371,262],[329,309],[277,328],[213,332],[164,313],
      [124,281],[95,244],[75,219],[74,197]];
    edge.forEach(([x,y], i) => i ? c.lineTo(x,y) : c.moveTo(x,y));
    c.closePath(); c.clip(); c.drawImage(art,0,0,470,390); c.restore();
    p.drawImage(art,0,0); p.globalCompositeOperation = 'destination-out'; p.drawImage(cloth,0,0);
    layers = { posts, cloth }; hammockLayers.set(art, layers);
  }
  const width = bed.bx1 - bed.bx0, height = bed.by1 - bed.by0;
  ctx.drawImage(layers.posts, bed.bx0, bed.by0, width, height);
  const cuts = [0, .15, .33, .68, .88, 1];
  for (let i = 0; i < cuts.length - 1; i++) {
    const left = cuts[i], right = cuts[i + 1];
    const x0 = left * width + (i === 2 || i === 3 ? shift : 0);
    const x1 = right * width + (i === 1 || i === 2 ? shift : 0);
    ctx.drawImage(layers.cloth, left*w, 0, (right-left)*w, h, bed.bx0+x0, bed.by0, x1-x0, height);
  }
}
/* 색이 물 빠지고 외곽선이 옅게 그려진 그림을 기존 그림 톤(밝기 0.5~0.65, 채도 0.45~0.6)에 가깝게 당긴다.
   GPT가 스타일 가이드대로 다시 그려 오면 여기서 이름을 빼면 된다. 한 번만 계산해 캔버스로 보관한다. */
// 2026-12-01 요청함 R1로 옅던 7장이 다시 그려져 지금은 비어 있다.
const TONE_FIX = new Set();
const toneCache = new WeakMap();
function toneFixed(img, e) {
  const name = (e.editObject?.art || '').replace('animals/', '');
  if (!TONE_FIX.has(name) || !img) return img;
  let out = toneCache.get(img);
  if (out) return out;
  const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
  out = document.createElement('canvas'); out.width = w; out.height = h;
  const g = out.getContext('2d'); g.drawImage(img, 0, 0);
  const data = g.getImageData(0, 0, w, h), d = data.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    let r = d[i] / 255, gr = d[i + 1] / 255, b = d[i + 2] / 255;
    const luma = .3 * r + .59 * gr + .11 * b;
    r = luma + (r - luma) * 1.4; gr = luma + (gr - luma) * 1.4; b = luma + (b - luma) * 1.4;      // 채도
    const k = luma < .62 ? .72 + .28 * luma / .62 : 1;                                            // 옅은 선과 그늘을 진하게
    r = ((r - .5) * 1.12 + .5) * .9 * k; gr = ((gr - .5) * 1.12 + .5) * .9 * k; b = ((b - .5) * 1.12 + .5) * .9 * k;
    d[i] = Math.max(0, Math.min(255, r * 255)); d[i + 1] = Math.max(0, Math.min(255, gr * 255)); d[i + 2] = Math.max(0, Math.min(255, b * 255));
  }
  g.putImageData(data, 0, 0);
  toneCache.set(img, out);
  return out;
}
/* 최종 원화에서 집게 끝·거북 발·바구니 밑면을 읽어 천의 세 접점을 정한다. */
function fitWindNapkin(sc) {
  const cloth = sc.windNapkin;
  if (!cloth) return;
  const at = id => sc.ents.find(e => e.editObject?.art === 'animals/' + id);
  const duck = at('clip-duck'), turtle = at('cloth-turtle'), rabbit = at('basket-rabbit');
  if (!duck || !turtle || !rabbit) return;
  const part = (low, high, ratio) => low + (high - low) * ratio;
  const leftY = part(duck.by0, duck.by1, .31), rightY = part(rabbit.by0, rabbit.by1, .94);
  const bottomY = turtle.by1 + .35 * sc.H / 400;
  const height = (bottomY - Math.min(leftY, rightY)) * .93;
  cloth.bx0 = part(duck.bx0, duck.bx1, .97);
  cloth.bx1 = part(rabbit.bx0, rabbit.bx1, .30);
  cloth.by0 = Math.min(leftY, rightY, bottomY - height) - sc.H / 400;
  cloth.by1 = bottomY + sc.H / 400;
  const footX = part(turtle.bx0, turtle.bx1, .60), width = cloth.bx1 - cloth.bx0;
  const footFraction = Math.max(.1, Math.min(.9, (footX - cloth.bx0) / width));
  cloth.windShape = { leftY, rightY, height, footFraction, poses: [], sag: bottomY - height * .51 - (leftY + rightY) * .5 };
  cloth.windBounds = { bx0: cloth.bx0, bx1: cloth.bx1, by0: cloth.by0 - height * .16, by1: cloth.by1 };
}

/* 천 가운데의 주름만 바람에 솟고 부리 양옆과 아래쪽 밑단은 그대로 붙어 있다. */
function drawWindNapkin(ctx, e, frame) {
  const art = e.art, shape = e.windShape, width = e.bx1 - e.bx0;
  const gust = frame < 0 || leafMotion.matches ? 0 : Math.max(0, Math.sin(frame * .04 * Math.PI * 2 / 3.6));
  const pose = Math.round(gust * 16), scale = art.naturalWidth / width;
  const top = e.windBounds.by0;
  let sheet = shape.poses[pose];
  if (!sheet) {
    sheet = document.createElement('canvas');
    sheet.width = art.naturalWidth;
    sheet.height = Math.ceil((e.windBounds.by1 - top) * scale);
    const g = sheet.getContext('2d');
    // 완성 프레임은 원화 해상도에서 한 번만 만든다. 확대해도 경사진 테두리가 계단지지 않는다.
    for (let x = 0; x < sheet.width; x++) {
      const v = (x + .5) / sheet.width;
      // 원화 아랫꼭짓점(폭의 47%)이 거북의 디딘 발 아래에 온다.
      const u = v < shape.footFraction ? .47 * v / shape.footFraction
        : .47 + .53 * (v - shape.footFraction) / (1 - shape.footFraction);
      const curve = Math.sin(Math.PI * u);
      const lift = shape.height * .16 * (pose / 16) * curve * curve;
      const middle = shape.leftY + (shape.rightY - shape.leftY) * u + shape.sag * curve;
      const sourceX = Math.max(0, Math.min(art.naturalWidth - 1, u * art.naturalWidth - .5));
      g.drawImage(art, sourceX, 0, 1, art.naturalHeight,
        x, (middle - shape.height * .49 - lift - top) * scale, 1, (shape.height + lift) * scale);
    }
    shape.poses[pose] = sheet;
  }
  ctx.drawImage(sheet, e.bx0, top, width, sheet.height / scale);
}
function drawEnt(ctx, e, frame = -1) {
  if (e.art) {
    if (e.windShape) { drawWindNapkin(ctx, e, frame); return; }
    if (e.isHammock && frame >= 0 && !leafMotion.matches) {
      drawHammock(ctx, e, hammockShift(e, frame)); return;
    }
    const shift = hammockShift(e.restingOn, frame);
    if (shift) { ctx.save(); ctx.translate(shift, 0); }
    const motion = entMotion(e, frame);
    if (motion) {
      const cx = (e.bx0 + e.bx1) / 2;
      ctx.save(); ctx.translate(cx, e.by1 - motion.hop); ctx.rotate(motion.tilt);
      ctx.scale(motion.sx, motion.sy); ctx.translate(-cx, -e.by1);
    }
    const art = toneFixed(e.squeezesLemon ? lemonPose(e.art, frame) : bandPose(e, frame), e);
    const width = (e.bx1 - e.bx0) * art.width / e.art.naturalWidth;
    /* 참나무 그늘 안에서는 어두워질 뿐 아니라 채도가 빠지고 잎빛이 살짝 돈다. 그래야 짙은 녹색 바닥에서 떠 보이지 않는다 */
    const dim = 1 - (e.oakBrightness || 1);
    const shade = dim ? ' saturate(' + (1 - .9 * dim).toFixed(2) + ') hue-rotate(' + Math.round(40 * dim) + 'deg)' : '';
    if (e.oakBrightness) { ctx.save(); ctx.filter = 'brightness(' + e.oakBrightness + ')' + shade; }
    if (e.bandLean) {
      const h = e.by1 - e.by0;
      ctx.save(); ctx.translate(e.x, e.by1); ctx.scale(e.flip ? -1 : 1, 1);
      ctx.rotate(e.bandLean); ctx.drawImage(art, -(e.bx1 - e.bx0) / 2, -h, width, h); ctx.restore();
    } else if (e.flip) {
      ctx.save();
      ctx.translate(e.bx1, e.by0);
      ctx.scale(-1, 1);
      ctx.drawImage(art, 0, 0, width, e.by1 - e.by0);
      ctx.restore();
    } else ctx.drawImage(art, e.bx0, e.by0, width, e.by1 - e.by0);
    if (e.oakBrightness) ctx.restore();
    if (motion) ctx.restore();
    if (shift) ctx.restore();
    return;
  }
  if (e.k === 'person') { drawPerson(ctx, e); return; }
  ctx.save(); ctx.translate(e.x, e.y - (e.lift || 0));
  const s = e.s || 1; ctx.scale(e.flip ? -s : s, s);
  PROPS[e.type].draw(ctx, e);
  ctx.restore();
}
const picnicLookDefault = Object.freeze({ saturation: 100, brightness: 100, animalShadow: 100, propShadow: 100 });
let picnicShadow;
const picnicSilhouettes = new WeakMap();
function picnicSilhouette(art) {
  let stamp = picnicSilhouettes.get(art);
  if (stamp) return stamp;
  // 그림마다 흐릿한 저해상도 실루엣을 한 번만 만든다. 발에서 멀어질수록(위쪽) 옅어지게 해 둔다.
  stamp = document.createElement('canvas');
  const scale = 72 / Math.max(art.naturalWidth, art.naturalHeight);
  stamp.width = Math.ceil(art.naturalWidth * scale) + 8;
  stamp.height = Math.ceil(art.naturalHeight * scale) + 8;
  const g = stamp.getContext('2d');
  g.filter = 'blur(2px)';
  g.drawImage(art, 4, 4, stamp.width - 8, stamp.height - 8);
  g.filter = 'none';
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = '#56606c'; g.fillRect(0, 0, stamp.width, stamp.height);
  g.globalCompositeOperation = 'destination-in';
  const fade = g.createLinearGradient(0, 0, 0, stamp.height);
  fade.addColorStop(0, 'rgba(0,0,0,.18)'); fade.addColorStop(.55, 'rgba(0,0,0,.6)'); fade.addColorStop(1, 'rgba(0,0,0,1)');
  g.fillStyle = fade; g.fillRect(0, 0, stamp.width, stamp.height);
  picnicSilhouettes.set(art, stamp);
  return stamp;
}
// 소품의 두 받침이나 동물의 발 바로 아래에 짧은 그늘을 찍는다. 화면과 돋보기가 붓을 공유한다.
let contactBrush;
function paintContacts(ctx, e, contacts, alpha) {
  if (!contactBrush) {
    contactBrush = document.createElement('canvas');
    contactBrush.width = contactBrush.height = 96;
    const brush = contactBrush.getContext('2d');
    const fade = brush.createRadialGradient(48, 48, 0, 48, 48, 48);
    fade.addColorStop(0, 'rgba(70, 37, 17, .95)');
    fade.addColorStop(.5, 'rgba(91, 52, 24, .64)');
    fade.addColorStop(1, 'rgba(101, 64, 32, 0)');
    brush.fillStyle = fade;
    brush.fillRect(0, 0, 96, 96);
  }
  const width = e.bx1 - e.bx0, height = e.by1 - e.by0;
  for (const [u, v, span] of contacts) {
    const x = e.bx0 + (e.flip ? 1 - u : u) * width, y = e.by0 + v * height;
    const w = width * span, h = Math.min(height * .115, w * .28);
    ctx.globalAlpha = alpha * .33;
    ctx.drawImage(contactBrush, x - w * .6, y - h * .7, w * 1.36, h * 2);
    ctx.globalAlpha = alpha;
    ctx.drawImage(contactBrush, x - w * .5, y - h * .55, w, h);
  }
}
// 수면에 닿은 배는 선체 바로 아래만 어둡게 하고, 양옆에는 끊어진 물빛을 얹는다.
// 그림에 이미 포말이 있으면 겹쳐 그리지 않는다. 움직이는 물결과 분리해 화면 캐시에 저장한다.
function paintWaterline(ctx, e, [u, v, span, glints = true], alpha) {
  const height = e.by1 - e.by0, width = e.bx1 - e.bx0;
  const x = e.bx0 + (e.flip ? 1 - u : u) * width, y = e.by0 + v * height;
  const w = width * span, h = Math.min(w * .25, height * .29);
  ctx.globalAlpha = alpha * .52;
  ctx.drawImage(picnicShadow, x - .61 * w, y - h * .47, w * 1.22, h);
  if (!glints) return;
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = alpha * .51;
  ctx.strokeStyle = '#fff9dc';
  ctx.lineWidth = Math.min(w * .018, height * .017);
  ctx.lineCap = 'round';
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-w * .33, -h * .17);
  ctx.bezierCurveTo(-w * .56, h * .1, -w * .25, h * .12, -w * .16, h * .08);
  ctx.moveTo(w * .08, h * .12);
  ctx.bezierCurveTo(w * .25, h * .16, w * .47, h * .04, w * .36, -h * .14);
  ctx.stroke();
  ctx.restore();
}

const riverPaws = [[.5, .977, .78]], riverBase = [[.5, .959, 1.06]];
/* 그림자는 두 겹이다. 발밑에 딱 붙는 짙은 그늘과, 빛 반대쪽(오른쪽 아래)으로 눕는 옅은 몸 그림자.
   곱하기로 칠해서 잔디 위에서는 짙은 풀빛, 돌바닥 위에서는 푸른 회색으로 바닥 색을 따라간다. */
function paintGroundShadows(ctx, sc, v) {
  if (!picnicShadow) {
    picnicShadow = document.createElement('canvas');
    picnicShadow.width = 96; picnicShadow.height = 96;
    const brush = picnicShadow.getContext('2d');
    const fade = brush.createRadialGradient(48, 48, 0, 48, 48, 48);
    fade.addColorStop(0, 'rgba(58, 66, 74, .95)');
    fade.addColorStop(.45, 'rgba(70, 78, 86, .55)');
    fade.addColorStop(.8, 'rgba(80, 88, 96, .14)');
    fade.addColorStop(1, 'rgba(80, 88, 96, 0)');
    brush.fillStyle = fade; brush.fillRect(0, 0, 96, 96);
  }
  // 돋보기 안에서도 다른 그림보다 먼저 바닥에 그린다.
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  const alpha = ctx.globalAlpha;
  for (const e of sc.ents) {
    if (!e.art || e.paintedInBackdrop) continue;
    let strength = (sc.look ? (e.isShadowProp ? sc.look.propShadow : sc.look.animalShadow) : 68) / 100;
    if (!strength) continue;
    // 참나무 그늘 안은 이미 어두워서 그림자가 옅다
    if (e.oakBrightness) strength *= .25 + .75 * (e.oakBrightness - .71) / .29;
    const width = e.bx1 - e.bx0, height = e.by1 - e.by0;
    const w = width * .98, h = Math.min(w * .30, height * .26);
    if (e.bx1 + height * .78 < v.x0 || e.bx0 - w * .1 > v.x1 || e.by1 + height * .3 < v.y0 || e.by1 - h > v.y1) continue;
    // 같은 종이배도 돗자리에 받은 선물이라면 바닥에 놓인다.
    if (e.waterline && !e.isDecor) {
      paintWaterline(ctx, e, e.waterline, alpha);
      continue;
    }
    if (sc.river || sc.theme.id === 'berry-mill' || e.contacts) {
      const base = e.isStory || e.isShadowProp ? riverBase : riverPaws;
      paintContacts(ctx, e, e.contacts || base, alpha * strength);
      continue;
    }
    if (sc.look) {
      ctx.save();
      ctx.globalAlpha = alpha * Math.min(1, strength * .46);
      ctx.translate(e.x, e.by1);
      ctx.transform(e.flip ? -1 : 1, 0, -.78, -.27, 0, 0);
      ctx.drawImage(picnicSilhouette(e.art), -width / 2, -height, width, height);
      ctx.restore();
    }
    ctx.globalAlpha = alpha * Math.min(1, strength * .52);
    ctx.drawImage(picnicShadow, e.x - w * .46, e.by1 - h * .42, w, h);
  }
  // 여닫는 소품의 바닥은 손님이 나와도 움직이지 않는다.
  const pack = stagePacks[sc.theme.id];
  if (sc.river || sc.theme.id === 'berry-mill') for (const place of sc.touchables || []) {
    const key = 'touch/' + place.key;
    if (pack.waterlines?.[key]) paintWaterline(ctx, place, pack.waterlines[key], alpha);
    else paintContacts(ctx, place, pack.groundContacts[key] || riverBase, alpha * sc.look.propShadow / 100);
  }
  ctx.restore();
}
/* v = 보이는 월드 영역 {x0,y0,x1,y1} — 밖에 있는 것은 건너뛴다 */
/* 원화의 꽃 주변만 변형한다. 각 가로 띠의 양 끝과 줄기 밑동은 고정한다. */
const picnicFlowers = [
  // 늘어진 가지는 위쪽을 고정해 끝에 달린 잎 무리가 바람을 따라 움직이게 한다.
  { x: 78, y: 41, w: 62, h: 49, delay: .15, bend: 6.7, period: 4.8, hanging: true },
  { x: 150, y: 18, w: 47, h: 57, delay: .6, bend: 5.8, period: 4.8, hanging: true },
  { x: 204, y: 9, w: 44, h: 56, delay: .95, bend: 6.2, period: 4.8, hanging: true },
  // 왼쪽 숲의 종꽃은 아래쪽 풀에 발을 둔 채 천천히 서로 다른 박자로 흔들린다.
  { x: 55, y: 91, w: 37, h: 33, delay: .1, bend: 6.3, period: 5.4 },
  { x: 85, y: 202, w: 43, h: 31, delay: .65, bend: 6.9, period: 5.4 },
  { x: 69, y: 291, w: 30, h: 26, delay: 1.05, bend: 5.4, period: 5.4 },
  { x: 112, y: 425, w: 47, h: 36, delay: 1.45, bend: 7, period: 5.4 },
  { x: 748, y: 547, w: 39, h: 49, delay: 0, bend: 7.8 },
  { x: 729, y: 557, w: 19, h: 32, delay: .26, bend: 4.4 },
  { x: 843, y: 508, w: 33, h: 39, delay: .48, bend: 6.5 },
];
/* 원화의 해상도와 독립적인 게임 좌표로 배경 조각을 복사한다. */
function drawBackdropPart(ctx, sc, x, y, w, h, dx, dy, dw, dh) {
  const sx = sc.backdrop.width / sc.W, sy = sc.backdrop.height / sc.H;
  ctx.drawImage(sc.backdrop, x * sx, y * sy, w * sx, h * sy, dx, dy, dw, dh);
}
function drawFlowerWind(ctx, sc, v, frame) {
  if (frame < 0 || leafMotion.matches || sc.theme.id !== 'picnic') return;
  const sx = sc.W / 900, sy = sc.H / 600;
  for (const flower of picnicFlowers) {
    const left = Math.round(flower.x * sx), top = Math.round(flower.y * sy);
    const w = Math.round(flower.w * sx), h = Math.round(flower.h * sy);
    if (left + w < v.x0 || left > v.x1 || top + h < v.y0 || top > v.y1) continue;
    // 약한 산들바람 위에 느린 돌풍을 겹쳐 전체 보기에서도 왕복 움직임이 이어진다.
    const phase = (frame * .04 - flower.delay) * Math.PI * 2 / (flower.period || 3.8);
    const wind = Math.sin(phase) * (.78 + .22 * Math.cos(phase * .5));
    const center = Math.round(w * .5);
    // 원화 픽셀을 한 번씩 이어 붙여 꽃이 움직인 자리에 잔상이 생기지 않게 한다.
    const tiles = sc.flowerTiles ??= new Map();
    const bend = Math.round(wind * flower.bend * sx);
    if (!bend) continue;
    const key = left + '/' + bend;
    let tile = tiles.get(key);
    if (!tile) {
      tile = document.createElement('canvas'); tile.width = w; tile.height = h;
      const g = tile.getContext('2d');
      for (let row = 0; row < h; row += 2) {
        const p = (row + 1) / h, rows = Math.min(2, h - row);
        const distance = flower.hanging ? 1 - p : p;
        const base = Math.max(0, Math.min(1, (.94 - distance) / .55));
        const shift = Math.round(bend * Math.min(1, distance * 6) * base * base * (3 - 2 * base));
        // 가운데 꽃잎의 폭을 보존하고 양옆의 잎사귀만 늘이거나 줄인다.
        const edge = Math.round(center * .73), middle = w - 2 * edge;
        drawBackdropPart(g, sc, left, top + row, edge, rows, 0, row, edge + shift, rows);
        drawBackdropPart(g, sc, left + edge, top + row, middle, rows, edge + shift, row, middle, rows);
        drawBackdropPart(g, sc, left + edge + middle, top + row, edge, rows,
          edge + shift + middle, row, edge - shift, rows);
      }
      tiles.set(key, tile);
    }
    ctx.drawImage(tile, left, top);
  }
}
/* 장미문 뒤의 우편배달부가 나비를 따라 고개를 내밀고 다시 기둥 뒤로 숨는다. */
function drawGateVisitor(ctx, sc, frame) {
  const courier = layerImages['picnic/animals/rose-postmouse'];
  if (!courier) return;
  const t = Math.max(0, frame) * .04;
  const retreat = (1 - Math.cos(t * Math.PI / 4)) / 2;
  const peek = 1 - retreat ** 4;
  const x = 521 + 18.5 * peek;
  const y = 42 - 1.1 * peek * Math.abs(Math.sin(t * 2.4));
  ctx.save();
  ctx.scale(sc.W / 600, sc.H / 400);
  ctx.fillStyle = 'rgba(74,63,33,.23)';
  ctx.beginPath(); ctx.ellipse(x, 42, 7, 1.35, 0, 0, Math.PI * 2); ctx.fill();
  ctx.translate(x, y); ctx.rotate(.09 + .055 * peek);
  const height = 26;
  const width = height * courier.naturalWidth / courier.naturalHeight;
  sc.gateCourier = { x, y, width, height };
  ctx.drawImage(courier, -width / 2, -height, width, height);
  ctx.restore();

  ctx.save();
  ctx.scale(sc.W / 600, sc.H / 400);
  ctx.translate(553 + 2.1 * Math.sin(t * Math.PI / 4), 20.5 + 2.4 * Math.sin(t * Math.PI / 2));
  ctx.rotate(-.32 + .34 * Math.cos(t * Math.PI / 4));
  ctx.scale(1.28 + .32 * Math.cos(t * 9), 1.55);
  drawAmbientSprite(ctx, 'gold-wing', 7.4, .5);
  ctx.restore();
}

const forestVisitors = [
  { visitor: 'butterfly', x: 48, y: 87, radius: 28 },
  { visitor: 'ladybug', x: 33, y: 134, radius: 17 },
  { visitor: 'bird', x: 84, y: 30, radius: 36 },
];

function drawAmbientSprite(ctx, name, width, anchorY) {
  const art = layerImages['picnic/ambient/' + name];
  if (!art) return;
  const h = width * art.naturalHeight / art.naturalWidth;
  ctx.drawImage(art, -width / 2, -h * anchorY, width, h);
}

function paintForestVisitor(ctx, sc, entity, frame) {
  const t = frame < 0 || leafMotion.matches ? 0 : frame * .04;
  ctx.save(); ctx.scale(sc.W / 600, sc.H / 400);
  if (entity.visitor === 'butterfly') {
    ctx.translate(48 + 17 * Math.sin(t * .72), 87 + 7 * Math.sin(t * 1.44 + .3));
    ctx.rotate(-.32 + .34 * Math.cos(t * .72));
    ctx.scale(.77 + .23 * Math.cos(t * 7.4), 1);
    drawAmbientSprite(ctx, 'blue-wing', 15, .5);
  } else if (entity.visitor === 'bird') {
    const cycle = t % 16, returning = cycle >= 10;
    const p = Math.max(0, Math.min(1, (cycle - (returning ? 10 : 4)) / 1.6));
    const eased = p * p * (3 - 2 * p), travel = returning ? 1 - eased : eased;
    const lift = Math.sin(Math.PI * p), flap = Math.sin(p * Math.PI * 12);
    ctx.translate(103 - 38 * travel, 23 + 20 * travel - lift * (10 + .8 * flap));
    ctx.scale(cycle >= 3.5 && cycle < 9.5 ? -1 : 1, 1);
    ctx.rotate(.045 * Math.sin(t * 2));
    const flying = p > 0 && p < 1;
    drawAmbientSprite(ctx, flying ? (flap > 0 ? 'sparrow-rise' : 'sparrow-fall') : 'sparrow-perch', flying ? 18 : 14, 1);
  } else {
    ctx.translate(33 + 7.5 * Math.sin(t * .64), 134 - 2.7 * Math.sin(t * .64) + .45 * Math.sin(t * 4));
    ctx.rotate(-.4 + Math.PI / 2 * (1 - Math.tanh(4 * Math.cos(t * .64))));
    // 기어가는 동안 겉날개를 살짝 들썩인다(R10 프레임). 프레임이 없으면 예전 한 장을 쓴다.
    const wing = layerImages['picnic/ambient/ladybug-up'] && layerImages['picnic/ambient/ladybug-down'];
    drawAmbientSprite(ctx, wing ? (Math.sin(t * 9) > .2 ? 'ladybug-up' : 'ladybug-down') : 'ladybug', 11, .5);
  }
  ctx.restore();
}

const picnicGarlands = [[186, 16, 1.04, 1.04], [232, 17, .95, 1.03], [462, 17, 1.14, 1.06]];
const picnicPennants = [[3, 1.5, 14, '#ed7567'], [12, 4.8, 2, '#ffd066'],
  [22, 6, -13, '#57beb5'], [32, 5, -21, '#ed94ad']];

/* 윗단은 줄에 고정하고 바람이 왼쪽에서 오른쪽으로 전해지면서 천 끝만 휘게 한다. */
function drawFencePennants(ctx, sc, frame) {
  ctx.save();
  ctx.scale(sc.W / 600, sc.H / 400);
  for (const [x, y, sx, sy] of picnicGarlands) {
    ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy);
    for (const [dx, dy, tilt, color] of picnicPennants) {
      const phase = frame * .04 * 2.1 - (x + dx) * .057;
      const bend = frame < 0 || leafMotion.matches ? 0 : 4.1 * Math.sin(phase) + .9 * Math.sin(phase * 1.8);
      const tipX = 4.1 + bend, tipY = 10.8 - Math.abs(bend) * .19;
      ctx.save(); ctx.translate(dx, dy); ctx.rotate(tilt * Math.PI / 180);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(4, .9, 8.4, 1);
      ctx.quadraticCurveTo(6.6 + bend * .18, 6.2, tipX, tipY);
      ctx.quadraticCurveTo(2.2 + bend * .28, 7.2, 0, 0); ctx.closePath();
      ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = '#70483c'; ctx.lineWidth = .68; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(1, 1.3); ctx.lineTo(7.4, 2);
      ctx.strokeStyle = '#fff2cb'; ctx.lineWidth = .6; ctx.setLineDash([1, .6]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(1.6, 2); ctx.quadraticCurveTo(3 + bend * .2, 5.5, tipX, tipY - 1);
      ctx.lineTo(4.1, 2); ctx.fillStyle = 'rgba(255,244,213,.27)'; ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  ctx.restore();
}

/* 움직이는 구역만 다시 합성해 원화와 캐릭터의 앞뒤 순서를 보존한다. */
function paintPicnicCorners(ctx, sc, frame) {
  if (sc.theme.id === 'lighthouse' && sc.windNapkin?.windShape && frame >= 0 && !leafMotion.matches) {
    const e = sc.windNapkin.windBounds;
    const x0 = Math.floor(e.bx0) - 2, x1 = Math.ceil(e.bx1) + 2;
    const y0 = Math.floor(e.by0) - 2, y1 = Math.ceil(e.by1) + 2;
    ctx.save(); ctx.beginPath(); ctx.rect(x0,y0,x1-x0,y1-y0); ctx.clip();
    sc.paint(ctx, {x0,y0,x1,y1}, frame); ctx.restore();
    return;
  }
  if (frame < 0 || sc.theme.id !== 'picnic' || leafMotion.matches) return;
  if (sc.lemonStand) {
    const { x0, y0, x1, y1 } = sc.lemonStand;
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1-x0, y1-y0); ctx.clip();
    sc.paint(ctx, { x0, y0, x1, y1 }, frame); ctx.restore();
  }
  for (const e of [...(sc.hammocks || []), ...(sc.band || []), ...(sc.wobblers || [])]) {
    const bounds = e.windBounds || e.wobbleBounds || e.bandBounds || e;
    const x0 = Math.floor(bounds.bx0)-2, y0 = Math.floor(bounds.by0)-2;
    const x1 = Math.ceil(bounds.bx1)+2, y1 = Math.ceil(bounds.by1)+2;
    ctx.save(); ctx.beginPath(); ctx.rect(x0,y0,x1-x0,y1-y0); ctx.clip();
    sc.paint(ctx, {x0,y0,x1,y1}, frame); ctx.restore();
  }
  for (const [left, top, right, bottom] of [[47, 0, 168, 62], [35, 59, 63, 84], [20, 70, 76, 104], [16, 124, 50, 144], [55, 133, 87, 157], [44, 192, 68, 213], [73, 282, 108, 310], [184, 14, 278, 39], [460, 10, 561, 46], [484, 336, 600, 400]]) {
    const x = Math.floor(sc.W * left / 600), y = Math.floor(sc.H * top / 400);
    const x1 = Math.ceil(sc.W * right / 600), y1 = Math.ceil(sc.H * bottom / 400);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, x1 - x, y1 - y); ctx.clip();
    sc.paint(ctx, { x0: x, y0: y, x1, y1 }, frame); ctx.restore();
  }
}

const depthHitContext = document.createElement('canvas').getContext('2d');
const layerShapes = new Map();
function sceneryLayers(sc) {
  const id = sc.theme.id, sx = sc.W / 600, sy = sc.H / 400;
  if (!layerShapes.has(id)) {
    layerShapes.set(id, (paintedDepth[id] || []).map(([foot, x, y, w, h, outline]) =>
      ({ foot, x, y, w, h, path: new Path2D(outline) })));
  }
  return layerShapes.get(id).map(({ foot, x, y, w, h, path }) => ({
    path, foot, depth: foot * sy, bx0: x * sx, by0: y * sy, bx1: (x + w) * sx, by1: (y + h) * sy,
  }));
}
function behindScenery(sc, depth, x, y) {
  return sc.scenery?.some(layer => layer.depth > depth && x >= layer.bx0 && x <= layer.bx1 &&
    y >= layer.by0 && y <= layer.by1 && depthHitContext.isPointInPath(layer.path, x * 600 / sc.W, y * 400 / sc.H, 'evenodd'));
}
function paintScenery(ctx, sc, layer, windFrame, view) {
  ctx.save();
  ctx.scale(sc.W / 600, sc.H / 400); ctx.clip(layer.path, 'evenodd'); ctx.scale(600 / sc.W, 400 / sc.H);
  if (sc.look && (sc.look.saturation !== 100 || sc.look.brightness !== 100))
    ctx.filter = 'saturate(' + sc.look.saturation + '%) brightness(' + sc.look.brightness + '%)';
  const {bx0, by0, bx1, by1} = layer;
  drawBackdropPart(ctx, sc, bx0, by0, bx1 - bx0, by1 - by0, bx0, by0, bx1 - bx0, by1 - by0);
  if (windFrame >= 0 && sc.theme.id === 'picnic')
    drawFlowerWind(ctx, sc, {x0: Math.max(bx0, view.x0), y0: Math.max(by0, view.y0), x1: Math.min(bx1, view.x1), y1: Math.min(by1, view.y1)}, windFrame);
  ctx.restore();
  if (sc.theme.id === 'picnic' && layer.foot === 52) drawFencePennants(ctx, sc, windFrame);
}

Scene.prototype.paint = function (ctx, v, windFrame = -1, riverActorsOnly = false) {
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, this.W, this.H); ctx.clip();
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (this.river) {
    if (!riverActorsOnly) drawRiverGround(ctx, this, windFrame);
  } else if (this.backdrop) {
    ctx.save();
    if (this.look && (this.look.saturation !== 100 || this.look.brightness !== 100))
      ctx.filter = 'saturate(' + this.look.saturation + '%) brightness(' + this.look.brightness + '%)';
    ctx.drawImage(this.backdrop, 0, 0, this.W, this.H);
    drawFlowerWind(ctx, this, v, windFrame); ctx.restore();
    if (this.theme.id === 'picnic' && v.x1 >= this.W * 508 / 600 && v.x0 <= this.W * 561 / 600 && v.y0 <= this.H * 46 / 400)
      drawGateVisitor(ctx, this, windFrame);
  }
  else this.theme.ground(ctx, this);
  for (const f of this.flats) {
    if (f.x + f.r < v.x0 || f.x - f.r > v.x1 || f.y + f.r < v.y0 || f.y - f.r > v.y1) continue;
    ctx.save(); ctx.translate(f.x, f.y); if (f.rot) ctx.rotate(f.rot);
    FLATS[f.type](ctx, f); ctx.restore();
  }
  if (this.backdrop) paintGroundShadows(ctx, this, v);
  for (const e of this.paintOrder || this.ents) {
    if (this.lemonStand?.jug === e) {
      const stand = this.lemonStand;
      if (stand.x1 >= v.x0 && stand.x0 <= v.x1 && stand.y1 >= v.y0 && stand.y0 <= v.y1) {
        drawEnt(ctx, e, windFrame);
        drawLemonDrops(ctx, stand, windFrame);
      }
      continue;
    }
    const bounds = e.windBounds || e.wobbleBounds || e.bandBounds || e;
    if (bounds.bx1 < v.x0 || bounds.bx0 > v.x1 || bounds.by1 < v.y0 || bounds.by0 > v.y1) continue;
    if (e.frames) e.art = e.frames[windFrame < 0 ? 0 : Math.floor(windFrame / 18) % 2];
    if (e.path) paintScenery(ctx, this, e, windFrame, v);
    else if (e.visitor) paintForestVisitor(ctx, this, e, windFrame);
    else if (!e.paintedInBackdrop) drawEnt(ctx, e, windFrame);
  }
  if (this.theme.id === 'lighthouse') drawSunsetGlow(ctx, this, v);
  if (stagePacks[this.theme.id]?.night) drawNightGlow(ctx, this, v, stagePacks[this.theme.id].lights || [], stagePacks[this.theme.id].nightTint);
  const fg = foregroundCutout(this);
  if (fg) ctx.drawImage(fg, 0, 0, this.W, this.H);
  ctx.restore();
};
/* 등대 언덕의 "저녁": 배경과 동물 위에 노을빛을 얇게 얹는다. 왼쪽 위 해 쪽은 따뜻한 주황, 오른쪽 아래로 갈수록 연분홍.
   soft-light 라서 어두운 선과 얼굴은 거의 그대로 두고 밝은 면만 물든다 */
/* 밤 스테이지: 그림은 낮 밝기로 두고, 남색을 곱해 어둡게 한 뒤 등불 자리만 동그랗게 비워 따뜻하게 밝힌다.
   lights: [x, y, 반지름] (600×400 도면 기준). 덮개는 장면마다 한 번만 만든다. */
function nightOverlay(sc, lights, tint = [112, 120, 178]) {
  if (sc.nightOverlay) return sc.nightOverlay;
  const canvas = document.createElement('canvas');
  canvas.width = 600; canvas.height = 400;
  const g = canvas.getContext('2d');
  g.fillStyle = 'rgb(' + tint.join(', ') + ')'; g.fillRect(0, 0, 600, 400);
  g.globalCompositeOperation = 'destination-out';
  for (const [x, y, r] of lights) {
    // 빛 웅덩이가 동그란 조명처럼 보이지 않게 반지름을 조금 키우고 가장자리를 길게 흐린다.
    const R = r * 1.25, grad = g.createRadialGradient(x, y, R * .12, x, y, R);
    grad.addColorStop(0, 'rgba(0,0,0,1)'); grad.addColorStop(.45, 'rgba(0,0,0,.8)'); grad.addColorStop(.75, 'rgba(0,0,0,.35)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
  }
  return sc.nightOverlay = canvas;
}
function drawNightGlow(ctx, sc, v, lights, tint) {
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(nightOverlay(sc, lights, tint), 0, 0, sc.W, sc.H);
  ctx.globalCompositeOperation = 'soft-light';
  const kx = sc.W / 600, ky = sc.H / 400;
  for (const [x, y, r] of lights) {
    const grad = ctx.createRadialGradient(x * kx, y * ky, 0, x * kx, y * ky, r * kx);
    grad.addColorStop(0, 'rgba(255, 186, 96, .55)'); grad.addColorStop(1, 'rgba(255, 186, 96, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect((x - r) * kx, (y - r) * ky, 2 * r * kx, 2 * r * ky);
  }
  ctx.restore();
}
/* 앞가림(pack.foreground): 화면 가장자리의 꽃가지·장미처럼 맨 앞에 있는 배경 부분을 오려 동물 위에 다시 그린다.
   다각형(600×400 도면) 안에서 분홍 꽃잎 색(빨강이 초록보다 30 이상 밝고 파랑이 초록보다 많이 낮지 않은 색)만 남긴다. 스테이지마다 한 번만 만든다 */
const foregroundCache = {};
function foregroundCutout(sc) {
  const id = sc.theme.id, spec = stagePacks[id]?.foreground;
  if (!spec || !sc.backdrop) return null;
  if (foregroundCache[id] !== undefined) return foregroundCache[id];
  const W = 1536, H = 1024, canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  g.beginPath();
  for (const poly of spec) poly.forEach(([x, y], i) => i ? g.lineTo(x * W / 600, y * H / 400) : g.moveTo(x * W / 600, y * H / 400));
  g.clip();
  g.drawImage(sc.backdrop, 0, 0, W, H);
  let data;
  try { data = g.getImageData(0, 0, W, H); } catch (err) { return foregroundCache[id] = null; }
  const d = data.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], gg = d[i + 1], b = d[i + 2];
    if (!(d[i + 3] && r > 190 && r - gg > 30 && b > gg - 15)) d[i + 3] = 0;
  }
  g.putImageData(data, 0, 0);
  return foregroundCache[id] = canvas;
}
/* 반짝 숨은 선물 위로 3초마다 작은 별빛이 한 번 반짝인다. 밤빛 위에 그려 어두운 스테이지에서도 보인다 */
function drawSparkleGlint(ctx, e) {
  if (leafMotion.matches) return;
  const phase = (performance.now() / 3000) % 1;
  if (phase > .18) return;
  const k = Math.sin(phase / .18 * Math.PI), r = (e.bx1 - e.bx0) * .55 * k;
  const x = e.bx0 + (e.bx1 - e.bx0) * .7, y = e.by0 + (e.by1 - e.by0) * .25;
  ctx.save(); ctx.globalAlpha = .9 * k; ctx.fillStyle = '#fffbe8';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, d = i % 2 ? r * .22 : r; ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); }
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function drawSunsetGlow(ctx, sc, v) {
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  const g = ctx.createLinearGradient(0, 0, sc.W, sc.H);
  g.addColorStop(0, 'rgba(255, 168, 82, 0.55)');
  g.addColorStop(0.55, 'rgba(255, 150, 120, 0.32)');
  g.addColorStop(1, 'rgba(214, 132, 160, 0.28)');
  ctx.fillStyle = g;
  ctx.fillRect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'rgba(255, 196, 140, 0.06)';
  ctx.fillRect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
  ctx.restore();
}

/* ============================================================
   테마
   ============================================================ */
function shorePath(ctx, sc, off) {
  ctx.beginPath(); ctx.moveTo(0, 0);
  for (let x = 0; x <= sc.W + 24; x += 24) ctx.lineTo(x, sc.shore(x) + off);
  ctx.lineTo(sc.W, 0); ctx.closePath();
}
function riverPath(ctx, sc, hw) {
  ctx.beginPath();
  for (let x = 0; x <= sc.W + 30; x += 30) { const y = sc.river(x) - hw; if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
  for (let x = sc.W + 30; x >= 0; x -= 30) ctx.lineTo(x, sc.river(x) + hw);
  ctx.closePath();
}
function blobs(rng, n, W, y0, y1, rx0, rx1, ry0, ry1, cols) {
  const a = [];
  for (let i = 0; i < n; i++) a.push({ x: rng.range(0, W), y: rng.range(y0, y1), rx: rng.range(rx0, rx1), ry: rng.range(ry0, ry1), rot: rng.range(-0.2, 0.2), c: rng.pick(cols) });
  return a;
}
function paintBlobs(ctx, arr) { for (const d of arr) { ell(ctx, d.x, d.y, d.rx, d.ry, d.rot); ctx.fillStyle = d.c; ctx.fill(); } }
function ballLook(rng) {
  const a = rng.pick(PAL.bright); let b = rng.pick(PAL.bright); if (a === b) b = '#3bb8ea';
  return { c1: a, c2: b };
}

const picnicCast = CAST_LIST.filter(def => ['rabbit', 'fox', 'hedgehog', 'otter', 'badger', 'squirrel', 'frog', 'owl', 'mouse', 'lanterncat'].includes(def.id));
const THEMES = [
  {
    id: 'greenhouse', name: '비 오는 날 유리 온실', sub: '소나기를 피해 화분 사이에서 여는 작은 다과회',
    W: 1536, H: 1024, par: 300, swatch: '#89aa93', cast: picnicCast, items: [], hideBase: 1,
  },
  {
    id: 'lighthouse', name: '등대 언덕의 저녁 피크닉', sub: '저녁 빵과 초대장을 들고 바닷바람 부는 언덕으로',
    W: 1536, H: 1024, par: 300, swatch: '#cf9870',
    cast: picnicCast,
    items: [],
  },
  {
    id: 'picnic', name: '꽃송이 동물 피크닉', sub: '사과 과수원에 모인 숲속 친구들', W: 1536, H: 1024, par: 300, swatch: '#e5a8b7',
    cast: picnicCast,
    items: ['apple', 'acorn', 'teacup', 'book'],
  },
];

for (const pack of stagePackList()) {
  THEMES.push({ id: pack.id, name: pack.name, sub: pack.sub, W: 1536, H: 1024, par: 300, swatch: pack.swatch, cast: picnicCast, items: [], hideBase: pack.hideBase ?? .5 });
}

/* 메뉴와 플레이에 공개할 스테이지만 고른다. */
const seasonThemes = ['picnic', 'lighthouse', 'greenhouse']
  .concat(stagePackList().filter(pack => pack.ready || pack.id === draftStageId).map(pack => pack.id))
  .map(id => THEMES.find(th => th.id === id));

/* 연간 진행 조건은 유지하고 메뉴와 직접 입장은 벚꽃 강변과 딸기 풍차로 제한한다. */
const playableThemes = seasonThemes.filter(th => th.id === 'blossom-river' || th.id === 'berry-mill');

/* ============================================================
   주인공 배치 · 닮은꼴 · 군중 채우기
   ============================================================ */
function targetBox(id) {
  return TARGET_BOX[id] || PROPS.sprite.box;
}
/* 가려지면 안 되는 영역: 캐릭터는 머리~가슴, 물건은 전체 */
function clearRectFor(def, x, y) {
  const b = targetBox(def.id);
  if (def.kind === 'char') return { x0: x + b[0] * 0.7, x1: x + b[2] * 0.7, y0: y + b[1], y1: y + b[1] * 0.42, y };
  return { x0: x + b[0], x1: x + b[2], y0: y + b[1], y1: y + b[3], y };
}
function placeTargets(sc) {
  const rng = sc.rng, th = sc.theme;
  const defs = shuffledCast(rng).slice(0, SEARCH_CAST_COUNT).concat(th.items.map(id => ITEMS[id]));
  const make = (def, x, y, force) => sc.addProp('sprite', x, y, { isTarget: true, tid: def.id, force, flip: def.kind === 'char' && rng.chance(0.5) });
  for (const def of defs) {
    const human = def.kind === 'char';
    let ent = null, cr = null;
    for (let t = 0; t < 1200 && !ent; t++) {
      let x, y, spot = null;
      if (human && t < 90 && sc.hideSpots.length && rng.chance(0.65)) {
        spot = rng.pick(sc.hideSpots); if (spot.used) continue;
        x = spot.x + rng.range(-5, 5); y = spot.y - 2;
      } else {
        x = rng.range(80, sc.W - 80); y = rng.range(th.minY + 50, sc.H - 60);
        if (sc.blocked(x, y) || sc.near(x, y, 24)) continue;
      }
      if (th.zone(sc, x, y) !== 'land') continue;
      if (t < 900 && sc.targets.some(q => Math.abs(q.ent.x - x) < 260 && Math.abs(q.ent.y - y) < 180)) continue;
      cr = clearRectFor(def, x, y);
      if (sc.covered(cr, y)) continue;
      ent = make(def, x, y, false);
      if (ent && spot) spot.used = true;
    }
    if (!ent) {   // 최후의 수단: 자리를 비우고 세운다
      let x, y;
      do { x = rng.range(100, sc.W - 100); y = rng.range(th.minY + 80, sc.H - 100); } while (th.zone(sc, x, y) !== 'land' || sc.blocked(x, y));
      cr = clearRectFor(def, x, y);
      sc.ents = sc.ents.filter(e => !(e.y > y && !e.isTarget && e.bx0 < cr.x1 && e.bx1 > cr.x0 && e.by0 < cr.y1 && e.by1 > cr.y0));
      ent = make(def, x, y, true);
    }
    sc.clear.push(cr);
    sc.targets.push({ id: def.id, name: def.name, desc: def.desc, def, ent, found: false, foundAt: 0 });
  }
}

/* 주인공과 '한 끗 차이'인 닮은꼴들 */
function addDecoys(sc) {
  const rng = sc.rng, m = sc.theme.mode;
  let tag = 'pip';
  const put = (n, fn) => sc.scatter(n, 24, (x, y) => { const p = fn(); p.x = x; p.y = y; p.decoy = tag; return !!sc.addPerson(p); }, { y0: sc.theme.minY + 30 });
  const coat = p => !!(p.top && p.top.coat);
  const PROP_Y = { type: 'propeller', c1: '#ffd23f', c2: '#e8453c' };
  /* 핍: 모자만 같거나, 셔츠만 같거나, 색만 다르거나 */
  put(9, () => { const p = randPerson(rng, m); p.hat = Object.assign({}, PROP_Y); if (p.top.bare) p.top = { c1: rng.pick(PAL.shirt), pat: 'solid' }; return p; });
  put(8, () => { const p = randPerson(rng, m); p.top = { c1: TEAL, c2: '#ffffff', pat: 'check', coat: coat(p) }; p.hat = rng.chance(0.6) ? { type: rng.pick(['cap', 'bucket', 'beanie']), c1: '#ffd23f', c2: '#e8453c' } : null; return p; });
  put(6, () => { const p = randPerson(rng, m); p.hat = { type: 'propeller', c1: rng.pick(['#2f7fe0', '#e8453c', '#35b56a', '#9a6be0', '#f08a24']), c2: '#ffd23f' }; return p; });
  put(4, () => { const p = randPerson(rng, m); p.hat = Object.assign({}, PROP_Y); p.top = { c1: rng.pick(['#2f7fe0', '#35b56a', '#e867b0']), c2: '#ffffff', pat: 'check', coat: coat(p) }; return p; });
  put(3, () => { const p = randPerson(rng, m); p.hat = Object.assign({}, PROP_Y); p.top = { c1: TEAL, c2: '#ffffff', pat: rng.pick(['dots', 'hstripe', 'vstripe']), coat: coat(p) }; return p; });
  /* 나나 */
  tag = 'nana';
  const nanaTop = () => ({ c1: '#a98bea', c2: '#ffe14d', pat: 'dots' });
  put(5, () => Object.assign(randPerson(rng, m), { hair: NANA_PINK, hairStyle: 'buns', hat: null, beard: null, bottom: { type: 'dress' }, scarf: rng.chance(0.5) ? '#e8453c' : null,
    top: { c1: rng.pick(['#ffe14d', '#3bb8ea', '#ff9ec4']), c2: '#ffffff', pat: rng.pick(['solid', 'dots']) } }));
  put(4, () => Object.assign(randPerson(rng, m), { hair: rng.pick(['#7a4a21', '#2b2330', '#d9a441']), hairStyle: 'buns', hat: null, beard: null, bottom: { type: 'dress' }, scarf: '#35b56a', top: nanaTop() }));
  put(3, () => Object.assign(randPerson(rng, m), { hair: NANA_PINK, hairStyle: rng.pick(['long', 'pony', 'bob']), hat: null, beard: null, bottom: { type: 'dress' }, scarf: '#35b56a', top: nanaTop() }));
  /* 삐뽀 */
  tag = 'robot';
  const robots = [{ mark: 'star' }, { mark: 'bolt', ball: '#e8453c' }, { body: '#a7e0a0' }, { body: '#ffc27a' }, { body: '#f4a6c8', mark: 'none' }, { mark: 'square', ball: '#35b56a' }, { body: '#8fd8f0', mark: 'star' }];
  let ri = 0;
  put(robots.length, () => Object.assign({ kind: 'robot', body: '#b9c6de', eye: '#3fe0ff', ball: '#ffd23f', mark: 'heart', pose: rng.pick(['stand', 'wave']), flip: rng.chance(0.5), s: 1 }, robots[ri++ % robots.length]));
  /* 치즈 */
  tag = 'pet';
  const cats = [{}, {}, { band: '#e8453c' }, { band: '#35b56a' }, { fur: '#9aa3b5', stripe: '#6c7488', band: '#2f7fe0' }, { fur: '#f4efe2', stripe: '#d8cfbd', band: '#2f7fe0' },
    { fur: '#3a3350', stripe: '#2a2136', band: '#2f7fe0' }, { fur: '#b98548', stripe: '#8a5a33', band: '#2f7fe0', dog: true }, { fur: '#f4efe2', stripe: '#c9b28a', dog: true }, { fur: '#8a5a33', stripe: '#6b4423', dog: true, band: '#e8453c' }];
  let ci = 0;
  put(cats.length, () => Object.assign({ kind: 'cat', fur: '#f2a03d', stripe: '#c9731d', flip: rng.chance(0.5), s: 1 }, cats[ci++ % cats.length]));
  /* 열쇠 */
  const keys = ['#cfd6e4', '#cfd6e4', '#cfd6e4', '#c98d4f', '#c98d4f'];
  let ki = 0;
  sc.scatter(keys.length, 24, (x, y) => !!sc.addProp('key', x, y, { c1: keys[ki++ % keys.length], rot: rng.range(-0.7, 0.7), s: 1.1 }), { y0: sc.theme.minY + 30 });
}

function fillCrowd(sc) {
  const th = sc.theme, rng = sc.rng, cw = th.cell[0], ch = th.cell[1];
  for (let gy = th.minY; gy < sc.H - 10; gy += ch) for (let gx = 16; gx < sc.W - 16; gx += cw) {
    if (!rng.chance(th.density)) continue;
    const x = gx + rng.range(0, cw), y = gy + rng.range(0, ch);
    if (x < 22 || x > sc.W - 22 || y > sc.H - 8) continue;
    if (sc.blocked(x, y) || sc.near(x, y, th.spacing)) continue;
    const p = th.person(sc, x, y, th.zone(sc, x, y));
    if (p) sc.addPerson(p);
  }
}

function addImageLayer(sc, name, x, y, height) {
  const art = layerImages[sc.theme.id + '/' + name];
  if (!art) return null;
  const width = height * (art.sourceWidth || art.naturalWidth) / (art.sourceHeight || art.naturalHeight);
  const ent = { art, x, y, bx0: x - width / 2, bx1: x + width / 2, by0: y - height, by1: y };
  const pack = stagePacks[sc.theme.id];
  ent.contacts = pack?.groundContacts?.[name];
  ent.waterline = pack?.waterlines?.[name];
  sc.ents.push(ent);
  if (sc.theme.id === 'picnic' && name === 'props/apple-tree') (sc.appleTrees ??= []).push(ent);
  if (sc.theme.id === 'picnic' && name === 'props/flower-teahouse') (sc.teaShops ??= []).push(ent);
  return ent;
}

/* 같은 시간값을 사용해 지도와 돋보기 안의 잎이 같은 위치에 나타나게 한다. */
const leafMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function picnicAirFrame(scene, now) {
  if (!storyZonesByStage[scene?.theme.id]) return -1;
  return leafMotion.matches ? 0 : Math.floor(now / 40);
}
const leafColors = ['#e8a832', '#c96332', '#86a345', '#e2bd4e'];
function drawAppleLeaves(ctx, scene, frame) {
  if (frame < 0) return;
  const trees = scene.appleTrees, count = Math.min(12, Math.max(6, trees.length * 4));
  const scale = ctx.getTransform().a * ctx.canvas.clientWidth / ctx.canvas.width;
  // 전체 보기에서도 잎맥이 보이도록 화면상의 최소 길이를 확보한다.
  const minRadius = scale > 0 ? 5 / scale : 0;
  for (let i = 0; i < count; i++) {
    const tree = trees[i % trees.length], w = tree.bx1 - tree.bx0, h = tree.by1 - tree.by0;
    const phase = frame * 40 / (5900 + i % 3 * 500) + (i + .4) / count;
    const t = phase % 1, wave = t * Math.PI, seed = i * 2.4 + Math.floor(phase) * 1.7;
    const wind = tree.x > scene.W / 2 ? -1 : 1;
    const startX = tree.x + Math.cos(seed) * w * .31;
    const startY = tree.by0 + h * (.23 + .14 * (1 + Math.sin(seed)));
    const travel = wind < 0 ? startX : scene.W - startX;
    const x = startX + wind * travel * (.53 + .35 * (i % 3) / 2) * t;
    const loft = Math.min(startY * .6, scene.H * (.10 + .12 * (i % 3)));
    const y = startY + Math.min(h * .95, (scene.H - startY) * .85) * t
      - loft * Math.sin(wave) + h * .09 * Math.sin(4 * wave + seed) * Math.sin(wave);
    // 가운데 잔디까지 날아와도 동물 얼굴보다 작게 보이도록 나무 높이에 비해 작게 잡는다.
    const radius = Math.max(minRadius, h * (.044 + .009 * (i % 3)));
    ctx.save();
    ctx.translate(x, y); ctx.rotate(wind * (.45 + .8 * Math.sin(4 * wave + seed)));
    ctx.scale(radius, radius * (.65 + .22 * Math.cos(6 * wave + seed)));
    ctx.globalAlpha *= Math.min(1, t * 14, (1 - t) * 9);
    ctx.fillStyle = leafColors[i % leafColors.length];
    ctx.strokeStyle = '#765126'; ctx.lineWidth = .11;
    ctx.beginPath(); ctx.moveTo(-1, 0); ctx.quadraticCurveTo(-.12, -1.2, 1, -.12);
    ctx.quadraticCurveTo(.18, 1.25, -1, 0); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffdfa0'; ctx.lineWidth = .10;
    ctx.beginPath(); ctx.moveTo(-1.12, .08); ctx.quadraticCurveTo(-.2, .12, .73, -.08);
    ctx.moveTo(-.22, .05); ctx.lineTo(.03, -.38); ctx.stroke(); ctx.restore();
  }
}

/* 원화 속 참나무 아래에만 부드러운 햇살 무늬를 만든다. */
function makeOakLight(sc) {
  const x = 42, y = 68, w = 144, h = 124;
  const sx = sc.W / 600, sy = sc.H / 400;
  const patches = [
    [[28, 19, 14], [58, 27, 23], [88, 18, 14], [76, 54, 21], [40, 84, 19], [96, 100, 16]],
    [[54, 14, 16], [41, 48, 23], [108, 42, 17], [58, 75, 14], [23, 96, 19], [119, 77, 16]],
  ];
  const masks = patches.map(spots => {
    const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2;
    const g = c.getContext('2d'); g.scale(2, 2);
    for (const [px, py, radius] of spots) {
      g.save(); g.translate(px, py); g.rotate(-.25); g.scale(radius, radius * .48);
      const fade = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      fade.addColorStop(0, 'rgba(255,233,165,.85)'); fade.addColorStop(.55, 'rgba(255,235,178,.38)');
      fade.addColorStop(1, 'rgba(255,240,190,0)'); g.fillStyle = fade;
      g.fillRect(-1, -1, 2, 2); g.restore();
    }
    // 캐릭터와 소품의 불투명한 부분을 빼서 빛이 바닥에만 닿게 한다.
    g.globalCompositeOperation = 'destination-out'; g.translate(-x, -y); g.scale(1 / sx, 1 / sy);
    for (const e of sc.ents) {
      if (e.paintedInBackdrop || e.bx1 < x * sx || e.bx0 > (x + w) * sx ||
          e.by1 < y * sy || e.by0 > (y + h) * sy) continue;
      drawEnt(g, e);
    }
    return c;
  });
  return { masks, x: x * sx, y: y * sy, w: w * sx, h: h * sy };
}
/* 판매대 왼쪽 찻주전자에서 피어나는 김을 찻집 그림의 비율에 맞춰 그린다. */
function drawTeaSteam(ctx, shop, seconds) {
  const h = shop.by1 - shop.by0, w = shop.bx1 - shop.bx0;
  // 전체 보기에서는 화면 배율에 맞춰 김의 폭을 보강하고 확대하면 원래 비율로 돌아간다.
  const cssScale = ctx.getTransform().a * ctx.canvas.clientWidth / ctx.canvas.width;
  const boost = cssScale > 0 ? Math.min(2.6, Math.max(1, 1.45 / (h * cssScale * .011))) : 1;
  ctx.save();
  ctx.translate(shop.bx0 + w * .344, shop.by0 + h * .613);
  ctx.scale(h * (1 + .32 * (boost - 1)), h * (1 + .24 * (boost - 1)));
  ctx.lineCap = 'round';
  for (let i = 0; i < 2; i++) {
    const t = (seconds / 4.8 + i * .22) % 1;
    if (t >= .68) continue;
    const p = t / .68, y = -.17 * p, x = .009 * Math.sin(p * 5 + i) + i * .013;
    const fade = Math.sin(p * Math.PI);
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - .028, y - .023, x + .035, y - .045, x + .012, y - .081);
    ctx.strokeStyle = 'rgba(255, 245, 220,' + (.24 * fade) + ')';
    ctx.lineWidth = .024 * Math.sqrt(boost); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 252, 237,' + (.76 * fade) + ')';
    ctx.lineWidth = .011 * Math.sqrt(boost); ctx.stroke();
  }
  ctx.restore();
}

/* 한 박자마다 다음 연주자가 음표를 보내며 직전 음표만 잠깐 겹친다. */
function drawBandNotes(ctx, scene, frame) {
  const band = scene.band;
  if (!band?.length) return;
  const beat = Math.floor(frame / 24);
  for (let index = Math.max(0, beat - 1); index <= beat; index++) {
    const age = (frame - index * 24) / 41;
    if (age >= 1) continue;
    const e = band[index % band.length], h = e.by1 - e.by0;
    const side = index % 2 ? -1 : 1;
    const x = e.x + side * h * (.25 + .12 * Math.sin(age * Math.PI));
    const y = e.by0 - h * (.10 + .70 * age);
    const size = Math.max(scene.H / 400 * 9.5, h * .29);
    ctx.save(); ctx.translate(x, y); ctx.scale(size, size);
    ctx.rotate(side * (.12 + age * .12));
    ctx.globalAlpha *= Math.min(1, age * 7, (1 - age) * 4);
    ctx.beginPath(); ctx.moveTo(-.06, .28); ctx.lineTo(-.06, -.58);
    ctx.quadraticCurveTo(.14, -.43, .4, -.36); ctx.quadraticCurveTo(.57, -.16, .38, .02);
    ctx.quadraticCurveTo(.38, -.17, .1, -.22); ctx.lineTo(.1, .31);
    ctx.bezierCurveTo(.06, .62, -.57, .69, -.52, .37);
    ctx.quadraticCurveTo(-.46, .13, -.06, .23); ctx.closePath();
    ctx.strokeStyle = '#fff1c5'; ctx.lineWidth = .21; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.fillStyle = '#62452f'; ctx.fill(); ctx.restore();
  }
}

// 찻집 그림의 가로·세로 비율로 꽃 위치를 잡아 편집기에서 옮기거나 키워도 함께 움직인다.
const beeFlowers = [[.27, .14], [.045, .71], [.905, .72], [.33, .53]];
function drawTeaBee(ctx, shop, frame) {
  const beat = frame * .04 / 2.1;
  const stop = Math.floor(beat), phase = beat - stop;
  const from = beeFlowers[stop % beeFlowers.length];
  const to = beeFlowers[(stop + 1) % beeFlowers.length];
  const travel = Math.max(0, (phase - .24) / .76);
  const blend = travel * travel * (3 - 2 * travel);
  const arc = Math.sin(Math.PI * travel);
  const w = shop.bx1 - shop.bx0, h = shop.by1 - shop.by0;
  const x = shop.bx0 + w * (from[0] + (to[0] - from[0]) * blend);
  const y = shop.by0 + h * (from[1] + (to[1] - from[1]) * blend
    - .13 * arc - .018 * Math.sin(beat * Math.PI * 4));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(to[0] < from[0] ? -1 : 1, 1);
  drawAmbientSprite(ctx, Math.floor(frame / 3) % 2 ? 'bee-down' : 'bee-up', h * .255, .5);
  ctx.restore();
}

/* 과수원 사다리 나무 둘레를 노란 나비가 느릿느릿 맴돈다. 왼쪽 숲의 파란 나비와 짝을 이룬다. */
function drawOrchardButterfly(ctx, sc, frame) {
  const t = frame * .04;
  const x = 548 + 24 * Math.sin(t * .47) + 5 * Math.sin(t * 1.31);
  const y = 192 + 11 * Math.sin(t * .94 + .7) + 2.5 * Math.sin(t * 3.1);
  ctx.save(); ctx.scale(sc.W / 600, sc.H / 400);
  ctx.translate(x, y);
  ctx.rotate(-.25 + .3 * Math.cos(t * .47));
  ctx.scale(.74 + .26 * Math.cos(t * 7.8), 1);
  drawAmbientSprite(ctx, 'gold-wing', 12, .5);
  ctx.restore();
}

/* 비눗방울 생쥐의 막대에서 방울이 하나씩 떠올라 흔들리다 톡 터진다. */
function drawSoapBubbles(ctx, sc, frame) {
  if (!('bubbleMouse' in sc)) sc.bubbleMouse = sc.ents.find(e => /\/bubble-blower\./.test(e.art?.artPath || e.art?.src || '')) || null;
  const e = sc.bubbleMouse;
  if (!e) return;
  const w = e.bx1 - e.bx0, h = e.by1 - e.by0, side = e.flip ? -1 : 1;
  // 그림 속 큰 방울 자리에서 출발해 바람을 타고 옆으로 흘러간다.
  const ox = e.flip ? e.bx0 + w * .1 : e.bx1 - w * .1, oy = e.by0 + h * .12;
  const seconds = frame * .04;
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const t = (seconds / 3.6 + i * .34) % 1;
    const pop = t > .9 ? (t - .9) / .1 : 0;
    const x = ox + side * h * (.12 + .6 * t) + h * .04 * Math.sin(t * 8 + i * 2);
    const y = oy - h * (.04 + .32 * t) + h * .05 * Math.sin(t * 5 + i);
    const r = h * (.045 + .035 * Math.min(1, t * 3) - .01 * i) * (1 + .5 * pop);
    ctx.globalAlpha = Math.min(1, t * 10) * (1 - pop);
    const fill = ctx.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r);
    fill.addColorStop(0, 'rgba(255,255,255,.12)'); fill.addColorStop(.7, 'rgba(206,232,255,.3)');
    fill.addColorStop(1, 'rgba(236,190,240,.6)');
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
    ctx.lineWidth = Math.max(.6, r * .09); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x - r * .38, y - r * .4, r * .2, r * .11, -.7, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill();
  }
  ctx.restore();
}

/* 물받이 원화 안에서 양동이와 꽃무늬 찻잔의 수면 중심, 낙하 주기와 시작 시차. */
const greenhouseDrips = [[.155, .23, 2.5, .1], [.35, .51, 2.1, 0]];
/* 온실의 빗줄기는 유리창에, 물방울과 김은 그림 속 그릇과 찻잔에 맞춘다. */
function drawGreenhouseAir(ctx, sc, frame) {
  const sx = sc.W / 600, sy = sc.H / 400, seconds = frame * .04;
  ctx.save();
  ctx.scale(sx, sy);
  ctx.lineCap = 'round';
  ctx.save();
  ctx.beginPath();
  // 창틀과 기둥을 비워 두어 빗방울과 무지개가 유리 너머로 보인다.
  for (const [left, right] of [[115, 142], [153, 177], [182, 211], [216, 236], [249, 271],
    [277, 302], [309, 330], [344, 369], [375, 398], [404, 423], [434, 459], [466, 488]]) {
    ctx.rect(left, 25, right - left, 49);
  }
  ctx.clip();
  if (sc.rainbow) {
    const bands = ['#e0997f', '#edbd80', '#ead899', '#a8cba0', '#96c5c7', '#abaac9'];
    ctx.globalAlpha = .66;
    ctx.lineWidth = 3.8;
    bands.forEach((color, i) => {
      ctx.beginPath();
      ctx.ellipse(365, 78, 114 - i * 3.6, 49 - i * 3.3, -.04, Math.PI, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.stroke();
    });
  } else if (!leafMotion.matches) {
    ctx.lineWidth = 1.35;
    ctx.strokeStyle = 'rgba(234,248,244,.6)';
    ctx.beginPath();
    for (let i = 0; i < 23; i++) {
      const y = ((seconds * (18 + i % 4 * 3) + i * 19) % 81) - 8;
      const x = 6 + i * 26 - y * .17;
      ctx.moveTo(x, y);
      ctx.lineTo(x - 1.25, y + 7);
    }
    ctx.stroke();
  }
  ctx.restore();

  const bowl = sc.catchBowls;
  if (bowl && !sc.rainbow) for (const [u, v, period, delay] of greenhouseDrips) {
    const x = (bowl.bx0 + (bowl.bx1 - bowl.bx0) * u) / sx;
    const rimY = (bowl.by0 + (bowl.by1 - bowl.by0) * v) / sy;
    const top = 28;
    const phase = (seconds / period + delay) % 1;
    const fall = Math.min(1, Math.max(0, (phase - .25) / .55));
    const art = layerImages['greenhouse/ambient/drop-' + (phase < .2 ? 'a' : 'b')];
    if (art && phase < .8) {
      const w = 4.8, h = w * art.naturalHeight / art.naturalWidth;
      const y = top + (rimY - top) * fall * fall;
      ctx.drawImage(art, x - w / 2, y - h, w, h);
    } else if (phase >= .8) {
      const spread = (phase - .8) * 5;
      ctx.beginPath();
      ctx.ellipse(x, rimY, 1 + 6 * spread, .6 + 2 * spread, 0, 0, TAU);
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = 'rgba(222,244,242,' + (1 - spread) + ')';
      ctx.stroke();
    }
  }

  const cat = sc.steamCat;
  if (cat) {
    const art = layerImages['greenhouse/ambient/steam-' + (Math.sin(seconds * 3) < 0 ? 'b' : 'a')];
    if (art) {
      const w = (cat.bx1 - cat.bx0) / sx * .4, h = w * art.naturalHeight / art.naturalWidth;
      const x = (cat.bx0 + (cat.bx1 - cat.bx0) * .76) / sx;
      const y = (cat.by0 + (cat.by1 - cat.by0) * .46) / sy;
      ctx.globalAlpha = .8;
      ctx.drawImage(art, x - w / 2 + .55 * Math.sin(seconds * 2), y - h, w, h);
    }
  }
  ctx.restore();
}

/* 등대 언덕 저녁: 덤불 셋 둘레를 반딧불이가 천천히 맴돌며 불빛을 깜빡인다(R10). 자리는 600×400 도면 기준 */
const lighthouseFireflies = [[520, 300, 11, 0], [228, 196, 9, 2.1], [470, 205, 10, 4.3]];
function drawLighthouseFireflies(ctx, sc, frame) {
  const a = layerImages['lighthouse/ambient/firefly-a'], b = layerImages['lighthouse/ambient/firefly-b'];
  if (!a || !b) return;
  const t = leafMotion.matches ? 0 : frame * .04;
  ctx.save(); ctx.scale(sc.W / 600, sc.H / 400);
  for (const [x, y, r, d] of lighthouseFireflies) {
    const p = t * .5 + d, glow = Math.sin(t * 2.3 + d * 3) > 0;
    const art = glow ? b : a, w = 6, h = w * art.naturalHeight / art.naturalWidth;
    ctx.globalAlpha = glow ? 1 : .8;
    ctx.drawImage(art, x + r * Math.cos(p) - w / 2, y - 8 + r * .45 * Math.sin(p * 1.7) - h / 2, w, h);
  }
  ctx.restore();
}
/* 꽃 찻집 지붕에서 장미 꽃잎이 하나씩 팔랑 떨어진다(R10). 앞면(a)과 옆면(b)을 번갈아 그려 뒤집히는 것처럼 보인다 */
function drawTeaPetals(ctx, shop, frame) {
  const a = layerImages['picnic/ambient/petal-a'], b = layerImages['picnic/ambient/petal-b'];
  if (!a || !b || frame < 0) return;
  const t = leafMotion.matches ? 0 : frame * .04, w = (shop.bx1 - shop.bx0), h = (shop.by1 - shop.by0);
  for (let i = 0; i < 4; i++) {
    const life = (t * .18 + i / 4) % 1, x = shop.bx0 + w * (.2 + .6 * ((i * .37) % 1)) + Math.sin(life * 9 + i) * w * .06;
    const y = shop.by0 + h * (.15 + .8 * life), size = w * .035;
    ctx.save(); ctx.globalAlpha = Math.min(1, (1 - life) * 3);
    ctx.translate(x, y); ctx.rotate(Math.sin(life * 7 + i) * .6);
    ctx.drawImage(Math.sin(life * 14 + i) > 0 ? a : b, -size / 2, -size / 2, size, size);
    ctx.restore();
  }
}
/* ============================================================
   스테이지 배경 효과(pack.effects). 좌표·크기는 600×400 도면 기준, 크기는 가로 폭.
   type: fall(위에서 떨어짐) · rise(피어오르며 흐려짐) · spot(제자리 두 장 번갈아) · float(둥실 오르내림)
         drift(경로를 따라 흘러감) · wander(작은 원을 그리며 맴돌고 깜빡임)
   from: 다른 스테이지 그림을 빌릴 때 그 스테이지 ID. 부탁을 끝내면 celebrate 프레임이 화면 가득 쏟아진다.
   ============================================================ */
const fxHash = i => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
function fxArt(sc, fx, i) {
  return layerImages[sc.theme.id + '/ambient/' + fx.frames[i % fx.frames.length]];
}
function fxDraw(ctx, art, x, y, w, rot = 0, alpha = 1, flip = false) {
  if (!art || w <= 0 || alpha <= 0) return;
  const h = w * art.naturalHeight / art.naturalWidth;
  ctx.save(); ctx.globalAlpha = Math.min(1, alpha); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (flip) ctx.scale(-1, 1);
  ctx.drawImage(art, -w / 2, -h / 2, w, h); ctx.restore();
}
function fxFall(ctx, sc, fx, t, count = fx.count, speedMul = 1) {
  const [x0, y0, x1, y1] = fx.region || [0, -10, 600, 410];
  for (let i = 0; i < count; i++) {
    const seed = fxHash(i + (fx.seed || 0)), life = (t * (fx.speed || .05) * speedMul * (.7 + seed * .6) + seed) % 1;
    const x = x0 + fxHash(i * 7 + 3) * (x1 - x0) + Math.sin(t * .9 + i * 1.7) * (fx.sway ?? 10);
    const y = y0 + life * (y1 - y0), fade = Math.min(1, life * 6, (1 - life) * 6);
    const flip = Math.sin(t * 2.2 + i) > 0;
    fxDraw(ctx, fxArt(sc, fx, flip ? 1 : 0), x, y, fx.size * (.7 + seed * .6), Math.sin(t * 1.3 + i) * .6, fade * (fx.alpha ?? 1), flip);
  }
}
/* 벚꽃 강변. 그림 안의 고정점은 원본 비율로, 물길과 이동 거리는 600×400 기준으로 잡는다. */
function prepareRiverMotion(sc) {
  const find = name => {
    const art = layerImages[sc.theme.id + '/' + name];
    return art && sc.ents.find(e => e.art === art && !e.isDecor);
  };
  const bridge = find('stories/bridge-handoff');
  // 난간과 손은 배경에 고정한다. 숨쉬기나 기본 점프로 다리까지 들리지 않게 한다.
  if (bridge) bridge.alive = false;
  const sparrow = find('animals/seed-envelope-sparrow'), fiddle = find('animals/fiddler');
  const chorus = find('stories/raft-chorus'), fox = find('animals/tea-fox'), tea = find('props/tea-set');
  const taps = new Map([[bridge, 'lunch'], [sparrow, 'seeds'], [fiddle, 'song'], [chorus, 'reply'],
    [fox, 'tea'], [tea, 'tea']]);
  taps.delete(undefined);
  return { bridge, sparrow, fiddle, chorus, fox, tea, taps, frog: find('animals/spin-boat-frog'),
    floats: [find('animals/bucket-float'), find('animals/cork-raft'), find('animals/lilypad-snooze')] };
}

function startRiverReaction(sc, ent) {
  const river = sc.river, kind = river?.taps.get(ent);
  if (!kind) return false;
  const now = performance.now();
  // 연달아 눌러도 대사는 매번 보여 주되, 작은 동작은 한 번만 재생한다.
  if (!leafMotion.matches && (!river.action || now - river.action.start >= 1500)) river.action = { kind, start: now };
  return true;
}

function riverPoint(sc, e, u, v) {
  return [(e.bx0 + (e.flip ? 1 - u : u) * (e.bx1 - e.bx0)) * 600 / sc.W, (e.by0 + v * (e.by1 - e.by0)) * 400 / sc.H];
}

function drawRiverWater(ctx, sc, t) {
  const { frog, floats } = sc.river;
  // 작은 물보라가 정답 힌트처럼 점멸하지 않게 한 차례 젓고 긴 쉼을 둔다.
  const stroke = t % 4.8;
  if (frog && stroke < .7) {
    const left = stroke < .35, k = (stroke - (left ? 0 : .35)) / .35;
    const [x, y] = left ? riverPoint(sc, frog, .034, .854) : riverPoint(sc, frog, .982, .989);
    const wave = layerImages[sc.theme.id + '/ambient/splash-' + (left ? 'a' : 'b')];
    fxDraw(ctx, wave, x + (left ? -.8 : .8), y - .38, 6 + 2.6 * k, 0, .72 * Math.sin(Math.PI * k), left);
  }
  const cycle = t % 5.4, e = floats[Math.floor(cycle / 1.8)], k = (cycle % 1.8) / 1.2;
  if (!e || k >= 1) return;
  const [x, y] = riverPoint(sc, e, .5, .96);
  const r = (e.bx1 - e.bx0) / sc.W * 600 * .51 * (1 + .15 * k);
  // 잔물결 한쪽은 중간에 살짝 끊고 양옆에 가는 물빛을 짧게 남긴다.
  ctx.save(); ctx.translate(x, y - r * .065); ctx.scale(r, r * .19);
  ctx.globalAlpha = Math.sin(Math.PI * k) * .72;
  ctx.fillStyle = '#fffbe2';
  ctx.beginPath(); ctx.moveTo(-.98, .16);
  ctx.bezierCurveTo(-1.06, .66, -.64, 1.23, .22, .98);
  ctx.bezierCurveTo(-.3, 1, -.92, .82, -.98, .16);
  ctx.moveTo(.28, .95); ctx.quadraticCurveTo(.99, .8, .98, .04);
  ctx.quadraticCurveTo(.89, .60, .28, .95);
  ctx.moveTo(.71, 1.02); ctx.quadraticCurveTo(1.03, .9, 1.09, .46);
  ctx.quadraticCurveTo(.99, .77, .71, 1.02);
  ctx.fill(); ctx.restore();
}

// 꽃잎과 제비까지 동물 뒤에 그린다. 화면 캐시와 돋보기에서 같은 시각을 쓴다.
function drawRiverGround(ctx, sc, frame) {
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, sc.W, sc.H); ctx.clip();
  ctx.drawImage(sc.backdrop, 0, 0, sc.W, sc.H);
  if (frame >= 0 && !leafMotion.matches) {
    drawPicnicAir(ctx, sc, frame);
    ctx.scale(sc.W / 600, sc.H / 400);
    ctx.lineCap = 'round';
    drawRiverWater(ctx, sc, frame * .04);
    if (sc.river.action?.kind !== 'lunch') drawRiverReaction(ctx, sc, frame, false);
  }
  ctx.restore();
}

// 꽃잎 한 장만 찻잔과 도시락에 얹을 수 있도록 작은 곡선 두 개로 그린다.
function riverPetal(ctx, x, y, angle, size) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(size, size);
  ctx.beginPath(); ctx.moveTo(-.57, 0); ctx.bezierCurveTo(-.24, -.47, .2, -.48, .51, -.2);
  ctx.lineTo(.39, -.04); ctx.lineTo(.57, .05); ctx.bezierCurveTo(.23, .46, -.23, .34, -.57, 0);
  ctx.fillStyle = '#ffd1cc'; ctx.fill(); ctx.strokeStyle = '#ae5e55'; ctx.lineWidth = .08; ctx.stroke();
  ctx.restore();
}

function drawRiverLunch(ctx, sc, frame, k) {
  const e = sc.river.bridge;
  // 원화의 매듭과 토끼 손 사이를 따라 도시락 윤곽을 오린다. 손과 난간은 그대로 둔다.
  const box = sc.river.parcel ??= new Path2D('M104 181 L127 175 L158 175 L160 176 L177 176 L181 200 L175 210 L172 212 L161 218 L161 226 L114 226 L114 231 L94 231 L94 208 L103 208 Z');
  const scale = sc.W / 600, x = e.bx0 / scale, y = e.by0 / scale;
  const w = (e.bx1 - e.bx0) / scale, h = (e.by1 - e.by0) / scale;
  const reach = Math.sin(Math.PI * Math.min(1, k / .94)) ** 2;
  const dx = -8 * reach, dy = 14 * reach;
  ctx.save(); ctx.translate(x, y); ctx.scale(w / 370, h / 337);
  ctx.save(); ctx.clip(box);
  ctx.scale(370 / w, 337 / h); ctx.translate(-x, -y); ctx.scale(1 / scale, 1 / scale);
  drawRiverGround(ctx, sc, frame);
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(140, 171); ctx.lineTo(140 + dx, 184 + dy);
  ctx.strokeStyle = '#784326'; ctx.lineWidth = 6; ctx.stroke();
  ctx.strokeStyle = '#f4c471'; ctx.lineWidth = 3; ctx.stroke();
  ctx.save(); ctx.translate(dx, dy); ctx.clip(box);
  ctx.drawImage(e.art, 0, 0, 370, 337); ctx.restore();
  if (k > .33) {
    const u = (k - .33) / .67;
    ctx.globalAlpha = Math.sin(Math.PI * u);
    riverPetal(ctx, 172 + 6 * Math.sin(Math.PI * u), 173 + 39 * u, 2.7 * u, 14);
  }
  ctx.restore();
}

function drawRiverSeeds(ctx, sc, e, age) {
  const [x, y] = riverPoint(sc, e, .68, .75);
  for (let i = 0; i < 3; i++) {
    const u = (age - i * .08) / .49;
    if (u < 0 || u >= 1) continue;
    const fall = Math.min(1, u / .64), bounce = Math.max(0, (u - .64) / .36);
    ctx.save(); ctx.globalAlpha = Math.min(1, u * 10, (1 - u) * 7);
    ctx.translate(x + (9 - i * 1.65) * u, y + 2.4 * fall * fall - (1.25 + i * .33) * 4 * bounce * (1 - bounce));
    ctx.rotate(u * 4 + i); ctx.beginPath(); ctx.ellipse(0, 0, .68, .43, 0, 0, TAU);
    ctx.fillStyle = '#dc9950'; ctx.fill(); ctx.strokeStyle = '#70452f'; ctx.lineWidth = .23; ctx.stroke();
    ctx.restore();
  }
}

function riverNote(ctx, x, y, k, dir, tone, rise = 3.8) {
  if (k < 0 || k >= 1) return;
  ctx.save(); ctx.translate(x + dir * (1 + 4 * k), y - rise * k);
  ctx.scale(.8, .8); ctx.rotate(dir * (.2 - k * .34)); ctx.globalAlpha = Math.min(1, 6 * k, 3 * (1 - k));
  ctx.strokeStyle = ctx.fillStyle = tone;
  ctx.beginPath(); ctx.ellipse(0, 0, 1.15, .76, -.35, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(.87, -.24); ctx.lineTo(.87, -3.4); ctx.quadraticCurveTo(1.25, -2.6, 2.38, -2.3);
  ctx.lineWidth = .62; ctx.stroke(); ctx.restore();
}

function drawRiverSong(ctx, sc, age, reply) {
  const river = sc.river;
  if (!reply && river.fiddle) {
    const [x, y] = riverPoint(sc, river.fiddle, .90, .48);
    riverNote(ctx, x, y, age / .52, 1, '#864c39', 2.7);
    riverNote(ctx, x, y + .5, (age - .30) / .46, 1, '#91435b', 2.7);
  }
  if (!river.chorus || (!reply && !river.duetVisible)) return;
  const [x, y] = riverPoint(sc, river.chorus, .48, .005), beat = age - (reply ? 0 : .60);
  riverNote(ctx, x, y, beat / .47, -1, '#366557');
  riverNote(ctx, x + 9, y + .3, (beat - .23) / .47, 1, '#935233');
}

function drawRiverTea(ctx, sc, k, front) {
  const river = sc.river;
  if (front && river.tea) {
    const [x, y] = riverPoint(sc, river.tea, .22, .43);
    riverPetal(ctx, x + .49 * Math.cos(Math.PI * k), y, -.5 + Math.PI * k, 1.39);
  } else if (!front && river.fox) {
    const [x, y] = riverPoint(sc, river.fox, .9, .65);
    const sway = Math.sin(k * TAU), rise = 2 + 4.5 * k;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - 2 + sway, y - rise * .4, x + 1.7 + sway, y - rise * .62, x - 1 + sway, y - rise);
    ctx.lineWidth = .43; ctx.strokeStyle = '#fff8dc'; ctx.stroke();
  }
}

function drawRiverReaction(ctx, sc, frame, front) {
  const river = sc.river, action = river.action;
  if (!action || frame < 0 || leafMotion.matches) return;
  const age = (frame * 40 - action.start) / 1000;
  if (age < 0 || age >= 1.3) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (action.kind === 'lunch' && front && age < .9) drawRiverLunch(ctx, sc, frame, age / .9);
  if (action.kind === 'seeds' && !front && age < .65) drawRiverSeeds(ctx, sc, river.sparrow, age);
  if (!front && (action.kind === 'song' || action.kind === 'reply')) drawRiverSong(ctx, sc, age, action.kind === 'reply');
  if (action.kind === 'tea' && age < .8) {
    ctx.globalAlpha = Math.sin(Math.PI * age / .8);
    drawRiverTea(ctx, sc, age / .8, front);
  }
  ctx.restore();
}

function drawPackEffects(ctx, sc, frame) {
  const pack = stagePacks[sc.theme.id];
  if (!pack?.effects) return;
  const t = leafMotion.matches ? 0 : frame * .04;
  ctx.save(); ctx.scale(sc.W / 600, sc.H / 400);
  for (const fx of pack.effects) {
    if (fx.type === 'fall') fxFall(ctx, sc, fx, t);
    else if (fx.type === 'spot') {
      fx.spots.forEach(([x, y, w], i) => fxDraw(ctx, fxArt(sc, fx, Math.floor(t / (fx.period || .6) + i * .5) % 2), x, y, w || fx.size, 0, fx.alpha ?? 1));
    } else if (fx.type === 'float') {
      fx.spots.forEach(([x, y, w], i) => {
        const p = t * 2 * Math.PI / (fx.period || 6) + i * 2.1;
        fxDraw(ctx, fxArt(sc, fx, Math.sin(p * 3) > 0 ? 0 : 1), x + Math.sin(p * .5) * (fx.drift || 6), y + Math.sin(p) * (fx.amp || 6), w || fx.size);
      });
    } else if (fx.type === 'rise') {
      fx.spots.forEach(([x, y, w], i) => {
        for (let k = 0; k < 3; k++) {
          const life = (t / (fx.period || 3) + k / 3 + i * .37) % 1;
          fxDraw(ctx, fxArt(sc, fx, k), x + Math.sin(life * 4 + i) * 4, y - life * (fx.height || 30), (w || fx.size) * (.6 + life * .8), 0, (1 - life) * Math.min(1, life * 5) * (fx.alpha ?? .9));
        }
      });
    } else if (fx.type === 'drift') {
      const path = fx.path, n = path.length - 1;
      for (let i = 0; i < fx.count; i++) {
        const u = ((t / (fx.period || 30) + i / fx.count) % 1) * n, k = Math.min(n - 1, Math.floor(u)), f = u - k;
        const x = path[k][0] + (path[k + 1][0] - path[k][0]) * f, y = path[k][1] + (path[k + 1][1] - path[k][1]) * f + Math.sin(t * 1.5 + i) * 1.5;
        fxDraw(ctx, fxArt(sc, fx, Math.sin(t * 1.1 + i) > 0 ? 0 : 1), x, y, fx.size, Math.sin(t * .7 + i) * .3, Math.min(1, f * 4 + (k ? 1 : 0), (n - u) * 2));
      }
    } else if (fx.type === 'wander') {
      fx.spots.forEach(([cx, cy, r], i) => {
        const p = t * (.4 + fxHash(i) * .4) + i * 2.3, glow = Math.sin(t * 2.3 + i * 3) > 0;
        fxDraw(ctx, fxArt(sc, fx, glow ? 1 : 0), cx + Math.cos(p) * r, cy + Math.sin(p * 1.6) * r * .5, fx.size, 0, glow ? 1 : .75);
      });
    }
  }
  /* 부탁을 끝낸 순간: 그 스테이지 축하 프레임이 5초 동안 화면 가득 쏟아진다 */
  const cel = pack.celebrate, since = sc.celebrateAt ? (performance.now() - sc.celebrateAt) / 1000 : 99;
  if (cel && since < 5) {
    ctx.globalAlpha = Math.min(1, (5 - since) / 1.2);
    fxFall(ctx, sc, { frames: cel, size: 10, speed: .2, region: [0, -20, 600, 420], sway: 18, seed: 50 }, since * 25, 46, 1);
    ctx.globalAlpha = 1;
  }
  if (sc.aurora) drawAurora(ctx, t);
  ctx.restore();
}
/* 산장 온천 마무리: 세 부탁을 모두 끝내면 밤하늘에 초록·분홍 오로라 커튼이 천천히 일렁인다 */
function drawAurora(ctx, t) {
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const bands = [['rgba(120, 230, 170, .5)', 18, 0], ['rgba(170, 140, 230, .34)', 34, 1.7], ['rgba(250, 170, 200, .24)', 50, 3.1]];
  for (const [color, base, ph] of bands) {
    const g = ctx.createLinearGradient(0, 0, 0, base + 40);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.55, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0);
    for (let x = 0; x <= 600; x += 20) ctx.lineTo(x, base + Math.sin(x * .018 + t * .35 + ph) * 12 + Math.sin(x * .05 + t * .8) * 4);
    for (let x = 600; x >= 0; x -= 20) ctx.lineTo(x, base + 34 + Math.sin(x * .014 + t * .3 + ph) * 10);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawPicnicAir(ctx, scene, frame) {
  if (frame < 0) return;
  if (!leafMotion.matches && flyingGuests[scene.theme.id]) {
    // 두 장은 몸통과 접점이 같아 진행 방향을 바꾸어도 날개만 움직인다.
    const tick = frame - (scene.flightStart ??= frame);
    const phase = tick % 375;
    if (phase < 190) {
      const reverse = Math.floor(tick / 375) % 2 === 1;
      const pose = Math.floor(tick / 4) % 2 ? 'b' : 'a';
      const art = layerImages[scene.theme.id + '/ambient/' + flyingGuests[scene.theme.id] + '-' + pose];
      if (art) {
        const u = phase / 189, width = scene.W * .038;
        const x = (reverse ? 1.04 - 1.08 * u : -.04 + 1.08 * u) * scene.W;
        const y = (.15 + .035 * Math.sin(u * 7) + .008 * Math.sin(u * 21)) * scene.H;
        const h = width * art.naturalHeight / art.naturalWidth;
        ctx.save(); ctx.translate(x, y); if (reverse) ctx.scale(-1, 1);
        ctx.drawImage(art, -width / 2, -h / 2, width, h); ctx.restore();
      }
    }
  }
  if (stagePacks[scene.theme.id]) { drawPackEffects(ctx, scene, frame); return; }
  if (scene.theme.id === 'greenhouse') {
    drawGreenhouseAir(ctx, scene, frame);
    return;
  }
  if (scene.theme.id === 'lighthouse') {
    const t = leafMotion.matches ? 0 : frame * .04;
    const phase = t * 2 * Math.PI / 9;
    const art = layerImages['lighthouse/ambient/tern-' + (Math.sin(t * 17) < 0 ? 'down' : 'up')];
    if (!art) return;
    const x = (45 + 29 * Math.sin(phase)) * scene.W / 600;
    const y = (210 - 8 * Math.cos(phase) + 1.4 * Math.sin(phase * 3)) * scene.H / 400;
    const width = scene.W * .032, height = width * art.naturalHeight / art.naturalWidth;
    ctx.save(); ctx.translate(x, y);
    if (Math.cos(phase) < 0) ctx.scale(-1, 1);
    ctx.drawImage(art, -width / 2, -height / 2, width, height); ctx.restore();
    drawLighthouseFireflies(ctx, scene, frame);
    return;
  }
  if (!leafMotion.matches) {
    drawBandNotes(ctx, scene, frame);
    drawSoapBubbles(ctx, scene, frame);
    drawOrchardButterfly(ctx, scene, frame);
    for (const [i, shop] of (scene.teaShops || []).entries()) drawTeaSteam(ctx, shop, frame * .04 + i * 1.7);
    const light = scene.oakLight ??= makeOakLight(scene);
    ctx.save();
    light.masks.forEach((mask, i) => {
      const phase = frame * .04 * (.82 + i * .16) + i * 2.7;
      ctx.globalAlpha = .12 + .105 * Math.sin(phase);
      ctx.drawImage(mask, light.x, light.y, light.w, light.h);
    });
    ctx.restore();
  }
  if (scene.teaShops?.length) drawTeaBee(ctx, scene.teaShops[0], leafMotion.matches ? 0 : frame);
  if (scene.appleTrees?.length) drawAppleLeaves(ctx, scene, frame);
  if (scene.teaShops?.length) drawTeaPetals(ctx, scene.teaShops[0], frame);
}

// 부탁마다 정해 둔 손님만 세운다. 돗자리로 옮긴 친구가 있으면 정해 둔 순서대로 빈자리를 채운다.
function placePlannedGuests(sc, plans) {
  const theme = sc.theme, plan = plans[theme.requestId];
  if (!plan) return;
  const cast = new Map(theme.cast.map(def => [def.id, def]));
  const reserves = plan.reserves.filter(id => cast.has(id));
  for (const seat of plan.seats) {
    const def = cast.get(seat.id) || cast.get(reserves.shift());
    if (!def) continue;
    const ent = addImageLayer(sc, 'targets/' + def.id, seat.x * sc.W / 600, seat.y * sc.H / 400, seat.size * sc.H / 400);
    if (!ent) continue;
    ent.tid = def.id;
    ent.isTarget = true;
    ent.flip = !!seat.flip;
    const crouch = theme.crouch?.[def.id];
    if (crouch && !seat.inside) {
      ent.standArt = ent.art;
      ent.art = crouch.art;
      ent.hitTop = ent.by0 + crouch.top * (ent.by1 - ent.by0);
    }
    sc.targets.push({ id: def.id, name: def.name, desc: def.desc, def, ent, inside: seat.inside, found: false, foundAt: 0 });
  }
}

// 손님을 놓기 전에 앞사람이 가릴 면적과 손님이 가릴 기존 그림을 함께 확인한다.
// 판을 열 때 원화를 다시 읽지 않도록 머리와 몸의 안쪽 사각형으로 비교한다.
function guestSeatScore(sc, occupants, def, px, py, crouch, skill) {
  const scale = sc.H / 400, x = px * scale, foot = py * scale;
  const img = layerImages[sc.theme.id + '/targets/' + def.id];
  const standing = (def.kind === 'char' ? figureHeight(py) : 9) * scale;
  const h = standing * (crouch?.ratio || 1);
  const w = standing * (img ? (img.sourceWidth || img.naturalWidth) / (img.sourceHeight || img.naturalHeight) : .8);
  if (x < w / 2 || x + w / 2 > sc.W || foot < h || foot > sc.H) return Infinity;
  let hidden = 0, covers = 0;
  for (const e of occupants) {
    const ew = e.bx1 - e.bx0, eh = e.by1 - e.by0;
    const dx = Math.min(e.bx1 - ew * .12, x + w * .38) - Math.max(e.bx0 + ew * .12, x - w * .38);
    const dy = Math.min(foot, e.by1) - Math.max(foot - h * .94, e.by0 + eh * .06);
    if (dx <= 0 || dy <= 0) continue;
    const overlap = dx * dy / (.76 * .94);
    const depth = e.y + ((e.editObject || e.landmark)?.depthOffset || 0) * scale;
    if (depth > foot) hidden += overlap / (w * h);
    else covers += overlap / (ew * eh) * (e.isTarget || e.isStory || e.isDecor ? 2 : 1);
  }
  let face = 0;
  for (const part of [.35, .65, .8]) {
    if (behindScenery(sc, foot, x, foot - h * part)) face++;
  }
  hidden += face / 3;
  // 친해질수록 조금 더 숨되, 눈과 행동을 알아볼 만큼은 드러낸다.
  return Math.abs(hidden - skill * .16) + covers * 1.4 + Math.max(0, hidden - .38) * 5
    + Math.max(0, covers - .22) * 6;
}

function buildScene(theme, seed, zones = storyZonesByStage[theme.id], look = picnicLookDefault) {
  const sc = new Scene(theme, seed);
  if (sceneImages[theme.id]) {
    sc.backdrop = sceneImages[theme.id];
    const zoned = !!zones;
    sc.W = zoned ? theme.W : sc.backdrop.width;
    sc.H = zoned ? theme.H : sc.backdrop.height;
    sc.scenery = sceneryLayers(sc);
    if (theme.id === 'lighthouse') sc.look = { ...picnicLookDefault, animalShadow: 76, propShadow: 63 };
    if (theme.id === 'greenhouse') sc.look = { ...picnicLookDefault, animalShadow: 72, propShadow: 58 };
    if (stagePacks[theme.id]?.look) sc.look = { ...picnicLookDefault, ...stagePacks[theme.id].look };
    if (theme.id === 'picnic') {
      sc.look = look;
      const backdropTrees = picnicStoryZones.flatMap(z => z.landmarks.filter(tree => tree.paintedInBackdrop));
      for (const zone of zones) for (const item of zone.landmarks) {
        const ent = addImageLayer(sc, 'props/' + item.prop, item.x * sc.W / 600, item.y * sc.H / 400, item.size * sc.H / 400);
        if (ent) {
          ent.landmark = item; ent.zone = zone; ent.isShadowProp = true;
          // 원화 속 나무 자리는 편집과 낙엽의 기준으로만 사용한다.
          const preset = backdropTrees.find(tree => tree.prop === item.prop &&
            tree.x === item.x && tree.y === item.y && tree.size === item.size);
          ent.paintedInBackdrop = !!preset;
          if (preset && item.depthOffset) {
            const layer = sc.scenery.findLast(layer => layer.foot === preset.sceneryFoot);
            if (layer) layer.depth = (layer.foot + item.depthOffset) * sc.H / 400;
          }
        }
      }
    }
    if (zoned) {
      for (const zone of zones) for (const obj of zone.objects || picnicObjects(zone)) {
        const ent = addImageLayer(sc, obj.art, obj.x * sc.W / 600, obj.y * sc.H / 400, obj.size * sc.H / 400);
        if (ent) {
          ent.editObject = obj; ent.zone = zone; ent.isShadowProp = obj.art.startsWith('props/');
          if (obj.flip) ent.flip = true;
          if (theme.id === 'lighthouse' && obj.art === 'props/blue-napkin') sc.windNapkin = ent;
          if (theme.id === 'lighthouse' && obj.art === 'props/laundry-line' && layerImages['lighthouse/props/laundry-line-b']) ent.frames = [ent.art, layerImages['lighthouse/props/laundry-line-b']];
          if (theme.id === 'greenhouse' && obj.art === 'props/catch-bowls') sc.catchBowls = ent;
          if (theme.id === 'greenhouse' && obj.art === 'animals/steam-cat') sc.steamCat = ent;
        }
      }
      if (sc.windNapkin) fitWindNapkin(sc);
      // 내 피크닉 자리: 부탁 선물과 초대한 손님 (game.js 가 theme.decor 로 넘긴다)
      for (const d of theme.decor || []) {
        const height = d.guest ? figureHeight(d.y) * (d.size || 1) : d.size;
        const ent = addImageLayer(sc, d.art, d.x * sc.W / 600, d.y * sc.H / 400, height * sc.H / 400);
        if (!ent) continue;
        ent.isDecor = true;
        if (d.guest) ent.tid = d.guest;
        else { ent.editObject = { id: 'decor:' + d.art, art: d.art, x: d.x, y: d.y, size: d.size }; ent.isShadowProp = true; }
      }
    }
    const layers = zoned ? [] : sceneLayers[theme.id] || [];
    for (const [name, anchorX, anchorY, size] of layers) {
      const x = anchorX * sc.W / 600, y = anchorY * sc.H / 400;
      const height = name.startsWith('props/') ? size : figureHeight(anchorY) * size;
      addImageLayer(sc, name, x, y, height * sc.H / 400);
    }
    const occupied = new Set();
    sc.stories = [];
    for (const { image, x, y, scale, zone, caption, chapter, layout } of sceneStories(theme.id, zones)) {
      const height = layout?.size ?? figureHeight(y) * scale;
      const ent = addImageLayer(sc, 'stories/' + image, x * sc.W / 600, y * sc.H / 400, height * sc.H / 400);
      if (ent) {
        ent.isStory = true;
        sc.stories.push({ ent, zone, caption, chapter, seen: false });
        if (layout) { ent.editObject = layout; ent.zone = zone; }
        // Reserve the original story spots even when a custom layout moves the artwork.
        if (!layout || layout.baseX != null) occupied.add((layout?.baseX ?? x) + ',' + (layout?.baseY ?? y));
      }
    }
    const plans = stagePacks[theme.id]?.guestPlan;
    if (plans) {
      placePlannedGuests(sc, plans);
    } else {
      const occupants = sc.ents.filter(e => e.art && !e.paintedInBackdrop);
      const pack = stagePacks[theme.id];
      const spots = sceneSpots[theme.id].concat(theme.hides || [], pack?.coverSpots || [])
        .filter(([x, y]) => !occupied.has(x + ',' + y) && !pack?.onAwning?.(x, y));
      const cast = shuffledCast(sc.rng, theme.cast);
      // 부탁 판은 숨는 손님 수(searchCount)와 물건 목록(items)을 테마 대신 정한다.
      const targets = cast.slice(0, theme.searchCount ?? SEARCH_CAST_COUNT).concat(theme.items.map(id => ITEMS[id]));
      const visitors = cast.filter(def => !targets.includes(def)).slice(0, 6);
      for (const def of targets.concat(visitors)) {
        const start = Math.floor(sc.rng() * spots.length);
        let pick = start, best = Infinity;
        // hideBase: 그 스테이지 손님이 처음부터 갖는 숨는 솜씨. 빈 땅이 많아 손님이 다 보이던 스테이지는 1(한 부분은 가려진 자리)
        // hideBase 가 0~1 사이면 그 비율만큼의 손님만(판마다 무작위로) 한 부분이 가려진 자리를 고른다.
        const base = (theme.hideBase || 0) >= 1 || sc.rng() < (theme.hideBase || 0) ? 1 : 0;
        const skill = targets.includes(def) ? Math.max(base, theme.hideSkill?.[def.id] || 0) : 0;
        // 단짝은 웅크린 그림(theme.crouch, R65)으로 숨는다. 몸이 낮아진 만큼 낮은 높이로 가려짐을 따져야 완전히 묻히지 않는다
        const crouch = skill === 2 && def.kind === 'char' ? theme.crouch?.[def.id] : null;
        for (let n = 0; n < spots.length; n++) {
          const i = (start + n) % spots.length, [px, py] = spots[i];
          const cost = guestSeatScore(sc, occupants, def, px, py, crouch, skill);
          if (cost < best) { best = cost; pick = i; }
          if (best < .06) break;
        }
        // 붐비는 구역에서는 원래 후보의 반 발짝 옆까지 살핀다. 고정 배치는 건드리지 않는다.
        let [x, y] = spots[pick];
        if (best > .35) {
          for (const [i, [sx, sy]] of spots.entries()) {
            for (const [dx, dy] of [[-8, 0], [8, 0], [0, -7], [0, 7], [-6, 5], [6, 5], [-6, -5], [6, -5]]) {
              const px = sx + dx, py = sy + dy;
              if (pack?.onAwning?.(px, py)) continue;
              const cost = guestSeatScore(sc, occupants, def, px, py, crouch, skill) + .1;
              if (cost < best) { best = cost; x = px; y = py; pick = i; }
            }
          }
        }
        spots.splice(pick, 1);
        // 고른 자리 바로 옆 후보(구경꾼 뒤 두 자리, 가까운 숨는 자리)는 빼서 찾을 손님 둘이 한 자리에 겹치지 않게 한다.
        const nearSpots = spots.filter(([sx, sy]) => Math.hypot(sx - x, (sy - y) * 1.4) < 26);
        if (spots.length - nearSpots.length >= 12) for (const s of nearSpots) spots.splice(spots.indexOf(s), 1);
        const charHeight = figureHeight(y) * sc.H / 400;
        const box = targetBox(def.id);
        const s = def.kind === 'char' ? charHeight / (box[3] - box[1]) : sc.W / 600 * (0.25 + 0.0007 * y);
        const ent = sc.addProp('sprite', x * sc.W / 600, y * sc.H / 400, {
          tid: def.id, isTarget: targets.includes(def), s, flip: def.kind === 'char' && sc.rng.chance(0.5),
        });
        const art = layerImages[theme.id + '/targets/' + def.id];
        if (art) {
          ent.isShadowProp = def.kind !== 'char';
          const size = Math.max(ent.bx1 - ent.bx0, ent.by1 - ent.by0, theme.id === 'picnic' ? (10 + 3 * y / 400) * sc.H / 400 : 0);
          const aw = art.sourceWidth || art.naturalWidth, ah = art.sourceHeight || art.naturalHeight;
          const ratio = def.kind === 'char' ? charHeight / ah : size / Math.max(aw, ah);
          ent.art = art;
          ent.bx0 = ent.x - aw * ratio / 2;
          ent.bx1 = ent.x + aw * ratio / 2;
          ent.by0 = ent.y - ah * ratio;
          ent.by1 = ent.y;
          occupants.push(ent);
          // 웅크린 그림은 서 있는 그림과 캔버스가 같아 상자는 그대로 두고 그림만 바꾼다. 찾으면 standArt 로 일어난다
          if (crouch && ent.isTarget) {
            ent.standArt = art; ent.art = crouch.art;
            ent.hitTop = ent.by0 + crouch.top * (ent.by1 - ent.by0);
          }
        }
        if (ent.isTarget) sc.targets.push({ id: def.id, name: def.name, desc: def.desc, def, ent, found: false, foundAt: 0 });
      }
    }
    if (theme.id === 'picnic') {
      // 발을 축으로 기울 때 원래 사각형 밖으로 나가는 머리와 소품까지 함께 다시 그린다.
      sc.wobblers = sc.ents.filter(e => GAG_OF[e.editObject?.art?.slice(8)] === 'wobble');
      for (const e of sc.wobblers) {
        const h = e.by1 - e.by0, halfWidth = (e.bx1 - e.bx0) / 2;
        const side = Math.ceil(.13 * h + .02 * halfWidth) + 2;
        const vertical = Math.ceil(.13 * halfWidth + .03 * h) + 2;
        e.wobbleBounds = { bx0: e.bx0 - side, bx1: e.bx1 + side,
          by0: e.by0 - vertical, by1: e.by1 + vertical };
      }
      sc.hammocks = sc.ents.filter(e => e.landmark?.prop === 'leaf-hammock' || e.editObject?.art === 'props/leaf-hammock');
      for (const bed of sc.hammocks) bed.isHammock = true;
      for (const rabbit of sc.ents.filter(e => e.editObject?.art === 'animals/hammock-nap')) {
        rabbit.restingOn = sc.hammocks.find(bed => rabbit.x >= bed.bx0 && rabbit.x <= bed.bx1 &&
          rabbit.y >= bed.by0 && rabbit.y <= bed.by1);
      }
      for (const e of sc.ents) {
        if (!e.art || e.isShadowProp || e.landmark) continue;
        const x = e.x * 600 / sc.W, y = e.y * 400 / sc.H;
        const distance = Math.hypot((x - 43) / 135, (y - 165) / 170);
        if (distance < 1) e.oakBrightness = 1 - .29 * Math.min(1, (1 - distance) * 2);
      }
    }
    for (const e of sc.ents) e.depth = e.y + ((e.editObject || e.landmark)?.depthOffset || 0) * sc.H / 400;
    sc.ents.sort((a, b) => a.depth - b.depth);
    const woodlandAnimals = theme.id === 'picnic' ? forestVisitors.map(({ visitor, x, y, radius }) => ({
      visitor, depth: 157 * sc.H / 400,
      bx0: (x - radius) * sc.W / 600, bx1: (x + radius) * sc.W / 600,
      by0: (y - radius) * sc.H / 400, by1: (y + radius) * sc.H / 400,
    })) : [];
    if (theme.id === 'picnic') {
      const seller = sc.ents.find(e => e.editObject?.id === 'animals/lemon-squeeze@321,-60');
      const jug = sc.ents.find(e => e.editObject?.id === 'props/washing-tub@339,-54');
      if (seller && jug) {
        seller.squeezesLemon = true;
        sc.lemonStand = { seller, jug,
          x0: Math.floor(Math.min(seller.bx0, jug.bx0)) - 2, x1: Math.ceil(Math.max(seller.bx1, jug.bx1)) + 2,
          y0: Math.floor(Math.min(seller.by0, jug.by0)) - 2, y1: Math.ceil(Math.max(seller.by1, jug.by1)) + 2 };
      }
      const instruments = new Set(['animals/walnut-drummer', 'animals/accordion-frog', 'animals/tuba-otter']);
      sc.band = sc.ents.filter(e => instruments.has(e.editObject?.art));
      const drummer = sc.band.find(e => e.editObject.id === 'animals/walnut-drummer@75,239')
        || sc.band.find(e => e.editObject.art === 'animals/walnut-drummer');
      for (const e of sc.band) {
        e.instrument = e.editObject.art;
        if (e.instrument === 'animals/walnut-drummer') continue;
        const w = e.bx1 - e.bx0, h = e.by1 - e.by0;
        if (drummer && drummer.x !== e.x) {
          e.flip = drummer.x < e.x;
          e.bandLean = .075;
        }
        const reach = e.instrument === 'animals/accordion-frog' ? accordionReach * w / e.art.naturalWidth : 0;
        // 발을 축으로 기울인 자세와 양쪽으로 펼쳐지는 악기를 모두 다시 그린다.
        const margin = Math.sin(e.bandLean || 0) * Math.max(h, w + reach);
        e.bandBounds = { bx0: e.bx0 - margin - (e.flip ? reach : 0), bx1: e.bx1 + margin + (e.flip ? 0 : reach),
          by0: e.by0 - margin, by1: e.by1 + margin };
      }
    }
    if (theme.id === 'blossom-river') sc.river = prepareRiverMotion(sc);
    sc.paintOrder = sc.scenery.concat(sc.ents, woodlandAnimals).sort((a, b) => a.depth - b.depth);
    return sc;
  }
  theme.build(sc);
  placeTargets(sc);
  addDecoys(sc);
  fillCrowd(sc);
  sc.flats.sort((a, b) => a.layer - b.layer);
  sc.ents.sort((a, b) => a.y - b.y);
  return sc;
}
