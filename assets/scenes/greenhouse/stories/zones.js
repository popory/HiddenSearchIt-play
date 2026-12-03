'use strict';

/* 600×400 도면에서 발이 닿는 위치와 그림 높이. 손님들이 모여도 현관 매트 길과 식탁 앞 반원은 비워 둔다. */
const greenhouseStoryZones = [
  {
    id: 'porch', name: '우산 현관',
    objects: [
      { art: 'animals/umbrella-duck', x: 78, y: 300, size: 34 },
      { art: 'animals/boots-puppy', x: 128, y: 336, size: 36 },
      { art: 'animals/towel-lamb', x: 172, y: 292, size: 34 },
      { art: 'animals/moss-boot-frog', x: 36, y: 320, size: 28 },
      { art: 'animals/leaf-umbrella-vole', x: 33, y: 293, size: 27 },
      { art: 'animals/mitten-finch', x: 93, y: 326, size: 28 },
      { art: 'animals/coat-button-badger', x: 213, y: 290, size: 27 },
      { art: 'animals/puddle-stamp-rabbit', x: 160, y: 184, size: 22.6 },
      { art: 'props/umbrella-stand', x: 51, y: 287, size: 25 },
      { art: 'props/boot-row', x: 117, y: 281, size: 16 },
    ],
    events: [
      { image: 'shake-chain', layout: { x: 141, y: 260, size: 28 },
        caption: '강아지가 몸을 부르르 털자 오리가 흠뻑! 오리가 한 번 털자 옆의 양이 두 배로 부풀었어요. 이제 다들 양을 보고 한 발 물러서요.' },
      { image: 'walking-hat', source: 'picnic', layout: { x: 105, y: 263, size: 19 },
        caption: '현관에 들어온 손님은 밀짚모자 하나. 그런데 젖은 발자국은 여럿이에요. 챙 아래로 작은 발들이 종종걸음을 쳐요.' },
      { image: 'storybook', source: 'picnic', layout: { x: 177, y: 347, size: 27 },
        caption: '여우가 바다 모험 책을 폈어요. “배가 비를 만나자…” 지붕이 토도독 대답해요. 오늘은 효과음 담당까지 왔네요.' },
    ],
  },
  {
    id: 'teatable', name: '화분 다과회',
    objects: [
      { art: 'animals/teapot-hedgehog', x: 262, y: 214, size: 32 },
      { art: 'animals/steam-cat', x: 318, y: 248, size: 32 },
      { art: 'animals/cactus-mouse', x: 372, y: 218, size: 32 },
      { art: 'animals/sprout-sugar-squirrel', x: 261, y: 170, size: 22 },
      { art: 'animals/biscuit-snail-duck', x: 405, y: 239, size: 25 },
      { art: 'animals/thimble-tea-shrew', x: 381, y: 152, size: 21 },
      { art: 'animals/seed-envelope-sparrow', x: 210, y: 203, size: 23 },
      { art: 'animals/fern-fan-fox', x: 354, y: 257, size: 26 },
      { art: 'props/cactus-teapot', x: 318, y: 143, size: 18, depthOffset: 75 },
      { art: 'props/tea-trolley', x: 393, y: 278, size: 25 },
    ],
    events: [
      { image: 'fogged-toast', layout: { x: 327, y: 317, size: 28 },
        caption: '김이 모락모락, 셋이 눈을 감고 짠! 한 잔은 화분에, 한 잔은 고양이 수염에 닿았어요. 화분 잎에서도 찻물이 한 방울 똑.' },
      { image: 'sugar-tower', source: 'picnic', layout: { x: 213, y: 185, size: 26 },
        caption: '생쥐가 각설탕을 높이 쌓아요. 비 한 방울에 꼭대기가 녹자 사다리에서 내려와 맨 아래층부터 맛을 봐요.' },
      { image: 'teacups', source: 'picnic', layout: { x: 243, y: 320, size: 28 },
        caption: '찻잔 탑에서 맨 위 한 잔이 퐁! 토끼가 빈 잔을 받아 들자 천장에서 빗물이 먼저 따라져요.' },
      { image: 'teapot-nap', source: 'picnic', layout: { x: 381, y: 341, size: 24 },
        caption: '따뜻한 주전자에서 색색 소리가 나요. 토끼가 뚜껑을 살짝 열어 보니 비를 피한 꼬마 생쥐가 쌔근쌔근 자고 있어요.' },
    ],
  },
  {
    id: 'drips', name: '새는 천장 아래',
    objects: [
      { art: 'animals/bucket-mole', x: 448, y: 190, size: 31 },
      { art: 'animals/drip-otter', x: 500, y: 236, size: 29 },
      { art: 'animals/ladle-raccoon', x: 538, y: 178, size: 32 },
      { art: 'animals/cork-float-beaver', x: 534, y: 287, size: 27 },
      { art: 'animals/colander-bear', x: 543, y: 227, size: 24 },
      { art: 'animals/funnel-newt', x: 441, y: 233, size: 25 },
      { art: 'animals/petal-cap-turtle', x: 414, y: 149, size: 21 },
      { art: 'animals/sponge-wren', x: 543, y: 251, size: 25 },
      { art: 'props/raindrop-chime', x: 516, y: 95, size: 23 },
      { art: 'props/catch-bowls', x: 516, y: 269, size: 16 },
    ],
    events: [
      { image: 'drip-orchestra', layout: { x: 456, y: 293, size: 27 },
        caption: '국자가 내려가면 똑, 냄비가 퐁, 찻잔이 딩! 지휘자가 쉬자고 해도 지붕 위 빗방울은 한 소절 더 연주해요.' },
      { image: 'bread-boat', source: 'picnic', layout: { x: 571, y: 277, size: 25 },
        caption: '바게트 배가 수로로 출항해요. 생쥐 선장이 뱃전에 난 이빨 자국을 보고 급히 간식 시간을 끝냈어요.' },
      { image: 'duck-bath', source: 'picnic', layout: { x: 480, y: 317, size: 27 },
        caption: '오리에게는 오늘의 첫 빗물이 찬 찻잔이 딱 맞는 욕조예요. 아래에 찻잔 받침도 있어서 발수건 놓을 자리까지 있어요.' },
    ],
  },
];

