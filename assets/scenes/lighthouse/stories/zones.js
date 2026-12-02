'use strict';

/* 배치도 600×400의 발 위치. 그림 크기는 이 도면에서 차지하는 높이다. */
const lighthouseStoryZones = [
  {
    id: 'dock', name: '빵 냄새 나는 선착장',
    objects: [
      { art: 'animals/bread-otter', x: 87, y: 288, size: 38 },
      { art: 'animals/flour-gull', x: 139, y: 261, size: 31 },
      { art: 'animals/crate-puffin', x: 165, y: 306, size: 35 },
      { art: 'animals/net-mender', x: 32, y: 233, size: 29 },
      { art: 'animals/shell-collector', x: 59, y: 278, size: 29 },
      { art: 'animals/bucket-crab-rabbit', x: 126, y: 314, size: 30 },
      { art: 'animals/sail-boat-hedgehog', x: 181, y: 277, size: 35 },
      { art: 'animals/sandcastle-puppy', x: 200, y: 323, size: 30 },
      { art: 'props/fish-crate', x: 174, y: 329, size: 16 },
      { art: 'props/driftwood-bench', x: 223, y: 306, size: 16 },
      { art: 'props/rope-coil', x: 100, y: 319, size: 13 },
      { art: 'props/bread-basket', x: 108, y: 294, size: 16 },
    ],
    events: [{ image: 'last-ferry', layout: { x: 25, y: 182, size: 22 },
      caption: '저녁 마지막 나룻배가 떠나요. 해달은 빵을 흔들고, 부두 끝 친구는 손수건 대신 빵 봉지를 흔들어요. 내일 아침 빵 주문인가 봐요.' },
      { image: 'bread-relay', layout: { x: 240, y: 226, size: 26 },
      caption: '퍼핀이 바게트를 건넸는데, 편지 오소리가 편지인 줄 알고 조개 도장을 꾹. 이제 이 바게트는 어디로 배달될까요?' },
      { image: 'pretzel-mooring', layout: { x: 77, y: 252, size: 32 },
      caption: '배는 멀쩡히 묶였는데, 말뚝을 들어 보니 프레첼까지 매달려 왔어요.' },
      { image: 'boat-nap', layout: { x: 65, y: 372, size: 26 },
      caption: '꼬리 베개를 벤 해달도, 베개를 빌려준 해달도 쿨쿨. 배가 떠내려가지 않게 갈매기만 밧줄을 꼭 물고 있어요.' }],
  },
  {
    id: 'postyard', name: '조개 도장 우체국 앞마당',
    objects: [
      { art: 'animals/stamp-hedgehog', x: 221, y: 134, size: 29 },
      { art: 'animals/ribbon-mouse', x: 276, y: 158, size: 29 },
      { art: 'animals/parcel-badger', x: 325, y: 124, size: 31 },
      { art: 'animals/lamp-lighter', x: 198, y: 101, size: 31 },
      { art: 'animals/postcard-cat', x: 245, y: 166, size: 25 },
      { art: 'props/lamp-post', x: 177, y: 94, size: 34 },
      { art: 'props/laundry-line', x: 370, y: 109, size: 21 },
      { art: 'props/shell-stamp', x: 235, y: 135, size: 10 },
      { art: 'props/letter-rack', x: 349, y: 135, size: 19 },
    ],
    events: [{ image: 'stamped-napkin', layout: { x: 200, y: 152, size: 26 },
      caption: '냅킨 귀퉁이에 조개 도장을 꾹. 냅킨을 잡아 주던 오리 부리에도 똑같은 조개 무늬가 찍혔어요. 오늘의 우편물 1호는 오리예요.' },
      { image: 'invite-fold', layout: { x: 298, y: 98, size: 29 },
      caption: '초대장을 펴니 참새 선장이 꾸벅 인사해요. 배에서 내릴 곳은 저녁 식탁이래요.' },
      { image: 'letter-chase', layout: { x: 263, y: 196, size: 25 },
      caption: '셋이서 편지를 잡으러 달렸는데, 편지가 먼저 한 마리를 잡아 하늘로 데려가요!' }],
  },
  {
    id: 'hill', name: '바람 부는 등대 언덕',
    objects: [
      { art: 'animals/clip-duck', x: 415, y: 165, size: 29 },
      { art: 'animals/cloth-turtle', x: 448, y: 195, size: 29 },
      { art: 'animals/basket-rabbit', x: 490, y: 168, size: 32 },
      { art: 'props/blue-napkin', x: 452, y: 194, size: 43, depthOffset: -65 },
      { art: 'animals/telescope-owl', x: 548, y: 130, size: 28 },
      { art: 'animals/wind-hat-duck', x: 399, y: 120, size: 29 },
      { art: 'animals/sunset-sketch-squirrel', x: 468, y: 300, size: 32 },
      { art: 'props/picnic-lantern', x: 510, y: 165, size: 16 },
    ],
    events: [{ image: 'invite-gull', layout: { x: 400, y: 142, size: 26 },
      caption: '아기 갈매기가 초대장을 물고 휙. 바구니 든 토끼가 깡충깡충 쫓아가요. 받는 사람 이름은 날아가는 중이라 아직 못 읽었어요.' },
      { image: 'crumb-banquet', layout: { x: 523, y: 238, size: 32 },
      caption: '다람쥐가 빵을 한 번 자를 때마다 생쥐의 접시에는 작은 만찬이 차려져요.' },
      { image: 'lighthouse-window-gull', layout: { x: 550, y: 52, size: 12 },
      caption: '등대 꼭대기 창문에서 아기 갈매기가 손수건을 흔들어요. 누구한테 인사하는 걸까요? 언덕 아래를 내려다보세요.' },
      { image: 'lighthouse-wave-ground', layout: { x: 495, y: 113, size: 23 },
      caption: '등대 창문의 갈매기에게 생쥐가 손수건으로 답해요. 옆의 토끼도 신나게 흔드는데… 손에 든 건 갓 구운 바게트예요!' },
      { image: 'sunset-toast', layout: { x: 470, y: 248, size: 30 },
      caption: '팔이 짧은 거북은 받침째 머리에 우유잔을 올렸어요. 셋이 짠! 기쁜 거북이 고개를 끄덕이려다 얼른 멈췄어요.' }],
  },
];

