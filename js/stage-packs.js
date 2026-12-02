'use strict';

/* 네 번째 이후 스테이지는 assets/scenes/<id>/stories/stage.js 한 파일에 배치·부탁·대사를 모두 담아 여기에 등록한다.
   ready: 배경과 고정 친구 그림이 다 들어와 타이틀에 공개할 때 true 로 바꾼다.
   주소에 ?stage=<id>&draft 를 붙이면 그림이 없어도 크림색 도면과 자리표 그림으로 뼈대를 점검할 수 있다.
   pack 필드: id, order, name, sub, swatch, surround, ready, look, night, lights, zones, hides, labels, mySpot,
   sharedArt, ambient, requests, clues, voices, propLines, guestLines */
const stagePacks = {};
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
function addLocalScenes(zones, voices, labels, additions) {
  for (const zone of zones) {
    for (const [art, x, y, size, name, caption] of additions[zone.id] || []) {
      const [kind, id] = art.split('/');
      if (kind === 'stories') {
        zone.events.push({ image: id, layout: { x, y, size }, caption });
        continue;
      }
      if (zone.scenery) {
        zone.scenery.push([art, x - zone.x, y - zone.y, size / figureHeight(y)]);
      } else {
        zone.objects.push({ art, x, y, size });
      }
      labels[art] = name;
      voices[id] = caption;
    }
  }
}
