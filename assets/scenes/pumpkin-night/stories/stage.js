'use strict';

/* 열한 번째 스테이지 · 호박 등불 가장 놀이 밤. 기획: docs/stages/pumpkin-night/README.md
   무섭지 않고 귀엽게. 밤 장면 규칙은 반딧불 연못과 같다(lights 안에만 배치, 밤빛은 코드).
   ownTargets: 숨는 손님 10종이 이 스테이지 전용 가장 의상 그림(assets/scenes/pumpkin-night/targets/)으로 숨고,
   목록에는 평소 얼굴(피크닉 목록 그림)이 나온다. 좌표는 임시값이며 배경(R31)에 맞춰 다시 잡는다. */
registerStage({
  id: 'pumpkin-night', order: 11, ready: true, night: true, nightTint: [200, 192, 224], ownTargets: true,
  name: '호박 등불 가장 놀이 밤', sub: '가장 의상을 입고 사탕 바구니를 들고 골목을 도는 늦가을 저녁',
  swatch: '#c79a7a', surround: '#2e2a3d', look: { animalShadow: 60, propShadow: 50 },
  ambient: ['pumpkin-glow-a', 'pumpkin-glow-b', 'cape-a', 'cape-b'],
  /* 배경 효과: 집집마다 호박 등불이 깜빡이고, 의상 가게 앞 망토 자락이 펄럭인다 */
  effects: [
    { type: 'spot', frames: ['pumpkin-glow-a', 'pumpkin-glow-b'], size: 10, period: .45, spots: [[201, 82], [260, 74], [311, 78], [372, 69], [409, 71], [110, 168]] },
    { type: 'spot', frames: ['cape-a', 'cape-b'], size: 14, period: .7, spots: [[28, 262]] },
  ],
  celebrate: ['pumpkin-glow-a', 'pumpkin-glow-b'],
  lights: [
    [50, 290, 45], [90, 285, 45], [190, 240, 45], [175, 175, 45], [230, 165, 45], [275, 160, 45], [320, 150, 45], [360, 145, 45], [400, 140, 40],
    [240, 280, 50], [300, 230, 50], [270, 350, 50], [330, 300, 45], [190, 370, 45], [455, 110, 45], [533, 105, 50], [575, 95, 40], [450, 180, 50],
    [520, 180, 45], [400, 220, 45], [575, 215, 40], [355, 320, 45], [480, 365, 50], [430, 310, 40], [165, 315, 45], [415, 255, 40], [420, 105, 35],
    [500, 135, 40], [560, 150, 40], [390, 180, 35],
  ],
  /* 피크닉에서 놀러 온 구경꾼(그림은 피크닉 것을 같이 쓴다). 숨는 자리 사이 빈 땅에 둔다. */
  visitors: [
    ['route-pointer', 330, 155], ['bubble-blower', 460, 190], ['florist-otter', 180, 355], ['cream-whisk', 505, 183], ['kite-tangle', 298, 252], ['hamper-cat', 390, 215],
    ['tart-mouse', 325, 273], ['strap-knot', 290, 355], ['encore-bouquet', 410, 200], ['mushroom-reader', 420, 215],
  ],
  /* 밀집도 보강: 피크닉 수준(동물 약 100명)으로 채운 무리. 이 스테이지 고유 구경꾼(R38·R39)이 오면 차례로 바꾼다. */
  /* 배경 소품 채우기(2026-12-03, 빌려 온 소품은 R52 고유 소품으로 바꿈): [그림, x, y, 높이, 뒤집기, 원래 스테이지]. 빈 땅·구경꾼 옆에 고르게 둔다 */
  props: [
    ['candy-jar', 592, 137, 10], ['pumpkin-pile', 91, 393, 19.7, 1], ['mask-stand', 364, 369, 22.4, 1], ['cauldron', 303, 312, 18],
    ['pumpkin-string', 319, 208, 15.8], ['owl-perch', 495, 154, 19, 1], ['pumpkin-barrow', 421, 370, 20, 1], ['pumpkin-string', 162, 390, 20.7, 1],
    ['cobweb-chair', 314, 146, 16], ['candy-jar', 298, 265, 12.5], ['pumpkin-pile', 371, 135, 13.1, 1], ['candle-crate', 126, 392, 16, 1],
    ['costume-rack', 483, 330, 23.3, 1], ['lantern-fence', 398, 337, 15, 1], ['hay-ghost', 518, 365, 16], ['treat-hamper', 193, 189, 11.8],
    ['mask-chest', 196, 286, 15], ['lantern-trio', 241, 393, 12.7], ['broom-stand', 522, 303, 16.3], ['lantern-pole', 229, 339, 27.9, 1],
    ['potion-shelf', 122, 360, 19, 1], ['bat-planter', 250, 230, 13.6], ['cape-tree', 589, 81, 15, 1], ['lantern-trio', 352, 244, 10.2, 1],
    ['treat-hamper', 61, 393, 16.2], ['cape-tree', 246, 150, 17.4, 1], ['mask-chest', 451, 367, 16.8, 1], ['bat-planter', 438, 293, 15.1],
    ['broom-stand', 433, 146, 12.5, 1], ['lantern-pole', 467, 78, 17.6], ['sweet-jar-stack', 270, 187, 15.2, 1], ['sweet-jar-stack', 379, 303, 18.3, 1],
    ['mask-chest', 437, 200, 12.9, 1],
  ],
  crowd: [
    ['scarf-dream', 219, 230], ['ribbon-tug', 193, 385], ['tablecloth-ghost', 227, 195], ['lemon-squeeze', 276, 225], ['tea-fan', 368, 339], ['rose-postmouse', 442, 295],
    ['berry-spines', 470, 321], ['butterfly-paw', 486, 76], ['back-stretch', 292, 240], ['flag-wave', 430, 352], ['stage-bow', 368, 300], ['cherry-earrings', 379, 233],
    ['audience-granny', 447, 185], ['pear-wobble', 315, 285], ['cake-face', 278, 361], ['orange-peel', 250, 336], ['bow-robin', 522, 156], ['clap-squirrels', 492, 193],
    ['fiddler', 443, 100], ['cup-catch', 338, 328], ['cupcake-mole', 360, 348], ['kerchief-giggle', 361, 316], ['kneeling-server', 178, 369], ['tea-fox', 219, 213],
    ['shy-napkin', 382, 165], ['sideways-book', 578, 136], ['spoon-cheer', 290, 326], ['painter-watch', 207, 355], ['tea-sniffer', 498, 314], ['twig-conductor', 174, 336],
    ['butterfly-kitten', 73, 310], ['fork-juggle', 537, 168], ['knitting-mouse', 247, 184], ['needle-thread', 464, 119], ['fruit-tally', 426, 189], ['sketching-owl', 153, 331],
    ['crate-pusher', 276, 250], ['milk-pour', 421, 234], ['page-turn', 520, 171], ['ear-cup', 270, 348], ['shoulder-ride', 453, 158], ['leaf-lens', 548, 129],
    ['napkin-rabbit', 579, 85], ['wool-loop', 246, 165], ['wool-winder', 264, 299], ['apple-bonk', 449, 307], ['juice-giggle', 233, 287], ['sugar-swim', 243, 277],
    ['barrow-nap', 268, 285], ['daisy-sniff', 307, 300],
  ],
  locals: {
    'bee-parader': ['꿀벌 옷 아기 돼지', '붕붕! 꿀벌이에요. 날개가 작아서 까치발로 나는 척하는 중이에요.'],
    'mushroom-parader': ['버섯 옷 아기 양', '버섯 갓이 커서 한쪽 눈으로만 봐요. 그래도 사탕은 두 손으로 받아요.'],
    'star-parader': ['별 옷 펭귄', '별 끝 하나가 접혀서 자꾸 펴는 중이에요. 반짝이는 별은 원래 손이 많이 가요.'],
    'cloud-parader': ['구름 옷 당나귀', '솜구름 옷을 입었어요. 귀 사이 빗방울 장식이 흔들릴 때마다 비 오는 소리를 내요.'],
    'candy-parader': ['사탕 옷 햄스터', '사탕 옷을 입었는데 제 볼이 사탕보다 더 빵빵해요. 진짜 사탕이 볼 안에 있거든요.'],
    'cat-ear-parader': ['고양이 귀 강아지', '고양이 귀 머리띠를 했더니 귀가 네 개가 됐어요. 야옹… 아니, 멍!'],
    'witch-parader': ['마녀 모자 사슴', '마녀 모자를 썼는데 뿔 하나가 모자를 뚫고 나왔어요. 마법 지팡이가 두 개인 셈이에요.'],
    'cape-parader': ['망토 비버', '망토를 펄럭이며 걸으려는데 꼬리가 망토 끝을 밟아요. 그래서 한 걸음씩 천천히, 멋지게.'],
  },
  moreStories: [
    { zone: 'lantern-lane', image: 'candy-trade', x: 224, y: 184, size: 18, caption: '사탕 바꾸기 장터가 열렸어요. 한 친구가 반짝이는 돌멩이를 내밀며 "이건 아주 단단한 사탕이야" 하고 우겨요.' },
    { zone: 'costume-shop', image: 'costume-stuck', x: 73, y: 318, size: 26, caption: '호박 의상을 입은 둘이 동시에 문을 나서다 꼭 끼었어요. 서로 "먼저 가" 하는데 둘 다 못 움직여요.' },
    { zone: 'parade-square', image: 'ghost-parade', x: 528, y: 185, size: 18, caption: '유령 천을 쓴 아기 셋이 행진해요. 앞이 안 보여서 서로 콩콩 부딪히며 "우우, 미안!" 하고 사과해요.' },
    { zone: 'lantern-lane', image: 'lantern-carve', x: 358, y: 319, size: 20, caption: '호박에 얼굴을 새겼더니 새긴 친구랑 똑같이 생겼어요. 둘이 마주 보고 똑같이 웃는 중이에요.' },
    { zone: 'lantern-lane', image: 'bat-swing', x: 258, y: 256, size: 20, caption: '종이 박쥐 날개를 단 다람쥐가 날지 않고 그네를 타요. 날개가 바람을 받아 그네가 두 배로 높이 올라가요.' },
    { zone: 'lantern-lane', image: 'door-knock', x: 187, y: 177, size: 18, caption: '똑똑, 사탕 주세요! 문을 연 집주인도 가장을 하고 있어서 서로 깜짝 놀라 사탕을 바꿔 줬어요.' },
    { zone: 'costume-shop', image: 'candy-sleep', x: 158, y: 352, size: 20, caption: '사탕 바구니를 베개 삼아 아기가 쌔근쌔근. 꿈속에서도 사탕을 세는지 입이 오물오물해요.' },
    { zone: 'costume-shop', image: 'mask-eyes', x: 197, y: 276, size: 25.2, caption: '너구리가 가면에 눈구멍을 뚫어 기린 손님 얼굴에 대 봤더니, 구멍으로 콧구멍만 보여요. 가면을 조금 더 높이 달아야겠어요.' },
    { zone: 'costume-shop', image: 'tail-rack', x: 143, y: 334, size: 18, caption: '생쥐가 옷걸이에서 분장용 꼬리를 골라 당겼는데, 그건 오리의 진짜 꼬리 깃이었어요. 오리가 꽥 하고 펄쩍 뛰어요.' },
    { zone: 'costume-shop', image: 'button-spider', x: 275, y: 322, size: 20, caption: '양이 의상에 거미 단추를 달아 주는데, 진짜 작은 거미가 실타래를 먼저 건네려고 앞발을 내밀어요. 친절한 거미예요.' },
    { zone: 'costume-shop', image: 'ear-fitting', x: 143, y: 369, size: 19, caption: '거북이 종이 왕관에 귀 구멍을 내다가 귀가 넷인 토끼인 줄 알았어요. 뒤에 동생이 붙어 서 있었거든요.' },
    { zone: 'costume-shop', image: 'pumpkin-boots', x: 219, y: 230, size: 20, caption: '여우가 아기 오리에게 호박색 장화를 신겨 주는데, 아기 오리가 두 짝 대신 한 짝에 쏙 들어갔어요. 장화 하나가 남았어요.' },
    { zone: 'costume-shop', image: 'costume-hanger', x: 134, y: 289, size: 20, caption: '고양이가 옷걸이를 정리하는데 망토가 깜박 눈을 떴어요. 거꾸로 매달린 아기 박쥐가 하품하는 중이었어요.' },
    { zone: 'costume-shop', image: 'stripe-painter', x: 208, y: 321, size: 19, caption: '오소리가 꿀벌 옷에 줄무늬를 칠하는데, 줄무늬 다람쥐가 자기 등을 색 견본처럼 내밀어요. "이 간격이 제일 예뻐요."' },
    { zone: 'lantern-lane', image: 'knocker-ring', x: 286, y: 149, size: 22, caption: '생쥐가 문고리를 잡으려다 고리에 올라타 그네처럼 흔들려요. 주인 곰이 문틈으로 빼꼼 내다보며 웃어요.' },
    { zone: 'lantern-lane', image: 'sweet-chute', x: 332, y: 257, size: 20, caption: '너구리가 작은 문틈으로 사탕을 굴려 보내자, 달팽이가 자기 집 문을 열고 "여기도요!" 하고 기다려요.' },
    { zone: 'lantern-lane', image: 'shadow-antlers', x: 426, y: 181, size: 20, caption: '등불 앞에 선 토끼 머리에 커다란 뿔 그림자가 생겼어요. 무서울 뻔했는데, 뒤에서 사슴이 부스스 일어난 거였어요.' },
    { zone: 'lantern-lane', image: 'pumpkin-window', x: 323, y: 171, size: 18, caption: '개구리가 호박 등불 창으로 인사하자, 아기 거북이 호박 입 모양을 따라 입을 크게 벌려요. 등불 얼굴 둘이 나란히 웃어요.' },
    { zone: 'lantern-lane', image: 'treat-scoop', x: 404, y: 172, size: 18, caption: '양이 큰 국자로 사탕을 푸는데, 국자 안에 이미 사탕을 끌어안은 햄스터가 앉아 있어요. 사탕과 같이 퍼 올려졌어요.' },
    { zone: 'lantern-lane', image: 'doormat-paws', x: 366, y: 149, size: 17, caption: '오리와 고양이가 문 앞 발판에 발자국을 찍다가 발 모양 슬리퍼를 바꿔 신었어요. 발자국이 뒤죽박죽이 됐어요.' },
    { zone: 'lantern-lane', image: 'bat-mail', x: 347, y: 158, size: 17, caption: '비버가 종이 박쥐 초대장을 날려 보내자, 진짜 박쥐가 봉투 하나를 들고 따라가요. 배달을 도와주는 거래요.' },
    { zone: 'parade-square', image: 'rattle-peas', x: 465, y: 104, size: 17, caption: '행진 딸랑이에서 완두콩이 톡 튀어나오자, 앞의 병아리가 뒤로 돌아 부리로 척 받아요. 행진 중에도 간식은 챙겨요.' },
    { zone: 'parade-square', image: 'banner-wind', x: 566, y: 180, size: 18, caption: '행진 깃발이 돌돌 말려서 다람쥐 둘이 펴 보니, 가운데 앉아 있던 진짜 나비가 펄럭 날아가요. 깃발 그림이 날아간 줄 알았대요.' },
    { zone: 'parade-square', image: 'stilt-step', x: 530, y: 135, size: 26, caption: '키다리 분장을 한 토끼의 긴 옷자락을 들춰 보니, 햄스터 둘이 목말을 타고 손을 흔들어요. 키다리의 비밀이었어요.' },
    { zone: 'parade-square', image: 'paper-horn', x: 480, y: 160, size: 20, caption: '오리가 행진 나팔을 불자 끝에서 긴 종이 혀가 쭉 나왔어요. 놀란 오리 옆에서 개구리가 자기 혀가 더 길다며 내밀어요.' },
    { zone: 'parade-square', image: 'float-wheel', x: 572, y: 195, size: 20, caption: '축제 수레 바퀴가 빠졌어요. 거북이 등에 달린 동그란 사탕 장식을 굴려 와서 바퀴 대신 끼워 줘요.' },
    { zone: 'parade-square', image: 'confetti-pocket', x: 458, y: 206, size: 20, caption: '비버가 색종이를 뿌리다 주머니에서 단풍 한 잎을 꺼냈어요. 옆의 고슴도치가 단풍잎투성이 등을 보여 줘요. "여기 더 있어요."' },
  ],
  zones: [
    {
      id: 'costume-shop', name: '가장 의상 가게',
      objects: [
        { art: 'animals/costume-fox', x: 110, y: 300, size: 30 },
        { art: 'animals/ghost-sheet-rabbit', x: 165, y: 322, size: 32 },
        { art: 'animals/cape-backwards-mole', x: 220, y: 286, size: 31 },
        { art: 'props/mask-stand', x: 50, y: 300, size: 20 },
      ],
      events: [
        { image: 'costume-swap', layout: { x: 230, y: 362, size: 27 },
          caption: '둘이 의상을 바꿔 입었어요. 곰 의상은 생쥐에게 이불만 하고, 생쥐 의상은 곰 귀에만 걸렸어요. 둘 다 거울 앞에서 한참 웃어요.' },
      ],
    },
    {
      id: 'lantern-lane', name: '호박 등불 골목',
      objects: [
        { art: 'animals/candy-granny-sheep', x: 270, y: 172, size: 26.3 },
        { art: 'animals/pumpkin-mask-cub', x: 320, y: 232, size: 29 },
        { art: 'animals/bat-wing-squirrel', x: 420, y: 291, size: 25 },
        { art: 'props/candy-door', x: 414, y: 97, size: 20 },
      ],
      events: [
        { image: 'candy-count', layout: { x: 340, y: 186, size: 25 },
          caption: '사탕을 세다가 스르륵 잠든 아기. 친구들이 망토를 벗어 살포시 덮어 줬어요. 손에는 아직 사탕 하나를 꼭 쥐고 있어요.' },
      ],
    },
    {
      id: 'parade-square', name: '마을 광장 행진',
      objects: [
        { art: 'animals/drum-hamster', x: 470, y: 140, size: 25 },
        { art: 'animals/wizard-hat-hedgehog', x: 500, y: 136, size: 24 },
        { art: 'animals/lantern-pole-otter', x: 560, y: 150, size: 25 },
        { art: 'props/pumpkin-pile', x: 390, y: 180, size: 16 },
      ],
      events: [
        { image: 'parade-follow', layout: { x: 520, y: 202, size: 24 },
          caption: '둥둥 북소리를 따라 행진하는 줄. 맨 끝에 진짜 호박 하나가 데굴데굴 따라와요. 아무도 눈치 못 챘고 호박은 아주 신났어요.' },
      ],
    },
  ],
  hides: [
    [120, 315], [255, 290], [280, 340], [307, 288], [200, 370], [160, 340], [240, 175],
    [310, 160], [350, 150], [212, 197], [450, 115], [553, 160], [575, 100], [480, 180], [585, 157],
    [440, 200], [430, 315], [500, 340], [391, 370], [542, 177], [391, 333], [270, 240], [324, 245],
    [380, 200], [455, 140], 
  ],
  mySpot: {
    blanket: { art: 'props/picnic-blanket', x: 480, y: 362, size: 26 },
    propSlots: [[450, 350], [512, 350], [457, 378], [505, 378]],
    guestSlots: [[465, 345], [487, 347], [515, 372]],
    guestScale: .8, hides: [[481, 368]],
    propSize: { 'costume-rack': 18, 'candy-jar': 12, 'pumpkin-string': 18 },
  },
  labels: {
    'props/potion-shelf': '물약 병 선반',
    'props/cauldron': '작은 솥', 'props/candle-crate': '초 상자', 'props/cobweb-chair': '거미줄 의자', 'props/owl-perch': '부엉이 횃대',
    'props/pumpkin-barrow': '호박 실은 외바퀴 수레', 'props/hay-ghost': '이불 쓴 건초 인형', 'props/lantern-fence': '등불 울타리',
    'animals/costume-fox': '의상 가게 여우', 'animals/ghost-sheet-rabbit': '유령 천 토끼', 'animals/cape-backwards-mole': '망토 거꾸로 두더지',
    'animals/candy-granny-sheep': '사탕 할머니 양', 'animals/pumpkin-mask-cub': '호박 가면 아기 곰', 'animals/bat-wing-squirrel': '박쥐 날개 다람쥐',
    'animals/drum-hamster': '행진 북 햄스터', 'animals/wizard-hat-hedgehog': '마법사 모자 고슴도치', 'animals/lantern-pole-otter': '등불 장대 수달',
    'props/mask-stand': '가면 진열대', 'props/candy-door': '사탕 바구니 대문', 'props/pumpkin-pile': '호박 무더기',
    'props/costume-rack': '가장 의상 걸이', 'props/candy-jar': '사탕 단지', 'props/pumpkin-string': '호박 등불 줄',
    'props/picnic-blanket': '내 호박 밭 돗자리',
  },
  requests: [
    {
      id: 'who-is-who', title: '누가 누군지 맞혀 봐', from: '의상 가게 여우',
      text: '다들 가장을 너무 잘해서 누가 누군지 모르겠어요! 가게의 우리 셋과 가장한 손님 셋을 맞혀 주세요.',
      fixed: ['costume-fox', 'ghost-sheet-rabbit', 'cape-backwards-mole'], guests: 3, gift: 'props/costume-rack',
      thanks: '다 맞혔다! 그런데 거울 속 유령은… 아, 저였네요. 천을 안 벗었어요.',
    },
    {
      id: 'candy-baskets', title: '사탕 바구니를 든 친구들', from: '사탕 할머니 양',
      text: '사탕을 나눠 주려는데 바구니를 든 아기들이 안 보여요. 골목의 우리 셋과 사탕 받으러 온 손님 셋을 찾아 주세요.',
      fixed: ['candy-granny-sheep', 'pumpkin-mask-cub', 'bat-wing-squirrel'], guests: 3, gift: 'props/candy-jar',
      thanks: '다 왔구나! 사탕은 하나씩… 호박 가면 아가는 입 구멍이 작아서 반으로 쪼개 줄게.',
    },
    {
      id: 'lost-paraders', title: '행진에서 빠진 친구들', from: '행진 북 햄스터',
      text: '둥둥! 행진하는데 뒤를 보니 아무도 없어요. 광장의 우리 셋과 행진에 낄 손님 셋을 찾아 주실래요?',
      fixed: ['drum-hamster', 'wizard-hat-hedgehog', 'lantern-pole-otter'], guests: 3, gift: 'props/pumpkin-string',
      thanks: '다시 행진! 맨 뒤에서 걸어오는 호박은… 아까 그 아기 맞죠?',
    },
  ],
  clues: {
    'costume-fox': '줄자를 목에 건 여우예요. 마네킹을 보며 열심히 설명하고 있어요.',
    'ghost-sheet-rabbit': '하얀 유령 천을 쓴 토끼예요. 천의 구멍으로 귀 두 개만 쫑긋 나왔어요.',
    'cape-backwards-mole': '망토를 거꾸로 둘러 앞치마처럼 된 두더지예요. 아주 뿌듯한 얼굴이에요.',
    'candy-granny-sheep': '숄을 두른 할머니 양이에요. 사탕 바구니를 들었고 털 속에도 사탕이 박혔어요.',
    'pumpkin-mask-cub': '몸보다 큰 호박 가면을 쓴 아기 곰이에요. 가면 아래로 발만 보여요.',
    'bat-wing-squirrel': '종이 박쥐 날개를 단 다람쥐예요. 울타리에 거꾸로 매달렸어요.',
    'drum-hamster': '큰 행진 북을 치는 햄스터예요. 북 뒤로 귀만 보여요.',
    'wizard-hat-hedgehog': '마법사 모자를 쓴 고슴도치예요. 모자가 가시에 걸려 비스듬히 섰어요.',
    'lantern-pole-otter': '호박 등불 장대를 든 수달이에요. 등불 뒤로 나방이 줄지어 따라와요.',
  },
  voices: {
    'costume-fox': '이 망토는 손님께 딱이에요! …손님이 대답이 없으시네. 아, 마네킹이었구나.',
    'ghost-sheet-rabbit': '우우— 무섭죠? 귀가 나와서 다 알아본다고요? 귀는 유령도 있는 거예요.',
    'cape-backwards-mole': '이게 요즘 유행하는 앞 망토예요. 바람이 불면 앞이 하나도 안 보이는 게 특징이에요.',
    'candy-granny-sheep': '사탕 줄게, 이리 오렴. 바구니 말고 털에서도 나온단다. 어제 것도 있을 거야.',
    'pumpkin-mask-cub': '저는 호박이에요. 걸어 다니는 호박이요. 넘어지면 굴러다니는 호박이 돼요.',
    'bat-wing-squirrel': '날았어요! 아래로요. 그리고 울타리가 잡아 줬어요. 거꾸로 보니 골목이 하늘 같아요.',
    'drum-hamster': '둥! 둥! 앞이 안 보여서 북소리로 길을 찾아요. 벽에서 둥 소리가 다르면 돌아가요.',
    'wizard-hat-hedgehog': '마법 주문을 외우면 모자가 똑바로 설 거예요. 수리수리… 가시가 먼저 섰어요.',
    'lantern-pole-otter': '행진 맨 앞은 제 등불이에요. 나방 손님들이 저보다 행진을 더 열심히 해요.',
  },
  propLines: {
    'potion-shelf': '병 하나에서 하트 거품이 퐁퐁 올라와요. 뚜껑을 닫아도 새어 나오는 걸 보니 꽤 진한가 봐요.',
    'cauldron': '솥 김이 유령 모양으로 피어올라 방긋 웃어요. 무서운 척은 영 못 해요.',
    'candle-crate': '초 하나에 촛농이 흘러 콧수염이 생겼어요. 제법 멋진 신사 초예요.',
    'cobweb-chair': '거미줄 한가운데 작은 리본이 매여 있어요. 거미가 꾸미기를 좋아하나 봐요.',
    'owl-perch': '부엉이는 마실 가고 깃털 모자만 남았어요. 자리 맡아 둔 거래요.',
    'pumpkin-barrow': '호박 하나가 손잡이 쪽에 앉아 운전하는 척해요. 바퀴는 꿈쩍도 안 해요.',
    'hay-ghost': '이불 아래로 건초 발이 삐죽 나왔어요. 유령 분장이 발까지는 못 가렸어요.',
    'lantern-fence': '등불 하나가 거꾸로 매달려서도 웃어요. 세상이 거꾸로 보여서 재밌대요.',
    'mask-stand': '귀여운 종이 가면이 나란히. 그중 하나가 윙크를 해요. 가면 뒤에 누가 숨었나 봐요.',
    'candy-door': '대문에 사탕 바구니가 걸려 있어요. 문을 두드리면 바구니가 먼저 대답하듯 달그락거려요.',
    'pumpkin-pile': '호박 무더기 중 하나에 귀가 두 개. 이 호박은 사탕을 받으면 고맙다고 해요.',
    'costume-rack': '작은 의상들이 걸린 걸이예요. 망토 하나는 거꾸로 걸려 있어요. 두더지가 다녀갔나 봐요.',
    'candy-jar': '알록달록 사탕 단지예요. 뚜껑을 열 때마다 하나씩 줄어드는 것 같은 건 기분 탓이래요.',
    'pumpkin-string': '작은 호박 등불을 줄줄이 엮었어요. 불을 켜면 줄 끝까지 웃음이 이어져요.',
    'picnic-blanket': '호박 밭 울타리 옆 돗자리예요. 가장 놀이에서 만난 친구와 선물을 여기로 초대할 수 있어요.',
  },
  guestLines: {
    rabbit: '당근 망토를 입었는데 초록 조끼는 못 벗겠더라고요. 그래서 꼭지까지 있는 당근이 됐어요.',
    fox: '빨간 목도리를 두른 호박 요정이에요. 목도리 덕분에 다들 단번에 알아봤어요.',
    hedgehog: '밤송이 옷을 입었더니 진짜 가시랑 구분이 안 돼요. 가장이 너무 잘 어울리는 것도 고민이에요.',
    otter: '해적 선장 옷이에요. 잡은 물고기를 앵무새 대신 어깨에 올렸어요.',
    badger: '사진사 유령이에요. 카메라는 진짜라서 다들 유령 사진을 찍어 달래요.',
    squirrel: '화가 마녀예요. 빗자루 대신 붓을 타고 다니는데 아직 날지는 못해요.',
    frog: '호박 옷을 입은 왕자님이에요. 왕관을 호박 꼭지에 씌웠더니 호박 왕이 됐어요.',
    owl: '마법사 모자를 쓴 사서예요. 주문서 대신 반납 안 된 책 목록을 들고 다녀요.',
    mouse: '거미 의상을 직접 꿰맸어요. 다리 여덟 개 중 두 개는 실이 모자라서 리본이에요.',
    lanterncat: '드디어 제 등불이 의상의 일부가 되는 날이에요. 호박 등불 고양이, 아주 잘 어울리죠?',
  },
});