/* 같은 그림을 복사하지 않고, 온실에 초대한 친구·이야기의 원본 스테이지를 기록한다. */
const greenhouseSharedArt = new Map([['props/picnic-blanket', 'picnic']]);
const greenhouseVisitors = {
  porch: [
    ['route-pointer', 195, 230], ['map-reader', 180, 212], ['knitting-mouse', 135, 305],
    ['wool-loop', 114, 308], ['needle-thread', 153, 320], ['shy-napkin', 90, 272],
    ['bow-robin', 207, 356], ['parcel-badger', 225, 383, 'lighthouse'], ['rose-postmouse', 198, 383],
    ['book-peek', 153, 239], ['reading-badger', 168, 224], ['page-turn', 192, 194],
    ['kerchief-giggle', 234, 278],
  ],
  teatable: [
    ['tea-sniffer', 219, 254], ['milk-pour', 279, 251], ['tea-fox', 222, 224],
    ['dish-hedgehog', 405, 215], ['fruit-tally', 237, 176], ['berry-offer', 249, 188],
    ['berry-spines', 276, 170], ['icing-taste', 360, 299], ['tart-pride', 369, 323],
    ['dough-knead', 207, 317], ['cream-whisk', 258, 365], ['kneeling-server', 387, 377],
    ['cake-face', 400, 353], ['pancake-chick', 399, 155], ['cupcake-mole', 363, 155],
    ['sugar-swim', 300, 332], ['tart-mouse', 279, 317], ['bread-otter', 231, 344, 'lighthouse'],
  ],
  drips: [
    ['leaf-lens', 483, 182], ['florist-otter', 420, 185], ['butterfly-paw', 453, 149],
    ['bubble-blower', 477, 263], ['triangle-player', 423, 311], ['spoon-cheer', 426, 284],
    ['accordion-frog', 459, 317], ['twig-conductor', 453, 344], ['horn-turtle', 429, 341],
    ['fiddler', 417, 377], ['butterfly-kitten', 489, 293], ['painter-watch', 504, 320],
    ['sketching-owl', 516, 299], ['lamp-lighter', 519, 152, 'lighthouse'], ['clip-duck', 525, 200, 'lighthouse'],
  ],
};
for (const zone of greenhouseStoryZones) {
  for (const [name, x, y, owner = 'picnic'] of greenhouseVisitors[zone.id]) {
    const art = 'animals/' + name;
    greenhouseSharedArt.set(art, owner);
    zone.objects.push({ art, x, y, size: 15 + y * .041 });
  }
  for (const event of zone.events) {
    if (event.source) greenhouseSharedArt.set('stories/' + event.image, event.source);
  }
}

