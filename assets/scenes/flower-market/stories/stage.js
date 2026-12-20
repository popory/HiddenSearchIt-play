'use strict';

/* 다섯 번째 스테이지 · 리본 꽃시장 골목. 기획: docs/stages/flower-market/README.md
   좌표는 600×400 도면 기준 임시값이다. 배경(R19)이 들어오면 골목·차양·계단에 맞춰 다시 잡는다. */
registerStage({
  id: 'flower-market', order: 5, ready: true,
  name: '리본 꽃시장 골목', sub: '꽃 양동이와 리본이 넘치는 봄 한낮의 좁은 골목',
  swatch: '#d9b7a6', surround: '#4a4f45', look: { animalShadow: 74, propShadow: 60 },
  ambient: ['ribbon-a', 'ribbon-b', 'wheel-a', 'wheel-b'],
  /* 배경 효과: 리본 가게 앞에서 나부끼는 리본, 골목에 흩날리는 꽃잎 */
  effects: [
    { type: 'spot', frames: ['ribbon-a', 'ribbon-b'], size: 12, period: .55, spots: [[402, 212], [318, 150], [126, 236]] },
    { type: 'fall', from: 'garden-wedding', frames: ['petal-fall-a', 'petal-fall-b'], size: 8, count: 8, speed: .03, sway: 20, region: [0, -10, 600, 410], alpha: .85 },
  ],
  celebrate: ['ribbon-a', 'ribbon-b'],
  foreground: [[[0, 315], [60, 330], [135, 400], [0, 400]], [[490, 110], [600, 100], [600, 260], [500, 250]], [[0, 0], [190, 0], [190, 60], [0, 90]]],
  /* 피크닉에서 놀러 온 구경꾼(그림은 피크닉 것을 같이 쓴다). 숨는 자리 사이 빈 땅에 둔다. */
  visitors: [
    ['back-stretch', 220, 332], ['wool-loop', 27, 309], ['twig-conductor', 390, 284], ['barrow-nap', 255, 251], ['route-pointer', 520, 90], ['pancake-chick', 148, 373],
    ['daisy-sniff', 395, 302], ['needle-thread', 178, 344], ['cherry-earrings', 265, 356], ['flower-nap', 360, 317], ['stage-bow', 183, 373], ['lemon-squeeze', 335, 349],
    ['clap-squirrels', 550, 86], ['carrot-magician', 355, 376], ['balloon-hedgehog', 305, 373],
  ],
  /* 밀집도 보강: 피크닉 수준(동물 약 100명)으로 채운 무리. 이 스테이지 고유 구경꾼(R38·R39)이 오면 차례로 바꾼다. */
  /* 배경 소품 채우기(2026-12-03, 빌려 온 소품은 R52 고유 소품으로 바꿈): [그림, x, y, 높이, 뒤집기, 원래 스테이지]. 빈 땅·구경꾼 옆에 고르게 둔다 */
  props: [
    ['flower-buckets', 461, 151, 15.7], ['ribbon-basket', 488, 295, 14.1, 1], ['wrap-table', 132, 295, 22.2, 1], ['delivery-bike', 315, 242, 20.4, 1],
    ['pot-cart', 575, 42, 13.7], ['ribbon-rack', 522, 340, 23.7, 1], ['succulent-crate', 284, 295, 13, 1], ['ribbon-basket', 312, 393, 16.2, 1],
    ['bouquet-stand', 496, 392, 22], ['flower-buckets', 475, 326, 21.1, 1], ['pot-cart', 454, 392, 25.4, 1], ['ribbon-rack', 207, 322, 23.1, 1],
    ['wreath-easel', 341, 279, 22], ['wrap-table', 544, 364, 24.5, 1], ['delivery-bike', 36, 328, 23.3], ['posy-trolley', 120, 373, 16.9, 1],
    ['paired-pails', 588, 301, 14.2, 1], ['wrapping-hamper', 385, 346, 15.2, 1], ['ribbon-timber', 216, 393, 15], ['petal-chalkboard', 586, 339, 19.3],
    ['apron-hook', 204, 264, 19, 1], ['stair-planter', 498, 110, 13], ['seed-gallery', 299, 305, 18.9], ['cafe-table', 433, 345, 23],
    ['wrapping-hamper', 486, 207, 12.2], ['petal-chalkboard', 403, 292, 18, 1], ['paired-pails', 269, 349, 15.3], ['watering-parade', 385, 394, 12.7, 1],
    ['flower-scale', 586, 391, 13], ['posy-trolley', 438, 234, 13.7, 1], ['garden-hose-coil', 85, 319, 10], ['plant-ladder', 180, 294, 24.2],
    ['seed-gallery', 533, 68, 11.9, 1],
  ],
  crowd: [
    /* 바닥 위치 점검(2026-12-03)으로 벽에서 내려온 친구 자리를 채운다 */
    ['juice-giggle', 455, 372], ['straw-loop', 565, 388], ['jam-lick', 520, 352], ['dish-hedgehog', 300, 380],
    /* 밀집도 보강(2026-12-03 품질 점검): 숨는 자리 중 다른 그림과 떨어진 빈 땅에 구경꾼을 더 세운다 */
    ['sketching-owl', 190, 332], ['fiddler', 540, 110], ['milk-pour', 453, 129],
    ['sideways-book', 245, 350], ['map-reader', 156, 342], ['melon-measure', 262, 308], ['painter-watch', 184, 313], ['kneeling-server', 274, 256], ['apple-bonk', 390, 257],
    ['orange-peel', 534, 95], ['tea-fan', 157, 317], ['reading-badger', 198, 350], ['tea-sniffer', 371, 293], ['rose-strainer', 357, 349], ['scarecrow-pretend', 406, 315],
    ['butterfly-kitten', 197, 376], ['icing-taste', 450, 304], ['apple-dance', 288, 255], ['leaf-lens', 426, 384], ['fiddler', 89, 271], ['horn-turtle', 238, 319],
    ['rose-postmouse', 244, 260], ['apron-yawn', 207, 327], ['applauding-beaver', 233, 344], ['tart-pride', 63, 294], ['pear-polish', 185, 388], ['audience-granny', 123, 279],
    ['shoulder-ride', 439, 133], ['hammock-stand-nap', 507, 315], ['scarf-dream', 421, 271], ['mushroom-reader', 43, 336], ['tray-balance', 461, 205], ['florist-otter', 517, 60],
    ['sugar-swim', 362, 352], ['spoon-cheer', 314, 344], ['tea-fox', 166, 383], ['bubble-blower', 470, 125], ['berry-spines', 394, 390], ['kite-tangle', 198, 292],
    ['race-fawn', 260, 371], ['bow-robin', 367, 389], ['strap-knot', 372, 367], ['cherry-scooter', 451, 221], ['tablecloth-ghost', 31, 291], ['wool-winder', 109, 386],
    ['triangle-player', 539, 57], ['napkin-rabbit', 426, 160], ['saucer-bow', 36, 313], ['encore-bouquet', 261, 324], ['knitting-mouse', 340, 375], ['page-turn', 140, 294],
    ['tart-mouse', 458, 107], ['cream-whisk', 255, 284], ['cake-face', 160, 288], ['cup-catch', 144, 351], ['jam-salute', 453, 138], ['kerchief-giggle', 444, 159],
    ['flag-wave', 51, 297], ['butterfly-paw', 420, 186], ['berry-offer', 514, 73], ['cupcake-mole', 459, 219], ['book-peek', 25, 321],
  ],
  locals: {
    'cart-blooms': ['꽃 수레 비버', '수레 가득 꽃을 싣고 왔어요. 한 송이는 제 꼬리에 탔는데 내리기 싫대요.'],
    'ribbon-choice': ['리본 고르는 양', '분홍이 좋을까, 하늘색이 좋을까? 양쪽 귀에 하나씩 해 보고 둘 다 사기로 했어요.'],
    'sneeze-bouquet': ['재채기 거북', '꽃향기를 깊이 맡았더니 에취! 꽃잎이 제 코 위에 내려앉았어요. 꽃이 저를 골랐나 봐요.'],
    'pot-peeker': ['화분 든 너구리', '화분이 커서 잎 사이로 앞을 봐요. 오늘 골목은 초록색 창문으로 보는 골목이에요.'],
    'wrapper-hat': ['포장지 모자 기니피그', '포장지로 모자를 접었어요. 다들 저를 꽃다발인 줄 알고 리본을 묶어 주려고 해요.'],
    'bouquet-dilemma': ['꽃다발 고민 오리', '이것도 예쁘고 저것도 예뻐서 못 고르겠어요. 그래서 발로 세 번째를 집었어요.'],
    'sleepy-watering': ['물뿌리개 멧돼지', '물 주다가 잠깐 졸았어요. 물뿌리개가 제 모자를 대신 써 주고 있었네요.'],
    'flower-shutter': ['꽃 사진 펭귄', '꽃을 찍으려는데 렌즈에 나비가 앉았어요. 그래서 나비 사진을 열 장 찍었어요.'],
  },
  moreStories: [
    { zone: 'yard', image: 'bucket-bath', x: 60, y: 362, size: 22, caption: '꽃을 다 팔고 빈 양동이가 생기자 아기 오리 셋이 쏙. 꽃물 목욕이라 오리들한테서 장미 냄새가 나요.' },
    { zone: 'ribbon-shop', image: 'sneeze-chain', x: 330, y: 376, size: 22, caption: '꽃가루에 하나가 에취! 옆 친구도 에취, 그 옆도 에취! 줄줄이 재채기에 골목에 꽃잎 비가 내려요.' },
    { zone: 'ribbon-shop', image: 'price-tag', x: 285, y: 314, size: 22, caption: '꽃에 붙일 가격표가 고양이 등에 붙었어요. 고양이는 비싼 몸이 됐다며 아주 뿌듯해해요.' },
    { zone: 'ribbon-shop', image: 'ribbon-jumprope', x: 290, y: 332, size: 20, caption: '긴 리본으로 줄넘기! 열 번째에 줄 돌리던 둘이 리본에 감겨 예쁘게 포장됐어요. 줄넘기는 선물 포장으로 끝났어요.' },
    { zone: 'delivery', image: 'bouquet-tower', x: 420, y: 203, size: 22, caption: '꽃다발을 높이 쌓아 한 번에 배달해요. 맨 위에 나비가 사뿐 앉자 탑 전체가 기우뚱. 다들 숨을 참아요.' },
    { zone: 'yard', image: 'window-water', x: 150, y: 302, size: 24, caption: '2층 창가 화분에 물을 주자, 흘러내린 물이 아래 친구의 화분 모자에 딱 떨어졌어요. 모자 속 새싹이 고맙다고 고개를 들어요.' },
    { zone: 'delivery', image: 'bench-bouquets', x: 534, y: 288, size: 22, caption: '벤치의 할머니 둘이 서로의 꽃다발이 더 예쁘다며 바꿔 들었어요. 바꾸고 나니 원래 꽃다발이 더 예쁘대요.' },
    { zone: 'yard', image: 'bulb-braid', x: 49, y: 261, size: 20, caption: '양파와 꽃구근을 고르던 거북과 양이 싹 난 양파 하나에 작은 리본을 묶어 줘요. 양파도 오늘은 꽃다발 대접을 받아요.' },
    { zone: 'yard', image: 'wheel-petal', x: 142, y: 390, size: 20, caption: '큰 꽃수레 바퀴가 삐걱대서 들여다보니 햄스터가 안에서 쳇바퀴처럼 달리고 있어요. 수레가 저절로 가는 비밀이었어요.' },
    { zone: 'yard', image: 'sprout-stakes', x: 20, y: 300, size: 20, caption: '비버가 모종 지지대를 꽂는 사이, 옆의 사슴은 자기 뿔을 타고 자라는 덩굴을 발견했어요. 사슴은 지지대가 필요 없대요.' },
    { zone: 'yard', image: 'watering-sieve', x: 89, y: 271, size: 20, caption: '물뿌리개 꼭지가 막히자 오리가 체를 대신 받쳐요. 쏟아지는 물비를 보고 옆의 고슴도치가 얼른 작은 우산을 펴요.' },
    { zone: 'yard', image: 'pot-stack', x: 174, y: 348, size: 20, caption: '생쥐 둘이 빈 화분을 차곡차곡 포개는데, 맨 위 화분에서 개구리가 승강기처럼 쑥 올라와요. "몇 층이에요?"' },
    { zone: 'yard', image: 'pollen-brush', x: 63, y: 313, size: 20, caption: '양이 붓으로 꽃가루를 살살 털자, 벌이 옆에서 작은 빗자루와 쓰레받기를 내밀어요. 아까운 꽃가루는 벌이 챙겨 간대요.' },
    { zone: 'yard', image: 'stem-ruler', x: 91, y: 392, size: 20, caption: '다람쥐가 꽃줄기 길이를 재려고 자를 댔는데, 그 자가 기지개를 켜요. 자가 아니라 자벌레였어요.' },
    { zone: 'ribbon-shop', image: 'spool-stool', x: 424, y: 297, size: 20, caption: '토끼 재봉사가 리본 실패를 의자로 권했어요. 비버 손님이 앉자마자 실패가 데굴데굴, 손님도 같이 굴러가요.' },
    { zone: 'ribbon-shop', image: 'paper-fan', x: 280, y: 238, size: 20, caption: '포장지를 접던 두더지와 사슴이 부채를 완성했어요. 서로 상대에게만 부쳐 주느라 둘 다 앞머리가 휘날려요.' },
    { zone: 'ribbon-shop', image: 'bow-mirror', x: 398, y: 369, size: 20, caption: '여우가 거울 앞에서 리본을 대 보는데, 옆의 나비가 리본과 똑같은 자세로 앉았어요. 어느 쪽이 리본인지 여우도 헷갈려요.' },
    { zone: 'ribbon-shop', image: 'button-bloom', x: 217, y: 277, size: 20, caption: '생쥐와 오리가 꽃 단추를 고르는데, 무당벌레 단추 하나만 다리를 펴고 걸어가요. 그 단추는 진짜 무당벌레였어요.' },
    { zone: 'ribbon-shop', image: 'tape-tail', x: 374, y: 275, size: 20, caption: '테이프 끝을 못 찾는 햄스터에게 고양이가 꼬리를 내밀어요. 꼬리에 붙은 테이프가 길게 풀려 있었거든요.' },
    { zone: 'ribbon-shop', image: 'stamp-paws', x: 280, y: 388, size: 27.5, caption: '토끼가 꽃 도장을 찍으려고 잉크 패드를 열자, 오리가 먼저 물갈퀴를 콕 찍어 자랑해요. 오리 발 도장이 더 인기예요.' },
    { zone: 'ribbon-shop', image: 'cone-sleeve', x: 378, y: 323, size: 20, caption: '꽃 한 송이 담을 종이 고깔을 건넸더니, 아기 고슴도치가 아이스크림인 줄 알고 혀를 내밀어요. 맛은 장미 향이래요.' },
    { zone: 'delivery', image: 'bell-duet', x: 571, y: 70, size: 27.4, caption: '오소리가 자전거 종을 따릉 누르자, 굴뚝새가 부리를 벌려 똑같이 따릉! 대답해요. 둘이서 골목 합창단이 됐어요.' },
    { zone: 'delivery', image: 'pedal-steps', x: 528, y: 111, size: 26, caption: '생쥐 둘이 배달 자전거 페달에 하나씩 올라섰어요. 한쪽이 내려가면 다른 쪽이 올라가는 시소 놀이가 끝나질 않아요.' },
    { zone: 'delivery', image: 'basket-puppy', x: 542, y: 99, size: 25.3, caption: '배달 사슴이 빈 바구니를 들어 보니, 화관을 쓴 강아지가 꽃인 척 앉아 있어요. 배달 가고 싶었나 봐요.' },
    { zone: 'delivery', image: 'pinwheel-route', x: 427, y: 225, size: 20, caption: '양과 너구리가 배달 지도에 바람개비를 꽂아 길을 정하기로 했어요. 바람개비는 제자리에서 빙빙, 길도 빙빙 돌아요.' },
    { zone: 'delivery', image: 'flower-helmet', x: 508, y: 142, size: 20, caption: '배달 거북이 헬멧을 벗었더니 헬멧이 아니라 화분 받침이었어요. 꽃집 오리가 웃으며 진짜 헬멧과 바꿔 줘요.' },
    { zone: 'delivery', image: 'snail-delivery', x: 554, y: 331, size: 20, caption: '비버가 달팽이에게 꽃을 건네자, 달팽이가 등껍질 현관에 꽃을 걸어 둬요. 오늘부터 달팽이네 집은 꽃집이에요.' },
  ],
  zones: [
    {
      id: 'yard', name: '꽃 도매 마당',
      objects: [
        { art: 'animals/bucket-hedgehog', x: 70, y: 282, size: 30 },
        { art: 'animals/watering-duck', x: 160, y: 264, size: 31 },
        { art: 'animals/tall-flower-bear', x: 110, y: 346, size: 35 },
        { art: 'props/flower-buckets', x: 40, y: 270, size: 20 },
      ],
      events: [
        { image: 'watering-rain', layout: { x: 230, y: 372, size: 28 },
          caption: '위층 화분에 준 물이 차양을 타고 주르르. 아래 친구들이 우산을 펴자 우산 위 꽃잎까지 물을 마셔요. 오늘 골목은 꽃도 손님도 촉촉해요.' },
      ],
    },
    {
      id: 'ribbon-shop', name: '리본 가게',
      objects: [
        { art: 'animals/wrapped-mouse', x: 300, y: 264, size: 31 },
        { art: 'animals/scissors-cat', x: 360, y: 252, size: 30 },
        { art: 'animals/paper-roll-fox', x: 245, y: 292, size: 33 },
        { art: 'props/ribbon-rack', x: 398, y: 236, size: 22 },
      ],
      events: [
        { image: 'ribbon-chain', layout: { x: 330, y: 302, size: 28 },
          caption: '리본 끝을 살짝 당겼을 뿐인데 가게 앞 셋이 줄줄이 포장됐어요. 맨 끝 친구 머리 위에는 예쁜 나비 매듭까지 생겼어요.' },
      ],
    },
    {
      id: 'delivery', name: '골목 끝 배달 자전거',
      objects: [
        { art: 'animals/bike-rabbit', x: 470, y: 216, size: 28 },
        { art: 'animals/hidden-ears-bunny', x: 520, y: 120, size: 24 },
        { art: 'animals/pot-shelf-squirrel', x: 470, y: 96, size: 23 },
        { art: 'props/delivery-bike', x: 565, y: 96, size: 18 },
      ],
      events: [
        { image: 'bouquet-mixup', layout: { x: 430, y: 182, size: 25 },
          caption: '배달 꽃다발 두 개가 바뀌었어요. 장미를 받은 곰은 볼이 빨개지고, 해바라기를 받은 생쥐는 꽃다발 그늘에서 낮잠을 자기로 했어요.' },
      ],
    },
  ],
  hides: [
    [55, 330], [150, 302], [130, 390], [200, 390], [165, 356],
    [209, 270], [280, 246], [400, 266], [340, 332], [270, 332], [380, 302], [440, 200],
    [470, 132], [555, 71], [280, 380], [330, 366],
    [380, 386], [250, 332], [409, 318],
  ],
  mySpot: {
    blanket: { art: 'props/picnic-blanket', x: 470, y: 362, size: 26 },
    propSlots: [[440, 350], [502, 350], [447, 378], [495, 378]],
    guestSlots: [[455, 345], [477, 347], [505, 372]],
    guestScale: .8, hides: [[471, 368]],
    propSize: { 'ribbon-basket': 15, 'pot-cart': 18, 'wrap-table': 18 },
  },
  labels: {
    'props/garden-hose-coil': '감은 정원 호스', 'props/succulent-crate': '다육 화분 상자', 'props/bouquet-stand': '꽃다발 꽂이', 'props/cafe-table': '작은 카페 탁자',
    'props/stair-planter': '계단 화분 줄', 'props/wreath-easel': '화환 받침대', 'props/flower-scale': '꽃 저울', 'props/apron-hook': '앞치마 걸이',
    'animals/bucket-hedgehog': '꽃집 주인 고슴도치', 'animals/watering-duck': '물뿌리개 오리', 'animals/tall-flower-bear': '키 재는 아기 곰',
    'animals/wrapped-mouse': '리본 가게 생쥐', 'animals/scissors-cat': '가위 든 고양이', 'animals/paper-roll-fox': '포장지 여우',
    'animals/bike-rabbit': '자전거 배달 토끼', 'animals/hidden-ears-bunny': '꽃다발 뒤 아기 토끼', 'animals/pot-shelf-squirrel': '화분 선반 다람쥐',
    'props/flower-buckets': '꽃 양동이 줄', 'props/ribbon-rack': '리본 걸이', 'props/delivery-bike': '배달 자전거',
    'props/ribbon-basket': '리본 꽃바구니', 'props/pot-cart': '화분 수레', 'props/wrap-table': '꽃 포장 테이블',
    'props/picnic-blanket': '내 골목 돗자리',
  },
  requests: [
    {
      id: 'bucket-brigade', title: '꽃 양동이를 나른 친구들', from: '꽃집 주인 고슴도치',
      text: '새벽 꽃을 다 내렸는데 나른 친구들이 꽃 사이로 사라졌어요. 마당의 우리 셋과 꽃 고르러 온 손님 셋을 찾아 주세요.',
      fixed: ['bucket-hedgehog', 'watering-duck', 'tall-flower-bear'], guests: 3, gift: 'props/ribbon-basket',
      thanks: '다 찾았어요! 그런데 제일 잘 팔린 꽃다발이 저래요. 가시에 꽃이 다 꽂혀서 가게 앞에 서 있었거든요.',
    },
    {
      id: 'ribbon-tangle', title: '리본이 꼬인 친구들', from: '리본 가게 생쥐',
      text: '리본을 감다가 저까지 포장돼 버렸어요! 가게의 우리 셋과 꽃다발을 주문한 손님 셋을 찾아 주실래요?',
      fixed: ['wrapped-mouse', 'scissors-cat', 'paper-roll-fox'], guests: 3, gift: 'props/pot-cart',
      thanks: '풀려났어요! 그 김에 저를 선물로 받고 싶다는 손님이 셋이나 계셨지만 정중히 사양했어요.',
    },
    {
      id: 'bouquet-delivery', title: '배달할 꽃다발의 주인', from: '자전거 배달 토끼',
      text: '바구니에 꽃이 넘쳐서 앞이 안 보여요. 골목 끝의 우리 셋과 꽃다발을 받을 손님 셋을 찾아 주세요.',
      fixed: ['bike-rabbit', 'hidden-ears-bunny', 'pot-shelf-squirrel'], guests: 3, gift: 'props/wrap-table',
      thanks: '배달 완료! 한 다발 남았는데… 아, 그건 꽃다발이 아니라 아기 토끼 귀였네요.',
    },
  ],
  clues: {
    'bucket-hedgehog': '꽃 양동이를 든 고슴도치예요. 등의 가시마다 꽃이 꽂혀 꽃다발처럼 보여요.',
    'watering-duck': '물뿌리개를 든 오리예요. 물이 자기 발에 떨어져 발에서 새싹이 났어요.',
    'tall-flower-bear': '자기보다 큰 해바라기 옆에서 까치발을 든 아기 곰이에요.',
    'wrapped-mouse': '리본에 칭칭 감긴 생쥐예요. 리본 매듭 위로 얼굴만 나와 있어요.',
    'scissors-cat': '가위를 든 고양이예요. 자기 꼬리에 맨 리본을 자를 뻔해 깜짝 놀랐어요.',
    'paper-roll-fox': '포장지 두루마리에 둘둘 감긴 여우예요. 포장지 끝이 아직 풀려 나가요.',
    'bike-rabbit': '자전거를 탄 토끼예요. 바구니에 꽃이 넘쳐 얼굴 앞을 가렸어요.',
    'hidden-ears-bunny': '꽃다발 뒤에 숨은 아기 토끼예요. 두 귀가 꽃처럼 삐져나왔어요.',
    'pot-shelf-squirrel': '사다리 위의 다람쥐예요. 물뿌리개 물이 화분 대신 자기 꼬리로 가요.',
  },
  voices: {
    'bucket-hedgehog': '꽃 사세요! 아, 등에 꽂힌 건 파는 거 아니에요. 그건 제가 꽃다발 하는 중이에요.',
    'watering-duck': '물을 매일 줬더니 제 발에서도 싹이 났어요. 이제 저도 화분 가격을 받아야 할까요?',
    'tall-flower-bear': '어제는 제가 이겼거든요. 해바라기는 밤사이에도 크나 봐요. 반칙이에요!',
    'wrapped-mouse': '보기보다 편해요. 다만 리본을 풀 손이 리본 안에 있어요.',
    'scissors-cat': '싹둑! …하기 전에 꼬리를 먼저 확인하는 버릇이 생겼어요. 오늘부터요.',
    'paper-roll-fox': '포장지가 끝이 안 나요. 이 골목 전체를 포장할 수 있을 것 같아요. 저부터 했지만요.',
    'bike-rabbit': '길은 다 외웠어요! 왼쪽, 오른쪽, 그리고… 지금 어디죠? 꽃밖에 안 보여요.',
    'hidden-ears-bunny': '쉿, 숨바꼭질 중이에요. 꽃다발 뒤에 숨었으니 절대 못 찾을 거예요.',
    'pot-shelf-squirrel': '맨 위 화분이 목마르대서 올라왔는데 제 꼬리가 먼저 다 마셨어요.',
  },
  propLines: {
    'garden-hose-coil': '호스 끝에서 꽃 한 송이가 물을 받아 마셔요. 혼자 다 마시는 중이에요.',
    'succulent-crate': '다육 하나가 뾰로통한 얼굴 모양이에요. 물을 하루 늦게 줬대요.',
    'bouquet-stand': '꽃다발 하나가 거꾸로 꽂혀 춤추는 것 같아요. 꽃은 오히려 신났대요.',
    'cafe-table': '찻잔에 차 대신 꽃 한 송이가 꽂혔어요. 꽃시장 카페의 오늘의 메뉴예요.',
    'stair-planter': '화분 크기가 계단처럼 점점 작아져요. 맨 끝 화분은 콩알만 해요.',
    'wreath-easel': '화환 가운데 리본이 나비넥타이처럼 매였어요. 화환도 한껏 차려입었어요.',
    'flower-scale': '꽃잎 한 장을 올렸는데 바늘이 크게 기울었어요. 마음이 아주 무거운 꽃잎인가 봐요.',
    'apron-hook': '앞치마 주머니에서 가위가 고개를 내밀어요. 일하러 갈 시간인지 살피는 중이에요.',
    'flower-buckets': '양동이마다 꽃이 한가득. 그중 한 송이는 눈을 깜빡여요. 개구리가 꽃인 척하는 중이래요.',
    'ribbon-rack': '리본 두루마리가 나란히 걸려 있어요. 바람 부는 날이면 한 줄씩 골목 끝까지 산책을 다녀와요.',
    'delivery-bike': '배달 바구니에 꽃이 넘쳐요. 나비 한 마리가 무임승차해서 같이 배달을 다녀요.',
    'ribbon-basket': '꽃바구니 손잡이에 리본이 세 겹. 들 때마다 리본이 먼저 인사해요.',
    'pot-cart': '작은 화분이 줄지어 탄 수레예요. 바퀴가 구를 때마다 새싹들이 고개를 끄덕여요.',
    'wrap-table': '포장지와 끈이 가지런한 테이블이에요. 위에 올려 둔 건 무엇이든 선물처럼 보여요.',
    'picnic-blanket': '골목 모퉁이 그늘의 돗자리예요. 꽃시장에서 만난 친구와 선물을 여기로 초대할 수 있어요.',
  },
  guestLines: {
    rabbit: '꽃다발을 고르다 보니 조끼 주머니마다 한 송이씩 꽂았어요. 계산은 주머니 수만큼 하래요.',
    fox: '빨간 목도리에 맞는 꽃을 고르는 중이에요. 다 고르고 보니 목도리가 제일 빨개요.',
    hedgehog: '포장지가 필요 없는 손님이에요. 가시에 꽂으면 바로 꽃다발이거든요.',
    otter: '물고기 대신 꽃 양동이를 들고 왔어요. 양동이에 꽃을 담는 건 처음이라 자꾸 물고기를 찾아요.',
    badger: '리본에 감긴 생쥐 사진을 찍었어요. 사진 제목은 ‘오늘의 선물’이에요.',
    squirrel: '골목을 그리고 있어요. 꽃이 너무 많아 물감이 모자라서 화분 그림자는 상상으로 칠했어요.',
    frog: '왕관에 꽃 한 송이를 꽂았더니 다들 꽃 양동이에 넣으려고 해요. 저는 파는 거 아니에요!',
    owl: '꽃말 사전을 들고 왔어요. 이 골목 꽃말을 다 찾아보는 데 하루가 꼬박 걸리겠어요.',
    mouse: '리본 자투리를 모으러 왔어요. 실보다 넓어서 이불을 꿰매 볼 생각이에요.',
    lanterncat: '골목이 좁아서 저녁엔 어둡대요. 미리 등불에 꽃을 한 송이 꽂아 뒀어요.',
  },
});