addLocalScenes(stagePacks['pumpkin-night'].zones, stagePacks['pumpkin-night'].voices, stagePacks['pumpkin-night'].labels, {
  "costume-shop": [
    ["animals/thimble-knight", 114, 318, 28, "골무 기사 투구 생쥐", "골무 투구가 자꾸 기울어서 한쪽 귀로 받쳐요. 기사는 원래 귀가 튼튼해요."],
    ["animals/turnip-queen", 87, 330, 28.3, "순무 왕관 오리", "순무 왕관을 썼어요. 잎사귀 앞머리를 뒤로 넘기면 여왕님 완성이에요."],
    ["animals/owl-cape", 226, 256, 25.9, "부엉이 망토 날개 여우", "부엉이 망토를 펼쳤는데 제 귀가 위로 삐죽 나왔어요. 부엉이도 귀깃이 있으니까요."],
    ["animals/pear-suit", 102, 351, 29, "배 의상 속 햄스터", "배 의상의 배꼽 자리를 눌렀더니 옆으로 기울어요. 다시 세워 주실래요?"],
    ["animals/brush-tail", 226, 322, 27.9, "다람쥐 분장 꼬리 사슴", "다람쥐 꼬리를 엉덩이 대신 뿔에 걸었나 봐요. 고개를 흔들면 꼬리가 흔들려요."],
    ["animals/moon-mask", 114, 282, 27.6, "초승달 가면 토끼", "초승달 가면을 돌리면 반은 웃는 얼굴, 반은 제 얼굴이에요. 오늘의 비밀 표정이에요."],
    ["animals/ladle-helmet", 134, 353, 28.3, "국자 투구 개구리", "국자 투구가 멋있긴 한데 손잡이가 길어서 고개가 자꾸 그쪽으로 가요."],
    ["animals/patchwork-pup", 159, 303, 27.4, "강아지 옷 고양이", "강아지 옷을 입었어요. 늘어진 귀랑 제 뾰족 귀 중에 어느 게 더 귀여워요?"],
    ["animals/caterpillar-coat", 199, 309, 27.5, "애벌레 옷 비버", "애벌레 옷 소매가 여섯 개예요. 제 손은 여기, 이 소매에 있어요!"],
    ["animals/radish-tunic", 135, 315, 27.6, "무 분장 두더지", "무 분장 뿌리가 길어서 밟지 않으려고 발레처럼 서 있어요."]
  ],
  "lantern-lane": [
    ["animals/sugar-lantern", 422, 141, 21.8, "사탕 요정 모자 양", "사탕 요정이에요. 막대사탕을 높이 들면 등불 대신 길을 밝혀 줘요."],
    ["animals/moth-hood", 226, 175, 19, "나방 후드 더듬이 당나귀", "나방 더듬이를 세우려고 했는데 제 귀만 쫑긋 섰어요. 더듬이보다 길죠?"],
    ["animals/leaf-specter", 288, 195, 18.2, "단풍 요정 옷 수달", "단풍 요정이라 마른 잎처럼 납작하게 서 있어요. 바람 불면 날아갈지도 몰라요."],
    ["animals/button-pirate", 302, 176, 18, "해적 안대로 한 눈 오소리", "해적 안대를 했더니 사탕 주머니가 안 보여요. 반대쪽 손으로 더듬는 중이에요."],
    ["animals/cornet-mage", 369, 219, 21, "고깔 요술사 모자 족제비", "요술사 모자를 벗으면 사탕 그릇이 돼요. 여기 하나 넣어 주세요!"],
    ["animals/bean-dragon", 343, 241, 22, "완두콩 용 의상 아기 돼지", "완두콩 용이에요. 콧바람을 불면 종이 불꽃이 펄럭! 무섭죠?"],
    ["animals/star-shoe", 249, 184, 19, "별 요정 옷 강아지", "신발 끝 방울이 자꾸 따라와서 쫓고 있어요. 근데 잡히질 않아요."],
    ["animals/mini-postman", 241, 210, 24.1, "우편배달부 분장 가방 라쿤", "우편배달부 가방엔 편지가 없어요. 대신 사탕이 가득 들었어요."],
    ["animals/bread-knight", 218, 206, 24.0, "바게트 기사 옷 기니피그", "바게트 기사예요. 방패를 한입 먹었지만 아직 잘 막을 수 있어요."],
    ["animals/jellyfish-veil", 410, 163, 22.5, "해파리 의상 거북", "해파리 촉수 사이로 고개를 내밀었어요. 바다에서 막 올라온 것 같죠?"]
  ],
  "parade-square": [
    ["animals/marching-teapot", 503, 83, 19.8, "찻주전자 분장 곰", "찻주전자로 분장했어요. 한 팔이 주둥이라 행진하며 차 따르는 시늉도 해요."],
    ["animals/ribbon-lion", 460, 90, 16, "리본 사자 갈기 생쥐", "리본 갈기를 흔들었더니 동그란 귀가 드러났어요. 어흥은 작게 할게요."],
    ["animals/shell-dancer", 431, 124, 17, "조개 공주 의상 다람쥐", "조개 공주 옷을 펼쳤더니 제 꼬리가 진주 자리에 놓였어요. 딱이죠?"],
    ["animals/lantern-drummer", 489, 120, 17, "등불 북 의상 양", "등불 북을 두드렸는데 제 배가 둥 울렸어요. 웃음이 멈추질 않아요."],
    ["animals/pancake-stack", 441, 156, 22.3, "팬케이크 탑 모자 오리", "팬케이크 모자가 높아서 고개를 꼿꼿이 들고 걸어요. 한 장도 떨어뜨리면 안 돼요."],
    ["animals/kite-costume", 456, 162, 22.8, "연 분장 꼬리 장식 토끼", "연 꼬리 장식을 제 진짜 꼬리 옆에 나란히 붙였어요. 꼬리가 두 개예요."],
    ["animals/paintbrush-parade", 562, 124, 20.8, "붓 의상 고슴도치", "붓 의상이라 가시를 한쪽으로 모아 세웠어요. 이대로 그림도 그릴 수 있어요."],
    ["animals/bell-cape", 478, 89, 20.0, "종 모양 망토 사슴", "종 망토를 흔들면 제 발이 종추처럼 달랑거려요. 소리는 제가 입으로 낼게요."],
    ["animals/paper-sun", 432, 102, 20.6, "종이 해님 분장 비버", "종이 햇살 하나가 눈을 가려서 후 불어 올리는 중이에요. 해님도 앞은 봐야죠."],
    ["animals/pillow-cloud", 508, 160, 19, "베개 구름 분장 족제비", "구름 베개를 안고 걸었더니 너무 폭신해서 하품이 나와요. 행진 중인데..."]
  ]
});

