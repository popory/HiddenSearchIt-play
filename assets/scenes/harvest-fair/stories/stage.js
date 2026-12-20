'use strict';

/* 열 번째 스테이지 · 가을 숲 수확 장터. 기획: docs/stages/harvest-fair/README.md
   좌표는 600×400 도면 기준 임시값이다. 배경(R29)이 들어오면 밤나무·천막·무대에 맞춰 다시 잡는다. */
registerStage({
  id: 'harvest-fair', order: 10, ready: true,
  name: '가을 숲 수확 장터', sub: '밤송이와 호박이 모이는 금빛 오후의 숲속 장터',
  swatch: '#d7a267', surround: '#4d4136', look: { animalShadow: 74, propShadow: 60 },
  ambient: ['leaf-fall-a', 'leaf-fall-b', 'market-flag-a', 'market-flag-b'],
  /* 배경 효과: 단풍잎이 팔랑 떨어지고 장터 천막 위 깃발이 펄럭인다 */
  effects: [
    { type: 'fall', frames: ['leaf-fall-a', 'leaf-fall-b'], size: 10, count: 14, speed: .03, sway: 22, region: [0, -10, 600, 410] },
    { type: 'spot', frames: ['market-flag-a', 'market-flag-b'], size: 11, period: .6, spots: [[224, 80], [357, 80], [176, 142], [368, 155], [520, 30]] },
  ],
  celebrate: ['leaf-fall-a', 'leaf-fall-b'],
  /* 피크닉에서 놀러 온 구경꾼(그림은 피크닉 것을 같이 쓴다). 숨는 자리 사이 빈 땅에 둔다. */
  visitors: [
    ['orange-peel', 225, 375], ['rose-postmouse', 186, 328], ['tea-fan', 450, 206], ['reading-badger', 428, 198], ['pear-polish', 54, 204], ['flower-nap', 410, 300],
    ['ribbon-tug', 526, 168], ['apple-bonk', 526, 340], ['fruit-tally', 50, 240], ['harvest-rabbit', 86, 172],
  ],
  /* 밀집도 보강: 피크닉 수준(동물 약 100명)으로 채운 무리. 이 스테이지 고유 구경꾼(R38·R39)이 오면 차례로 바꾼다. */
  /* 배경 소품 채우기(2026-12-03, 빌려 온 소품은 R52 고유 소품으로 바꿈): [그림, x, y, 높이, 뒤집기, 원래 스테이지]. 빈 땅·구경꾼 옆에 고르게 둔다 */
  props: [
    ['chestnut-basket', 284, 392, 16.2], ['cider-barrel', 447, 230, 16.3], ['big-scale', 294, 162, 17.7, 1], ['gourd-basket', 42, 228, 13, 1],
    ['leaf-pile', 391, 392, 18.5, 1], ['bunting-post', 406, 133, 21, 1], ['chestnut-basket', 584, 117, 10.4], ['pie-table', 304, 225, 14],
    ['pumpkin-lantern', 340, 355, 15.4], ['apple-bob-tub', 449, 391, 15, 1], ['maple-wreath', 84, 186, 13.4], ['big-scale', 503, 389, 25.3],
    ['scale-chest', 308, 70, 10.6, 1], ['squash-wagon', 193, 342, 17.3], ['apple-crate-stack', 588, 343, 21.6], ['ribbon-pumpkin', 120, 285, 14, 1],
    ['small-scarecrow', 331, 288, 19.9, 1], ['corn-sheaf', 138, 230, 16.4, 1], ['cider-service', 421, 314, 9.2], ['hay-bale-stack', 379, 82, 12, 1],
    ['chestnut-brazier', 61, 129, 10.6], ['jam-shelf', 268, 331, 21, 1], ['grain-sacks', 227, 181, 12], ['scale-chest', 162, 102, 11.4],
    ['maple-hamper', 282, 108, 10.1], ['small-scarecrow', 265, 74, 13.4], ['cider-service', 577, 393, 10.4, 1], ['corn-sheaf', 388, 261, 17.2, 1],
    ['apple-crate-stack', 342, 82, 13.6], ['small-scarecrow', 163, 266, 19.3, 1],
  ],
  crowd: [
    /* 밀집도 보강(2026-12-03 품질 점검): 숨는 자리 중 다른 그림과 떨어진 빈 땅에 구경꾼을 더 세운다 */
    ['knitting-mouse', 130, 186], ['fork-juggle', 156, 162], ['needle-thread', 526, 358], ['daisy-sniff', 458, 276], ['fiddler', 78, 200], ['kerchief-giggle', 332, 170], ['triangle-player', 112, 120], ['strap-knot', 190, 300],
    ['fiddler', 324, 215], ['sugar-swim', 450, 340], ['flag-wave', 219, 390], ['carrot-magician', 398, 266], ['milk-pour', 419, 332], ['berry-spines', 343, 265],
    ['sideways-book', 164, 320], ['butterfly-paw', 472, 172], ['book-peek', 514, 180], ['bow-robin', 85, 231], ['balloon-hedgehog', 192, 361], ['cup-catch', 305, 319],
    ['cream-whisk', 154, 304], ['wool-loop', 482, 122], ['jam-salute', 415, 351], ['kite-tangle', 339, 155], ['tea-fox', 228, 168], ['dish-hedgehog', 494, 176],
    ['cake-face', 130, 284], ['race-fawn', 222, 346], ['daisy-sniff', 437, 285], ['juice-giggle', 265, 381], ['scarecrow-pretend', 498, 108], ['mushroom-reader', 520, 151],
    ['audience-granny', 245, 140], ['butterfly-kitten', 576, 350], ['tart-pride', 110, 232], ['map-reader', 143, 181], ['cherry-earrings', 170, 304], ['twig-conductor', 262, 205],
    ['dough-knead', 552, 361], ['back-stretch', 306, 134], ['sketching-owl', 514, 284], ['pancake-chick', 405, 280], ['hamper-cat', 442, 152], ['cherry-scooter', 394, 324],
    ['clap-squirrels', 474, 290], ['apron-yawn', 71, 245], ['strap-knot', 548, 292], ['lemon-squeeze', 164, 142], ['shoulder-ride', 310, 182], ['crate-pusher', 248, 226],
    ['pear-wobble', 546, 340], ['bubble-blower', 381, 164], ['painter-watch', 302, 198], ['scarf-dream', 196, 310], ['florist-otter', 69, 212], ['icing-taste', 86, 252],
    ['tea-sniffer', 536, 158], ['page-turn', 406, 252], ['horn-turtle', 253, 365], ['fork-juggle', 250, 340], ['spoon-cheer', 130, 300], ['cupcake-mole', 128, 140],
    ['stage-bow', 319, 335], ['wool-winder', 312, 160], ['saucer-bow', 218, 190], ['tart-mouse', 247, 208], ['leaf-lens', 351, 146], ['route-pointer', 134, 240],
    ['napkin-rabbit', 396, 355], ['applauding-beaver', 558, 128],
  ],
  locals: {
    'apple-carrier': ['사과 바구니 사슴', '사과를 한가득 나르는 중이에요. 맨 위 사과는 턱으로 꼭 누르고 있어요. 말 걸면 떨어져요.'],
    'mushroom-picker': ['버섯 고르는 오리', '이 버섯 모자가 제 모자랑 똑같아요. 버섯이 저를 따라 한 걸까요?'],
    'yarn-shopper': ['털실 사는 양', '털실을 샀는데 털실 끝이 제 털이랑 이어져 있어요. 집에 가면서 저절로 감길 거예요.'],
    'leaf-confetti': ['낙엽 던진 거북', '낙엽을 높이 던졌더니 단풍잎 하나가 콧수염이 됐어요. 오늘은 멋쟁이 거북이에요.'],
    'pumpkin-cheerer': ['호박 응원 곰', '호박 굴리기 응원단이에요! 응원 술 대신 작은 호박을 흔들어요. 팔이 조금 무거워요.'],
    'jam-carrier': ['잼 병 비버', '잼 병을 조심조심 들고 가요. 콧등에 묻은 잼은 나중에 먹으려고 아껴 뒀어요.'],
    'chestnut-roaster': ['밤 굽는 너구리', '밤이 탁 튀어서 제 모자 속에 쏙 들어갔어요. 모자 속이 따끈따끈해요.'],
    'straw-sentinel': ['허수아비 흉내 당나귀', '허수아비 흉내를 냈더니 참새가 팔 위에서 졸아요. 참새를 쫓는 게 아니라 재우는 허수아비예요.'],
  },
  moreStories: [
    { zone: 'market-row', image: 'apple-bob', x: 240, y: 202, size: 22, caption: '사과즙 통에 뜬 사과를 손 안 쓰고 입으로 건지기! 코까지 담근 친구가 사과 대신 사과즙 한 모금만 건졌어요.' },
    { zone: 'market-row', image: 'yarn-tangle', x: 345, y: 326, size: 22, caption: '털실 천막에서 실을 고르다 셋이 한 실에 묶였어요. 풀려고 돌수록 예쁜 목도리 모양이 돼 가요.' },
    { zone: 'chestnut-woods', image: 'mushroom-umbrella', x: 60, y: 242, size: 22, caption: '맑은 날인데 낙엽비가 쏟아져요. 셋이 큰 버섯 아래로 쏙. 버섯도 우산 노릇이 처음이라 조금 뿌듯해 보여요.' },
    { zone: 'chestnut-woods', image: 'leaf-jump', x: 188, y: 218, size: 22, caption: '낙엽 더미에 줄지어 풍덩! 그런데 마지막 친구가 뛰어든 곳에는 낙엽 대신 고슴도치가 웅크리고 있었어요.' },
    { zone: 'chestnut-woods', image: 'chestnut-roast', x: 215, y: 332, size: 22, caption: '밤 굽는 화로 앞에서 다들 손을 호호. 밤이 탁 터질 때마다 셋이 동시에 펄쩍 뛰어요.' },
    { zone: 'weigh-stage', image: 'scale-tug', x: 486, y: 192, size: 20, caption: '저울 양쪽에 올라 누가 더 무거운지 겨뤄요. 둘 다 숨을 참고 버티는데 저울은 꿈쩍도 안 해요.' },
    { zone: 'market-row', image: 'pie-sniff', x: 250, y: 152, size: 20, caption: '파이 진열대 앞에서 다섯 코가 킁킁. 다 같이 몸을 기울였더니 진열대가 기우뚱, 파이 하나가 미끄러지는 중이에요.' },
    { zone: 'chestnut-woods', image: 'burr-brush', x: 92, y: 138, size: 20, caption: '곰이 밤송이를 집을 솔을 찾다가 옆의 고슴도치에게 솔을 들이댔어요. 고슴도치가 "저는 솔이 아니에요" 하며 진짜 빗을 내밀어요.' },
    { zone: 'chestnut-woods', image: 'leaf-basket', x: 112, y: 316, size: 20, caption: '낙엽 바구니 속 밤이 혼자 움직여 토끼가 깜짝 놀랐어요. 밤 아래서 생쥐가 고개를 쏙 내밀어요. 밤 운반 담당이래요.' },
    { zone: 'chestnut-woods', image: 'acorn-caps', x: 162, y: 350, size: 20, caption: '오리와 다람쥐가 도토리 모자를 크기별로 고르다가, 제일 작은 것을 달팽이에게 씌워 줬어요. 달팽이가 멋쟁이가 됐어요.' },
    { zone: 'chestnut-woods', image: 'stump-knock', x: 115, y: 205, size: 20, caption: '두더지가 통나무가 속이 비었는지 귀를 대 보는데, 반대편에서 딱따구리가 톡톡 대답해요. 통나무 전화가 개통됐어요.' },
    { zone: 'chestnut-woods', image: 'pumpkin-print', x: 19, y: 216, size: 20, caption: '호박을 옮긴 자리에 잎 모양 도장이 찍혀 있어요. 아기 멧돼지와 토끼가 발을 대 보며 누구 발자국인지 맞혀 봐요.' },
    { zone: 'chestnut-woods', image: 'nut-slide', x: 199, y: 154, size: 20, caption: '사슴이 나무껍질 미끄럼틀로 밤을 굴려 보내는데, 받는 햄스터 앞에 밤 대신 달팽이가 미끄러져 왔어요. 달팽이는 신났어요.' },
    { zone: 'chestnut-woods', image: 'twig-rake', x: 100, y: 296, size: 20, caption: '비버가 앙상한 나뭇가지로 낙엽을 긁어모으다가 사슴을 가리켜요. 사슴 뿔에만 낙엽이 수북이 걸려 있었거든요.' },
    { zone: 'market-row', image: 'jar-mittens', x: 351, y: 138, size: 20, caption: '잼 병을 못 여는 너구리에게 오리가 고무장갑을 내밀었는데, 장갑 한 짝에서 병아리가 나와요. 병아리 장갑이었어요.' },
    { zone: 'market-row', image: 'squash-phone', x: 324, y: 223, size: 20, caption: '생쥐가 목이 긴 호박을 전화기처럼 들었어요. 반대편 끝에서 오소리 상인이 "호박 사세요" 하고 속삭여요.' },
    { zone: 'market-row', image: 'corn-silk', x: 437, y: 293, size: 20, caption: '양 상인이 옥수수수염을 다듬는 옆에서, 아기 곰이 수염을 턱에 붙이고 점잖은 할아버지 흉내를 내요.' },
    { zone: 'market-row', image: 'apple-peel', x: 408, y: 355, size: 20, caption: '비버가 사과 껍질을 한 번도 안 끊고 깎는 중이에요. 길게 늘어진 껍질을 토끼가 줄자 삼아 키를 재요.' },
    { zone: 'market-row', image: 'pear-mittens', x: 246, y: 392, size: 20, caption: '거북이 배를 담을 망을 찾는데, 햄스터가 망을 양팔에 끼고 있어요. 거북이 작은 권투 장갑을 내밀며 "이게 더 어울려요".' },
    { zone: 'market-row', image: 'mushroom-bell', x: 222, y: 354, size: 20, caption: '여우가 버섯 모양 종을 땡 치자, 옆의 새가 진짜 버섯을 톡톡 두드리며 고개를 갸웃해요. 왜 이건 소리가 안 나죠?' },
    { zone: 'market-row', image: 'basket-bottom', x: 361, y: 271, size: 20, caption: '오소리가 큰 바구니 바닥을 고치는데, 구멍으로 두더지가 당근을 계속 쑥쑥 내밀어요. 바구니가 저절로 채워져요.' },
    { zone: 'weigh-stage', image: 'ribbon-podium', x: 546, y: 123, size: 26, caption: '사슴이 우승 리본을 달아 주려다, 호박 꼭지에 앉은 참새 가슴에 달아 버렸어요. 참새가 얼떨결에 일등이 됐어요.' },
    { zone: 'weigh-stage', image: 'scale-feather', x: 580, y: 130, size: 20, caption: '비버가 저울 눈금을 맞추려고 깃털을 덜어 내는데, 오리가 깃털 끝을 잡고 간지러워 몸을 비틀어요.' },
    { zone: 'weigh-stage', image: 'pumpkin-tape', x: 440, y: 130, size: 20, caption: '토끼가 단호박 둘레를 재는데 줄자가 모자라요. 꼬리 긴 여우가 꼬리 끝을 맞대 줘서 겨우 다 쟀어요.' },
    { zone: 'weigh-stage', image: 'podium-steps', x: 413, y: 116, size: 20, caption: '시상대 맨 위에 오르고 싶은 생쥐에게 거북 심판이 작은 호박을 계단처럼 굴려 줘요. 한 칸, 두 칸, 영차.' },
    { zone: 'weigh-stage', image: 'cheer-clappers', x: 548, y: 292, size: 20, caption: '고슴도치가 박수를 치고 싶은데 양손에 밤을 들고 있어요. 비버가 밤끼리 딱딱 부딪혀 박수 소리를 내 줘요.' },
    { zone: 'weigh-stage', image: 'medal-munch', x: 520, y: 151, size: 20, caption: '금메달을 목에 건 햄스터가 한 입 앙. 곰 심판이 똑같은 호박 쿠키를 들어 보이며 "그건 과자 메달이란다" 하고 웃어요.' },
  ],
  zones: [
    {
      id: 'chestnut-woods', name: '밤나무 숲',
      objects: [
        { art: 'animals/chestnut-hat-hedgehog', x: 60, y: 182, size: 27 },
        { art: 'animals/leaf-pile-fox', x: 120, y: 166, size: 26 },
        { art: 'animals/pumpkin-roll-boar', x: 120, y: 262, size: 31 },
        { art: 'props/leaf-pile', x: 165, y: 152, size: 16 },
      ],
      events: [
        { image: 'pumpkin-roll', layout: { x: 140, y: 332, size: 27 },
          caption: '셋이 영차영차 밀던 큰 호박이 언덕을 만나자 혼자 데굴데굴. 이제 다 같이 호박을 쫓아가요. 호박이 제일 빨라요.' },
      ],
    },
    {
      id: 'market-row', name: '장터 천막 거리',
      objects: [
        { art: 'animals/cider-squirrel', x: 185, y: 242, size: 30 },
        { art: 'animals/straw-share-mice', x: 278, y: 230, size: 32 },
        { art: 'animals/jam-taste-bear', x: 364, y: 242, size: 30 },
        { art: 'props/cider-barrel', x: 215, y: 247, size: 16 },
      ],
      events: [
        { image: 'jam-tasting', layout: { x: 300, y: 372, size: 27 },
          caption: '잼 맛보기 줄 맨 앞의 아기 곰이 숟가락을 세 개째 물었어요. 뒤에 선 친구들은 기다리다 그냥 빵을 먼저 꺼냈어요.' },
      ],
    },
    {
      id: 'weigh-stage', name: '저울 시합 무대',
      objects: [
        { art: 'animals/farmer-bear', x: 470, y: 142, size: 25 },
        { art: 'animals/float-scale-mouse', x: 532, y: 98, size: 22 },
        { art: 'animals/judge-owl', x: 560, y: 142, size: 25 },
        { art: 'props/big-scale', x: 495, y: 99, size: 20 },
      ],
      events: [
        { image: 'scarecrow-crows', layout: { x: 426, y: 216, size: 24 },
          caption: '허수아비 어깨에 참새들이 나란히. 허수아비 모자로 둥지를 짓는 중이에요. 허수아비도 싫지는 않은 얼굴이에요.' },
      ],
    },
  ],
  hides: [
    [40, 200], [70, 230], [142, 314], [170, 334], [250, 150],
    [300, 140], [294, 210], [260, 220], [320, 320], [250, 380], [340, 280], [440, 130], [580, 130],
    [398, 156], [480, 190], [510, 168], [548, 312], [420, 280], [492, 282], [400, 340],
    [560, 370], [200, 370],
  ],
  mySpot: {
    blanket: { art: 'props/picnic-blanket', x: 480, y: 362, size: 26 },
    propSlots: [[450, 350], [512, 350], [457, 378], [505, 378]],
    guestSlots: [[465, 345], [487, 347], [515, 372]],
    guestScale: .8, hides: [[481, 368]],
    propSize: { 'chestnut-basket': 13, 'maple-wreath': 15, 'pumpkin-lantern': 13 },
  },
  labels: {
    'props/hay-bale-stack': '건초 더미 탑', 'props/jam-shelf': '잼 선반', 'props/pie-table': '파이 대회 탁자', 'props/gourd-basket': '조롱박 바구니',
    'props/bunting-post': '깃발 기둥', 'props/apple-bob-tub': '사과 건지기 통', 'props/grain-sacks': '곡식 자루 셋', 'props/ribbon-pumpkin': '상 받은 큰 호박',
    'animals/chestnut-hat-hedgehog': '밤송이 모자 고슴도치', 'animals/leaf-pile-fox': '낙엽 속 여우', 'animals/pumpkin-roll-boar': '호박 미는 아기 멧돼지',
    'animals/cider-squirrel': '사과즙 가게 다람쥐', 'animals/straw-share-mice': '빨대 나눠 문 생쥐들', 'animals/jam-taste-bear': '잼 맛보는 아기 곰',
    'animals/farmer-bear': '호박 농부 곰', 'animals/float-scale-mouse': '저울에 뜬 생쥐', 'animals/judge-owl': '심판 부엉이',
    'props/leaf-pile': '낙엽 무더기', 'props/cider-barrel': '사과즙 통', 'props/big-scale': '큰 저울',
    'props/chestnut-basket': '밤 바구니', 'props/maple-wreath': '단풍 리스', 'props/pumpkin-lantern': '호박 등불',
    'props/picnic-blanket': '내 단풍나무 돗자리',
  },
  requests: [
    {
      id: 'chestnut-pickers', title: '밤 줍는 친구들', from: '밤 줍기 대장 고슴도치',
      text: '밤을 다 주웠는데 친구들이 낙엽 속으로 사라졌어요! 숲의 우리 셋과 같이 주울 손님 셋을 찾아 주세요.',
      fixed: ['chestnut-hat-hedgehog', 'leaf-pile-fox', 'pumpkin-roll-boar'], guests: 3, gift: 'props/chestnut-basket',
      thanks: '다 찾았다! 그런데 왜 밤송이가 하나 더… 아, 이건 제 모자네요.',
    },
    {
      id: 'market-guests', title: '장터 손님들', from: '사과즙 가게 다람쥐',
      text: '사과즙이 다 팔렸는데 빨대가 모자라요. 장터의 우리 셋과 구경 온 손님 셋을 찾아 주세요.',
      fixed: ['cider-squirrel', 'straw-share-mice', 'jam-taste-bear'], guests: 3, gift: 'props/maple-wreath',
      thanks: '다 모였다! 빨대 하나로 다섯이 나눠 마시니까 금방 비네요.',
    },
    {
      id: 'pumpkin-contest', title: '호박을 굴린 친구들', from: '호박 농부 곰',
      text: '제일 큰 호박을 굴려 왔는데 같이 민 친구들이 안 보여요. 무대의 우리 셋과 응원 온 손님 셋을 찾아 주실래요?',
      fixed: ['farmer-bear', 'float-scale-mouse', 'judge-owl'], guests: 3, gift: 'props/pumpkin-lantern',
      thanks: '일등! 저울에 올라탄 생쥐가 너무 가벼워서 호박이 두 배 무거워 보였대요.',
    },
  ],
  clues: {
    'chestnut-hat-hedgehog': '밤송이를 모자로 쓴 고슴도치예요. 바구니에 밤이 가득해요.',
    'leaf-pile-fox': '낙엽 무더기에서 꼬리만 나온 여우예요. 하늘색 목도리 끝도 살짝 보여요.',
    'pumpkin-roll-boar': '자기보다 큰 호박을 미는 아기 멧돼지예요. 호박 위에 무당벌레가 탔어요.',
    'cider-squirrel': '사과즙 통 앞에서 컵을 건네는 다람쥐예요. 통 꼭지에서 즙이 발로 똑똑 떨어져요.',
    'straw-share-mice': '큰 컵 하나에 빨대 셋을 꽂고 같이 마시는 생쥐 셋이에요.',
    'jam-taste-bear': '잼 숟가락을 입에 문 아기 곰이에요. 눈은 벌써 다음 병을 보고 있어요.',
    'farmer-bear': '멜빵바지 곰이 호박에 기대 있어요. 호박에 자기 얼굴을 그려 넣었어요.',
    'float-scale-mouse': '저울 한쪽에 올라탔다가 저울과 함께 공중에 붕 뜬 생쥐예요.',
    'judge-owl': '심판 리본을 단 부엉이예요. 돋보기에 자기 눈이 크게 비쳐요.',
  },
  voices: {
    'chestnut-hat-hedgehog': '밤송이 모자는 제일 따뜻하고 제일 안 들켜요. 다들 저를 바구니에 담으려고 해서 문제지만요.',
    'leaf-pile-fox': '낙엽 속은 바스락바스락 아주 아늑해요. 꼬리는 일부러 내놓은 거예요. 찾기 쉬우라고요.',
    'pumpkin-roll-boar': '영차! 호박이 저보다 크지만 제가 더 고집이 세요. 무당벌레 손님, 꽉 잡으세요!',
    'cider-squirrel': '사과즙 한 잔 드세요! 제 발이요? 발도 한 잔 마시는 중이에요.',
    'straw-share-mice': '하나, 둘, 셋 하면 같이 마셔요! …누가 둘에서 마셨어요?',
    'jam-taste-bear': '딸기, 사과, 밤잼… 맛보기는 한 숟가락이라고 했는데, 한 숟가락씩이요.',
    'farmer-bear': '이 호박은 저를 닮았어요. 제가 그려서 그래요. 그래도 닮았죠?',
    'float-scale-mouse': '저울에 올라갔더니 하늘이 가까워졌어요. 내려가는 법은 아무도 안 알려 줬어요.',
    'judge-owl': '음, 아주 훌륭한 눈이군요. 호박 말고, 돋보기 속의 제 눈이요.',
  },
  propLines: {
    'hay-bale-stack': '맨 위에 호박 하나가 왕처럼 앉았어요. 내려올 생각이 전혀 없대요.',
    'jam-shelf': '잼 병 하나의 뚜껑 천이 삐딱한 베레모 같아요. 그 병만 예술가 잼이에요.',
    'pie-table': '파이 하나에 한 입 자국이 났어요. 심사 위원이 먼저 맛을 봤대요.',
    'gourd-basket': '조롱박 하나가 오리 모양이에요. 꽥 소리는 아직 연습 중이에요.',
    'bunting-post': '깃발 중 하나는 진짜 단풍잎이에요. 바람 타고 와서 슬쩍 끼었대요.',
    'apple-bob-tub': '사과 하나가 잎 고리를 튜브처럼 끼고 둥둥 떠요. 건지기 제일 어려운 사과예요.',
    'grain-sacks': '자루 하나가 꾸벅 졸듯 기울었어요. 장터 구경에 지쳤나 봐요.',
    'ribbon-pumpkin': '호박보다 리본이 더 커요. 리본에 가려서 수상 소감도 못 했대요.',
    'leaf-pile': '바스락 낙엽 무더기예요. 꼬리 끝이 살랑 삐져나왔어요. 누구 꼬리인지는 바스락만 알아요.',
    'cider-barrel': '사과즙 통 꼭지에서 한 방울씩 똑똑. 그 아래 개미 셋이 차례로 컵을 들고 서 있어요.',
    'big-scale': '큰 저울 한쪽 접시에 도토리 하나. 그런데 저울은 그쪽으로 기울어 있어요. 아주 무거운 도토리래요.',
    'chestnut-basket': '알밤이 가득한 바구니예요. 맨 위 밤 하나는 가시가 덜 벗겨져 고슴도치 흉내를 내요.',
    'maple-wreath': '빨간 단풍잎으로 엮은 리스예요. 바람이 불 때마다 한 장씩 자리를 바꿔요.',
    'pumpkin-lantern': '웃는 얼굴을 새긴 호박 등불이에요. 불을 켜면 웃음이 조금 더 커져요.',
    'picnic-blanket': '단풍나무 아래 돗자리예요. 장터에서 만난 친구와 선물을 여기로 초대할 수 있어요.',
  },
  guestLines: {
    rabbit: '사과 타르트 대회에 나가려고 왔어요. 조끼 주머니에 몰래 맛볼 사과도 하나 챙겼어요.',
    fox: '빨간 목도리가 단풍이랑 똑같아서 낙엽 무더기에 들어가면 아무도 못 찾아요. 그래서 안 들어가요.',
    hedgehog: '밤송이랑 헷갈릴까 봐 오늘은 가시에 리본을 묶었어요. 밤송이는 리본이 없거든요.',
    otter: '사과즙에 뜬 사과를 입으로 건지는 놀이를 하러 왔어요. 수영 실력은 여기서도 통해요.',
    badger: '일등 호박이랑 사진을 찍었어요. 호박에 그려진 얼굴이 저보다 잘 나왔어요.',
    squirrel: '단풍을 그리려고 빨강, 주황, 노랑을 챙겼어요. 섞었더니 도토리 색이 됐어요.',
    frog: '호박 왕관 대회가 있다고 해서 왕관을 쓰고 왔는데 호박에 씌우는 대회였어요.',
    owl: '저울 심판 부엉이의 친구예요. 대신 돋보기를 닦아 주러 왔어요. 반짝반짝.',
    mouse: '털실 천막에서 실을 사러 왔어요. 겨울이 오기 전에 목도리를 열 개는 떠야 해요.',
    lanterncat: '해가 일찍 지는 가을이라 등불을 챙겼어요. 호박 등불들과 나란히 서면 형제 같아요.',
  },
});

