'use strict';

/* 아홉 번째 스테이지 · 반딧불 연못의 여름밤 (첫 밤 스테이지). 기획: docs/stages/firefly-pond/README.md
   그림은 낮 밝기, 밤빛은 drawNightGlow 가 덮는다. lights 는 등불 빛 웅덩이 [x, y, 반지름]이고
   고정 친구와 숨는 자리는 모두 이 안에 둔다. 좌표는 임시값이며 배경(R27)의 등불 자리에 맞춰 다시 잡는다. */
registerStage({
  id: 'firefly-pond', order: 9, ready: true, night: true, nightTint: [140, 146, 198],
  name: '반딧불 연못의 여름밤', sub: '수박을 나눠 먹고 등불을 들고 별을 보러 가는 밤',
  swatch: '#6f7fa8', surround: '#262b40', look: { animalShadow: 60, propShadow: 50 },
  ambient: ['lantern-flicker-a', 'lantern-flicker-b', 'lily-ripple-a', 'lily-ripple-b'],
  /* 배경 효과: 등불 깜빡임, 연잎 둘레 물결, 언덕과 연못 위를 맴도는 반딧불이(등대 그림을 빌림) */
  effects: [
    { type: 'spot', frames: ['lantern-flicker-a', 'lantern-flicker-b'], size: 9, period: .35, alpha: .9, spots: [[173, 50], [94, 79], [40, 108], [120, 163], [142, 203], [176, 251], [214, 295], [317, 93], [394, 62], [574, 89], [505, 122], [543, 254]] },
    { type: 'spot', frames: ['lily-ripple-a', 'lily-ripple-b'], size: 16, period: .9, alpha: .8, spots: [[300, 282], [382, 300], [442, 268], [334, 322]] },
    { type: 'wander', from: 'lighthouse', frames: ['firefly-a', 'firefly-b'], size: 5, spots: [[260, 210, 14], [330, 160, 16], [420, 110, 18], [500, 80, 14], [560, 150, 12], [370, 250, 14], [450, 300, 12], [120, 200, 12], [180, 300, 12], [520, 340, 14], [300, 320, 12], [470, 180, 14]] },
  ],
  celebrate: ['firefly-a', 'firefly-b'], celebrateFrom: 'lighthouse',
  lights: [
    [60, 140, 45], [100, 190, 50], [130, 250, 50], [160, 310, 50], [170, 370, 45], [90, 250, 45], [40, 300, 40], [260, 200, 45], [330, 175, 45],
    [410, 165, 45], [310, 275, 45], [430, 250, 40], [330, 110, 45], [400, 80, 45], [490, 60, 45], [510, 130, 45], [570, 110, 40], [450, 150, 45],
    [545, 270, 50], [500, 330, 50], [480, 370, 50], [430, 105, 40], [200, 330, 40], [390, 300, 40],
  ],
  /* 피크닉에서 놀러 온 구경꾼(그림은 피크닉 것을 같이 쓴다). 숨는 자리 사이 빈 땅에 둔다. */
  visitors: [
    ['jam-salute', 149, 363], ['florist-otter', 150, 338], ['melon-measure', 548, 314], ['napkin-rabbit', 88, 230], ['milk-pour', 75, 190], ['tea-sniffer', 330, 114],
  ],
  /* 밀집도 보강: 피크닉 수준(동물 약 100명)으로 채운 무리. 이 스테이지 고유 구경꾼(R38·R39)이 오면 차례로 바꾼다. */
  /* 배경 소품 채우기(2026-12-03, 빌려 온 소품은 R52 고유 소품으로 바꿈): [그림, x, y, 높이, 뒤집기, 원래 스테이지]. 빈 땅·구경꾼 옆에 고르게 둔다 */
  props: [
    ['lantern-string', 99, 137, 15.3, 1], ['melon-lantern', 585, 258, 13.3], ['stargaze-mat', 580, 334, 14.9], ['lily-cushion', 467, 277, 11.8],
    ['melon-stall', 440, 41, 13.6], ['firefly-jar', 593, 105, 8.6, 1], ['melon-crate', 155, 203, 13], ['lotus-pot', 281, 344, 16],
    ['lantern-string', 413, 105, 14.4, 1], ['melon-stall', 585, 54, 14.1, 1], ['star-telescope', 511, 76, 14, 1], ['melon-lantern', 230, 376, 15.8, 1],
    ['paper-boat-basket', 587, 300, 12, 1], ['log-seat', 239, 299, 13, 1], ['melon-platter', 517, 19, 5.9, 1], ['lily-cushions', 113, 288, 11],
    ['constellation-stand', 287, 393, 20.8], ['stone-lantern', 197, 252, 17], ['glow-jar-duo', 101, 369, 12.3, 1], ['frog-seat', 575, 19, 10],
    ['rod-creel', 431, 319, 13.6, 1], ['pond-quilt', 330, 97, 6.4, 1], ['melon-platter', 541, 356, 11, 1], ['frog-seat', 385, 67, 11.2],
    ['lily-cushions', 527, 303, 11.2, 1], ['tea-brazier', 106, 235, 15], ['rod-creel', 86, 186, 10.9, 1], ['glow-jar-duo', 548, 30, 6.6],
    ['pond-lamp', 539, 139, 12.3], ['constellation-stand', 172, 295, 18.1], ['reed-bundle', 284, 367, 19, 1], ['pond-lamp', 254, 390, 18.4, 1],
  ],
  crowd: [
    /* 바닥 위치 점검(2026-12-03)으로 벽에서 내려온 친구 자리를 채운다 */
    ['reading-badger', 440, 356], ['map-reader', 560, 300], ['tea-warmer', 150, 380],
    /* 밀집도 보강(2026-12-03 품질 점검): 숨는 자리 중 다른 그림과 떨어진 빈 땅에 구경꾼을 더 세운다 */
    ['tart-mouse', 250, 205], ['strap-knot', 345, 100], ['dough-knead', 395, 90], ['pancake-chick', 55, 145], ['kneeling-server', 80, 215],
    ['twig-conductor', 127, 215], ['shoulder-ride', 105, 227], ['hamper-cat', 553, 287], ['scarecrow-pretend', 495, 76], ['cherry-scooter', 109, 257], ['berry-offer', 382, 144],
    ['page-turn', 499, 57], ['knitting-mouse', 389, 100], ['kerchief-giggle', 473, 56], ['pear-polish', 524, 112], ['painter-watch', 417, 90], ['needle-thread', 340, 162],
    ['apron-yawn', 362, 170], ['pancake-chick', 248, 148], ['wool-winder', 121, 327], ['berry-spines', 438, 146], ['cupcake-mole', 364, 226], ['audience-granny', 68, 202],
    ['leaf-lens', 585, 117], ['orange-peel', 168, 254], ['triangle-player', 106, 356], ['barrow-nap', 203, 220], ['bow-robin', 120, 203], ['tea-fox', 63, 153],
    ['tart-mouse', 49, 155], ['tablecloth-ghost', 414, 120], ['sideways-book', 544, 122], ['apple-bonk', 360, 111], ['cake-face', 436, 130], ['wool-loop', 201, 204],
    ['sugar-swim', 147, 263], ['lemon-squeeze', 121, 275], ['reed-baton', 550, 78], ['clap-squirrels', 195, 381], ['balloon-hedgehog', 578, 129], ['tart-pride', 538, 289],
    ['flag-wave', 102, 234], ['apple-dance', 508, 286], ['pear-wobble', 565, 280], ['scarf-dream', 344, 146], ['spoon-cheer', 473, 325],
  ],
  locals: {
    'melon-grin': ['수박 먹는 곰', '수박을 크게 한 입 먹었더니 입가에 초승달이 떴어요. 오늘 밤 달은 두 개예요.'],
    'firefly-chaser': ['반딧불이 쫓는 오리', '살금살금 반딧불이를 쫓는 중이에요. 그런데 다들 왜 제 모자를 보고 웃죠?'],
    'star-counter': ['별 세는 고슴도치', '별을 세다가 손가락이 모자라서 발가락까지 폈어요. 가시까지 쓰면 오늘 다 셀 수 있어요.'],
    'lilypad-snooze': ['연잎 낮잠 거북', '연잎 침대에 작은 연잎 이불. 개구리 합창이 자장가라 금방 잠들었어요.'],
    'lantern-stroll': ['등불 산책 비버', '등불에 제 코가 비쳐서 신기해요. 밤에 보니 제 코가 꽤 멋지네요.'],
    'net-cape': ['모기장 망토 두더지', '모기장은 원래 왕의 망토였대요. 모기들도 공손하게 비켜 가요.'],
    'reed-fan': ['부채질 강아지', '부채질을 세게 했더니 제 귀가 같이 펄럭여요. 귀로도 부채질하는 셈이에요.'],
    'pip-counter': ['수박씨 세는 햄스터', '수박씨를 다 셌는데 하나가 모자라요. 콧등에 있다는데 저는 안 보여요.'],
  },
  moreStories: [
    { zone: 'pond', image: 'melon-boat', x: 306, y: 261, size: 20, caption: '먹고 남은 수박 껍질이 배가 됐어요. 생쥐 둘이 숟가락으로 노를 저어요. 배에서 아직 달콤한 냄새가 나요.' },
    { zone: 'star-hill', image: 'firefly-tag', x: 515, y: 138, size: 20, caption: '반딧불이랑 술래잡기! 술래는 반딧불이예요. 반짝 켜질 때마다 들켜서 다들 깔깔 웃어요.' },
    { zone: 'lantern-path', image: 'lantern-moth', x: 130, y: 252, size: 22, caption: '등불 든 친구 뒤로 나방들이 줄을 지어 행진해요. 친구가 멈추면 나방들도 멈춰요. 아주 예의 바른 행렬이에요.' },
    { zone: 'pond', image: 'frog-lullaby', x: 436, y: 258, size: 20, caption: '개구리가 자장가를 부르자 연잎 위 셋이 꾸벅꾸벅. 노래하던 개구리도 마지막 소절에서 같이 잠들었어요.' },
    { zone: 'star-hill', image: 'star-map', x: 440, y: 108, size: 20, caption: '별자리판을 거꾸로 들고 서로 다른 별을 가리켜요. 둘 다 "저게 큰곰자리야!" 하고 우겨요.' },
    { zone: 'pond', image: 'seed-bridge', x: 305, y: 161, size: 20, caption: '돌다리 위 수박씨 뱉기 거리 재기. 줄자가 없어서 꼬리로 재요. 꼬리가 긴 친구가 늘 이겨요.' },
    { zone: 'star-hill', image: 'wish-jar', x: 540, y: 276, size: 22, caption: '소원 병에 반딧불이를 넣으려는데, 반딧불이가 소원 쪽지를 들고 나왔어요. 읽어 보니 "수박 한 통 더".' },
    { zone: 'lantern-path', image: 'melon-knock', x: 36, y: 145, size: 20, caption: '곰이 잘 익은 수박을 고르려고 똑똑 두드리고 귀를 대자, 반대편 생쥐가 숟가락으로 똑똑 답장을 보내요.' },
    { zone: 'lantern-path', image: 'rind-comb', x: 68, y: 352, size: 20, caption: '오리가 수박 껍질을 별 모양으로 자르는 옆에서, 고슴도치는 껍질을 빗 삼아 앞머리를 다듬어요. 수박 향 헤어스타일이에요.' },
    { zone: 'lantern-path', image: 'lantern-lace', x: 138, y: 222, size: 20, caption: '토끼가 등불 줄을 묶는데, 강아지는 자기 긴 귀를 묶어 주는 줄 알고 얌전히 기다려요. 귀에도 등불이 달릴 뻔했어요.' },
    { zone: 'lantern-path', image: 'slice-fan', x: 74, y: 170, size: 20, caption: '비버가 부채질을 하는 앞에서, 아기 양은 수박 한 조각을 부채로 썼다가 코에 수박즙이 튀었어요. 그래도 시원하대요.' },
    { zone: 'lantern-path', image: 'change-beetle', x: 128, y: 335, size: 20, caption: '거북이 수박값 거스름돈을 세는데, 동전 줄에서 줄무늬 딱정벌레 하나가 쏙 빠져나가요. 거스름돈이 달아났어요.' },
    { zone: 'lantern-path', image: 'melon-sieve', x: 149, y: 377, size: 29.7, caption: '오리와 생쥐가 수박 주스를 거르다가, 체에 남은 씨가 웃는 얼굴 모양인 걸 발견했어요. 오늘 주스는 웃음 맛이에요.' },
    { zone: 'lantern-path', image: 'lantern-cap', x: 59, y: 181, size: 20, caption: '사슴이 등갓을 새것으로 바꾸는 사이, 병아리가 낡은 갓을 치마처럼 입고 빙글빙글 돌아요. 등불 발레리나예요.' },
    { zone: 'pond', image: 'pad-elevator', x: 342, y: 302, size: 20, caption: '비버가 연잎 끝에 털썩 앉자, 반대편 개구리가 시소처럼 휙 올라갔어요. 개구리는 내려올 생각이 없대요. 경치가 좋대요.' },
    { zone: 'pond', image: 'ripple-race', x: 411, y: 274, size: 20, caption: '거북과 오리가 장난감 배를 동시에 띄웠는데, 작은 올챙이가 두 배를 모두 앞질러 가요. 진짜 선수가 나타났어요.' },
    { zone: 'pond', image: 'reed-straw', x: 487, y: 252, size: 20, caption: '개구리가 굽은 갈대로 주스를 마시려는데, 반대쪽 끝에서 물잠자리가 먼저 쭉 빨고 있었어요. 빨대를 같이 쓰기로 했어요.' },
    { zone: 'star-hill', image: 'star-quilt', x: 397, y: 164, size: 20, caption: '두더지와 사슴이 별무늬 담요를 펼쳤는데, 별 하나가 날개를 파닥이며 날아가요. 반딧불이가 무늬인 척하고 있었어요.' },
    { zone: 'star-hill', image: 'tripod-leg', x: 578, y: 121, size: 20, caption: '토끼가 망원경 받침을 조립하고 다리를 세어 보니 넷이에요. 홍학이 슬쩍 한 발을 빼며 웃어요.' },
    { zone: 'star-hill', image: 'dewdrop-lens', x: 377, y: 100, size: 20, caption: '들쥐가 잎사귀 이슬방울을 렌즈처럼 들여다보는데, 맞은편 개미가 거대한 눈처럼 보여요. 개미도 들쥐가 거대해 보여요.' },
    { zone: 'star-hill', image: 'glow-brooch', x: 517, y: 63, size: 20, caption: '별 보러 나온 양의 브로치가 갑자기 날아올랐어요. 반딧불이였거든요. 빈자리에는 나방 친구가 얌전히 앉아요.' },
    { zone: 'star-hill', image: 'constellation-nuts', x: 438, y: 154, size: 20, caption: '다람쥐가 돗자리에 도토리로 별자리를 만드는데, 햄스터가 맨 끝 별을 슬쩍 볼에 숨겨요. 별자리 하나가 짧아졌어요.' },
    { zone: 'star-hill', image: 'moon-cookie', x: 550, y: 100, size: 20, caption: '오리 둘이 달 모양 과자를 들어 진짜 달과 겹쳐 봐요. 한 마리가 한 입 베어 물어서 보름달이 그믐달이 됐어요.' },
    { zone: 'pond', image: 'lotus-curtain', x: 248, y: 148, size: 20, caption: '오리가 연꽃잎을 커튼처럼 활짝 열어 주자, 잠이 덜 깬 붕어가 쩌억 하품해요. "5분만 더…"' },
    { zone: 'pond', image: 'snail-ferry', x: 490, y: 222, size: 20, caption: '나뭇잎 배를 기다리던 달팽이 둘 앞에 거북이 등을 착 붙였어요. 오늘은 거북 나룻배가 무료 운행해요.' },
    { zone: 'pond', image: 'puddle-scope', x: 207, y: 155, size: 20, caption: '뗏목 위 햄스터가 통으로 물속을 들여다봤더니, 잉어의 커다란 눈이 통 가득 찼어요. 서로 깜짝 놀라 눈만 깜빡여요.' },
    { zone: 'pond', image: 'pebble-skips', x: 203, y: 220, size: 20, caption: '비버가 물수제비를 뜨자 돌이 퐁퐁퐁 세 번. 옆의 개구리가 자기는 다섯 번 뛰었다며 가슴을 쭉 펴요.' },
  ],
  zones: [
    {
      id: 'lantern-path', name: '수박 가게와 등불 길',
      objects: [
        { art: 'animals/watermelon-raccoon', x: 114, y: 318, size: 33 },
        { art: 'animals/seed-spit-hamster', x: 140, y: 302, size: 33 },
        { art: 'animals/lantern-bunny', x: 104, y: 202, size: 28 },
        { art: 'props/melon-stall', x: 165, y: 386, size: 20 },
        { art: 'props/lantern-string', x: 200, y: 332, size: 18 },
      ],
      events: [
        { image: 'seed-contest', layout: { x: 172, y: 366, size: 27 },
          caption: '수박씨 뱉기 시합! 퉤— 제일 멀리 간 씨가 연잎 위 개구리 머리에 착지했어요. 개구리는 상으로 받은 줄 알고 뿌듯해해요.' },
      ],
    },
    {
      id: 'pond', name: '연잎 연못',
      objects: [
        { art: 'animals/raft-frog', x: 330, y: 286, size: 28 },
        { art: 'animals/lily-choir-frogs', x: 440, y: 242, size: 27 },
        { art: 'animals/seed-head-turtle', x: 277, y: 186, size: 26 },
      ],
      events: [
        { image: 'raft-chorus', layout: { x: 379, y: 283, size: 25 },
          caption: '개굴, 개굴, 개구울! 뗏목 위 합창에 맞춰 반딧불이들이 깜빡깜빡. 맨 끝 개구리가 반 박자 늦으면 반딧불이도 하나 늦게 켜져요.' },
      ],
    },
    {
      id: 'star-hill', name: '반딧불이 언덕',
      objects: [
        { art: 'animals/stargazer-owl', x: 426, y: 80, size: 21.5 },
        { art: 'animals/firefly-hat-bear', x: 500, y: 90, size: 22 },
        { art: 'animals/jar-escape-mouse', x: 550, y: 138, size: 24 },
        { art: 'props/stargaze-mat', x: 480, y: 152, size: 16 },
      ],
      events: [
        { image: 'wish-star', layout: { x: 452, y: 72, size: 22 },
          caption: '별똥별이 휙! 셋이 얼른 손을 모아요. 둘은 “내일도 맑게 해 주세요”, 하나는 “수박 한 통만 더”. 별이 웃은 것 같아요.' },
      ],
    },
  ],
  hides: [
    [109, 210], [125, 260], [150, 320], [180, 380], [150, 355], [100, 246],
    [362, 154], [394, 132], [480, 65], [515, 135],
    [570, 115], [530, 280], [574, 292], [500, 344], [522, 344], [470, 340], [230, 338], [462, 298],
    [70, 165], [140, 240], [370, 128],
  ],
  mySpot: {
    blanket: { art: 'props/picnic-blanket', x: 504, y: 322, size: 26 },
    propSlots: [[474, 310], [536, 310], [481, 338], [529, 338]],
    guestSlots: [[489, 305], [511, 307], [539, 332]],
    guestScale: .8, hides: [[505, 328]],
    propSize: { 'melon-lantern': 14, 'lily-cushion': 13, 'firefly-jar': 12 },
  },
  labels: {
    'props/stone-lantern': '돌 등', 'props/lotus-pot': '연꽃 화분', 'props/reed-bundle': '갈대 다발', 'props/tea-brazier': '작은 화로와 주전자',
    'props/star-telescope': '망원경', 'props/melon-crate': '수박 상자', 'props/paper-boat-basket': '종이배 바구니', 'props/log-seat': '통나무 의자',
    'animals/watermelon-raccoon': '수박 가게 너구리', 'animals/seed-spit-hamster': '수박씨 햄스터', 'animals/lantern-bunny': '큰 등불 토끼',
    'animals/raft-frog': '개구리 사공', 'animals/lily-choir-frogs': '연잎 합창단', 'animals/seed-head-turtle': '수박씨 붙은 거북',
    'animals/stargazer-owl': '망원경 부엉이', 'animals/firefly-hat-bear': '반딧불 모자 곰', 'animals/jar-escape-mouse': '반딧불이 병 생쥐',
    'props/melon-stall': '수박 노점', 'props/lantern-string': '등불 줄', 'props/stargaze-mat': '별 보기 돗자리',
    'props/melon-lantern': '수박 등불', 'props/lily-cushion': '연잎 방석', 'props/firefly-jar': '반딧불이 병',
    'props/picnic-blanket': '내 등불 아래 돗자리',
  },
  requests: [
    {
      id: 'lantern-bearers', title: '등불을 든 친구들', from: '수박 가게 너구리',
      text: '수박을 다 자르니까 어두워졌어요! 등불 길의 우리 셋과 등불을 같이 들 손님 셋을 찾아 주세요.',
      fixed: ['watermelon-raccoon', 'seed-spit-hamster', 'lantern-bunny'], guests: 3, gift: 'props/melon-lantern',
      thanks: '다 모였다! 수박씨 뱉기는 내일 다시 해요. 오늘 씨는 다 개구리 머리 위에 있거든요.',
    },
    {
      id: 'lily-raft', title: '연잎 뗏목의 손님', from: '개구리 사공',
      text: '뗏목을 띄웠는데 손님이 안 보여요. 연못의 우리 셋과 뗏목에 탈 손님 셋을 찾아 주세요.',
      fixed: ['raft-frog', 'lily-choir-frogs', 'seed-head-turtle'], guests: 3, gift: 'props/lily-cushion',
      thanks: '출발! 개굴— 합창단이 박자를 맞춰 줘서 노를 저을 필요가 없네요.',
    },
    {
      id: 'star-watch', title: '별 보러 온 친구들', from: '망원경 부엉이',
      text: '별을 보려는데 다들 어디 갔죠? 언덕의 우리 셋과 별 보러 온 손님 셋을 찾아 주실래요?',
      fixed: ['stargazer-owl', 'firefly-hat-bear', 'jar-escape-mouse'], guests: 3, gift: 'props/firefly-jar',
      thanks: '다 왔네요! 저 별은… 아, 아기 곰 모자의 반딧불이었어요.',
    },
  ],
  clues: {
    'watermelon-raccoon': '큰 수박 속에 얼굴이 쏙 들어간 너구리예요. 칼은 아직 손에 들었어요.',
    'seed-spit-hamster': '볼을 빵빵하게 부풀린 햄스터예요. 수박씨를 뱉기 직전이에요.',
    'lantern-bunny': '자기보다 큰 종이 등불을 든 토끼예요. 등불 속에 나방이 한 마리 있어요.',
    'raft-frog': '연잎 뗏목 위의 개구리예요. 노 대신 연잎 줄기로 저어요.',
    'lily-choir-frogs': '연잎 하나에 선 개구리 셋이에요. 맨 끝 개구리만 입 모양이 달라요.',
    'seed-head-turtle': '머리 위에 수박씨가 붙은 거북이에요. 아주 진지한 얼굴이에요.',
    'stargazer-owl': '망원경을 하늘로 겨눈 부엉이예요. 렌즈 앞에 반딧불이가 앉았어요.',
    'firefly-hat-bear': '모자 속이 반짝반짝 빛나는 아기 곰이에요. 모자 안에 반딧불이가 가득해요.',
    'jar-escape-mouse': '반딧불이 병을 든 생쥐예요. 뚜껑 틈으로 반딧불이가 줄지어 나가요.',
  },
  voices: {
    'watermelon-raccoon': '수박이 너무 맛있어서 들어가 봤어요. 생각보다 시원하고 생각보다 못 나와요.',
    'seed-spit-hamster': '음음! (지금 입에 씨가 열두 개라 말을 못 해요.) 음!',
    'lantern-bunny': '등불이 무거운 게 아니라 나방이 무거운 거예요. 아주 큰 나방이거든요. 손톱만 해요.',
    'raft-frog': '연잎 줄기로 저으면 물에서 풀 냄새가 나요. 노보다 느리지만 훨씬 향기로운 뱃길이에요.',
    'lily-choir-frogs': '개굴 개굴 개— …굴. 마지막 굴은 매번 제 거예요. 다들 저를 기다려 줘요.',
    'seed-head-turtle': '오늘 밤은 별이 하나 더 밝네요. 제 머리 위에서요. 왜 다들 웃죠?',
    'stargazer-owl': '오늘 가장 밝은 별을 찾았어요! 이름을 지어 줘야겠어요. 어, 날아가네요.',
    'firefly-hat-bear': '반딧불이를 잡았는데 모자를 벗을 수가 없어요. 벗으면 다 날아가거든요.',
    'jar-escape-mouse': '하나, 둘, 셋… 셀 때마다 하나씩 줄어요. 산수가 이상한 밤이에요.',
  },
  propLines: {
    'stone-lantern': '창 안에서 반딧불 하나가 집을 지켜요. 따로 불을 켤 필요가 없는 등이에요.',
    'lotus-pot': '연꽃 하나가 크게 하품을 했어요. 밤이 꽤 깊었나 봐요.',
    'reed-bundle': '갈대 끝에 잠자리 한 마리가 꾸벅꾸벅 졸아요. 갈대가 흔들려도 안 깨요.',
    'tea-brazier': '주전자 김이 하트 모양으로 피어올라요. 차가 다 끓었다는 신호예요.',
    'star-telescope': '망원경 끝에 반딧불이 앉아 별 흉내를 내요. 진짜 별보다 훨씬 가까워요.',
    'melon-crate': '수박 하나가 줄무늬 잠옷 바지를 입은 것 같아요. 오늘은 일찍 자려나 봐요.',
    'paper-boat-basket': '종이배 하나가 바구니 밖으로 탈출 중이에요. 연못이 너무 궁금하대요.',
    'log-seat': '나이테 한가운데 버섯 하나가 자리를 잡았어요. 그 자리는 버섯 지정석이에요.',
    'melon-stall': '수박이 줄지어 놓인 노점이에요. 한 통에 한 입 자국이 있어요. 맛보기라고 우기는 중이래요.',
    'lantern-string': '등불이 줄줄이 걸렸어요. 한 등불에만 나방이 줄을 섰어요. 거기가 제일 맛집인가 봐요.',
    'stargaze-mat': '별 보기 돗자리예요. 베개 대신 수박이 놓여 있어요. 시원해서 잠이 안 온대요.',
    'melon-lantern': '속을 파낸 수박에 불을 켰어요. 빨간 불빛 사이로 남은 씨가 별처럼 박혀 있어요.',
    'lily-cushion': '연잎으로 만든 방석이에요. 앉으면 살짝 물 냄새가 나고 개구리가 자리를 탐내요.',
    'firefly-jar': '반딧불이가 사는 병이에요. 뚜껑은 늘 조금 열어 둬요. 놀러 왔다 가는 손님들이라서요.',
    'picnic-blanket': '등불 하나가 늘 비춰 주는 풀밭의 돗자리예요. 여름밤에 만난 친구와 선물을 여기로 초대할 수 있어요.',
  },
  guestLines: {
    rabbit: '수박 타르트를 만들었는데 씨가 너무 많아요. 조끼 주머니가 씨 저금통이 됐어요.',
    fox: '빨간 목도리에 반딧불이가 앉아서 크리스마스 장식 같대요. 아직 여름인데요.',
    hedgehog: '가시 끝마다 반딧불이가 앉았어요. 오늘 밤엔 제가 제일 밝은 고슴도치예요.',
    otter: '밤 수영은 연못 물이 별빛이라 좋아요. 별을 하나 잡았는데 반딧불이였어요.',
    badger: '밤 사진은 어려워요. 반딧불이를 찍으려 했더니 사진엔 동그란 점만 열두 개예요.',
    squirrel: '밤하늘을 그리려고 남색 물감을 챙겼어요. 반딧불이는 노란 점 하나씩 콕콕.',
    frog: '연잎 합창단에 초대받았어요. 왕관이 반짝여서 지휘자 자리로 옮겨졌어요.',
    owl: '밤은 제 시간이에요. 별자리 책을 펴니 반딧불이가 책장 위로 별자리를 하나 더 만들었어요.',
    mouse: '반딧불이 병 뚜껑에 작은 창문을 꿰매 줬어요. 이제 들락날락이 편해졌대요.',
    lanterncat: '드디어 제 등불이 일하는 밤이에요! 낮 내내 기다린 보람이 있어요.',
  },
});

