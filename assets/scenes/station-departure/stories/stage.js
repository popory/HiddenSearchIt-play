'use strict';

/* 일곱 번째 스테이지 · 소풍 기차역. 기획: docs/stages/station-departure/README.md
   좌표는 600×400 도면 기준 임시값이다. 배경(R23)이 들어오면 객차 창문 자리에 맞춰 다시 잡고,
   창문 숨는 자리는 객차 벽 윤곽(depth.js)을 그려 얼굴만 보이게 한다. */
registerStage({
  id: 'station-departure', order: 7, ready: true,
  name: '소풍 기차역', sub: '바닷가로 떠나는 여름 아침의 북적이는 승강장',
  swatch: '#9fb59a', surround: '#3e4c45', look: { animalShadow: 74, propShadow: 60 },
  ambient: ['steam-puff-a', 'steam-puff-b', 'flag-a', 'flag-b'],
  /* 배경 효과: 기관차 굴뚝 증기, 승강장 깃발 */
  effects: [
    { type: 'rise', frames: ['steam-puff-a', 'steam-puff-b', 'steam-puff-a'], size: 18, period: 3.2, height: 40, spots: [[103, 38]] },
    { type: 'spot', frames: ['flag-a', 'flag-b'], size: 12, period: .6, spots: [[468, 168], [262, 160]] },
  ],
  celebrate: ['steam-puff-a', 'steam-puff-b'],
  /* 피크닉에서 놀러 온 구경꾼(그림은 피크닉 것을 같이 쓴다). 숨는 자리 사이 빈 땅에 둔다. */
  visitors: [
    ['butterfly-kitten', 540, 240], ['tea-fox', 588, 183], ['cake-face', 495, 241], ['fork-juggle', 203, 378], ['spoon-cheer', 383, 301], ['scarf-dream', 573, 170],
    ['clap-squirrels', 370, 282], ['tart-mouse', 390, 259], ['tea-sniffer', 410, 266], ['barrow-nap', 575, 228], ['pear-wobble', 270, 380], ['bubble-blower', 445, 251],
    ['leaf-lens', 285, 208], ['tart-pride', 329, 309], ['tray-balance', 460, 226], ['map-reader', 510, 210], ['juice-giggle', 280, 234],
  ],
  /* 밀집도 보강: 피크닉 수준(동물 약 100명)으로 채운 무리. 이 스테이지 고유 구경꾼(R38·R39)이 오면 차례로 바꾼다. */
  /* 배경 소품 채우기(2026-12-03, 빌려 온 소품은 R52 고유 소품으로 바꿈): [그림, x, y, 높이, 뒤집기, 원래 스테이지]. 빈 땅·구경꾼 옆에 고르게 둔다 */
  props: [
    ['ticket-booth', 481, 320, 25.4, 1], ['station-bench', 466, 167, 16.2, 1], ['bento-cart', 22, 391, 21.7], ['luggage-cart', 347, 291, 20],
    ['suitcase-stack', 447, 252, 16.9, 1], ['toy-train', 263, 273, 11.8, 1], ['station-bench', 389, 320, 20.9], ['toy-train', 82, 395, 13.9],
    ['bike-rack', 212, 387, 16, 1], ['tea-urn-cart', 370, 250, 17, 1], ['parcel-stack', 333, 343, 17], ['ticket-booth', 324, 178, 19.6],
    ['bento-cart', 214, 273, 19.5, 1], ['water-pump', 81, 383, 22, 1], ['bento-pile', 587, 242, 13.9, 1], ['valise-pile', 390, 393, 18.5],
    ['porter-trolley', 209, 198, 12, 1], ['planter-seat', 588, 164, 13.7], ['platform-clock', 349, 375, 33.9, 1], ['letter-sack', 408, 356, 16.5],
    ['paper-rack', 502, 223, 13.4], ['ticket-bin', 283, 219, 11.7, 1], ['umbrella-bin', 192, 358, 17, 1], ['paper-rack', 113, 340, 16.1],
    ['hatbox-tower', 270, 168, 15], ['letter-sack', 527, 172, 12.3, 1], ['platform-clock', 458, 291, 30, 1], ['planter-seat', 326, 392, 19.6],
    ['ticket-bin', 355, 394, 15, 1], ['porter-trolley', 316, 361, 15.5], ['luggage-scale', 419, 185, 16], ['signal-lamp', 457, 205, 24],
  ],
  crowd: [
    /* 밀집도 보강(2026-12-03 품질 점검): 숨는 자리 중 다른 그림과 떨어진 빈 땅에 구경꾼을 더 세운다 */
    ['painter-watch', 520, 230], ['cupcake-mole', 585, 160], ['cherry-scooter', 280, 292],
    ['shy-napkin', 562, 235], ['back-stretch', 48, 377], ['bow-robin', 39, 387], ['dish-hedgehog', 301, 193], ['carrot-magician', 478, 261], ['fruit-tally', 107, 383],
    ['horn-turtle', 130, 364], ['cherry-earrings', 249, 277], ['milk-pour', 273, 257], ['route-pointer', 445, 337], ['book-peek', 532, 213], ['flag-wave', 365, 234],
    ['wool-loop', 209, 189], ['apple-dance', 430, 316], ['twig-conductor', 553, 165], ['mushroom-reader', 516, 246], ['rose-postmouse', 442, 284], ['cream-whisk', 263, 185],
    ['icing-taste', 259, 297], ['page-turn', 335, 202], ['shoulder-ride', 368, 305], ['berry-spines', 260, 240], ['ear-cup', 500, 340], ['pear-polish', 316, 179],
    ['encore-bouquet', 321, 221], ['needle-thread', 355, 280], ['melon-measure', 430, 259], ['cherry-scooter', 197, 351], ['stage-bow', 407, 229], ['napkin-rabbit', 386, 221],
    ['audience-granny', 573, 183], ['reading-badger', 453, 262], ['sugar-swim', 302, 168], ['apron-yawn', 405, 292], ['orange-peel', 355, 347], ['ribbon-tug', 444, 312],
    ['tablecloth-ghost', 464, 334], ['butterfly-paw', 270, 306], ['apple-bonk', 421, 286], ['tea-fan', 475, 226], ['sketching-owl', 575, 204], ['saucer-bow', 428, 200],
    ['daisy-sniff', 424, 363], ['jam-salute', 522, 320], ['race-fawn', 335, 272], ['crate-pusher', 292, 273], ['applauding-beaver', 462, 316], ['triangle-player', 341, 307],
    ['flower-nap', 280, 186], ['hamper-cat', 461, 244], ['balloon-hedgehog', 443, 191], ['kite-tangle', 373, 331], ['fiddler', 246, 234], ['berry-offer', 566, 260],
    ['painter-watch', 395, 351], ['kneeling-server', 301, 238], ['strap-knot', 443, 209], ['kerchief-giggle', 546, 184], ['cup-catch', 507, 181], ['dough-knead', 82, 391],
    ['scarecrow-pretend', 495, 209],
  ],
  locals: {
    'suitcase-puller': ['짐 가방 햄스터', '가방이 저만 해서 끌고 가는 건지 끌려가는 건지 모르겠어요. 일단 같이 가요.'],
    'schedule-reader': ['시간표 너구리', '기차 시간표를 펼쳤더니 발밑까지 내려왔어요. 다음 기차는… 제가 밟고 있는 칸이네요.'],
    'platform-wave': ['손수건 흔드는 오리', '잘 다녀와요! 손수건을 너무 크게 흔들어서 제 얼굴이 반쯤 가려졌어요.'],
    'lunchbox-peas': ['도시락 병아리', '도시락 먹는 중이에요. 완두콩 하나가 부리 위에 올라탔는데 내려올 생각을 안 해요.'],
    'runaway-cap': ['모자 잡는 수달', '모자가 날아갈 뻔해서 잡고 뛰는데, 꼬리에도 모자가 하나 걸렸어요. 누구 거죠?'],
    'ticket-queue': ['검표 줄 곰', '표 검사 줄에 섰어요. 손에 든 건… 표만 한 크래커네요. 이것도 통할까요?'],
    'bench-paper': ['신문 보는 거북', '신문을 읽는 척하면서 기차를 보고 있어요. 눈만 내놓는 게 거북의 특기예요.'],
    'train-watcher': ['기차 구경 라마', '기차가 오는지 목을 한껏 빼고 보는 중이에요. 장난감 기차도 같이 구경시켜 주고 있어요.'],
  },
  moreStories: [
    { zone: 'ticket-hall', image: 'luggage-nap', x: 230, y: 372, size: 22, caption: '짐 가방 위에서 강아지가 쿨쿨. 그런데 짐 수레가 천천히 굴러가는 중이에요. 깨어나면 다른 승강장일지도 몰라요.' },
    { zone: 'platform', image: 'whistle-surprise', x: 400, y: 272, size: 22, caption: '뿌우— 기적 소리에 깜짝! 승강장 모자들이 한꺼번에 공중으로 떠올랐어요. 다시 쓸 때는 다들 남의 모자를 썼어요.' },
    { zone: 'platform', image: 'bento-swap', x: 330, y: 242, size: 22, caption: '도시락이 바뀌었어요. 서로 남의 도시락이 더 맛있어 보여서 아무도 돌려 달라는 말을 안 해요.' },
    { zone: 'ticket-hall', image: 'ticket-hat', x: 60, y: 386, size: 20, caption: '표 검사원이 모자를 벗자 표가 줄줄이 나와요. 하나, 둘… 열 장째. 잃어버린 표들이 다 여기 있었네요.' },
    { zone: 'train', image: 'goodbye-hankies', x: 520, y: 196, size: 20, caption: '떠나는 기차에 다들 손수건을 흔들어요. 맨 끝 친구는 급해서 양말을 흔들고 있어요. 그래도 마음은 같아요.' },
    { zone: 'platform', image: 'bench-pile', x: 322, y: 200, size: 20, caption: '벤치 하나에 다섯이 꼭 끼어 앉았어요. 한 명이 더 앉으려 하자 맨 끝 친구가 쏙 밀려났어요.' },
    { zone: 'ticket-hall', image: 'pigeon-passenger', x: 272, y: 330, size: 14, caption: '표를 부리에 물고 줄 선 비둘기들. 표 검사원이 표에 구멍을 내자 비둘기도 한 칸씩 앞으로 콩콩.' },
    { zone: 'ticket-hall', image: 'coin-roll', x: 142, y: 364, size: 20, caption: '표를 사던 생쥐의 동전이 데굴데굴 굴러가자, 창구의 오리가 두 손을 모아 골키퍼처럼 받아요. 골인!' },
    { zone: 'ticket-hall', image: 'lost-button', x: 187, y: 369, size: 20, caption: '사슴이 분실물 바구니를 뒤지는 동안, 고슴도치는 단추들을 가시에 꿰어 진열해 줘요. 고슴도치가 분실물 진열장이 됐어요.' },
    { zone: 'ticket-hall', image: 'clock-cuckoo', x: 102, y: 384, size: 20, caption: '비버가 역 시계를 맞추는데, 시계 문에서 뻐꾸기가 나와 자기 회중시계를 내밀어요. 둘이 1분 차이로 옥신각신해요.' },
    { zone: 'ticket-hall', image: 'window-tip', x: 197, y: 396, size: 20, caption: '창구가 너무 높은 햄스터를 위해 기린 역무원이 목을 숙여 줬어요. 햄스터는 그 목을 미끄럼틀 삼아 표를 받아 가요.' },
    { zone: 'ticket-hall', image: 'queue-shadow', x: 233, y: 396, size: 20, caption: '줄 선 아기 양이 앞사람에게 꾸벅 인사했는데, 그건 커다란 양털 여행 가방이었어요. 가방도 양처럼 폭신해 보였거든요.' },
    { zone: 'ticket-hall', image: 'stamp-sleeve', x: 165, y: 389, size: 20, caption: '역무원 오소리가 표에 도장을 쾅 찍었는데, 토끼 손님의 긴 소매 끝에도 꽃 도장이 줄지어 찍혔어요. 소매도 승차권이 됐어요.' },
    { zone: 'platform', image: 'thermos-pass', x: 482, y: 340, size: 20, caption: '오리가 선반 위 보온병을 내려 달라고 했더니, 비버 짐꾼이 똑같이 생긴 둥근 빵을 건네요. 차 대신 빵으로 몸을 녹이기로 했어요.' },
    { zone: 'platform', image: 'porter-balance', x: 228, y: 240, size: 26, caption: '짐꾼 곰이 가방 셋을 높이 쌓았더니, 꼭대기 참새가 작은 가방 하나를 더 얹고 균형을 잡아요. 짐꾼보다 참새가 더 진지해요.' },
    { zone: 'platform', image: 'banana-phone', x: 544, y: 336, size: 20, caption: '여우가 바나나를 전화기처럼 들고 "여보세요?" 하자, 옆 햄스터가 껍질 끝에 대고 진지하게 대답해요. 통화 품질은 아주 달콤해요.' },
    { zone: 'platform', image: 'chalk-line', x: 418, y: 386, size: 20, caption: '거북 역무원이 줄 서는 자리를 정리하는데, 오리 형제가 한 신발에 두 발씩 넣고 섰어요. 줄은 맞지만 걷기가 어려워요.' },
    { zone: 'platform', image: 'wind-map', x: 490, y: 261, size: 20, caption: '사슴과 생쥐가 큰 지도를 펼쳤는데 바람이 불어 지도가 돛처럼 부풀었어요. 기차보다 먼저 출발할 것 같아요.' },
    { zone: 'platform', image: 'snack-tongs', x: 523, y: 352, size: 20, caption: '도시락 장수 양이 집게를 딸깍 벌리자, 가재 손님이 자기 집게를 벌려 악수를 청해요. 집게끼리 반가운 인사예요.' },
    { zone: 'platform', image: 'milk-crate', x: 251, y: 185, size: 20, caption: '오리 둘이 무거운 우유 상자를 함께 드는데, 가운데 고양이가 빨대를 한껏 뻗어 한 모금 노리고 있어요.' },
    { zone: 'train', image: 'window-chin', x: 416, y: 65, size: 13, caption: '기차 창틀에 턱을 괸 강아지가 꾸벅꾸벅 졸아요. 아래의 쥐가 손수건을 펴서 떨어지는 침을 받아 주는 중이에요.' },
    { zone: 'train', image: 'sleeper-pocket', x: 537, y: 52, size: 14, caption: '곰 차장이 침대칸 베개를 펴는데, 다람쥐가 이미 베갯잇 안에서 눈을 비비고 있어요. 제일 먼저 탄 승객이에요.' },
    { zone: 'train', image: 'curtain-cape', x: 446, y: 62, size: 11, caption: '사슴이 커튼을 묶으려는데, 왕관 쓴 아기 햄스터가 커튼을 망토처럼 두르고 있어요. 객차에 왕자님이 탔어요.' },
    { zone: 'train', image: 'cup-level', x: 512, y: 55, size: 10, caption: '기차가 덜컹하자 찻잔 두 개가 기울었어요. 토끼 둘이 서로의 잔으로 흘러가는 차를 받아 내느라 잔이 뒤바뀌었어요.' },
    { zone: 'train', image: 'rack-sandwich', x: 572, y: 49, size: 11.7, caption: '짐칸에 가방을 올리려던 너구리가, 선반에 나란히 누운 바게트 셋에게 냅킨 이불을 덮어 줘요. 바게트들도 좌석이 있대요.' },
    { zone: 'train', image: 'tunnel-ears', x: 372, y: 382, size: 20, caption: '토끼 둘이 종이 터널로 장난감 기차를 지나가게 하는데, 터널 위 구멍으로 둘의 귀만 쫑긋 나와 있어요.' },
    { zone: 'ticket-hall', image: 'umbrella-stand', x: 430, y: 316, size: 26, caption: '우산꽂이에서 자기 우산을 집으려던 거위가, 굽은 손잡이인 줄 알았던 홍학 승객의 목과 눈이 마주쳤어요.' },
  ],
  zones: [
    {
      id: 'ticket-hall', name: '매표소와 대합실',
      objects: [
        { art: 'animals/stationmaster-owl', x: 175, y: 340, size: 32 },
        { art: 'animals/ticket-nap-puppy', x: 90, y: 364, size: 30 },
        { art: 'animals/clock-squirrel', x: 230, y: 263, size: 32 },
        { art: 'props/ticket-booth', x: 268, y: 346, size: 20 },
        { art: 'props/luggage-cart', x: 143, y: 394, size: 20 },
      ],
      events: [],
    },
    {
      id: 'platform', name: '승강장',
      objects: [
        { art: 'animals/bento-raccoon', x: 300, y: 252, size: 30 },
        { art: 'animals/luggage-pile-mole', x: 420, y: 232, size: 29 },
        { art: 'animals/suitcase-cat', x: 240, y: 206, size: 26 },
        { art: 'props/bento-cart', x: 357, y: 197, size: 18 },
      ],
      events: [
        { image: 'ticket-chase', layout: { x: 360, y: 334, size: 27 },
          caption: '바람에 기차표가 훨훨! 셋이 줄줄이 쫓아가는데 표는 맨 앞 친구 모자 위에 살포시 앉아 있어요. 아무도 모르고 계속 달려요.' },
      ],
    },
    {
      id: 'train', name: '기차 객차',
      objects: [
        { art: 'animals/engineer-bear', x: 200, y: 82, size: 18 },
        { art: 'animals/window-bunnies', x: 337, y: 73, size: 15 },
        { art: 'animals/steam-sheep', x: 78, y: 156, size: 22 },
      ],
      events: [
        { image: 'wrong-train-wave', layout: { x: 48, y: 153, size: 17 },
          caption: '승강장 친구들이 힘껏 손을 흔들어요. 창문 속 승객도 힘껏 흔들어요. 그런데 승객은 반대편 창밖의 소를 향해 흔드는 중이에요.' },
        { image: 'steam-surprise', layout: { x: 106, y: 147, size: 22 },
          caption: '푸쉬익! 증기가 뿜어져 나오자 승강장 친구들 털이 한꺼번에 부스스. 양만 그대로예요. 원래 부스스하거든요.' },
      ],
    },
  ],
  hides: [
    [60, 390], [120, 378], [190, 366], [215, 390], [250, 368], [233, 216], [270, 200], [330, 176], [380, 236],
    [450, 200], [500, 190], [560, 180], [470, 252], [340, 282], [400, 282], [507, 337], [350, 356],
    [368, 315], [590, 205], [400, 380], [450, 322], [300, 216], [552, 323],
    [260, 252], [365, 320], [420, 250],
  ],
  mySpot: {
    blanket: { art: 'props/picnic-blanket', x: 300, y: 374, size: 26 },
    propSlots: [[270, 362], [332, 362], [277, 390], [325, 390]],
    guestSlots: [[285, 357], [307, 359], [335, 384]],
    guestScale: .8, hides: [[301, 380]],
    propSize: { 'station-bench': 18, 'suitcase-stack': 16, 'toy-train': 14 },
  },
  labels: {
    'props/hatbox-tower': '모자 상자 탑', 'props/water-pump': '급수 펌프', 'props/signal-lamp': '신호 등불 기둥', 'props/luggage-scale': '짐 저울',
    'props/tea-urn-cart': '차 주전자 수레', 'props/parcel-stack': '소포 더미', 'props/umbrella-bin': '분실물 우산꽂이', 'props/bike-rack': '자전거 거치대',
    'animals/stationmaster-owl': '역장 부엉이', 'animals/ticket-nap-puppy': '표 물고 조는 강아지', 'animals/clock-squirrel': '시계 미는 다람쥐',
    'animals/bento-raccoon': '도시락 수레 너구리', 'animals/luggage-pile-mole': '짐에 파묻힌 두더지', 'animals/suitcase-cat': '가방 속 고양이',
    'animals/engineer-bear': '기관사 곰', 'animals/window-bunnies': '창문 아기 토끼들', 'animals/steam-sheep': '증기 양',
    'props/ticket-booth': '매표 창구', 'props/luggage-cart': '짐 수레', 'props/bento-cart': '도시락 수레',
    'props/station-bench': '역 벤치', 'props/suitcase-stack': '여행 가방 탑', 'props/toy-train': '미니 기차 모형',
    'props/picnic-blanket': '내 승강장 돗자리',
  },
  requests: [
    {
      id: 'lost-ticket', title: '기차표를 잃어버린 승객', from: '역장 부엉이',
      text: '표 검사 시간인데 표 없는 승객이 많아요! 표를 찾는 우리 셋과, 같이 찾아 줄 손님 셋을 부탁해요.',
      fixed: ['stationmaster-owl', 'ticket-nap-puppy', 'clock-squirrel'], guests: 3, gift: 'props/station-bench',
      thanks: '모두 표를 찾았어요! 그런데 제 표는… 아, 모자 속에 꽂아 뒀군요.',
    },
    {
      id: 'lunch-cart', title: '도시락은 어디에', from: '도시락 수레 너구리',
      text: '도시락을 팔았는데 다들 어디 뒀는지 몰라요. 짐 속을 뒤지는 우리 셋과 도시락 손님 셋을 찾아 주세요.',
      fixed: ['bento-raccoon', 'luggage-pile-mole', 'suitcase-cat'], guests: 3, gift: 'props/suitcase-stack',
      thanks: '찾았다! 도시락 하나는 가방 속 고양이가 꼭 안고 있었네요.',
    },
    {
      id: 'window-wave', title: '창문 너머 인사', from: '기관사 곰',
      text: '출발 전에 창문마다 인사해 주고 싶어요. 객차 쪽 우리 셋과, 창문으로 손 흔들 손님 셋을 찾아 주실래요?',
      fixed: ['engineer-bear', 'window-bunnies', 'steam-sheep'], guests: 3, gift: 'props/toy-train',
      thanks: '뿌우— 출발! 창문마다 손이 하나씩… 어, 하나는 꼬리네요.',
    },
  ],
  clues: {
    'stationmaster-owl': '역장 모자를 쓰고 표 검사 집게를 든 부엉이예요. 모자 띠에 표 한 장이 꽂혀 있어요.',
    'ticket-nap-puppy': '벤치에서 조는 강아지예요. 입에 문 기차표가 숨 쉴 때마다 펄럭여요.',
    'clock-squirrel': '시계 기둥에 매달린 다람쥐예요. 시계 바늘을 손으로 밀고 있어요.',
    'bento-raccoon': '도시락 수레를 끄는 너구리예요. 맨 위 도시락 뚜껑을 살짝 열었어요.',
    'luggage-pile-mole': '짐 더미 아래로 발만 보이는 두더지예요.',
    'suitcase-cat': '반쯤 열린 여행 가방에서 고개만 내민 고양이예요.',
    'engineer-bear': '기관차 창문으로 몸을 내민 곰이에요. 기적 줄 대신 자기 모자 끈을 당겨요.',
    'window-bunnies': '객차 창문 하나에 아기 토끼 셋이 겹쳐 얼굴을 내밀었어요.',
    'steam-sheep': '기관차 증기 옆에 선 양이에요. 털과 증기가 꼭 닮았어요.',
  },
  voices: {
    'stationmaster-owl': '표 검사합니다! 표 없으신 분? 저요? 아니에요, 저는 역장이라… 어, 제 표는 어디 갔죠?',
    'ticket-nap-puppy': '쿨… 표는 꼭 물고 있어요… 쿨… 출발하면 깨워 주세요… 쿨…',
    'clock-squirrel': '오 분만 더! 도시락을 아직 못 샀어요. 시계야, 조금만 천천히 가자.',
    'bento-raccoon': '도시락 사세요! 맨 위 건 이미 검사했어요. 맛있는지요.',
    'luggage-pile-mole': '짐이 많은 게 아니라 제가 작은 거예요. 앞이 안 보이는 건 짐 탓이 맞지만요.',
    'suitcase-cat': '저는 짐이에요. 짐은 표가 필요 없대요. 그래서 계속 짐 할래요.',
    'engineer-bear': '뿌우— 하려던 건데 모자가 쑥 내려왔어요. 기적 줄은 오른쪽이었군요.',
    'window-bunnies': '창문 하나에 셋! 차례대로 보자고 했는데 다들 첫 번째래요.',
    'steam-sheep': '증기가 걷히면 저도 걷힐 줄 알았대요. 저는 계속 여기 있어요.',
  },
  propLines: {
    'hatbox-tower': '맨 위 상자 리본이 기차 연기처럼 나풀거려요. 상자도 같이 떠나고 싶대요.',
    'water-pump': '물방울 하나가 펌프 끝에 매달려 고민 중이에요. 떨어질까, 말까.',
    'signal-lamp': '신호 등불이 꽃잎 모양이에요. 분홍이면 출발, 노랑이면 잠깐 꽃구경이래요.',
    'luggage-scale': '깃털 하나를 올렸는데 바늘이 끝까지 돌아갔어요. 엄살이 아주 심한 저울이에요.',
    'tea-urn-cart': '주전자 김이 칙칙폭폭 기차 연기를 흉내 내요. 차도 기차를 타고 싶나 봐요.',
    'parcel-stack': '소포 끈 매듭이 토끼 귀처럼 쫑긋 섰어요. 어디로 가는지 듣는 중이에요.',
    'umbrella-bin': '잃어버린 우산들 사이에 지팡이 사탕 하나가 섞였어요. 주인이 찾으러 올까요?',
    'bike-rack': '자전거 바구니에 빵 한 덩이가 실려 있어요. 빵이 먼저 나와 기차를 기다려요.',
    'ticket-booth': '매표 창구 안에 부엉이 인형이 졸고 있어요. 표를 사려면 인형부터 깨워야 할 것 같아요.',
    'luggage-cart': '짐 수레 맨 위 가방이 기우뚱. 넘어질 듯 말 듯 벌써 한 시간째래요.',
    'bento-cart': '도시락이 차곡차곡. 하나만 뚜껑이 열려 있어요. 너구리가 맛을 본 그 도시락이에요.',
    'station-bench': '역 벤치예요. 앉으면 기차를 기다리는 게 아니라 낮잠을 기다리게 돼요.',
    'suitcase-stack': '여행 가방이 탑처럼 쌓였어요. 맨 위 가방에서 가끔 야옹 소리가 나요.',
    'toy-train': '태엽을 감으면 칙칙폭폭 한 바퀴. 작은 창문에 작은 손님이 그려져 있어요.',
    'picnic-blanket': '승강장 끝 화단 옆 돗자리예요. 기차역에서 만난 친구와 선물을 여기로 초대할 수 있어요.',
  },
  guestLines: {
    rabbit: '바닷가 빵집에 사촌을 만나러 가요. 조끼 주머니에 도시락 대신 타르트를 넣었어요.',
    fox: '빨간 목도리를 창밖으로 휘날리고 싶어서 창가 자리 표를 샀어요. 기차가 아직 안 움직여요.',
    hedgehog: '가시에 기차표를 꽂아 두면 절대 안 잃어버려요. 다만 어느 가시인지는 잊어버렸어요.',
    otter: '바다에 간다니까 벌써 수영 자세예요. 승강장에서 하면 안 된대요.',
    badger: '기차 앞에서 단체 사진을 찍으려는데 증기가 다 가렸어요. 사진에는 양만 나왔어요.',
    squirrel: '창밖 풍경을 그리려고 스케치북을 폈어요. 출발 전이라 지금은 승강장만 열 장째예요.',
    frog: '왕관을 쓰고 왔더니 일등석으로 안내받았어요. 왕관은 일등석 표가 아니라고 다시 내려왔어요.',
    owl: '기차 시간표를 외우는 중이에요. 다 외우면 기차를 놓칠 것 같아요.',
    mouse: '짐 가방 손잡이가 떨어져서 꿰매 주러 왔어요. 바늘 한 땀에 출발 일 분 전이에요.',
    lanterncat: '터널 안이 어둡대서 등불을 들고 탔어요. 아직 터널은커녕 출발도 안 했어요.',
  },
});