const greenhouseHideSpots = [
  [63, 326], [180, 263], [145, 266], [180, 326], [72, 275], [192, 239],
  [129, 224], [153, 212], [204, 272], [231, 203], [246, 254], [297, 227],
  [342, 221], [318, 212], [276, 191], [363, 179], [249, 299], [282, 290],
  [336, 293], [360, 362], [426, 263], [471, 212], [510, 185], [546, 149],
  [546, 206], [522, 257], [453, 272], [465, 248], [427, 353], [402, 332],
];

const greenhouseLabels = {
  'animals/umbrella-duck': '우산 오리', 'animals/boots-puppy': '장화 강아지', 'animals/towel-lamb': '수건 양',
  'animals/teapot-hedgehog': '온실 주인 고슴도치', 'animals/steam-cat': '김 서린 고양이', 'animals/cactus-mouse': '선인장 생쥐',
  'animals/bucket-mole': '양동이 두더지', 'animals/drip-otter': '물방울 해달', 'animals/ladle-raccoon': '국자 너구리',
  'animals/moss-boot-frog': '장화집 개구리',
  'animals/leaf-umbrella-vole': '잎 우산 들쥐',
  'animals/mitten-finch': '벙어리장갑 되새',
  'animals/coat-button-badger': '우비 단추 오소리',
  'animals/puddle-stamp-rabbit': '발도장 토끼',
  'animals/sprout-sugar-squirrel': '각설탕 집게 다람쥐',
  'animals/biscuit-snail-duck': '비스킷 기다리는 오리',
  'animals/thimble-tea-shrew': '골무 찻잔 뒤쥐',
  'animals/seed-envelope-sparrow': '씨앗 봉투 참새',
  'animals/fern-fan-fox': '고사리 부채 여우',
  'animals/cork-float-beaver': '코르크 뗏목 비버',
  'animals/colander-bear': '소쿠리 곰',
  'animals/funnel-newt': '깔때기 영원',
  'animals/petal-cap-turtle': '꽃잎 모자 거북',
  'animals/sponge-wren': '스펀지 짜는 굴뚝새',
  'animals/rose-postmouse': '우편배달 생쥐',
  'animals/parcel-badger': '편지 오소리', 'animals/bread-otter': '빵 수달',
  'animals/lamp-lighter': '등불 켜는 너구리', 'animals/clip-duck': '집게 오리',
  'props/umbrella-stand': '꽃무늬 우산꽂이', 'props/boot-row': '마르는 장화 줄',
  'props/cactus-teapot': '선인장 찻주전자', 'props/tea-trolley': '달팽이 다과 수레',
  'props/raindrop-chime': '유리 빗방울 종', 'props/catch-bowls': '빗물 받는 그릇들',
  'props/picnic-blanket': '내 온실 돗자리',
};

const greenhouseMySpot = {
  blanket: { art: 'props/picnic-blanket', x: 316, y: 370, size: 26 },
  propSlots: [[287, 359], [348, 359], [297, 380], [339, 380]],
  guestSlots: [[298, 351], [322, 353], [350, 378]],
  guestScale: .8, hides: [[317, 375]],
  propSize: { 'umbrella-stand': 17, 'cactus-teapot': 14, 'raindrop-chime': 16 },
};
