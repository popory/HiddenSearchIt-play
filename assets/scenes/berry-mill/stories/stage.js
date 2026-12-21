'use strict';

// 딸기 풍차의 잼 축제. 도면은 600×400이고 좌표는 각 그림의 발끝을 가리킨다.
(() => {
  const zones = [
    { id: 'field', name: '딸기밭과 수확길', objects: [], events: [] },
    { id: 'kitchen', name: '풍차 앞 잼 부엌', objects: [], events: [] },
    { id: 'party', name: '한 병 음악회', objects: [], events: [] }
  ];
  const labels = {}, clues = {}, voices = {}, sharedArt = [];
  const friends = [
    ['berry-bunny', '왕딸기 토끼', '밀짚모자 아래로 귀가 쫑긋! 양팔로 딸기 한 알을 끌어안았어요.', '오늘은 한 알만 따라고 하셨잖아요. 이걸로 한 달은 먹겠죠?'],
    ['basket-chip', '바구니 다람쥐', '줄무늬 꼬리에 빈 바구니를 모자처럼 썼어요.', '머리에 쏙 맞아서 뒤집어썼더니 담을 데가 없네요.'],
    ['cart-duck', '수레 오리', '초록 잎 모자를 쓰고 딸기 수레를 끌어요.', '오르막에서는 저를 좀 밀어 주세요. 내리막에서는 저부터 잡아 주세요!'],
    ['jam-bear', '한입 요리사 곰', '하얀 요리 모자에 빨간 목수건을 매고 잼을 맛봐요.', '딱 한 숟갈만 더 먹으면 몇 숟갈 먹었는지 기억날 것 같아요.'],
    ['jar-kitten', '유리병 고양이', '투명한 유리병 속에 분홍 귀 두 개가 보여요.', '안에서 야옹 했더니 세 마리가 대답했어요!'],
    ['ladle-hog', '국자 고슴도치', '등에 딸기를 꽂고 커다란 국자를 들었어요.', '등에 달린 건 전부 시식용이에요. 맨 위에 건 제가 안 닿거든요.'],
    ['cake-fox', '케이크 여우', '초록 원피스를 입고 케이크 접시를 날라요. 딸기 하나가 뚝!', '딸기는 한 알 더 얹었는데 왜 자꾸 한 알이 모자랄까요?'],
    ['bow-lamb', '리본 양', '머리의 큰 리본과 잼병 뚜껑이 똑같은 빨간 체크무늬예요.', '손님이 저까지 포장해 달래요. 저는 리본만 빌려드릴게요.'],
    ['horn-mouse', '나팔 생쥐', '파란 조끼를 입고 금빛 나팔을 불어요. 나팔 끝이 새빨개요.', '도, 레, 미, …딸기! 오늘은 네 번째 음이 달콤하네요.']
  ];
  for (const [id, label, clue, line] of friends) {
    labels['animals/' + id] = label;
    clues[id] = clue;
    voices[id] = line;
  }
  const requests = [
    ['pick', '한 알만 따 오랬더니', '수레 오리', '바구니보다 큰 딸기가 났어요! 수확하러 간 우리 셋과 수레를 밀 손님 셋을 찾아 주세요.', 'berry-cart', '영차! 풍차까지 굴러왔어요. 그런데 이걸 담을 냄비가 있을까요?'],
    ['simmer', '잼 한 병과 야옹 한 병', '요리사 곰', '딸기가 보글보글 끓는데 빈 병에서 야옹 소리가 나요. 부엌 친구 셋과 뚜껑을 찾을 손님 셋을 불러 주세요.', 'ribbon-jam', '고양이는 쏙 빼냈어요. 이제 마지막 딸기 한 알만 무대의 케이크에 올리면 돼요!'],
    ['fanfare', '팡파르가 안 들려요', '리본 양', '케이크에서 딸기 한 알이 사라지자 나팔이 조용해졌어요. 축제를 준비한 셋과 첫 손님 셋을 찾아 주세요.', 'cake-table', '뽕! 나팔에서 날아온 딸기가 케이크 꼭대기에 착지했어요. 자, 한 조각씩 드세요!']
  ].map(([id, title, from, text, gift, thanks], i) => ({
    id, title, from, text, gift: 'props/' + gift, thanks, guests: 3,
    fixed: friends.slice(i * 3, i * 3 + 3).map(row => row[0])
  }));

  const props = {
    'chick-basket': '병아리 바구니', 'copper-pot': '구리 잼 냄비', 'cake-table': '축제 케이크',
    'berry-cart': '딸기 손수레', 'jar-tower': '잼병 탑', 'ribbon-jam': '리본 딸기잼'
  };
  for (const [name, label] of Object.entries(props)) labels['props/' + name] = label;
  const placements = [
    ["animals", "route-pointer", 36, 40, 13],
    ["animals", "cherry-earrings", 102, 104, 12],
    ["animals", "berry-spines", 121, 190, 14],
    ["animals", "cherry-scooter", 165, 168, 15],
    ["animals", "orange-peel", 217, 195, 14],
    ["animals", "napkin-rabbit", 381, 149, 18],
    ["animals", "dough-knead", 259, 200, 14],
    ["animals", "fork-juggle", 372, 256, 16],
    ["animals", "milk-pour", 284, 303, 15],
    ["animals", "tea-fan", 409, 305, 15],
    ["animals", "straw-loop", 278, 365, 16],
    ["animals", "bubble-blower", 56, 296, 17],
    ["animals", "needle-thread", 200, 376, 17],
    ["animals", "harvest-rabbit", 56, 48, 16],
    ["animals", "berry-offer", 70, 59, 14],
    ["animals", "fruit-tally", 145, 59, 14],
    ["animals", "pear-picker", 160, 61, 13],
    ["animals", "apple-squirrel", 37, 166, 15],
    ["animals", "scarecrow-pretend", 57, 159, 12],
    ["animals", "basket-chip", 100, 132, 22],
    ["animals", "leaf-lens", 88, 107, 15],
    ["animals", "plum-apron", 145, 90, 16],
    ["animals", "apple-sizer", 122, 98, 15],
    ["animals", "barrow-nap", 161, 149, 14],
    ["animals", "berry-bunny", 128, 150, 25],
    ["props", "chick-basket", 143, 158, 12],
    ["stories", "giant-berry", 80, 160, 20, "한 알을 두고 왼쪽 생쥐는 하나, 오른쪽 생쥐도 하나래요. 둘이서 두 알을 들었다나요?"],
    ["props", "berry-cart", 187, 159, 18],
    ["animals", "apple-bonk", 211, 161, 16],
    ["animals", "flag-wave", 304, 137, 20],
    ["animals", "map-reader", 323, 157, 18],
    ["animals", "rose-postmouse", 289, 160, 17],
    ["animals", "fruit-paper", 422, 130, 17],
    ["animals", "bow-lamb", 477, 148, 22],
    ["props", "jar-tower", 499, 148, 15],
    ["animals", "jam-salute", 528, 153, 17],
    ["animals", "jam-doily", 551, 158, 16],
    ["stories", "blue-bow-delivery", 578, 161, 17, "파란 리본 수레가 잼 가게에 도착했어요. 여우가 숨을 돌리는 사이 토끼 제빵사는 가장 빨간 사과부터 골라요."],
    ["stories", "jar-drum", 458, 170, 18, "북을 칠 때마다 병 안에서 딸기가 폴짝! 한 곡 끝나면 잼이 되겠어요."],
    ["animals", "walnut-drummer", 496, 171, 19],
    ["animals", "fiddler", 515, 167, 23],
    ["animals", "horn-mouse", 551, 185, 24],
    ["animals", "triangle-player", 529, 176, 18],
    ["stories", "sparrow-duet", 420, 167, 18, "아기 오리의 부탁에 오소리가 세 박자를 켜고 참새가 꽥꽥꽥 흉내를 내요. 연못 쪽에서 세 목소리가 한꺼번에 대답해요."],
    ["stories", "leaf-choir", 386, 178, 20, "개구리가 마지막 곡의 박자를 세요. 들쥐들은 노래하다 코를 킁킁. 잼 가게에서 온 바구니 냄새예요!"],
    ["animals", "twig-conductor", 411, 190, 20],
    ["animals", "accordion-frog", 437, 192, 20],
    ["animals", "tuba-otter", 470, 195, 23],
    ["animals", "acorn-maraca", 492, 201, 18],
    ["animals", "stage-bow", 519, 208, 20],
    ["props", "music-stand", 372, 183, 11],
    ["animals", "cart-duck", 36, 190, 23],
    ["stories", "berry-delivery", 63, 176, 17, "딸기 한 알에 수레가 가득! 다람쥐는 밀고 생쥐는 손잡이를 꼭 쥐었어요."],
    ["animals", "orchard-bell", 101, 188, 19],
    ["stories", "cherry-porters", 146, 175, 17, "체리 운반대가 출발해요. 두 다람쥐는 잎사귀 위 무임승객을 눈치챘을까요?"],
    ["props", "fruit-crates", 169, 182, 15],
    ["stories", "orange-roll", 195, 187, 19, "풍차 앞에서 동그라미 운동회가 열렸어요. 첫 종목은 귤 굴리기! 꼭대기에 올라탄 생쥐 심판이 한 바퀴 돌 때마다 점수도 한 바퀴 빙 돌아요."],
    ["animals", "pear-polish", 222, 180, 19],
    ["props", "milk-churn", 236, 174, 13],
    ["animals", "cream-whisk", 253, 173, 20],
    ["animals", "ladle-hog", 278, 194, 25],
    ["props", "copper-pot", 311, 192, 29],
    ["animals", "jam-bear", 351, 175, 22],
    ["animals", "sugar-tongs", 353, 204, 17],
    ["animals", "cream-nozzle", 322, 217, 18],
    ["stories", "sugar-tower", 389, 215, 21, "생쥐가 각설탕을 하나 더 얹었어요. 이제 사다리를 한 칸 더 늘려야겠네요."],
    ["animals", "applauding-beaver", 417, 217, 19],
    ["animals", "ear-cup", 441, 221, 18],
    ["stories", "duck-photo", 476, 229, 18, "찰칵! 형 오리 셋이 막내를 부르는 소리에 동시에 뒤돌았어요. 가족을 찾았다는 기념사진에는 엉덩이 셋만 나왔대요."],
    ["animals", "clap-squirrels", 513, 237, 21],
    ["animals", "encore-bouquet", 546, 226, 20],
    ["animals", "leaf-program", 567, 217, 17],
    ["stories", "walking-hat", 58, 212, 16, "밀짚모자가 혼자 걸어가요. 챙 아래로 삐져나온 작은 발들을 세어 보세요."],
    ["animals", "apple-dance", 85, 218, 19],
    ["stories", "apple-scale", 115, 215, 21, "사과 하나가 생쥐 한 마리와 같은 무게래요. 저울추가 수염을 씰룩거리네요."],
    ["animals", "pear-wobble", 148, 210, 19],
    ["stories", "apple-apron-relay", 179, 222, 23, "다람쥐가 사과를 톡! 여우가 앞치마로 받아 파란 리본 수레에 실어요. 음악회 타르트에 넣을 첫 사과예요."],
    ["animals", "plum-catch", 205, 215, 20],
    ["animals", "melon-measure", 237, 214, 19],
    ["stories", "lattice-tart", 268, 229, 22, "과수원에서 온 사과가 격자무늬 타르트로 구워졌어요. 생쥐가 파란 리본을 다시 묶어요. 다음 배달지는 잼병 음악회!"],
    ["animals", "icing-taste", 301, 237, 18],
    ["animals", "jar-kitten", 343, 243, 26],
    ["props", "jar-tower", 361, 239, 16],
    ["animals", "jam-lick", 391, 246, 20],
    ["animals", "spoon-cheer", 421, 252, 21],
    ["stories", "encore-slices", 453, 265, 22, "앙코르가 끝나자 파란 리본이 풀려요. 들쥐가 지휘자에게 첫 조각을 건네요. 과수원의 사과가 모두의 간식이 됐어요."],
    ["animals", "cake-fox", 493, 267, 27],
    ["props", "cake-table", 532, 269, 30],
    ["animals", "cupcake-mole", 552, 247, 16],
    ["stories", "butterfly-model", 75, 249, 21, "초상화 모델의 코에 나비가 앉았어요. 고슴도치는 재채기를 참느라 꼼짝 못 해요."],
    ["animals", "daisy-sniff", 105, 249, 19],
    ["props", "flower-cart", 139, 248, 26],
    ["animals", "butterfly-paw", 165, 248, 18],
    ["stories", "daisy-hat", 195, 255, 21, "곰이 꾸벅꾸벅 졸 때마다 생쥐들이 모자에 데이지를 한 송이씩 더 꽂아요."],
    ["stories", "lemon-catch", 227, 251, 20, "동그라미 운동회 두 번째 종목은 레몬 받기! 토끼가 던지면 오리가 채반으로 받아요. “결승선은 풍차 앞에 빨간 실로 표시해 뒀어!”"],
    ["animals", "lemon-squeeze", 257, 256, 19],
    ["props", "lemonade", 277, 266, 13],
    ["stories", "jam-toast", 318, 277, 30, "빵보다 볼에 먼저 잼을 발랐어요. 서로 얼굴을 보더니 한 겹 더 쌓아요!"],
    ["animals", "kneeling-server", 351, 276, 20],
    ["animals", "tray-balance", 378, 277, 20],
    ["stories", "teacups", 407, 288, 21, "고슴도치의 찻잔 탑에서 한 잔이 퐁! 토끼가 두 앞발을 내밀어요."],
    ["animals", "tea-fox", 440, 295, 22],
    ["animals", "tea-sniffer", 473, 296, 21],
    ["stories", "rose-tea-pour", 513, 301, 22, "토끼가 주전자를 높이 들자 생쥐도 발판 위에서 잔을 번쩍! 장미차 한 줄기가 작은 잔에 쏙 들어가요."],
    ["animals", "saucer-bow", 536, 303, 18],
    ["stories", "leaf-carriage", 83, 282, 19, "개구리 손님이 이파리 수레에 누웠어요. 다람쥐 기사 둘이 나란히 끙차!"],
    ["animals", "race-fawn", 116, 276, 21],
    ["stories", "duck-cousins", 151, 283, 19, "사촌 오리 셋이 숟가락을 들고 다시 찰칵! “하나, 둘, 꽥!” 이번엔 초록 모자가 혼자 딴 데를 봐요. 머리 위 레몬은 아직 아무도 몰라요."],
    ["animals", "shoulder-ride", 184, 287, 24],
    ["stories", "ribbon-unravel", 223, 287, 20, "생쥐가 파란 리본을 찾았대요. 쭉 당겼더니… 토끼 제빵사의 앞치마 끈이었어요! 타르트 셋이 공중에서 “어어?”"],
    ["animals", "ribbon-tug", 255, 290, 22],
    ["props", "jam-hamper", 281, 287, 17],
    ["animals", "biscuit-dunk", 299, 309, 19],
    ["stories", "pancake-hats", 344, 311, 24, "여우가 뒤집은 팬케이크가 착! 고양이한테 꼭 맞는 따끈한 모자가 됐어요."],
    ["stories", "spoon-ride", 389, 318, 19, "바게트 배가 잼 가게에 닿았는데 내릴 사다리가 없어요. 친구가 숟가락 한쪽을 꾹 밟자 반대쪽에 선 꼬마 선장이 폴짝!"],
    ["stories", "storybook", 95, 310, 19, "여우가 배를 타고 떠나는 선장 이야기를 읽어요. 맨 뒤에서 듣던 생쥐가 속삭여요. “나도 오늘 선장이 될래!”"],
    ["animals", "book-peek", 115, 305, 19],
    ["animals", "sketching-owl", 142, 318, 23],
    ["stories", "yarn-tangle", 181, 324, 22, "빨간 결승선은 어디 갔지? 실을 매던 고슴도치 둘이 한 바퀴씩 돌아서 둘 다 실타래가 됐어요. 심판 판정은… 두 선수 공동 1등!"],
    ["animals", "knitting-mouse", 215, 320, 23],
    ["animals", "wool-winder", 242, 316, 19],
    ["stories", "noodle-tug", 276, 341, 20, "여우 둘이 국수 한 가닥을 양쪽에서 후루룩! 그릇 가운데서 코가 맞닿겠어요."],
    ["animals", "pancake-chick", 312, 340, 20],
    ["stories", "teapot-nap", 355, 347, 24, "“선장님, 다음 항구예요!” 토끼가 주전자를 들여다봐요. 숟가락에서 날아와 그늘 쉼터에 착륙한 생쥐는 벌써 뚜껑을 덮고 잠들었어요."],
    ["animals", "tea-warmer", 392, 351, 22],
    ["stories", "duck-bath", 478, 318, 17, "찻잔 욕탕에 퐁당! 아기 오리가 나오고 보니 형들이 없어요. “우리 집은 꽥, 꽥, 꽥 세 번 부르면 대답해요!”"],
    ["props", "washing-tub", 496, 282, 10],
    ["animals", "reading-badger", 133, 342, 20],
    ["animals", "page-turn", 168, 358, 21],
    ["props", "yarn-basket", 194, 354, 14],
    ["stories", "bread-boat", 227, 361, 22, "생쥐 선장이 바게트 갑판에 올라탔어요. “잼 가게 부두로!” 배를 멘 수달 둘이 발을 맞추자 빵가루가 뱃길처럼 따라와요."],
    ["animals", "tart-mouse", 254, 368, 22],
    ["animals", "cake-face", 297, 377, 25],
    ["stories", "double-conductor", 353, 378, 18, "지휘자가 둘이에요! 개구리는 잎사귀로 하나-둘, 부엉이는 나뭇가지로 하나-둘-셋. 합창단은 반씩 기울고 가운데 들쥐만 눈이 빙글빙글."],
    ["animals", "cone-earplug", 400, 373, 19]
  ];

  // 구역마다 같은 이름의 그림도 각각 지정한 자리에 놓는다.
  for (const [kind, name, x, y, size, caption] of placements) {
    const zone = zones[x < 211 ? 0 : x < 371 ? 1 : 2];
    const art = kind + '/' + name;
    if (!labels[art] && !['giant-berry', 'jam-toast', 'jar-drum'].includes(name)) sharedArt.push([art, 'picnic']);
    if (kind === 'stories') zone.events.push({ image: name, layout: { x, y, size }, caption });
    else zone.objects.push({ art, x, y, size });
  }
  for (const key of ['basket', 'crate', 'hat']) {
    for (const state of ['closed', 'open']) sharedArt.push(['touch/' + key + '-' + state, 'picnic']);
  }
  const guestPlan = {
    pick: {
      seats: [{ id: 'rabbit', x: 165, y: 78, size: 17 }, { id: 'squirrel', x: 112, y: 166, size: 19 }, { id: 'frog', x: 59, y: 268, size: 17, inside: 'basket' }],
      reserves: ['owl', 'badger', 'mouse'], sparkle: [185, 162]
    },
    simmer: {
      seats: [{ id: 'hedgehog', x: 229, y: 161, size: 17 }, { id: 'lanterncat', x: 293, y: 259, size: 17 }, { id: 'mouse', x: 245, y: 195, size: 16, inside: 'crate' }],
      reserves: ['fox', 'otter', 'rabbit'], sparkle: [306, 216]
    },
    fanfare: {
      seats: [{ id: 'badger', x: 446, y: 148, size: 18 }, { id: 'fox', x: 479, y: 340, size: 17 }, { id: 'owl', x: 450, y: 238, size: 16, inside: 'hat' }],
      reserves: ['otter', 'frog', 'squirrel'], sparkle: [549, 202]
    }
  };
  registerStage({
    id: 'berry-mill', order: 14, ready: true, backdropVersion: '?v=festival1', previewVersion: '?v=festival1', name: '딸기 풍차의 잼 축제',
    sub: '딸기밭에서 시작해 케이크 위에서 끝난 작은 음악회',
    swatch: '#dc7666', surround: '#526444', look: { animalShadow: 74, propShadow: 60 },
    groundContacts: {
      'animals/berry-bunny': [[.32, .98, .45], [.62, .95, .46]],
      'animals/cart-duck': [[.36, .98, .35], [.78, .95, .45]],
      'animals/jam-bear': [[.28, .98, .4], [.7, .97, .42]],
      'animals/horn-mouse': [[.38, .98, .41], [.61, .95, .38]],
      'props/berry-cart': [[.17, .97, .38], [.74, .88, .33]],
      'stories/giant-berry': [[.21, .94, .36], [.74, .97, .42]]
    },
    zones, requests, guestPlan, sharedArt, labels, clues, voices, hides: [], foreground: [],
    mySpot: {
      blanket: { art: 'props/picnic-blanket', x: 439, y: 348, size: 29 },
      propSlots: [[420, 327], [461, 323], [413, 362], [453, 361]],
      guestSlots: [[419, 347], [463, 345], [434, 367]], guestScale: .57,
      hides: [], preview: { width: 120, bottom: 390 },
      propSize: { 'berry-cart': 15, 'ribbon-jam': 13, 'cake-table': 17 }
    },
    effects: [
      { type: 'float', from: 'picnic', frames: ['bee-up', 'bee-down'], size: 6, spots: [[72, 77], [176, 87], [495, 94]], period: 5, drift: 8, amp: 4 },
      { type: 'float', from: 'picnic', frames: ['blue-wing', 'gold-wing'], size: 7, spots: [[44, 288], [410, 104]], period: 7, drift: 5, amp: 6 }
    ],
    celebrate: ['petal-fall-a', 'petal-fall-b'], celebrateFrom: 'garden-wedding',
    propLines: {
      'chick-basket': '제일 노란 딸기가 삐약 하고 울어요.', 'copper-pot': '톡, 토독! 거품이 터질 때마다 딸기 향기가 나요.',
      'cake-table': '맨 위에 딱 한 알만 더 올릴 자리가 있어요.', 'berry-cart': '바퀴에도 달콤한 딸기 향기가 배었어요.',
      'jar-tower': '맨 아래 병은 절대 먼저 꺼내지 마세요!', 'ribbon-jam': '뚜껑을 열면 오늘 아침 햇살까지 들어 있어요.'
    },
    guestLines: {
      rabbit: '클로버는 딸기 밑에 깔아 줄 이불이에요.', squirrel: '도토리 두 알로 수레 바퀴를 고쳤어요!', frog: '잎사귀 하나면 저도 딸기 모자 완성!',
      hedgehog: '구르기만 했는데 과일 꼬치가 됐어요.', lanterncat: '유리병 속에서 분명 야옹 소리가 났어요.', mouse: '뚜껑을 다 닫고 보니 제 꼬리가 안 빠져요!',
      badger: '딸기가 날아갈 때 찰칵! 찍었어요.', fox: '한 조각만 부탁해요. 제일 큰 한 조각이요.', owl: '팡파르 악보에 빨간 점이 하나 묻었어요.', otter: '손을 씻어도 달콤한 향이 남아요.'
    }
  });
})();
