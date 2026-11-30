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
function figureHeight(y) { return 20 + 0.045 * y; }
const beachLayers = [
  ['people/gazebo-band', 110, 96, 1.04],
  ['people/terrace-guests', 169, 32, 0.81],
  ['people/walking-couple', 209, 91, 1],
  ['people/small-bather', 332, 43, 0.83],
  ['people/ball-player', 421, 55, 0.9],
  ['people/shell-seller', 186, 181, 1],
  ['people/pastry-seller', 99, 261, 1],
  ['people/family', 207, 147, 1],
  ['people/walking-boy', 237, 117, 0.92],
  ['people/dancing-girls', 356, 150, 0.93],
  ['people/castle-builders', 441, 157, 0.72],
  ['people/seated-reader', 321, 117, 0.75],
  ['people/hoop-boy', 285, 198, 0.92],
  ['people/deckchair-reader', 287, 144, 0.79],
  ['people/shell-collectors', 223, 231, 0.73],
  ['people/net-fisher', 483, 65, 0.9],
  ['people/wading-boy', 361, 35, 0.86],
  ['people/seated-woman', 490, 257, 0.74],
  ['people/picnic-couple', 533, 320, 0.78],
  ['people/shell-children', 449, 367, 0.66],
  ['people/striped-bather', 390, 49, 0.9],
  ['people/basket-carrier', 170, 205, 1],
  ['people/mother-child', 526, 191, 1],
  ['people/sand-digger', 384, 182, 0.73],
  ['props/shell-stall', 136, 195, 85],
  ['props/fish-stall', 552, 190, 85],
  ['props/pastry-cart', 43, 273, 83],
  ['props/toy-cart', 564, 273, 61],
  ['props/bathing-huts', 273, 83, 48],
  ['props/blue-parasol', 286, 139, 52],
  ['props/red-parasol', 383, 114, 47],
  ['props/sandcastle', 463, 123, 46],
  ['props/bicycle', 33, 187, 37],
  ['props/telescope-display', 67, 327, 61],
  ['props/ring-toss', 451, 234, 44],
  ['props/picnic-blanket', 525, 318, 25],
];
const sceneLayers = {
  picnic: [
    ...picnicStoryZones.flatMap(zone => (zone.scenery || []).map(([name, dx, dy, size]) =>
      [name, zone.x + dx, zone.y + dy, size])),
  ],
  beach: beachLayers,
  plaza: [
    ['people/brass-band', 201, 146, 1.1],
    ['people/circle-dancers', 392, 148, 1.13],
    ['people/hoop-boy', 261, 250, 0.92],
    ['people/flower-seller', 151, 347, 1.35],
    ['people/bench-couple', 272, 191, 1.12],
    ['people/balloon-seller', 150, 180, 1.65],
    ['people/painter', 119, 249, 1.23],
    ['people/puppet-audience', 471, 217, 1.6],
    ['people/baker', 403, 93, 1.48],
    ['people/market-couple', 142, 109, 1],
    ['people/basket-girl', 508, 350, 1],
    ['people/organ-grinder', 541, 241, 1.08],
    ['props/fruit-stall', 235, 100, 72],
    ['props/bakery-stall', 372, 94, 64],
    ['props/toy-stall', 526, 131, 76],
    ['props/puppet-theatre', 494, 208, 77],
    ['props/flower-cart', 102, 354, 97],
    ['props/painting-easels', 82, 244, 51],
    ['props/balloon-cart', 122, 185, 64],
    ['props/street-organ', 530, 246, 34],
    ['props/flower-buckets', 568, 367, 47],
    ['props/market-barrow', 455, 76, 29],
    ['props/park-bench', 270, 195, 30],
    ['props/toy-sailboat', 364, 203, 11],
  ],
  snow: [
    ['people/skating-pair', 417, 115, 1.02],
    ['people/solo-skater', 466, 95, 1],
    ['people/sled-child', 152, 294, 0.72],
    ['people/woodcutter', 507, 316, 0.9],
    ['people/snowball-thrower', 375, 238, 1],
    ['people/snowman-builders', 217, 244, 0.96],
    ['people/cocoa-vendor', 330, 199, 1.47],
    ['people/knitwear-seller', 96, 311, 1.48],
    ['people/winter-band', 518, 60, 1],
    ['people/bridge-couple', 197, 66, 1.15],
    ['people/scarf-family', 122, 227, 1],
    ['people/snowball-picker', 401, 251, 0.79],
    ['props/carousel', 134, 196, 94],
    ['props/cocoa-stall', 310, 213, 77],
    ['props/knitwear-stall', 54, 324, 85],
    ['props/ski-rack', 514, 226, 52],
    ['props/snowman', 222, 242, 46],
    ['props/wood-cart', 472, 332, 37],
    ['props/wooden-sled', 157, 301, 13],
    ['props/winter-bench', 162, 268, 35],
    ['props/pastry-stall', 406, 192, 57],
    ['props/birdhouse', 439, 317, 51],
    ['props/firewood-stack', 566, 318, 48],
    ['props/pastry-cart', 301, 82, 25],
  ],
  camp: [
    ['people/fisherman', 169, 95, 1.04],
    ['people/bridge-family', 76, 167, 1.13],
    ['people/picnic-family', 180, 216, 0.79],
    ['people/camp-cook', 253, 184, 1.13],
    ['people/kettle-tender', 319, 182, 1.12],
    ['people/archer', 524, 91, 1],
    ['people/botanist', 499, 192, 0.76],
    ['people/birdwatcher', 451, 180, 1],
    ['people/accordionist', 415, 66, 1],
    ['people/net-child', 143, 128, 0.79],
    ['people/woodcarver', 483, 308, 1.05],
    ['people/basket-girl', 559, 154, 1],
    ['props/ridge-tent', 208, 63, 44],
    ['props/dining-canopy', 356, 66, 61],
    ['props/bunting-tent', 352, 119, 54],
    ['props/cooking-tripods', 275, 184, 60],
    ['props/prep-table', 185, 173, 37],
    ['props/archery-target', 568, 88, 28],
    ['props/canoes', 75, 329, 58],
    ['props/telescope', 463, 178, 44],
    ['props/carving-table', 502, 320, 43],
    ['props/drying-rack', 557, 356, 42],
    ['props/picnic-blanket', 180, 220, 24],
    ['props/log-circle', 348, 279, 47],
  ],
};
const layerImages = {};
const storyLayers = {
  beach: [
    ['hat-flight', 369, 270, 1.38, '밀짚모자가 날아간다! 갈매기는 챙을 물고, 아이는 리본 끝을 쫓아요.'],
    ['bucket-crab', 116, 345, 0.78, '분명 여기 둔 양동이인데… 소라게가 새 집을 메고 걸어가요.'],
    ['crab-king', 261, 230, 0.78, '모래성 첫 입주자는 왕관 쓴 게! 성을 지은 아이도 알현을 기다려요.'],
  ],
  plaza: [
    ['bread-thief', 316, 247, 1, '빵집에서 가장 긴 바게트가 이동 중이에요. 네 발 달린 손님이 계산을 깜빡했네요!'],
    ['tuba-nest', 175, 171, 1.1, '튜바를 불려는데 짹짹! 오늘 첫 곡은 나팔 속 아기 새들의 합창이에요.'],
  ],
  snow: [
    ['carrot-snack', 281, 242, 0.93, '눈사람 코가 자꾸 짧아져요. 범인은 까치발을 든 토끼였어요!'],
    ['sled-puppy', 350, 319, 0.97, '썰매 개가 썰매에 올라탔어요. 뒤따라오는 아이에게 운전을 맡겼나 봐요.'],
  ],
  camp: [
    ['marshmallow', 240, 216, 0.79, '마시멜로를 한 번만 더 구우려 했는데… 너구리 시식단이 먼저 왔어요.'],
    ['boot-frog', 411, 275, 0.83, '등산화 한 짝이 개굴개굴 울어요. 뒤집으니 초록 손님이 폴짝!'],
  ],
};

