'use strict';

/* 여섯 번째 스테이지 · 장미 정원의 작은 결혼식. 기획: docs/stages/garden-wedding/README.md
   좌표는 600×400 도면 기준 임시값이다. 배경(R21)이 들어오면 천막·꽃 아치·케이크 테이블에 맞춰 다시 잡는다.
   가운데 꽃길(x295~325)에는 아무도 세우지 않는다. */
registerStage({
  id: 'garden-wedding', order: 6, ready: true,
  name: '장미 정원의 작은 결혼식', sub: '금빛 오후, 장미 아치 아래에서 여는 동물 마을 잔치',
  swatch: '#e9c2c4', surround: '#4b5248', look: { animalShadow: 72, propShadow: 58 },
  ambient: ['petal-fall-a', 'petal-fall-b', 'veil-a', 'veil-b'],
  /* 배경 효과: 하늘에서 내리는 꽃가루, 천막 입구에서 살랑이는 베일 */
  effects: [
    { type: 'fall', frames: ['petal-fall-a', 'petal-fall-b'], size: 10, count: 16, speed: .035, sway: 16, region: [0, -10, 600, 410] },
    { type: 'spot', frames: ['veil-a', 'veil-b'], size: 16, period: .9, spots: [[30, 205]] },
  ],
  celebrate: ['petal-fall-a', 'petal-fall-b'],
  foreground: [[[0, 230], [70, 280], [200, 350], [230, 400], [0, 400]], [[470, 215], [600, 200], [600, 400], [355, 400], [360, 350], [480, 330]]],
  /* 피크닉에서 놀러 온 구경꾼(그림은 피크닉 것을 같이 쓴다). 숨는 자리 사이 빈 땅에 둔다. */
  visitors: [
    ['milk-pour', 30, 204], ['wool-loop', 400, 312], ['wool-winder', 140, 317], ['sugar-swim', 382, 284], ['strap-knot', 473, 240], ['tablecloth-ghost', 445, 180],
    ['butterfly-kitten', 545, 183], ['jam-salute', 503, 212], ['hamper-cat', 180, 317], ['fiddler', 367, 318], ['lemon-squeeze', 338, 316], ['dough-knead', 473, 204],
    ['crate-pusher', 101, 244], ['bow-robin', 65, 312], ['apple-dance', 410, 327], ['sideways-book', 420, 342], ['pear-wobble', 575, 175],
  ],
  /* 밀집도 보강: 피크닉 수준(동물 약 100명)으로 채운 무리. 이 스테이지 고유 구경꾼(R38·R39)이 오면 차례로 바꾼다. */
  /* 배경 소품 채우기(2026-12-03, 빌려 온 소품은 R52 고유 소품으로 바꿈): [그림, x, y, 높이, 뒤집기, 원래 스테이지]. 빈 땅·구경꾼 옆에 고르게 둔다 */
  props: [
    ['petal-basket', 132, 314, 14.5, 1], ['veil-stand', 315, 148, 15.7], ['photo-frame', 21, 119, 14], ['wedding-cake', 222, 390, 20.7],
    ['gift-table', 588, 155, 15.9, 1], ['flower-arch', 410, 155, 27], ['petal-basket', 109, 126, 10.5], ['flower-arch', 95, 168, 27.7],
    ['gift-table', 187, 319, 21.2, 1], ['punch-table', 470, 176, 14], ['hay-bale-seat', 250, 390, 20], ['string-light-post', 540, 144, 22],
    ['guest-chair', 518, 180, 15, 1], ['confetti-hamper', 29, 252, 12.2, 1], ['miniature-cake-plinth', 354, 394, 13.9], ['guest-chair-pair', 464, 301, 18.3],
    ['wishes-box', 234, 172, 10.7], ['streamer-post', 248, 342, 25.9], ['cello-case', 583, 205, 8], ['present-tower', 14, 201, 13.8],
    ['rose-parasol', 354, 300, 20.3, 1], ['streamer-post', 352, 179, 20], ['guest-chair-pair', 66, 120, 13.3], ['lemonade-service', 401, 342, 10.8, 1],
    ['rose-parasol', 72, 274, 19.5], ['guestbook-stand', 264, 138, 13], ['petal-urn', 355, 363, 16, 1], ['confetti-hamper', 184, 150, 10.2],
    ['present-tower', 240, 314, 16.6], ['wishes-box', 63, 192, 11.1], ['macaron-tower', 67, 232, 14, 1],
  ],
  crowd: [
    /* 밀집도 보강(2026-12-03 품질 점검): 숨는 자리 중 다른 그림과 떨어진 빈 땅에 구경꾼을 더 세운다 */
    ['icing-taste', 285, 223], ['flower-nap', 560, 160], ['hammock-stand-nap', 552, 310], ['cup-catch', 150, 202],
    ['audience-granny', 495, 225], ['tea-sniffer', 231, 263], ['horn-turtle', 79, 316], ['clap-squirrels', 483, 318], ['balloon-hedgehog', 22, 217], ['tea-fan', 46, 161],
    ['pancake-chick', 207, 317], ['spoon-cheer', 172, 205], ['book-peek', 72, 303], ['twig-conductor', 153, 323], ['kerchief-giggle', 387, 307], ['apple-bonk', 518, 300],
    ['route-pointer', 101, 191], ['carrot-magician', 380, 346], ['napkin-rabbit', 477, 253], ['berry-spines', 393, 144], ['kite-tangle', 87, 243], ['butterfly-paw', 386, 237],
    ['pear-polish', 487, 244], ['cherry-scooter', 542, 287], ['orange-peel', 193, 233], ['needle-thread', 515, 340], ['shoulder-ride', 120, 220], ['triangle-player', 541, 119],
    ['tea-fox', 552, 208], ['map-reader', 523, 215], ['flag-wave', 458, 196], ['cream-whisk', 93, 324], ['knitting-mouse', 117, 317], ['kneeling-server', 80, 286],
    ['florist-otter', 461, 170], ['fork-juggle', 26, 173], ['reading-badger', 434, 166], ['cup-catch', 130, 292], ['apron-yawn', 399, 175], ['juice-giggle', 533, 170],
    ['encore-bouquet', 205, 292], ['page-turn', 244, 186], ['fruit-tally', 411, 288], ['cherry-earrings', 351, 206], ['painter-watch', 51, 189], ['tart-mouse', 24, 186],
    ['accordion-frog', 483, 292], ['shy-napkin', 546, 196], ['scarecrow-pretend', 577, 196], ['barrow-nap', 139, 294], ['ear-cup', 61, 172], ['mushroom-reader', 175, 343],
    ['applauding-beaver', 194, 162], ['bubble-blower', 132, 331], ['cupcake-mole', 576, 149], ['rose-postmouse', 449, 340], ['back-stretch', 389, 359], ['daisy-sniff', 454, 328],
    ['cake-face', 194, 313], ['melon-measure', 302, 328], ['sketching-owl', 486, 309], ['tart-pride', 168, 324], ['scarf-dream', 413, 131], ['stage-bow', 306, 236],
  ],
  locals: {
    'hat-salute': ['모자 인사 당나귀', '축하드려요! 모자를 벗었더니 눌려 있던 귀가 퐁 튀어나왔어요. 귀도 같이 인사하는 거예요.'],
    'teary-hankie': ['손수건 햄스터', '너무 감동이라 손수건을 꺼냈는데 이불만 해요. 눈물 닦다가 잠들 뻔했어요.'],
    'petal-napper': ['꽃가루 바구니 양', '꽃가루를 뿌리다가 잠깐 졸았어요. 일어나 보니 꽃가루가 다 제 머리 위에 있어요.'],
    'invite-inspector': ['초대장 확인 두더지', '초대장을 꼼꼼히 확인하는 중이에요. 거꾸로 봐도 신랑 신부 이름은 예쁘네요.'],
    'bowtie-twist': ['나비넥타이 사슴', '리본 넥타이를 고쳐 매다가 귀까지 같이 묶었어요. 이것도 나름 멋지지 않나요?'],
    'cake-spectator': ['케이크 구경 고슴도치', '케이크를 구경만 하려고 했는데 코에 크림이 묻었어요. 정말 구경만 했어요. 정말이에요.'],
    'violin-bow': ['바이올린 비버', '축하곡은 눈을 감고 켜야 제맛이에요. 신나는 대목에서는 발도 같이 올라가요.'],
    'arch-portrait': ['기념사진 알파카', '꽃 아치 아래서 활짝 웃었어요. 이 사이에 꽃잎이 낀 건 사진이 나온 뒤에 알았어요.'],
  },
  moreStories: [
    { zone: 'party', image: 'bouquet-toss', x: 420, y: 232, size: 22, caption: '부케가 높이 날아 모두 손을 뻗었는데, 꽃다발은 졸고 있던 부엉이 모자 위에 살포시. 부엉이는 아직도 모르고 자요.' },
    { zone: 'party', image: 'cake-sneak', x: 477, y: 148, size: 20, caption: '케이크 테이블보 아래에서 작은 손 셋이 크림을 콕콕. 위에서 보면 케이크가 조금씩 작아지는 미스터리예요.' },
    { zone: 'party', image: 'band-mixup', x: 530, y: 173, size: 22, caption: '악보가 바뀌어 왈츠 대신 행진곡이 울렸어요. 춤추던 친구들이 어느새 발을 맞춰 행진하고 있어요.' },
    { zone: 'tent', image: 'veil-kite', x: 150, y: 226, size: 22, caption: '바람에 날아간 베일을 아기들이 붙잡고 뛰어요. 베일이 연처럼 펄럭여서 아무도 놓고 싶어 하지 않아요.' },
    { zone: 'aisle', image: 'guest-photo', x: 380, y: 332, size: 22, caption: '하객 단체 사진, 하나 둘 셋! 맨 앞 아기 오리만 반대로 서서 사진사를 등지고 활짝 웃었어요.' },
    { zone: 'tent', image: 'ring-dig', x: 150, y: 352, size: 22, caption: '반지를 잔디에 떨어뜨렸대요. 두더지가 열심히 파 보니 나오는 건 도토리, 도토리, 또 도토리예요.' },
    { zone: 'aisle', image: 'petal-rain', x: 317, y: 188, size: 20, caption: '꽃가루 바구니를 머리에 뒤집어쓴 친구가 꽃 무더기처럼 걸어 다녀요. 지나간 자리마다 꽃길이 생겨요.' },
    { zone: 'tent', image: 'cufflink-pea', x: 93, y: 323, size: 20, caption: '두더지가 신랑 예복에 완두콩을 단추처럼 대 보는데, 오리 신랑이 슬쩍 입을 벌려요. 단추가 하나 사라질 위기예요.' },
    { zone: 'tent', image: 'shoe-polish', x: 88, y: 240, size: 20, caption: '비버가 구두를 반짝반짝 닦자, 병아리가 구두에 비친 자기에게 꾸벅 인사해요. 구두 속 병아리도 꾸벅 답해요.' },
    { zone: 'tent', image: 'mirror-pose', x: 90, y: 260, size: 26.3, caption: '사슴 신부가 손거울을 보는데, 거울 뒤의 생쥐가 똑같은 표정을 따라 해요. 신부는 거울이 고장 난 줄 알아요.' },
    { zone: 'tent', image: 'hatpin-perch', x: 57, y: 227, size: 20, caption: '양이 모자에 꽃핀을 꽂자, 벌새가 진짜 꽃인 줄 알고 조심조심 부리를 대요. 꿀은 없지만 벌새는 예의 바르게 고맙다고 해요.' },
    { zone: 'tent', image: 'collar-fluff', x: 20, y: 240, size: 20, caption: '예복 깃을 세우던 고양이가 알파카에게 비결을 배워요. 알파카는 깃 대신 목털을 부풀리면 된다고 해요.' },
    { zone: 'tent', image: 'glove-pair', x: 135, y: 337, size: 20, caption: '재봉 토끼가 긴 장갑을 펼치자, 아기 햄스터 둘이 손가락 칸에 하나씩 들어가 얼굴을 내밀어요. 살아 있는 장갑이 됐어요.' },
    { zone: 'tent', image: 'corsage-carrot', x: 84, y: 227, size: 20, caption: '토끼가 가슴에 당근 코르사주를 달았어요. 내려다보니 아기 당나귀가 꽃다발 대신 그 당근에 코를 대고 있어요.' },
    { zone: 'aisle', image: 'aisle-snails', x: 223, y: 298, size: 20, caption: '하객 비버가 길을 비켜 주자, 달팽이 둘이 작은 흰 꽃을 끌며 신랑 신부처럼 지나가요. 입장에 반나절이 걸릴 것 같아요.' },
    { zone: 'aisle', image: 'seat-reserve', x: 333, y: 286, size: 20, caption: '사슴이 의자에 모자를 올려 자리를 맡았는데, 다람쥐가 그 모자 안에 앉아 손을 흔들어요. 자리 주인이 둘이 됐어요.' },
    { zone: 'aisle', image: 'fan-peacock', x: 263, y: 206, size: 20, caption: '토끼가 접이 부채를 활짝 펴자, 옆의 아기 공작이 질세라 작은 꼬리를 펼쳐요. 하객석이 부채 대회장이 됐어요.' },
    { zone: 'aisle', image: 'bell-pillow', x: 317, y: 348, size: 20, caption: '너구리가 결혼 종을 울리려는데 소리가 안 나요. 보니 종이 양의 솜뭉치 꼬리에 폭 덮여 있었어요.' },
    { zone: 'aisle', image: 'tissue-train', x: 381, y: 291, size: 20, caption: '곰이 눈물 닦을 휴지를 뽑아 주자, 뒷줄 생쥐가 길게 이어진 휴지를 접어 아코디언을 만들어요. 감동의 연주가 시작돼요.' },
    { zone: 'aisle', image: 'petal-broom', x: 425, y: 310, size: 20, caption: '꽃길을 깨끗이 쓰는 오리와 뒤에서 꽃잎을 뿌리는 토끼가 동시에 돌아봤어요. 둘 다 "어?" 하고 멈칫해요.' },
    { zone: 'aisle', image: 'vow-stool', x: 418, y: 358, size: 26, caption: '생쥐가 키가 작아 발판을 찾자, 거북이 등을 내줬어요. 이제 생쥐가 신랑보다 훌쩍 커져서 하객들이 웃음을 참아요.' },
    { zone: 'party', image: 'icing-rose', x: 548, y: 328, size: 20, caption: '곰 제빵사가 짤주머니로 장미를 만드는데, 달팽이가 자기 등껍질 무늬를 본으로 내밀어요. 케이크에 달팽이 장미가 피었어요.' },
    { zone: 'party', image: 'fork-waltz', x: 561, y: 120, size: 20, caption: '고양이가 우아하게 앞발을 내밀어 춤을 청하자, 오리가 디저트 포크를 정중히 건네요. 춤보다 케이크가 먼저래요.' },
    { zone: 'party', image: 'cake-shadow', x: 488, y: 268, size: 20, caption: '비버가 장식 촛불을 끄려고 볼을 부풀리는데, 생쥐가 바람개비로 바람 방향부터 확인해요. 신중한 촛불 끄기예요.' },
    { zone: 'party', image: 'saucer-slide', x: 575, y: 175, size: 20, caption: '다람쥐가 접시를 포개자 맨 위 설탕 펭귄이 아래 접시로 슝 미끄럼을 타요. 케이크 장식도 잔치를 즐기는 중이에요.' },
    { zone: 'party', image: 'berry-toast', x: 411, y: 175, size: 20, caption: '토끼 둘이 건배하는 순간, 잔 속 딸기가 공중에서 서로 자리를 바꿨어요. 둘 다 고개를 들고 딸기를 따라 눈을 굴려요.' },
    { zone: 'party', image: 'dance-shoes', x: 497, y: 326, size: 20, caption: '춤추려던 아기 말과 작은 오리가 구두를 바꿔 신었어요. 서로의 발끝을 가리키며 "그거 내 거야!" 하고 웃어요.' },
  ],
  zones: [
    {
      id: 'tent', name: '준비 천막',
      objects: [
        { art: 'animals/groom-rabbit', x: 75, y: 182, size: 27 },
        { art: 'animals/ring-mouse', x: 120, y: 180, size: 27 },
        { art: 'animals/veil-ducklings', x: 101, y: 203, size: 31 },
        { art: 'props/veil-stand', x: 150, y: 173, size: 20 },
      ],
      events: [],
    },
    {
      id: 'aisle', name: '꽃 아치와 하객 의자',
      objects: [
        { art: 'animals/popcorn-squirrel', x: 240, y: 252, size: 30 },
        { art: 'animals/sleepy-guest-owl', x: 122, y: 310, size: 29 },
        { art: 'animals/bubble-hedgehog', x: 335, y: 266, size: 30 },
        { art: 'props/petal-basket', x: 330, y: 332, size: 14 },
      ],
      events: [
        { image: 'ring-relay', layout: { x: 82, y: 216, size: 24 },
          caption: '반지 상자가 하객 손에서 손으로 조심조심 전달돼요. 마지막 차례인 아기 오리가 너무 소중해서 그만 입에 물었어요.' },
      ],
    },
    {
      id: 'party', name: '케이크 테이블과 춤 마당',
      objects: [
        { art: 'animals/cake-bear', x: 440, y: 152, size: 26 },
        { art: 'animals/topper-mouse', x: 466, y: 111, size: 22 },
        { art: 'animals/ribbon-dance-lamb', x: 562, y: 196, size: 27 },
        { art: 'props/gift-table', x: 452, y: 216, size: 18 },
      ],
      events: [
        { image: 'first-dance', layout: { x: 492, y: 182, size: 25 },
          caption: '신랑 신부 토끼의 첫 춤. 둘 다 상대 발을 밟고 동시에 “미안!” 하더니 웃음이 터져서 그다음부터는 깡충깡충 춤이 됐어요.' },
        { image: 'cake-cut', layout: { x: 545, y: 210, size: 22 },
          caption: '케이크 칼이 내려가려는 순간, 맨 위에서 “잠깐!” 인형인 줄 알았던 생쥐가 손을 들었어요. 첫 조각은 생쥐 몫이 됐어요.' },
      ],
    },
  ],
  hides: [
    [100, 206], [130, 192], [20, 232], [71, 269], [118, 316], [97, 235], [207, 310],
    [70, 292], [245, 200], [312, 198], [313, 335], [420, 302], [475, 218], [420, 170],
    [590, 190], [470, 190], [530, 206], [229, 208], [400, 352], [380, 322],
    [160, 332], [440, 332],
  ],
  mySpot: {
    blanket: { art: 'props/picnic-blanket', x: 480, y: 362, size: 26 },
    propSlots: [[450, 350], [512, 350], [457, 378], [505, 378]],
    guestSlots: [[465, 345], [487, 347], [515, 372]],
    guestScale: .8, hides: [[481, 368]],
    propSize: { 'flower-arch': 22, 'guest-chair': 14, 'wedding-cake': 17 },
  },
  labels: {
    'props/string-light-post': '꼬마전구 기둥', 'props/petal-urn': '통로 꽃 항아리', 'props/punch-table': '펀치 그릇 탁자', 'props/guestbook-stand': '방명록 받침',
    'props/photo-frame': '사진 액자 틀', 'props/hay-bale-seat': '레이스 건초 의자', 'props/cello-case': '악기 케이스', 'props/macaron-tower': '마카롱 탑',
    'animals/groom-rabbit': '신랑 토끼', 'animals/ring-mouse': '반지 쿠션 생쥐', 'animals/veil-ducklings': '베일 끝 아기 오리들',
    'animals/popcorn-squirrel': '꽃가루 담당 다람쥐', 'animals/sleepy-guest-owl': '조는 하객 부엉이', 'animals/bubble-hedgehog': '비눗방울 고슴도치',
    'animals/cake-bear': '케이크 장인 곰', 'animals/topper-mouse': '인형인 척 생쥐', 'animals/ribbon-dance-lamb': '리본 춤 양',
    'props/veil-stand': '베일 걸이', 'props/petal-basket': '꽃가루 바구니', 'props/gift-table': '선물 상자 더미',
    'props/flower-arch': '장미 꽃 아치', 'props/guest-chair': '하객 의자', 'props/wedding-cake': '웨딩 케이크 받침',
    'props/picnic-blanket': '내 정원 돗자리',
  },
  requests: [
    {
      id: 'ring-box', title: '반지 상자를 찾아라', from: '신랑 토끼',
      text: '반지 상자가 사라졌어요! 준비 천막의 우리 셋을 찾아 주세요. 상자를 봤다는 손님 셋도요.',
      fixed: ['groom-rabbit', 'ring-mouse', 'veil-ducklings'], guests: 3, gift: 'props/flower-arch',
      thanks: '찾았다! 반지 상자는… 처음부터 제 귀에 리본으로 묶여 있었네요.',
    },
    {
      id: 'petal-kids', title: '꽃가루 아기들', from: '꽃가루 담당 다람쥐',
      text: '꽃가루 뿌릴 아기들이 다 흩어졌어요. 우리 셋과, 꽃길에 앉아 줄 하객 셋을 찾아 주세요.',
      fixed: ['popcorn-squirrel', 'sleepy-guest-owl', 'bubble-hedgehog'], guests: 3, gift: 'props/guest-chair',
      thanks: '다 모였어요! 그런데 꽃길이 왜 고소한 냄새가… 아, 팝콘이었네요.',
    },
    {
      id: 'cake-guard', title: '케이크 지킴이', from: '케이크 장인 곰',
      text: '케이크 맨 위에 누가 올라가 있어요! 케이크를 지키는 우리 셋과, 나눠 먹을 손님 셋을 찾아 주실래요?',
      fixed: ['cake-bear', 'topper-mouse', 'ribbon-dance-lamb'], guests: 3, gift: 'props/wedding-cake',
      thanks: '다 모였네요! 맨 위 인형이 하나 더 생긴 줄 알았는데, 생쥐가 너무 잘 어울려서 그대로 두기로 했어요.',
    },
  ],
  clues: {
    'groom-rabbit': '나비넥타이를 맨 토끼예요. 주머니를 다 뒤집었고, 귀에 작은 상자가 리본으로 묶여 있어요.',
    'ring-mouse': '반지 쿠션을 든 생쥐예요. 쿠션 위에는 반지 대신 도토리가 놓였어요.',
    'veil-ducklings': '하얀 베일 끝을 밟고 줄줄이 따라오는 아기 오리 셋이에요.',
    'popcorn-squirrel': '꽃바구니를 든 다람쥐예요. 꽃잎 대신 팝콘을 뿌리고 있어요.',
    'sleepy-guest-owl': '하객 의자에서 조는 부엉이예요. 모자 위에 꽃가루가 수북해요.',
    'bubble-hedgehog': '비눗방울을 부는 고슴도치예요. 방울이 가시에 닿자마자 톡 터져요.',
    'cake-bear': '3단 케이크를 든 곰이에요. 혀를 살짝 내밀고, 맨 위 단이 조금 기울었어요.',
    'topper-mouse': '케이크 맨 위 인형 옆에 굳은 채 서 있는 생쥐예요.',
    'ribbon-dance-lamb': '리본 막대를 든 양이에요. 리본이 몸에 빙글빙글 감겼어요.',
  },
  voices: {
    'groom-rabbit': '주머니는 다 뒤졌어요. 귀요? 귀는 왜요? …귀가 왜 이렇게 무겁죠?',
    'ring-mouse': '반지는 제가 지키고 있어요. 이건 도토리지만 마음만은 반지예요.',
    'veil-ducklings': '삑! 우리는 베일 드는 담당이에요. 들고 있는지 밟고 있는지는 비밀이에요.',
    'popcorn-squirrel': '꽃잎보다 팝콘이 더 잘 날아가요. 그리고 떨어지면 주워 먹을 수 있어요!',
    'sleepy-guest-owl': '눈 감고 듣고 있어요. 식이 아주 감동적이에요. 쿨…',
    'bubble-hedgehog': '축하 비눗방울 하나, 톡. 둘, 톡. 지금까지 제일 오래 간 건 반 뼘이에요.',
    'cake-bear': '쉿, 숨 쉬면 맨 위가 기울어요. 지금 저는 숨을 케이크 몫까지 참는 중이에요.',
    'topper-mouse': '…….(인형이에요.)…….(아직 인형이에요.)',
    'ribbon-dance-lamb': '빙글빙글 돌았더니 리본이 저를 따라 돌았어요. 이제 제가 리본 막대예요.',
  },
  propLines: {
    'string-light-post': '전구 하나만 꽃 모양이에요. 불이 켜지면 그 전구에만 벌이 찾아와요.',
    'petal-urn': '꽃 하나가 신부 베일 같은 잎을 썼어요. 오늘의 주인공을 따라 했대요.',
    'punch-table': '국자 손잡이에 레몬 반지를 끼웠어요. 국자도 오늘 결혼하나 봐요.',
    'guestbook-stand': '빈 쪽에 발자국 도장 하나가 꾹. 글씨 대신 발로 축하한 손님이 다녀갔어요.',
    'photo-frame': '액자 모서리에서 꽃이 고개를 내밀어요. 사진마다 꼭 나오고 싶대요.',
    'hay-bale-seat': '레이스 밖으로 건초 한 가닥이 삐죽 나왔어요. 앉으면 꼬리가 간질간질해요.',
    'cello-case': '케이스 틈으로 활 끝이 꼬리처럼 나왔어요. 악기도 하객 구경이 하고 싶었나 봐요.',
    'macaron-tower': '맨 위 마카롱이 왕관을 썼어요. 제일 마지막에 먹히는 게 왕의 특권이래요.',
    'veil-stand': '하얀 베일이 걸려 있어요. 베일 끝에 무당벌레가 매달려 그네를 타요.',
    'petal-basket': '꽃가루 바구니예요. 섞여 있는 하얀 건 꽃잎이 아니라 팝콘이에요. 향기가 고소해요.',
    'gift-table': '선물 상자가 탑처럼 쌓였어요. 맨 아래 상자에서 꼬리가 살랑. 누군가 자기를 선물했나 봐요.',
    'flower-arch': '장미가 둥글게 핀 아치예요. 지나갈 때마다 꽃잎이 한 장씩 축하해 줘요.',
    'guest-chair': '리본을 맨 하객 의자예요. 앉으면 저절로 박수를 치고 싶어져요.',
    'wedding-cake': '작은 웨딩 케이크예요. 맨 위 자리가 비어 있어요. 생쥐가 다녀간 자리래요.',
    'picnic-blanket': '장미 덤불 옆 잔디의 돗자리예요. 잔치에서 만난 친구와 선물을 여기로 초대할 수 있어요.',
  },
  guestLines: {
    rabbit: '초록 조끼에 꽃 한 송이를 꽂고 왔어요. 신랑이랑 겹치면 안 되니까 귀는 한쪽만 세웠어요.',
    fox: '빨간 목도리 대신 오늘은 빨간 나비넥타이예요. 형이 매 줬는데 꼬리에 맸어요.',
    hedgehog: '축하 꽃잎을 가시에 미리 꽂아 왔어요. 고개만 숙이면 꽃가루가 쏟아져요.',
    otter: '축하 물고기를 선물하려다 꽃다발로 바꿨어요. 꽃다발도 물에 담가 왔어요.',
    badger: '단체 사진을 찍을 거예요. 셋, 둘, 하나… 아기 오리 셋이 또 다른 데를 보네요.',
    squirrel: '신랑 신부를 그리는 중이에요. 케이크를 먼저 그렸더니 케이크가 주인공 같아요.',
    frog: '왕관을 쓰고 왔는데 신랑으로 오해받았어요. 오늘은 왕관을 주머니에 넣을게요.',
    owl: '축사를 맡았어요. 세 장 써 왔는데 졸고 있는 부엉이가 제 원고를 베개로 썼어요.',
    mouse: '신부 베일 끝단을 제가 꿰맸어요. 아기 오리들이 밟고 다녀도 끄떡없어요.',
    lanterncat: '피로연이 밤까지 이어질 것 같아 등불을 챙겼어요. 장미 한 송이를 꽂았더니 등불이 볼을 붉혀요.',
  },
});

