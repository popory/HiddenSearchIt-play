'use strict';
/* ============================================================
   꼭꼭 숨어라! — 소품 그리기
   PROPS: 깊이 정렬되는 입체 소품 / FLATS: 바닥에 깔리는 것
   box  = [x0, y0, x1, y1] 기준점(바닥 가운데) 기준 경계
   foot = [가로반지름, 세로반지름, (중심 y 오프셋)] 사람이 설 수 없는 자리
   hide = 뒤에 숨기 좋은 낮은 소품
   ============================================================ */
const PROPS = {};
function defProp(name, box, foot, draw, extra) { PROPS[name] = Object.assign({ box, foot, draw }, extra || {}); }

/* ---------- 공통 ---------- */
defProp('tree', [-30, -88, 30, 4], [9, 5], (ctx, p) => {
  shadow(ctx, 24, 6);
  rr(ctx, -4.5, -30, 9, 30, 2); fs(ctx, '#8a5a33');
  const g = p.c1 || '#4fae4a';
  circ(ctx, -13, -46, 15); fs(ctx, g); circ(ctx, 13, -46, 15); fs(ctx, g); circ(ctx, 0, -62, 19); fs(ctx, g);
  circ(ctx, 0, -50, 14); ctx.fillStyle = g; ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; circ(ctx, -5, -67, 7); ctx.fill(); circ(ctx, 10, -52, 4.5); ctx.fill();
  if (p.fruit) { for (const q of [[-13, -48], [4, -58], [14, -43], [-3, -40], [8, -71]]) { circ(ctx, q[0], q[1], 2.4); fs(ctx, p.fruit, 0.8); } }
});

defProp('pine', [-25, -92, 25, 4], [8, 5], (ctx, p) => {
  shadow(ctx, 20, 5);
  rr(ctx, -3.5, -16, 7, 16, 1.5); fs(ctx, '#7b4f2c');
  const g = p.c1 || '#2f8f5b';
  for (const t of [[23, -12, -46], [18, -36, -68], [12.5, -58, -90]]) {
    const w = t[0], y0 = t[1], y1 = t[2];
    poly(ctx, [-w, y0, w, y0, 0, y1]); fs(ctx, g);
    if (p.snow) {
      const m = y0 + (y1 - y0) * 0.55;
      poly(ctx, [-w * 0.45, m, -w * 0.2, m + 3.5, 0, m, w * 0.2, m + 3.5, w * 0.45, m, 0, y1]);
      ctx.fillStyle = '#ffffff'; ctx.fill();
    }
  }
});

defProp('palm', [-42, -100, 42, 4], [7, 4], (ctx, p) => {
  shadow(ctx, 22, 5);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-8, -40, 6, -78);
  ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.stroke(); ctx.strokeStyle = '#b98548'; ctx.lineWidth = 6.4; ctx.stroke();
  for (const a of [2.85, -2.75, -2.05, -1.1, -0.4, 0.3]) {
    ctx.save(); ctx.translate(6, -78); ctx.rotate(a); if (Math.cos(a) < 0) ctx.scale(1, -1);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(18, -13, 37, 3); ctx.quadraticCurveTo(18, -2, 0, 0); ctx.closePath();
    fs(ctx, '#3fae5a'); ctx.restore();
  }
  circ(ctx, 3, -75, 3.2); fs(ctx, '#7b4f2c'); circ(ctx, 9.5, -74, 3.2); fs(ctx, '#7b4f2c');
});

defProp('bush', [-20, -24, 20, 3], [15, 4], (ctx, p) => {
  shadow(ctx, 18, 4);
  const g = p.c1 || '#58b35a';
  circ(ctx, -9, -9, 9); fs(ctx, g); circ(ctx, 9, -9, 9); fs(ctx, g); circ(ctx, 0, -13.5, 10.5); fs(ctx, g);
  ctx.fillStyle = g; ctx.fillRect(-11, -12, 22, 10);
  if (p.dot) { for (const q of [[-9, -11], [2, -17], [10, -8], [-2, -7]]) { circ(ctx, q[0], q[1], 1.9); fs(ctx, p.dot, 0.7); } }
}, { hide: true });

defProp('bench', [-25, -24, 25, 3], [23, 4], (ctx, p) => {
  shadow(ctx, 23, 3.5);
  rr(ctx, -20, -10, 3, 10, 1); fs(ctx, '#555b6e'); rr(ctx, 17, -10, 3, 10, 1); fs(ctx, '#555b6e');
  rr(ctx, -23, -23, 46, 8, 2); fs(ctx, p.c1 || '#b07a45'); rr(ctx, -23, -13, 46, 5, 2); fs(ctx, p.c1 || '#b07a45');
}, { hide: true });

defProp('lamp', [-9, -86, 9, 3], [4, 3], (ctx) => {
  shadow(ctx, 8, 2.5);
  rr(ctx, -1.8, -66, 3.6, 66, 1.5); fs(ctx, '#3d4a63'); rr(ctx, -4.5, -4, 9, 4, 1.5); fs(ctx, '#3d4a63');
  poly(ctx, [-6, -66, 6, -66, 4.5, -78, -4.5, -78]); fs(ctx, '#ffe98a');
  poly(ctx, [-7.5, -78, 7.5, -78, 0, -84.5]); fs(ctx, '#3d4a63');
});

defProp('rock', [-19, -19, 19, 3], [15, 4], (ctx, p) => {
  shadow(ctx, 17, 4);
  ctx.beginPath(); ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-18, -12, -7, -16); ctx.quadraticCurveTo(4, -20, 12, -11);
  ctx.quadraticCurveTo(19, -5, 15, 0); ctx.closePath(); fs(ctx, p.c1 || '#9aa3b5');
  ctx.beginPath(); ctx.moveTo(-8, -11); ctx.quadraticCurveTo(-2, -14, 4, -12);
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.6; ctx.stroke();
}, { hide: true });

