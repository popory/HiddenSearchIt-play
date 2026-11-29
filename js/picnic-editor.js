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
  const objectNames = {
    'flower-basket':'꽃바구니', 'flower-cart':'꽃수레', 'fruit-crates':'과일 상자', 'fruit-press':'착즙기',
    'jam-hamper':'잼 바구니', lemonade:'레모네이드', 'market-barrow':'장터 손수레', 'music-stand':'악보대',
    'painting-easels':'이젤', 'park-bench':'벤치', 'pastry-cart':'간식 수레', 'picnic-blanket':'돗자리',
    'picture-books':'그림책', 'prep-table':'준비대', 'tart-stand':'타르트 받침', 'tea-chest':'찻잎 상자',
    'tea-set':'다기', 'tea-table':'찻상', 'washing-tub':'설거지통', 'yarn-basket':'실바구니',
    'applauding-beaver':'박수 치는 비버', 'apple-dance':'사과 춤', 'apple-squirrel':'사과 다람쥐', 'apron-yawn':'하품하는 두더지',
    'back-stretch':'기지개 켜는 오소리', 'berry-offer':'딸기를 건네는 고양이', 'berry-spines':'열매를 등에 진 고슴도치',
    'book-peek':'책 너머를 보는 오소리', 'bubble-blower':'비눗방울 생쥐', 'butterfly-paw':'나비를 보는 고양이',
    'cherry-earrings':'체리 귀걸이 토끼', 'crate-pusher':'상자를 미는 오소리', 'cream-whisk':'크림 젓는 생쥐',
    'cream-whiskers':'수염을 닦는 고양이', 'cup-catch':'찻잔을 받는 여우', 'daisy-sniff':'꽃향기 맡는 비버',
    'dish-hedgehog':'접시 닦는 고슴도치', 'dough-knead':'반죽하는 수달', 'ear-cup':'귀 기울이는 두더지',
    fiddler:'바이올린 연주자', 'flag-wave':'깃발 흔드는 생쥐', 'florist-otter':'꽃집 수달', 'flower-nap':'꽃을 안은 수달',
    'fork-juggle':'포크 저글링', 'fruit-tally':'과일을 세는 다람쥐', 'hamper-cat':'바구니 고양이',
    'harvest-rabbit':'수확하는 토끼', 'icing-taste':'아이싱 맛보는 양', 'jam-lick':'잼 맛보는 다람쥐',
    'jam-salute':'잼병을 든 수달', 'juice-giggle':'주스를 마시는 다람쥐', 'kerchief-giggle':'웃음을 참는 토끼',
    'kneeling-server':'무릎 꿇은 여우', 'knitting-mouse':'뜨개질하는 생쥐', 'leaf-lens':'잎을 들여다보는 여우',
    'lemon-squeeze':'레몬 짜는 고슴도치', 'map-reader':'지도 보는 생쥐', 'melon-measure':'멜론 재는 비버',
    'milk-pour':'우유 따르는 토끼', 'napkin-rabbit':'냅킨 토끼', 'needle-thread':'바늘에 실 꿰는 다람쥐',
    'orange-peel':'귤 까는 토끼', 'page-turn':'책장을 넘기는 너구리', 'painter-watch':'그림을 구경하는 레서판다',
    'pear-polish':'배를 닦는 두더지', 'pear-wobble':'배를 머리에 인 토끼', 'plum-catch':'자두 받는 고양이',
    'reading-badger':'책 읽는 오소리', 'ribbon-tug':'리본 당기는 생쥐', 'route-pointer':'길 가리키는 다람쥐',
    'saucer-bow':'인사하는 토끼', 'scarf-dream':'목도리에 기댄 생쥐', 'shy-napkin':'냅킨 뒤의 토끼',
    'sideways-book':'책을 돌려 보는 토끼', 'sketching-owl':'그림 그리는 부엉이', 'stage-bow':'인사하는 다람쥐',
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
  const assetLabel = art => storyArt.get(art)?.caption || objectNames[art.split('/')[1]] || props[art.split('/')[1]] || art;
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
      const x = number(s.x, 0, 600, baseX ?? base.x), y = number(s.y, 0, 400, baseY ?? base.y);
      const size = Number.isFinite(s.size) ? Math.max(4, Math.min(120, s.size)) : figureHeight(y) * template.scale;
      events.push({ id: s.id, image: s.image, caption: text(s.caption, template.caption, 220),
        layout: { art, x, y, size, baseX, baseY } });
    }
    return events;
  }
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
        const edit = data?.objects?.[obj.id];
        return { ...obj, x: number(edit?.x, 0, 600, obj.x), y: number(edit?.y, 0, 400, obj.y),
          size: Number.isFinite(edit?.size) ? Math.max(4, Math.min(120, edit.size)) : obj.size };
      }),
      events: readStories(base, data),
      landmarks: (Array.isArray(data?.landmarks) ? data.landmarks : base.landmarks).filter(p => p && Object.hasOwn(props, p.prop)).map(p => {
        return { prop: p.prop, x: number(p.x, 0, 600, base.x), y: number(p.y, 0, 400, base.y), size: number(p.size, 4, 120, 32) };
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
  let activeField, choices = [];

  function pictureChoice(id, option) {
    const i = option.index;
    let art, label = option.text, detail = '';
    if (id === 'zoneSlot') {
      const obj = list()[i];
      art = obj.art || 'props/' + obj.prop;
      label = (i + 1) + ' · ' + (kind === 'stories' ? zone().events[i].caption : assetLabel(art));
      detail = '가로 ' + obj.x + ' · 세로 ' + obj.y + ' · 높이 ' + Math.round(obj.size);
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
    return { value: option.value, label, detail, src: art ? 'assets/scenes/picnic/' + art + '.png' : 'assets/scenes/picnic/ui/preview.png' };
  }
  function syncPictureField(id) {
    const select = $(id), trigger = triggers.get(id), option = select.selectedOptions[0];
    trigger.disabled = select.disabled || !option;
    const img = trigger.querySelector('img'), name = trigger.querySelector('span');
    if (option) {
      const choice = pictureChoice(id, option);
      img.src = choice.src; img.hidden = false; name.textContent = choice.label;
      trigger.title = choice.label;
    } else {
      img.hidden = true; name.textContent = '선택할 항목 없음'; trigger.title = '';
    }
    trigger.setAttribute('aria-label', select.dataset.label + ' · ' + name.textContent);
  }
  function drawChoices() {
    grid.replaceChildren();
    const term = search.value.trim().toLocaleLowerCase();
    const select = $(activeField);
    for (const choice of choices) {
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
        picker.close();
        select.dispatchEvent(new Event('change', { bubbles: true }));
        syncPictureField(select.id);
      };
      grid.append(b);
    }
    $('pictureEmpty').hidden = grid.childElementCount > 0;
  }
  for (const id of pictureFields) {
    const select = $(id), field = select.parentElement, trigger = document.createElement('button');
    select.dataset.label = field.firstChild.textContent.trim();
    trigger.id = id + 'Button'; trigger.type = 'button'; trigger.className = 'picture-trigger';
    trigger.setAttribute('aria-haspopup', 'dialog'); trigger.setAttribute('aria-controls', picker.id);
    const img = new Image(); img.alt = '';
    trigger.append(img, document.createElement('span'));
    field.htmlFor = trigger.id; select.hidden = true; select.after(trigger); triggers.set(id, trigger);
    trigger.onclick = () => {
      activeField = id;
      choices = [...select.options].map(option => pictureChoice(id, option));
      $('pictureTitle').textContent = select.dataset.label;
      search.value = ''; drawChoices(); picker.showModal(); grid.scrollTop = 0; search.focus();
    };
  }
  search.oninput = drawChoices;
  $('pictureClose').onclick = () => picker.close();

  function options(id, labels, selected) {
    $(id).replaceChildren(...labels.map((label, i) => new Option(label, String(i))));
    $(id).selectedIndex = selected;
  }
  function preview() {
    rendered = buildScene(THEMES.find(th => th.id === 'picnic'), 1000, draft);
    paintPreview();
  }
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
  }
  function showLook() {
    const values = comparing ? savedLook : draftLook;
    for (const field of Object.keys(values)) {
      $(field).value = values[field];
      document.querySelector('output[for="' + field + '"]').value = values[field] + '%';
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
  $('lookCompare').onclick = () => { comparing = !comparing; updateLook(); };
  $('lookReset').onclick = () => { draftLook = { ...picnicLookDefault }; comparing = false; updateLook(); };
  function showItem() {
    if (kind === 'stories') event = slot;
    options('zoneEvent', zone().events.map((e, i) => (i + 1) + ' · ' + e.caption.slice(0, 23)), event);
    $('zoneCaption').value = zone().events[event]?.caption ?? '';
    $('zoneEvent').disabled = $('zoneCaption').disabled = !zone().events.length;
    $('zoneKind').value = kind;
    options('zoneSlot', list().map((p, i) => {
      const label = kind === 'stories' ? zone().events[i].caption.slice(0, 24) : props[p.prop] || assetLabel(p.art);
      return (i + 1) + ' · ' + label;
    }), slot);
    $('zonePropLabel').hidden = kind !== 'landmarks' || !item();
    if (kind === 'landmarks' && item()) $('zoneProp').value = item().prop;
    if ($('zoneAsset').dataset.kind !== kind) {
      const choices = kind === 'stories' ? [...storyArt.keys()] : kind === 'landmarks' ? Object.keys(props).map(p => 'props/' + p) :
        [...catalogue.keys()].filter(art => art.startsWith(kind + '/'));
      choices.sort((a,b) => assetLabel(a).localeCompare(assetLabel(b), 'ko'));
      $('zoneAsset').replaceChildren(...choices.map(art => new Option(assetLabel(art), art)));
      $('zoneAsset').dataset.kind = kind;
    }
    for (const id of ['zoneDuplicate','zoneDelete','zoneSlot','zoneX','zoneY','zoneSize']) $(id).disabled = !item();
    syncNumbers();
    for (const id of pictureFields) syncPictureField(id);
    preview();
  }
  function syncNumbers() {
    const obj = item();
    $('zoneX').value = obj?.x ?? ''; $('zoneY').value = obj?.y ?? ''; $('zoneSize').value = obj ? +obj.size.toFixed(2) : '';
  }
  function showZone() {
    options('zoneChoice', draft.map(z => z.name), index);
    $('zoneName').value = zone().name; $('zoneConcept').value = zone().concept;
    showItem();
  }
  $('zoneProp').replaceChildren(...Object.entries(props).map(([id, label]) => new Option(label, id)));
  $('editPicnic').onclick = () => {
    const project = readProject();
    savedLook = project.look; draftLook = { ...savedLook }; comparing = false; showLook();
    draft = project.zones; series = project.series; seriesIdx = 0; showSeries();
    index = slot = event = 0; kind = 'landmarks';
    $('zoneStatus').textContent = '저장하면 이 브라우저의 피크닉 게임에 적용돼요.';
    dialog.showModal(); showZone();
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
    slot = list().length - 1; showItem(); if (kind === 'stories') showSeries();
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
  $('zoneConcept').oninput = e => { zone().concept = e.target.value; };
  $('zoneCaption').oninput = e => {
    zone().events[event].caption = e.target.value;
    $('zoneEvent').options[event].text = (event + 1) + ' · ' + e.target.value.slice(0, 23);
    if (kind === 'stories') $('zoneSlot').options[slot].text = $('zoneEvent').options[event].text;
    syncPictureField('zoneEvent'); syncPictureField('zoneSlot');
  };
  for (const [id, field] of [['zoneX','x'], ['zoneY','y'], ['zoneSize','size']]) {
    $(id).onchange = e => {
      const el = e.target;
      item()[field] = number(el.valueAsNumber, Number(el.min), Number(el.max), item()[field]); showItem();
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
    let empty = false;
    if (!resize) {
      const x = p.x * rendered.W / 600, y = p.y * rendered.H / 400;
      const inside = o => x >= o.bx0 && x < o.bx1 && y >= o.by0 && y < o.by1;
      const selected = item();
      const ent = (selected && rendered.ents.find(o => (o.editObject || o.landmark) === selected && inside(o))) ||
        rendered.ents.findLast(o => (o.editObject || o.landmark) && inside(o) &&
          opaque(o, (x - o.bx0) / (o.bx1 - o.bx0), (y - o.by0) / (o.by1 - o.by0)));
      if (ent) {
        const next = draft.indexOf(ent.zone);
        if (index !== next) event = 0;
        index = next; kind = ent.landmark ? 'landmarks' : ent.editObject.art.split('/')[0];
        slot = list().indexOf(ent.editObject || ent.landmark); showZone();
      } else empty = true;
    }
    const obj = item();
    if (!obj) return;
    drag = { id: e.pointerId, obj, x: obj.x, y: obj.y, size: obj.size, start: p, resize, empty };
    map.setPointerCapture(e.pointerId);
  };
  function move(e) {
    if (!drag || drag.id !== e.pointerId || drag.empty) return;
    const p = point(e), d = drag;
    if (d.resize) d.obj.size = number(d.size + d.start.y - p.y, 4, 120, d.size);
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
    if (drag.empty && Math.hypot(p.x - drag.start.x, p.y - drag.start.y) < 3) {
      drag.obj.x = number(p.x, 0, 600, drag.x); drag.obj.y = number(p.y, 0, 400, drag.y);
    } else if (p.x !== drag.start.x || p.y !== drag.start.y) move(e);
    drag = null; syncNumbers(); preview();
  };
  map.onlostpointercapture = map.onpointercancel = () => {
    if (!drag) return;
    const {obj, x, y, size} = drag; Object.assign(obj, { x, y, size }); drag = null; syncNumbers(); preview();
  };
  $('zoneReset').onclick = () => {
    draft[index] = editableZone(picnicStoryZones[index]); slot = event = 0; showZone(); showSeries();
  };
  $('zoneCancel').onclick = () => dialog.close();
  $('zoneSave').onclick = () => {
    const unnamed = series.findIndex(s => !s.name.trim());
    if (unnamed >= 0) {
      seriesIdx = unnamed; $('seriesPanel').open = true; showSeries(); $('seriesName').focus();
      $('zoneStatus').textContent = '연작 이름을 입력해 주세요.'; return;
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
      changes[z.id] = { name: z.name, concept: z.concept, landmarks: z.landmarks,
        deleted: picnicObjects(picnicStoryZones[i]).map(o => o.id).filter(id => !remaining.has(id)),
        added: z.objects.filter(o => o.id.startsWith('added-')).map(({id,art}) => ({id,art})),
        objects: Object.fromEntries(z.objects.map(({id, x, y, size}) => [id, {x, y, size}])),
        stories: z.events.map(({id, image, caption, layout: {x, y, size}}) => ({id, image, caption, x, y, size})) };
    }
    try { localStorage.setItem(key, JSON.stringify(changes)); }
    catch { $('zoneStatus').textContent = '브라우저에 저장하지 못했어요. 저장 공간 설정을 확인해 주세요.'; return; }
    dialog.close();
  };
  return { zones, readProject };
})();