addLocalScenes(stagePacks['garden-wedding'].zones, stagePacks['garden-wedding'].voices, stagePacks['garden-wedding'].labels, {
  "tent": [
    ["animals/veil-comb", 99, 169, 21.8, "베일 빗 양", "베일 빗을 뺐는데 제 곱슬털만 한 움큼 딸려 나와요. 베일은 어디 갔죠?"],
    ["animals/rose-lapel", 159, 172, 21.8, "단춧구멍 장미 향 비버", "단춧구멍 장미 향을 맡고 싶은데 턱을 아무리 당겨도 코가 안 닿아요."],
    ["animals/button-cushion", 88, 279, 26.1, "하트 핀쿠션 햄스터", "하트 핀쿠션은 뒤쪽이 폭신해요. 바늘 없는 쪽만 골라 기대고 있어요."],
    ["animals/silk-sash", 113, 155, 21.9, "허리띠 거위", "허리띠를 리본으로 묶었더니 제 짧은 꼬리만 쏙 나와요. 이것도 장식이에요."],
    ["animals/powder-puff", 53, 199, 21.9, "분첩 토끼", "분첩을 톡톡 두드렸는데 한쪽 귀만 하얘졌어요. 반대쪽도 해 주실래요?"],
    ["animals/shoehorn-cane", 218, 345, 29.2, "긴 구둣주걱 두더지", "긴 구둣주걱을 짚으니 신사 지팡이 같죠? 예복이랑 아주 잘 어울려요."],
    ["animals/blush-brush", 105, 333, 28.3, "볼터치 붓 고양이", "볼터치 붓을 코 아래에 대면 수염이 하나 더 생겨요. 오늘만 멋 부려요."],
    ["animals/tie-pleat", 62, 255, 25.9, "접힌 넥타이 거북", "넥타이를 당겼더니 나비 모양이 시무룩하게 처졌어요. 저보다 더 긴장했나 봐요."],
    ["animals/mirror-fan", 128, 162, 21.8, "접이 거울 오리", "접이 거울을 펴니 제가 둘이에요. 둘 다한테 인사했어요. 안녕, 안녕!"],
    ["animals/shawl-clip", 117, 233, 24.9, "어깨 숄 알파카", "숄을 집게로 고정했는데 털에 다 묻혀서 집게만 동동 떠 보여요."]
  ],
  "aisle": [
    ["animals/usher-cushion", 269, 160, 21.2, "안내원이 하객 방석 생쥐", "하객 방석을 나르는 중이에요. 머리에 이었더니 눈만 겨우 나와요."],
    ["animals/aisle-fan", 279, 298, 27.1, "장미 부채 사슴", "장미 부채 뒤에 숨었는데 꽃 사이로 제 코가 튀어나왔어요. 안 보이는 거 맞죠?"],
    ["animals/program-fold", 234, 198, 22, "그림 순서지 비버", "순서지를 접어 목에 대니 나비넥타이가 됐어요. 순서는 나중에 읽을게요."],
    ["animals/petal-sachet", 302, 149, 21.2, "꽃잎 주머니 오소리", "꽃잎 주머니를 꼭 쥐었더니 머리 위로 꽃잎이 퐁 솟았어요. 미리 축하해요!"],
    ["animals/arch-bow", 344, 196, 21.8, "꽃아치 리본 수달", "꽃아치 리본을 묶어 주려고 까치발을 들었어요. 뒷발이 꼬여도 괜찮아요."],
    ["animals/ring-glove", 293, 172, 22.8, "장갑 낀 발 기니피그", "반지 받침이 비어 있길래 제 발도장을 올려 뒀어요. 반지는 곧 와요."],
    ["animals/satin-seat", 432, 327, 22.1, "매끈한 의자 커버 위 고슴도치", "의자 커버가 너무 매끈해서 자꾸 미끄러져요. 등을 꼿꼿이 세우고 버티는 중이에요."],
    ["animals/rose-chain", 385, 160, 21.9, "장미 장식 줄 강아지", "장미가 몇 송이인지 세다 보니 마지막 한 송이가 제 꼬리에 걸려 있었어요."],
    ["animals/handbell-bow", 314, 307, 27.4, "손종 펭귄", "손종을 흔들면 리본 끝이 부리를 간질여요. 종소리보다 웃음이 먼저 나요."],
    ["animals/guest-pin", 283, 256, 25.7, "가슴 작은 홍학", "좌석 꽃핀이 제 깃털이랑 같은 색이라 어디 달았는지 저도 못 찾겠어요."]
  ],
  "party": [
    ["animals/cake-paddle", 501, 145, 22, "케이크 서버 곰", "케이크 서버에 비친 제 입가에 크림이 묻었어요. 냠, 해결했어요."],
    ["animals/meringue-cloud", 531, 138, 21.9, "하얀 머랭 양", "머랭을 머리 옆에 대 보니 제 곱슬머리랑 똑같아요. 어느 쪽이 머랭일까요?"],
    ["animals/flute-berry", 479, 166, 22, "긴 잔 바닥 딸기 햄스터", "잔 바닥 딸기를 꺼내려다 코에 동그란 자국만 생겼어요. 딸기는 아직 저 아래 있어요."],
    ["animals/waltz-card", 428, 157, 22.1, "그림 춤 순서표 토끼", "춤 순서표를 거꾸로 들고 있었나 봐요. 그래서 자꾸 뒤로 가는 거였어요."],
    ["animals/tambourine-sleeve", 519, 138, 22, "탬버린 여우", "탬버린을 팔찌처럼 끼우면 어깨만 들썩여도 찰랑찰랑 소리가 나요."],
    ["animals/cake-doily", 454, 140, 21.9, "레이스 받침 다람쥐", "레이스 받침 너머로 보면 세상이 다 꽃무늬예요. 제 얼굴도요."],
    ["animals/dessert-spoon", 555, 147, 22.1, "작은 디저트 숟가락 두더지", "숟가락은 작고 푸딩은 커요. 그래도 오늘 안에 다 먹을 거예요."],
    ["animals/macaron-ear", 520, 155, 22.2, "마카롱 생쥐", "마카롱이 제 귀보다 조금 커요. 한입만 먹으면 똑같아지겠죠?"],
    ["animals/icing-whisk", 537, 240, 25, "거품기 오리", "거품기를 들었더니 크림이 뾰족하게 늘어나요. 부리가 하나 더 생겼어요."],
    ["animals/ribbon-toes", 455, 169, 22, "춤 신발 리본 사슴", "춤 신발 리본이 너무 길어서요. 방금 제 발로 밟았는데 못 본 척해 주세요."]
  ]
});