addLocalScenes(stagePacks['station-departure'].zones, stagePacks['station-departure'].voices, stagePacks['station-departure'].labels, {
  "ticket-hall": [
    ["animals/fare-counter", 151, 349, 28.8, "동전 세는 접시 거북", "동전 접시를 등껍질처럼 기울이면 동전이 한쪽으로 다 모여요. 계산이 빨라져요."],
    ["animals/clock-winder", 266, 326, 28.4, "큰 시계 태엽 열쇠 두더지", "태엽 열쇠를 돌리려고 매달렸는데 열쇠 대신 제가 한 바퀴 돌았어요."],
    ["animals/ticket-wallet", 245, 283, 26.5, "표 지갑 오리", "표 지갑을 열었다 닫았다 하니 제 부리랑 똑같이 움직여요. 꽉, 꽉!"],
    ["animals/hall-bench", 36, 354, 29.1, "대합실 벤치 팔걸이 햄스터", "벤치 팔걸이에 등을 대고 가로로 앉았어요. 저한텐 이게 딱 소파예요."],
    ["animals/poster-roll", 113, 361, 28.7, "둘둘 만 그림 포스터 사슴", "포스터를 둘둘 말아서 망원경으로 쓰는 중이에요. 기차가 아직 안 보여요."],
    ["animals/fogged-specs", 119, 373, 28.6, "안경 한쪽만 닦아 두 개구리", "안경 한쪽만 닦았더니 한쪽 눈만 커 보여요. 그래도 시계는 잘 보여요."],
    ["animals/coin-stacker", 224, 313, 26.8, "동전 고슴도치", "동전 탑에 마지막 하나만 얹으면 돼요. 까치발, 까치발..."],
    ["animals/fare-pencil", 289, 347, 25.7, "짧은 연필 생쥐", "연필을 귀에 꽂았는데 귀 뒤로 쏙 사라졌어요. 어디 갔는지 아세요?"],
    ["animals/travel-pillow", 292, 319, 27.7, "목베개 기린", "목베개를 했는데 목 중간에 걸렸어요. 턱을 한껏 내려야 닿아요."],
    ["animals/schedule-wheel", 205, 346, 25.3, "기차 그림 원판 너구리", "시간표 원판이 너무 잘 돌아서 손으로는 못 멈췄어요. 꼬리로 겨우 잡았어요."]
  ],
  "platform": [
    ["animals/porter-tag", 404, 181, 22.8, "짐꾼이 수하물 꼬리표 곰", "짐 꼬리표를 제 단춧구멍에 달았어요. 이러다 저도 짐칸에 실리겠어요."],
    ["animals/lunch-wrapper", 256, 266, 26.4, "도시락 포장 천 매듭 수달", "도시락 매듭을 이로 푸는 중이에요. 힘을 줬더니 볼에 보조개가 생겼대요."],
    ["animals/signal-paddle", 305, 320, 27.9, "출발 신호판 펭귄", "출발 신호판으로 햇빛을 가렸어요. 신호는 기차가 오면 그때 할게요."],
    ["animals/baggage-hook", 340, 169, 22.9, "가방 갈고리로 제 멜빵 조랑말", "가방 갈고리로 제 멜빵을 걸었어요. 그래서 자꾸 까치발이 돼요."],
    ["animals/platform-flask", 412, 171, 22.8, "물통 비버", "물통이 찼나 흔들어 봤는데 뚜껑 물방울이 제 콧등으로 튀었어요."],
    ["animals/sandwich-tower", 402, 197, 23.7, "자기 키만 한 샌드위치 들쥐", "샌드위치가 제 키만 해요. 턱으로 받치고 있으니 아무도 건드리지 마세요."],
    ["animals/steam-fan", 253, 361, 25.7, "접이부채로 열기 양", "부채로 열기를 식혔더니 앞머리가 두 갈래로 갈라졌어요. 그래도 시원해요."],
    ["animals/wristwatch-wing", 204, 332, 27.8, "날개 참새", "시계가 날개보다 커서 반대쪽 날개로 받쳐야 시간이 보여요."],
    ["animals/suitcase-latch", 295, 212, 24.4, "잠긴 가방 걸쇠 오소리", "걸쇠가 안 열려서 당겼더니 가방째 들려서 제가 벌러덩 넘어갔어요."],
    ["animals/platform-cookie", 231, 295, 27.0, "기관차 모양 쿠키 토끼", "기관차 쿠키를 바퀴부터 먹었더니 기차가 못 가요. 미안해, 기차야."]
  ],
  "train": [
    ["animals/window-shade", 291, 80, 14, "창문 가림막 여우", "창문 가림막을 당겼는데 머리 위에서 멈췄어요. 차양 모자 같죠?"],
    ["animals/rack-beret", 307, 78, 14, "선반 위 베레모 강아지", "선반 위 베레모는 손이 안 닿아서 귀로 낚았어요. 긴 귀가 이럴 때 좋아요."],
    ["animals/berth-sheet", 322, 75, 13, "침대칸 홑이불 햄스터", "홑이불을 접다가 제가 싸였어요. 하얀 만두가 됐어요."],
    ["animals/tea-holder", 355, 75, 14, "객차 찻잔 받침 고양이", "찻잔 받침에 발을 넣어 봤더니 딱 맞아요. 쏟기 전에 살살 빼는 중이에요."],
    ["animals/travel-chess", 370, 73, 14, "휴대용 체스판 비버", "체스판을 펼쳤는데 자석 말 하나가 제 턱에 붙었어요. 이건 반칙인가요?"],
    ["animals/carriage-comb", 403, 69, 14, "바람 오리", "바람에 깃털이 다 거꾸로 섰어요. 차라리 빗으로 그쪽으로 세워 볼래요."],
    ["animals/folding-table", 432, 66, 14, "접이 탁자 거북", "접이 탁자를 펴자마자 턱부터 올려놨어요. 이 높이가 제일 편해요."],
    ["animals/reading-lamp", 461, 63, 14, "독서등 갓 작은 박쥐", "독서등에 거꾸로 매달려 책을 봐요. 그림책은 거꾸로 봐야 제맛이에요."],
    ["animals/ticket-pocket", 528, 57, 13, "검표 너구리", "표를 찾으려고 주머니를 뒤집었는데 표는 제 어깨에 붙어 있었어요."],
    ["animals/cabin-slipper", 561, 54, 13, "침대칸 슬리퍼 한 짝 햄스터", "슬리퍼 한 짝이면 저한텐 카누예요. 침대칸 바닥을 노 저어 건너는 중이에요."]
  ]
});