defProp('pile', [-24, -23, 24, 3], [20, 4], (ctx, p) => {
  ctx.beginPath(); ctx.moveTo(-23, 0); ctx.quadraticCurveTo(-18, -22, -4, -19); ctx.quadraticCurveTo(8, -26, 16, -12);
  ctx.quadraticCurveTo(24, -8, 23, 0); ctx.closePath(); fs(ctx, p.c1 || '#ffffff');
  ctx.beginPath(); ctx.moveTo(-12, -6); ctx.quadraticCurveTo(-4, -12, 6, -7);
  ctx.strokeStyle = p.c2 || 'rgba(120,160,210,.5)'; ctx.lineWidth = 1.5; ctx.stroke();
}, { hide: true });

defProp('crate', [-13, -23, 13, 3], [12, 4], (ctx, p) => {
  shadow(ctx, 13, 3);
  if (p.fruit) { for (const x of [-6, 0, 6]) { circ(ctx, x, -20, 3.4); fs(ctx, p.fruit, 1); } }
  rr(ctx, -11, -19, 22, 19, 1.5); fs(ctx, '#c9975b');
  ctx.beginPath(); ctx.moveTo(-11, -12.5); ctx.lineTo(11, -12.5); ctx.moveTo(-11, -6); ctx.lineTo(11, -6);
  ctx.strokeStyle = 'rgba(42,33,54,.55)'; ctx.lineWidth = 0.9; ctx.stroke();
}, { hide: true });

defProp('sign', [-16, -40, 16, 3], [4, 3], (ctx, p) => {
  shadow(ctx, 7, 2.2);
  rr(ctx, -1.7, -34, 3.4, 34, 1); fs(ctx, '#8a5a33');
  poly(ctx, [-14, -38, 9, -38, 15, -32, 9, -26, -14, -26]); fs(ctx, p.c1 || '#f4d7a0');
  line(ctx, -9, -34, 6, -34, 'rgba(42,33,54,.5)', 1); line(ctx, -9, -30, 3, -30, 'rgba(42,33,54,.5)', 1);
});

defProp('key', [-11, -9, 11, 5], null, (ctx, p) => {
  ctx.translate(0, -2); ctx.rotate(p.rot || 0);
  const c = p.c1 || '#ffcc33';
  rr(ctx, -2, -1.4, 11.5, 2.8, 1); fs(ctx, c, 1.1);
  rr(ctx, 5, 1, 1.9, 3, 0.4); fs(ctx, c, 1); rr(ctx, 7.7, 1, 1.5, 2.3, 0.4); fs(ctx, c, 1);
  circ(ctx, -5, 0, 4.4); fs(ctx, c, 1.1);
  circ(ctx, -5, 0, 1.7); fs(ctx, 'rgba(42,33,54,.35)', 0.9);
});

defProp('balloon', [-12, -64, 13, 3], null, (ctx, p) => {
  rr(ctx, -3, -4, 6, 4, 1); fs(ctx, '#7b6f8c', 1);
  ctx.beginPath(); ctx.moveTo(0, -4); ctx.quadraticCurveTo(4, -22, 1, -40);
  ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();
  if (p.star) { star(ctx, 1, -50, 11, 5.2); fs(ctx, p.c1); }
  else { ell(ctx, 1, -50, 7.4, 9); fs(ctx, p.c1); poly(ctx, [1, -41.4, -0.8, -38.8, 2.8, -38.8]); fs(ctx, p.c1, 1); }
  ell(ctx, -1.5, -53.5, 1.5, 2.5, -0.5); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
});

defProp('rope', [-150, -28, 150, 0], null, (ctx, p) => {
  const L = p.len;
  line(ctx, -L, -24, L, -24, INK, 3.4); line(ctx, -L, -24, L, -24, '#d9b36c', 1.8);
  rr(ctx, -3, -26.5, 6, 11, 1); fs(ctx, '#e8453c', 1);
});

defProp('basket', [-10, -15, 10, 3], null, (ctx) => {
  ctx.beginPath(); ctx.arc(0, -8, 7, Math.PI, TAU); ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.strokeStyle = '#b07a45'; ctx.lineWidth = 1.2; ctx.stroke();
  poly(ctx, [-8.5, -8, 8.5, -8, 6.5, 0, -6.5, 0]); fs(ctx, '#d9a066');
  line(ctx, -7.6, -4, 7.6, -4, 'rgba(42,33,54,.45)', 0.8);
});

defProp('fire', [-15, -31, 15, 6], [15, 7, 0], (ctx) => {
  ell(ctx, 0, 1, 14, 5); fs(ctx, '#8d889c'); ell(ctx, 0, 0.5, 10.5, 3.4); fs(ctx, '#3a3350', 0);
  limb(ctx, -9, -1, 8, -5, '#8a5a33', 3); limb(ctx, 9, -1, -8, -5, '#8a5a33', 3);
  ctx.beginPath(); ctx.moveTo(-8, -4); ctx.quadraticCurveTo(-11, -15, -3, -20); ctx.quadraticCurveTo(-3, -26, 1, -30);
  ctx.quadraticCurveTo(3, -22, 7, -18); ctx.quadraticCurveTo(11, -11, 8, -4); ctx.closePath(); fs(ctx, '#f6712b');
  ctx.beginPath(); ctx.moveTo(-4, -4); ctx.quadraticCurveTo(-6, -12, 0, -18); ctx.quadraticCurveTo(5, -11, 4, -4); ctx.closePath(); fs(ctx, '#ffd23f', 0);
});