/* 빵 나르기·편지 손질·저녁 상차림에 어울리는 기존 손님 원화를 함께 쓴다. */
const lighthouseVisitors = [
  ['dock', 'route-pointer', 59, 235],
  ['dock', 'crate-pusher', 142, 326],
  ['postyard', 'pancake-chick', 169, 126],
  ['postyard', 'bow-robin', 181, 186], ['postyard', 'tea-fan', 307, 174],
  ['hill', 'spoon-cheer', 372, 273], ['hill', 'berry-offer', 293, 259],
  ['hill', 'cup-catch', 318, 263], ['hill', 'kneeling-server', 399, 319],
  ['hill', 'cake-face', 424, 324], ['hill', 'flower-nap', 536, 288],
  // 밀도 보강 (2026-12-01): 빈 잔디와 언덕에 무리를 만들어 숨는 손님이 혼자 서 있지 않게 한다.
  // 앞마당: 초대장을 읽고 손질하는 친구들
  ['postyard', 'sideways-book', 262, 120], ['postyard', 'ear-cup', 240, 100],
  ['postyard', 'sketching-owl', 205, 160], ['postyard', 'shy-napkin', 288, 132], ['postyard', 'knitting-mouse', 352, 182],
  ['postyard', 'painter-watch', 338, 100],
  // 언덕: 바람에 휘말린 친구들과 저녁 상차림
  ['hill', 'tablecloth-ghost', 470, 130],
  ['hill', 'balloon-hedgehog', 540, 190], ['hill', 'tray-balance', 430, 225], ['hill', 'dish-hedgehog', 470, 215],
  ['hill', 'fork-juggle', 503, 203], ['hill', 'napkin-rabbit', 395, 205], ['hill', 'milk-pour', 440, 140],
  ['hill', 'saucer-bow', 520, 130],
  // 가운데 잔디: 저녁 음악회와 기다리는 손님
  ['hill', 'fiddler', 265, 290], ['hill', 'accordion-frog', 245, 302], ['hill', 'twig-conductor', 287, 306],
  ['hill', 'daisy-sniff', 355, 230], ['hill', 'butterfly-kitten', 390, 245], ['hill', 'cherry-scooter', 340, 300],
  ['hill', 'jam-lick', 300, 230],
  // 아래 잔디와 오른쪽 수국 둘레
  ['hill', 'apple-dance', 250, 345], ['hill', 'juice-giggle', 395, 350], ['hill', 'orange-peel', 440, 360],
  ['hill', 'back-stretch', 470, 340], ['hill', 'berry-spines', 495, 270],
];
const lighthouseSharedArt = new Set(['props/picnic-blanket']);
for (const [zoneId, animal, x, y] of lighthouseVisitors) {
  const art = 'animals/' + animal;
  lighthouseSharedArt.add(art);
  lighthouseStoryZones.find(z => z.id === zoneId).objects.push({ art, x, y, size: (20 + y * .045) * .93 });
}
const lighthouseHideSpots = [
  [56,271], [160,340], [193,255], [203,237],
  [195,171], [233,190], [262,111], [304,186], [347,158], [362,188],
  [379,231], [418,233], [442,124], [478,223], [516,192], [549,150],
  // 무리 사이 자리: 밀도 보강 때 더함
  [270,140], [318,150], [215,192], [452,214], [486,190], [532,160],
  [275,275], [318,302], [380,338], [458,352], [482,288],
];

