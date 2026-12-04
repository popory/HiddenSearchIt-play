'use strict';

/* 네 번째 스테이지 · 벚꽃 강변 뱃놀이. 기획: docs/stages/blossom-river/README.md
   좌표는 600×400 도면 기준 임시값이다. 배경(R17)이 들어오면 실제 둑·다리·나루터에 맞춰 다시 잡는다.
   물 위에는 배 없이 동물을 두지 않는다(숨는 자리는 둑과 다리 위에만). */
registerStage({
  id: 'blossom-river', order: 4, ready: true,
  name: '벚꽃 강변 뱃놀이', sub: '꽃잎이 떠가는 강을 작은 배로 건너는 봄 소풍',
  swatch: '#e8b4c0', surround: '#3f5a5e', look: { animalShadow: 74, propShadow: 60 },
  ambient: ['float-petal-a', 'float-petal-b', 'splash-a', 'splash-b'],
  /* 배경 효과: 강을 따라 흘러가는 꽃잎, 노 끝 물보라, 하늘에서 내리는 벚꽃잎(결혼식 꽃잎 그림을 빌림) */
  effects: [
    { type: 'drift', frames: ['float-petal-a', 'float-petal-b'], size: 9, count: 7, period: 40, path: [[20, 70], [120, 140], [230, 230], [330, 262], [450, 262], [600, 255]] },
    { type: 'spot', frames: ['splash-a', 'splash-b'], size: 8, period: .5, spots: [[316, 256], [446, 256], [420, 260]] },
    { type: 'fall', from: 'garden-wedding', frames: ['petal-fall-a', 'petal-fall-b'], size: 9, count: 14, speed: .035, sway: 16, region: [0, -10, 600, 410], alpha: .9 },
  ],
  celebrate: ['petal-fall-a', 'petal-fall-b'], celebrateFrom: 'garden-wedding',
  foreground: [[[0, 290], [60, 300], [140, 330], [215, 380], [215, 400], [0, 400]], [[520, 250], [600, 240], [600, 400], [515, 400], [530, 330]], [[0, 0], [110, 0], [110, 70], [60, 90], [0, 150]]],
  /* 피크닉에서 놀러 온 구경꾼(그림은 피크닉 것을 같이 쓴다). 숨는 자리 사이 빈 땅에 둔다. */
  visitors: [
    ['route-pointer', 96, 332], ['strap-knot', 356, 119], ['rose-postmouse', 30, 161], ['sideways-book', 320, 108], ['scarecrow-pretend', 136, 319], ['spoon-cheer', 585, 139],
    ['fiddler', 516, 154], ['cake-face', 65, 305], ['sketching-owl', 350, 339], ['cream-whisk', 545, 342], ['hamper-cat', 245, 89], ['flag-wave', 45, 290],
    ['race-fawn', 320, 322], ['sugar-swim', 149, 342], ['clap-squirrels', 295, 91], ['bow-robin', 371, 379],
  ],
  /* 밀집도 보강: 피크닉 수준(동물 약 100명)으로 채운 무리. 이 스테이지 고유 구경꾼(R38·R39)이 오면 차례로 바꾼다. */
  /* 배경 소품 채우기(2026-12-03, 빌려 온 소품은 R52 고유 소품으로 바꿈): [그림, x, y, 높이, 뒤집기, 원래 스테이지]. 빈 땅·구경꾼 옆에 고르게 둔다 */
  props: [
    ['fare-box', 383, 28, 8.4], ['blossom-umbrella', 264, 392, 25.4, 1], ['petal-lunchbox', 288, 123, 8.9, 1], ['fishing-stool', 160, 328, 18, 1],
    ['blossom-umbrella', 491, 25, 13.1, 1], ['petal-lunchbox', 544, 179, 10, 1], ['oar-rack', 497, 132, 16.7], ['fare-box', 495, 319, 14.6, 1],
    ['creel-float', 182, 32, 7.3, 1], ['wreath-tree', 367, 295, 18.1, 1], ['petal-bento', 587, 73, 7.4], ['cushion-stack', 203, 93, 9.1],
    ['petal-timber-box', 395, 111, 9.5], ['river-arrows', 263, 321, 23], ['blossom-sprinkler', 516, 394, 11.6, 1], ['folded-stream-mat', 283, 34, 5.5],
    ['folded-stream-mat', 11, 201, 7.8], ['hanami-tray', 361, 393, 12, 1], ['wreath-tree', 155, 195, 15.4, 1], ['paper-lantern-stack', 421, 321, 14],
    ['mooring-post', 173, 268, 15, 1], ['blossom-sprinkler', 559, 24, 5.9], ['dango-cart', 492, 267, 21], ['river-arrows', 468, 81, 15],
    ['bridge-lantern', 337, 74, 12], ['blossom-sapling', 211, 361, 22, 1], ['petal-bento', 445, 170, 9, 1], ['petal-broom', 419, 394, 15],
  ],
  crowd: [
    /* 밀집도 보강(2026-12-03 품질 점검): 숨는 자리 중 다른 그림과 떨어진 빈 땅에 구경꾼을 더 세운다 */
    ['balloon-hedgehog', 400, 82], ['hammock-stand-nap', 460, 318],
    ['butterfly-paw', 54, 164], ['tray-balance', 164, 310], ['fork-juggle', 325, 126], ['cherry-scooter', 72, 271], ['needle-thread', 164, 345], ['painter-watch', 115, 323],
    ['tea-sniffer', 114, 181], ['dish-hedgehog', 278, 119], ['reading-badger', 159, 262], ['kerchief-giggle', 172, 207], ['knitting-mouse', 539, 357], ['shy-napkin', 379, 151],
    ['leaf-lens', 198, 235], ['dough-knead', 531, 339], ['fruit-tally', 328, 337], ['audience-granny', 385, 71], ['lemon-squeeze', 74, 319], ['triangle-player', 552, 325],
    ['tea-fox', 293, 129], ['twig-conductor', 346, 354], ['cupcake-mole', 566, 348], ['map-reader', 353, 375], ['florist-otter', 348, 321], ['berry-spines', 420, 182],
    ['flower-nap', 316, 317], ['kneeling-server', 373, 139], ['balloon-hedgehog', 127, 273], ['bubble-blower', 408, 314], ['butterfly-kitten', 364, 351], ['encore-bouquet', 523, 308],
    ['apron-yawn', 322, 93], ['daisy-sniff', 128, 203], ['apple-bonk', 371, 120], ['berry-offer', 466, 145], ['crate-pusher', 172, 367], ['back-stretch', 20, 295],
    ['pear-polish', 582, 180], ['wool-loop', 527, 166], ['page-turn', 525, 117], ['scarf-dream', 208, 157], ['apple-dance', 230, 117], ['saucer-bow', 254, 145],
    ['orange-peel', 66, 288], ['carrot-magician', 586, 102], ['jam-salute', 140, 191], ['stage-bow', 522, 178], ['tea-fan', 410, 173], ['wool-winder', 451, 190],
    ['barrow-nap', 394, 92], ['kite-tangle', 365, 151], ['icing-taste', 281, 340], ['milk-pour', 539, 122], ['napkin-rabbit', 387, 369], ['applauding-beaver', 126, 295],
    ['ear-cup', 488, 174], ['tablecloth-ghost', 145, 258], ['horn-turtle', 261, 93], ['cup-catch', 434, 139], ['cherry-earrings', 420, 75],
  ],
  locals: {
    'petal-pocket': ['꽃잎 줍는 오리', '예쁜 꽃잎만 골라 주웠어요. 제일 예쁜 건 코에 붙어 있다는데 아무리 찾아도 안 보여요.'],
    'sock-angler': ['양말 낚은 비버', '오늘의 첫 수확은… 줄무늬 양말 한 짝이에요. 어디서 많이 본 무늬네요. 제 발이 시려요.'],
    'wreath-antlers': ['화관 쓴 아기 사슴', '화관을 하나 만들었는데 뿔이 둘이라 반씩 나눠 썼어요. 공평하죠?'],
    'oar-scrubber': ['노 씻는 너구리', '노는 반짝반짝, 제 코는 보글보글. 거품이 어디까지 따라오는지 시험 중이에요.'],
    'stacked-lunch': ['도시락 탑 햄스터', '도시락을 높이 쌓으면 한 번에 다 나를 수 있어요. 앞이 안 보이는 건 덤이에요.'],
    'rail-percher': ['난간에 앉은 두더지', '다리 난간에서 보는 꽃잎이 제일 예뻐요. 양말 짝이 안 맞는 건 봄이라서예요.'],
    'toe-dipper': ['발 담근 아기 곰', '강물이 차가울 줄 알았는데 간지러워요! 물고기가 발가락을 하나씩 세고 있나 봐요.'],
    'petal-puffer': ['꽃잎 부는 참새', '후— 꽃잎을 날렸더니 한 장이 돌아와서 부리에 붙었어요. 꽃잎도 저랑 놀고 싶나 봐요.'],
  },
  moreStories: [
    { zone: 'river', image: 'duck-convoy', x: 402, y: 264, size: 14, caption: '배 뒤로 아기 오리 일곱이 줄지어 헤엄쳐요. 하나, 둘… 일곱째는 꽃잎 위에 앉아서 발 하나 안 젓고 따라가요.' },
    { zone: 'dock', image: 'rope-tangle', x: 60, y: 252, size: 22, caption: '배를 단단히 묶었는데, 묶고 보니 두 친구 꼬리까지 같이 묶였어요. 배는 안 떠나고 둘만 못 떠나요.' },
    { zone: 'hill', image: 'petal-catch', x: 395, y: 172, size: 22, caption: '떨어지는 꽃잎을 도시락 뚜껑으로 받는 시합! 한 친구는 뚜껑을 잊고 입으로 받는 중이에요. 지금까지 그 친구가 일등이에요.' },
    { zone: 'river', image: 'bridge-fishing', x: 337, y: 147, size: 22, caption: '다리 위 낚시꾼이 휙 하고 낚싯대를 들었어요. 걸린 건 물고기가 아니라 지나가던 배 손님의 모자예요.' },
    { zone: 'river', image: 'nap-boat', x: 300, y: 282, size: 20, caption: '매어 둔 배에서 셋이 쌔근쌔근 낮잠. 밧줄이 슬금슬금 풀리는 중이에요. 깨어나면 다른 나루터일지도 몰라요.' },
    { zone: 'river', image: 'splash-photo', x: 385, y: 218, size: 20, caption: '하나, 둘, 셋 찰칵! 바로 그 순간 노가 물을 튀겨서 다들 눈을 질끈 감았어요. 그래도 제일 신나 보이는 사진이에요.' },
    { zone: 'hill', image: 'blossom-crown', x: 330, y: 366, size: 22, caption: '꽃잎 화관을 서로 씌워 주다 보니 점점 커져서 이제 목도리가 됐어요. 둘 다 따뜻하다며 그대로 쓰기로 했어요.' },
    { zone: 'dock', image: 'fare-shell', x: 172, y: 367, size: 20, caption: '수달이 뱃삯 조개를 받으려고 손을 내밀었더니, 조개 속 소라게가 먼저 집게를 내밀어 악수를 청해요. 뱃삯이 아니라 승객이었나 봐요.' },
    { zone: 'dock', image: 'seat-cushion', x: 187, y: 248, size: 20, caption: '오리가 배 자리를 닦는 사이, 두더지가 구명 방석을 도넛인 줄 알고 포크를 들었어요. 오리가 급히 "그건 뜨는 거예요!" 하고 외쳐요.' },
    { zone: 'dock', image: 'bell-farewell', x: 19, y: 159, size: 20, caption: '출발 종을 딸랑딸랑 흔들자 종 안에서 자던 참새가 눈을 비비며 나와요. 오늘 첫 출발 신호는 참새 기상 알람이었어요.' },
    { zone: 'dock', image: 'knot-lesson', x: 88, y: 338, size: 20, caption: '선원 곰이 단단한 뱃사람 매듭을 가르쳐 줬는데, 햄스터는 예쁜 리본을 묶고 뿌듯해해요. 배는 못 묶어도 선물은 묶을 수 있대요.' },
    { zone: 'dock', image: 'crate-lift', x: 127, y: 281, size: 20, caption: '들쥐 둘이 영차, 무거운 짐 상자를 들었더니 바닥에 매달린 거북이 손을 흔들어요. 상자가 무거웠던 이유가 밝혀졌어요.' },
    { zone: 'dock', image: 'tiny-anchor', x: 28, y: 308, size: 20, caption: '아기 사슴과 거위가 작은 닻을 끌어 올렸더니 닻보다 큰 수초가 콧수염처럼 딸려 왔어요. 강의 할아버지를 낚은 줄 알았대요.' },
    { zone: 'dock', image: 'launch-slipper', x: 157, y: 284, size: 20, caption: '토끼가 종이배를 띄우자 동생이 자기 나막신에 깃발을 꽂아 옆에 띄웠어요. 나막신 배가 조금 더 빨라서 동생이 의기양양해요.' },
    { zone: 'river', image: 'mirror-carp', x: 56, y: 83, size: 20, caption: '뱃전의 사슴이 물에 비친 뿔을 꽃으로 꾸미려 하자, 잉어가 꽃잎을 물고 와서 딱 맞는 자리에 대 줘요. 물속 미용사예요.' },
    { zone: 'river', image: 'reed-flute', x: 112, y: 90, size: 20, caption: '배 위 개구리가 갈대피리를 불자 건너편 작은 풍차가 빙글빙글. 옆의 오리는 피리 소리가 바람이 된 걸 보고 눈이 동그래졌어요.' },
    { zone: 'river', image: 'umbrella-spin', x: 450, y: 224, size: 26, caption: '보트 위 고슴도치가 우산을 펴고 빙글 돌리자 꼭대기의 달팽이가 회전목마를 타는 중이에요. 달팽이 인생 가장 빠른 날이래요.' },
    { zone: 'river', image: 'sandwich-float', x: 500, y: 253, size: 20, caption: '배에서 떨어진 샌드위치를 햄스터가 뜰채로 건졌는데, 아래서 받쳐 주던 거북까지 같이 올라왔어요. 샌드위치가 두 배로 무거워졌어요.' },
    { zone: 'river', image: 'mail-drift', x: 358, y: 276, size: 20, caption: '스치는 배끼리 생쥐와 여우가 편지를 주고받으려다, 손이 엇갈려 서로의 장갑만 쥐었어요. 편지는 내일 다시 보내기로 했대요.' },
    { zone: 'river', image: 'bubble-porthole', x: 578, y: 248, size: 24.4, caption: '물고기가 큰 비눗방울 너머로 너구리 코를 보더니 볼을 빵빵하게 부풀려요. 너구리도 지지 않고 볼을 부풀려서 둘 다 복어가 됐어요.' },
    { zone: 'river', image: 'paddle-spoons', x: 548, y: 261, size: 20, caption: '아기 비버가 국자로 노를 젓자, 옆의 요리사 오리가 진짜 노를 들고 국을 저으려 해요. 오늘 저녁 국은 강물 맛이 날지도 몰라요.' },
    { zone: 'hill', image: 'blanket-fold', x: 574, y: 102, size: 20, caption: '다람쥐 둘이 돗자리를 착착 접는데, 접힌 사이에서 막 깬 햄스터가 하품을 해요. 돗자리 이불이 너무 포근했나 봐요.' },
    { zone: 'hill', image: 'cherry-pips', x: 432, y: 75, size: 20, caption: '소풍 온 거북이 체리씨를 퉤 뱉자, 작은 오리가 바구니로 야구공처럼 척 받아요. 관중석 꽃잎들이 박수를 치듯 흩날려요.' },
    { zone: 'hill', image: 'thermos-cup', x: 504, y: 154, size: 26, caption: '사슴이 보온병 뚜껑에 차를 따르려는데, 생쥐가 이미 그 안에 앉아 목욕솔을 들고 있어요. 차 대신 온천을 주문한 손님이에요.' },
    { zone: 'hill', image: 'bento-checkers', x: 560, y: 370, size: 20, caption: '두더지와 비버가 까만 콩, 하얀 콩으로 바둑을 둬요. 그 사이 병아리가 말을 하나씩 먹고 있어서 판이 점점 비어 가요.' },
    { zone: 'hill', image: 'petal-book', x: 572, y: 172, size: 20, caption: '책 읽던 토끼가 꽃잎 책갈피를 떼려는데, 그건 접힌 분홍 나비였어요. 나비가 날개를 펴자 책장이 저절로 넘어가요.' },
    { zone: 'hill', image: 'lunch-nest', x: 367, y: 77, size: 20, caption: '참새가 소풍 국수 그릇을 둥지로 골랐어요. 다람쥐가 삶은 달걀을 살며시 넣어 주며 "입주 선물이에요" 하고 웃어요.' },
  ],
  zones: [
    {
      id: 'dock', name: '나루터',
      objects: [
        { art: 'animals/oar-duck', x: 178, y: 222, size: 29 },
        { art: 'animals/petal-fare-mole', x: 118, y: 236, size: 29 },
        { art: 'animals/big-float-piglet', x: 96, y: 302, size: 33 },
        { art: 'props/oar-rack', x: 26, y: 264, size: 22 },
        { art: 'props/moored-boat', x: 255, y: 252, size: 18 },
        { art: 'props/fare-box', x: 84, y: 243, size: 13 },
      ],
      events: [
        { image: 'petal-shower', layout: { x: 125, y: 156, size: 24 },
          caption: '벚꽃 가지 아래를 지나는데 바람이 휙! 꽃잎이 한꺼번에 쏟아졌어요. 입을 벌리고 있던 친구는 봄을 한 입 먹었대요.' },
      ],
    },
    {
      id: 'river', name: '꽃잎 물길',
      objects: [
        { art: 'animals/captain-otter', x: 330, y: 252, size: 30 },
        { art: 'animals/spin-boat-frog', x: 432, y: 252, size: 30 },
        { art: 'animals/petal-sail-mouse', x: 98, y: 122, size: 22 },
      ],
      events: [
        { image: 'bridge-handoff', layout: { x: 285, y: 160, size: 26 },
          caption: '다리 위에서 도시락을 줄에 매달아 내려 줘요. 줄이 한 뼘 짧아서 도시락이 배 바로 위에서 대롱대롱, 배는 계속 지나가요.' },
        { image: 'wrong-shore', layout: { x: 520, y: 244, size: 26 },
          caption: '강 가운데서 배 둘이 콩. “먼저 가세요.” “아니에요, 먼저 가세요.” 인사가 길어지는 동안 둘 다 같은 쪽으로 떠내려가요.' },
      ],
    },
    {
      id: 'hill', name: '벚꽃 언덕',
      objects: [
        { art: 'animals/lunchbox-squirrel', x: 420, y: 122, size: 24 },
        { art: 'animals/sneeze-rabbit', x: 490, y: 106, size: 23 },
        { art: 'animals/mat-hedgehog', x: 560, y: 142, size: 25 },
      ],
      events: [],
    },
  ],
  hides: [
    [75, 205], [150, 205], [204, 240], [140, 268], [60, 278], [30, 302], [70, 332], [122, 332], [150, 306],
    [174, 359], [215, 142], [300, 120], [345, 132], [329, 104], [372, 142], [455, 152], [472, 92],
    [522, 132], [580, 112], [431, 166], [510, 176], [250, 80], [291, 88], [20, 170], [40, 152],
    [300, 332], [340, 312], [374, 354], [530, 322], [560, 362], [382, 392],
  ],
  mySpot: {
    blanket: { art: 'props/picnic-blanket', x: 455, y: 362, size: 26 },
    propSlots: [[425, 350], [488, 350], [432, 378], [480, 378]],
    guestSlots: [[440, 345], [462, 347], [490, 372]],
    guestScale: .8, hides: [[456, 368]],
    propSize: { 'paper-boat': 15, 'blossom-umbrella': 17, 'petal-lunchbox': 13 },
  },
  labels: {
    'props/dango-cart': '경단 꼬치 수레', 'props/bridge-lantern': '다리 옆 등', 'props/blossom-sapling': '어린 벚나무 화분', 'props/fishing-stool': '낚시 의자',
    'props/hanami-tray': '꽃놀이 다과 쟁반', 'props/petal-broom': '꽃잎 빗자루와 쓰레받기', 'props/mooring-post': '배 매는 말뚝', 'props/paper-lantern-stack': '종이 등 더미',
    'animals/oar-duck': '사공 오리', 'animals/petal-fare-mole': '뱃삯 두더지', 'animals/big-float-piglet': '튜브 아기 돼지',
    'animals/captain-otter': '해달 선장', 'animals/spin-boat-frog': '빙글 배 개구리', 'animals/petal-sail-mouse': '꽃잎 돛 생쥐',
    'animals/lunchbox-squirrel': '도시락 다람쥐', 'animals/sneeze-rabbit': '재채기 토끼', 'animals/mat-hedgehog': '돗자리 고슴도치',
    'props/oar-rack': '노 걸이', 'props/moored-boat': '매어 둔 작은 배', 'props/fare-box': '꽃잎 뱃삯 상자',
    'props/paper-boat': '무당벌레 종이배', 'props/blossom-umbrella': '벚꽃 종이우산', 'props/petal-lunchbox': '꽃잎 도시락',
    'props/picnic-blanket': '내 강변 돗자리',
  },
  requests: [
    {
      id: 'oar-crew', title: '노 젓는 선원 모으기', from: '사공 오리',
      text: '노를 나눠 줬는데 다들 반대로 젓고 있어요! 나루터의 우리 셋을 찾아 주세요. 같이 배를 탈 손님 셋도요.',
      fixed: ['oar-duck', 'petal-fare-mole', 'big-float-piglet'], guests: 3, gift: 'props/paper-boat',
      thanks: '출발! …그런데 왜 배가 뒤로 가죠? 아, 제가 노를 거꾸로 들었네요.',
    },
    {
      id: 'petal-fog', title: '꽃잎에 가린 배', from: '해달 선장',
      text: '꽃잎이 망원경을 덮어서 하나도 안 보여요. 강 위의 우리 배 셋과, 다리에서 길을 알려 줄 손님 셋을 찾아 주세요.',
      fixed: ['captain-otter', 'spin-boat-frog', 'petal-sail-mouse'], guests: 3, gift: 'props/blossom-umbrella',
      thanks: '다 찾았다! 꽃잎을 털었더니 망원경 속에 무당벌레가 손을 흔들고 있었어요.',
    },
    {
      id: 'blossom-lunch', title: '벚꽃 아래 도시락', from: '도시락 다람쥐',
      text: '도시락이 무사히 건너왔어요! 자리를 펴는 우리 셋과, 같이 먹을 손님 셋을 찾아 주실래요?',
      fixed: ['lunchbox-squirrel', 'sneeze-rabbit', 'mat-hedgehog'], guests: 3, gift: 'props/petal-lunchbox',
      thanks: '잘 먹겠습니다! 그런데 도시락 뚜껑에 타고 온 개구리 손님 몫도 있어야겠네요.',
    },
  ],
  clues: {
    'oar-duck': '밀짚모자를 쓴 오리가 노를 높이 들었어요. 넓은 노 날이 하늘을 향해 있어요.',
    'petal-fare-mole': '작은 나무 상자 앞에 앉은 두더지예요. 앞발에 동전 대신 벚꽃잎을 쥐었어요.',
    'big-float-piglet': '노란 오리 튜브를 낀 아기 돼지예요. 튜브가 너무 커서 발이 땅에서 떴어요.',
    'captain-otter': '선장 모자를 쓰고 작은 배에 탄 해달이에요. 망원경 끝에 꽃잎이 꽉 찼어요.',
    'spin-boat-frog': '작은 배에서 노 두 개를 반대로 젓는 개구리예요. 눈이 빙글빙글 돌아요.',
    'petal-sail-mouse': '아주 작은 배에 큰 벚꽃잎 한 장을 돛으로 단 생쥐예요.',
    'lunchbox-squirrel': '3단 도시락을 펼친 다람쥐예요. 맨 위 뚜껑에 작은 개구리가 앉아 있어요.',
    'sneeze-rabbit': '코끝에 꽃잎이 붙은 토끼예요. 두 앞발을 들고 눈을 질끈 감았어요.',
    'mat-hedgehog': '등에 돗자리를 망토처럼 붙인 고슴도치예요. 가시에 돗자리가 걸렸어요.',
  },
  voices: {
    'oar-duck': '노는 이렇게 잡고, 이렇게 저으면… 어머, 왜 하늘이 저어지죠?',
    'petal-fare-mole': '뱃삯은 꽃잎 한 장이에요. 오늘 벌써 부자가 됐어요. 바람만 안 불면요.',
    'big-float-piglet': '튜브를 꼈더니 물에 들어가기 전부터 떠 있어요! 이대로 소풍 끝까지 갈래요.',
    'captain-otter': '저 앞에 분홍 구름이 보인다! …망원경을 내렸더니 그냥 꽃잎이었군.',
    'spin-boat-frog': '벌써 강을 열두 바퀴 돌았어요. 거리는 한 발짝도 안 움직였지만요.',
    'petal-sail-mouse': '바람아, 조금만 살살! 이 돛은 한 장뿐이라 날아가면 내일은 노 저어야 해요.',
    'lunchbox-squirrel': '1단 김밥, 2단 과일, 3단은… 뚜껑에서 누가 손을 흔드네요?',
    'sneeze-rabbit': '에, 에… 에… 지금 재채기하면 꽃잎이 다 날아가요. 참는 중이에요. 에…',
    'mat-hedgehog': '돗자리를 펴려고 했는데 돗자리가 저를 입었어요. 그래도 따뜻해요.',
  },
  propLines: {
    'dango-cart': '경단 하나에 꽃잎이 내려앉아 볼터치가 됐어요. 그 꼬치가 제일 먼저 팔렸대요.',
    'bridge-lantern': '등 지붕에 꽃잎이 소복이 쌓였어요. 불을 켜면 다리까지 분홍빛이 돌아요.',
    'blossom-sapling': '꽃이 딱 한 송이 피었어요. 그 한 송이가 온 힘을 다해 활짝이에요.',
    'fishing-stool': '낚싯줄이 의자 다리에 리본처럼 감겼어요. 오늘 낚은 건 의자뿐이에요.',
    'hanami-tray': '찻잔 속에 꽃잎 한 장이 배처럼 떠 있어요. 항해가 끝나면 마실 거예요.',
    'petal-broom': '꽃잎을 쓸어 담으면 쓰레받기에서 도로 날아가요. 오늘 청소는 끝이 없어요.',
    'mooring-post': '배 매는 밧줄을 리본 매듭으로 묶었어요. 매어 둔 배가 선물처럼 보여요.',
    'paper-lantern-stack': '등 하나에 꽃잎 두 장이 붙어 눈썹이 됐어요. 깜짝 놀란 얼굴이에요.',
    'oar-rack': '노 넷이 나란히 걸려 있어요. 한 개만 거꾸로네요. 누가 썼는지 다들 짐작하는 눈치예요.',
    'moored-boat': '빈 배 안에 도시락 바구니와 오리 인형이 쌔근쌔근. 배도 같이 조는지 살짝살짝 흔들려요.',
    'fare-box': '뱃삯 상자가 꽃잎으로 넘쳐요. 동전은 한 닢도 없지만 냄새는 제일 좋은 금고예요.',
    'paper-boat': '무당벌레 선장이 돛 위에서 경례해요. 이 배는 빗물 웅덩이까지 항해할 수 있대요.',
    'blossom-umbrella': '펼치면 꽃잎이 소복이 쌓여요. 비를 막는 우산이 아니라 꽃잎을 모으는 우산이에요.',
    'petal-lunchbox': '김밥 하나가 꽃잎 이불을 덮고 낮잠 중이에요. 깨우면 미안하니 다른 것부터 먹어요.',
    'picnic-blanket': '강물 소리가 들리는 둑 위의 돗자리예요. 함께 배를 탄 친구와 선물을 여기로 초대할 수 있어요.',
  },
  guestLines: {
    rabbit: '초록 조끼 주머니에 꽃잎이 가득 들어왔어요. 털어도 털어도 계속 나와서 이제 그냥 꽃잎 주머니예요.',
    fox: '빨간 목도리를 강물에 비춰 보는데 꽃잎이 자꾸 무늬를 바꿔 줘요. 오늘만 꽃무늬 목도리예요.',
    hedgehog: '가시마다 꽃잎이 하나씩 꽂혔어요. 걸어 다니는 벚나무라고 불러 주세요.',
    otter: '물고기를 잡으려다 꽃잎만 한 움큼 잡았어요. 물고기보다 가볍고 냄새가 좋아요.',
    badger: '배 셋이 나란히 지나가는 사진을 찍었어요. 찍고 보니 셋 다 반대로 노를 젓고 있네요.',
    squirrel: '강물을 분홍으로 칠했다가 지웠어요. 물은 하늘색인데 자꾸 분홍으로 보여서요.',
    frog: '왕관에 꽃잎이 내려앉아서 꽃 왕관이 됐어요. 오늘은 봄의 왕자님이에요.',
    owl: '나루터에서 책을 읽으려는데 책장마다 꽃잎 책갈피가 저절로 끼워져요.',
    mouse: '꽃잎 돛이 찢어진 친구를 위해 바늘을 챙겨 왔어요. 꽃잎을 꿰매는 건 처음이에요.',
    lanterncat: '뱃길이 어두워지면 켜려고 등불을 챙겼어요. 아직 아침이라 꽃잎만 담아 다녀요.',
  },
});