/* ---------- 해변 ---------- */
defProp('parasol', [-38, -80, 38, 4], [7, 4], (ctx, p) => {
  shadow(ctx, 26, 6);
  line(ctx, 0, 0, 0, -60, INK, 3.4); line(ctx, 0, 0, 0, -60, '#f4efe2', 1.6);
  const path = () => {
    ctx.beginPath(); ctx.moveTo(-36, -48); ctx.bezierCurveTo(-30, -84, 30, -84, 36, -48);
    ctx.quadraticCurveTo(27, -54, 18, -48); ctx.quadraticCurveTo(9, -54, 0, -48);
    ctx.quadraticCurveTo(-9, -54, -18, -48); ctx.quadraticCurveTo(-27, -54, -36, -48); ctx.closePath();
  };
  path(); ctx.fillStyle = p.c1; ctx.fill();
  ctx.save(); path(); ctx.clip(); ctx.fillStyle = p.c2;
  poly(ctx, [0, -80, -38, -44, -18, -44]); ctx.fill(); poly(ctx, [0, -80, 0, -44, 18, -44]); ctx.fill();
  ctx.restore();
  path(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  circ(ctx, 0, -76, 2.3); fs(ctx, p.c2, 1.1);
});

defProp('castle', [-23, -46, 23, 4], [20, 5], (ctx, p) => {
  shadow(ctx, 22, 4.5);
  const c = '#ecc873';
  poly(ctx, [-21, 0, 21, 0, 17, -12, -17, -12]); fs(ctx, c);
  for (const x of [-13, 13]) {
    rr(ctx, x - 5, -25, 10, 14, 1); fs(ctx, c);
    rr(ctx, x - 6, -28, 4.4, 4.4, 0.5); fs(ctx, c); rr(ctx, x + 1.6, -28, 4.4, 4.4, 0.5); fs(ctx, c);
  }
  rr(ctx, -6.5, -29, 13, 19, 1); fs(ctx, c);
  poly(ctx, [-8, -29, 8, -29, 0, -37.5]); fs(ctx, c);
  dome(ctx, 0, -0.2, 4.4); fs(ctx, '#b98f45', 1);
  line(ctx, 0, -37.5, 0, -45, INK, 1.3); poly(ctx, [0, -45, 8, -42.5, 0, -40]); fs(ctx, p.c1 || '#e8453c', 1);
});

defProp('ball', [-9, -16, 9, 3], null, (ctx, p) => {
  shadow(ctx, 6.5, 2);
  const cs = p.rainbow ? ['#e8453c', '#f08a24', '#ffd23f', '#35b56a', '#2f7fe0', '#8a5bd6']
    : [p.c1, '#ffffff', p.c2, '#ffffff', p.c1, '#ffffff'];
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(0, -7.5); ctx.arc(0, -7.5, 7.5, i * Math.PI / 3 - 0.5, (i + 1) * Math.PI / 3 - 0.5); ctx.closePath();
    ctx.fillStyle = cs[i]; ctx.fill();
  }
  circ(ctx, 0, -7.5, 7.5); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  circ(ctx, 0, -7.5, 1.7); fs(ctx, '#ffffff', 0.8);
});

defProp('tower', [-34, -120, 34, 4], [27, 8], (ctx) => {
  shadow(ctx, 30, 7);
  limb(ctx, -20, 0, -16, -52, '#c98d4f', 3.4); limb(ctx, 20, 0, 16, -52, '#c98d4f', 3.4);
  limb(ctx, -19, -6, 16, -46, '#c98d4f', 1.8); limb(ctx, 19, -6, -16, -46, '#c98d4f', 1.8);
  rr(ctx, -16, -93, 32, 38, 1.5); fs(ctx, '#fff7e6'); rr(ctx, -9, -85, 18, 13, 1); fs(ctx, '#8fd8f0');
  poly(ctx, [-23, -91, 23, -91, 15, -105, -15, -105]); fs(ctx, '#e8453c');
  rr(ctx, -27, -57, 54, 6, 1.5); fs(ctx, '#e0b074');
  for (const x of [-26, -13, -1.2, 11, 23.6]) { rr(ctx, x, -70, 2.4, 13, 0.6); fs(ctx, '#ffffff', 1); }
  rr(ctx, -27, -72, 54, 3.2, 1); fs(ctx, '#ffffff', 1);
  line(ctx, 15, -105, 15, -119, INK, 1.6); poly(ctx, [15, -119, 28, -115, 15, -111]); fs(ctx, '#ffd23f', 1.1);
});

defProp('icecart', [-31, -80, 31, 4], [27, 6], (ctx, p) => {
  shadow(ctx, 28, 5);
  for (const x of [-14, 14]) { circ(ctx, x, -6, 6); fs(ctx, '#555b6e'); circ(ctx, x, -6, 2); fs(ctx, '#dddddd', 1); }
  rr(ctx, -24, -33, 48, 25, 3); fs(ctx, p.c1 || '#ff9ec4');
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-23.3, -24, 46.6, 5);
  poly(ctx, [-3.4, -17, 3.4, -17, 0, -9.5]); fs(ctx, '#e2a85a', 0.9); circ(ctx, 0, -18.5, 3.2); fs(ctx, '#fff3d6', 0.9);
  line(ctx, 0, -33, 0, -62, INK, 2.6);
  const u = () => { ctx.beginPath(); ctx.moveTo(-29, -58); ctx.quadraticCurveTo(0, -92, 29, -58); ctx.closePath(); };
  stripes(ctx, u, p.c2 || '#ffffff', p.c1 || '#ff9ec4', -29, 29, 9.7);
});

defProp('boards', [-27, -68, 27, 3], [23, 4], (ctx, p) => {
  shadow(ctx, 23, 3.5);
  const cs = p.cs || ['#ff7a59', '#35c2b0', '#ffd23f'];
  [-14, 0, 14].forEach((x, i) => {
    ell(ctx, x, -34, 6.6, 32, (i - 1) * 0.07); fs(ctx, cs[i]);
    line(ctx, x + (i - 1) * 1.8, -60, x - (i - 1) * 1.8, -8, 'rgba(255,255,255,.7)', 1.4);
  });
  rr(ctx, -25, -10, 50, 4.5, 1.5); fs(ctx, '#b98548');
});

defProp('boat', [-35, -68, 35, 9], [32, 9, 0], (ctx, p) => {
  line(ctx, 0, -8, 0, -64, INK, 2.6);
  poly(ctx, [2.5, -62, 2.5, -15, 29, -15]); fs(ctx, p.c2 || '#ffffff');
  poly(ctx, [-2.5, -53, -2.5, -15, -21, -15]); fs(ctx, p.c1 || '#ffd23f');
  ctx.beginPath(); ctx.moveTo(-31, -11); ctx.lineTo(31, -11); ctx.quadraticCurveTo(27, 3, 14, 3); ctx.lineTo(-16, 3);
  ctx.quadraticCurveTo(-28, 3, -31, -11); ctx.closePath(); fs(ctx, p.c3 || '#e8453c');
  line(ctx, -27, -5.5, 27, -5.5, 'rgba(255,255,255,.75)', 1.5);
  ctx.beginPath(); ctx.ellipse(0, 4, 35, 4.4, 0, 0.1, Math.PI - 0.1); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.6; ctx.stroke();
});