addLocalScenes(stagePacks['flower-market'].zones, stagePacks['flower-market'].voices, stagePacks['flower-market'].labels, {
  "yard": [
    ["animals/crate-flower", 48, 345, 28.6, "꽃 상자 손잡이 구멍 두더지", "상자 손잡이 구멍으로 맡으면 꽃향기가 딱 한 줄기씩 들어와요."],
    ["animals/yard-hose", 195, 272, 26.2, "호스 끝 거북", "호스를 들었더니 물방울이 등껍질로 똑똑 떨어져요. 저도 물을 먹는 셈이죠."],
    ["animals/bulb-scale", 100, 267, 26.9, "구근 저울 생쥐", "구근 저울에 팔꿈치만 올렸는데 바늘이 확 움직였어요. 저 그렇게 무거워요?"],
    ["animals/leaf-polish", 114, 296, 27.1, "커다란 잎 펭귄", "커다란 잎을 반짝반짝 닦으면 거울이 돼요. 앞머리 괜찮은가요?"],
    ["animals/stalk-snips", 185, 274, 26.1, "전지가위로 줄기 대신 자기 비버", "줄기를 다듬으려다 앞치마에 삐져나온 실부터 잘랐어요. 이것도 다듬기예요."],
    ["animals/pot-sleeve", 138, 253, 26.3, "토분 커버 다람쥐", "토분 커버가 팔토시로 딱이에요. 흙 만질 때 소매가 안 더러워져요."],
    ["animals/basket-handle", 93, 309, 27.3, "꽃 바구니 손잡이 오소리", "바구니 손잡이를 잡으려다 머리에 이어 버렸어요. 이게 더 편해요."],
    ["animals/garden-mister", 131, 263, 26.4, "분무기 양", "분무기를 거꾸로 들었더니 제 앞머리에 이슬이 맺혔어요. 촉촉해서 좋아요."],
    ["animals/seed-packet", 79, 340, 28.6, "작은 씨앗 봉투 속 작은 참새", "씨앗 봉투 속이 궁금해서 들어왔어요. 밖에선 꼬리만 보이죠?"],
    ["animals/petal-duster", 138, 332, 28.2, "꽃가루 털이개로 뿔 끝 어린 사슴", "꽃가루 털이개로 뿔 끝을 털었더니 간지러워서 자꾸 웃음이 나요."]
  ],
  "ribbon-shop": [
    ["animals/tissue-hat", 359, 222, 24.5, "꽃 포장 속지 알파카", "포장 속지를 주름잡아 왕관을 만들었어요. 오늘은 제가 꽃집 여왕이에요."],
    ["animals/ribbon-curl", 274, 276, 27.1, "고리 리본 오리", "고리 리본을 부리에 걸면 멋진 콧수염이 돼요. 신사 같죠?"],
    ["animals/knot-card", 375, 213, 24.4, "매듭 견본판 두더지", "매듭 견본을 풀려고 제일 큰 고리를 당겼는데 더 꼬였어요."],
    ["animals/twine-yoyo", 303, 249, 25.6, "꽃 묶는 실감개 고양이", "실감개는 굴리라고 있는 거 아니었어요? 요요처럼 잘 돌아가요."],
    ["animals/clip-ear", 216, 258, 26, "꽃 집게로 접힌 한쪽 토끼", "한쪽 귀가 자꾸 접혀서 꽃 집게로 세웠어요. 이제 짝짝이 아니에요."],
    ["animals/stamp-pad", 447, 150, 22.1, "꽃잎 도장 오소리", "꽃잎 도장을 찍다가 제 볼에도 하나 찍혔어요. 지우지 않을래요."],
    ["animals/tulle-skirt", 385, 236, 23.8, "꽃다발 망사 햄스터", "꽃다발 망사를 치마처럼 둘렀어요. 한 바퀴 돌면 활짝 퍼져요!"],
    ["animals/fold-frog", 333, 234, 25, "접은 포장지 개구리 개구리", "종이 개구리가 이렇게 웅크리고 있길래 저도 따라 해 봤어요. 누가 진짜예요?"],
    ["animals/ribbon-measure", 326, 264, 26.6, "리본 길이 여우", "리본 길이는 제 꼬리로 재요. 꼬리 하나 반이면 리본 한 개예요."],
    ["animals/bead-loop", 402, 214, 24.2, "포장 끈 구슬 아기 염소", "포장 끈 구슬을 꿰다가 수염이 걸렸어요. 눈이 자꾸 가운데로 모여요."]
  ],
  "delivery": [
    ["animals/spoke-daisy", 468, 116, 20.7, "바퀴살 장식 데이지 너구리", "바퀴살에 꽂은 데이지를 불면 프로펠러처럼 돌아요. 이제 날 수 있을까요?"],
    ["animals/courier-bag", 485, 96, 20.5, "큰 배달 가방 강아지", "배달 가방이 너무 깊어서 들여다보다가 귀까지 쏙 들어갔어요."],
    ["animals/pump-paw", 486, 120, 21.2, "자전거 펌프 오리", "펌프가 너무 뻑뻑해서 아예 올라앉았어요. 제 몸무게면 충분해요."],
    ["animals/bell-tulip", 548, 127, 21.8, "튤립 모양 자전거 종 생쥐", "자전거 종이 튤립 모양이라서요. 혹시 향기도 나나 맡아 보는 중이에요."],
    ["animals/handle-muff", 453, 111, 20.9, "핸들 덮개 족제비", "핸들 덮개에 두 손을 한꺼번에 넣었더니 빠지질 않아요. 어쩌죠?"],
    ["animals/parcel-flag", 458, 182, 23.1, "꽃 배송 깃발 곰", "배송 깃발을 높이 들었더니 접힌 깃발이 얼굴을 덮었어요. 앞이 안 보여요."],
    ["animals/crate-strap", 478, 170, 22.8, "자전거 짐끈 기니피그", "짐끈을 당겼다 놓았더니 제 볼로 탱 돌아왔어요. 볼이 말랑해서 다행이에요."],
    ["animals/wheel-chock", 502, 153, 22.3, "바퀴 고임목 당나귀", "고임목을 발에 대니 굽 높은 구두 같아요. 키가 좀 커 보이나요?"],
    ["animals/flower-pannier", 494, 126, 20.6, "자전거 옆 꽃 가방 거위", "꽃 가방을 목에 걸었더니 가슴이 꽃밭이 됐어요. 배달은 제가 할게요."],
    ["animals/pedal-brush", 474, 190, 23.6, "페달 청소 솔 거북", "페달 닦는 솔인데요, 발바닥에 대면 간질간질해서 멈출 수가 없어요."]
  ]
});