addLocalScenes(stagePacks['harvest-fair'].zones, stagePacks['harvest-fair'].voices, stagePacks['harvest-fair'].labels, {
  "chestnut-woods": [
    ["animals/nut-tongs", 58, 148, 21.4, "밤 집게 멧돼지", "밤 집게로 제 콧등에 박힌 밤가시를 빼는 중이에요. 살살, 아주 살살."],
    ["animals/burr-shoe", 142, 125, 21.2, "빈 밤송이 족제비", "빈 밤송이에 발을 넣었더니 폭신한 털신 같아요. 사뿐사뿐 걸어요."],
    ["animals/leaf-sifter", 288, 98, 21, "낙엽 체 오리", "낙엽을 체에 치다가 제 꼬리깃을 낙엽인 줄 알았어요. 깜빡 속았어요."],
    ["animals/chestnut-pouch", 50, 164, 22.5, "밤 주머니 다람쥐", "밤 주머니가 꽉 찼어요. 그럼 이제 볼에 넣어도 되겠죠?"],
    ["animals/moss-cap", 146, 146, 22.2, "이끼 모자 개구리", "이끼 모자를 꾹 눌러 썼더니 눈만 봉긋 나와요. 숲에 숨기 딱 좋죠?"],
    ["animals/stump-drum", 150, 291, 26.9, "속 빈 밤나무 토막 두더지", "나무 토막을 두드렸는데 생각보다 소리가 커서 제가 귀를 막았어요."],
    ["animals/acorn-whistle", 88, 268, 29.9, "도토리 피리 사슴", "도토리 피리를 불었더니 도토리 모자가 코끝에 붙었어요. 소리도 났어요!"],
    ["animals/twig-yoke", 26, 172, 21.9, "작은 나뭇가지 멜대 비버", "멜대 한쪽이 비어서 제 꼬리를 매달았어요. 이제 균형이 딱 맞아요."],
    ["animals/nut-sled", 110, 276, 26.3, "나무껍질 썰매 햄스터", "썰매에 밤을 하나 실었는데 너무 무거워요. 땀 좀 닦고 갈게요."],
    ["animals/leaf-gaiters", 88, 161, 22.5, "낙엽 각반 고슴도치", "낙엽 각반을 맸더니 등에 붙은 잎까지 알록달록해요. 가을 옷 완성!"]
  ],
  "market-row": [
    ["animals/pear-wrap", 254, 295, 26.7, "배 한 알 거북", "배를 종이로 싸다 보니 제 머리에도 종이가 접혔어요. 저도 선물인가요?"],
    ["animals/jam-knife", 259, 314, 27.7, "잼 칼 수달", "잼 칼을 핥기 전에 제 혀가 자두색인지 먼저 확인했어요. 벌써 맛봤나 봐요."],
    ["animals/wool-swatch", 400, 174, 23.3, "털실 색 견본 양", "털실 견본을 몸에 대니 한 칸이 감쪽같이 사라졌어요. 저랑 같은 색이에요."],
    ["animals/squash-handle", 380, 308, 27.5, "손잡이 생쥐", "호박 꼭지가 손잡이처럼 생겼길래 매달려 봤어요. 발이 땅에 안 닿아요."],
    ["animals/cup-pyramid", 288, 234, 25.0, "시음 잔 너구리", "시음 잔을 쌓다가 맨 위 잔에 제 코가 쏙 들어갔어요. 냄새는 좋네요."],
    ["animals/mushroom-net", 277, 178, 23.1, "버섯 망 참새", "버섯 망에 들어가 봤어요. 구멍 사이로 고개만 내밀면 아늑해요."],
    ["animals/corn-braid", 294, 278, 26.9, "옥수수 껍질 당나귀", "옥수수 껍질을 갈기랑 같이 땋았어요. 장터에서 제일 멋진 머리예요."],
    ["animals/till-drawer", 364, 220, 24.0, "작은 거스름돈 서랍 고양이", "거스름돈 서랍을 당겼더니 제 배에 톡 닿았어요. 서랍도 배도 꽉 찼네요."],
    ["animals/honey-dipper", 222, 222, 24.3, "꿀 막대 오소리", "꿀 막대를 돌렸더니 꿀실이 앞치마에 하트로 떨어졌어요. 닦기 아까워요."],
    ["animals/bean-scoop", 314, 253, 25.6, "콩 국자 펭귄", "콩 국자 끝에 마지막 한 알이 남았어요. 발끝으로 받쳐서 지키는 중이에요."]
  ],
  "weigh-stage": [
    ["animals/scale-plumb", 474, 97, 19.2, "저울 수직추 토끼", "저울 수직추를 귀 사이로 내려 봤어요. 제 귀는 둘 다 반듯하네요."],
    ["animals/stage-rosette", 442, 116, 19.2, "우승 장식 리본 아기 곰", "우승 리본을 달았더니 가슴이 너무 부풀어서 턱이 가려요. 뿌듯해서 그래요."],
    ["animals/podium-broom", 568, 95, 19.0, "무대 작은 빗자루로 쓸다 비버", "무대를 쓸었는데 먼지가 전부 제 꼬리에 모였어요. 꼬리가 빗자루였나 봐요."],
    ["animals/score-pebbles", 511, 139, 21.7, "점수 돌 두더지", "점수 돌을 쌓았는데 마지막 돌은 코로 받치고 있어요. 재채기하면 안 돼요."],
    ["animals/pumpkin-gloss", 506, 123, 19.0, "호박 광택 천 수달", "호박을 반들반들 닦았는데 제 입김 자국이 남았어요. 다시 닦아야겠어요."],
    ["animals/stage-curtain", 578, 114, 20.6, "무대 커튼 끈 생쥐", "커튼 끈을 당겼더니 제가 끈 끝에 매달렸어요. 장식인 척하고 있을게요."],
    ["animals/winner-wreath", 416, 133, 20.1, "우승 잎 화환 사슴", "우승 화환을 썼는데 뿔 사이에 비스듬히 걸렸어요. 그래도 우승은 우승이에요."],
    ["animals/spectator-stool", 574, 153, 20.2, "접이 관람석 햄스터", "관람석을 폈는데 거꾸로 앉았어요. 발판 자리가 더 잘 보이거든요."],
    ["animals/gavel-knock", 461, 112, 20.5, "심판이 호박색 판정 망치 거북", "판정 망치를 들다 제 등껍질을 톡 쳤어요. 방금 그건 판정 아니에요."],
    ["animals/medal-rub", 495, 163, 22.5, "동메달 여우", "동메달을 닦았더니 제 이가 비쳐요. 메달도 반짝, 이도 반짝!"]
  ]
});