defProp('buoy', [-8, -20, 8, 5], null, (ctx) => {
  poly(ctx, [-5.5, 0, 5.5, 0, 2.6, -14, -2.6, -14]); fs(ctx, '#e8453c');
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-3.8, -9, 7.6, 3);
  circ(ctx, 0, -16, 2.2); fs(ctx, '#ffd23f', 1);
  ctx.beginPath(); ctx.ellipse(0, 1.5, 8, 2.6, 0, 0.2, Math.PI - 0.2); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.3; ctx.stroke();
});

defProp('fin', [-15, -23, 15, 5], null, (ctx) => {
  ctx.beginPath(); ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-2, -16, 7, -21); ctx.quadraticCurveTo(4, -8, 10, 0); ctx.closePath(); fs(ctx, '#6c7488');
  ctx.beginPath(); ctx.ellipse(0, 1.5, 14, 3.4, 0, 0.2, Math.PI - 0.2); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.4; ctx.stroke();
});

defProp('crab', [-10, -12, 10, 2], null, (ctx) => {
  for (const sx of [-1, 1]) {
    line(ctx, sx * 5, -2, sx * 8.5, 0.4, INK, 1); line(ctx, sx * 4, -1, sx * 6.5, 1.4, INK, 1);
    limb(ctx, sx * 5.5, -6, sx * 8, -9, '#e8553c', 1.6); circ(ctx, sx * 8.5, -9.8, 2.1); fs(ctx, '#e8553c', 1);
  }
  ell(ctx, 0, -4, 6.6, 4.3); fs(ctx, '#e8553c');
  for (const x of [-2.1, 2.1]) { circ(ctx, x, -8.6, 1.3); fs(ctx, '#ffffff', 0.7); circ(ctx, x, -8.6, 0.5); fs(ctx, INK, 0); }
});

defProp('pail', [-9, -14, 12, 2], null, (ctx, p) => {
  line(ctx, 7, 0, 10.5, -11, '#8a5a33', 1.4); ell(ctx, 6.6, 0.2, 2.2, 1.5); fs(ctx, '#e8453c', 0.9);
  ctx.beginPath(); ctx.arc(0, -9, 5, Math.PI, TAU); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
  poly(ctx, [-5.4, -9, 5.4, -9, 3.8, 0, -3.8, 0]); fs(ctx, p.c1 || '#2f7fe0', 1.1);
});

defProp('hut', [-29, -88, 29, 4], [26, 7], (ctx, p) => {
  shadow(ctx, 28, 5);
  stripes(ctx, () => rr(ctx, -22, -56, 44, 56, 1.5), p.c1, '#ffffff', -22, 22, 7.34);
  rr(ctx, -7, -34, 14, 34, 1.5); fs(ctx, p.c2 || '#7b4f2c'); circ(ctx, 3.6, -17, 1.2); fs(ctx, '#ffd23f', 0.6);
  poly(ctx, [-28, -54, 28, -54, 0, -86]); fs(ctx, p.c2 || '#e8453c');
});

defProp('net', [-74, -58, 74, 3], null, (ctx) => {
  for (const x of [-70, 70]) { rr(ctx, x - 1.7, -55, 3.4, 55, 1); fs(ctx, '#7b6f8c'); }
  ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-68.3, -53, 136.6, 18);
  ctx.beginPath();
  for (let x = -63; x < 68; x += 7) { ctx.moveTo(x, -53); ctx.lineTo(x, -35); }
  for (const y of [-47, -41]) { ctx.moveTo(-68.3, y); ctx.lineTo(68.3, y); }
  ctx.strokeStyle = 'rgba(42,33,54,.45)'; ctx.lineWidth = 0.7; ctx.stroke();
  line(ctx, -68.3, -53, 68.3, -53, INK, 1.8); line(ctx, -68.3, -35, 68.3, -35, INK, 1.1);
});

/* ---------- 광장 ---------- */
defProp('fountain', [-94, -124, 94, 34], [100, 42, 0], (ctx) => {
  ell(ctx, 0, 0, 90, 32); fs(ctx, '#cfd6e4', 1.8); ell(ctx, 0, -4, 80, 26); fs(ctx, '#6cc9ee');
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.4;
  for (const q of [[-42, -2, 12], [38, 2, 14], [6, 10, 10], [-18, -16, 9]]) { ctx.beginPath(); ctx.ellipse(q[0], q[1], q[2], q[2] * 0.3, 0, 0, TAU); ctx.stroke(); }
  rr(ctx, -9, -54, 18, 52, 3); fs(ctx, '#cfd6e4');
  ctx.beginPath(); ctx.moveTo(-40, -56); ctx.quadraticCurveTo(0, -34, 40, -56); ctx.closePath(); fs(ctx, '#dfe5f0');
  ell(ctx, 0, -56, 40, 7); fs(ctx, '#8fd8f0');
  rr(ctx, -5, -86, 10, 30, 2); fs(ctx, '#cfd6e4');
  ctx.beginPath(); ctx.moveTo(-20, -86); ctx.quadraticCurveTo(0, -73, 20, -86); ctx.closePath(); fs(ctx, '#dfe5f0');
  ell(ctx, 0, -86, 20, 4); fs(ctx, '#8fd8f0');
  ctx.strokeStyle = 'rgba(255,255,255,.92)'; ctx.lineWidth = 2.4;
  for (const sx of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(0, -88); ctx.quadraticCurveTo(sx * 10, -124, sx * 25, -60); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx * 30, -56); ctx.quadraticCurveTo(sx * 54, -72, sx * 63, -8); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, -88); ctx.lineTo(0, -116); ctx.stroke();
});

