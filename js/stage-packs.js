'use strict';

/* 네 번째 이후 스테이지는 assets/scenes/<id>/stories/stage.js 한 파일에 배치·부탁·대사를 모두 담아 여기에 등록한다.
   ready: 배경과 고정 친구 그림이 다 들어와 타이틀에 공개할 때 true 로 바꾼다.
   주소에 ?stage=<id>&draft 를 붙이면 그림이 없어도 크림색 도면과 자리표 그림으로 뼈대를 점검할 수 있다.
   pack 필드: id, order, name, sub, swatch, surround, ready, look, night, lights, zones, hides, labels, mySpot,
   sharedArt, ambient, requests, clues, voices, propLines, guestLines */
const stagePacks = {};
/* 다른 스테이지에서 빌려 오는 배경 소품의 목록 이름 */
const sharedPropLabels = {
  'tea-set': '찻잔 세트', 'flower-basket': '꽃바구니', 'lemonade': '레모네이드', 'pie-box': '파이 상자', 'wildflower-pot': '들꽃 화분',
  'gift-pinwheel': '바람개비', 'picture-books': '그림책 더미', 'gift-mini-pots': '꼬마 화분들', 'gift-teapot-vase': '주전자 꽃병',
  'petal-basket': '꽃잎 바구니', 'umbrella-stand': '우산꽂이', 'tea-tray-tower': '3단 찻쟁반', 'gift-strawberry-cake': '딸기 케이크',
  'flower-buckets': '꽃 양동이 줄', 'ribbon-basket': '리본 바구니', 'trail-sign': '길 안내 팻말', 'tea-chest': '찻잎 상자',
  'letter-rack': '편지꽂이', 'bread-basket': '빵 바구니', 'delivery-bike': '배달 자전거', 'fruit-crates': '과일 상자',
  'apple-pear-basket': '사과배 바구니', 'stump-seats': '그루터기 의자', 'reading-cushions': '책 읽는 방석', 'honey-jars': '꿀단지',
  'picnic-lantern': '피크닉 등불', 'jam-hamper': '잼 바구니', 'plum-barrow': '자두 손수레', 'seed-sacks': '씨앗 자루',
  'straw-basket': '밀짚 바구니', 'pumpkin-lantern': '호박 등불', 'leaf-pile': '낙엽 더미', 'chestnut-basket': '밤 바구니',
  'tea-tin-stack': '차 깡통 탑', 'firewood-pile': '장작 더미', 'cocoa-pot': '코코아 주전자', 'orange-basket': '귤 바구니',
  'pastry-cart': '과자 수레', 'tart-stand': '타르트 접시', 'mini-sled': '꼬마 썰매', 'snowman': '눈사람', 'lamp-post-snow': '눈 쌓인 가로등',
  'yarn-basket': '털실 바구니', 'boot-row': '장화 줄',
};
const draftStageId = (() => {
  const q = new URLSearchParams(location.search);
  return q.has('draft') ? q.get('stage') : null;
})();
function registerStage(pack) {
  pack.sharedArt = new Map([['props/picnic-blanket', 'picnic'], ...(pack.sharedArt || [])]);
  // 배경 효과가 다른 스테이지의 움직임 그림을 빌리면 그 그림은 원래 스테이지 폴더에서 읽는다.
  for (const fx of pack.effects || []) if (fx.from) for (const fr of fx.frames) pack.sharedArt.set('ambient/' + fr, fx.from);
  if (pack.celebrateFrom) for (const fr of pack.celebrate || []) pack.sharedArt.set('ambient/' + fr, pack.celebrateFrom);
  /* visitors: [이름, x, y, 원래 스테이지='picnic'] — 다른 스테이지 구경꾼을 가장 가까운 구역에 세운다. */
  const center = zone => {
    const pts = zone.objects.filter(o => o.art.startsWith('animals/'));
    return [pts.reduce((s, o) => s + o.x, 0) / pts.length, pts.reduce((s, o) => s + o.y, 0) / pts.length];
  };
  const centers = pack.zones.map(center);
  // 고정 친구 바로 앞(조금 아래)에 선 무리는 고정 친구를 가리므로 뺀다.
  const fixedObjs = pack.requests.flatMap(r => r.fixed).map(id => pack.zones.flatMap(z => z.objects).find(o => o.art === "animals/" + id)).filter(Boolean);
  const coversFixed = (x, y) => fixedObjs.some(o => Math.abs(x - o.x) < o.size * .9 && y > o.y - 2 && y < o.y + 20);
  pack.crowd = (pack.crowd || []).filter(([, x, y]) => !coversFixed(x, y));
  pack.hides = pack.hides.filter(([x, y]) => !coversFixed(x, y));
  pack.visitors = (pack.visitors || []).filter(([, x, y]) => !coversFixed(x, y));
  /* moreStories: [{ zone, image, x, y, size, caption }] — 구역에 이야기 장면을 더하고, 장면 자리에 서 있던 무리는 비킨다 */
  for (const st of pack.moreStories || []) {
    const zone = pack.zones.find(z => z.id === st.zone) || pack.zones[0];
    zone.events.push({ image: st.image, layout: { x: st.x, y: st.y, size: st.size }, caption: st.caption });
    pack.crowd = pack.crowd.filter(([, x, y]) => Math.abs(x - st.x) > st.size * .5 || y < st.y - st.size * .55 || y > st.y + 3); // 장면 한가운데 선 무리만 비킨다(밀도 유지)
  }
  /* locals: { 이름: [이름표, 대사] } — 그 스테이지 고유 구경꾼. 무리 자리를 고르게 골라 피크닉 구경꾼과 바꿔 세운다 */
  const locals = Object.entries(pack.locals || {});
  locals.forEach(([name, [label, line]], i) => {
    pack.labels['animals/' + name] = label;
    pack.voices[name] = line;
    if (!pack.crowd.length) return;
    const k = Math.floor((i + .5) * pack.crowd.length / locals.length);
    pack.crowd[k] = [name, pack.crowd[k][1], pack.crowd[k][2], pack.id];
  });
  for (const [name, x, y, owner = "picnic"] of (pack.visitors || []).concat(pack.crowd || [])) {
    const art = 'animals/' + name;
    let best = 0;
    centers.forEach(([cx, cy], i) => { if (Math.hypot(x - cx, y - cy) < Math.hypot(x - centers[best][0], y - centers[best][1])) best = i; });
    pack.zones[best].objects.push({ art, x, y, size: Math.round((15 + y * .041) * 10) / 10 });
    pack.sharedArt.set(art, owner);
  }
  /* props: [그림 이름, x, y, 높이, 뒤집기 1/0, 원래 스테이지(비우면 이 스테이지)] — 빈 땅을 채우는 배경 소품. 가장 가까운 구역에 넣는다 */
  for (const [name, x, y, size, flip, owner] of pack.props || []) {
    const art = 'props/' + name;
    let best = 0;
    centers.forEach(([cx, cy], i) => { if (Math.hypot(x - cx, y - cy) < Math.hypot(x - centers[best][0], y - centers[best][1])) best = i; });
    pack.zones[best].objects.push(flip ? { art, x, y, size, flip: true } : { art, x, y, size });
    if (owner && owner !== pack.id) pack.sharedArt.set(art, owner);
    if (!pack.labels[art]) pack.labels[art] = sharedPropLabels[name] || '소품';
  }
  /* 구경꾼 바로 뒤(조금 위쪽) 두 자리를 숨는 자리 후보로 더한다. 손님이 서면 앞의 구경꾼이 아랫부분을 가려 준다 */
  // 고정 친구 바로 앞자리는 빼서, 손님이 고정 친구를 가리지 않게 한다.
  const fixedSpots = pack.requests.flatMap(r => r.fixed).map(id => pack.zones.flatMap(z => z.objects).find(o => o.art === 'animals/' + id)).filter(Boolean);
  pack.coverSpots = (pack.visitors || []).flatMap(([, x, y]) => [[x - 4, y - 9], [x + 7, y - 8]])
    .filter(([x, y]) => !fixedSpots.some(o => Math.abs(x - o.x) < o.size * .55 && y > o.y - 4 && y < o.y + 18));
  stagePacks[pack.id] = pack;
}
/* 등록 순서와 상관없이 기획 순서(order)대로 늘어놓는다. */
function stagePackList() {
  return Object.values(stagePacks).sort((a, b) => a.order - b.order);
}