replaceStageVisitors(stagePacks['station-departure'], {
  'platform': [
    ["platform", "berry-spines", 260, 240, "valise-heave", 254, 236, 25, "가방 드는 햄스터", "여행 가방을 드는 중이에요. 가방은 그대로고 제 뒷발만 떠요."],
    ["platform", "milk-pour", 273, 257, "bento-peek", 275, 268, 26, "도시락 엿보는 염소", "도시락 뚜껑만 살짝 열어 봤어요. 주먹밥 한 알이 뚜껑에 붙어 오긴 했지만요."],
    ["platform", "encore-bouquet", 321, 221, "float-ready", 323, 221, 24, "튜브 끼고 온 아기 물개", "바다에 닿자마자 들어가려고 튜브를 미리 끼고 왔어요. 지느러미가 안 보여요."],
    ["platform", "flag-wave", 365, 234, "sandwich-strap", 409, 306, 25, "샌드위치 들고 탄 비버", "샌드위치를 놓칠까 봐 리본으로 가방처럼 메었어요. 이제 안 떨어져요."],
    ["platform", "clap-squirrels", 370, 282, "apricot-nose", 325, 309, 27, "살구 냄새 맡는 아기 말", "살구가 몇 개인지 세고 있어요. 냄새가 너무 좋아서 자꾸 처음부터 다시 세요."],
    ["platform", "tray-balance", 460, 226, "bottle-catch", 445, 235, 25, "물병 마개 잡는 펭귄", "물병 마개가 어디 갔지요? …모자 위에 있다고요? 장식인 줄 알았어요."],
    ["platform", "painter-watch", 520, 230, "pocket-crab", 538, 238, 25, "게 흉내 내는 수달", "도시락 집게로 바닷게 흉내 내요. 집게집게! 바다에 가면 진짜 게한테 보여 줄 거예요."],
    ["platform", "butterfly-kitten", 540, 240, "platform-peas", 548, 212, 24, "완두콩 줄 세우는 오리", "완두콩 줄을 세웠어요. 맨 앞 한 알은… 제 부리 안에 줄 서 있어요."],
    ["platform", "tart-pride", 329, 309, "strap-skip", 298, 288, 27, "가방끈 넘는 강아지", "가방끈이 발에 걸렸어요. 줄넘기처럼 넘으면 되니까 괜찮아요. 폴짝!"],
    ["platform", "carrot-magician", 478, 261, "peach-parcel", 565, 237, 26, "복숭아 짐표 매는 기니피그", "복숭아도 소중한 짐이에요. 잃어버리지 않게 가방이랑 똑같은 짐표를 달았어요."],
    ["platform", "tea-sniffer", 410, 266, "straw-brim", 424, 261, 26, "모자 챙에 낀 기린", "모자가 꼼짝도 안 해요. 뿔 두 개가 모자 구멍에 쏙 끼었거든요."]
  ],
  'ticket-hall': [
    ["ticket-hall", "back-stretch", 48, 377, "ticket-dash", 265, 300, 31, "표 물고 달리는 제비", "표는 입에 물고 모자는 날개로 꽉! 기차를 놓치면 안 돼요."],
    ["ticket-hall", "dough-knead", 82, 391, "route-unfold", 245, 351, 31, "시간표에 파묻힌 너구리", "시간표를 펼쳤더니 저보다 커요. 이 빨간 줄이 바다 가는 길 맞지요?"],
    ["ticket-hall", "horn-turtle", 130, 364, "whistle-copy", 220, 351, 30, "역장 흉내 내는 병아리", "저도 역장님처럼 호루라기를 불 거예요. 볼에 바람을 넣었더니 모자가 기울었어요."],
    ["ticket-hall", "fork-juggle", 203, 378, "tag-loop", 127, 393, 29, "꼬리표 단 레서판다", "가방에 달 짐표가 제 꼬리에 매달렸어요. 저도 짐칸으로 가야 하나요?"],
    ["ticket-hall", "pear-wobble", 270, 380, "cushion-squash", 262, 393, 31, "방석 누르는 아기 하마", "방석을 접으려고 꼭 안았더니 양쪽이 빵처럼 부풀었어요."],
    ["platform", "butterfly-paw", 270, 306, "fare-fan", 175, 360, 30, "표로 부채질하는 여우원숭이", "표 다발로 부채질했더니 시원하긴 한데 이마 털이 다 섰어요."],
    ["platform", "cherry-scooter", 280, 292, "roll-pillow", 283, 318, 29, "수건 베개 만드는 알파카", "수건으로 베개를 만들었어요. 반대쪽 끝은 아직 제 목도리예요."],
    ["platform", "crate-pusher", 292, 273, "umbrella-crook", 239, 325, 28, "우산 손잡이에 놀란 오소리", "우산 손잡이에 오리가 달렸어요. 배고플까 봐 과자를 줬는데 안 먹네요."],
    ["platform", "fiddler", 246, 234, "bag-nest", 310, 344, 31, "가방에 둥지 튼 메추라기", "가방 속에 손수건 둥지를 만들었어요. 표는 품에 꼭 안고 있어요."]
  ],
  'train': [
    ["platform", "sugar-swim", 302, 168, "hat-chase", 412, 204, 22, "모자 놓친 코알라", "잘 다녀오세요! …앗, 제 모자! 한 손은 인사하고 한 손은 모자 잡고 있어요."],
    ["platform", "pear-polish", 316, 179, "sea-telescope", 361, 212, 22, "바다 찾는 카피바라", "망원경을 끝까지 늘였는데도 바다가 안 보여요. 앞발을 더 들어 볼게요."],
    ["platform", "balloon-hedgehog", 443, 191, "scarf-semaphore", 431, 168, 22, "목도리 신호원 아기 당나귀", "깃발을 들 때마다 제 반다나도 펄럭펄럭 신호를 같이 보내요."],
    ["platform", "scarecrow-pretend", 495, 209, "binocular-cups", 436, 210, 23, "종이컵 망원경 미어캣", "종이컵 망원경이에요. 그런데 한쪽은 깜깜해요. 바닥을 안 뚫었네요."],
    ["platform", "audience-granny", 573, 183, "shell-listen", 556, 192, 23, "조개에 귀 기울인 양", "조개에서 바다 소리가 들려요. …아, 제 귀털이 들어가서 간질간질한 소리였어요."]
  ]
});