defProp('stall', [-46, -86, 46, 4], [43, 8], (ctx, p) => {
  shadow(ctx, 44, 5);
  rr(ctx, -38, -76, 3.2, 76, 1); fs(ctx, '#8a5a33'); rr(ctx, 34.8, -76, 3.2, 76, 1); fs(ctx, '#8a5a33');
  const gs = p.goods || ['#e8453c', '#ffd23f', '#35b56a', '#f08a24'];
  for (let i = 0; i < 9; i++) { circ(ctx, -32 + i * 8, -33, 4.2); fs(ctx, gs[i % gs.length], 1); }
  rr(ctx, -40, -30, 80, 30, 2); fs(ctx, p.c3 || '#d9a066');
  line(ctx, -40, -21, 40, -21, 'rgba(42,33,54,.35)', 1);
  const aw = () => {
    ctx.beginPath(); ctx.moveTo(-44, -62); ctx.lineTo(-38, -84); ctx.lineTo(38, -84); ctx.lineTo(44, -62);
    for (let x = 44; x > -43; x -= 11) ctx.quadraticCurveTo(x - 5.5, -55, x - 11, -62);
    ctx.closePath();
  };
  stripes(ctx, aw, p.c1, '#ffffff', -44, 44, 11);
});

defProp('stage', [-172, -152, 172, 6], [176, 24], (ctx, p) => {
  rr(ctx, -150, -142, 300, 96, 3); fs(ctx, p.c1 || '#3b3f7a', 1.6);
  ctx.fillStyle = '#ffd23f';
  for (const q of [[-80, -112, 7], [-30, -124, 5], [40, -108, 8], [92, -126, 5], [-112, -92, 4], [4, -96, 5], [118, -94, 6]]) { star(ctx, q[0], q[1], q[2], q[2] * 0.45); ctx.fill(); }
  for (const sx of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sx * 152, -142); ctx.lineTo(sx * 116, -142); ctx.quadraticCurveTo(sx * 122, -90, sx * 140, -48);
    ctx.lineTo(sx * 152, -48); ctx.closePath(); fs(ctx, '#d6453d', 1.5);
  }
  rr(ctx, -158, -150, 316, 15, 3); fs(ctx, '#d6453d', 1.6);
  for (let x = -148; x < 150; x += 24.6) { ctx.beginPath(); ctx.arc(x + 12.3, -135, 12.3, 0, Math.PI); ctx.closePath(); fs(ctx, '#e8635b', 1.2); }
  poly(ctx, [-165, -26, 165, -26, 152, -50, -152, -50]); fs(ctx, '#d6a56a', 1.6);
  rr(ctx, -165, -26, 330, 26, 2); fs(ctx, '#9b6a3c', 1.6);
  ctx.beginPath(); for (let x = -132; x < 160; x += 33) { ctx.moveTo(x, -25); ctx.lineTo(x, -1); }
  ctx.strokeStyle = 'rgba(42,33,54,.35)'; ctx.lineWidth = 1; ctx.stroke();
});

defProp('house', [-68, -212, 68, 4], null, (ctx, p) => {
  const w = p.w, h = p.h;
  rr(ctx, -w, -h, 2 * w, h, 1.5); fs(ctx, p.c1, 1.6);
  if (p.roof === 'flat') { rr(ctx, -w - 4, -h - 10, 2 * w + 8, 12, 2); fs(ctx, p.c2, 1.6); }
  else { poly(ctx, [-w - 6, -h, w + 6, -h, 0, -h - 44]); fs(ctx, p.c2, 1.6); circ(ctx, 0, -h - 15, 6); fs(ctx, '#bfe6f7', 1.2); }
  for (let r = 0; r < p.rows; r++) for (let c = 0; c < 3; c++) {
    const x = -w + 2 * w * (c + 0.5) / 3, y = -h + 14 + r * 40;
    rr(ctx, x - 9, y, 18, 23, 2); fs(ctx, (r + c + p.rows) % 3 ? '#bfe6f7' : '#ffe98a', 1.2);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 23); ctx.moveTo(x - 9, y + 11); ctx.lineTo(x + 9, y + 11);
    ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.stroke();
    if ((r * 3 + c + (h | 0)) % 4 === 1) {
      rr(ctx, x - 10.5, y + 21, 21, 4.5, 1.5); fs(ctx, '#b07a45', 1);
      for (const dx of [-6, 0, 6]) { circ(ctx, x + dx, y + 20, 2.3); fs(ctx, '#e8453c', 0.6); }
    }
  }
  rr(ctx, -11, -36, 22, 36, 3); fs(ctx, p.c3, 1.4); circ(ctx, 6, -17, 1.5); fs(ctx, '#ffd23f', 0.7);
  if (p.awn) stripes(ctx, () => poly(ctx, [-w + 3, -47, w - 3, -47, w + 3, -35, -w - 3, -35]), p.awn, '#ffffff', -w - 3, w + 3, 9);
});

defProp('table', [-33, -80, 33, 5], [15, 5], (ctx, p) => {
  shadow(ctx, 24, 5);
  rr(ctx, -27, -9, 9, 9, 2); fs(ctx, '#b07a45'); rr(ctx, 18, -9, 9, 9, 2); fs(ctx, '#b07a45');
  line(ctx, 0, 0, 0, -60, INK, 3); line(ctx, 0, 0, 0, -60, '#f4efe2', 1.4);
  rr(ctx, -15, -20, 30, 4.4, 2); fs(ctx, '#ffffff');
  const u = () => { ctx.beginPath(); ctx.moveTo(-31, -56); ctx.quadraticCurveTo(0, -94, 31, -56); ctx.closePath(); };
  stripes(ctx, u, p.c1 || '#e8453c', '#ffffff', -31, 31, 10.3);
});

const STATUE = { skin: '#b8bfcc', hair: '#9aa3b5', hairStyle: 'short', top: { c1: '#aab2c2', pat: 'solid' }, bottom: { type: 'pants', c: '#9aa3b5' }, shoes: '#8d96a8', face: 'smile', sleeve: 'long', lift: 1 };
defProp('statue', [-23, -92, 23, 5], [20, 7], (ctx, p) => {
  shadow(ctx, 22, 5);
  rr(ctx, -17, -26, 34, 26, 2); fs(ctx, '#cfd6e4'); rr(ctx, -20, -31, 40, 6.5, 2); fs(ctx, '#dfe5f0');
  ctx.translate(0, -31);
  drawHuman(ctx, Object.assign({ pose: p.pose || 'wave', hat: p.hat }, STATUE));
});