addLocalScenes(stagePacks['blossom-river'].zones, stagePacks['blossom-river'].voices, stagePacks['blossom-river'].labels, {
  "dock": [
    ["animals/buoy-belt", 116, 353, 30.1, "둥근 부표 비버", "부표를 허리에 끼웠더니 발이 땅에 안 닿아요. 그래도 동동 구르면 앞으로 가요!"],
    ["animals/shell-trumpet", 226, 385, 30.2, "조개나팔 오리", "조개나팔을 거꾸로 불었더니 소리 대신 콧등이 간지러워요. 에취!"],
    ["animals/rope-wig", 133, 241, 27.3, "꼬인 뱃줄 양", "꼬인 뱃줄을 얹어 봤는데 제 곱슬머리랑 똑같죠? 가르마도 탔어요."],
    ["animals/fare-purse", 188, 385, 30.2, "조개 지갑 도롱뇽", "뱃삯을 꺼내려고 조개 지갑을 열었는데요, 제 손가락이 먼저 물렸어요."],
    ["animals/boarding-stool", 218, 266, 28.5, "승선 발판 햄스터", "발판이 왜 안 들리지? 아, 제가 밟고 있었네요."],
    ["animals/bow-brush", 188, 231, 26.6, "배 닦는 솔로 자기 물총새", "배 닦는 솔이 너무 부드러워서요. 꼬리깃도 슬쩍 윤을 냈어요."],
    ["animals/fog-horn", 209, 389, 28.9, "고동 조랑말", "고동을 힘껏 불었더니 제 귀가 먼저 납작해졌어요. 배는 들었겠죠?"],
    ["animals/rubber-ring", 139, 365, 29.9, "오리 튜브 거북", "오리 튜브를 등껍질에 씌웠어요. 이제 저도 물에 뜨는 거북이에요!"],
    ["animals/dock-peg", 179, 253, 26.2, "매듭 말뚝 족제비", "말뚝이 안 뽑혀서 힘을 줬더니 제 몸만 용수철처럼 휘었어요."],
    ["animals/oar-cover", 282, 365, 28.9, "노 덮개 라쿤", "노 덮개를 장갑처럼 껴 봤어요. 선장님께 경례! 손이 좀 길어 보이죠?"]
  ],
  "river": [
    ["animals/petal-scoop", 213, 246, 23.6, "뜰채 사슴", "꽃잎을 건졌더니 제 귀에도 한 장 붙었어요. 이건 그냥 둘래요."],
    ["animals/reed-pennant", 206, 195, 23.6, "갈대 깃발 개구리", "갈대 깃발을 흔들 때마다 솜털이 날려서 코가 간질간질해요."],
    ["animals/boat-bailer", 452, 286, 26.7, "쪽배 물 두더지", "배에 들어온 물을 달걀컵으로 퍼내는 중이에요. 벌써 세 컵이나 퍼냈다고요!"],
    ["animals/leaf-anchor", 237, 167, 22.7, "잎 닻 들쥐", "잎 닻을 내렸는데 가라앉지는 않고 자꾸 위로 날아가요."],
    ["animals/spray-visor", 253, 130, 22.2, "물보라 펭귄", "물보라가 튈 땐 수련잎 모자가 최고예요. 챙이 넓어서 발까지 가려져요."],
    ["animals/paddle-reflection", 231, 151, 23.0, "반짝이는 노 너구리", "노에 비친 제 코에 뭐가 묻은 것 같아서요. 닦고 또 닦는 중이에요."],
    ["animals/float-signal", 149, 219, 24.2, "흰 손수건 신호 오소리", "손수건으로 신호를 보내다가 매듭에 제 턱을 맞았어요. 신호는 잘 갔을까요?"],
    ["animals/boat-seat", 222, 181, 23.2, "긴 방석 족제비", "긴 방석을 반으로 접었더니 선장석이 됐어요. 이제 강 끝까지 다 보여요."],
    ["animals/wake-whistle", 288, 222, 24.5, "갈대 물피리 물개", "갈대 피리를 불면 수염마다 물방울이 맺혀요. 소리보다 그게 더 예뻐요."],
    ["animals/cork-captain", 378, 195, 22.2, "커다란 코르크 마개 위 병아리", "코르크 배의 선장이에요. 노가 없어서 날개로 젓고 있어요."]
  ],
  "hill": [
    ["animals/napkin-parasol", 517, 91, 18.7, "도시락 냅킨 생쥐", "냅킨 양산을 폈어요. 꽃잎 소나기는 못 막아도 기분은 내야죠."],
    ["animals/tea-petal", 471, 80, 18.7, "찻잔 위 다람쥐", "찻잔에 뜬 꽃잎을 후 불었더니 건너편으로 갔어요. 돌아오면 또 불 거예요."],
    ["animals/riceball-cheek", 590, 125, 18.8, "주먹밥 햄스터", "주먹밥이 커요, 제 볼이 커요? 양손으로 재 봐도 모르겠어요."],
    ["animals/hill-seat", 322, 82, 18.8, "접은 돗자리 오리", "돗자리를 베고 누웠는데 끝이 스르륵 풀려서 발이 번쩍 들렸어요."],
    ["animals/bloom-loupe", 486, 138, 19.9, "꽃망울 고양이", "돋보기로 꽃망울을 봤더니 한쪽 눈이 온통 분홍이에요."],
    ["animals/bento-fork", 509, 70, 19.4, "도시락 포크 고슴도치", "포크를 어디 뒀더라... 아, 등 가시 사이에 꽂혀 있었네요."],
    ["animals/picnic-cloche", 410, 91, 18.7, "접시 덮개 흰담비", "덮개 안에 뭐가 있는지 궁금해서요. 코부터 살짝 넣어 보는 중이에요."],
    ["animals/hill-fan", 450, 111, 20.8, "벚꽃 부채 당나귀", "벚꽃 부채로 부쳤더니 꽃잎은 그대로고 제 앞머리만 날려요."],
    ["animals/petal-press", 575, 125, 19.4, "꽃잎 아기 곰", "꽃잎을 끼워서 책을 꼭 닫았는데 귀끝이 끼었어요. 아야."],
    ["animals/rind-smile", 449, 76, 18.7, "오렌지 껍질 거위", "오렌지 껍질을 부리 밑에 대 봤어요. 어때요, 활짝 웃는 것 같죠?"]
  ]
});