const lighthouseLabels = {
  'props/my-spot-lighthouse': '내 등대 돗자리',
  'animals/bread-otter': '빵 수달', 'animals/flour-gull': '밀가루 갈매기', 'animals/crate-puffin': '빵 상자 퍼핀',
  'animals/stamp-hedgehog': '도장 고슴도치', 'animals/ribbon-mouse': '리본 생쥐', 'animals/parcel-badger': '편지 오소리',
  'animals/clip-duck': '집게 오리', 'animals/cloth-turtle': '냅킨 거북', 'animals/basket-rabbit': '바구니 토끼',
  'props/bread-basket': '빵 바구니', 'props/shell-stamp': '조개 도장', 'props/blue-napkin': '파란 냅킨',
  'props/rope-coil': '프레첼 밧줄', 'props/letter-rack': '편지꽂이', 'props/picnic-lantern': '피크닉 등불',
  'animals/net-mender': '그물 깁는 해달', 'animals/lamp-lighter': '등불 켜는 너구리',
  'animals/shell-collector': '조개 줍는 생쥐', 'animals/telescope-owl': '망원경 부엉이',
  'animals/postcard-cat': '엽서 쓰는 고양이', 'animals/bucket-crab-rabbit': '게와 양동이 토끼',
  'animals/sail-boat-hedgehog': '돛단배 고슴도치', 'animals/sandcastle-puppy': '모래성 강아지',
  'animals/wind-hat-duck': '밀짚모자 오리', 'animals/sunset-sketch-squirrel': '노을 화가 다람쥐',
  'props/driftwood-bench': '유목 벤치', 'props/lamp-post': '둥지 등불',
  'props/laundry-line': '바람 타는 빨랫줄', 'props/fish-crate': '빵 든 생선 상자',
  'props/picnic-blanket': '내 피크닉 돗자리',
};

const lighthouseMySpot = {
  blanket: { art: 'props/my-spot-lighthouse', x: 324, y: 350, size: 22 },
  propSlots: [[293, 333], [351, 335], [310, 360], [341, 360]],
  guestSlots: [[308, 327], [332, 328], [354, 356]],
  guestScale: .82, hides: [[323, 350]],
  propSize: { 'bread-basket': 16, 'shell-stamp': 12, 'blue-napkin': 13 },
};