function picnicObjects(zone) {
  return zone.scenery.map(([art, dx, dy, scale, savedId, depthOffset = 0]) => {
    const x = zone.x + dx, y = zone.y + dy;
    return { id: savedId || art + '@' + dx + ',' + dy, art, x, y, depthOffset, size: art.startsWith('animals/') ? figureHeight(y) * scale : scale };
  });
}

function* sceneStories(id, zones = picnicStoryZones) {
  if (id === 'picnic') {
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
  picnic: [[134,81],[171,69],[254,66],[299,62],[347,80],[373,54],[448,87],[494,131],[539,160],[398,117],[374,136],[254,121],[233,95],[172,120],[71,160],[155,178],[211,162],[245,207],[291,228],[337,203],[384,184],[417,209],[524,248],[496,313],[392,305],[319,333],[200,340],[170,228],[61,242],[293,279]],
  beach: [[78,111],[154,92],[217,89],[256,103],[328,118],[405,104],[509,121],[82,182],[217,169],[309,175],[360,157],[448,175],[582,202],[124,217],[261,230],[360,208],[441,243],[95,271],[170,301],[369,270],[486,307],[568,347],[416,356],[116,345]],
  plaza: [[99,112],[157,110],[279,108],[346,108],[457,96],[89,177],[175,171],[217,156],[305,153],[383,167],[449,163],[549,179],[148,250],[208,218],[235,252],[316,247],[413,237],[503,227],[559,253],[196,291],[248,349],[461,305],[478,353],[170,374]],
  snow: [[135,86],[226,81],[286,123],[360,80],[441,115],[509,138],[552,114],[81,203],[183,183],[223,177],[255,216],[363,205],[421,206],[478,226],[125,231],[205,253],[281,242],[349,258],[425,255],[510,250],[119,312],[195,337],[350,319],[445,344],[534,330]],
  camp: [[148,102],[240,121],[275,83],[310,119],[408,91],[489,97],[551,117],[153,174],[215,174],[272,185],[324,186],[361,173],[457,183],[520,179],[165,220],[240,216],[323,222],[424,226],[462,216],[551,243],[185,275],[300,275],[411,275],[456,313],[511,329],[212,327]],
};
function loadPicture(url) {
  return new Promise(resolve => {
    const im = new Image();
    im.onload = () => { im.ok = true; resolve(im); };
    im.onerror = () => resolve(im);
    im.src = url;
  });
}
/* 원화와 정원 장식을 한 번 합성해 가림 레이어와 돋보기가 같은 그림을 사용한다. */
async function loadSceneBackdrop(id, base) {
  const dir = base + 'assets/scenes/' + id + '/';
  const picture = loadPicture(dir + (id === 'picnic' ? 'background.jpg?v=picnic-seated' : 'background.jpg'));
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
async function loadSprites(done, base = '') {
  await Promise.all(playableThemes.map(async th => {
    const im = await loadSceneBackdrop(th.id, base);
    if (im.width) sceneImages[th.id] = im;
  }));
  await Promise.all(Object.entries(sceneLayers).flatMap(([id, layers]) => {
    if (!sceneImages[id]) return [];
    const names = new Set(layers.map(([name]) => name));
    if (id === 'picnic') {
      names.add('animals/rose-postmouse');
      for (const pose of ['sparrow-perch', 'sparrow-rise', 'sparrow-fall', 'blue-wing', 'gold-wing', 'ladybug']) names.add('ambient/' + pose);
      for (const zone of picnicStoryZones) for (const item of zone.landmarks) names.add('props/' + item.prop);
    }
    for (const event of sceneStories(id)) names.add('stories/' + event.image);
    const theme = THEMES.find(th => th.id === id);
    for (const def of theme.cast || CAST_LIST) names.add('targets/' + def.id);
    for (const tid of theme.items) names.add('targets/' + tid);
    return Array.from(names, async name => {
      const key = id + '/' + name;
      const im = await loadPicture(base + 'assets/scenes/' + key + '.png' + (id === 'picnic' ? '?v=picnic-nap-friends' : ''));
      if (im.ok) layerImages[key] = im;
    });
  }));
  done();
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
      const hit = stroke ** 2;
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
  for (const release of [14, 26]) {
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
function entMotion(e, frame) {
  if (leafMotion.matches || !entAlive(e)) return null;
  const age = e.pokeAt ? (performance.now() - e.pokeAt) / POKE_MS : 1;
  if (frame < 0 && age >= 1) return null;
  let sx = 1, sy = 1, hop = 0, tilt = 0;
  if (frame >= 0) {
    // 친구마다 박자와 빠르기가 조금씩 다르다
    const breath = Math.sin(frame * .04 * (1.5 + (e.bx0 * 7 % 10) / 14) + e.by0);
    sy += .013 * breath; sx -= .007 * breath;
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
function drawEnt(ctx, e, frame = -1) {
  if (e.art) {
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
    const art = e.squeezesLemon ? lemonPose(e.art, frame) : bandPose(e, frame);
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
  // Paint onto the ground before any sprites, including when drawing the magnifier.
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
    drawAmbientSprite(ctx, 'ladybug', 11, .5);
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
  if (frame < 0 || sc.theme.id !== 'picnic' || leafMotion.matches) return;
  if (sc.lemonStand) {
    const { x0, y0, x1, y1 } = sc.lemonStand;
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1-x0, y1-y0); ctx.clip();
    sc.paint(ctx, { x0, y0, x1, y1 }, frame); ctx.restore();
  }
  for (const e of [...(sc.hammocks || []), ...(sc.band || [])]) {
    const bounds = e.bandBounds || e;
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

Scene.prototype.paint = function (ctx, v, windFrame = -1) {
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, this.W, this.H); ctx.clip();
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (this.backdrop) {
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
    const bounds = e.bandBounds || e;
    if (bounds.bx1 < v.x0 || bounds.bx0 > v.x1 || bounds.by1 < v.y0 || bounds.by0 > v.y1) continue;
    if (e.path) paintScenery(ctx, this, e, windFrame, v);
    else if (e.visitor) paintForestVisitor(ctx, this, e, windFrame);
    else if (!e.paintedInBackdrop) drawEnt(ctx, e, windFrame);
  }
  ctx.restore();
};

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

const THEMES = [
  /* ------------------------------------------------ 해변 */
  {
    id: 'beach', name: '북적북적 해수욕장', sub: '파라솔 숲 사이 어딘가에', W: 2600, H: 1650, par: 360,
    minY: 30, cell: [46, 40], density: 0.44, spacing: 24, swatch: '#3bb8ea',
    items: ["chest", "slipper", "potion", "crown"],
    mode: {
      hats: ['straw', 'straw', 'cap', 'bucket', 'cap', 'swimcap'], items: ['icecream', 'balloon', 'drink', 'flag', 'icecream'], shades: 0.2,
      tweak(p, rng) {
        if (rng.chance(0.62)) {
          p.shoes = null; p.sleeve = 'short'; p.bottom = { type: 'swim', c: rng.pick(PAL.bright) };
          if (rng.chance(0.45)) p.top = { bare: true, c1: p.skin };
        } else if (rng.chance(0.5)) p.shoes = null;
      },
    },
    zone(sc, x, y) {
      const p = sc.g.pier;
      if (x > p.x0 + 8 && x < p.x1 - 8 && y > p.y0 + 12 && y < p.y1) return 'land';
      const s = sc.shore(x);
      if (y < s - 2) return 'water';
      return y < s + 10 ? 'none' : 'land';
    },
    person(sc, x, y, z) {
      const rng = sc.rng;
      if (z === 'water') {
        if (y < 28 || !rng.chance(0.36)) return null;
        const p = randPerson(rng, this.mode, { x, y, pose: 'swim', arms: rng.chance(0.45) ? 'cheer' : 'stand', item: null });
        p.acc = p.acc.filter(a => a !== 'backpack');
        if (rng.chance(0.3)) p.tube = rng.pick(PAL.bright);
        if (rng.chance(0.3)) p.hat = { type: 'swimcap', c1: rng.pick(PAL.bright) }; else if (p.hat && rng.chance(0.6)) p.hat = null;
        return p;
      }
      if (z !== 'land') return null;
      const pr = sc.g.pier, onPier = x > pr.x0 && x < pr.x1 && y < sc.shore(x);
      const p = randPerson(rng, this.mode, { x, y });
      if (onPier && rng.chance(0.45)) { p.pose = 'hold'; p.item = 'rod'; }
      else if (rng.chance(0.04)) p.acc.push('board');
      return p;
    },
    ground(ctx, sc) {
      const W = sc.W, H = sc.H;
      ctx.fillStyle = '#f7df9f'; ctx.fillRect(0, 0, W, H);
      paintBlobs(ctx, sc.g.dunes);
      shorePath(ctx, sc, 36); ctx.fillStyle = '#e6c682'; ctx.fill();
      shorePath(ctx, sc, 9); ctx.fillStyle = '#ffffff'; ctx.fill();
      const gr = ctx.createLinearGradient(0, 0, 0, H * 0.3);
      gr.addColorStop(0, '#1f86c9'); gr.addColorStop(0.6, '#35a9dc'); gr.addColorStop(1, '#74d6e8');
      shorePath(ctx, sc, 0); ctx.fillStyle = gr; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 2;
      for (const off of [-30, -78, -140]) {
        ctx.beginPath();
        for (let x = 0; x <= W + 24; x += 24) { const y = sc.shore(x + off * 1.5) + off; if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke();
      }
    },
    build(sc) {
      const W = sc.W, H = sc.H, rng = sc.rng, m = this.mode, g = sc.g, th = this;
      g.ph = rng.range(0, 6.28); const base = H * 0.25;
      sc.shore = x => base + 22 * Math.sin(x / 180 + g.ph) + 11 * Math.sin(x / 61 + g.ph * 2.3);
      g.dunes = blobs(rng, 26, W, base + 120, H, 90, 240, 26, 60, ['#f2d58d', '#fbe6ad']);
      const px = W * rng.range(0.56, 0.72);
      g.pier = { x0: px - 44, x1: px + 44, y0: base - 230, y1: base + 86 };
      sc.addFlat('pier', px, (g.pier.y0 + g.pier.y1) / 2, { w: 88, h: g.pier.y1 - g.pier.y0, r: 200 });

      /* 바다 */
      for (let i = 0; i < 6; i++) {
        const x = rng.range(80, W - 80), y = rng.range(52, base - 120);
        if (Math.abs(x - px) < 120 || sc.near(x, y, 170)) continue;
        sc.addProp('boat', x, y, { c1: rng.pick(PAL.bright), c3: rng.pick(PAL.bright), flip: rng.chance(0.5) });
      }
      for (let x = 60; x < W; x += rng.range(150, 230)) { if (Math.abs(x - px) > 70) sc.addProp('buoy', x, sc.shore(x) - rng.range(150, 175), {}); }
      sc.scatter(2, 200, (x, y) => sc.addProp('fin', x, y, { flip: rng.chance(0.5) }), { zone: 'water', y0: 34, y1: base - 90 });

      /* 아래쪽 가장자리의 줄무늬 오두막 */
      for (let x = rng.range(20, 90); x < W;) {
        const n = rng.int(2, 5);
        for (let i = 0; i < n && x < W; i++, x += 58) sc.addProp('hut', x, H + 34, { c1: rng.pick(PAL.bright), c2: rng.pick(['#e8453c', '#2f7fe0', '#7b4f2c', '#35b56a']), force: true });
        x += rng.range(140, 340);
      }
      /* 구조대 망루 */
      for (const fx of [rng.range(0.12, 0.3), rng.range(0.78, 0.9)]) {
        const x = W * fx, y = sc.shore(x) + rng.range(110, 150);
        sc.addProp('tower', x, y, {});
        sc.addPerson(randPerson(rng, m, { x: x - 2, y: y + 1, lift: 57, pose: 'hold', item: 'flag', itemC: '#e8453c', s: 1, shoes: null,
          hat: { type: 'cap', c1: '#e8453c', c2: '#ffffff' }, top: { c1: '#e8453c', c2: '#ffffff', pat: 'solid' }, bottom: { type: 'swim', c: '#e8453c' } }));
      }
      /* 배구 · 줄다리기 · 강강술래 · 아이스크림 줄 */
      sc.scatter(2, 420, (x, y) => {
        if (x < 160 || x > W - 160) return false;
        sc.addProp('net', x, y, {});
        for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) sc.addPerson(randPerson(rng, m, { x: x + sx * rng.range(22, 64), y: y + rng.range(-26, 30), pose: rng.pick(['cheer', 'wave', 'cheer']), flip: sx > 0 }));
        sc.addProp('ball', x + rng.range(-30, 30), y + 4, { lift: rng.range(58, 74), c1: '#ffd23f', c2: '#2f7fe0' });
      }, { y0: base + 200, y1: H - 170 });
      sc.scatter(1, 300, (x, y) => { if (x < 200 || x > W - 200) return false; sc.tug(x, y, 5, m); }, { y0: base + 160, y1: H - 140 });
      sc.scatter(1, 260, (x, y) => { if (x < 140 || x > W - 140) return false; sc.ring(x, y, 62, 30, 13, m); sc.addProp('castle', x, y + 4, { c1: '#e8453c', s: 1.2 }); }, { y0: base + 180, y1: H - 140 });
      sc.scatter(3, 300, (x, y) => {
        if (x > W - 330) return false;
        sc.addProp('icecart', x, y, { c1: rng.pick(['#ff9ec4', '#8fd8f0', '#ffd23f']) });
        sc.addPerson(randPerson(rng, m, { x: x - 4, y: y - 9, pose: 'hold', item: 'icecream', hat: { type: 'chef', c1: '#ffffff' }, s: 1 }));
        sc.queue(x + 46, y + 4, rng.int(6, 10), 19, m);
      }, { y0: base + 170, y1: H - 140 });
      sc.scatter(4, 200, (x, y) => sc.picnic(x, y, m), { y0: base + 120, y1: H - 90 });

      /* 파라솔 숲 */
      sc.scatter(11, 130, (x, y) => sc.addProp('palm', x, y, { flip: rng.chance(0.5) }), { y0: base + 90 });
      sc.scatter(Math.round(W * H / 88000), 92, (x, y) => sc.parasolSet(x, y, m), { y0: base + 70, y1: H - 70 });
      sc.scatter(26, 62, (x, y) => sc.sunbather(x, y, m), { y0: base + 60 });
      sc.scatter(12, 80, (x, y) => {
        sc.addProp('castle', x, y, { c1: rng.pick(PAL.bright) });
        sc.addPerson(randPerson(rng, m, { x: x + rng.pick([-32, 32]), y: y + 6, pose: 'sit', s: 0.82 }));
        if (rng.chance(0.6)) sc.addProp('pail', x + rng.range(-14, 14), y + 13, { c1: rng.pick(PAL.bright) });
      }, { y0: base + 50 });
      sc.scatter(5, 150, (x, y) => sc.addProp('boards', x, y, {}), { y0: base + 60 });
      sc.scatter(10, 90, (x, y) => sc.addProp('rock', x, y, { c1: rng.pick(['#9aa3b5', '#b3a48c', '#8d99ae']), s: rng.range(0.85, 1.3) }), { y0: base + 40 });
      sc.scatter(14, 90, (x, y) => sc.addProp('pile', x, y, { c1: '#f0cf80', c2: 'rgba(160,120,50,.45)', s: rng.range(0.9, 1.2) }), { y0: base + 60 });
      sc.scatter(14, 40, (x, y) => sc.addProp('crab', x, y, { flip: rng.chance(0.5) }), { y0: base + 10 });
      sc.scatter(13, 40, (x, y) => sc.addProp('ball', x, y, ballLook(rng)), { y0: base + 40 });

      /* 바닥 장식 */
      for (let i = 0; i < 120; i++) sc.addFlat('shell', rng.range(0, W), rng.range(base + 30, H), { c: rng.pick(['#ff9ec4', '#ffffff', '#f08a24', '#ffd9a8']), v: rng.chance(0.4), rot: rng.range(0, 6), r: 6, layer: 0 });
      for (let i = 0; i < 320; i++) sc.addFlat('dot', rng.range(0, W), rng.range(base + 30, H), { c: 'rgba(196,160,84,.5)', s: rng.range(1, 2.2), r: 3, layer: 0 });
      for (let i = 0; i < 100; i++) { const x = rng.range(0, W), y = rng.range(12, base - 40); if (th.zone(sc, x, y) === 'water') sc.addFlat('wave', x, y, { r: 10, layer: 0 }); }
    },
  },

  /* ------------------------------------------------ 광장 */
  {
    id: 'plaza', name: '시끌벅적 축제 광장', sub: '분수와 노점, 그리고 퍼레이드', W: 2800, H: 1800, par: 450,
    minY: 186, cell: [46, 40], density: 0.46, spacing: 24, swatch: '#ff6b5e',
    items: ["watch", "teacup", "bell", "book"],
    mode: { hats: ['cap', 'cap', 'straw', 'tophat', 'party', 'party', 'bucket', 'beanie'], items: ['balloon', 'balloon', 'icecream', 'flag', 'drink', 'umbrella'] },
    zone(sc, x, y) { return y > 184 ? 'land' : 'none'; },
    person(sc, x, y, z) { return z === 'land' ? randPerson(sc.rng, this.mode, { x, y }) : null; },
    ground(ctx, sc) {
      const W = sc.W, H = sc.H;
      ctx.fillStyle = '#ecdcbd'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#dccaa6'; ctx.fillRect(0, 0, W, 182);
      ctx.beginPath();
      for (let x = 0; x < W; x += 56) { ctx.moveTo(x, 182); ctx.lineTo(x, H); }
      for (let y = 182; y < H; y += 56) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.strokeStyle = 'rgba(150,120,80,.26)'; ctx.lineWidth = 1.2; ctx.stroke();
      const f = sc.g.fountain;
      for (const q of [[270, '#e2cfa8'], [205, '#f3e6c8'], [140, '#e2cfa8']]) {
        ell(ctx, f.x, f.y, q[0], q[0] * 0.42); ctx.fillStyle = q[1]; ctx.fill();
        ctx.strokeStyle = 'rgba(150,120,80,.4)'; ctx.lineWidth = 1.5; ctx.stroke();
      }
      for (const d of sc.g.grass) { ell(ctx, d.x, d.y, d.rx, d.ry); ctx.fillStyle = '#a9d873'; ctx.fill(); ctx.strokeStyle = '#7fb651'; ctx.lineWidth = 4; ctx.stroke(); }
      line(ctx, 0, 182, W, 182, 'rgba(42,33,54,.5)', 1.6);
    },
    build(sc) {
      const W = sc.W, H = sc.H, rng = sc.rng, m = this.mode, g = sc.g;
      /* 위쪽을 둘러싼 집들 */
      const HC = ['#ffd9a8', '#ffc9c2', '#c9e4f5', '#d9f0c2', '#fff3c4', '#e3d0f5', '#f7b9a0', '#b8e0d4'];
      const RC = ['#c0543d', '#8a5a33', '#5b6b8c', '#b0413e', '#3d6b5a', '#7a4f8a'];
      for (let x = rng.range(-20, 20); x < W + 40;) {
        const w = rng.int(44, 60), h = rng.int(104, 150); x += w;
        sc.addProp('house', x, rng.range(170, 176), { w, h, c1: rng.pick(HC), c2: rng.pick(RC), c3: rng.pick(['#7b4f2c', '#2f4a7a', '#35b56a', '#b0413e']),
          roof: rng.chance(0.3) ? 'flat' : 'gable', rows: Math.floor((h - 81) / 40) + 1, awn: rng.chance(0.45) ? rng.pick(PAL.bright) : null, force: true });
        x += w + rng.range(2, 8);
      }
      g.fountain = { x: W * rng.range(0.52, 0.62), y: H * rng.range(0.52, 0.6) };
      g.grass = [];
      for (let i = 0; i < 9 && g.grass.length < 6; i++) {
        const q = { x: rng.range(0.05, 0.95) * W, y: rng.range(0.3, 0.95) * H, rx: rng.range(120, 220), ry: rng.range(60, 100) };
        if (Math.hypot(q.x - g.fountain.x, (q.y - g.fountain.y) * 2) > 560) g.grass.push(q);
      }
      sc.addProp('fountain', g.fountain.x, g.fountain.y, {});
      sc.ring(g.fountain.x, g.fountain.y + 4, 156, 70, 26, m);

      /* 무대와 관객 */
      const sx = W * rng.range(0.16, 0.24), sy = H * rng.range(0.33, 0.38);
      sc.addProp('stage', sx, sy, { c1: rng.pick(['#3b3f7a', '#22577a', '#5a3d7a']) });
      ['guitar', 'mic', 'guitar', 'flag', 'mic'].forEach((it, i) => sc.addPerson(randPerson(rng, m, {
        x: sx - 96 + i * 48, y: sy + 1 + i * 0.01, lift: 36, pose: 'hold', item: it, s: 1.05,
        hat: rng.chance(0.6) ? { type: rng.pick(['tophat', 'party', 'crown']), c1: rng.pick(PAL.bright), c2: '#ffd23f' } : null })));
      sc.audience(sx - 160, sy + 34, 17, 5, 20, 17, m);

      /* 시장 골목 */
      const r0 = H * 0.3 + rng.range(-10, 20);
      for (let x = W * 0.42; x < W - 60; x += rng.range(104, 128)) sc.stallSet(x, r0, m);
      for (let x = 70; x < W * 0.5; x += rng.range(104, 128)) sc.stallSet(x, H * 0.88, m);

      /* 노천 카페 */
      const cx = W * rng.range(0.7, 0.78), cy = H * rng.range(0.74, 0.8);
      for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
        const x = cx + c * 96 + r * 30, y = cy + r * 84; if (x > W - 50) continue;
        sc.addProp('table', x, y, { c1: rng.pick(PAL.bright) });
        sc.addPerson(randPerson(rng, m, { x: x - 23, y: y + 3, lift: 8, pose: 'sit', flip: false }));
        if (rng.chance(0.8)) sc.addPerson(randPerson(rng, m, { x: x + 23, y: y + 4, lift: 8, pose: 'sit', flip: true }));
      }
      /* 퍼레이드 */
      const py = H * rng.range(0.68, 0.73), lead = W * rng.range(0.07, 0.13);
      for (let i = 0; i < 20; i++) {
        const x = lead + i * 27, y = py + Math.sin(i * 0.55) * 26; if (sc.blocked(x, y)) continue;
        const pose = i === 0 ? 'wave' : rng.pick(['hold', 'hold', 'wave', 'walk', 'cheer']), carry = pose === 'hold' || pose === 'wave';
        sc.addPerson(randPerson(rng, m, { x, y, flip: true, pose, item: carry ? rng.pick(['flag', 'balloon', 'flag']) : null,
          hat: { type: i === 0 ? 'tophat' : 'party', c1: rng.pick(PAL.bright), c2: '#ffd23f' } }));
      }
      sc.scatter(1, 260, (x, y) => { if (x < 200 || x > W - 200) return false; sc.tug(x, y, 5, m); }, { y0: H * 0.45, y1: H * 0.62 });
      sc.scatter(2, 300, (x, y) => {
        if (x > W - 300) return false;
        sc.addProp('icecart', x, y, { c1: rng.pick(['#ffd23f', '#8fd8f0']) });
        sc.addPerson(randPerson(rng, m, { x: x - 4, y: y - 9, pose: 'hold', item: 'icecream', hat: { type: 'chef', c1: '#ffffff' }, s: 1 }));
        sc.queue(x + 46, y + 4, rng.int(5, 9), 19, m);
      }, { y0: 300 });

      /* 나무 · 벤치 · 가로등 · 동상 */
      sc.scatter(20, 120, (x, y) => sc.addProp('tree', x, y, { c1: rng.pick(['#4fae4a', '#3f9d58', '#6bbf4a']), fruit: rng.chance(0.3) ? rng.pick(['#e8453c', '#ffd23f', '#ff9ec4']) : null, s: rng.range(0.9, 1.15) }), { y0: 280 });
      sc.scatter(16, 90, (x, y) => {
        sc.addProp('bench', x, y, {});
        if (rng.chance(0.6)) sc.addPerson(randPerson(rng, m, { x: x + rng.range(-10, 6), y: y + 0.5, lift: 10, pose: 'sit' }));
      }, { y0: 240 });
      sc.scatter(14, 130, (x, y) => sc.addProp('lamp', x, y, {}), { y0: 230 });
      sc.scatter(16, 80, (x, y) => sc.addProp('bush', x, y, { dot: rng.chance(0.5) ? rng.pick(['#e8453c', '#ffd23f', '#ff9ec4']) : null }), { y0: 230 });
      sc.scatter(8, 80, (x, y) => sc.addProp('crate', x, y, { fruit: rng.chance(0.5) ? rng.pick(['#e8453c', '#f08a24']) : null }), { y0: 230 });
      sc.scatter(3, 300, (x, y) => sc.addProp('statue', x, y, { pose: rng.pick(['wave', 'cheer', 'hold']), hat: rng.chance(0.5) ? { type: 'tophat', c1: '#aab2c2', c2: '#9aa3b5' } : null }), { y0: 300 });
      sc.scatter(12, 60, (x, y) => sc.addProp('balloon', x, y, { c1: rng.pick(PAL.bright) }), { y0: 230 });
      sc.scatter(5, 60, (x, y) => sc.addProp('balloon', x, y, { c1: '#ffd23f' }), { y0: 230 });

      for (let i = 0; i < 9; i++) sc.addFlat('manhole', rng.range(40, W - 40), rng.range(220, H - 20), { r: 12, layer: 0 });
      for (const d of g.grass) for (let i = 0; i < 26; i++) {
        const a = rng.range(0, TAU), k = Math.sqrt(rng()) * 0.9;
        sc.addFlat(rng.chance(0.6) ? 'flower' : 'tuft', d.x + Math.cos(a) * d.rx * k, d.y + Math.sin(a) * d.ry * k, { c: rng.chance(0.6) ? rng.pick(['#ffffff', '#ff9ec4', '#e8453c', '#ffd23f']) : '#6fa84a', r: 6, layer: 0 });
      }
      for (let i = 0; i < 160; i++) sc.addFlat('dot', rng.range(0, W), rng.range(190, H), { c: 'rgba(150,120,80,.3)', s: rng.range(1, 2), r: 3, layer: 0 });
    },
  },

  /* ------------------------------------------------ 눈 마을 */
  {
    id: 'snow', name: '꽁꽁 눈꽃 마을', sub: '얼음 연못과 눈싸움 한복판', W: 3000, H: 1900, par: 540,
    minY: 146, cell: [46, 40], density: 0.46, spacing: 24, swatch: '#9fd0e6',
    items: ["mitten", "wand", "key", "pouch"],
    mode: {
      hats: ['beanie'], items: ['snowball', 'snowball', 'drink', 'flag'],
      tweak(p, rng) {
        p.top.coat = true; if (rng.chance(0.75)) p.top.pat = 'solid';
        p.sleeve = 'long'; p.bottom = { type: 'pants', c: rng.pick(PAL.pants) }; p.shoes = rng.pick(['#3a3350', '#7b4f2c', '#5b6b8c']);
        if (rng.chance(0.55)) p.scarf = rng.pick(PAL.bright);
        if (rng.chance(0.68)) p.hat = { type: rng.pick(['beanie', 'beanie', 'beanie', 'earmuff']), c1: rng.pick(PAL.bright), c2: rng.pick(['#ffffff', '#ffd23f', '#3a3350']) };
        p.mitt = rng.pick(PAL.bright); p.acc = p.acc.filter(a => a !== 'sunglasses');
      },
    },
    zone(sc, x, y) {
      const p = sc.g.pond, dx = (x - p.x) / p.rx, dy = (y - p.y) / p.ry, d = dx * dx + dy * dy;
      if (d < 0.86) return 'ice';
      if (d < 1.12) return 'none';
      return y > 146 ? 'land' : 'none';
    },
    person(sc, x, y, z) {
      const rng = sc.rng;
      if (z === 'ice') return rng.chance(0.62) ? randPerson(rng, this.mode, { x, y, pose: rng.pick(['walk', 'walk', 'cheer', 'wave']) }) : null;
      if (z !== 'land') return null;
      const p = randPerson(rng, this.mode, { x, y });
      if (rng.chance(0.08)) { p.pose = 'ski'; p.item = null; }
      return p;
    },
    ground(ctx, sc) {
      ctx.fillStyle = '#f3f8fe'; ctx.fillRect(0, 0, sc.W, sc.H);
      paintBlobs(ctx, sc.g.drifts);
      const pt = sc.g.path; ctx.beginPath(); ctx.moveTo(pt[0][0], pt[0][1]);
      for (let i = 1; i < pt.length - 1; i++) ctx.quadraticCurveTo(pt[i][0], pt[i][1], (pt[i][0] + pt[i + 1][0]) / 2, (pt[i][1] + pt[i + 1][1]) / 2);
      ctx.lineTo(pt[pt.length - 1][0], pt[pt.length - 1][1]);
      ctx.strokeStyle = '#e6edf7'; ctx.lineWidth = 58; ctx.stroke(); ctx.strokeStyle = '#eef0ea'; ctx.lineWidth = 44; ctx.stroke();
      const p = sc.g.pond;
      ell(ctx, p.x, p.y, p.rx + 12, p.ry + 9); ctx.fillStyle = '#ffffff'; ctx.fill();
      ell(ctx, p.x, p.y, p.rx, p.ry); ctx.fillStyle = '#c5eaf6'; ctx.fill(); ctx.strokeStyle = '#9fd0e6'; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.6;
      for (const q of sc.g.scratch) { ctx.beginPath(); ctx.ellipse(p.x + q.x, p.y + q.y, q.r, q.r * 0.4, q.rot, q.a, q.a + 1.6); ctx.stroke(); }
    },
    build(sc) {
      const W = sc.W, H = sc.H, rng = sc.rng, m = this.mode, g = sc.g;
      g.pond = { x: W * rng.range(0.55, 0.66), y: H * rng.range(0.52, 0.6), rx: W * 0.125, ry: H * 0.1 };
      g.drifts = blobs(rng, 44, W, 100, H, 80, 230, 22, 56, ['#e6effa', '#e9f1fb', '#fbfdff']);
      g.path = [[-20, H * 0.82], [W * 0.2, H * 0.72], [W * 0.38, H * 0.84], [W * 0.6, H * 0.9], [W * 0.8, H * 0.76], [W + 20, H * 0.7]];
      g.scratch = []; for (let i = 0; i < 26; i++) g.scratch.push({ x: rng.range(-0.7, 0.7) * g.pond.rx, y: rng.range(-0.6, 0.6) * g.pond.ry, r: rng.range(18, 50), rot: rng.range(0, 3), a: rng.range(0, 6) });
      sc.forestBand(true);

      sc.scatter(6, 330, (x, y) => sc.addProp('cabin', x, y, { snow: true, flip: rng.chance(0.5) }), { y0: 260, y1: H - 80 });
      sc.scatter(3, 260, (x, y) => sc.addProp('igloo', x, y, {}), { y0: 240 });
      /* 눈싸움 */
      sc.scatter(2, 300, (x, y) => {
        if (x < 230 || x > W - 230) return false;
        for (const sx of [-1, 1]) {
          sc.addProp('fort', x + sx * 105, y, {});
          for (let i = 0; i < 4; i++) sc.addPerson(randPerson(rng, m, { x: x + sx * (120 + rng.range(0, 48)), y: y + rng.range(-22, 22), pose: rng.pick(['wave', 'wave', 'hold']), item: 'snowball', flip: sx > 0 }));
        }
        for (let i = 0; i < 6; i++) sc.addProp('snowball', x + rng.range(-84, 84), y + rng.range(-6, 6), { lift: rng.range(20, 54) });
      }, { y0: 280, y1: H - 100 });
      /* 모닥불 둘레 */
      sc.scatter(2, 300, (x, y) => { sc.addProp('fire', x, y, {}); sc.ring(x, y + 2, 58, 26, 9, m, { pose: 'sit' }); }, { y0: 300, y1: H - 80 });
      /* 핫초코 노점 */
      sc.scatter(2, 400, (x, y) => { if (x > W - 300 || !sc.stallSet(x, y, m)) return false; sc.queue(x + 60, y + 18, rng.int(5, 9), 19, m); }, { y0: 320 });
      /* 펭귄 손님 */
      for (let i = 0; i < 10; i++) {
        const a = rng.range(0, TAU), x = g.pond.x + Math.cos(a) * (g.pond.rx + rng.range(24, 64)), y = g.pond.y + Math.sin(a) * (g.pond.ry + rng.range(18, 42));
        if (!sc.near(x, y, 22)) sc.addProp('penguin', x, y, { flip: rng.chance(0.5) });
      }
      sc.scatter(10, 80, (x, y) => {
        const flip = rng.chance(0.5);
        sc.addProp('sled', x, y, { c1: rng.pick(PAL.bright), flip });
        if (rng.chance(0.75)) sc.addPerson(randPerson(rng, m, { x: x - (flip ? -2 : 2), y: y + 0.5, lift: 5, pose: 'sit', s: 0.85, flip }));
      });
      /* 눈사람들 — 목표와 헷갈리는 것 포함 */
      const looks = [{ hat: 'top', scarf: '#2f7fe0' }, { hat: 'top', scarf: '#35b56a' }, { hat: 'top' }, { hat: 'bucket', scarf: '#e8453c' }, { hat: 'bucket', scarf: '#e8453c' },
        { hat: 'beanie', scarf: '#e8453c', hatC: '#3a3350' }, { hat: 'bucket', scarf: '#ffd23f' }, { hat: 'beanie', hatC: '#e8453c' }, { scarf: '#e8453c' }, { hat: 'bucket' }];
      let li = 0;
      sc.scatter(16, 90, (x, y) => sc.addProp('snowman', x, y, Object.assign({ s: rng.range(0.95, 1.1) }, looks[li++ % looks.length])));
      sc.scatter(20, 100, (x, y) => sc.addProp('pile', x, y, { s: rng.range(0.9, 1.3) }));
      sc.scatter(36, 90, (x, y) => sc.addProp('pine', x, y, { snow: true, s: rng.range(0.85, 1.15) }));
      sc.scatter(10, 130, (x, y) => sc.addProp('lamp', x, y, {}));
      sc.scatter(10, 100, (x, y) => sc.addProp('bench', x, y, {}));
      sc.scatter(4, 200, (x, y) => sc.addProp('sign', x, y, {}));

      for (let i = 0; i < 240; i++) sc.addFlat('sparkle', rng.range(0, W), rng.range(140, H), { c: rng.chance(0.5) ? '#ffffff' : 'rgba(150,190,235,.75)', s: rng.range(2, 4), r: 5, layer: 0 });
      for (let i = 0; i < 30; i++) sc.addFlat('track', rng.range(60, W - 60), rng.range(180, H - 20), { b: rng.range(-14, 14), rot: rng.range(-0.5, 0.5), r: 70, layer: 0 });
    },
  },

  /* ------------------------------------------------ 캠핑 숲 */
  {
    id: 'camp', name: '와글와글 캠핑 숲', sub: '강줄기 따라 텐트가 빼곡', W: 3200, H: 2000, par: 630,
    minY: 146, cell: [46, 40], density: 0.46, spacing: 24, swatch: '#58b35a',
    items: ["apple", "mushroom", "acorn", "feather"],
    mode: { hats: ['cap', 'bucket', 'bucket', 'straw', 'beanie'], items: ['marsh', 'net', 'drink', 'flag', 'net'], packs: 0.24 },
    zone(sc, x, y) {
      const d = Math.abs(y - sc.river(x));
      for (const b of sc.g.bridges) if (Math.abs(x - b) < 34 && d < 92) return 'land';
      if (d < 58) return 'water';
      if (d < 76) return 'none';
      return y > 146 ? 'land' : 'none';
    },
    person(sc, x, y, z) {
      const rng = sc.rng;
      if (z === 'water') {
        if (!rng.chance(0.16)) return null;
        const p = randPerson(rng, this.mode, { x, y, pose: 'swim', arms: rng.chance(0.5) ? 'cheer' : 'stand', item: null });
        p.acc = p.acc.filter(a => a !== 'backpack'); if (rng.chance(0.4)) p.tube = rng.pick(PAL.bright);
        return p;
      }
      return z === 'land' ? randPerson(rng, this.mode, { x, y }) : null;
    },
    ground(ctx, sc) {
      const W = sc.W;
      ctx.fillStyle = '#a5d86f'; ctx.fillRect(0, 0, W, sc.H);
      paintBlobs(ctx, sc.g.patches);
      riverPath(ctx, sc, 74); ctx.fillStyle = '#dccb8e'; ctx.fill();
      riverPath(ctx, sc, 62); ctx.fillStyle = '#62c0ea'; ctx.fill(); ctx.strokeStyle = '#3f9fd0'; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 2; ctx.setLineDash([18, 30]);
      for (const off of [-32, 0, 30]) {
        ctx.lineDashOffset = off;
        ctx.beginPath(); for (let x = 0; x <= W + 30; x += 30) { const y = sc.river(x) + off; if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke();
      }
      ctx.setLineDash([]); ctx.lineDashOffset = 0;
    },
    build(sc) {
      const W = sc.W, H = sc.H, rng = sc.rng, m = this.mode, g = sc.g, th = this;
      g.ph = rng.range(0, 6.28);
      sc.river = x => H * 0.52 + H * 0.055 * Math.sin(x / W * 7.5 + g.ph) + H * 0.018 * Math.sin(x / W * 21 + g.ph * 2);
      g.bridges = [W * rng.range(0.22, 0.32), W * rng.range(0.66, 0.78)];
      g.patches = blobs(rng, 56, W, 0, H, 80, 240, 26, 64, ['#97cd61', '#b3e27d', '#9bd066']);
      for (const bx of g.bridges) sc.addFlat('bridge', bx, sc.river(bx), { w: 84, h: 172, r: 110 });
      sc.forestBand(false);

      /* 강 위 */
      for (let i = 0; i < 7; i++) {
        const x = rng.range(80, W - 80), y = sc.river(x) + rng.range(-26, 30), fl = rng.chance(0.5);
        if (g.bridges.some(b => Math.abs(b - x) < 120) || sc.near(x, y, 110)) continue;
        sc.addPerson(randPerson(rng, m, { x: x - 9, y: y - 0.6, pose: 'sit', flip: fl, s: 1 }));
        sc.addPerson(randPerson(rng, m, { x: x + 10, y: y - 0.5, pose: 'sit', flip: fl, s: 1 }));
        sc.addProp('canoe', x, y, { c1: rng.pick(PAL.bright) });
      }
      for (let i = 0; i < 18; i++) {
        const x = rng.range(30, W - 30), y = sc.river(x) + rng.range(-46, 46);
        if (th.zone(sc, x, y) === 'water' && !sc.blocked(x, y) && !sc.near(x, y, 30)) sc.addProp('duck', x, y, { c1: rng.chance(0.7) ? '#ffd23f' : '#ffffff', flip: rng.chance(0.5) });
      }
      for (let i = 0; i < 10; i++) {
        const x = rng.range(60, W - 60), y = sc.river(x) - 66;
        if (g.bridges.some(b => Math.abs(b - x) < 70) || sc.near(x, y, 40)) continue;
        sc.addPerson(randPerson(rng, m, { x, y, pose: 'hold', item: 'rod', flip: false }));
      }
      /* 푸드트럭 · 모닥불 · 줄다리기 · 소풍 */
      sc.scatter(3, 420, (x, y) => {
        if (x > W - 380) return false;
        sc.addProp('van', x, y, { c1: rng.pick(['#ff9ec4', '#8fd8f0', '#ffd23f', '#a7e0d0']) });
        sc.queue(x + 76, y + 6, rng.int(5, 9), 19, m);
      }, { y0: 260 });
      sc.scatter(9, 250, (x, y) => {
        sc.addProp('fire', x, y, {});
        const n = rng.int(5, 8);
        for (let i = 0; i < n; i++) {
          const a = i / n * TAU + 0.4;
          sc.addPerson(randPerson(rng, m, { x: x + Math.cos(a) * 56, y: y + 2 + Math.sin(a) * 25, pose: 'sit', item: rng.chance(0.6) ? 'marsh' : null, flip: Math.cos(a) > 0 }));
        }
        if (rng.chance(0.7)) sc.addProp('log', x + rng.pick([-1, 1]) * 88, y + rng.range(-4, 10), {});
      }, { y0: 240 });
      sc.scatter(1, 280, (x, y) => { if (x < 200 || x > W - 200) return false; sc.tug(x, y, 6, m); }, { y0: 260 });
      sc.scatter(7, 200, (x, y) => sc.picnic(x, y, m), { y0: 220 });
      sc.scatter(8, 200, (x, y) => {
        sc.addProp('ptable', x, y, {});
        sc.addPerson(randPerson(rng, m, { x: x - 13, y: y + 5, lift: 7, pose: 'sit', flip: false }));
        if (rng.chance(0.7)) sc.addPerson(randPerson(rng, m, { x: x + 14, y: y - 9, pose: 'stand' }));
      }, { y0: 220 });
      /* 텐트 마을 */
      sc.scatter(20, 150, (x, y) => {
        sc.addProp('tent', x, y, { c1: rng.pick(PAL.bright), c2: rng.pick(['#ffffff', '#ffd23f', '#f4efe2']), s: rng.range(0.95, 1.2) });
        if (rng.chance(0.5)) sc.addPerson(randPerson(rng, m, { x: x + rng.range(-46, 46), y: y + rng.range(8, 18), pose: rng.pick(['sit', 'stand', 'wave']) }));
      }, { y0: 230 });
      sc.scatter(30, 120, (x, y) => sc.addProp('tree', x, y, { c1: rng.pick(['#4fae4a', '#3f9d58', '#6bbf4a']), fruit: rng.chance(0.25) ? '#e8453c' : null, s: rng.range(0.9, 1.2) }));
      sc.scatter(18, 110, (x, y) => sc.addProp('pine', x, y, { s: rng.range(0.9, 1.15) }));
      sc.scatter(28, 80, (x, y) => sc.addProp('bush', x, y, { dot: rng.chance(0.4) ? rng.pick(['#e8453c', '#9a6be0', '#ffd23f']) : null, c1: rng.pick(['#58b35a', '#4a9e52']) }));
      sc.scatter(14, 80, (x, y) => sc.addProp('stump', x, y, {}));
      sc.scatter(12, 90, (x, y) => sc.addProp('rock', x, y, { s: rng.range(0.85, 1.3) }));
      sc.scatter(10, 120, (x, y) => sc.addProp('log', x, y, {}));
      sc.scatter(5, 200, (x, y) => sc.addProp('sign', x, y, {}));
      sc.scatter(26, 44, (x, y) => sc.addProp('mushroom', x, y, { c1: rng.chance(0.72) ? '#e8453c' : rng.pick(['#9a6be0', '#f08a24', '#19b5a5']), s: rng.range(0.9, 1.3) }));

      for (let i = 0; i < 560; i++) {
        const x = rng.range(0, W), y = rng.range(150, H);
        if (th.zone(sc, x, y) !== 'land') continue;
        if (i % 2) sc.addFlat('flower', x, y, { c: rng.pick(['#ffffff', '#ff9ec4', '#ffd23f', '#c9a8ff']), r: 6, layer: 0 });
        else sc.addFlat('tuft', x, y, { c: '#6fa84a', r: 7, layer: 0 });
      }
    },
  },
  {
    id: 'picnic', name: '꽃송이 동물 피크닉', sub: '사과 과수원에 모인 숲속 친구들', W: 1536, H: 1024, par: 300, swatch: '#e5a8b7',
    cast: CAST_LIST.filter(def => ['rabbit', 'fox', 'hedgehog', 'otter', 'badger', 'squirrel', 'frog', 'owl', 'mouse', 'lanterncat'].includes(def.id)),
    items: ['apple', 'acorn', 'teacup', 'book'],
  },
];

/* 메뉴와 플레이에 공개할 스테이지만 고른다. */
const playableThemes = THEMES.filter(th => th.id === 'picnic');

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
  const width = height * art.naturalWidth / art.naturalHeight;
  const ent = { art, x, y, bx0: x - width / 2, bx1: x + width / 2, by0: y - height, by1: y };
  sc.ents.push(ent);
  if (sc.theme.id === 'picnic' && name === 'props/apple-tree') (sc.appleTrees ??= []).push(ent);
  if (sc.theme.id === 'picnic' && name === 'props/flower-teahouse') (sc.teaShops ??= []).push(ent);
  return ent;
}

/* 같은 시간값을 사용해 지도와 돋보기 안의 잎이 같은 위치에 나타나게 한다. */
const leafMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function picnicAirFrame(scene, now) {
  if (scene?.theme.id !== 'picnic') return -1;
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
    const radius = Math.max(minRadius, h * (.066 + .014 * (i % 3)));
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

function drawPicnicAir(ctx, scene, frame) {
  if (frame < 0) return;
  if (!leafMotion.matches) {
    drawBandNotes(ctx, scene, frame);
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
  if (scene.appleTrees?.length) drawAppleLeaves(ctx, scene, frame);
}

function buildScene(theme, seed, zones = picnicStoryZones, look = picnicLookDefault) {
  const sc = new Scene(theme, seed);
  if (sceneImages[theme.id]) {
    sc.backdrop = sceneImages[theme.id];
    sc.W = theme.id === 'picnic' ? theme.W : sc.backdrop.width;
    sc.H = theme.id === 'picnic' ? theme.H : sc.backdrop.height;
    sc.scenery = sceneryLayers(sc);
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
      for (const zone of zones) for (const obj of zone.objects || picnicObjects(zone)) {
        const ent = addImageLayer(sc, obj.art, obj.x * sc.W / 600, obj.y * sc.H / 400, obj.size * sc.H / 400);
        if (ent) {
          ent.editObject = obj; ent.zone = zone; ent.isShadowProp = obj.art.startsWith('props/');
        }
      }
    }
    const layers = theme.id === 'picnic' ? [] : sceneLayers[theme.id] || [];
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
    const solidProps = sc.ents.filter(e => !e.paintedInBackdrop && (e.landmark || e.isShadowProp));
    const spots = sceneSpots[theme.id].filter(([x, y]) => !occupied.has(x + ',' + y));
    const cast = shuffledCast(sc.rng, theme.cast);
    const targets = cast.slice(0, SEARCH_CAST_COUNT).concat(theme.items.map(id => ITEMS[id]));
    const visitors = cast.slice(SEARCH_CAST_COUNT, SEARCH_CAST_COUNT + 6);
    for (const def of targets.concat(visitors)) {
      const start = Math.floor(sc.rng() * spots.length);
      let pick = start, best = -1;
      // 얼굴이나 물건 중심이 전경에 완전히 묻히지 않는 빈자리를 먼저 쓴다.
      for (let n = 0; n < spots.length; n++) {
        const i = (start + n) % spots.length, [px, py] = spots[i];
        const foot = py * sc.H / 400, cx = px * sc.W / 600;
        const height = (def.kind === 'char' ? figureHeight(py) : 9) * sc.H / 400;
        let visible = 0;
        for (const part of [.35, .65, .8]) {
          const cy = foot - height * part;
          if (behindScenery(sc, foot, cx, cy)) continue;
          const covered = solidProps.some(e => e.y + ((e.editObject || e.landmark)?.depthOffset || 0) * sc.H / 400 > foot &&
            cx > e.bx0 && cx < e.bx1 && cy > e.by0 && cy < e.by1);
          visible += covered ? 1 : 4;
        }
        if (visible > best) { best = visible; pick = i; }
        if (visible === 12) break;
      }
      const [[x, y]] = spots.splice(pick, 1);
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
        const ratio = def.kind === 'char' ? charHeight / art.naturalHeight : size / Math.max(art.naturalWidth, art.naturalHeight);
        ent.art = art;
        ent.bx0 = ent.x - art.naturalWidth * ratio / 2;
        ent.bx1 = ent.x + art.naturalWidth * ratio / 2;
        ent.by0 = ent.y - art.naturalHeight * ratio;
        ent.by1 = ent.y;
      }
      if (ent.isTarget) sc.targets.push({ id: def.id, name: def.name, desc: def.desc, def, ent, found: false, foundAt: 0 });
    }
    if (theme.id === 'picnic') {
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