replaceStageVisitors(stagePacks['blossom-river'], {
  'dock': [
    ["dock", "cherry-scooter", 72, 271, "dumpling-scope", 71, 239, 25, "경단 망원경 너구리", "경단 구멍으로 보니까 강이 딱 한 입 크기예요."],
    ["dock", "applauding-beaver", 126, 295, "pebble-slipper", 108, 263, 26, "돌 신발 오리", "돌을 주웠는데 주머니가 없어서요. 걸을 때마다 도각도각해요."],
    ["dock", "daisy-sniff", 128, 203, "petal-beard", 130, 212, 24, "꽃잎 수염 물범", "한 장만 더 붙이면 선장님 수염이랑 똑같겠죠?"],
    ["dock", "tablecloth-ghost", 145, 258, "mat-roll", 141, 255, 25, "돌돌 돗자리 양", "분명히 펴고 있었는데 왜 제 발부터 싸이는 걸까요?"],
    ["dock", "kerchief-giggle", 172, 207, "reed-straw", 163, 237, 25, "갈대 빨대 기린", "목이랑 빨대 중에 어느 쪽이 더 긴지 재고 있어요."],
    ["dock", "cake-face", 65, 305, "knot-tail", 75, 319, 26, "꼬리 매듭 원숭이", "배는 아직 안 묶었는데 제 꼬리는 단단히 묶였어요."],
    ["dock", "jam-salute", 140, 191, "lunch-lid", 169, 198, 24, "도시락 배 비버", "도시락 뚜껑 배에 반찬부터 태울까요?"],
    ["river", "scarf-dream", 208, 157, "cherry-earring", 194, 196, 23, "체리 귀걸이 염소", "고개를 돌릴 때마다 귀에서 간식 냄새가 나요."],
    ["dock", "scarecrow-pretend", 136, 319, "ripple-hoop", 141, 316, 26, "물결 지휘자 펭귄", "물결이 이렇게 동그랬어요. 제 날개 끝을 보세요!"]
  ],
  'river': [
    ["river", "saucer-bow", 254, 145, "pocket-paddle", 209, 170, 22, "주머니 노 돼지", "큰 노를 놓고 와도 괜찮아요. 주머니에 한 자루 더 있어요."],
    ["river", "dish-hedgehog", 278, 119, "sandal-ferry", 256, 147, 21, "나막신 선장 두더지", "꽃잎 손님, 어느 나루에서 내리실래요?"],
    ["river", "tea-fox", 293, 129, "cork-tower", 275, 133, 20, "마개 탑 강아지", "코끝이 간질간질해도 마개 하나만 더 올릴래요."],
    ["river", "sideways-book", 320, 108, "twig-baton", 310, 107, 20, "꽃가지 지휘자 판다", "바람아, 제 꽃가지가 내려가면 살살 불어 주세요."],
    ["river", "apron-yawn", 322, 93, "bento-bridge", 341, 83, 18, "주먹밥 다리 햄스터", "주먹밥 사이 다리예요. 건너기 전에 한입 먹어도 될까요?"],
    ["hill", "barrow-nap", 394, 92, "bell-bib", 389, 102, 20, "방울 조끼 코알라", "가만히 있으면 되는데 방울 소리가 자꾸 궁금해요."],
    ["hill", "berry-offer", 466, 145, "petal-stencil", 466, 129, 20, "꽃잎 액자 사슴", "여기 서 보세요. 누구든 벚꽃 한 송이가 돼요."]
  ],
  'hill': [
    ["river", "butterfly-kitten", 364, 351, "bean-crew", 383, 319, 29, "콩깍지 선장 기니피그", "콩 선원 여러분, 꼬투리호가 곧 출발해요!"],
    ["river", "bow-robin", 371, 379, "cup-stack", 372, 374, 30, "찻잔 탑 알파카", "턱을 잠깐 올렸는데 잔들이 제 키랑 꼭 맞아요."],
    ["river", "bubble-blower", 408, 314, "wind-sleeve", 404, 343, 29, "바람 소매 라쿤", "이쪽 팔만 힘이 세 보이죠? 소매에 바람이 들었어요."],
    ["hill", "hammock-stand-nap", 460, 318, "reed-flute", 431, 354, 30, "갈대 피리 하마", "한 소절만 더 불게요. 코에 붙은 꽃잎이 먼저 떨리네요."],
    ["hill", "encore-bouquet", 523, 308, "spring-flag", 457, 318, 28, "손수건 깃발 당나귀", "노에 손수건을 달았더니 바람이 먼저 인사해요."],
    ["hill", "dough-knead", 531, 339, "snack-compass", 478, 370, 30, "과자 나침반 말", "과자 나침반이 자꾸 도시락 쪽을 가리켜요."],
    ["hill", "knitting-mouse", 539, 357, "basket-latch", 510, 341, 29, "바구니 걸쇠 병아리", "바구니한테 인사했더니 제 소매도 따라왔어요."],
    ["hill", "cream-whisk", 545, 342, "sakura-fan", 535, 352, 27, "꽃잎 부채 코끼리", "귀 하나 부치는 데 꽃잎 한 장이면 충분할까요?"],
    ["hill", "cupcake-mole", 566, 348, "ribbon-wave", 575, 327, 28, "물결 리본 카피바라", "강물 따라 리본도 살랑살랑, 저도 살랑살랑해요."]
  ]
});

