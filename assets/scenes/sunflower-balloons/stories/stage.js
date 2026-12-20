'use strict';

/* 여덟 번째 스테이지 · 해바라기 밭 열기구 축제. 기획: docs/stages/sunflower-balloons/README.md
   좌표는 600×400 도면 기준 임시값이다. 배경(R25)이 들어오면 열기구 바구니 자리와 미로 길에 맞춰 다시 잡는다.
   하늘 구역 친구 셋은 배경에 그린 열기구 바구니 자리에 붙인다(오르내림은 그림이 온 뒤 코드로). */
registerStage({
  id: 'sunflower-balloons', order: 8, ready: true,
  name: '해바라기 밭 열기구 축제', sub: '한여름 한낮, 해바라기 사이로 작은 열기구가 떠오르는 날',
  swatch: '#e6cc86', surround: '#4d5a45', look: { animalShadow: 76, propShadow: 62 },
  ambient: ['balloon-bob-a', 'balloon-bob-b', 'sunflower-sway-a', 'sunflower-sway-b'],
  /* 배경 효과: 멀리 떠오른 꼬마 열기구들, 화면 아래에서 흔들리는 해바라기 */
  effects: [
    { type: 'float', frames: ['balloon-bob-a', 'balloon-bob-b'], size: 14, period: 7, amp: 7, drift: 10, spots: [[235, 72], [470, 40, 10], [90, 46, 11], [330, 150, 9]] },
    { type: 'spot', frames: ['sunflower-sway-a', 'sunflower-sway-b'], size: 24, period: 1.1, spots: [[312, 396], [520, 398], [598, 380]] },
  ],
  celebrate: ['balloon-bob-a', 'balloon-bob-b'],
  /* 피크닉에서 놀러 온 구경꾼(그림은 피크닉 것을 같이 쓴다). 숨는 자리 사이 빈 땅에 둔다. */
  visitors: [
    ['tart-mouse', 376, 230], ['scarecrow-pretend', 438, 332], ['horn-turtle', 30, 320], ['twig-conductor', 350, 264], ['cream-whisk', 380, 244], ['route-pointer', 430, 382],
    ['bubble-blower', 520, 298], ['crate-pusher', 232, 292], ['fork-juggle', 142, 204],
  ],
  /* 밀집도 보강: 피크닉 수준(동물 약 100명)으로 채운 무리. 이 스테이지 고유 구경꾼(R38·R39)이 오면 차례로 바꾼다. */
  /* 배경 소품 채우기(2026-12-03, 빌려 온 소품은 R52 고유 소품으로 바꿈): [그림, x, y, 높이, 뒤집기, 원래 스테이지]. 빈 땅·구경꾼 옆에 고르게 둔다 */
  props: [
    ['mini-balloon', 487, 193, 15.3], ['sunflower-cart', 400, 306, 17], ['sunflower-pot', 11, 223, 16.2, 1], ['maze-sign', 223, 393, 20.8, 1],
    ['straw-basket', 13, 370, 15.7], ['balloon-fabric', 327, 390, 23], ['maze-sign', 160, 168, 14.7, 1], ['straw-basket', 467, 242, 13],
    ['seed-sacks', 197, 328, 19.6], ['mini-balloon', 55, 144, 14], ['wind-sock', 75, 249, 26, 1], ['sunflower-pot', 62, 362, 20, 1],
    ['sandbag-pile', 13, 351, 13, 1], ['bee-box', 412, 347, 19, 1], ['balloon-fabric', 411, 229, 18.1, 1], ['wicker-swing', 186, 236, 18.3],
    ['sunseed-sack', 146, 286, 15], ['straw-hat-tree', 213, 294, 21.9, 1], ['field-sign', 13, 140, 13.9, 1], ['field-hay', 133, 391, 17.3],
    ['field-sprinkler', 331, 338, 10.7, 1], ['fruit-hamper', 389, 395, 16.2], ['balloon-tether', 109, 136, 18.4], ['rope-spool', 284, 369, 14],
    ['straw-hat-tree', 59, 217, 19.5], ['field-sprinkler', 133, 225, 9], ['field-sign', 378, 286, 17.5, 1], ['balloon-tether', 13, 262, 23, 1],
    ['pinwheel-pot', 539, 325, 20], ['field-hay', 97, 154, 12.1, 1], ['fruit-hamper', 83, 134, 10.7], ['lemonade-crate', 34, 141, 10, 1],
    ['map-table', 61, 393, 15],
  ],
  crowd: [
    /* 밀집도 보강(2026-12-03 품질 점검): 숨는 자리 중 다른 그림과 떨어진 빈 땅에 구경꾼을 더 세운다 */
    ['berry-spines', 268, 296], ['daisy-sniff', 506, 282], ['kite-tangle', 262, 336], ['race-fawn', 370, 218], ['kerchief-giggle', 230, 260], ['flower-nap', 558, 214], ['bow-robin', 85, 315], ['map-reader', 166, 176], ['hammock-stand-nap', 68, 150], ['applauding-beaver', 230, 350],
    ['reading-badger', 372, 200], ['audience-granny', 475, 340], ['clap-squirrels', 404, 394], ['book-peek', 498, 252], ['lemon-squeeze', 106, 168], ['tea-fox', 126, 258],
    ['saucer-bow', 110, 341], ['carrot-magician', 230, 378], ['sugar-swim', 426, 314], ['fiddler', 34, 350], ['daisy-sniff', 267, 197], ['butterfly-paw', 375, 255],
    ['apron-yawn', 418, 389], ['pancake-chick', 126, 345], ['tablecloth-ghost', 494, 268], ['icing-taste', 446, 388], ['knitting-mouse', 55, 370], ['stage-bow', 58, 204],
    ['kneeling-server', 202, 312], ['tea-fan', 18, 339], ['sideways-book', 249, 297], ['page-turn', 442, 194], ['melon-measure', 508, 310], ['mushroom-reader', 528, 292],
    ['cake-face', 37, 195], ['back-stretch', 237, 275], ['scarf-dream', 380, 220], ['flag-wave', 310, 355], ['cup-catch', 124, 361], ['rose-postmouse', 408, 302],
    ['barrow-nap', 532, 310], ['sketching-owl', 178, 385], ['pear-polish', 151, 269], ['strap-knot', 372, 264], ['tea-sniffer', 236, 316], ['balloon-hedgehog', 60, 186],
    ['spoon-cheer', 80, 275], ['jam-salute', 100, 154], ['tray-balance', 394, 230], ['milk-pour', 406, 292], ['florist-otter', 246, 310], ['shoulder-ride', 465, 205],
    ['leaf-lens', 194, 338], ['napkin-rabbit', 566, 202], ['flower-nap', 85, 391], ['encore-bouquet', 155, 364], ['painter-watch', 218, 252], ['apple-dance', 412, 378],
    ['needle-thread', 148, 262], ['dough-knead', 472, 344], ['tart-pride', 150, 249], ['apple-bonk', 448, 382], ['wool-loop', 263, 316], ['cherry-scooter', 101, 370],
    ['berry-offer', 204, 354], ['fruit-tally', 282, 334], ['hamper-cat', 32, 305], ['dish-hedgehog', 242, 363], ['pear-wobble', 219, 340], ['cupcake-mole', 156, 380],
    ['shy-napkin', 70, 163], ['ear-cup', 282, 308],
  ],
  locals: {
    'seed-snacker': ['씨 까먹는 햄스터', '해바라기씨 하나 까먹고, 하나는 볼에 저금하고. 볼 저금통이 거의 다 찼어요.'],
    'straw-fanner': ['부채질 조랑말', '밀짚모자로 부채질했더니 앞머리가 하늘로 솟았어요. 열기구보다 먼저 떴네요.'],
    'balloon-gazer': ['열기구 보는 개구리', '열기구를 올려다보는데 모자가 목 뒤로 넘어갔어요. 하늘이 너무 높아요.'],
    'maze-navigator': ['미로 지도 비버', '지도를 돌려 보다가 길이 끊겨서 제 꼬리로 이었어요. 이제 지도가 맞아요. 아마도요.'],
    'sunflower-height': ['키 재는 기린', '해바라기랑 키를 쟀어요. 제가 이겼는데, 이 해바라기는 아직 아기래요.'],
    'seed-sack': ['씨 자루 오소리', '씨 자루를 메고 가는데 뒤에서 씨가 졸졸. 발로 받아 다시 넣는 중이에요.'],
    'balloon-folder': ['풍선 천 양', '풍선 천을 개다가 제가 같이 접혔어요. 따뜻해서 잠깐 이대로 있을래요.'],
    'telescope-game': ['망원경 너구리', '망원경으로 보니 열기구가 콩알만 해요. 거꾸로 들었다는 건 비밀이에요.'],
  },
  moreStories: [
    { zone: 'field', image: 'seed-shower', x: 296, y: 346, size: 24, caption: '해바라기를 살짝 흔들자 씨가 우수수! 아래서 받던 햄스터의 볼이 순식간에 빵빵해졌어요.' },
    { zone: 'launch', image: 'basket-picnic', x: 94, y: 311, size: 22, caption: '빈 열기구 바구니 안에서 셋이 몰래 도시락을 먹어요. 단장이 출발하자고 하면 바구니째 떠오를 거예요.' },
    { zone: 'field', image: 'maze-meet', x: 444, y: 188, size: 22, caption: '미로 양쪽에서 길을 찾던 둘이 모퉁이에서 코끝을 콩. 서로 "출구가 이쪽이에요?" 하고 동시에 물었어요.' },
    { zone: 'launch', image: 'fabric-tent', x: 86, y: 220, size: 20, caption: '풍선 천을 텐트 삼아 낮잠을 자는데, 천이 슬슬 부풀어 올라요. 일어나면 하늘일지도 몰라요.' },
    { zone: 'field', image: 'scarecrow-ride', x: 546, y: 310, size: 24, caption: '허수아비 어깨에 무등을 탄 아기. 참새들이 허수아비보다 아기를 더 무서워해요. 아니, 좋아해요.' },
    { zone: 'launch', image: 'binocular-wave', x: 164, y: 234, size: 20, caption: '쌍안경으로 열기구를 보며 손을 흔들어요. 거꾸로 들어서 열기구가 개미만 하게 보이지만 그래도 열심히 흔들어요.' },
    { zone: 'field', image: 'hat-parade', x: 270, y: 354, size: 22, caption: '하늘에서 떨어진 밀짚모자를 하나씩 써 보는 행렬이에요. 아무에게도 안 맞아서 행렬이 점점 길어져요.' },
    { zone: 'launch', image: 'pump-cheeks', x: 249, y: 275, size: 20, caption: '비버가 발 펌프를 밟아 복어 모양 풍선을 부풀리자, 햄스터도 따라서 볼을 빵빵하게 부풀려요. 누가 더 빵빵한지 시합 중이에요.' },
    { zone: 'launch', image: 'basket-lining', x: 22, y: 350, size: 37.5, caption: '양과 생쥐가 열기구 바구니에 안감을 까는데, 마지막 천인 줄 알고 잡은 건 양의 목도리 양 끝이었어요.' },
    { zone: 'launch', image: 'sandbag-apron', x: 119, y: 376, size: 20, caption: '토끼가 모래주머니를 달다 보니 한쪽이 가벼워요. 오리 주머니를 열어 보니 안에 모래성이 지어져 있었어요.' },
    { zone: 'launch', image: 'valve-whistle', x: 22, y: 186, size: 36.4, caption: '열기구 밸브에서 삐— 바람이 새자, 피리 든 개구리가 똑같은 음을 맞춰 불어요. 비버는 어느 쪽이 밸브인지 귀를 기울여요.' },
    { zone: 'launch', image: 'windsock-nose', x: 151, y: 277, size: 20, caption: '사슴이 바람 자루에 코를 넣었다가 에취! 조종사 거북이 바람이 바뀐 줄 알고 급히 풍향계를 뒤집어요.' },
    { zone: 'launch', image: 'patch-pockets', x: 262, y: 212, size: 25.8, caption: '너구리가 열기구 천을 꿰매다 헝겊을 잘못 골랐어요. 열기구에 오리 앞치마 주머니가 달려서 간식 넣기 좋아졌어요.' },
    { zone: 'launch', image: 'ballast-pebbles', x: 235, y: 327, size: 20, caption: '곰과 오리가 무게 추로 쓸 자갈을 고르는데, 동그란 자갈 하나가 다리를 내밀고 걸어가요. 무당벌레였어요.' },
    { zone: 'field', image: 'sun-clock', x: 436, y: 395, size: 20, caption: '두더지가 해바라기 아래서 해시계를 읽으려는데, 해를 따라 고개 돌린 거북이 턱 그림자를 드리웠어요. 지금은 거북 시예요.' },
    { zone: 'field', image: 'maze-crumbs', x: 402, y: 294, size: 20, caption: '비버가 길을 잃지 않으려고 빵 부스러기를 뿌리는데, 뒤에서 참새가 접시를 들고 한 알씩 주워 먹으며 따라와요.' },
    { zone: 'field', image: 'tall-short', x: 380, y: 236, size: 27.8, caption: '사슴이 길을 찾으려고 햄스터를 머리에 올려 줬어요. 그런데 햄스터는 길 대신 해바라기 씨앗만 들여다봐요.' },
    { zone: 'field', image: 'pollen-beard', x: 484, y: 342, size: 20, caption: '여우에게 노란 꽃가루 콧수염이 생겼어요. 양에게 거울을 건넸더니 양에게도 노란 눈썹이 생겨 있었어요.' },
    { zone: 'field', image: 'leaf-door', x: 566, y: 202, size: 26.7, caption: '토끼가 큰 해바라기 잎을 문처럼 젖혔는데, 반대편에서 같은 잎을 당기던 오리와 코앞에서 마주쳤어요. "실례합니다!"' },
    { zone: 'field', image: 'seed-domino', x: 438, y: 324, size: 20, caption: '생쥐와 거북이 해바라기씨 도미노를 세우는데, 마지막 자리에서 병아리가 입을 벌리고 기다려요. 도미노 끝은 병아리 입이에요.' },
    { zone: 'field', image: 'maze-race', x: 486, y: 262, size: 20, caption: '강아지와 달팽이가 미로 달리기 시합을 했어요. 강아지가 도착하니 달팽이가 이미 와서 잎 아래 지름길을 가리켜요.' },
    { zone: 'launch', image: 'cloud-spoon', x: 62, y: 325, size: 35.3, caption: '열기구 위 오리가 구름을 솜사탕처럼 뜨려고 숟가락을 뻗자, 양이 제 털을 한 뭉치 떼어 컵에 얹어 줘요.' },
    { zone: 'launch', image: 'picnic-post', x: 113, y: 246, size: 32.2, caption: '열기구의 곰이 낚싯줄로 땅에 간식을 내려 보내요. 다람쥐가 빈 접시 대신 고맙다는 꽃을 매달아 올려 보내요.' },
    { zone: 'launch', image: 'basket-knock', x: 215, y: 250, size: 29.8, caption: '옆 열기구와 건배하고 싶은 토끼 둘이 팔이 짧아서, 기다란 국자 두 개를 맞대고 짠! 해요.' },
    { zone: 'launch', image: 'altimeter-bird', x: 160, y: 391, size: 20, caption: '오소리가 고도계를 들여다보는데, 제비가 옆에서 날개를 수평으로 쫙 펴서 바구니 높이를 맞춰 줘요. 살아 있는 수평계예요.' },
    { zone: 'launch', image: 'map-fold-sky', x: 159, y: 360, size: 20, caption: '너구리가 바구니 안에서 지도를 접다가 종이비행기 모양이 됐어요. 날아갈까 봐 오리가 두 손으로 꼭 붙잡아요.' },
    { zone: 'launch', image: 'cloud-portrait', x: 175, y: 286, size: 37.4, caption: '고양이 둘이 열기구에서 서로의 얼굴을 그려요. 다 그리고 보니 둘 다 친구를 닮은 구름만 그려 놨어요.' },
  ],
  zones: [
    {
      id: 'launch', name: '열기구 준비 마당',
      objects: [
        { art: 'animals/balloon-badger', x: 150, y: 332, size: 34 },
        { art: 'animals/rope-squirrel', x: 200, y: 292, size: 32 },
        { art: 'animals/fabric-buried-duck', x: 43, y: 267, size: 30 },
        { art: 'props/balloon-fabric', x: 40, y: 292, size: 20 },
      ],
      events: [
        { image: 'rope-tug', layout: { x: 122, y: 226, size: 24 },
          caption: '떠오르는 열기구 밧줄을 셋이 줄줄이 붙잡았어요. 놓으면 안 된다고 꽉 잡았더니 셋 다 같이 떠오르는 중이에요.' },
      ],
    },
    {
      id: 'field', name: '해바라기 미로 밭',
      objects: [
        { art: 'animals/farmer-mole', x: 368, y: 274, size: 31 },
        { art: 'animals/sunflower-hamster', x: 312, y: 321, size: 31.6 },
        { art: 'animals/height-bear', x: 446, y: 347, size: 35 },
        { art: 'props/seed-sacks', x: 288, y: 305, size: 18 },
        { art: 'props/maze-sign', x: 525, y: 275, size: 18 },
      ],
      events: [
        { image: 'hat-rescue', layout: { x: 205, y: 372, size: 28 },
          caption: '하늘에서 밀짚모자가 빙글빙글. 땅의 친구들이 바구니를 들고 이리저리 뛰다가 결국 모자는 해바라기 머리 위에 착지했어요.' },
        { image: 'sunflower-hide', layout: { x: 520, y: 242, size: 25 },
          caption: '해바라기 얼굴이 나란히 일곱. 그런데 하나만 볼이 빵빵하고 눈을 깜빡여요. 씨를 너무 많이 먹은 햄스터예요.' },
      ],
    },
    {
      id: 'sky', name: '떠오른 열기구들',
      objects: [
        { art: 'animals/basket-duck', x: 152, y: 97, size: 20 },
        { art: 'animals/telescope-fox-cub', x: 386, y: 124, size: 24 },
        { art: 'animals/hat-drop-rabbit', x: 521, y: 109, size: 17 },
      ],
      events: [],
    },
  ],
  hides: [
    [40, 340], [110, 356], [170, 376], [250, 320], [16, 310], [140, 262],
    [260, 204], [400, 288], [502, 242], [458, 368], [442, 180],
    [561, 200], [358, 208], [248, 346], [380, 240], [534, 300], [406, 386], [256, 286], [442, 316],
  ],
  mySpot: {
    blanket: { art: 'props/picnic-blanket', x: 100, y: 200, size: 20 },
    propSlots: [[74, 190], [126, 190], [80, 212], [122, 212]],
    guestSlots: [[86, 184], [108, 186], [130, 210]],
    guestScale: .8, hides: [[100, 206]],
    propSize: { 'mini-balloon': 16, 'sunflower-pot': 14, 'straw-basket': 12 },
  },
  labels: {
    'props/sandbag-pile': '모래주머니 더미', 'props/sunflower-cart': '해바라기 꽃 수레', 'props/wind-sock': '바람 자루 기둥', 'props/map-table': '지도 펼친 탁자',
    'props/bee-box': '벌통', 'props/lemonade-crate': '레모네이드 병 상자', 'props/rope-spool': '밧줄 실패', 'props/pinwheel-pot': '바람개비 화분',
    'animals/balloon-badger': '열기구 단장 오소리', 'animals/rope-squirrel': '밧줄 다람쥐', 'animals/fabric-buried-duck': '풍선 천 오리',
    'animals/farmer-mole': '밭 주인 두더지', 'animals/sunflower-hamster': '해바라기인 척 햄스터', 'animals/height-bear': '키 재는 아기 곰',
    'animals/basket-duck': '바구니 담당 오리', 'animals/telescope-fox-cub': '망원경 아기 여우', 'animals/hat-drop-rabbit': '모자 잡는 토끼',
    'props/balloon-fabric': '펼친 풍선 천', 'props/seed-sacks': '해바라기 씨 자루', 'props/maze-sign': '미로 이정표',
    'props/mini-balloon': '미니 열기구', 'props/sunflower-pot': '해바라기 화분', 'props/straw-basket': '밀짚 바구니',
    'props/picnic-blanket': '내 나무 그늘 돗자리',
  },
  requests: [
    {
      id: 'pilot-crew', title: '열기구 조종사 모으기', from: '열기구 단장 오소리',
      text: '출발 준비가 끝났는데 조종사들이 안 보여요! 준비 마당의 우리 셋과 같이 탈 손님 셋을 찾아 주세요.',
      fixed: ['balloon-badger', 'rope-squirrel', 'fabric-buried-duck'], guests: 3, gift: 'props/mini-balloon',
      thanks: '다 모였다, 출발! …잠깐, 다람쥐는 벌써 출발했네요. 밧줄째로.',
    },
    {
      id: 'sunflower-maze', title: '해바라기 미로의 길 잃은 친구', from: '밭 주인 두더지',
      text: '해바라기가 너무 자라서 미로가 됐어요. 밭의 우리 셋과 길을 알려 줄 손님 셋을 찾아 주실래요?',
      fixed: ['farmer-mole', 'sunflower-hamster', 'height-bear'], guests: 3, gift: 'props/sunflower-pot',
      thanks: '다 나왔어요! 그런데 해바라기가 하나 늘었… 아, 햄스터였네요.',
    },
    {
      id: 'sky-wave', title: '하늘에서 손 흔드는 승객', from: '바구니 담당 오리',
      text: '하늘에서 내려다보니 아무도 안 보여요! 열기구의 우리 셋과 땅에서 손 흔들 손님 셋을 찾아 주세요.',
      fixed: ['basket-duck', 'telescope-fox-cub', 'hat-drop-rabbit'], guests: 3, gift: 'props/straw-basket',
      thanks: '보인다! 다들 손 흔드는 거 맞죠? …아니면 떨어진 모자를 돌려 달라는 건가요?',
    },
  ],
  clues: {
    'balloon-badger': '조종사 고글을 쓴 오소리예요. 펼친 지도가 바람에 얼굴에 붙었어요.',
    'rope-squirrel': '열기구 밧줄을 꼭 쥔 다람쥐예요. 발이 땅에서 떠올랐어요.',
    'fabric-buried-duck': '풍선 천 아래 파묻힌 오리예요. 천 밖으로 부리만 나왔어요.',
    'farmer-mole': '밀짚모자를 쓴 두더지예요. 해바라기보다 작아서 까치발을 들었어요.',
    'sunflower-hamster': '해바라기 얼굴들 사이에 얼굴을 끼운 햄스터예요. 볼이 씨로 빵빵해요.',
    'height-bear': '해바라기 옆에 선 아기 곰이에요. 키 재기에 져서 입을 삐죽 내밀었어요.',
    'basket-duck': '열기구 바구니에서 손을 흔드는 오리예요.',
    'telescope-fox-cub': '바구니에서 망원경을 보는 아기 여우예요. 망원경 앞에 나비가 앉았어요.',
    'hat-drop-rabbit': '바구니 밖으로 몸을 내민 토끼예요. 떨어지는 밀짚모자를 잡으려 해요.',
  },
  voices: {
    'balloon-badger': '오늘 바람은 남서풍, 아주 좋아요! …지도가 얼굴에 붙어서 사실 아무것도 안 보여요.',
    'rope-squirrel': '놓지 말라고 해서 안 놨어요. 그런데 아무도 언제까지인지 안 알려 줬어요.',
    'fabric-buried-duck': '꽥. 풍선이 부풀 때까지 여기 있을게요. 생각보다 포근해요.',
    'farmer-mole': '길은 제가 다 알아요. 해바라기 줄기 아래에서 보면요. 위에서 보면 저도 몰라요.',
    'sunflower-hamster': '저는 해바라기예요. 해를 보고 있어요. 씨는… 원래 볼에 있는 거예요.',
    'height-bear': '어제는 제가 이겼다니까요! 오늘은 해바라기가 까치발을 했나 봐요.',
    'basket-duck': '여기서 보면 다들 콩알만 해요! 손 흔들어 주세요. 그 콩알 말고 옆 콩알이요!',
    'telescope-fox-cub': '와, 엄청 큰 나비가 보여요! …망원경을 내려도 크네요. 바로 앞에 있었어요.',
    'hat-drop-rabbit': '모자야, 돌아와! 땅에서 누가 받아 주면 내려가서 꼭 고맙다고 할게요.',
  },
  propLines: {
    'sandbag-pile': '모래주머니 하나가 베개처럼 쑥 꺼졌어요. 열기구를 기다리다 누가 잠들었나 봐요.',
    'sunflower-cart': '해바라기 하나만 뒤를 돌아봐요. 해가 어느 쪽인지 깜빡했대요.',
    'wind-sock': '바람 자루가 해바라기 줄무늬예요. 바람이 불면 해바라기가 하늘로 헤엄쳐요.',
    'map-table': '지도가 날아가지 않게 도토리로 눌러 놨어요. 그런데 가야 할 길이 도토리 밑이에요.',
    'bee-box': '벌통 지붕에 해바라기 씨 굴뚝이 있어요. 꿀 냄새가 고소하게 나요.',
    'lemonade-crate': '빨대 하나만 꼬불꼬불해요. 그 병이 제일 먼저 팔린대요.',
    'rope-spool': '열기구 밧줄 끝을 리본으로 묶어 놨어요. 풀 때마다 조금 아까워요.',
    'pinwheel-pot': '바람개비 날개가 해바라기 잎이에요. 바람이 불면 꽃이 빙글빙글 돌아요.',
    'balloon-fabric': '펼친 풍선 천 한가운데가 볼록. 가끔 볼록이 꽥 하고 움직여요.',
    'seed-sacks': '해바라기 씨 자루예요. 한 자루에 구멍이 나서 씨가 졸졸. 따라가 보면 햄스터가 있대요.',
    'maze-sign': '이정표 화살표가 양쪽을 동시에 가리켜요. 어느 쪽으로 가도 해바라기라 틀린 말은 아니에요.',
    'mini-balloon': '손바닥만 한 열기구예요. 줄을 놓으면 천장까지만 올라가는 아주 겸손한 열기구예요.',
    'sunflower-pot': '해바라기 한 송이가 든 화분이에요. 해가 움직이면 화분째 따라 돌고 싶어 해요.',
    'straw-basket': '열기구 바구니를 닮은 밀짚 바구니예요. 안에 간식을 넣으면 마음만은 하늘을 날아요.',
    'picnic-blanket': '언덕 나무 그늘의 돗자리예요. 축제에서 만난 친구와 선물을 여기로 초대할 수 있어요.',
  },
  guestLines: {
    rabbit: '해바라기 씨 타르트를 구워 왔어요. 조끼 주머니가 씨 냄새로 고소해요.',
    fox: '빨간 목도리를 흔들면 하늘에서도 보일 거예요. 열기구에서 누가 목도리로 답해 줬어요.',
    hedgehog: '해바라기 씨를 가시에 꽂아 다니면 간식이 떨어질 일이 없어요. 새들이 따라다니는 게 문제지만요.',
    otter: '하늘에 물고기 모양 구름이 떴어요. 잡으려면 열기구를 타야겠어요.',
    badger: '열기구 넷이 한 장에 다 들어오게 찍으려고 뒤로뒤로 가다 미로에 들어왔어요.',
    squirrel: '해바라기를 그리다 노란 물감이 다 떨어졌어요. 남은 해바라기는 연필로 그렸어요.',
    frog: '왕관을 쓰고 열기구에 탔더니 하늘의 왕자님이 됐어요. 너무 높아서 금방 내려왔어요.',
    owl: '미로 지도를 그려 왔는데 해바라기가 밤사이 자라서 지도가 하루 늦었어요.',
    mouse: '풍선 천에 구멍이 나서 꿰매러 왔어요. 이렇게 큰 천은 처음이라 하루 종일 꿰매요.',
    lanterncat: '열기구 축제는 밤에 불을 켠대요. 제 등불도 같이 띄워 주기로 했어요.',
  },
});