/* ---------- 눈 마을 ---------- */
defProp('snowman', [-18, -61, 18, 3], [13, 4], (ctx, p) => {
  shadow(ctx, 15, 4);
  line(ctx, -8, -29, -17, -36, '#7b4f2c', 1.7); line(ctx, 8, -29, 17, -36, '#7b4f2c', 1.7);
  circ(ctx, 0, -11, 12); fs(ctx, '#ffffff'); circ(ctx, 0, -28, 9); fs(ctx, '#ffffff'); circ(ctx, 0, -41, 6.9); fs(ctx, '#ffffff');
  ctx.fillStyle = INK; circ(ctx, -2.4, -42.6, 0.95); ctx.fill(); circ(ctx, 2.4, -42.6, 0.95); ctx.fill();
  circ(ctx, 0, -30, 1.15); ctx.fill(); circ(ctx, 0, -25, 1.15); ctx.fill(); circ(ctx, 0, -13, 1.15); ctx.fill();
  poly(ctx, [0, -41.2, 7.4, -39.8, 0, -38.7]); fs(ctx, '#f08a24', 0.8);
  if (p.scarf) { rr(ctx, -7.2, -36.8, 14.4, 3.9, 1.8); fs(ctx, p.scarf, 1.1); rr(ctx, 3, -34.4, 3.9, 8.6, 1.4); fs(ctx, p.scarf, 1.1); }
  if (p.hat === 'top') {
    rr(ctx, -9, -48.8, 18, 2.8, 1.2); fs(ctx, '#3a3350', 1.1); rr(ctx, -5.8, -59.6, 11.6, 11.4, 1); fs(ctx, '#3a3350', 1.1);
    ctx.fillStyle = p.band || '#e8453c'; ctx.fillRect(-5.2, -52.4, 10.4, 2.4);
  } else if (p.hat === 'bucket') { poly(ctx, [-6.2, -47, 6.2, -47, 4.6, -56.5, -4.6, -56.5]); fs(ctx, p.hatC || '#8fa3bf', 1.1); }
  else if (p.hat === 'beanie') { dome(ctx, 0, -45.5, 6.6); fs(ctx, p.hatC || '#e8453c', 1.1); }
});

defProp('cabin', [-58, -128, 58, 4], [54, 12], (ctx, p) => {
  shadow(ctx, 56, 7);
  rr(ctx, 24, -100, 12, 28, 1); fs(ctx, '#9a5b4a');
  if (p.snow) { rr(ctx, 22, -103, 16, 5.4, 2.6); fs(ctx, '#ffffff'); }
  ctx.fillStyle = 'rgba(255,255,255,.8)'; circ(ctx, 31, -110, 5); ctx.fill(); circ(ctx, 37, -119, 6.6); ctx.fill();
  rr(ctx, -46, -52, 92, 52, 2); fs(ctx, '#a86f3d', 1.5);
  ctx.beginPath(); for (let y = -43.5; y < 0; y += 8.6) { ctx.moveTo(-46, y); ctx.lineTo(46, y); }
  ctx.strokeStyle = 'rgba(42,33,54,.4)'; ctx.lineWidth = 1; ctx.stroke();
  rr(ctx, -8, -31, 16, 31, 2); fs(ctx, '#6b4423'); circ(ctx, 4, -15, 1.3); fs(ctx, '#ffd23f', 0.6);
  for (const x of [-36, 18]) { rr(ctx, x, -37, 18, 16, 2); fs(ctx, '#ffe98a', 1.2); line(ctx, x + 9, -37, x + 9, -21, INK, 0.9); line(ctx, x, -29, x + 18, -29, INK, 0.9); }
  poly(ctx, [-55, -49, 55, -49, 0, -94]); fs(ctx, p.snow ? '#ffffff' : '#c0543d', 1.5);
  if (p.snow) { ctx.beginPath(); ctx.moveTo(-40, -53.5); ctx.lineTo(40, -53.5); ctx.strokeStyle = 'rgba(120,160,210,.5)'; ctx.lineWidth = 1.6; ctx.stroke(); }
});

defProp('igloo', [-34, -36, 34, 4], [31, 8], (ctx) => {
  shadow(ctx, 33, 5);
  dome(ctx, 0, 0, 31); fs(ctx, '#f6fbff', 1.5);
  ctx.beginPath(); ctx.arc(0, 0, 22, Math.PI, TAU); ctx.moveTo(-13, 0); ctx.arc(0, 0, 13, Math.PI, TAU);
  for (const a of [3.5, 4.1, 4.71, 5.3, 5.9]) { ctx.moveTo(Math.cos(a) * 22, Math.sin(a) * 22); ctx.lineTo(Math.cos(a) * 31, Math.sin(a) * 31); }
  ctx.strokeStyle = 'rgba(120,160,210,.6)'; ctx.lineWidth = 1.1; ctx.stroke();
  dome(ctx, 0, 0.2, 10); fs(ctx, '#3a3350', 1.3);
});

defProp('sled', [-18, -11, 18, 3], null, (ctx, p) => {
  shadow(ctx, 16, 2.6);
  ctx.beginPath(); ctx.moveTo(-14, -1); ctx.lineTo(11, -1); ctx.quadraticCurveTo(17, -1, 16, -7);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke(); ctx.strokeStyle = '#8d99ae'; ctx.lineWidth = 1.2; ctx.stroke();
  line(ctx, -10, -1, -10, -6, INK, 1.2); line(ctx, 7, -1, 7, -6, INK, 1.2);
  rr(ctx, -14, -9.5, 26, 4.2, 1.6); fs(ctx, p.c1 || '#e8453c', 1.1);
});

defProp('penguin', [-10, -24, 10, 2], null, (ctx) => {
  shadow(ctx, 8, 2.2);
  ell(ctx, -3.4, -0.8, 3.4, 1.7); fs(ctx, '#f08a24', 0.8); ell(ctx, 3.4, -0.8, 3.4, 1.7); fs(ctx, '#f08a24', 0.8);
  ell(ctx, 0, -11, 7.4, 10.6); fs(ctx, '#2a2f45'); ell(ctx, 0.8, -8.6, 4.8, 7.4); fs(ctx, '#ffffff', 0);
  ell(ctx, -7.4, -10, 2, 5.6, 0.2); fs(ctx, '#2a2f45', 1); ell(ctx, 7.4, -10, 2, 5.6, -0.2); fs(ctx, '#2a2f45', 1);
  poly(ctx, [1.6, -16.6, 7.6, -15.4, 1.6, -14]); fs(ctx, '#f08a24', 0.8);
  circ(ctx, -0.4, -17.6, 1.2); fs(ctx, '#ffffff', 0); circ(ctx, 0, -17.6, 0.6); fs(ctx, INK, 0);
});