replaceStageVisitors(stagePacks['flower-market'], {
  'delivery': [
    ["yard", "mushroom-reader", 43, 336, "bud-umbrella", 506, 93, 19, "꽃 우산 오리", "오늘은 꽃 한 송이 아래에서 장을 볼래요."],
    ["yard", "map-reader", 156, 342, "watering-cap", 521, 162, 21, "모자 정원사 코끼리", "제 모자에 핀 꽃은 제가 직접 물을 줘요."],
    ["ribbon-shop", "spoon-cheer", 314, 344, "mini-hedge", 480, 148, 22, "네모 화분 알파카", "네모 화분이랑 제 곱슬머리, 어느 쪽이 더 폭신해 보여요?"],
    ["ribbon-shop", "berry-spines", 394, 390, "moss-pillow", 412, 357, 30, "이끼 베개 기니피그", "이 화분은 잠깐만 빌릴게요. 볼이 벌써 폭신해요."],
    ["ribbon-shop", "scarecrow-pretend", 406, 315, "rose-tongs", 433, 347, 29, "장미 집게 하마", "가시는 찔리고 싶지 않아서 빵 집게를 빌려 왔어요."],
    ["ribbon-shop", "juice-giggle", 455, 372, "basket-peek", 476, 372, 30, "꽃바구니 꼬리 레서판다", "바구니에서 삐져나온 줄기를 잡았는데 제 꼬리였어요."],
    ["delivery", "jam-lick", 520, 352, "straw-trellis", 502, 355, 30, "새싹 사다리 병아리", "완두야, 이 사다리 타면 가장 높은 잎까지 갈 수 있어요."],
    ["delivery", "straw-loop", 565, 388, "floral-socks", 526, 380, 30, "줄기 양말 염소", "오늘은 꽃대 발목도 따뜻하겠죠?"],
    ["ribbon-shop", "daisy-sniff", 395, 302, "tag-fan", 426, 284, 27, "잎표 부채 사막여우", "잎사귀 표를 펼쳤더니 제 볼까지 시원해요."],
    ["delivery", "butterfly-paw", 420, 186, "seed-scoop", 460, 238, 24, "씨앗 국자 두더지", "씨앗은 한 알인데 국자는 가장 큰 걸 골랐어요."],
    ["delivery", "jam-salute", 453, 138, "lavender-braid", 486, 192, 23, "라벤더 귀 토끼", "귀에 라벤더를 땋았더니 고개를 돌릴 때마다 향긋해요."]
  ],
  'yard': [
    ["yard", "wool-winder", 109, 386, "label-flip", 80, 366, 29, "거꾸로 꽃표 양", "그림대로 꽂았는데 뿌리가 하늘을 보고 있네요."],
    ["yard", "audience-granny", 123, 279, "pollen-stache", 109, 315, 28, "꽃가루 수염 너구리", "이 노란 수염은 오늘 아침에 막 피었어요."],
    ["yard", "pancake-chick", 148, 373, "pot-crown", 107, 374, 30, "토분 왕관 물개", "잠깐만요, 고개를 끄덕이면 왕관이 내려와요."],
    ["yard", "painter-watch", 184, 313, "stem-ruler", 185, 304, 28, "꽃대 키재기 미어캣", "어제는 꽃대보다 컸는데 오늘은 까치발을 들어야 해요."],
    ["yard", "stage-bow", 183, 373, "daisy-cuff", 207, 395, 31, "꽃단추 팔토시 고양이", "팔을 걷어도 데이지 단추는 꼭 보이게 할래요."],
    ["yard", "reading-badger", 198, 350, "bulb-lunch", 206, 349, 29, "구근 도시락 돼지", "도시락처럼 쌌지만 봄에 심을 알뿌리예요."]
  ],
  'ribbon-shop': [
    ["ribbon-shop", "horn-turtle", 238, 319, "spade-mirror", 214, 300, 27, "모종삽 거울 비버", "모종삽에 앞니가 두 개 다 비쳐요. 잘 닦였네요."],
    ["ribbon-shop", "encore-bouquet", 261, 324, "petal-slipper", 375, 236, 23, "꽃잎 덧신 당나귀", "발에 꽃잎을 신었더니 걷는 곳마다 꽃길이에요."],
    ["ribbon-shop", "cream-whisk", 255, 284, "raffia-mane", 287, 283, 27, "라피아 갈기 말", "어디까지가 갈기고 어디부터가 포장끈일까요?"],
    ["ribbon-shop", "apple-dance", 288, 255, "sprout-pocket", 328, 284, 26, "주머니 새싹 웜뱃", "주머니에 뭘 넣었는지 싹이 먼저 알려 주네요."],
    ["ribbon-shop", "lemon-squeeze", 335, 349, "posy-scale", 284, 359, 29, "꽃다발 저울 원숭이", "오른손 한 송이, 왼손 한 송이. 이제 저울이 맞나요?"],
    ["ribbon-shop", "tea-sniffer", 371, 293, "cone-vase", 379, 303, 27, "종이 꽃병 펭귄", "손가락을 잠깐 빼면 꽃병이 또 누워 버려요."],
    ["ribbon-shop", "twig-conductor", 390, 284, "pinwheel-petal", 432, 241, 23, "꽃잎 바람개비 강아지", "꽃 한 송이가 제 입김을 타고 빙글 돌아요."],
    ["ribbon-shop", "scarf-dream", 421, 271, "bloom-buttons", 408, 242, 25, "꽃단추 고슴도치", "단추를 하나씩 채웠더니 배에 꽃길이 생겼어요."]
  ]
});