addLocalScenes(stagePacks['sunflower-balloons'].zones, stagePacks['sunflower-balloons'].voices, stagePacks['sunflower-balloons'].labels, {
  "launch": [
    ["animals/air-gauge", 34, 382, 30.2, "풍압계 개구리", "풍압계 바늘을 보다가 저도 모르게 손가락을 바늘처럼 세웠어요. 지금 딱 좋대요."],
    ["animals/spool-axle", 74, 346, 28.8, "밧줄 감개 축 비버", "밧줄을 감다 보니 제 소매까지 같이 감겼어요. 반팔이 됐어요."],
    ["animals/basket-rivet", 131, 309, 27.2, "버들 바구니 틈 두더지", "바구니 틈을 살피다가 코가 반대편으로 나왔어요. 틈이 꽤 넓네요."],
    ["animals/patch-star", 186, 323, 28.0, "별모양 수선천 양", "별모양 수선천을 이마에 대 봤어요. 기구에 붙이기 전에 저부터 반짝여야죠."],
    ["animals/heat-glove", 214, 272, 25.6, "큰 작업 장갑 하나 생쥐", "작업 장갑이 너무 커서 양팔을 다 넣었어요. 엄지 구멍으로 얼굴을 내밀어요."],
    ["animals/strap-buckle", 54, 300, 27.0, "안전 버클 오소리", "안전 버클을 잠그려면 숨을 참아야 해요. 흡! 잠겼다!"],
    ["animals/wind-ribbon", 110, 266, 25.2, "풍향 리본 사슴", "풍향 리본을 들었는데 제 귀가 먼저 펄럭였어요. 바람은 저쪽이에요."],
    ["animals/pilot-cap", 116, 326, 26.9, "조종사 모자 고양이", "조종사 모자를 앞뒤로 돌려 썼더니 귀가 옆으로 나왔어요. 이것도 멋이죠?"],
    ["animals/coil-seat", 224, 308, 27.5, "돌돌 만 밧줄 오리", "밧줄 더미에 앉았는데 한 겹씩 풀려서 자꾸 낮아져요. 어디까지 내려가죠?"],
    ["animals/sand-funnel", 168, 300, 27.2, "모래 깔때기 햄스터", "모래 깔때기를 뒤집으면 확성기가 돼요. 출발합니다아!"]
  ],
  "field": [
    ["animals/maze-compass", 410, 260, 25, "나침반 바늘 여우", "나침반 바늘을 따라 돌았더니 꼬리까지 꼬였어요. 북쪽은 어디였죠?"],
    ["animals/sun-spectacles", 488, 245, 24.2, "해바라기 모양 안경 거북", "해바라기 안경을 쓰니 저도 해를 따라 고개가 돌아가요. 저도 꽃인가 봐요."],
    ["animals/pollen-apron", 348, 258, 27.8, "앞치마 다람쥐", "앞치마를 털었더니 꽃가루로 동그란 배 무늬가 생겼어요. 해바라기 같죠?"],
    ["animals/stalk-tape", 510, 290, 26.3, "줄기 굵기 수달", "줄기 굵기를 재는데 제 손목까지 같이 감겼어요. 굵기가 비슷하네요."],
    ["animals/seed-mill", 428, 306, 28.7, "작은 씨앗 분쇄기 손잡이 아기 곰", "씨앗 분쇄기 손잡이가 무거워서 턱으로 돌려요. 끄응, 한 바퀴!"],
    ["animals/bloom-hammock", 512, 328, 30.1, "큰 꽃잎 한 장 들쥐", "꽃잎 한 장이면 해먹이 돼요. 가장자리를 당기면 이불도 되고요."],
    ["animals/field-visor", 457, 385, 28, "밀짚 차양 당나귀", "밀짚 차양을 꾹 눌러 써도 귀 그림자는 밖으로 나가요. 귀가 너무 길어서요."],
    ["animals/sunflower-sieve", 556, 188, 24.0, "씨앗 체 참새", "씨앗 체를 흔들다가 제 발가락이 구멍에 딱 끼었어요. 크기가 꼭 맞아요."],
    ["animals/leaf-fold", 293, 294, 28.3, "넓은 잎 생쥐", "넓은 잎으로 도시락을 쌌어요. 끝은 꼬리에 매 뒀으니 잃어버릴 일 없어요."],
    ["animals/maze-marker", 503, 228, 24.8, "화살표 모양 잎 개구리", "이쪽이 길이에요! 어, 잎 끝이 말려서 저를 가리키고 있네요."]
  ],
  "sky": [
    ["animals/airmail-wing", 188, 77, 18, "공중 우편 봉투 제비", "공중 우편이에요. 봉인 무늬가 제 가슴이랑 똑같아서 바로 알아보시겠죠?"],
    ["animals/sky-goggles", 362, 204, 18.4, "비행 고글 너구리", "비행 고글을 올렸더니 눈가에 동그란 자국이 생겼어요. 원래 무늬랑 겹쳤어요."],
    ["animals/basket-peep", 105, 282, 14, "바구니 틈 작은 수달", "바구니 틈으로 내다봤더니 바람이 제 수염을 한쪽으로 몰아가요."],
    ["animals/cloud-net", 274, 48, 11, "구름 오리", "구름을 뜰채로 떴는데 다 빠져나갔어요. 눈에 김만 서렸어요."],
    ["animals/altitude-scarf", 360, 248, 18, "비행 목도리 기린", "목도리를 둘둘 감았더니 마지막 끝은 턱받이가 됐어요. 간식 먹을 때 좋겠어요."],
    ["animals/sky-sketch", 128, 160, 16, "구름 양", "구름을 그렸는데 제 머리랑 비교해 보니 저를 그린 것 같아요."],
    ["animals/drift-feather", 146, 172, 17, "바람 방향 펭귄", "바람 방향을 보려고 솜털을 놓았는데 제 콧등으로 돌아왔어요. 바람이 저를 좋아하나 봐요."],
    ["animals/balloon-cup", 183, 253, 13, "바구니 손잡이 찻잔 사슴", "찻잔을 들었더니 잔 속 해바라기씨가 코에 붙었어요. 간식은 이따가 먹을게요."],
    ["animals/sky-mittens", 152, 188, 18, "커다란 비행 벙어리장갑 두 햄스터", "벙어리장갑 두 짝을 날개처럼 펴고 균형을 잡아요. 저 지금 나는 중이에요."],
    ["animals/basket-tassel", 158, 302, 17, "바구니 장식 술 족제비", "장식 술을 빗는 김에 제 꼬리도 같은 방향으로 가지런히 놓았어요."]
  ]
});