addLocalScenes(stagePacks['firefly-pond'].zones, stagePacks['firefly-pond'].voices, stagePacks['firefly-pond'].labels, {
  "lantern-path": [
    ["animals/melon-plug", 230, 353, 29.0, "수박 시식 조각 수달", "수박 시식 조각을 뺀 자리에 제 코를 대 보니 딱 맞아요. 저도 시식할래요."],
    ["animals/rind-bowl", 196, 296, 27.1, "수박 껍질 그릇 안 햄스터", "수박 껍질 그릇 안이 제일 달아요. 마지막 한 방울까지 핥는 중이에요."],
    ["animals/lantern-tongs", 233, 214, 25.1, "등잔 심지 집게로 자기 펭귄", "심지 집게로 삐죽 선 깃털 하나를 집었어요. 등불 손질하는 김에 몸단장도 했어요."],
    ["animals/juice-tap", 216, 324, 27.7, "수박즙 통 꼭지 비버", "수박즙 꼭지를 살짝 돌리면 딱 한 방울이 나와요. 혀끝으로 받는 게 비법이에요."],
    ["animals/seed-tweezers", 133, 387, 30.2, "핀셋 들쥐", "핀셋으로 수박씨를 집으려다 제 까만 코를 집을 뻔했어요. 색이 너무 비슷해요."],
    ["animals/paper-shade", 144, 274, 27.3, "종이 등갓 오리", "종이 등갓을 썼더니 앞이 안 보여요. 부리로 밀어서 창을 만들었어요."],
    ["animals/wedge-measure", 171, 278, 26.5, "수박 조각 너구리", "수박 조각을 얼굴에 대니 웃는 입이랑 모양이 똑같아요. 히죽!"],
    ["animals/juice-apron", 165, 238, 25.1, "앞치마 아기 곰", "앞치마에 수박즙이 묻었는데 수박 모양으로 접으니 무늬 같죠? 비밀이에요."],
    ["animals/lantern-hook", 102, 339, 28.5, "등불 걸이 왜가리", "등불 걸이랑 제 부리, 누가 더 길까요? 대 보니 제가 조금 더 길어요."],
    ["animals/skewer-seeds", 104, 270, 26.3, "과일 꼬치 고슴도치", "과일 꼬치를 등에 잠깐 꽂아 놨더니 어디 뒀는지 까먹었어요. 빈손만 보여요."]
  ],
  "pond": [
    ["animals/pad-parasol", 347, 263, 24.5, "연잎 거북", "연잎을 우산처럼 기울였더니 고인 물이 전부 제 발로 쏟아졌어요."],
    ["animals/raft-rudder", 236, 197, 22.8, "작은 뗏목 키 오소리", "뗏목 키를 오른쪽으로 틀었는데 제 꼬리는 왼쪽으로 가요. 어느 쪽이 맞죠?"],
    ["animals/duckweed-beard", 425, 217, 24.1, "개구리밥 개구리", "개구리밥을 턱에 붙였어요. 연못 할아버지 같죠? 에헴."],
    ["animals/pebble-seat", 271, 241, 24.9, "매끈한 징검돌 생쥐", "징검돌이 너무 매끈해서 앉자마자 배처럼 뒤로 미끄러졌어요."],
    ["animals/pond-sandal", 331, 237, 26.9, "한쪽 물갈퀴 오리", "연잎 샌들을 한쪽만 신었어요. 한쪽만 신어야 더 눈에 띄거든요."],
    ["animals/raft-lash", 314, 190, 25.4, "뗏목 줄 다람쥐", "뗏목 줄을 묶다 손이 모자라서 볼로 끝을 누르고 있어요. 움직이지 마세요."],
    ["animals/lotus-bell", 508, 250, 23.7, "연밥 기니피그", "연밥을 흔들면 찰찰 소리가 나요. 제 귀가 제일 먼저 쫑긋해요."],
    ["animals/ripple-glass", 403, 303, 24.6, "물 관찰통 물총새", "물 관찰통을 들여다봤는데 부리가 두 배로 커 보여요. 물고기도 놀라겠어요."],
    ["animals/rush-sail", 438, 304, 28.1, "갈대 돛 토끼", "갈대 돛을 폈더니 바람에 제 귀도 나란히 펴졌어요. 돛이 세 개예요."],
    ["animals/water-fan", 391, 156, 24.0, "물 묻은 꼬리 수달", "젖은 꼬리를 부채로 말리다가 물방울이 제 눈에 튀었어요."]
  ],
  "star-hill": [
    ["animals/glow-cap", 418, 60, 18.9, "별구멍 모자 양", "별구멍 모자를 돌리는 중이에요. 빛 하나가 코끝에 오면 딱 멈출 거예요."],
    ["animals/moon-loupe", 469, 125, 21.2, "달 햄스터", "달을 확대경에 넣으려고 팔을 끝까지 뻗었어요. 조금만 더요!"],
    ["animals/scope-cloth", 478, 142, 22.9, "망원경 닦는 천 고양이", "망원경 닦는 천을 뗐더니 제 한쪽 눈만 엄청 크게 보였대요."],
    ["animals/hill-recliner", 473, 95, 20.2, "접이 등받이 생쥐", "등받이에 기댔더니 의자째 뒤로 넘어갔어요. 덕분에 별이 더 잘 보여요."],
    ["animals/star-beads", 572, 60, 18.8, "별 모양 구슬 사슴", "별 구슬을 세다 보니 하나가 모자라요. 아, 제 뿔에 걸려 있었네요."],
    ["animals/comet-tail", 456, 140, 23.2, "꼬리끝 여우", "꼬리 끝에 별 핀을 꽂고 휘두르면 저도 유성이에요. 소원 비셔도 돼요."],
    ["animals/dew-boot", 408, 142, 23.7, "장화 두더지", "장화 속 이슬을 털다가 작은 물방울에 제 코가 비쳤어요. 동글동글하네요."],
    ["animals/hill-cushion", 402, 118, 21.0, "초승달 쿠션 개구리", "초승달 쿠션을 이리저리 돌려 보는 중이에요. 제 배에 딱 맞는 각도가 있거든요."],
    ["animals/bug-book", 488, 109, 20.7, "반딧불 그림책 너구리", "반딧불 그림책을 보는데요, 제 눈도 반짝이는 것 같지 않아요?"],
    ["animals/night-kettle", 522, 89, 20.0, "달빛 찻주전자 아기 곰", "찻주전자를 기울였더니 뚜껑 안에 제 귀가 비쳤어요. 달빛 차에 귀가 떴어요."]
  ]
});