// 구역별 배치 행은 그림, 발 위치, 높이, 목록 이름, 눌렀을 때의 설명 순서다.
function figureHeight(y) { return 20 + 0.045 * y; }
// 자동 배치의 원래 좌표는 교체 대상과 구역을 결정한다. 같은 그림이 여러 번 나오므로
// 등록과 교체가 끝난 다음 [그림, 원래 x, y, 새 x, y]로 해당 인스턴스만 옮긴다.
function refineStageSpots(pack, moves) {
  const spots = new Map();
  for (const zone of pack.zones) {
    for (const o of zone.objects) spots.set([o.art, o.x, o.y].join(), o);
    for (const { image, layout } of zone.events) {
      if (layout) spots.set(['stories/' + image, layout.x, layout.y].join(), layout);
    }
  }
  for (const [art, x, y, toX, toY] of moves) {
    const item = spots.get([art, x, y].join());
    if (item) { item.x = toX; item.y = toY; }
  }
}
function addLocalScenes(zones, voices, labels, additions) {
  for (const zone of zones) {
    for (const [art, x, y, size, name, caption, savedId] of additions[zone.id] || []) {
      const [kind, id] = art.split('/');
      if (kind === 'stories') {
        zone.events.push({ image: id, layout: { x, y, size }, caption });
        continue;
      }
      if (zone.scenery) {
        zone.scenery.push([art, x - zone.x, y - zone.y, size / figureHeight(y), savedId]);
      } else {
        zone.objects.push({ art, x, y, size });
      }
      labels[art] = name;
      voices[id] = caption;
    }
  }
}

// 검수한 피크닉 구경꾼 자리를 비우고 같은 수의 현지 친구를 지정한 구역에 놓는다.
function replaceStageVisitors(pack, replacements) {
  for (const [zoneId, rows] of Object.entries(replacements)) {
    const zone = pack.zones.find(z => z.id === zoneId);
    for (const [oldZone, oldKey, oldX, oldY, key, x, y, size, name, line] of rows) {
      const previous = pack.zones.find(z => z.id === oldZone);
      const index = previous.objects.findIndex(o => o.art === 'animals/' + oldKey && o.x === oldX && o.y === oldY);
      if (index < 0) throw new Error('교체할 구경꾼을 찾지 못했습니다: ' + oldKey);
      const [retired] = previous.objects.splice(index, 1);
      if (!pack.zones.some(z => z.objects.some(item => item.art === retired.art))) {
        pack.sharedArt.delete(retired.art);
      }
      const art = 'animals/' + key;
      zone.objects.push({ art, x, y, size });
      pack.labels[art] = name;
      pack.voices[key] = line;
      // 새로 그린 친구는 현재 스테이지의 원화를 쓴다.
      pack.sharedArt.delete(art);
    }
  }
}