replaceStageVisitors(stagePacks['sunflower-balloons'], {
  'launch': [
    ["launch", "horn-turtle", 30, 320, "tiptoe-balloon", 53, 346, 29, "발끝 풍선 돼지", "풍선이 저를 드는 건지 제가 까치발을 드는 건지 모르겠어요."],
    ["launch", "knitting-mouse", 55, 370, "tilting-brim", 76, 197, 19, "기우뚱 밀짚모자 염소", "모자에 꽃을 한 송이만 꽂았는데 고개가 저절로 기울어요."],
    ["launch", "saucer-bow", 110, 341, "sack-squat", 95, 327, 24, "모래주머니 씨름 기니피그", "모래주머니를 일으키려다 제가 먼저 앉았어요."],
    ["launch", "cup-catch", 124, 361, "spinner-dash", 124, 178, 22, "달리는 바람개비 너구리", "제가 멈춰도 바람개비는 조금 더 달려요."],
    ["launch", "leaf-lens", 194, 338, "sun-turn", 169, 324, 28, "해바라기 따라잡기 기린", "해바라기가 도는 만큼만 고개를 돌려 볼래요."],
    ["launch", "berry-offer", 204, 354, "seed-abacus", 203, 350, 29, "씨앗 주판 비버", "씨앗을 세다가 간식 생각이 나서 자꾸 처음부터 세요."],
    ["launch", "kneeling-server", 202, 312, "basket-weave", 206, 314, 27, "바구니 꼬리 원숭이", "바구니가 왜 따라오나 했더니 제 꼬리까지 엮었어요."],
    ["launch", "sketching-owl", 178, 385, "melon-visor", 41, 177, 18, "수박 모자 하마", "수박을 다 먹었더니 제 머리에 꼭 맞는 그늘이 남았어요."],
    ["launch", "carrot-magician", 230, 378, "stalk-mic", 130, 332, 29, "꽃대 가수 오리", "꽃대 마이크로 열기구 출발 노래를 불러 드릴게요."],
    ["sky", "daisy-sniff", 267, 197, "brim-lasso", 188, 383, 25, "밀짚 고리 양", "밀짚 한 올이 풀렸는데 제 발이 먼저 고리를 찾았어요."],
    ["launch", "needle-thread", 148, 262, "silk-patch", 41, 159, 17, "열기구 망토 당나귀", "열기구 천 한 조각이면 제 등에도 축제가 열려요."],
    ["field", "apple-bonk", 448, 382, "ribbon-altimeter", 143, 207, 20, "높이 리본 펭귄", "리본이 제 키를 넘으면 그 위는 올려다보며 잴게요."],
    ["field", "barrow-nap", 532, 310, "seed-tweezers", 131, 297, 24, "씨앗 집게 두더지", "집게 끝을 잘 보세요. 가장 작은 씨 한 알이에요."],
    ["launch", "florist-otter", 246, 310, "bloom-clock", 237, 312, 28, "해바라기 시계 사슴", "잎 바늘이 딱 간식 시간을 가리키고 있어요."],
    ["launch", "encore-bouquet", 155, 364, "sun-sip", 137, 362, 30, "커다란 음료 병아리", "컵이 커서 한 모금 마시면 제 부리가 안 보여요."],
    ["launch", "cake-face", 37, 195, "bandana-sail", 38, 202, 23, "손수건 돛 강아지", "손수건 귀퉁이를 잡으니까 저도 작은 돛이 생겼어요."],
    ["launch", "stage-bow", 58, 204, "dew-lens", 62, 197, 23, "이슬 돋보기 레서판다", "이슬 한 방울 속에 해바라기가 한 송이 더 있어요."],
    ["launch", "balloon-hedgehog", 60, 186, "petal-propeller", 85, 188, 21, "꽃잎 프로펠러 토끼", "귀를 살짝 움직이면 모자 위 꽃잎이 돌아가요."],
    ["launch", "fork-juggle", 142, 204, "rope-eight", 116, 213, 24, "매듭 안경 말", "매듭 연습하다가 제 눈에 꼭 맞는 안경이 생겼어요."],
    ["launch", "shy-napkin", 70, 163, "field-postcard", 113, 159, 19, "꽃 엽서 알파카", "엽서 가운데로 얼굴을 쏙! 오늘은 제가 해바라기예요."],
    ["launch", "lemon-squeeze", 106, 168, "shade-toes", 102, 177, 22, "발끝 그늘 물개", "잎 한 장으로 발가락 그늘은 충분해요."],
    ["launch", "crate-pusher", 232, 292, "seed-maraca", 80, 166, 22, "씨앗 마라카스 카피바라", "씨앗 박을 흔들면 작은 열기구도 박자에 맞춰 흔들려요."],
    ["launch", "sideways-book", 249, 297, "puff-bellows", 65, 171, 18, "작은 풀무 웜뱃", "작은 풀무를 꾹 누를 때마다 제 풍선이 한 입씩 커져요."]
  ],
  'field': [
    ["field", "strap-knot", 372, 264, "snack-basket", 383, 279, 24, "토마토 승객 햄스터", "토마토 손님, 빵 바구니는 도착한 다음에 드세요."],
    ["field", "flower-nap", 558, 214, "pocket-breeze", 552, 212, 24, "주머니 바람 코알라", "주머니 부채라서 턱밑부터 살살 시원해져요."]
  ]
});