// R66: 뱃놀이에 남은 피크닉 빌림 얼굴 25명을 벚꽃 강변 고유 구경꾼으로 바꾼다(발 위치는 GPT 미리보기 검수값).
replaceStageVisitors(stagePacks['blossom-river'], {
  'dock': [
    ["dock", "route-pointer", 96, 332, "bento-angler", 104, 240, 23, "도시락 낚시 비버", "노 끝에 도시락을 매달았더니 물고기 말고 제 배가 먼저 낚였어요."],
    ["dock", "rose-postmouse", 30, 161, "queasy-scarf", 42, 188, 21, "뱃멀미 강아지", "배는 아직 출발도 안 했는데요… 물결만 봐도 울렁거려요."],
    ["dock", "tea-sniffer", 114, 181, "mirror-bow", 102, 209, 22, "손거울 인사 알파카", "물에 비친 저한테 인사했더니 거울 속 저도 꼬박꼬박 따라 해요."],
    ["dock", "back-stretch", 20, 295, "counted-dango", 36, 285, 25, "경단 세는 햄스터", "하나, 둘, 셋… 넷은 어디 갔죠? 입안이 왜 이렇게 달콤하죠?"],
    ["dock", "needle-thread", 164, 345, "petal-cheer", 182, 320, 27, "꽃잎 배 응원 수달", "작은 꽃잎 배야, 힘내! 손가락 두 개로 열심히 응원하는 중이에요."],
    ["dock", "orange-peel", 66, 288, "brim-pile", 90, 268, 25, "꽃잎 모자 사슴", "모자가 좀 무거운 것 같은데… 한 송이만 더 얹어도 괜찮겠죠?"],
    ["dock", "butterfly-paw", 54, 164, "anchor-biscuit", 58, 173, 20, "닻 비스킷 오리", "닻을 내렸는데 끝이 없어졌어요. 바삭한 맛이 났던 것 같기도 해요."],
    ["dock", "flag-wave", 45, 290, "thermos-drum", 130, 269, 25, "보온병 북 판다", "빈 보온병이 제일 좋은 북이에요. 뚜껑은 심벌즈고요!"]
  ],
  'river': [
    ["river", "shy-napkin", 379, 151, "ticket-fanboat", 381, 150, 19, "뱃표 종이배 펭귄", "뱃표를 접었더니 배가 됐어요. 이걸 타고 가도 되나요?"],
    ["river", "napkin-rabbit", 387, 369, "sleeve-buoy", 407, 370, 29, "한 팔 구명환 하마", "구명환에 팔이 하나만 들어가요. 그래도 안전은 반쯤 챙겼어요."],
    ["river", "hamper-cat", 245, 89, "wake-rake", 263, 136, 19, "물결 빗질 양", "가슴털에 물결무늬를 빗었어요. 오늘은 저도 강물 무늬예요."],
    ["river", "icing-taste", 281, 340, "chopstick-mast", 310, 346, 28, "주먹밥 돛배 고양이", "젓가락 돛대에 김 돛을 달았어요. 출항 전에 딱 한 입만…"],
    ["river", "florist-otter", 348, 321, "boat-bell", 326, 300, 26, "승선 종 코끼리", "땡땡! 배 떠나요! …제 귀가 제일 먼저 깜짝 놀랐어요."],
    ["river", "fork-juggle", 325, 126, "rice-petals", 321, 126, 18, "밥알 꽃잎 염소", "모자에 벚꽃잎을 붙였는데 왜 고소한 냄새가 날까요?"],
    ["river", "clap-squirrels", 295, 91, "pouch-passenger", 283, 114, 18, "나무 오리 승객 캥거루", "이 손님은 뱃표가 없어요. 대신 꼭 안아 주기로 했어요."],
    ["river", "map-reader", 353, 375, "lemon-porthole", 431, 325, 27, "레몬 창문 라쿤", "레몬 창문으로 보면 강이 새콤해 보여요. 눈은 좀 따가워요."]
  ],
  'hill': [
    ["hill", "carrot-magician", 586, 102, "wave-stitch", 554, 119, 18, "물결 수놓는 고슴도치", "물결을 수놓다가 소매까지 꿰맸어요. 이제 손수건이랑 한 몸이에요."],
    ["hill", "stage-bow", 522, 178, "towel-twist", 482, 155, 20, "수건 사탕 원숭이", "물기를 짜다 보니 사탕 포장지가 됐어요. 속은 비었지만요."],
    ["hill", "cherry-earrings", 420, 75, "folding-seat", 430, 94, 17, "의자 양보 기니피그", "의자 다리가 힘들어 보여서요. 오늘은 의자가 앉는 날이에요."],
    ["hill", "page-turn", 525, 117, "boat-kazoo", 514, 109, 18, "배 카주 말", "뿌우— 볼이 풍선 같다고요? 배를 띄우려면 이 정도는 불어야 해요."],
    ["hill", "pear-polish", 582, 180, "knot-cardigan", 575, 156, 20, "뱃줄 단추 당나귀", "단추가 떨어져서 뱃줄로 묶었어요. 이제 강바람에도 안 풀려요."],
    ["hill", "berry-spines", 420, 182, "cherry-pincer", 431, 150, 19, "꽃잎 집게 두더지", "꽃잎 한 장이면 도시락도 봄이 돼요. 살살, 살살."],
    ["hill", "spoon-cheer", 585, 139, "slip-knot", 587, 144, 19, "선원 매듭 웜뱃", "선원 매듭을 배웠어요. 그런데 이제 신발을 못 벗어요."],
    ["hill", "audience-granny", 385, 71, "tiny-regatta", 375, 93, 17, "호두배 경주 코알라", "호두배 두 척, 준비… 코로 출발 신호! 흥!"],
    ["hill", "fiddler", 516, 154, "sakura-sieve", 537, 141, 19, "뜰채 귀 토끼", "꽃잎을 건지려다 제 귀까지 같이 건졌어요."]
  ]
});