// R66: 꽃시장 골목에 남은 피크닉 빌림 얼굴 25명을 리본 꽃시장 고유 구경꾼으로 바꾼다(발 위치는 GPT 미리보기 검수값).
replaceStageVisitors(stagePacks['flower-market'], {
  'yard': [
    ["yard", "wool-loop", 27, 309, "tag-earrings", 93, 346, 28, "가격표 귀걸이 염소", "예쁜 귀걸이죠? 그런데 꽃집 아저씨가 자꾸 제 귀 값을 물어봐요."],
    ["yard", "butterfly-kitten", 197, 376, "dusty-nose", 207, 369, 29, "흙 점 강아지", "코를 닦았더니 흙 점이 두 개로 늘었어요. 귀엽다면 그냥 둘래요."],
    ["yard", "cake-face", 160, 288, "drooping-fan", 117, 354, 28, "튤립 부채 기니피그", "튤립아, 힘내! …그런데 제 앞머리만 신나게 날리네요."],
    ["yard", "cup-catch", 144, 351, "extra-stem", 150, 364, 29, "몰래 한 송이 비버", "쉿, 한 송이 더 넣는 거 못 본 걸로 해 주세요."],
    ["yard", "apron-yawn", 207, 327, "can-drag", 164, 323, 27, "물뿌리개 끌기 펭귄", "물뿌리개가 저보다 커요. 꽃한테 가기 전에 제가 먼저 지치겠어요."],
    ["yard", "needle-thread", 178, 344, "petal-palette", 131, 308, 26, "꽃잎 팔레트 아기 말", "떨어진 꽃잎으로 물감을 만들었어요. 그림은 아직 한 장도 못 그렸지만요."],
    ["yard", "tea-fox", 166, 383, "florist-thimble", 164, 389, 30, "골무 뿔 사슴", "골무가 뿔에 쏙 맞았어요. 이제 바느질은 고개로 해야 해요."],
    ["yard", "tea-fan", 157, 317, "stem-splint", 37, 367, 29, "막대사탕 부목 양", "꽃대가 고개를 숙여서 막대사탕으로 받쳐 줬어요. 달콤하게 낫겠죠?"]
  ],
  'ribbon-shop': [
    ["ribbon-shop", "leaf-lens", 426, 384, "bloom-brooch", 426, 377, 29, "브로치 물주기 수달", "브로치 꽃도 목마를 것 같아서요. 딱 한 방울이면 된대요."],
    ["ribbon-shop", "balloon-hedgehog", 305, 373, "burlap-boots", 312, 352, 28, "모종 자루 장화 오리", "자루 장화가 폭신해요. 걸을 때마다 흙냄새가 솔솔 나요."],
    ["ribbon-shop", "kneeling-server", 274, 256, "spool-stool", 281, 260, 24, "리본 실패 판다", "리본 실패에 앉았는데 리본이 제 앞치마에서 나와요. 누가 감았죠?"],
    ["ribbon-shop", "flower-nap", 360, 317, "basket-bell", 395, 336, 27, "방울 배달 고양이", "살금살금 배달 중이에요. 딸랑— 아, 방울아 조용히 좀 해!"],
    ["ribbon-shop", "bow-robin", 367, 389, "pansy-portrait", 373, 394, 30, "팬지 닮은 너구리", "이 팬지 무늬, 제 눈가랑 똑같죠? 아무래도 먼 친척인가 봐요."],
    ["ribbon-shop", "race-fawn", 260, 371, "leaf-receipt", 254, 381, 29, "잎사귀 영수증 코끼리", "영수증 여기 있어요. 끝까지 읽으면 저녁이 될 거예요."],
    ["ribbon-shop", "sugar-swim", 362, 352, "twin-vases", 318, 317, 28, "꽃병 두 개 하마", "한 송이씩 공평하게 나눴어요. 그런데 이제 손이 없어요."],
    ["ribbon-shop", "applauding-beaver", 233, 344, "daisy-collar", 266, 308, 26, "꽃잎 목깃 토끼", "목깃을 꽃잎처럼 접었는데 진짜 꽃잎이 하나 숨었어요. 찾아보세요!"]
  ],
  'delivery': [
    ["delivery", "triangle-player", 539, 57, "box-window", 534, 75, 16, "상자 창문 햄스터", "꽃이 바깥 구경을 하고 싶대서 창문을 내 줬어요."],
    ["delivery", "shoulder-ride", 439, 133, "watering-spoon", 435, 134, 19, "찻숟가락 물주기 당나귀", "선인장은 물을 조금만 먹는대요. 딱 한 숟가락이에요."],
    ["delivery", "hammock-stand-nap", 507, 315, "bud-bonnet", 506, 320, 27, "꽃봉오리 모자 코알라", "봉오리가 추울까 봐 모자 위에 씌웠어요. 저보다 따뜻해 보여요."],
    ["delivery", "route-pointer", 520, 90, "petal-swatch", 516, 87, 17, "장미 색 맞추기 알파카", "앞치마랑 똑같은 색 장미를 찾았어요. 이제 장미가 제 옷 같아요."],
    ["delivery", "bubble-blower", 470, 125, "mint-sneeze", 461, 152, 20, "박하 재채기 두더지", "박하 냄새에 코가 뻥 뚫려요. 손수건은 미리 펴 뒀어요."],
    ["delivery", "clap-squirrels", 550, 86, "pot-buckle", 551, 82, 17, "화분 허리띠 원숭이", "걸을 때마다 새싹이 인사해요. 오늘 벌써 백 번은 인사했어요."],
    ["delivery", "florist-otter", 517, 60, "shears-bow", 509, 71, 16, "가위 리본 웜뱃", "가위에 리본을 달았더니 토끼 귀 같대요. 자르지는 않을게요."],
    ["delivery", "milk-pour", 453, 129, "rain-boot-vase", 450, 179, 21, "장화 꽃병 미어캣", "짝 잃은 장화에 꽃을 꽂았어요. 이제 하나도 안 외롭대요."],
    ["delivery", "berry-offer", 514, 73, "bouquet-sling", 504, 112, 18, "꽃다발 포대기 카피바라", "쉿, 꽃다발이 자고 있어요. 토닥토닥, 시들지 말고 푹 자렴."]
  ]
});