// R67: 해바라기 밭·풍선 언덕에 남은 피크닉 빌림 얼굴 25명을 해바라기 언덕 고유 구경꾼으로 바꾼다(발 위치는 GPT 미리보기 검수값).
replaceStageVisitors(stagePacks['sunflower-balloons'], {
  'launch': [
    ["launch", "kerchief-giggle", 230, 260, "cicada-stop", 74, 372, 29, "매미 정류장 염소", "모자 챙에 매미가 쉬어 가요. 노래 끝날 때까지 꼼짝 안 할게요."],
    ["launch", "hamper-cat", 32, 305, "seed-cheeks", 118, 355, 28, "짝짝이 볼 다람쥐", "양쪽에 똑같이 넣었는데 왜 한쪽만 빵빵하죠?"],
    ["launch", "jam-salute", 100, 154, "dew-cup", 92, 379, 29, "이슬 받는 하마", "이슬 한 방울을 받았어요. 다 모이면 한 모금은 되겠죠?"],
    ["launch", "tea-fox", 126, 258, "sun-print", 184, 350, 28, "꽃가루 손도장 수달", "해바라기랑 손뼉을 쳤더니 손바닥에 무늬가 생겼어요."],
    ["launch", "flower-nap", 85, 391, "basket-lunchbox", 165, 342, 28, "도시락 열기구 비버", "도시락에 바구니 손잡이를 달았어요. 이제 날아오르기만 하면 돼요."],
    ["launch", "applauding-beaver", 230, 350, "map-crease", 260, 339, 28, "지도 골짜기 너구리", "접힌 자국이 골짜기 같아서 손가락으로 걸어 보는 중이에요."],
    ["launch", "map-reader", 166, 176, "rind-wheels", 220, 289, 25, "수박 껍질 수레 판다", "씨앗 바퀴 두 개를 달았어요. 수박 수레 출발합니다!"],
    ["launch", "bow-robin", 85, 315, "straw-whistle", 181, 304, 26, "밀짚 피리 양", "밀짚을 불었더니 삐익! 저도 깜짝 놀랐어요."],
    ["launch", "spoon-cheer", 80, 275, "balloon-belly", 53, 176, 21, "풍선 배 곰", "풍선이랑 제 배 중에 누가 더 둥근지 재는 중이에요. 제가 이기는 것 같아요."],
    ["launch", "hammock-stand-nap", 68, 150, "pollen-freckles", 89, 169, 20, "꽃가루 주근깨 오리", "주근깨가 하나, 둘… 아까보다 늘었어요. 해바라기 덕분이에요."]
  ],
  'field': [
    ["field", "mushroom-reader", 528, 292, "petal-umbrella", 454, 369, 29, "꽃잎 양산 햄스터", "해바라기 꽃잎 한 장이면 코끝은 안 타요. 나머지는 포기했어요."],
    ["field", "scarf-dream", 380, 220, "shade-sandwich", 427, 350, 28, "샌드위치 양산 강아지", "샌드위치가 더울까 봐 양산부터 씌워 줬어요. 저는 괜찮아요."],
    ["field", "apron-yawn", 418, 389, "bellows-hair", 414, 319, 26, "풀무 앞머리 토끼", "바람을 넣었더니 앞머리만 하늘로 솟았어요. 귀는 그대로인데요."],
    ["field", "shoulder-ride", 465, 205, "cork-pilot", 424, 284, 25, "병마개 조종사 여우", "병마개 기장님, 출발 준비됐나요? 고글은 제가 씌워 드렸어요."],
    ["field", "flag-wave", 310, 355, "windmill-spoon", 397, 262, 24, "바람개비 숟가락 고양이", "뜨거운 수프는 바람개비 숟가락으로 식혀요. 빙글빙글, 후후."],
    ["field", "sugar-swim", 426, 314, "seed-domino", 356, 275, 25, "씨앗 도미노 고슴도치", "팔 위에 씨앗 도미노를 세웠어요. 재채기만 안 하면 돼요."],
    ["field", "ear-cup", 282, 308, "trail-socks", 389, 245, 24, "꽃잎 양말 당나귀", "한쪽 양말에만 꽃잎이 붙었어요. 오늘은 짝짝이가 유행이에요."],
    ["field", "twig-conductor", 350, 264, "flask-hug", 393, 211, 22, "차가운 물병 펭귄", "물병을 볼에 대면 시원해요. 오른쪽, 왼쪽, 다시 오른쪽."],
    ["field", "book-peek", 498, 252, "brim-curtain", 376, 204, 22, "모자 커튼 알파카", "모자 커튼을 걷으면 짠! 해바라기 밭이 보여요."],
    ["field", "kite-tangle", 262, 336, "flower-posthorn", 495, 287, 25, "나팔꽃 경적 코끼리", "나팔꽃에서 빵빵 소리가 날까 봐 귀를 대고 기다려요."],
    ["field", "melon-measure", 508, 310, "kite-knot", 479, 252, 24, "연 꼬리 목도리 웜뱃", "연 꼬리에 목도리를 묶었어요. 연이 날면 저도 같이 날까요?"],
    ["field", "daisy-sniff", 506, 282, "lemon-wheel", 527, 320, 27, "레몬 운전대 코알라", "부릉부릉, 레몬 운전대를 돌리면 새콤한 길로 가요."],
    ["field", "cream-whisk", 380, 244, "loose-sandal", 533, 216, 22, "풍선 리본 샌들 아기 말", "샌들이 헐렁해서 풍선 리본으로 묶었어요. 발이 둥실 뜰 것 같아요."],
    ["field", "scarecrow-pretend", 438, 332, "straw-perch", 522, 219, 22, "밀짚 둥지 두더지", "모자 위 둥지에 나무새를 앉혔어요. 진짜 새가 오면 자리를 비켜 줄 거예요."]
  ],
  'sky': [
    ["sky", "reading-badger", 372, 200, "breeze-envelope", 115, 190, 21, "바람 봉투 카피바라", "바람 한 줌을 봉투에 담았어요. 더운 날 친구한테 부칠 거예요."]
  ]
});

// 무리 교체와 이야기 자리 확보가 끝난 뒤 최종 발 위치를 맞춘다.
refineStageSpots(stagePacks['sunflower-balloons'], [
  ['animals/maze-navigator', 442, 194, 461, 204],
  ['animals/tart-mouse', 376, 230, 361, 236],
  ['stories/maze-race', 486, 262, 480, 262],
  ['animals/tablecloth-ghost', 494, 268, 506, 271],
  ['animals/back-stretch', 237, 275, 231, 266],
  ['animals/sunflower-height', 408, 302, 402, 284],
  ['animals/pear-wobble', 219, 340, 219, 343],
  ['stories/pollen-beard', 484, 342, 493, 345],
  ['animals/cherry-scooter', 101, 370, 101, 367],
  ['animals/apple-dance', 412, 378, 406, 375],
]);