replaceStageVisitors(stagePacks['pumpkin-night'], {
  'costume-shop': [
    ["costume-shop", "florist-otter", 180, 355, "tail-hatch", 54, 376, 28, "꼬리 문 로봇 라쿤", "삐빅, 저는 상자 로봇이에요. 뒤로 나온 줄무늬 꼬리는… 부품이에요."],
    ["costume-shop", "kneeling-server", 178, 369, "crown-slip", 101, 325, 28, "왕관을 받치는 개구리", "오늘 저는 왕자님이에요. 왕관이 자꾸 눈을 가려서 한 손으로 들고 다녀요."],
    ["costume-shop", "ribbon-tug", 193, 385, "snail-backpack", 122, 338, 29, "달팽이 집을 들여다보는 강아지", "달팽이 배낭 뒤로 사탕이 굴러갔어요. 이 구멍 안에 있을까요?"],
    ["costume-shop", "painter-watch", 207, 355, "paper-beak", 145, 314, 28, "부리가 꼬인 종이새 고슴도치", "종이새로 변신했어요. 부리 끝이 휘어서 자꾸 제 코를 콕콕 찔러요."],
    ["costume-shop", "orange-peel", 250, 336, "stocking-antler", 184, 345, 29, "양말 장갑 순록", "양말 장갑 한 짝을 찾고 있어요. …뿔에 걸려 있다고요? 어쩐지 머리가 따뜻하더라고요."],
    ["lantern-lane", "wool-winder", 264, 299, "spool-stilts", 187, 316, 28, "실패 신발을 신은 햄스터", "실패 신발을 신으니 키가 컸지요? 한쪽만 커서 자꾸 기울어요."],
    ["costume-shop", "ear-cup", 270, 348, "heart-patch", 87, 375, 30, "하트 볼을 붙인 흰담비", "허수아비 옷에 붙일 하트였는데 제 볼에 붙여 버렸어요. 잘 어울려요?"],
    ["lantern-lane", "strap-knot", 290, 355, "bell-whiskers", 165, 380, 31, "방울 콧수염 아기 염소", "고개만 들면 수염 방울이 찰랑찰랑해요. 몰래 다가가기는 틀렸어요."]
  ],
  'lantern-lane': [
    ["lantern-lane", "tablecloth-ghost", 227, 195, "basket-cuff", 205, 202, 23, "사탕 바구니 팔찌 오리", "사탕 바구니가 날개에 끼었어요. 그래도 사탕은 받을 수 있어요. 여기요, 여기!"],
    ["lantern-lane", "wool-loop", 246, 165, "candy-telescope", 247, 168, 22, "사탕 망원경 수달", "사탕 망원경으로 보는데 아무것도 안 보여요. 저쪽 구멍에 사탕이 꽉 끼었네요."],
    ["lantern-lane", "back-stretch", 292, 240, "bat-umbrella", 284, 185, 23, "우산 날개 펭귄", "박쥐 날개 우산이 바람에 뒤집혔어요. 덕분에 사탕 그릇이 됐어요."],
    ["lantern-lane", "route-pointer", 330, 155, "striped-sweet", 314, 202, 22, "줄무늬 꼬리 족제비", "줄무늬 사탕인 줄 알고 리본을 묶었는데… 제 꼬리였어요."],
    ["lantern-lane", "shy-napkin", 382, 165, "lantern-shadow", 365, 177, 23, "손가락 그림자 너구리", "등불 앞에서 토끼 그림자를 만들었어요. 제 귀도 따라서 쫑긋해요."],
    ["lantern-lane", "encore-bouquet", 410, 200, "pocket-overflow", 377, 161, 21, "사탕 주머니 도롱뇽", "주머니에 사탕이 꽉 찼어요. 단추 하나가 버티는 중이니 건드리지 마세요."],
    ["lantern-lane", "kite-tangle", 298, 252, "owl-peek", 297, 212, 24, "구멍을 엿보는 부엉이", "여우 가면을 반만 썼어요. 가면 눈이랑 제 눈이 서로 쳐다보고 있어요."],
    ["lantern-lane", "crate-pusher", 276, 250, "wrapper-bonnet", 283, 259, 25, "사탕 모자를 쓴 생쥐", "사탕 포장지로 모자를 만들었는데 너무 커서 귀로 받치고 있어요."],
    ["costume-shop", "tea-fox", 219, 213, "pumpkin-spout", 259, 216, 24, "호박 주전자 코끼리", "호박 주전자로 변장했어요. 주둥이를 달았더니 코가 두 개가 됐어요."]
  ],
  'parade-square': [
    ["parade-square", "fiddler", 443, 100, "leaf-train", 422, 113, 20, "낙엽 망토 호저", "망토 뒤에 낙엽이 줄줄이 따라와요. 보려고 돌면 같이 돌아요."],
    ["parade-square", "needle-thread", 464, 119, "windup-waddle", 448, 137, 21, "태엽을 감는 오리너구리", "등에 태엽을 감으면 움직여요. 그런데 손에 잡히는 건 제 꼬리뿐이에요."],
    ["parade-square", "butterfly-paw", 486, 76, "licorice-baton", 444, 167, 20, "막대사탕 지휘자 친칠라", "지휘봉을 딱 한 입 먹었어요. 그래서 음악도 반달만큼만 나와요."],
    ["parade-square", "bow-robin", 522, 156, "accordion-sleeve", 511, 143, 21, "주름 소매 사슴", "아코디언을 펼쳤더니 제 소매도 같이 늘어났어요. 연주는 소매로 할게요."],
    ["parade-square", "page-turn", 520, 171, "pretzel-horns", 525, 163, 22, "꼬인 뿔 송아지", "프레첼 뿔을 한 입 먹었더니 짝짝이가 됐어요. 반대쪽도 먹으면 맞을까요?"],
    ["parade-square", "sideways-book", 578, 136, "paper-fanfare", 520, 123, 21, "종이 나팔 기니피그", "빠라밤! 종이 나팔을 불었더니 끝이 꽃처럼 활짝 피었어요."],
    ["parade-square", "napkin-rabbit", 579, 85, "spider-mittens", 580, 117, 20, "거미 장갑 아기 곰", "거미 다리마다 장갑을 끼워 주고 있어요. 다리가 여덟 개라 바빠요."],
    ["parade-square", "fork-juggle", 537, 168, "ribbon-comet", 556, 169, 22, "꼬마 혜성 날다람쥐", "꼬마 혜성이에요! 혜성 꼬리 리본이 제 꼬리에 감겨서 빙글 돌고 있어요."]
  ]
});

// 무리 교체와 이야기 자리 확보가 끝난 뒤 최종 발 위치를 맞춘다.
refineStageSpots(stagePacks['pumpkin-night'], [
  ['animals/cat-ear-parader', 426, 189, 426, 195],
  ['animals/clap-squirrels', 492, 193, 483, 187],
  ['animals/tart-mouse', 325, 273, 328, 276],
  ['animals/tea-fan', 368, 339, 377, 342],
]);