replaceStageVisitors(stagePacks['firefly-pond'], {
  'lantern-path': [
    ["lantern-path", "pancake-chick", 55, 145, "seed-snout", 76, 151, 21, "수박씨 겨루는 겨울잠쥐", "수박씨 멀리 뱉기 시합이에요. 씨는 그대로고 제 볼만 수박만 해졌어요."],
    ["lantern-path", "milk-pour", 75, 190, "fan-tamper", 99, 172, 22, "부채질하는 새끼 맥", "시원하게 부치려고 했는데요, 제 밀짚모자가 먼저 날아갔어요. 보셨어요?"],
    ["lantern-path", "shoulder-ride", 105, 227, "wick-nod", 130, 196, 23, "졸음 등불 두더지", "등불 지키는 중이에요… 아니에요, 안 졸았어요. 등불이 너무 동그래서 베개 같았을 뿐이에요."],
    ["lantern-path", "flag-wave", 102, 234, "rind-slippers", 118, 218, 25, "수박신 아기 펭귄", "수박 껍질 신발이에요. 시원한데 자꾸 미끄러져서 날개를 펴고 있어요."],
    ["lantern-path", "sugar-swim", 147, 263, "dumpling-count", 157, 250, 26, "경단 세는 얼룩송아지", "경단이 하나, 둘, 셋… 넷째는 어디 갔지요? 제 볼은 보지 마세요."],
    ["lantern-path", "lemon-squeeze", 121, 275, "sash-tangle", 158, 281, 27, "띠를 묶는 강아지", "띠를 예쁘게 묶었어요! 그런데 꼬리가 안 움직여요. 같이 묶였나 봐요."],
    ["lantern-path", "florist-otter", 150, 338, "melon-scoop", 165, 312, 28, "수박 뜨는 아기 판다", "수박을 동글동글 떴어요. 제 코끝에 있는 것도 수박이에요. 하나 드실래요?"],
    ["lantern-path", "jam-salute", 149, 363, "lantern-fringe", 174, 338, 29, "등술 고친 알파카", "등불 술을 빗는 김에 제 앞머리도 똑같이 빗고 있어요. 누가 더 예뻐요?"],
    ["lantern-path", "triangle-player", 106, 356, "sleeve-snack", 210, 360, 30, "소매 간식 기니피그", "빈손이에요, 정말이에요. …앗, 소매에서 콩과자가 쏟아졌네요."]
  ],
  'pond': [
    ["lantern-path", "wool-loop", 201, 204, "net-ear-loop", 482, 328, 24, "잠자리채 토끼", "잠자리를 잡았어요! …아, 이건 제 귀네요."],
    ["lantern-path", "orange-peel", 168, 254, "reed-whistle", 223, 216, 24, "갈대피리 아기 염소", "갈대피리를 불려는데 잎이 코를 간질여요. 에, 에취!"],
    ["pond", "needle-thread", 340, 162, "lotus-cup", 260, 189, 23, "연잎잔 아기 오리", "연잎 잔을 기울였더니 이슬 한 방울이 제 부리 위에 앉았어요. 움직이면 떨어져요."],
    ["pond", "scarf-dream", 344, 146, "float-paddle", 328, 152, 22, "노를 든 아기 비버", "노를 빌렸는데 들어 보니 제 꼬리랑 똑같이 생겼어요. 그냥 꼬리로 저을까요?"],
    ["pond", "tea-sniffer", 330, 114, "tadpole-socks", 452, 326, 22, "올챙이 양말 수달", "올챙이 양말이에요. 한 짝을 거꾸로 신어서 꼬리가 앞으로 헤엄쳐요."],
    ["pond", "apron-yawn", 362, 170, "lily-post", 488, 306, 21, "연잎 편지 생쥐", "연잎 편지 배달 중이에요. 풀리지 않게 꼬리로 한 번 더 감았어요."],
    ["pond", "berry-offer", 382, 144, "bell-bubble", 344, 154, 21, "물방울 종 아기 물총새", "물방울 종을 치려는데 방울에 제 얼굴이 비쳐서 서로 쳐다보고 있어요."],
    ["pond", "apple-bonk", 360, 111, "fan-froglet", 372, 159, 21, "부채 뒤 아기 개구리", "쉿, 연잎 부채 뒤에 숨었어요. 눈만 안 보이면 완벽한데요."]
  ],
  'star-hill': [
    ["star-hill", "tablecloth-ghost", 414, 120, "star-wish", 448, 89, 19, "두 손 모은 아기 사슴", "별님, 소원이 있어요… 어, 별이 제 코앞에서 깜박여요. 반딧불이였네요."],
    ["star-hill", "scarecrow-pretend", 495, 76, "map-flip", 506, 46, 19, "별책 든 너구리", "별자리 책이랑 하늘이 안 맞아요. 고개를 조금만 더 기울이면 맞을 것 같아요."],
    ["star-hill", "page-turn", 499, 57, "coil-whisker", 486, 87, 18, "연기 콧수염 아기 돼지", "모기향 연기가 제 코 밑에서 콧수염이 됐어요. 어때요, 멋있어요?"],
    ["star-hill", "pear-polish", 524, 112, "moon-cookie", 528, 74, 18, "달과자 아기 친칠라", "달과자를 한 입 먹었더니 저 하늘 초승달이랑 똑같아졌어요. 맞춰 보세요."],
    ["star-hill", "reed-baton", 550, 78, "dew-lens", 545, 81, 18, "외눈안경 아기 두꺼비", "이슬 안경을 썼어요. 한쪽 눈만 커다랗게 보여요. 저도 크게 보이세요?"],
    ["star-hill", "sideways-book", 544, 122, "pillow-star", 460, 110, 19, "별베개 아기 양", "별 아흔아홉… 베개 모서리 백… 쿨쿨."],
    ["star-hill", "balloon-hedgehog", 578, 129, "glow-button", 496, 58, 20, "단추 찾는 아기 족제비", "잠옷 단추를 채우려는데 단추 자리에 반딧불이가 앉았어요. 이 단추는 빛나요."],
    ["star-hill", "kerchief-giggle", 473, 56, "quill-comb", 511, 95, 20, "별핀을 꽂은 고슴도치", "별핀을 하나씩 꽂았더니 등에 별자리가 생겼어요. 이름 지어 주실래요?"]
  ]
});

// 무리 교체와 이야기 자리 확보가 끝난 뒤 최종 발 위치를 맞춘다.
refineStageSpots(stagePacks['firefly-pond'], [
  ['animals/star-counter', 389, 100, 383, 103],
  ['animals/tart-mouse', 49, 155, 49, 158],
  ['animals/cherry-scooter', 109, 257, 124, 269],
  ['animals/firefly-chaser', 553, 287, 583, 290],
  ['animals/tart-pride', 538, 289, 535, 295],
  ['stories/seed-contest', 172, 366, 172, 363],
]);
