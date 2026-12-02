'use strict';
const picnicEditor = (() => {
  const key = 'hiddenSearch.picnic.zones.v1';
  const $ = id => document.getElementById(id);
  const dialog = $('picnicEditor'), map = $('zoneMap');
  const props = {
    'garden-parasol': '찻상 파라솔', 'rose-arch': '장미 아치',
    'apple-handcart': '사과 수레', 'harvest-ladder': '수확 사다리',
    'root-bench': '나무뿌리 벤치', 'leaf-hammock': '나뭇잎 해먹',
    'flower-teahouse': '장미 찻집', 'apple-tree': '사과나무', 'hollow-oak': '참나무',
  };
  const text = (s, fallback, max) => typeof s === 'string' && s.trim() ? s.trim().slice(0, max) : fallback;
  const number = (v, min, max, fallback) => Number.isFinite(v) ? Math.min(max, Math.max(min, Math.round(v))) : fallback;
  const heightValue = (value, fallback) => Number.isFinite(value) ? Math.max(4, Math.min(120, value)) : fallback;
  const objectNames = {
    'apple-pear-basket':'사과·배 바구니', 'plum-barrow':'자두 손수레',
    'pie-box':'체크 천 파이 상자', 'honey-jars':'리본 꿀병 세 개',
    'audience-granny':'음악 듣는 할머니 토끼', 'clap-squirrels':'손뼉 치는 다람쥐 둘', 'shoulder-ride':'아빠 곰 목말 생쥐',
    'encore-bouquet':'꽃다발 숨긴 고슴도치', 'mushroom-reader':'버섯 아래 책 읽는 여우',
    'sugar-swim':'찻잔 수영 생쥐', 'cake-face':'크림 범벅 너구리', 'tablecloth-ghost':'식탁보 유령 토끼', 'honey-run':'꿀 도둑 곰',
    'apple-bonk':'사과 맞은 거북', 'scarecrow-pretend':'허수아비 흉내 너구리', 'barrow-nap':'수레에서 조는 햄스터', 'kite-tangle':'연에 감긴 토끼',
    'stump-seats':'그루터기 관객석', 'concert-sign':'음악회 안내판', 'leaf-garland':'잎·음표 가랜드',
    'stump-library':'그루터기 도서관', 'reading-cushions':'독서 방석', 'wildflower-pot':'들꽃 화분', 'sewing-tin':'바느질 깡통',
    'tea-tray-tower':'찻잔 탑', 'tea-tin-stack':'찻잎 깡통 탑', 'music-stand-wind':'바람 부는 악보대',
    'spoon-cheer':'숟가락 응원 오리', 'race-fawn':'깃발 심판 사슴', 'horn-turtle':'나팔로 듣는 거북',
    'bow-robin':'인사하는 울새', 'butterfly-kitten':'나비를 기다리는 아기 고양이',
    'orchard-sapling':'사과나무 묘목', 'trail-sign':'과수원 이정표',
    'tuba-otter':'튜바 수달', 'walnut-drummer':'호두 북 햄스터', 'cupcake-mole':'딸기 모자 두더지',
    'pancake-chick':'팬케이크 병아리', 'cherry-scooter':'체리 킥보드 다람쥐', 'accordion-frog':'잎사귀 아코디언 개구리',
    'carrot-magician':'당근 마술사 토끼', 'balloon-hedgehog':'풍선 장수 고슴도치',
    'flower-basket':'꽃바구니', 'flower-cart':'꽃수레', 'fruit-crates':'과일 상자', 'fruit-press':'착즙기',
    'jam-hamper':'잼 바구니', lemonade:'레모네이드', 'market-barrow':'장터 손수레', 'music-stand':'악보대',
    'painting-easels':'이젤', 'park-bench':'벤치', 'pastry-cart':'간식 수레', 'picnic-blanket':'돗자리', 'my-spot-picnic':'내 피크닉 돗자리', 'gift-flower-arch':'졸린 꽃 아치', 'gift-strawberry-cake':'딸기 케이크 받침', 'gift-mini-pots':'꼬마 화분 셋', 'gift-butterfly-cushion':'나비 방석', 'gift-teapot-vase':'찻주전자 꽃병', 'gift-pinwheel':'꿀벌 꽃 바람개비', 'sparkle-acorn':'금빛 도토리', 'sparkle-brooch':'데이지 브로치', 'sparkle-shell':'리본 가리비', 'sparkle-candy-jar':'웃는 별사탕 병', 'sparkle-button':'무지개 단추', 'sparkle-cookie':'한 입 하트 쿠키', 'sparkle-bell':'리본 은방울', 'sparkle-clover':'네잎클로버 책갈피',
    'picture-books':'그림책', 'prep-table':'준비대', 'tart-stand':'타르트 받침', 'tea-chest':'찻잎 상자',
    'tea-set':'다기', 'tea-table':'찻상', 'washing-tub':'설거지통', 'yarn-basket':'실바구니',
    'applauding-beaver':'박수 치는 비버', 'apple-dance':'사과 춤', 'apple-squirrel':'사과 다람쥐', 'apron-yawn':'하품하는 두더지',
    'back-stretch':'기지개 켜는 오소리', 'berry-offer':'딸기를 건네는 고양이', 'berry-spines':'열매를 등에 진 고슴도치',
    'book-peek':'책 너머를 보는 오소리', 'bubble-blower':'비눗방울 생쥐', 'butterfly-paw':'나비를 보는 고양이',
    'cherry-earrings':'체리 귀걸이 토끼', 'crate-pusher':'상자를 미는 오소리', 'cream-whisk':'크림 젓는 생쥐',
    'cream-whiskers':'수염을 닦는 고양이', 'cup-catch':'찻잔을 받는 생쥐', 'daisy-sniff':'꽃향기 맡는 비버',
    'dish-hedgehog':'접시 닦는 고슴도치', 'dough-knead':'반죽하는 수달', 'ear-cup':'귀 기울이는 두더지',
    fiddler:'바이올린 연주자', 'flag-wave':'깃발 흔드는 생쥐', 'florist-otter':'꽃집 수달', 'flower-nap':'꽃을 안은 수달',
    'fork-juggle':'포크 저글링', 'fruit-tally':'과일을 세는 다람쥐', 'hamper-cat':'바구니 고양이',
    'harvest-rabbit':'수확하는 토끼', 'icing-taste':'아이싱 맛보는 양', 'jam-lick':'잼 맛보는 다람쥐',
    'jam-salute':'잼병을 든 수달', 'juice-giggle':'주스를 마시는 다람쥐', 'kerchief-giggle':'웃음을 참는 사슴',
    'kneeling-server':'케이크를 건네는 사슴', 'knitting-mouse':'뜨개질하는 생쥐', 'leaf-lens':'잎을 들여다보는 여우',
    'lemon-squeeze':'레몬 짜는 고슴도치', 'map-reader':'지도 보는 생쥐', 'melon-measure':'멜론 재는 비버',
    'milk-pour':'우유 따르는 토끼', 'napkin-rabbit':'냅킨 토끼', 'needle-thread':'바늘에 실 꿰는 다람쥐',
    'orange-peel':'귤 까는 토끼', 'page-turn':'책장을 넘기는 너구리', 'painter-watch':'그림을 구경하는 레서판다',
    'pear-polish':'배를 닦는 두더지', 'pear-wobble':'배를 머리에 인 토끼', 'plum-catch':'자두 받는 고양이',
    'reading-badger':'책 읽는 오소리', 'ribbon-tug':'리본 당기는 생쥐', 'route-pointer':'길 가리키는 다람쥐',
    'saucer-bow':'인사하는 토끼', 'scarf-dream':'벤치에서 조는 생쥐', 'hammock-nap':'밀짚모자를 쓰고 낮잠 자는 토끼', 'shy-napkin':'냅킨 뒤의 토끼',
    'sideways-book':'책을 돌려 보는 거북', 'sketching-owl':'그림 그리는 부엉이', 'stage-bow':'인사하는 다람쥐',
    'strap-knot':'끈 묶는 너구리', 'tart-mouse':'타르트 생쥐', 'tart-pride':'타르트 든 고양이',
    'tea-fan':'차를 식히는 레서판다', 'tea-fox':'차 나르는 여우', 'tea-sniffer':'찻잎 향 맡는 수달',
    'tray-balance':'쟁반을 든 다람쥐', 'triangle-player':'트라이앵글 연주자', 'twig-conductor':'지휘하는 부엉이',
    'wool-loop':'실에 감긴 양', 'wool-winder':'털실 감는 고양이',
  };
  const catalogue = new Map();
  const storyArt = new Map();
  for (const z of picnicStoryZones) {
    for (const e of z.events) storyArt.set('stories/' + e.image, e);
    for (const obj of picnicObjects(z)) catalogue.set(obj.art, obj.size);
    for (const p of z.landmarks) catalogue.set('props/' + p.prop, p.size);
  }
  const assetLabel = art => storyArt.get(art)?.caption || picnicNeighborLabels[art] || objectNames[art.split('/')[1]] || props[art.split('/')[1]] || art;
  // Earlier saves include unedited captions as well as the player's own text.
  const previousCaptions = {
    'duck-bath': '토끼가 차를 따르려는데, 찻잔 속 오리가 발장구를 쳐요. 오늘은 목욕물 한 잔이에요!',
    'lemon-catch': '토끼가 레몬을 세는 동안 오리는 채반을 받쳐요. 방금 몇 개였더라?',
    'spoon-ride': '각설탕에 걸친 숟가락이 생쥐 놀이터가 됐어요. 한쪽이 내려가면 반대쪽이 들썩!',
    'orange-roll': '토끼 둘이 귤을 굴려요. 꼭대기의 생쥐는 발을 바쁘게 놀리며 균형을 잡아요.',
    'bread-boat': '바게트 위 선장이 앞발로 길을 가리켜요. 빵배는 수달 둘의 어깨 위로 둥실둥실!',
    'duck-photo': '토끼 사진사가 셔터를 누르는 순간, 오리 셋이 나란히 엉덩이를 내밀어요.',
    'teapot-nap': '찻주전자에서 새근새근 소리가 나요. 생쥐가 뚜껑을 모자 삼아 잠들었어요.',
    'storybook': '여우가 그림책을 번쩍 들어 보여 주자, 맨 뒤의 아기 토끼도 귀를 쫑긋 세워요.',
    'sparrow-duet': '오소리가 활을 켜자 참새도 두 날개를 펴고 짹! 나무 그늘 음악회가 열렸어요.',
    'yarn-tangle': '뜨개질은 두 코밖에 안 했는데 실은 어디 갔을까요? 두 고슴도치가 서로를 봐요.',
  };
  const formerPicnicSpots = {"animals/lemon-squeeze@321,-60":[[498,141],[546,125]],
    "props/washing-tub@339,-54":[[504,160],[552,144]],
    "animals/cream-whiskers@301,-58":[[476,143],[526,127]],
    "animals/milk-pour@116,-71":[[341,114]],
    "props/washing-tub@49,64":[[274,249]],
    "animals/reading-badger@72,-12":[[222,88]],
    "animals/scarf-dream@-88,208":[[66,121]],
    "animals/page-turn@105,-6":[[160,95]],
    "props/music-stand@-64,128":[[84,244]],
    "props/music-stand@90,-41":[[240,59]],
    "animals/fiddler@43,-9":[[180,278],[193,91]]};
  function readStories(base, data) {
    // Earlier saves used image names as keys and could only contain the default scenes.
    const saved = Array.isArray(data?.stories) ? data.stories : base.events.map(e => ({
      id: e.image, image: e.image, caption: data?.captions?.[e.image], ...data?.storyLayouts?.[e.image],
    }));
    const events = [], ids = new Set();
    for (const s of saved) {
      const art = 'stories/' + s?.image, template = storyArt.get(art);
      if (!template || typeof s.id !== 'string' || ids.has(s.id)) continue;
      ids.add(s.id);
      const original = base.events.find(e => e.image === s.id);
      const baseX = original && base.x + original.dx, baseY = original && base.y + original.dy;
      const former = { 'duck-photo': [[462,356]], 'noodle-tug': [[252,240],[195,249]] }[s.id];
      const moved = original && !data?.picnicLandmarksOccupied && former?.some(([x,y]) => x === s.x && y === s.y);
      const x = moved ? baseX : number(s.x, 0, 600, baseX ?? base.x), y = moved ? baseY : number(s.y, 0, 400, baseY ?? base.y);
      const size = Number.isFinite(s.size) ? Math.max(4, Math.min(120, s.size)) : figureHeight(y) * template.scale;
      events.push({ id: s.id, image: s.image, caption: text(s.caption, template.caption, 220),
        layout: { art, x, y, size, baseX, baseY, depthOffset: number(moved && !s.depthOffset ? original.depthOffset : s.depthOffset, -400, 400, original?.depthOffset || 0) } });
    }
    return events;
  }
  const previousBandPositions = new Map([
    ['animals/tuba-otter@50,228', [200, 328]],
    ['animals/walnut-drummer@75,239', [225, 339]],
    ['animals/accordion-frog@102,247', [252, 347]],
  ]);
  const previousLawnPositions = new Map([
    ['animals/tuba-otter@50,228', [171, 271]],
    ['animals/walnut-drummer@75,239', [211, 283]],
    ['animals/accordion-frog@102,247', [253, 268]],
  ]);
  const previousPicnicPositions = new Map([
    ['animals/strap-knot@-240,67', [130, 352]],
    ['animals/back-stretch@-219,72', [151, 357]],
    ['animals/stage-bow@79,263', [229, 363]],
  ]);
  const previousRestSpots = {
    'animals/milk-pour@116,-71': [395, 40, 1.18, 13],
    'animals/reading-badger@72,-12': [75, 134, .86, 24],
    'animals/scarf-dream@-88,208': [70, 213, 1, 9],
  };
  const formerNapSpots = {
    'animals/reading-badger@72,-12': [70, 126, .86, 40],
    'animals/scarf-dream@-88,208': [71, 211, .41, 28],
  };
  function editableZone(base, data) {
    const deleted = new Set(Array.isArray(data?.deleted) ? data.deleted : []);
    const objects = picnicObjects(base).filter(obj => !deleted.has(obj.id));
    const ids = new Set(objects.map(obj => obj.id));
    if (Array.isArray(data?.added)) for (const obj of data.added) {
      if (!obj || typeof obj.id !== 'string' || !obj.id.startsWith('added-') || ids.has(obj.id) || !catalogue.has(obj.art)) continue;
      ids.add(obj.id);
      objects.push({ id: obj.id, art: obj.art, x: base.x, y: base.y, size: catalogue.get(obj.art) });
    }
    return { ...base, name: text(data?.name, base.name, 32), concept: text(data?.concept, base.concept, 200),
      objects: objects.map(obj => {
        let edit = data?.objects?.[obj.id];
        const rest = [!data?.restPosesUpdated && previousRestSpots[obj.id],
          !data?.napFriendsUpdated && formerNapSpots[obj.id]].find(pos => pos && edit?.x === pos[0] && edit?.y === pos[1]);
        if (rest) {
          const oldSize = figureHeight(rest[1]) * rest[2];
          edit = { ...edit, x: obj.x, y: obj.y,
            size: Math.abs(edit.size - oldSize) < .001 ? obj.size : edit.size,
            depthOffset: edit.depthOffset === rest[3] ? obj.depthOffset : edit.depthOffset };
        }
        // 옛 기본 자리가 그대로 저장된 경우에만 새 무대로 이동한다.
        const former = (!data?.bandRelocated && previousBandPositions.get(obj.id)) ||
          (!data?.picnicRolesUpdated && previousPicnicPositions.get(obj.id)) ||
          (!data?.lemonStandAligned && obj.id === 'props/washing-tub@339,-54' && [564, 131]);
        const lawn = !data?.bandGrouped && previousLawnPositions.get(obj.id);
        const prior = data?.picnicLandmarksOccupied ? [] : formerPicnicSpots[obj.id] || [];
        const oldPosition = [former, lawn, ...prior].some(pos => pos && edit?.x === pos[0] && edit?.y === pos[1]);
        return { ...obj, depthOffset: number(oldPosition && !edit?.depthOffset ? obj.depthOffset : edit?.depthOffset, -400, 400, obj.depthOffset || 0), x: oldPosition ? obj.x : number(edit?.x, 0, 600, obj.x), y: oldPosition ? obj.y : number(edit?.y, 0, 400, obj.y),
          size: Number.isFinite(edit?.size) ? Math.max(4, Math.min(120, edit.size)) : obj.size };
      }),
      events: readStories(base, data),
      landmarks: (Array.isArray(data?.landmarks) ? data.landmarks : base.landmarks).filter(p => p && Object.hasOwn(props, p.prop)).map(p => {
        // 이전 기본 배치와 좌표·높이가 모두 같은 나무만 새 기본 크기로 옮긴다.
        if (!data?.picnicLandmarksOccupied && p.prop === 'harvest-ladder' && p.x === 559 && p.y === 336) {
          const ladder = base.landmarks.find(item => item.prop === p.prop);
          p = { ...p, x: ladder.x, y: ladder.y, size: p.size === 49 ? ladder.size : p.size };
        }
        const oldTree = !data?.treeScaleUpdated && (
          (p.prop === 'apple-tree' && ((p.x === 567 && p.y === 262 && p.size === 59) ||
            (p.x === 507 && p.y === 365 && p.size === 62))) ||
          (p.prop === 'hollow-oak' && p.x === 43 && p.y === 105 && p.size === 73));
        const preset = oldTree && base.landmarks.find(tree => tree.prop === p.prop && tree.x === p.x && tree.y === p.y);
        return { prop: p.prop, depthOffset: number(p.depthOffset, -400, 400, 0), x: number(p.x, 0, 600, base.x), y: number(p.y, 0, 400, base.y), size: preset ? preset.size : heightValue(p.size, 32) };
      }),
    };
  }
  function sceneIndex(zones) {
    const entries = new Map();
    for (const z of zones) z.events.forEach((e, i) => entries.set(z.id + '/' + e.id, {
      scene: e, label: z.name + ' · ' + (i + 1) + '. ' + e.caption,
    }));
    return entries;
  }
  function readProject() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(key)); } catch {}
    const zones = picnicStoryZones.map(base => editableZone(base, saved?.[base.id]));
    const entries = sceneIndex(zones), used = new Set();
    let definitions = Array.isArray(saved?.series) ? saved.series : picnicDefaultSeries;
    if (saved && !saved.seriesEdition) {
      const additions = picnicDefaultSeries.slice(1);
      if (Array.isArray(saved.series)) {
        const claimed = new Set(saved.series.flatMap(s => Array.isArray(s?.steps) ? s.steps : []));
        definitions = saved.series.concat(additions.filter(s => s.steps.every(ref => entries.has(ref) && !claimed.has(ref))));
      }
      for (const s of additions) {
        if (!definitions.includes(s)) continue;
        for (const ref of s.steps) {
          const e = entries.get(ref)?.scene;
          if (e && e.caption === previousCaptions[e.image]) e.caption = storyArt.get('stories/' + e.image).caption;
        }
      }
    }
    const series = definitions
      .filter(s => s && typeof s.name === 'string' && Array.isArray(s.steps))
      .map(s => {
        const steps = [];
        for (const ref of s.steps) {
          if (entries.has(ref) && !used.has(ref)) { steps.push(ref); used.add(ref); }
        }
        const name = text(s.name, '새 연작', 48);
        steps.forEach((ref, i) => { entries.get(ref).scene.chapter = name + ' · ' + (i + 1) + '/' + steps.length + '장'; });
        return { name, steps };
      });
    const look = {};
    for (const field of Object.keys(picnicLookDefault)) {
      const input = $(field);
      look[field] = number(saved?.look?.[field], +input.min, +input.max, picnicLookDefault[field]);
    }
    return { zones, series, look };
  }
  const zones = () => readProject().zones;
  let series, seriesIdx = 0;
  const currentSeries = () => series[seriesIdx];
  function stepButtons() {
    const i = $('seriesSteps').selectedIndex, count = currentSeries()?.steps.length || 0;
    $('seriesUp').disabled = i <= 0;
    $('seriesDown').disabled = i < 0 || i >= count - 1;
    $('seriesUnlink').disabled = i < 0;
  }
  function showSeries(selectStep = $('seriesSteps').value) {
    const entries = sceneIndex(draft), used = new Set();
    for (const s of series) {
      s.steps = s.steps.filter(ref => entries.has(ref));
      for (const ref of s.steps) used.add(ref);
    }
    const s = currentSeries(), candidate = $('seriesScene').value;
    options('seriesChoice', series.map(s => s.name), seriesIdx);
    $('seriesName').value = s?.name ?? '';
    $('seriesSteps').replaceChildren(...(s?.steps || []).map((ref, i) => new Option((i + 1) + '장 · ' + entries.get(ref).label, ref)));
    $('seriesSteps').value = selectStep;
    if ($('seriesSteps').selectedIndex < 0 && s?.steps.length) $('seriesSteps').selectedIndex = 0;
    const available = [...entries].filter(([ref]) => !used.has(ref));
    $('seriesScene').replaceChildren(...available.map(([ref, e]) => new Option(e.label, ref)));
    if (entries.has(candidate) && !used.has(candidate)) $('seriesScene').value = candidate;
    for (const id of ['seriesName','seriesDelete','seriesChoice','seriesSteps']) $(id).disabled = !s;
    $('seriesLink').disabled = $('seriesScene').disabled = !s || !available.length;
    stepButtons(); syncPictureField('seriesScene');
  }
  $('seriesChoice').onchange = e => { seriesIdx = e.target.selectedIndex; showSeries(); };
  $('seriesNew').onclick = () => {
    seriesIdx = series.push({ name: '새 연작', steps: [] }) - 1;
    showSeries(); $('seriesName').focus(); $('seriesName').select();
  };
  $('seriesName').oninput = e => {
    currentSeries().name = e.target.value; $('seriesChoice').options[seriesIdx].text = e.target.value;
  };
  $('seriesLink').onclick = () => {
    const ref = $('seriesScene').value; currentSeries().steps.push(ref); showSeries(ref);
  };
  $('seriesSteps').onchange = stepButtons;
  function moveStep(offset) {
    const steps = currentSeries().steps, i = $('seriesSteps').selectedIndex, ref = steps[i];
    steps.splice(i, 1); steps.splice(i + offset, 0, ref); showSeries(ref);
  }
  $('seriesUp').onclick = () => moveStep(-1);
  $('seriesDown').onclick = () => moveStep(1);
  $('seriesUnlink').onclick = () => { currentSeries().steps.splice($('seriesSteps').selectedIndex, 1); showSeries(); };
  $('seriesDelete').onclick = () => {
    series.splice(seriesIdx, 1); seriesIdx = Math.max(0, Math.min(seriesIdx, series.length - 1)); showSeries();
  };
  let draft, index, slot, event;
  let savedLook, draftLook, comparing = false, paintFrame = 0;
  const zone = () => draft[index];
  let kind = 'landmarks', rendered, grip, drag, pending = 0;
  function list() {
    if (kind === 'landmarks') return zone().landmarks;
    if (kind === 'stories') return zone().events.map(e => e.layout);
    return zone().objects.filter(o => o.art.startsWith(kind + '/'));
  }
  const item = () => list()[slot];

  const picker = $('picturePicker'), grid = $('pictureChoices'), search = $('pictureSearch');
  const pictureFields = ['zoneChoice', 'zoneEvent', 'zoneSlot', 'zoneProp', 'zoneAsset', 'seriesScene'];
  const triggers = new Map();
  let activeField = 'zoneSlot';

  function pictureChoice(id, option) {
    const i = option.index;
    let art, label = option.text, detail = '';
    if (id === 'zoneSlot') {
      const obj = list()[i];
      art = obj.art || 'props/' + obj.prop;
      label = (i + 1) + ' · ' + (kind === 'stories' ? zone().events[i].caption : assetLabel(art));
      detail = '가로 ' + obj.x + ' · 세로 ' + obj.y + ' · 높이 ' + +obj.size.toFixed(2);
    } else if (id === 'zoneChoice') {
      const z = draft[i];
      art = z.landmarks[0] ? 'props/' + z.landmarks[0].prop : z.events[0]?.layout.art;
      detail = z.concept;
    } else if (id === 'zoneEvent') {
      const e = zone().events[i];
      art = e.layout.art; label = (i + 1) + ' · ' + e.caption;
    } else if (id === 'seriesScene') {
      const [zoneId, sceneId] = option.value.split('/');
      art = draft.find(z => z.id === zoneId)?.events.find(e => e.id === sceneId)?.layout.art;
    } else {
      art = id === 'zoneProp' ? 'props/' + option.value : option.value;
    }
    return { value: option.value, label, detail, src: art ? 'assets/scenes/picnic/' + art + '.png?v=picnic-1201-teaset' : 'assets/scenes/picnic/ui/preview.png' };
  }
  function syncPictureField(id) {
    const select = $(id), trigger = triggers.get(id), option = select.selectedOptions[0];
    trigger.disabled = select.disabled || !select.options.length;
    const img = trigger.querySelector('img'), name = trigger.querySelector('span');
    if (option) {
      const choice = pictureChoice(id, option);
      img.src = choice.src; img.hidden = false; name.textContent = choice.label;
      trigger.title = choice.label;
    } else {
      img.hidden = true; name.textContent = select.options.length ? '개체 선택' : '선택할 항목 없음'; trigger.title = '';
    }
    trigger.setAttribute('aria-label', select.dataset.label + ' · ' + name.textContent);
    if (activeField === id && dialog.open) drawChoices();
  }
  function drawChoices() {
    grid.replaceChildren();
    const term = search.value.trim().toLocaleLowerCase();
    const select = $(activeField);
    const options = select.disabled ? [] : [...select.options];
    for (const option of options) {
      const choice = pictureChoice(activeField, option);
      if (!((choice.label + ' ' + choice.detail).toLocaleLowerCase().includes(term))) continue;
      const b = document.createElement('button'), img = new Image(), name = document.createElement('strong');
      b.type = 'button'; b.className = 'picture-card';
      b.setAttribute('aria-pressed', String(select.value === choice.value));
      img.src = choice.src; img.alt = ''; name.textContent = choice.label;
      b.append(img, name);
      if (choice.detail) {
        const detail = document.createElement('small'); detail.textContent = choice.detail; b.append(detail);
      }
      b.onclick = () => {
        select.value = choice.value;
        const previousScroll = grid.scrollTop;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        syncPictureField(select.id);
        grid.scrollTop = previousScroll;
        grid.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
      };
      grid.append(b);
    }
    $('pictureEmpty').hidden = grid.childElementCount > 0;
  }
  for (const id of pictureFields) {
    const select = $(id), field = select.parentElement, trigger = document.createElement('button');
    select.dataset.label = field.firstChild.textContent.trim();
    trigger.id = id + 'Button'; trigger.type = 'button'; trigger.className = 'picture-trigger';
    trigger.setAttribute('aria-controls', picker.id);
    const img = new Image(); img.alt = '';
    trigger.append(img, document.createElement('span'));
    field.htmlFor = trigger.id; select.hidden = true; select.after(trigger); triggers.set(id, trigger);
    trigger.onclick = () => { showPictureField(id); search.focus(); };
  }
  function showPictureField(id) {
    activeField = id;
    for (const [fieldId, button] of triggers) button.setAttribute('aria-pressed', String(fieldId === id));
    $('pictureTitle').textContent = $(id).dataset.label;
    search.value = ''; drawChoices(); grid.scrollTop = 0;
  }
  search.oninput = drawChoices;
  $('pictureReturn').onclick = () => triggers.get(activeField).focus();

  function options(id, labels, selected) {
    $(id).replaceChildren(...labels.map((label, i) => new Option(label, String(i))));
    $(id).selectedIndex = selected;
  }
  function preview() {
    rendered = buildScene(THEMES.find(th => th.id === 'picnic'), 1000, draft);
    paintPreview();
  }
  const leaves = $('zoneLeaves'), leafCtx = leaves.getContext('2d');
  let leafRequest = 0, lastLeafFrame = -1;
  function paintLeaves(now = performance.now(), force = false) {
    const frame = picnicAirFrame(rendered, now);
    if (force || frame !== lastLeafFrame) {
      if (leaves.width !== map.width || leaves.height !== map.height) {
        leaves.width = map.width; leaves.height = map.height;
      }
      leafCtx.setTransform(1, 0, 0, 1, 0, 0);
      leafCtx.clearRect(0, 0, leaves.width, leaves.height);
      leafCtx.setTransform(map.width / rendered.W, 0, 0, map.height / rendered.H, 0, 0);
      paintPicnicCorners(leafCtx, rendered, frame);
      drawPicnicAir(leafCtx, rendered, frame);
      drawPreviewGuides(leafCtx, rendered);
      lastLeafFrame = frame;
    }
    if (!leafRequest && dialog.open && !leafMotion.matches) {
      leafRequest = requestAnimationFrame(t => { leafRequest = 0; if (dialog.open) paintLeaves(t); });
    }
  }
  leafMotion.addEventListener('change', () => { if (dialog.open && rendered) paintLeaves(performance.now(), true); });
  function paintPreview() {
    const sc = rendered;
    sc.look = comparing ? savedLook : draftLook;
    const pixelRatio = Math.max(1.5, window.devicePixelRatio || 1);
    const width = Math.min(sc.W, Math.max(1, Math.round(map.clientWidth * pixelRatio)));
    if (map.width !== width) {
      map.width = width; map.height = Math.round(width * sc.H / sc.W);
    }
    const g = map.getContext('2d');
    g.imageSmoothingQuality = 'high';
    g.setTransform(map.width / sc.W, 0, 0, map.height / sc.H, 0, 0);
    sc.paint(g, { x0: 0, y0: 0, x1: sc.W, y1: sc.H });
    paintLeaves(performance.now(), true);
  }
  function drawPreviewGuides(g, sc) {
    const selected = item();
    const e = selected && sc.ents.find(e => (e.landmark || e.editObject) === selected);
    grip = null;
    if (e) {
      g.save(); g.strokeStyle = '#174d50'; g.lineWidth = 4; g.setLineDash([8, 4]);
      g.strokeRect(e.bx0 - 3, e.by0 - 3, e.bx1 - e.bx0 + 6, e.by1 - e.by0 + 6); g.restore();
      grip = { x: e.x * 600 / sc.W, y: Math.max(4, e.by0 * 400 / sc.H) };
      g.save(); g.scale(sc.W / 600, sc.H / 400); g.beginPath(); g.arc(grip.x, grip.y, 4, 0, 2 * Math.PI);
      g.fillStyle = '#fff'; g.fill(); g.strokeStyle = '#174d50'; g.lineWidth = 2; g.stroke(); g.restore();
    }
    if ($('autoPanel').open) {   // 자동 채우기 범위
      const f = autoFrame();
      g.save(); g.scale(sc.W / 600, sc.H / 400);
      g.beginPath(); g.ellipse(f.cx, f.cy, f.rx, f.ry, 0, 0, 2 * Math.PI);
      g.fillStyle = 'rgba(255,255,255,.12)'; g.fill();
      g.setLineDash([6, 4]); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke();
      g.lineDashOffset = 5; g.strokeStyle = '#b4532a'; g.stroke();
      g.setLineDash([]); g.beginPath(); g.arc(f.cx, f.cy, 3.5, 0, 2 * Math.PI); g.fillStyle = '#b4532a'; g.fill();
      g.restore();
    }
  }
  function showLook() {
    const values = comparing ? savedLook : draftLook;
    for (const field of Object.keys(values)) {
      $(field).value = values[field];
      document.querySelector('output[for="' + field + '"]').value = values[field] + '%';
    }
    /* 그림자는 켜고 끄기만 한다 (값은 100 또는 0). 색감 조절은 없앴고 항상 기본값이다 */
    for (const field of ['animalShadow', 'propShadow']) {
      $(field + 'On').checked = values[field] > 0;
      $(field + 'On').nextElementSibling.textContent = values[field] > 0 ? '켜짐' : '꺼짐';
    }
    $('lookCompare').setAttribute('aria-pressed', String(comparing));
    $('lookCompare').textContent = comparing ? '조정 후 보기' : '조정 전 보기';
  }
  function updateLook() {
    showLook();
    if (!paintFrame) paintFrame = requestAnimationFrame(() => { paintFrame = 0; if (dialog.open) paintPreview(); });
  }
  for (const field of Object.keys(picnicLookDefault)) {
    $(field).oninput = () => { draftLook[field] = $(field).valueAsNumber; comparing = false; updateLook(); };
  }
  for (const field of ['animalShadow', 'propShadow']) {
    $(field + 'On').onchange = () => { draftLook[field] = $(field + 'On').checked ? 100 : 0; comparing = false; updateLook(); };
  }
  $('lookCompare').onclick = () => { comparing = !comparing; updateLook(); };
  $('lookReset').onclick = () => { draftLook = { ...picnicLookDefault }; comparing = false; updateLook(); };
  let shownZone, shownKind;
  function showItem() {
    if (shownZone !== zone() || shownKind !== kind) {
      search.value = ''; grid.scrollTop = 0;
      shownZone = zone(); shownKind = kind;
    }
    if (kind === 'stories' && slot >= 0) event = slot;
    options('zoneEvent', zone().events.map((e, i) => (i + 1) + ' · ' + e.caption.slice(0, 23)), event);
    $('zoneCaption').value = zone().events[event]?.caption ?? '';
    $('zoneEvent').disabled = $('zoneCaption').disabled = !zone().events.length;
    $('zoneKind').value = kind;
    options('zoneSlot', list().map((p, i) => {
      const label = kind === 'stories' ? zone().events[i].caption.slice(0, 24) : props[p.prop] || assetLabel(p.art);
      return (i + 1) + ' · ' + label;
    }), slot);
    $('zonePropLabel').hidden = kind !== 'landmarks' || !item();
    if ($('zonePropLabel').hidden && activeField === 'zoneProp') showPictureField('zoneSlot');
    if (kind === 'landmarks' && item()) $('zoneProp').value = item().prop;
    if ($('zoneAsset').dataset.kind !== kind) {
      const choices = kind === 'stories' ? [...storyArt.keys()] : kind === 'landmarks' ? Object.keys(props).map(p => 'props/' + p) :
        [...catalogue.keys()].filter(art => art.startsWith(kind + '/'));
      choices.sort((a,b) => assetLabel(a).localeCompare(assetLabel(b), 'ko'));
      $('zoneAsset').replaceChildren(...choices.map(art => new Option(assetLabel(art), art)));
      $('zoneAsset').dataset.kind = kind;
    }
    $('zoneSlot').disabled = !list().length;
    for (const id of ['zoneDuplicate','zoneDelete','zoneX','zoneY','zoneSize','zoneDepth']) $(id).disabled = !item();
    syncNumbers();
    for (const id of pictureFields) syncPictureField(id);
    preview();
  }
  function syncNumbers() {
    const obj = item();
    $('zoneDepth').value = obj ? obj.depthOffset || 0 : '';
    $('zoneX').value = obj?.x ?? ''; $('zoneY').value = obj?.y ?? ''; $('zoneSize').value = obj ? +obj.size.toFixed(2) : '';
  }
  function showZone() {
    options('zoneChoice', draft.map(z => z.name), index);
    $('zoneName').value = zone().name; $('zoneConcept').value = zone().concept;
    showAuto();
    showItem();
  }
  $('zoneProp').replaceChildren(...Object.entries(props).map(([id, label]) => new Option(label, id)));
  $('editPicnic').onclick = () => {
    const project = readProject();
    savedLook = project.look; draftLook = { ...savedLook }; comparing = false; showLook();
    draft = project.zones; series = project.series; seriesIdx = 0; showSeries();
    auto.frames.clear(); auto.undo = null;
    index = slot = event = 0; kind = 'landmarks';
    $('zoneStatus').textContent = '저장하면 이 브라우저의 피크닉 게임에 적용돼요.';
    activeField = 'zoneSlot'; dialog.showModal(); showZone(); showPictureField(activeField);
  };
  new ResizeObserver(() => { if (dialog.open && rendered) paintPreview(); }).observe(map);
  $('zoneChoice').onchange = e => { index = e.target.selectedIndex; slot = event = 0; showZone(); };
  $('zoneKind').onchange = e => { kind = e.target.value; slot = 0; showItem(); };
  $('zoneEvent').onchange = e => { kind = 'stories'; slot = e.target.selectedIndex; showItem(); };
  $('zoneSlot').onchange = e => { slot = e.target.selectedIndex; showItem(); };
  $('zoneProp').onchange = e => { item().prop = e.target.value; showItem(); };
  function append(art, source) {
    const offset = kind === 'stories' ? Math.ceil((source?.size || 30) + 8) : 14;
    const x = source ? source.x + (source.x + offset > 600 ? -offset : offset) : zone().x;
    const y = source ? source.y + (source.y > 390 ? -8 : 8) : zone().y;
    const size = source?.size ?? (kind === 'stories' ? figureHeight(y) * storyArt.get(art).scale :
      kind === 'animals' ? figureHeight(y) : catalogue.get(art));
    if (kind === 'landmarks') zone().landmarks.push({ prop: art.slice(6), x, y, size });
    else {
      const id = 'added-' + crypto.getRandomValues(new Uint32Array(4)).join('-');
      if (kind === 'stories') {
        const template = source ? zone().events[slot] : storyArt.get(art);
        zone().events.push({ id, image: template.image, caption: template.caption, layout: { art, x, y, size } });
      } else zone().objects.push({ id, art, x, y, size });
    }
    slot = list().length - 1; item().depthOffset = source?.depthOffset || 0; showItem(); if (kind === 'stories') showSeries();
  }
  $('zoneAdd').onclick = () => append($('zoneAsset').value);
  $('zoneDuplicate').onclick = () => {
    const obj = item();
    append(obj.art || 'props/' + obj.prop, obj);
  };
  $('zoneDelete').onclick = () => {
    if (kind === 'stories') zone().events.splice(slot, 1);
    else {
      const obj = item(), group = kind === 'landmarks' ? zone().landmarks : zone().objects;
      group.splice(group.indexOf(obj), 1);
    }
    slot = Math.max(0, Math.min(slot, list().length - 1)); showItem(); if (kind === 'stories') showSeries();
  };
  $('zoneName').oninput = e => { zone().name = e.target.value; $('zoneChoice').options[index].text = zone().name; syncPictureField('zoneChoice'); };
  $('zoneName').onchange = $('zoneCaption').onchange = () => showSeries();
  $('zoneConcept').oninput = e => { zone().concept = e.target.value; syncPictureField('zoneChoice'); };
  $('zoneCaption').oninput = e => {
    zone().events[event].caption = e.target.value;
    $('zoneEvent').options[event].text = (event + 1) + ' · ' + e.target.value.slice(0, 23);
    if (kind === 'stories' && slot >= 0) $('zoneSlot').options[slot].text = $('zoneEvent').options[event].text;
    syncPictureField('zoneEvent'); syncPictureField('zoneSlot');
  };
  for (const [id, field] of [['zoneX','x'], ['zoneY','y'], ['zoneSize','size'], ['zoneDepth','depthOffset']]) {
    $(id).onchange = e => {
      const el = e.target;
      item()[field] = field === 'size' ? heightValue(el.valueAsNumber, item().size) : number(el.valueAsNumber, Number(el.min), Number(el.max), item()[field] ?? 0);
      showItem();
    };
  }
  function point(e) {
    const r = map.getBoundingClientRect();
    return { x: (e.clientX - r.left) * 600 / r.width, y: (e.clientY - r.top) * 400 / r.height };
  }
  const masks = new WeakMap();
  function opaque(e, x, y) {
    if (!masks.has(e.art)) {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const ctx = c.getContext('2d'); ctx.drawImage(e.art, 0, 0, 64, 64);
      try { masks.set(e.art, ctx.getImageData(0, 0, 64, 64).data); } catch { masks.set(e.art, null); }
    }
    const mask = masks.get(e.art);
    return !mask || mask[4 * (Math.floor(y * 64) * 64 + Math.floor(x * 64)) + 3] > 30;
  }
  map.onpointerdown = e => {
    if (drag || e.button !== 0) return;
    const p = point(e), unit = 600 / map.getBoundingClientRect().width;
    const resize = grip && Math.hypot(p.x - grip.x, p.y - grip.y) < 8 * unit;
    if (!resize) {
      const x = p.x * rendered.W / 600, y = p.y * rendered.H / 400;
      const inside = o => x >= o.bx0 && x < o.bx1 && y >= o.by0 && y < o.by1;
      const selected = item();
      const ent = (selected && rendered.ents.find(o => (o.editObject || o.landmark) === selected && inside(o))) ||
        rendered.ents.findLast(o => !o.paintedInBackdrop && (o.editObject || o.landmark) && inside(o) && !behindScenery(rendered, o.depth, x, y) &&
          opaque(o, (x - o.bx0) / (o.bx1 - o.bx0), (y - o.by0) / (o.by1 - o.by0)));
      if (ent) {
        const next = draft.indexOf(ent.zone);
        if (index !== next) event = 0;
        index = next; kind = ent.landmark ? 'landmarks' : ent.editObject.art.split('/')[0];
        slot = list().indexOf(ent.editObject || ent.landmark); showZone();
      } else {
        if ($('autoPanel').open) {   // 빈 곳을 누르면 그곳이 자동 채우기의 중심이 된다
          const f = autoFrame(); f.cx = Math.round(p.x); f.cy = Math.round(p.y);
          autoFill(false); return;
        }
        slot = -1; showItem(); return;
      }
    }
    const obj = item();
    if (!obj) return;
    drag = { id: e.pointerId, obj, x: obj.x, y: obj.y, size: obj.size, start: p, resize };
    map.setPointerCapture(e.pointerId);
  };
  function move(e) {
    if (!drag || drag.id !== e.pointerId) return;
    const p = point(e), d = drag;
    if (d.resize) d.obj.size = heightValue(d.size + d.start.y - p.y, d.size);
    else {
      d.obj.x = number(d.x + p.x - d.start.x, 0, 600, d.x);
      d.obj.y = number(d.y + p.y - d.start.y, 0, 400, d.y);
    }
    syncNumbers();
    if (!pending) pending = requestAnimationFrame(() => { pending = 0; preview(); });
  }
  map.onpointermove = move;
  map.onpointerup = e => {
    if (!drag || drag.id !== e.pointerId) return;
    const p = point(e);
    if (p.x !== drag.start.x || p.y !== drag.start.y) move(e);
    drag = null; syncNumbers(); preview();
    if (activeField === 'zoneSlot') drawChoices();
  };
  map.onlostpointercapture = map.onpointercancel = () => {
    if (!drag) return;
    const {obj, x, y, size} = drag; Object.assign(obj, { x, y, size }); drag = null; syncNumbers(); preview();
  };
  /* ---------- 구역 자동 채우기 ----------
     큰 틀(중심·범위·동물 수)만 정하면 동물과 소품을 겹치지 않게, 원근에 맞는 크기로 놓는다.
     - 발 디딜 수 있는 땅은 기본 배치·이야기 자리·숨는 자리에서 가까운 곳으로 본다(지붕이나 나무 위에 놓지 않으려고).
     - 기본 배치에서 붙어 있던 것(찻상과 손님처럼)은 한 묶음으로 함께 옮긴다.
     - 대표 소품, 이야기 장면, 다른 구역, 찾을 대상이 숨는 자리는 건드리지 않고 피해 간다. */
  const auto = { seed: 1, frames: new Map(), undo: null, timer: 0 };
  const ground = [];
  for (const z of picnicStoryZones) {
    for (const o of picnicObjects(z)) ground.push([o.x, o.y]);
    for (const e of z.events) ground.push([z.x + e.dx, z.y + e.dy]);
  }
  for (const spot of sceneSpots.picnic) ground.push(spot);
  const onGround = (x, y) => ground.some(([gx, gy]) => Math.abs(gx - x) < 26 && Math.abs(gy - y) < 15);
  const isAnimal = o => o.art.startsWith('animals/');
  const widthOf = (art, size) => (art.startsWith('animals/') ? 0.8 : 1.1) * size;
  function autoGroups(z) {
    const defs = picnicObjects(picnicStoryZones.find(b => b.id === z.id));
    const current = new Map(z.objects.map(o => [o.id, o]));
    const groups = []; let g = null;
    const member = (o, dx, dy) => ({ obj: o, dx, dy, ratio: o.size / figureHeight(o.y) });
    for (const d of defs) {
      const o = current.get(d.id) || { ...d };   // 빠져 있던 기본 개체도 후보로 되살린다
      if (g && g.items.length < 4 && Math.hypot(d.x - g.ax, (d.y - g.ay) * 1.5) < 45) g.items.push(member(o, d.x - g.ax, d.y - g.ay));
      else groups.push(g = { ax: d.x, ay: d.y, items: [member(o, 0, 0)] });
    }
    const known = new Set(defs.map(d => d.id));
    for (const o of z.objects) if (!known.has(o.id)) groups.push({ ax: o.x, ay: o.y, items: [member(o, 0, 0)] });
    return groups;
  }
  function autoFrame() {
    let f = auto.frames.get(zone().id);
    if (!f) {
      const pts = zone().objects.length ? zone().objects : [zone()];
      const xs = pts.map(o => o.x), ys = pts.map(o => o.y);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      f = { cx: Math.round((x0 + x1) / 2), cy: Math.round((y0 + y1) / 2),
        rx: number((x1 - x0) / 2 + 12, 40, 300, 120), ry: number((y1 - y0) / 2 + 10, 30, 200, 80),
        count: zone().objects.filter(isAnimal).length };
      auto.frames.set(zone().id, f);
    }
    return f;
  }
  function showAuto() {
    const f = autoFrame(), max = autoGroups(zone()).reduce((n, g) => n + g.items.filter(i => isAnimal(i.obj)).length, 0);
    $('autoCount').max = max; f.count = Math.min(f.count, max);
    for (const [id, field] of [['autoCount', 'count'], ['autoWidth', 'rx'], ['autoHeight', 'ry']]) {
      $(id).value = f[field];
      document.querySelector('output[for="' + id + '"]').value = id === 'autoCount' ? f[field] + '마리' : f[field];
    }
    $('autoUndo').disabled = !auto.undo || auto.undo.zone !== zone();
  }
  function autoFill(reseed) {
    const z = zone(), f = autoFrame();
    if (reseed) auto.seed++;
    if (!auto.undo || auto.undo.zone !== z) auto.undo = { zone: z, objects: z.objects.map(o => ({ ...o })) };
    const rnd = makeRng(auto.seed * 7919 + index * 131 + 17);
    const fixed = [];
    for (const other of draft) {
      if (other !== z) for (const o of other.objects) fixed.push({ x: o.x, y: o.y, w: widthOf(o.art, o.size), h: o.size });
      for (const e of other.events) fixed.push({ x: e.layout.x, y: e.layout.y, w: e.layout.size * 1.1, h: e.layout.size });
    }
    for (const p of z.landmarks) fixed.push({ x: p.x, y: p.y, w: p.size * 0.7, h: p.size * 0.5 });
    for (const [x, y] of sceneSpots.picnic) fixed.push({ x, y, w: 16, h: 20 });
    const clash = (a, b, k) => Math.abs(a.x - b.x) < k * 0.5 * (a.w + b.w) && Math.abs(a.y - b.y) < k * 0.3 * Math.max(a.h, b.h);
    const groups = autoGroups(z);
    for (let i = groups.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [groups[i], groups[j]] = [groups[j], groups[i]]; }
    const placed = []; let animals = 0, left = 0;
    for (const g of groups) {
      if (animals >= f.count) break;
      let done = false;
      for (const k of [1, 0.8, 0.62]) {
        for (let t = 0; t < 140 && !done; t++) {
          const a = rnd() * 2 * Math.PI, r = Math.sqrt(rnd());
          const X = f.cx + Math.cos(a) * r * f.rx, Y = f.cy + Math.sin(a) * r * f.ry;
          if (X < 8 || X > 592 || Y < 30 || Y > 396 || !onGround(X, Y)) continue;
          const s = figureHeight(Y) / figureHeight(g.ay);
          const members = g.items.map(i => {
            const x = X + i.dx * s, y = Y + i.dy * s, h = Math.max(4, Math.min(120, i.ratio * figureHeight(y)));
            return { i, x, y, h, w: widthOf(i.obj.art, h) };
          });
          if (members.some(m => m.x < 6 || m.x > 594 || m.y < 24 || m.y > 400)) continue;
          if (members.some(m => fixed.some(o => clash(m, o, k)) || placed.some(o => clash(m, o, k)))) continue;
          placed.push(...members); done = true;
        }
        if (done) break;
      }
      if (done) animals += g.items.filter(i => isAnimal(i.obj)).length; else left++;
    }
    z.objects = placed.map(m => Object.assign(m.i.obj, { x: Math.round(m.x), y: Math.round(m.y), size: +m.h.toFixed(2) }));
    slot = Math.min(Math.max(slot, 0), Math.max(0, list().length - 1));
    $('zoneStatus').textContent = '동물 ' + animals + '마리와 소품 ' + (placed.length - animals) + '개를 자동으로 놓았어요.' +
      (left ? ' 자리가 모자라 ' + left + '묶음은 뺐어요. 범위를 넓히면 더 들어가요.' : '') + ' 마음에 들면 저장하세요.';
    showItem(); showAuto();
  }
  for (const [id, field] of [['autoCount', 'count'], ['autoWidth', 'rx'], ['autoHeight', 'ry']]) {
    $(id).oninput = e => {
      autoFrame()[field] = e.target.valueAsNumber;
      clearTimeout(auto.timer); auto.timer = setTimeout(() => autoFill(false), 120);
      document.querySelector('output[for="' + id + '"]').value = id === 'autoCount' ? e.target.value + '마리' : e.target.value;
      paintPreview();
    };
  }
  $('autoRun').onclick = () => autoFill(true);
  $('autoUndo').onclick = () => {
    if (!auto.undo || auto.undo.zone !== zone()) return;
    zone().objects = auto.undo.objects; auto.undo = null; auto.frames.delete(zone().id);
    $('zoneStatus').textContent = '자동 배치 전으로 되돌렸어요.';
    slot = 0; showItem(); showAuto();
  };
  $('autoPanel').ontoggle = () => { if (dialog.open && draft) { showAuto(); paintPreview(); } };
  $('zoneReset').onclick = () => {
    auto.frames.delete(zone().id); auto.undo = null;
    draft[index] = editableZone(picnicStoryZones[index]); slot = event = 0; showZone(); showSeries();
  };
  $('zoneCancel').onclick = () => dialog.close();
  $('zoneSave').onclick = () => {
    const unnamed = series.findIndex(s => !s.name.trim());
    if (unnamed >= 0) {
      seriesIdx = unnamed; $('seriesPanel').open = true; showSeries(); $('seriesName').focus();
      $('zoneStatus').textContent = '연작 이름을 입력해 주세요.'; return;
    }
    const placed = new Set(draft.flatMap(z => z.objects.map(o => o.art)));
    for (const req of picnicRequests) {
      const missing = req.fixed.filter(id => !placed.has('animals/' + id));
      if (missing.length) {
        $('zoneStatus').textContent = '「' + req.title + '」에 필요한 친구를 배치해 주세요. ' + missing.map(id => assetLabel('animals/' + id)).join(', ');
        return;
      }
    }
    const changes = { series, seriesEdition: 2, look: draftLook };
    for (const [i, z] of draft.entries()) {
      const empty = z.events.findIndex(e => !e.caption.trim());
      if (!z.name.trim() || !z.concept.trim() || empty >= 0) {
        index = i; event = Math.max(0, empty); slot = kind === 'stories' ? event : 0; showZone();
        $('zoneStatus').textContent = '구역 이름, 콘셉트와 사건 문장을 입력해 주세요.';
        $(!z.name.trim() ? 'zoneName' : !z.concept.trim() ? 'zoneConcept' : 'zoneCaption').focus(); return;
      }
      const remaining = new Set(z.objects.map(o => o.id));
      changes[z.id] = { name: z.name, concept: z.concept, landmarks: z.landmarks, treeScaleUpdated: true, bandRelocated: true, bandGrouped: true, picnicRolesUpdated: true, lemonStandAligned: true, picnicLandmarksOccupied: true, restPosesUpdated: true, napFriendsUpdated: true,
        deleted: picnicObjects(picnicStoryZones[i]).map(o => o.id).filter(id => !remaining.has(id)),
        added: z.objects.filter(o => o.id.startsWith('added-')).map(({id,art}) => ({id,art})),
        objects: Object.fromEntries(z.objects.map(({id, x, y, size, depthOffset}) => [id, {x, y, size, depthOffset}])),
        stories: z.events.map(({id, image, caption, layout: {x, y, size, depthOffset}}) => ({id, image, caption, x, y, size, depthOffset})) };
    }
    try { localStorage.setItem(key, JSON.stringify(changes)); }
    catch { $('zoneStatus').textContent = '브라우저에 저장하지 못했어요. 저장 공간 설정을 확인해 주세요.'; return; }
    dialog.close();
  };
  return { zones, readProject, label: assetLabel };
})();