// R68: 승강장에 남은 피크닉 빌림 얼굴 25명을 소풍 기차역 고유 구경꾼으로 바꾼다(발 위치는 GPT 미리보기 검수값).
replaceStageVisitors(stagePacks['station-departure'], {
  'platform': [
    ["platform", "cupcake-mole", 585, 160, "ticket-jaw", 516, 232, 23, "기차표 문 비버", "손이 모자라서 표는 입에 물었어요. 침은 안 묻었어요, 아마도요."],
    ["platform", "cream-whisk", 263, 185, "sandwich-coach", 278, 233, 23, "샌드위치 기차 토끼", "샌드위치 세 칸을 이었어요. 기차 오기 전에 한 칸씩 먹을 거예요."],
    ["platform", "route-pointer", 445, 337, "cap-brake", 409, 337, 27, "차장 모자 오리", "모자가 자꾸 기울어서 손가락으로 붙들고 있어요. 출발 신호는 누가 하죠?"],
    ["platform", "saucer-bow", 428, 200, "fare-purse", 464, 218, 22, "지갑 속 지갑 햄스터", "지갑 안에 지갑, 그 안에 또 지갑… 동전은 맨 안쪽에 있어요."],
    ["platform", "race-fawn", 335, 272, "case-sticker", 320, 272, 25, "여행 스티커 양", "여행 스티커를 앞치마에 붙였어요. 이제 제가 여행 가방이에요."],
    ["platform", "berry-offer", 566, 260, "lunch-latch", 488, 215, 22, "도시락 안전벨트 판다", "도시락 잠금쇠로 안전벨트를 했어요. 덜컹거려도 안심이에요."],
    ["platform", "cup-catch", 507, 181, "whistle-pear", 477, 196, 21, "배 기적 강아지", "배 모양이 기적 같아서 불어 봤는데 즙만 나와요."],
    ["platform", "jam-salute", 522, 320, "button-signal", 447, 350, 28, "단추 신호 고양이", "빨강은 멈춤, 초록은 출발! 둘 다 들면… 간식 시간이에요."],
    ["platform", "kite-tangle", 373, 331, "scarf-tunnel", 349, 310, 26, "목도리 터널 여우", "목도리를 말았더니 터널이 됐어요. 칙칙폭폭, 통과합니다!"],
    ["platform", "page-turn", 335, 202, "parcel-snoot", 374, 209, 22, "리본에 코 걸린 돼지", "짐 리본을 꽉 조였는데 제 코까지 같이 묶였어요."],
    ["platform", "reading-badger", 453, 262, "pocket-timetable", 384, 298, 26, "긴 시간표 라쿤", "시간표가 주머니에서 끝없이 나와요. 다 펴기 전에 기차가 오겠어요."],
    ["platform", "tart-mouse", 390, 259, "case-hinge", 387, 238, 23, "가방 틈 냄새 곰", "가방은 아주 조금만 열었어요. 빵 냄새만 맡고 닫을 거예요. 진짜로요."],
    ["platform", "mushroom-reader", 516, 246, "stamp-elbow", 570, 200, 21, "팔꿈치 도장 수달", "표에 찍으려던 도장이 팔꿈치에 찍혔어요. 저도 타도 되는 거죠?"],
    ["platform", "juice-giggle", 280, 234, "coin-tunnel", 211, 222, 23, "동전 구멍 두더지", "동전 구멍으로 보면 기차가 어디로 갈지 보여요. 아직 안 왔지만요."],
    ["platform", "sketching-owl", 575, 204, "berth-pillow", 494, 195, 21, "허리 목베개 하마", "목베개가 목에 안 들어가서 허리에 꼈어요. 아무렇지 않은 척하는 중이에요."],
    ["platform", "tea-fan", 475, 226, "carrot-cargo", 424, 286, 25, "당근 화물칸 당나귀", "당근 하나가 화물칸에 딱 맞아요. 도착하면 제가 받을 거예요."],
    ["platform", "apple-bonk", 421, 286, "sock-map", 394, 358, 28, "양말 지도 펭귄", "양말 뒤꿈치 무늬가 지도 같아요. 여기가 우리 역인가 봐요."],
    ["platform", "napkin-rabbit", 386, 221, "bell-biscuit", 341, 218, 22, "종 비스킷 사슴", "딸랑딸랑… 비스킷 종은 소리 대신 부스러기가 나요."],
    ["platform", "triangle-player", 341, 307, "rail-cuff", 329, 370, 29, "레일 소매 미어캣", "나무 레일을 소매에 대 봤어요. 팔 위로 기차가 지나가면 간지럽겠죠?"],
    ["platform", "dish-hedgehog", 301, 193, "umbrella-port", 355, 253, 24, "우산 짐꾼 코끼리", "우산 손잡이에 가방을 세 개 걸었어요. 비가 오면요? 그건 그때 생각할래요."],
    ["platform", "twig-conductor", 553, 165, "briefcase-bun", 478, 228, 23, "빵 가방 원숭이", "서류 가방처럼 열었다 닫았다 해요. 안에 든 건 빵 속살이에요."],
    ["platform", "spoon-cheer", 383, 301, "lemon-stop", 371, 372, 29, "레몬 정거장 코알라", "레몬 두 조각으로 장난감 기차를 세웠어요. 새콤한 정거장이에요."],
    ["platform", "ear-cup", 500, 340, "ribbon-rail", 428, 337, 27, "리본 선로 고슴도치", "리본 두 줄이 나란한지 재고 있어요. 삐뚤면 기차가 춤춰요."],
    ["platform", "painter-watch", 395, 351, "flask-stack", 341, 396, 30, "보온병 컵 탑 말", "보온병 컵을 머리에 얹고 균형 잡는 중이에요. 기차보다 먼저 흔들리면 안 돼요."]
  ],
  'train': [
    ["train", "wool-loop", 209, 189, "seat-doll", 266, 213, 22, "인형 먼저 카피바라", "표는 인형 먼저 드려요. 저는 무릎 자리면 충분해요."]
  ]
});

// 무리 교체와 이야기 자리 확보가 끝난 뒤 최종 발 위치를 맞춘다.
refineStageSpots(stagePacks['station-departure'], [
  ['animals/leaf-lens', 285, 208, 276, 205],
  ['animals/strap-knot', 443, 209, 440, 194],
  ['animals/barrow-nap', 575, 228, 572, 222],
  ['animals/stage-bow', 407, 229, 401, 226],
  ['animals/suitcase-puller', 562, 235, 553, 247],
  ['animals/kneeling-server', 301, 238, 307, 229],
  ['animals/lunchbox-peas', 430, 259, 436, 259],
  ['animals/apron-yawn', 405, 292, 402, 295],
  ['animals/platform-wave', 259, 297, 256, 303],
  ['animals/ribbon-tug', 444, 312, 447, 303],
  ['animals/runaway-cap', 355, 347, 364, 347],
]);