/* 꽃시장 가판대별 배치.
   동물과 소품은 진열대 주변 돌길에 세운다. */
{
  const market = stagePacks['flower-market'];
  const wrapper = market.zones.flatMap(zone => zone.objects)
    .find(item => item.art === 'animals/tablecloth-ghost');
  wrapper.art = 'animals/wrapper-tangle';
  market.labels[wrapper.art] = '꽃 포장지에 갇힌 토끼';
  market.voices['wrapper-tangle'] = '리본을 묶다가 제가 꽃다발이 됐어요. 한 송이 더 꽂아 주실래요?';

  // 매대 앞쪽 중앙의 발 좌표(600×400). 같은 상품을 다루는 친구들을 여러 매대에 나눈다.
  const stalls = {
    yard: [[79,109],[155,88],[228,99],[104,161],[51,238],[118,211],[200,226],
      [57,302],[221,302],[109,350],[229,370]],
    'ribbon-shop': [[201,161],[323,172],[295,247],[144,270],[327,323],[402,364],[364,114]],
    delivery: [[515,109],[427,159],[467,151],[529,176],[390,220],[470,225],
      [568,218],[438,270],[554,281],[366,277],[482,320]],
  };
  addLocalScenes(market.zones, market.voices, market.labels, {
    yard: [['animals/tulip-sniffer', 96, 125, 28, '튤립 향을 맡는 토끼', '한 송이만 받았는데 코끝에 봄이 가득해요.']],
    'ribbon-shop': [['animals/ribbon-seller', 306, 260, 26, '체크 리본 상인 다람쥐', '이 체크무늬는 어때요? 제 귀에 묶어 보니 웃을 때마다 살랑거려요.']],
  });
  // 네 동물의 자리를 먼저 확보해 리본과 꽃 사이로 다른 손님이 끼지 않게 한다.
  const pairedSeats = {
    'animals/bucket-hedgehog': [69, 124], 'animals/tulip-sniffer': [96, 125],
    'animals/ribbon-choice': [286, 261], 'animals/ribbon-seller': [306, 260],
  };
  const allStalls = Object.values(stalls).flat();
  const occupied = [];
  for (const item of market.zones.flatMap(zone => zone.objects)) {
    const seat = pairedSeats[item.art];
    if (!seat) continue;
    [item.x, item.y] = seat;
    occupied.push({ x: item.x, y: item.y, size: item.size, width: item.size * .52 });
  }
  const blanket = market.mySpot.blanket;
  const shiftX = 532 - blanket.x, shiftY = 369 - blanket.y;
  for (const point of [...market.mySpot.hides, ...market.mySpot.propSlots, ...market.mySpot.guestSlots]) {
    point[0] += shiftX;
    point[1] += shiftY;
  }
  blanket.x += shiftX;
  blanket.y += shiftY;

  // Foot positions beside a counter, and in the aisle immediately in front of it.
  const offsets = [[-27,2],[26,-2],[-10,15],[12,19],[-36,16],[38,14],
    [-25,29],[25,32],[0,35],[-38,-12],[40,-14]];
  function placeAtStall(item, stall, width) {
    let best = Infinity;
    for (const [dx,dy] of offsets) {
      const x = stall[0] + dx, y = stall[1] + dy;
      if (x < width + 3 || x > 597 - width || y > 392) continue;
      if (x > 496 && x < 571 && y > 341) continue; // guest blanket
      let cost = Math.hypot(dx,dy) * .08;
      for (const [sx,sy] of allStalls) {
        if (Math.abs(x-sx) < 20 && y < sy-2 && y > sy-41) cost += 400;
      }
      for (const other of occupied) {
        const horizontal = Math.max(0, width + other.width + 3 - Math.abs(x-other.x));
        const vertical = Math.max(0, Math.min(y,other.y) - Math.max(y-item.size,other.y-other.size) + 2);
        cost += horizontal * vertical;
      }
      if (cost < best) { best = cost; item.x = x; item.y = y; }
    }
    occupied.push({ x:item.x, y:item.y, size:item.size, width });
  }
  const focal = new Set([...market.requests.flatMap(request => request.fixed), 'twin-vases','wrapper-tangle']);
  const hosts = [];
  for (const zone of market.zones) {
    const counters = stalls[zone.id];
    const animals = zone.objects.filter(o => o.art.startsWith('animals/'));
    animals.sort((a,b) => Number(focal.has(b.art.slice(8))) - Number(focal.has(a.art.slice(8))));
    let next = 0;
    for (const item of [...animals, ...zone.events.map(e => e.layout),
      ...zone.objects.filter(o => !o.art.startsWith('animals/'))]) {
      const stall = counters[next++ % counters.length];
      if (!pairedSeats[item.art]) placeAtStall(item, stall, item.size * (item.art ? .44 : .7));
    }
    hosts.push(...animals.filter(o => !focal.has(o.art.slice(8))));
  }
  // 자동 배치 뒤 차양 밖 돌길에 서는 자리. 비버와 꽃을 고르는 오리는 서로 마주 본다.
  refineStageSpots(market, [
    ['animals/rose-postmouse', 390, 112, 390, 115],
    ['animals/shears-bow', 527, 128, 527, 122],
    ['animals/stamp-pad', 328, 130, 319, 118],
    ['animals/pot-sleeve', 130, 159, 130, 156],
    ['animals/rain-boot-vase', 465, 173, 468, 170],
    ['animals/flower-pannier', 555, 174, 546, 174],
    ['animals/crate-strap', 391, 175, 385, 166],
    ['props/paired-pails', 335, 191, 332, 188],
    ['animals/spoke-daisy', 558, 233, 558, 227],
    ['animals/sleepy-watering', 380, 235, 389, 235],
    ['animals/watering-cap', 580, 237, 583, 246],
    ['animals/bouquet-dilemma', 190, 241, 213, 317],
    ['animals/sketching-owl', 41, 253, 41, 247],
    ['animals/extra-stem', 225, 258, 236, 315],
    ['props/apron-hook', 200, 261, 204, 281],
    ['animals/ribbon-measure', 333, 261, 336, 264],
    ['animals/bud-bonnet', 464, 268, 461, 268],
    ['animals/pansy-portrait', 320, 279, 320, 270],
    ['props/watering-parade', 295, 282, 304, 291],
    ['animals/book-peek', 211, 317, 190, 241],
    ['animals/sneeze-bouquet', 428, 362, 425, 362],
    ['props/seed-gallery', 375, 366, 381, 360],
  ]);
  market.onAwning = (x, y) => allStalls.some(([sx, sy]) =>
    Math.abs(x - sx) < 21 && y > sy - 53 && y < sy - 9);
  // 손님도 장터 전체에 분산하고 주인공의 얼굴 앞은 비워 둔다.
  const featured = market.zones.flatMap(z => z.objects).filter(o => pairedSeats[o.art] || ['animals/extra-stem', 'animals/bouquet-dilemma'].includes(o.art) || focal.has(o.art.slice(8)));
  const guestSites = hosts.map(o => [o.x + (o.x < 300 ? 6 : -6), o.y - 8])
    .filter(([x,y]) => featured.every(o => Math.abs(x-o.x) > 22 || Math.abs(y-o.y) > 25));
  market.hides = guestSites.filter((_,i) => i % 2 === 0);
  market.coverSpots = guestSites.filter((_,i) => i % 2 === 1);
  market.foreground = [[[0, 0], [116, 0], [0, 69]], [[575, 0], [600, 0], [600, 75]], [[0, 350], [98, 400], [0, 400]], [[600, 332], [600, 400], [506, 400]]];
}