replaceStageVisitors(stagePacks['garden-wedding'], {
  'tent': [
    ["tent", "milk-pour", 30, 204, "basket-echo", 34, 223, 24, "바구니 메아리 양", "다 뿌렸는데도 바구니 안에서 꽃잎 소리가 나는 것 같아요."],
    ["tent", "crate-pusher", 101, 244, "frosting-freckle", 49, 257, 25, "크림 주근깨 돼지", "어쩐지 인사할 때마다 달콤한 냄새가 났어요."],
    ["tent", "spoon-cheer", 172, 205, "toe-chair", 131, 204, 23, "까치발 하객 기린", "발판 위에서 까치발까지 들면 신랑이 보이겠죠?"],
    ["tent", "kneeling-server", 80, 286, "ring-siesta", 41, 288, 27, "쿠션 낮잠 물범", "반지는 잘 지키고 있어요. 턱만 잠깐 올려 둘게요."],
    ["tent", "horn-turtle", 79, 316, "finger-frame", 104, 306, 28, "액자 사진사 원숭이", "찰칵! 손님을 찍으려 했는데 액자 안엔 제 얼굴만 있네요."],
    ["aisle", "twig-conductor", 153, 323, "berry-toast", 115, 365, 29, "딸기 건배 생쥐", "제 잔에는 딸기가 먼저 건배하러 나왔어요."],
    ["tent", "tea-fan", 46, 161, "bouquet-catch", 62, 171, 22, "부케 포수 비버", "부케가 어디로 날아와도 이 장갑이면 받아요."]
  ],
  'party': [
    ["tent", "ear-cup", 61, 172, "wing-bow", 540, 183, 22, "날개 넥타이 펭귄", "날갯짓은 넥타이가 맡고, 저는 박수를 칠게요."],
    ["party", "flag-wave", 458, 196, "satin-spats", 450, 197, 23, "구두 거울 토끼", "구두가 반짝이길래 봤더니 제 귀가 한 쌍 더 있어요."],
    ["party", "dough-knead", 473, 204, "rose-salute", 506, 162, 22, "귀 인사 알파카", "두 앞발에는 꽃이 있으니 귀로 대신 인사할게요."],
    ["party", "jam-salute", 503, 212, "corsage-clap", 493, 206, 23, "꽃팔찌 박수 판다", "짝짝! 꽃팔찌가 먼저 박수를 쳐 버렸어요."],
    ["party", "butterfly-kitten", 545, 183, "petit-stack", 577, 198, 23, "케이크 탑 하마", "코에 잠깐 올렸을 뿐인데 케이크가 모자보다 높아요."],
    ["party", "pear-polish", 487, 244, "chair-tassel", 500, 248, 25, "장식 술 사자", "의자 장식 술이 제 꼬리 끝이랑 꼭 닮았어요."],
    ["party", "apple-bonk", 518, 300, "velvet-pouch", 507, 295, 27, "과자 반지 다람쥐", "동그랗고 반짝여서 꺼냈는데 간식 반지였어요."],
    ["party", "daisy-sniff", 454, 328, "fan-peek", 466, 324, 28, "부채 엿보기 오소리", "부채를 다 펴도 이 꽃구멍으로 식이 보여요."],
    ["party", "needle-thread", 515, 340, "bow-hem", 517, 350, 29, "드레스 인사 병아리 자매", "같이 인사하기로 했는데 우리 또 다른 쪽을 봤어요."]
  ],
  'aisle': [
    ["aisle", "page-turn", 244, 186, "pearl-count", 238, 224, 24, "진주 세기 오리", "하나, 둘, 셋… 어머, 방금 건 제 단추였어요."],
    ["aisle", "icing-taste", 285, 223, "confetti-cone", 298, 207, 23, "꽃종이 구두 사슴", "꽃종이가 구두에 먼저 도착했네요. 발끝으로 살살 뿌릴까요?"],
    ["aisle", "stage-bow", 306, 236, "napkin-swan", 313, 241, 25, "냅킨 인사 백조", "반가워서 인사했는데 아주 얌전한 냅킨 손님이네요."],
    ["aisle", "encore-bouquet", 205, 292, "lace-mitten", 244, 277, 26, "레이스 장갑 햄스터", "두 앞발이 다 들어가서 박수는 장갑 안에서 칠게요."],
    ["aisle", "cake-face", 194, 313, "ribbon-train", 233, 320, 28, "예복 자락 여우원숭이", "뒤쪽 자락도 잘 보이게 제가 들고 걸을래요."],
    ["aisle", "melon-measure", 302, 328, "rose-monocle", 292, 332, 29, "장미 외안경 당나귀", "한쪽 눈으로 보면 장미 정원이 더 장미 같아요."],
    ["aisle", "mushroom-reader", 175, 343, "cake-parasol", 230, 367, 30, "설탕 우산 코알라", "설탕 우산이니까 햇살만 살짝 가릴게요."],
    ["aisle", "back-stretch", 389, 359, "silk-bubble", 326, 384, 31, "비단 소매 기니피그", "소매가 이렇게 빵빵한데 속엔 바람만 들었어요."],
    ["tent", "applauding-beaver", 194, 162, "vow-scroll", 268, 180, 22, "긴 두루마리 수달", "끝까지 읽으려면 발끝에서 한 번 더 말아야겠어요."]
  ]
});