replaceStageVisitors(stagePacks['harvest-fair'], {
  'chestnut-woods': [
    ["chestnut-woods", "pear-polish", 54, 204, "acorn-cupstack", 50, 203, 23, "도토리 잔 비버", "도토리 깍정이 잔을 쌓았더니 맨 위 잔이 코에 씌워졌어요."],
    ["chestnut-woods", "harvest-rabbit", 86, 172, "maple-mask", 78, 183, 23, "단풍 가면 아기염소", "눈구멍을 낸 단풍잎으로 얼굴을 가렸는데 뿔 두 개가 훤히 보여요."],
    ["chestnut-woods", "knitting-mouse", 130, 186, "burr-magnet", 104, 170, 22, "밤송이 꼬리 고양이", "꼬리로 밤송이를 쓸어 모으다가 밤송이 세 개를 줄줄이 달고 왔어요."],
    ["chestnut-woods", "tart-pride", 110, 232, "yam-hug", 116, 188, 24, "고구마 씨름 두더지", "자기 키만 한 고구마를 번쩍 안아 들고 두 장화로 버텨요."],
    ["chestnut-woods", "route-pointer", 134, 240, "maple-glider", 128, 236, 25, "단풍잎 글라이더 날다람쥐", "단풍잎을 글라이더처럼 펼쳤는데 발은 아직 땅에 꼭 붙어 있어요."],
    ["chestnut-woods", "cake-face", 130, 284, "burdock-beard", 140, 275, 26, "우엉 수염 아기곰", "우엉 뿌리를 입 앞에 댔더니 턱보다 긴 수염이 생겼어요."],
    ["chestnut-woods", "cream-whisk", 154, 304, "mushroom-brolly", 152, 266, 27, "버섯 양산 청개구리", "작은 버섯을 양산처럼 들었더니 한쪽 눈에만 그늘이 생겼어요."],
    ["chestnut-woods", "sideways-book", 164, 320, "chestnut-castanet", 155, 315, 28, "밤송이 짝짝 멧돼지", "밤송이 두 쪽으로 짝짝 소리를 내려는데, 그 사이에 제 코가 쏙 들어갔어요."]
  ],
  'market-row': [
    ["market-row", "tea-fox", 228, 168, "apple-stem", 227, 167, 22, "사과 꼭지 오목눈이", "사과 옆에서 꼭지와 잎을 머리에 얹고 볼을 한껏 부풀려요."],
    ["market-row", "tart-mouse", 247, 208, "jam-cuff", 247, 181, 23, "잼 병 소매 라쿤", "빈 잼 병에서 앞발이 안 빠져 새 벙어리장갑인 척해요."],
    ["market-row", "twig-conductor", 262, 205, "pear-scarf", 267, 203, 24, "배 목도리 판다", "배가 추울까 봐 목도리를 감다가 자기 목과 배를 함께 감아 버렸어요."],
    ["market-row", "crate-pusher", 248, 226, "corn-comb", 249, 225, 24, "옥수수수염 빗질 알파카", "옥수수수염을 빗어 자기 앞머리와 똑같은 가르마를 만들어요."],
    ["market-row", "painter-watch", 302, 198, "pretzel-tail", 282, 255, 25, "프레첼 꼬리 족제비", "프레첼을 꼬리에 끼우고 두 손이 빈 채로 장을 봐요."],
    ["market-row", "cup-catch", 305, 319, "cider-foam", 322, 268, 26, "사과즙 수염 바다표범", "사과즙을 한 모금 마셨더니 윗입술에 하얀 거품 콧수염이 생겼어요."],
    ["market-row", "stage-bow", 319, 335, "squash-phone", 315, 295, 27, "단호박 전화 아기양", "굽은 호박을 전화기처럼 귀에 대고 대답을 기다려요."],
    ["market-row", "cherry-scooter", 394, 324, "rollup-pie", 344, 302, 28, "말린 파이 반죽 수달", "파이 반죽을 밀다가 앞치마 끝까지 함께 말아 넣었어요."],
    ["market-row", "fork-juggle", 250, 340, "walnut-purse", 315, 336, 29, "호두 지갑 병아리", "호두 껍데기 지갑을 열었는데 안에서 호두 알 한 알만 나와요."]
  ],
  'weigh-stage': [
    ["weigh-stage", "scarecrow-pretend", 498, 108, "rosette-back", 465, 91, 19, "등 뒤 일등 리본 사슴", "리본을 달아 주려다 자기 꼬리에 달린 줄 모르고 가슴을 찾아봐요."],
    ["weigh-stage", "applauding-beaver", 558, 128, "scale-beans", 514, 98, 19, "강낭콩 추 햄스터", "강낭콩으로 무게를 재다 볼주머니에 한 알을 비축해 두었어요."],
    ["weigh-stage", "tea-sniffer", 536, 158, "ribbon-measure", 554, 102, 19, "호박 둘레 리본 거북", "호박의 허리둘레를 재던 리본이 자기 등딱지까지 한 바퀴 감쌌어요."],
    ["weigh-stage", "hamper-cat", 442, 152, "gourd-trumpet", 470, 116, 20, "조롱박 나팔 오리", "조롱박을 불었더니 나팔 끝 호박씨 한 알이 부리 위로 돌아왔어요."],
    ["weigh-stage", "butterfly-paw", 472, 172, "beanbag-cushion", 493, 132, 20, "콩주머니 방석 코기", "콩주머니에 털썩 앉으니 뒷발바닥이 관객 쪽으로 나란히 인사해요."],
    ["weigh-stage", "ribbon-tug", 526, 168, "rake-applause", 525, 131, 20, "갈퀴 박수 비버", "손뼉 대신 가을 갈퀴 두 개를 마주쳤더니 빗살이 서로 맞물렸어요."],
    ["weigh-stage", "dish-hedgehog", 494, 176, "seed-shaker", 477, 162, 21, "호박씨 딸랑이 너구리", "맑은 딸랑이를 흔들다가 마지막 씨앗 한 알이 뚜껑에 붙은 걸 발견해요."],
    ["weigh-stage", "book-peek", 514, 180, "leaf-cheer", 506, 177, 22, "낙엽 응원 깃발 펭귄", "양손의 낙엽 깃발을 번쩍 들었더니 더 작은 낙엽 한 장이 이마에 붙어요."]
  ]
});