defProp('fort', [-31, -24, 31, 3], [29, 4], (ctx) => {
  for (const x of [-24, -6, 12]) { rr(ctx, x, -23, 12, 8, 2.4); fs(ctx, '#f6fbff'); }
  rr(ctx, -29, -17, 58, 17, 4); fs(ctx, '#f6fbff', 1.4);
  ctx.beginPath(); ctx.moveTo(-29, -8.5); ctx.lineTo(29, -8.5);
  for (const x of [-15, 5, 21]) { ctx.moveTo(x, -17); ctx.lineTo(x, -8.5); ctx.moveTo(x - 9, -8.5); ctx.lineTo(x - 9, 0); }
  ctx.strokeStyle = 'rgba(120,160,210,.6)'; ctx.lineWidth = 1.1; ctx.stroke();
}, { hide: true });

defProp('snowball', [-5, -8, 5, 1], null, (ctx) => { circ(ctx, 0, -3.5, 3.3); fs(ctx, '#ffffff', 1.1); });

/* ---------- 캠핑 숲 ---------- */
defProp('tent', [-41, -64, 41, 5], [38, 9], (ctx, p) => {
  shadow(ctx, 40, 6);
  poly(ctx, [-38, 0, 38, 0, 0, -54]); fs(ctx, p.c1, 1.5);
  poly(ctx, [-9, 0, 9, 0, 0, -34]); fs(ctx, '#3a3350');
  poly(ctx, [0, -34, -9, 0, -16, 0]); fs(ctx, p.c2); poly(ctx, [0, -34, 9, 0, 16, 0]); fs(ctx, p.c2);
  line(ctx, 0, -54, 0, -62, INK, 1.4); poly(ctx, [0, -62, 9, -59.5, 0, -57]); fs(ctx, p.c2, 1);
});

defProp('log', [-25, -14, 25, 3], [23, 4], (ctx) => {
  shadow(ctx, 23, 3.4);
  rr(ctx, -22, -11.5, 44, 11.5, 5.7); fs(ctx, '#9b6a3c');
  ell(ctx, 18, -5.8, 4, 5.4); fs(ctx, '#e3bf8c', 1.1); circ(ctx, 18, -5.8, 1.6); ctx.strokeStyle = 'rgba(42,33,54,.45)'; ctx.lineWidth = 0.8; ctx.stroke();
  line(ctx, -14, -7.5, -2, -7.5, 'rgba(42,33,54,.35)', 0.9);
}, { hide: true });

defProp('stump', [-12, -17, 12, 3], [10, 4], (ctx) => {
  shadow(ctx, 12, 3);
  rr(ctx, -9, -11, 18, 11, 2.5); fs(ctx, '#8a5a33');
  ell(ctx, 0, -11.5, 9.4, 3.8); fs(ctx, '#e3bf8c'); ell(ctx, 0, -11.5, 4.6, 1.8); ctx.strokeStyle = 'rgba(42,33,54,.4)'; ctx.lineWidth = 0.8; ctx.stroke();
}, { hide: true });

defProp('mushroom', [-10, -18, 10, 2], null, (ctx, p) => {
  rr(ctx, -2.9, -8, 5.8, 8, 2); fs(ctx, '#fff3d6', 1.1);
  dome(ctx, 0, -7, 8.2); fs(ctx, p.c1 || '#e8453c', 1.2);
  ctx.fillStyle = '#ffffff';
  for (const q of [[-3.6, -10.4, 1.5], [2.4, -12, 1.7], [4.8, -8.8, 1]]) { circ(ctx, q[0], q[1], q[2]); ctx.fill(); }
});

defProp('canoe', [-35, -13, 35, 7], [33, 7, 0], (ctx, p) => {
  ctx.beginPath(); ctx.moveTo(-33, -10); ctx.quadraticCurveTo(0, -5, 33, -10); ctx.quadraticCurveTo(24, 3, 0, 3);
  ctx.quadraticCurveTo(-24, 3, -33, -10); ctx.closePath(); fs(ctx, p.c1 || '#d6453d');
  line(ctx, -22, -1.6, 22, -1.6, 'rgba(255,255,255,.7)', 1.3);
  ctx.beginPath(); ctx.ellipse(0, 4, 34, 3.6, 0, 0.1, Math.PI - 0.1); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.5; ctx.stroke();
});

defProp('duck', [-11, -15, 12, 4], null, (ctx, p) => {
  ell(ctx, 0, -4, 7.4, 4.6); fs(ctx, p.c1 || '#ffd23f');
  circ(ctx, 5.4, -9.8, 3.8); fs(ctx, p.c1 || '#ffd23f');
  poly(ctx, [8.6, -10.6, 12.6, -9.4, 8.6, -8.2]); fs(ctx, '#f08a24', 0.8);
  circ(ctx, 6.2, -10.6, 0.7); fs(ctx, INK, 0);
  ctx.beginPath(); ctx.ellipse(0, 0.6, 10, 2.6, 0, 0.2, Math.PI - 0.2); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.3; ctx.stroke();
});

defProp('van', [-54, -62, 54, 5], [50, 9], (ctx, p) => {
  shadow(ctx, 52, 6);
  rr(ctx, -48, -48, 96, 40, 10); fs(ctx, p.c1 || '#8fd8f0', 1.6);
  ctx.save(); rr(ctx, -48, -48, 96, 40, 10); ctx.clip(); ctx.fillStyle = '#ffffff'; ctx.fillRect(-50, -26, 100, 20); ctx.restore();
  rr(ctx, -48, -48, 96, 40, 10); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  rr(ctx, -38, -42, 34, 14, 3); fs(ctx, '#3a3350', 1.2);
  rr(ctx, 6, -42, 16, 14, 3); fs(ctx, '#bfe6f7', 1.2); rr(ctx, 27, -42, 14, 14, 3); fs(ctx, '#bfe6f7', 1.2);
  stripes(ctx, () => poly(ctx, [-42, -46, 0, -46, 4, -56, -46, -56]), '#e8453c', '#ffffff', -46, 4, 6.3);
  for (const x of [-26, 28]) { circ(ctx, x, -7, 8); fs(ctx, '#3a3350', 1.4); circ(ctx, x, -7, 3); fs(ctx, '#dddddd', 1); }
  circ(ctx, 46, -17, 2.4); fs(ctx, '#ffe98a', 1);
});