// R67: 하객석·케이크 테이블에 남은 피크닉 빌림 얼굴 25명을 정원 결혼식 고유 구경꾼으로 바꾼다(발 위치는 GPT 미리보기 검수값).
replaceStageVisitors(stagePacks['garden-wedding'], {
  'tent': [
    ["tent", "bow-robin", 65, 312, "bell-cuff", 38, 202, 22, "소매 종 곰", "종 모양 단추라서 귀에 대 봤어요. 축하 종소리는 아직 안 들려요."],
    ["tent", "fork-juggle", 26, 173, "tie-tongs", 131, 183, 21, "각설탕 집게 여우", "나비넥타이가 삐뚤어서 집게로 바로잡았어요. 손끝은 달콤해졌고요."],
    ["tent", "balloon-hedgehog", 22, 217, "rose-buttonhole", 54, 274, 25, "장미 단춧구멍 두더지", "단춧구멍마다 장미를 꽂았더니 단추를 못 잠가요. 그래도 향기는 꽉 찼어요."],
    ["tent", "book-peek", 72, 303, "cherry-duet", 142, 181, 21, "체리 마이크 강아지", "체리 마이크 두 개로 축가를 불러요. 노래가 끝나면 마이크는 먹을 거예요."]
  ],
  'aisle': [
    ["aisle", "sideways-book", 420, 342, "lace-binoculars", 188, 340, 28, "레이스 망원경 수달", "냅킨 망원경으로 보니까 신랑 신부가 온통 레이스 무늬예요."],
    ["aisle", "cherry-earrings", 351, 206, "tart-compass", 228, 276, 25, "타르트 나침반 햄스터", "딸기 꼭지가 가리키는 쪽이 케이크 테이블이에요. 틀림없어요."],
    ["aisle", "hamper-cat", 180, 317, "confetti-pocket", 222, 223, 23, "꽃가루 주머니 고슴도치", "꽃가루를 조금만 담았는데 주머니가 자꾸 먼저 축하해요."],
    ["aisle", "lemon-squeeze", 338, 316, "tier-measure", 251, 169, 20, "케이크 재는 당나귀", "케이크 한 층 높이를 재는 중이에요. 다 재고 나면 한 층 줄어 있을 거예요."],
    ["aisle", "sugar-swim", 382, 284, "punch-moustache", 315, 207, 22, "펀치 콧수염 비버", "분홍 콧수염 어때요? 신사답게 딱 한 모금씩만 마셨어요."],
    ["aisle", "barrow-nap", 139, 294, "jam-seal", 313, 269, 25, "잼 도장 돼지", "하트 잼에 코 도장을 찍었어요. 이 빵은 이제 제 거예요."],
    ["aisle", "wool-loop", 400, 312, "truffle-cuff", 341, 335, 27, "트러플 커프스 펭귄", "초콜릿 커프스 단추예요. 식이 끝날 때까지 녹지 말아야 할 텐데요."],
    ["aisle", "fiddler", 367, 318, "fanfare-cone", 291, 368, 29, "고깔 나팔 코끼리", "빠밤! 종이 고깔 나팔인데 소리는 사실 코로 내요."]
  ],
  'party': [
    ["party", "pear-wobble", 575, 175, "brooch-reflection", 435, 184, 21, "브로치 거울 알파카", "브로치에 제 볼이 비쳐서 닦아 줬어요. 오늘은 반짝여야 하는 날이니까요."],
    ["party", "hammock-stand-nap", 552, 310, "bonbon-knock", 440, 171, 20, "사탕 캐스터네츠 고양이", "딱딱! 사탕 두 개면 춤 반주가 돼요. 끝나면 하나씩 먹고요."],
    ["party", "strap-knot", 473, 240, "cupcake-tiara", 478, 213, 23, "컵케이크 왕관 양", "컵케이크는 먹고 종이는 왕관으로 썼어요. 버릴 게 하나도 없어요."],
    ["party", "scarf-dream", 413, 131, "strawberry-tux", 534, 156, 20, "딸기 턱시도 오리", "딸기한테도 턱시도를 입혔어요. 오늘은 둘 다 멋쟁이예요."],
    ["party", "clap-squirrels", 483, 318, "cream-mirror", 512, 221, 23, "크림 콧점 라쿤", "케이크 삽에 비춰 보니 코에 크림이… 이건 이따 먹을 거예요."],
    ["party", "triangle-player", 541, 119, "saucer-hat", 461, 238, 23, "찻잔 받침 모자 말", "찻잔 받침을 비스듬히 쓰면 결혼식 모자 같대요. 찻잔은 어디 갔죠?"],
    ["party", "tablecloth-ghost", 445, 180, "collar-toast", 524, 263, 24, "하트 토스트 목걸이 하마", "하트 토스트 목걸이예요. 배고프면 조금씩 떼어 먹어도 티가 안 나요."],
    ["party", "map-reader", 523, 215, "tulle-peek", 565, 293, 26, "망사 장갑 엿보기 토끼", "부끄러워서 장갑 사이로만 볼래요. 그래도 다 보이긴 해요."],
    ["party", "butterfly-paw", 386, 237, "sugar-steps", 450, 307, 26, "각설탕 계단 생쥐", "각설탕 계단을 쌓았어요. 케이크 꼭대기까지 올라가 보려고요."],
    ["party", "apron-yawn", 399, 175, "rosebud-snooze", 523, 326, 27, "꽃봉오리 자장가 코알라", "쉿, 꽃봉오리가 푹 자야 내일 활짝 피어요. 자장자장…"],
    ["party", "rose-postmouse", 449, 340, "menu-fan", 552, 312, 26, "메뉴 부채 판다", "메뉴판으로 부쳐 드리는 중이에요. 바람에 요리 냄새도 같이 가요."],
    ["party", "audience-granny", 495, 225, "guest-slippers", 443, 360, 28, "딸기 실내화 원숭이", "정장은 다 갖췄는데 신발을 깜빡했어요. 딸기 실내화도 정장이죠?"],
    ["party", "fruit-tally", 411, 288, "chime-tail", 465, 363, 29, "꼬리 방울 미어캣", "꼬리에 축하 방울을 달았어요. 흔들 때마다 저 혼자 축하받아요."]
  ]
});

// 무리 교체와 이야기 자리 확보가 끝난 뒤 최종 발 위치를 맞춘다.
refineStageSpots(stagePacks['garden-wedding'], [
  ['stories/cufflink-pea', 93, 323, 90, 320],
  ['stories/guest-photo', 380, 332, 380, 329],
]);