// R69: 과일 좌판·저울 무대에 남은 피크닉 빌림 얼굴 25명을 수확 장터 고유 구경꾼으로 바꾼다(발 위치는 GPT 미리보기 검수값).
replaceStageVisitors(stagePacks['harvest-fair'], {
  'chestnut-woods': [
    ["chestnut-woods", "triangle-player", 112, 120, "peel-reflection", 157, 114, 18, "사과 거울 수달", "사과를 너무 반짝이게 닦았더니 제 코가 비쳐요. 코도 닦아 줬어요."],
    ["chestnut-woods", "cherry-earrings", 170, 304, "silk-moustache", 134, 217, 23, "옥수수 수염 오리", "옥수수 수염으로 콧수염을 달았어요. 꼬면 꼴수록 멋있어져요."],
    ["chestnut-woods", "fruit-tally", 50, 240, "leaf-payment", 83, 204, 22, "단풍잎 값 햄스터", "도토리 한 알 주세요. 값은 이 커다란 단풍잎으로 낼게요. 안 될까요?"],
    ["chestnut-woods", "fork-juggle", 156, 162, "grape-necklace", 135, 186, 21, "포도 목걸이 염소", "포도송이 목걸이예요. 한 알씩 맛보다 보면 목걸이가 짧아져요."],
    ["chestnut-woods", "spoon-cheer", 130, 300, "basket-tug", 57, 225, 22, "바구니에 끌려가는 강아지", "제가 바구니를 드는 게 아니라 바구니가 저를 데려가요."],
    ["chestnut-woods", "icing-taste", 86, 252, "radish-quill", 95, 189, 21, "무 깃펜 여우", "잎 달린 무로 장 볼 목록을 써요. 첫 줄은 무예요."],
    ["chestnut-woods", "florist-otter", 69, 212, "berry-thimbles", 111, 146, 19, "딸기 골무 비버", "딸기 꼭지를 손가락마다 씌웠어요. 바느질은 못 해도 향기는 좋아요."]
  ],
  'market-row': [
    ["market-row", "sugar-swim", 450, 340, "pear-dance", 450, 340, 28, "배와 왈츠 판다", "배랑 왈츠를 춰요. 하나, 둘, 셋… 배가 리드를 잘해요."],
    ["market-row", "bubble-blower", 381, 164, "leek-ribbon", 381, 152, 20, "대파 리본 고양이", "앞치마 리본을 대파로 묶었어요. 장 보러 온 티가 팍팍 나죠?"],
    ["market-row", "juice-giggle", 265, 381, "acorn-beret", 276, 381, 30, "도토리 모자 겹쳐 쓴 생쥐", "베레모 위에 도토리 모자를 하나 더 썼어요. 가을엔 두 겹이 유행이에요."],
    ["market-row", "page-turn", 406, 252, "fig-wallet", 442, 207, 22, "무화과 지갑 고슴도치", "무화과를 열었더니 동전 대신 씨가 잔뜩이에요. 부자가 된 기분이에요."],
    ["market-row", "back-stretch", 306, 134, "turnip-twins", 282, 126, 19, "쌍둥이 순무 토끼", "쌍둥이 순무 중에 누가 더 무거울까요? 둘 다 데려가면 고민 끝이에요."],
    ["market-row", "saucer-bow", 218, 190, "cob-flute", 224, 145, 19, "옥수수 피리 당나귀", "옥수수 한 줄을 먹었더니 피리가 됐어요. 소리는 아직 고소한 냄새뿐이에요."],
    ["market-row", "balloon-hedgehog", 192, 361, "plum-monocle", 267, 352, 28, "자두 외알 안경 사슴", "자두 씨 구멍으로 장터를 보면 온통 보랏빛이에요."],
    ["market-row", "napkin-rabbit", 396, 355, "pumpkin-slipper", 390, 337, 27, "호박 실내화 양", "미니 호박을 한 발에 신어 봤어요. 다른 발 호박은 아직 고르는 중이에요."],
    ["market-row", "shoulder-ride", 310, 182, "hazelnut-dial", 304, 182, 21, "헤이즐넛 시계 두더지", "헤이즐넛 줄무늬를 읽어 보니 지금은 간식 시간이래요."],
    ["market-row", "flower-nap", 410, 300, "husk-boat", 410, 318, 27, "옥수수 껍질 배 라쿤", "콩 손님 여러분, 옥수수 배가 출발합니다. 흔들려도 꼭 붙잡으세요."],
    ["market-row", "flag-wave", 219, 390, "yam-cradle", 285, 348, 28, "고구마 포대기 하마", "고구마가 졸려 해서 포대기에 쌌어요. 다 자면 군고구마 될 거예요."],
    ["market-row", "kite-tangle", 339, 155, "chard-fan", 291, 143, 19, "근대 잎 부채 펭귄", "군밤을 식히려고 부쳤는데 제 앞머리만 휘날려요."],
    ["market-row", "milk-pour", 419, 332, "gourd-canteen", 440, 368, 29, "표주박 물통 곰", "물을 마시려고 기울였더니 씨 한 알만 톡 나왔어요."]
  ],
  'weigh-stage': [
    ["weigh-stage", "butterfly-kitten", 576, 350, "melon-drum", 579, 387, 29, "멜론 북 코끼리", "익었나 두드려 봤는데 소리가 좋아서 장단까지 쳐 버렸어요."],
    ["weigh-stage", "sketching-owl", 514, 284, "pepper-parade", 499, 338, 28, "고추 행진 원숭이", "빨강, 노랑, 초록 고추 행진이에요. 맵게, 더 맵게, 앞으로!"],
    ["weigh-stage", "tea-fan", 450, 206, "cornwheel-cart", 456, 197, 21, "옥수수 바퀴 수레 코알라", "당근 수레에 옥수수 바퀴를 달았어요. 굴러갈수록 배가 고파져요."],
    ["weigh-stage", "apple-bonk", 526, 340, "apple-candle", 532, 388, 30, "사과 촛불 미어캣", "사과에 단풍잎 촛불을 꽂았어요. 후 불면 가을이 한 살 더 먹어요."],
    ["weigh-stage", "clap-squirrels", 474, 290, "walnut-earphone", 429, 338, 28, "호두 귀마개 말", "호두를 귀에 대면 가을 소리가 들려요. 바스락바스락."]
  ]
});

// 무리 교체와 이야기 자리 확보가 끝난 뒤 최종 발 위치를 맞춘다.
refineStageSpots(stagePacks['harvest-fair'], [
  ['animals/straw-sentinel', 351, 146, 351, 149],
  ['animals/carrot-magician', 398, 266, 398, 260],
  ['animals/strap-knot', 190, 300, 184, 297],
]);