defProp('ptable', [-29, -21, 29, 4], [25, 6], (ctx) => {
  shadow(ctx, 27, 4.5);
  limb(ctx, -14, -16, -19, -1, '#9b6a3c', 2.2); limb(ctx, 14, -16, 19, -1, '#9b6a3c', 2.2);
  rr(ctx, -27, -9.5, 54, 3.8, 1.5); fs(ctx, '#b98548', 1.1);
  rr(ctx, -22, -19.5, 44, 5, 1.8); fs(ctx, '#d6a56a');
  circ(ctx, -6, -21, 2.6); fs(ctx, '#e8453c', 0.8); rr(ctx, 4, -24, 5, 5, 1); fs(ctx, '#ffffff', 0.8);
});

/* ============================================================
   FLATS — 바닥에 깔리는 것 (항상 사람·소품 아래)
   ============================================================ */
const FLATS = {
  towel(ctx, f) {
    rr(ctx, -26, -13, 52, 26, 3); ctx.fillStyle = f.c1; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = f.c2; for (let x = -20; x < 26; x += 13) ctx.fillRect(x, -13, 5.5, 26); ctx.restore();
    rr(ctx, -26, -13, 52, 26, 3); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  },
  rug(ctx, f) {
    rr(ctx, -40, -24, 80, 48, 3); ctx.fillStyle = f.c1; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = f.c2;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) ctx.fillRect(-40 + i * 10, -24 + j * 10, 10, 10);
    ctx.restore();
    rr(ctx, -40, -24, 80, 48, 3); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  },
  pier(ctx, f) {
    const w = f.w, h = f.h;
    ctx.fillStyle = 'rgba(20,60,110,.25)'; ctx.fillRect(-w / 2 + 6, -h / 2 + 8, w, h);
    ctx.fillStyle = '#cf9c66'; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.beginPath(); for (let y = -h / 2 + 13; y < h / 2; y += 13) { ctx.moveTo(-w / 2, y); ctx.lineTo(w / 2, y); }
    ctx.strokeStyle = 'rgba(42,33,54,.3)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(-w / 2, -h / 2, w, h);
    for (let y = -h / 2; y <= h / 2 + 1; y += h / 6) for (const sx of [-1, 1]) { circ(ctx, sx * w / 2, y, 4.2); fs(ctx, '#8a5a33', 1.2); }
  },
  bridge(ctx, f) {
    const w = f.w, h = f.h;
    ctx.fillStyle = '#cf9c66'; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.beginPath(); for (let y = -h / 2 + 12; y < h / 2; y += 12) { ctx.moveTo(-w / 2, y); ctx.lineTo(w / 2, y); }
    ctx.strokeStyle = 'rgba(42,33,54,.3)'; ctx.lineWidth = 1; ctx.stroke();
    for (const sx of [-1, 1]) { rr(ctx, sx * w / 2 - 3.5, -h / 2 - 4, 7, h + 8, 3); fs(ctx, '#9b6a3c', 1.4); }
  },
  dot(ctx, f) { ctx.fillStyle = f.c; ctx.beginPath(); ctx.arc(0, 0, f.s, 0, TAU); ctx.fill(); },
  wave(ctx) {
    ctx.beginPath(); ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-4.5, -4.5, 0, 0); ctx.quadraticCurveTo(4.5, -4.5, 9, 0);
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.5; ctx.stroke();
  },
  shell(ctx, f) {
    if (f.v) { star(ctx, 0, 0, 5, 2.2); fs(ctx, f.c, 0.9); }
    else { dome(ctx, 0, 0, 3.8); fs(ctx, f.c, 0.9); line(ctx, 0, 0, 0, -3.6, 'rgba(42,33,54,.4)', 0.6); }
  },
  flower(ctx, f) {
    ctx.fillStyle = f.c;
    for (let i = 0; i < 5; i++) { const a = i * TAU / 5; ctx.beginPath(); ctx.arc(Math.cos(a) * 2.4, Math.sin(a) * 2.4, 1.8, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(0, 0, 1.4, 0, TAU); ctx.fill();
  },
  tuft(ctx, f) {
    ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(-4.2, -5); ctx.moveTo(0, 0); ctx.lineTo(0, -6.6); ctx.moveTo(3, 0); ctx.lineTo(4.4, -5);
    ctx.strokeStyle = f.c; ctx.lineWidth = 1.4; ctx.stroke();
  },
  sparkle(ctx, f) { star(ctx, 0, 0, f.s, f.s * 0.3, 4); ctx.fillStyle = f.c; ctx.fill(); },
  track(ctx, f) {
    ctx.strokeStyle = 'rgba(140,178,222,.6)'; ctx.lineWidth = 1.7;
    for (const o of [-3.2, 3.2]) { ctx.beginPath(); ctx.moveTo(-60, o); ctx.quadraticCurveTo(0, o + f.b, 60, o); ctx.stroke(); }
  },
  manhole(ctx) {
    ell(ctx, 0, 0, 11, 6.2); fs(ctx, '#b9b2a2', 1.1);
    ctx.beginPath(); ctx.ellipse(0, 0, 6.4, 3.4, 0, 0, TAU); ctx.moveTo(-8, 0); ctx.lineTo(8, 0);
    ctx.strokeStyle = 'rgba(42,33,54,.4)'; ctx.lineWidth = 0.8; ctx.stroke();
  },
};

/* 찾는 대상 — 그림 파일이 없을 때만 보이는 자리 표시 */
defProp('sprite', [-14, -54, 14, 2], null, (ctx) => {
  rr(ctx, -12, -50, 24, 50, 6); fs(ctx, '#ffd23f');
  ctx.fillStyle = INK; ctx.font = '900 30px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('?', 0, -15);
});
