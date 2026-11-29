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
/* ---------- 이미지(스프라이트) 연결 ----------
   assets/manifest.js 에 등록된 그림이 있으면 그 그림을, 없으면 코드로 그린다. */
const SPRITE_IMG = {};
function spriteFile(key, i, n) { return 'assets/' + key + (n > 1 ? '_' + String(i + 1).padStart(2, '0') : '') + '.png'; }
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
  return zone.scenery.map(([art, dx, dy, scale, savedId]) => {
    const x = zone.x + dx, y = zone.y + dy;
    return { id: savedId || art + '@' + dx + ',' + dy, art, x, y, size: art.startsWith('animals/') ? figureHeight(y) * scale : scale };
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
async function loadSprites(done, base = '') {
  await Promise.all(THEMES.map(async th => {
    const im = await loadPicture(base + 'assets/scenes/' + th.id + '/background.jpg');
    if (im.ok) sceneImages[th.id] = im;
  }));
  const needsFallback = THEMES.some(th => th.build && !sceneImages[th.id]);
  await Promise.all(Object.entries(sceneLayers).flatMap(([id, layers]) => {
    if (!sceneImages[id]) return [];
    const names = new Set(layers.map(([name]) => name));
    if (id === 'picnic') {
      for (const zone of picnicStoryZones) for (const item of zone.landmarks) names.add('props/' + item.prop);
    }
    for (const event of sceneStories(id)) names.add('stories/' + event.image);
    const theme = THEMES.find(th => th.id === id);
    for (const def of theme.cast || CAST_LIST) names.add('targets/' + def.id);
    for (const tid of theme.items) names.add('targets/' + tid);
    return Array.from(names, async name => {
      const key = id + '/' + name;
      const im = await loadPicture(base + 'assets/scenes/' + key + '.png');
      if (im.ok) layerImages[key] = im;
    });
  }));
  await Promise.all(Object.entries(window.ASSETS?.sprites || {}).map(async ([key, pool]) => {
    if (!needsFallback) return;
    SPRITE_IMG[key] = await Promise.all(pool.map((_, i) => loadPicture(base + spriteFile(key, i, pool.length))));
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
  if (window.COLLECT && key.indexOf('targets/') !== 0) { const a = window.COLLECT.get(key); if (a) a.push(e); else window.COLLECT.set(key, [e]); }
  const A = window.ASSETS, pool = A && A.sprites[key];
  if (!pool) return null;
  e.sp = key; e.si = Math.floor(this.srng() * pool.length);
  return pool[e.si];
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
function drawEnt(ctx, e) {
  if (e.art) {
    if (e.flip) {
      ctx.save();
      ctx.translate(e.bx1, e.by0);
      ctx.scale(-1, 1);
      ctx.drawImage(e.art, 0, 0, e.bx1 - e.bx0, e.by1 - e.by0);
      ctx.restore();
    } else ctx.drawImage(e.art, e.bx0, e.by0, e.bx1 - e.bx0, e.by1 - e.by0);
    return;
  }
  const im = e.sp && SPRITE_IMG[e.sp] && SPRITE_IMG[e.sp][e.si];
  if (im && im.ok) {
    const b = window.ASSETS.sprites[e.sp][e.si], s = e.s || 1;
    ctx.save(); ctx.translate(e.x, e.y - (e.lift || 0)); ctx.scale(e.flip ? -s : s, s);
    ctx.drawImage(im, b[0], b[1], b[2] - b[0], b[3] - b[1]);
    ctx.restore(); return;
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
  // Keep a soft, low-resolution alpha mask for each sprite; reuse it at every zoom level.
  stamp = document.createElement('canvas');
  const scale = 72 / Math.max(art.naturalWidth, art.naturalHeight);
  stamp.width = Math.ceil(art.naturalWidth * scale) + 4;
  stamp.height = Math.ceil(art.naturalHeight * scale) + 4;
  const g = stamp.getContext('2d');
  g.filter = 'blur(1px)';
  g.drawImage(art, 2, 2, stamp.width - 4, stamp.height - 4);
  g.filter = 'none';
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = '#4c5144'; g.fillRect(0, 0, stamp.width, stamp.height);
  picnicSilhouettes.set(art, stamp);
  return stamp;
}
function paintPicnicShadows(ctx, sc, v) {
  if (!picnicShadow) {
    picnicShadow = document.createElement('canvas');
    picnicShadow.width = 96; picnicShadow.height = 96;
    const brush = picnicShadow.getContext('2d');
    const fade = brush.createRadialGradient(48, 48, 0, 48, 48, 48);
    fade.addColorStop(0, 'rgba(65, 57, 45, .54)');
    fade.addColorStop(.48, 'rgba(72, 64, 45, .30)');
    fade.addColorStop(1, 'rgba(72, 64, 45, 0)');
    brush.fillStyle = fade; brush.fillRect(0, 0, 96, 96);
  }
  // Paint onto the ground before any sprites, including when drawing the magnifier.
  ctx.save();
  const alpha = ctx.globalAlpha;
  for (const e of sc.ents) {
    if (!e.art) continue;
    const strength = e.isShadowProp ? sc.look.propShadow : sc.look.animalShadow;
    if (!strength) continue;
    const width = e.bx1 - e.bx0, height = e.by1 - e.by0;
    const w = width * .75, h = Math.min(w * .26, height * .16);
    const left = e.x - w * .5, top = e.by1 - h * .65;
    if (e.bx1 + height * .30 < v.x0 || e.bx0 > v.x1 || e.by1 + height * .13 < v.y0 || top > v.y1) continue;
    ctx.save();
    ctx.globalAlpha = alpha * strength * .00145;
    ctx.translate(e.x, e.by1);
    ctx.transform(e.flip ? -1 : 1, 0, -.30, -.13, 0, 0);
    ctx.drawImage(picnicSilhouette(e.art), -width / 2, -height, width, height);
    ctx.restore();
    ctx.globalAlpha = alpha * strength / 235;
    ctx.drawImage(picnicShadow, left, top, w, h);
  }
  ctx.restore();
}
/* v = 보이는 월드 영역 {x0,y0,x1,y1} — 밖에 있는 것은 건너뛴다 */
Scene.prototype.paint = function (ctx, v) {
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, this.W, this.H); ctx.clip();
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (this.backdrop) {
    ctx.save();
    if (this.look && (this.look.saturation !== 100 || this.look.brightness !== 100))
      ctx.filter = 'saturate(' + this.look.saturation + '%) brightness(' + this.look.brightness + '%)';
    ctx.drawImage(this.backdrop, 0, 0, this.W, this.H); ctx.restore();
  }
  else this.theme.ground(ctx, this);
  for (const f of this.flats) {
    if (f.x + f.r < v.x0 || f.x - f.r > v.x1 || f.y + f.r < v.y0 || f.y - f.r > v.y1) continue;
    ctx.save(); ctx.translate(f.x, f.y); if (f.rot) ctx.rotate(f.rot);
    FLATS[f.type](ctx, f); ctx.restore();
  }
  if (this.backdrop && this.theme.id === 'picnic') paintPicnicShadows(ctx, this, v);
  for (const e of this.ents) {
    if (e.bx1 < v.x0 || e.bx0 > v.x1 || e.by1 < v.y0 || e.by0 > v.y1) continue;
    drawEnt(ctx, e);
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

/* ============================================================
   주인공 배치 · 닮은꼴 · 군중 채우기
   ============================================================ */
function targetBox(id) {
  const A = window.ASSETS, pool = A && A.sprites['targets/' + id];
  return pool ? pool[0] : PROPS.sprite.box;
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
  return ent;
}

function buildScene(theme, seed, zones = picnicStoryZones, look = picnicLookDefault) {
  const sc = new Scene(theme, seed);
  if (sceneImages[theme.id] && !window.COLLECT) {
    sc.backdrop = sceneImages[theme.id];
    sc.W = sc.backdrop.naturalWidth;
    sc.H = sc.backdrop.naturalHeight;
    if (theme.id === 'picnic') {
      sc.look = look;
      for (const zone of zones) for (const item of zone.landmarks) {
        const ent = addImageLayer(sc, 'props/' + item.prop, item.x * sc.W / 600, item.y * sc.H / 400, item.size * sc.H / 400);
        if (ent) { ent.landmark = item; ent.zone = zone; ent.isShadowProp = true; }
      }
      for (const zone of zones) for (const obj of zone.objects || picnicObjects(zone)) {
        const ent = addImageLayer(sc, obj.art, obj.x * sc.W / 600, obj.y * sc.H / 400, obj.size * sc.H / 400);
        if (ent) { ent.editObject = obj; ent.zone = zone; ent.isShadowProp = obj.art.startsWith('props/'); }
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
        sc.stories.push({ ent, zone, caption, chapter, seen: false });
        if (layout) { ent.editObject = layout; ent.zone = zone; }
        // Reserve the original story spots even when a custom layout moves the artwork.
        if (!layout || layout.baseX != null) occupied.add((layout?.baseX ?? x) + ',' + (layout?.baseY ?? y));
      }
    }
    const spots = sceneSpots[theme.id].filter(([x, y]) => !occupied.has(x + ',' + y));
    const cast = shuffledCast(sc.rng, theme.cast);
    const targets = cast.slice(0, SEARCH_CAST_COUNT).concat(theme.items.map(id => ITEMS[id]));
    const visitors = cast.slice(SEARCH_CAST_COUNT, SEARCH_CAST_COUNT + 6);
    for (const def of targets.concat(visitors)) {
      const [[x, y]] = spots.splice(Math.floor(sc.rng() * spots.length), 1);
      const charHeight = figureHeight(y) * sc.H / 400;
      const box = window.ASSETS?.sprites['targets/' + def.id]?.[0] || PROPS.sprite.box;
      const s = def.kind === 'char' ? charHeight / (box[3] - box[1]) : sc.W / 600 * (0.25 + 0.0007 * y);
      const ent = sc.addProp('sprite', x * sc.W / 600, y * sc.H / 400, {
        tid: def.id, isTarget: targets.includes(def), s, flip: def.kind === 'char' && sc.rng.chance(0.5),
      });
      const art = layerImages[theme.id + '/targets/' + def.id];
      if (art) {
        ent.isShadowProp = def.kind !== 'char';
        const size = Math.max(ent.bx1 - ent.bx0, ent.by1 - ent.by0);
        const ratio = def.kind === 'char' ? charHeight / art.naturalHeight : size / Math.max(art.naturalWidth, art.naturalHeight);
        ent.art = art;
        ent.bx0 = ent.x - art.naturalWidth * ratio / 2;
        ent.bx1 = ent.x + art.naturalWidth * ratio / 2;
        ent.by0 = ent.y - art.naturalHeight * ratio;
        ent.by1 = ent.y;
      }
      if (ent.isTarget) sc.targets.push({ id: def.id, name: def.name, desc: def.desc, def, ent, found: false, foundAt: 0 });
    }
    sc.ents.sort((a, b) => Number(!!b.landmark) - Number(!!a.landmark) || a.y - b.y);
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
