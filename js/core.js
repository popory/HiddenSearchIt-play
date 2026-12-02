'use strict';
/* ============================================================
   꼭꼭 숨어라! — 그리기 엔진
   난수, 기본 도형, 사람·로봇·고양이 캐릭터
   좌표 기준: (0,0) = 발밑 가운데, 위쪽이 -y
   ============================================================ */
const INK = '#2a2136';
const TAU = Math.PI * 2;

/* ---------- 시드 난수 ---------- */
function makeRng(seed) {
  let a = seed >>> 0;
  const f = () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.range = (lo, hi) => lo + (hi - lo) * f();
  f.int = (lo, hi) => Math.floor(lo + (hi - lo + 1) * f());
  f.pick = arr => arr[Math.floor(f() * arr.length)];
  f.chance = p => f() < p;
  return f;
}

/* ---------- 기본 도형 ---------- */
function fs(ctx, fill, lw) {
  ctx.fillStyle = fill; ctx.fill();
  if (lw !== 0) { ctx.strokeStyle = INK; ctx.lineWidth = lw || 1.3; ctx.stroke(); }
}
function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath(); ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function circ(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); }
function ell(ctx, x, y, rx, ry, rot) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, TAU); }
function dome(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, Math.PI, TAU); ctx.closePath(); }
function poly(ctx, pts) {
  ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.closePath();
}
function line(ctx, x1, y1, x2, y2, color, w) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke();
}
/* 테두리가 있는 굵은 선 (팔다리) */
function limb(ctx, x1, y1, x2, y2, color, w) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = INK; ctx.lineWidth = w + 2.4; ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke();
}
function shadow(ctx, rx, ry) {
  ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
  ctx.fillStyle = 'rgba(42,33,54,.16)'; ctx.fill();
}
function heart(ctx, x, y, s) {
  ctx.beginPath(); ctx.moveTo(x, y + s);
  ctx.bezierCurveTo(x - s * 1.7, y - s * 0.2, x - s * 0.7, y - s * 1.4, x, y - s * 0.4);
  ctx.bezierCurveTo(x + s * 0.7, y - s * 1.4, x + s * 1.7, y - s * 0.2, x, y + s);
  ctx.closePath();
}
function star(ctx, x, y, r1, r2, n) {
  n = n || 5; ctx.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + i * Math.PI / n, r = i % 2 ? r2 : r1;
    ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  ctx.closePath();
}
/* 무늬 채우기: path()가 그리는 모양 안쪽을 c1 바탕 + c2 무늬로 */
function patternFill(ctx, path, pat, c1, c2, x, y, w, h) {
  path(); ctx.fillStyle = c1; ctx.fill();
  if (pat && pat !== 'solid') {
    ctx.save(); path(); ctx.clip(); ctx.fillStyle = c2;
    if (pat === 'hstripe') { for (let j = y + 2.6; j < y + h; j += 5.2) ctx.fillRect(x, j, w, 2.6); }
    else if (pat === 'vstripe') { for (let i = x + 1.4; i < x + w; i += 5) ctx.fillRect(i, y, 2.5, h); }
    else if (pat === 'check') {
      const s = 3.9;
      for (let i = 0; i * s < w; i++) for (let j = 0; j * s < h; j++) if ((i + j) % 2 === 0) ctx.fillRect(x + i * s, y + j * s, s, s);
    } else if (pat === 'dots') {
      for (let j = 0; 2.5 + j * 4.6 < h; j++) for (let i = 0; i * 5.2 < w + 3; i++) {
        ctx.beginPath(); ctx.arc(x + 1.6 + i * 5.2 + (j % 2) * 2.6, y + 2.5 + j * 4.6, 1.25, 0, TAU); ctx.fill();
      }
    } else if (pat === 'half') ctx.fillRect(x + w / 2, y, w / 2, h);
    else if (pat === 'band') ctx.fillRect(x, y + h * 0.3, w, h * 0.2);
    ctx.restore();
  }
  path(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
}
/* 세로 줄무늬 천막/차양 */
function stripes(ctx, path, c1, c2, x0, x1, step) {
  path(); ctx.fillStyle = c1; ctx.fill();
  ctx.save(); path(); ctx.clip(); ctx.fillStyle = c2;
  for (let x = x0 + step; x < x1; x += step * 2) ctx.fillRect(x, -400, step, 800);
  ctx.restore();
  path(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
}

/* ---------- 사람 ---------- */
const NOACC = [];
const DOMED = { cap: 1, beanie: 1, helmet: 1, propeller: 1, swimcap: 1, bucket: 1, chef: 1 };
/* [왼팔 어깨x,y, 손x,y, 오른팔 어깨x,y, 손x,y] */
const ARMS = {
  stand: [-8.6, -27, -10.4, -15.5, 8.6, -27, 10.4, -15.5],
  walk: [-8.6, -27, -12.5, -17.5, 8.6, -27, 12, -16.5],
  wave: [-8.6, -27, -10.4, -15.5, 8.6, -27.5, 15, -38.5],
  cheer: [-8.6, -27.5, -14.5, -39, 8.6, -27.5, 14.5, -39],
  hold: [-8.6, -27, -10.4, -15.5, 8.6, -27, 15.5, -24],
  sit: [-8.6, -27, -11.5, -17, 8.6, -27, 11.5, -17],
  ski: [-8.6, -27, -14, -20, 8.6, -27, 14, -20],
};
ARMS.lie = ARMS.stand; ARMS.swim = ARMS.cheer;

function drawHat(ctx, h) {
  const c1 = h.c1, c2 = h.c2 || '#ffffff';
  switch (h.type) {
    case 'cap':
      dome(ctx, 0, -40.5, 8.8); fs(ctx, c1);
      rr(ctx, 2.5, -42.4, 11.5, 2.9, 1.4); fs(ctx, c2); break;
    case 'beanie':
      dome(ctx, 0, -40.5, 9.1); fs(ctx, c1);
      rr(ctx, -9.5, -43.2, 19, 3.9, 1.7); fs(ctx, c2); break;
    case 'straw':
      ell(ctx, 0, -43.2, 13.5, 3.4); fs(ctx, c1);
      dome(ctx, 0, -43.6, 7.2); fs(ctx, c1);
      ctx.fillStyle = c2; ctx.fillRect(-7, -46.2, 14, 2.2); break;
    case 'tophat':
      ell(ctx, 0, -44.6, 10.6, 2.6); fs(ctx, c1);
      rr(ctx, -6.3, -57.5, 12.6, 13, 1.5); fs(ctx, c1);
      ctx.fillStyle = c2; ctx.fillRect(-5.7, -49, 11.4, 2.6); break;
    case 'party':
      poly(ctx, [-5.6, -44.5, 5.6, -44.5, 0, -59]); fs(ctx, c1);
      line(ctx, -3.4, -50, 3.6, -49, c2, 1.6);
      circ(ctx, 0, -59.4, 2.1); fs(ctx, c2, 1); break;
    case 'crown':
      poly(ctx, [-7, -44, -7.5, -51.5, -3.6, -47.6, 0, -53, 3.6, -47.6, 7.5, -51.5, 7, -44]); fs(ctx, '#ffd23f'); break;
    case 'helmet':
      dome(ctx, 0, -39.6, 9.7); fs(ctx, c1);
      ctx.fillStyle = c2; ctx.fillRect(-1.6, -48.8, 3.2, 9); break;
    case 'propeller':
      dome(ctx, 0, -40.5, 8.9); fs(ctx, c1);
      ctx.beginPath(); ctx.moveTo(0, -49.3); ctx.lineTo(0, -40.6);
      ctx.moveTo(-5.4, -47.5); ctx.quadraticCurveTo(-3.6, -44, -3.4, -40.6);
      ctx.moveTo(5.4, -47.5); ctx.quadraticCurveTo(3.6, -44, 3.4, -40.6);
      ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();
      rr(ctx, 2.5, -42.4, 11, 2.9, 1.4); fs(ctx, c2);
      line(ctx, 0, -49.3, 0, -53.6, INK, 1.5);
      ell(ctx, -4.7, -54.2, 4.9, 2); fs(ctx, c2, 1.1);
      ell(ctx, 4.7, -54.2, 4.9, 2); fs(ctx, h.c3 || c2, 1.1);
      circ(ctx, 0, -54.2, 1.8); fs(ctx, '#ffffff', 1); break;
    case 'bucket':
      poly(ctx, [-6.6, -48.5, 6.6, -48.5, 8.6, -42.4, -8.6, -42.4]); fs(ctx, c1);
      rr(ctx, -11.8, -43.6, 23.6, 3.2, 1.6); fs(ctx, c1); break;
    case 'chef':
      rr(ctx, -7, -47, 14, 6, 1.5); fs(ctx, '#ffffff');
      circ(ctx, -5.5, -50, 4.6); fs(ctx, '#ffffff'); circ(ctx, 5.5, -50, 4.6); fs(ctx, '#ffffff'); circ(ctx, 0, -52, 5.2); fs(ctx, '#ffffff');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(-6, -50.5, 12, 6); break;
    case 'earmuff':
      ctx.beginPath(); ctx.arc(0, -38, 9.6, Math.PI * 1.06, Math.PI * 1.94);
      ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
      circ(ctx, -8.9, -37.6, 3.5); fs(ctx, c1); circ(ctx, 8.9, -37.6, 3.5); fs(ctx, c1); break;
    case 'swimcap':
      ctx.beginPath(); ctx.arc(0, -38, 8.7, Math.PI * 0.97, Math.PI * 2.03); ctx.closePath(); fs(ctx, c1); break;
  }
}

function hairBack(ctx, p) {
  const c = p.hair; if (!c) return;
  switch (p.hairStyle) {
    case 'long': rr(ctx, -9.7, -44.5, 19.4, 19.5, 6); fs(ctx, c); break;
    case 'bob': rr(ctx, -10.2, -46, 20.4, 15, 6.5); fs(ctx, c); break;
    case 'afro': circ(ctx, 0, -40.5, 12.2); fs(ctx, c); break;
    case 'pony': ell(ctx, -9.8, -33.5, 3, 6.4, 0.35); fs(ctx, c); break;
  }
}
function hairFront(ctx, p, covered) {
  const c = p.hair, st = p.hairStyle;
  if (!c || st === 'bald' || covered) return;
  if (st === 'buns') { circ(ctx, -6.7, -46, 4); fs(ctx, c); circ(ctx, 6.7, -46, 4); fs(ctx, c); }
  else if (st === 'bun') { circ(ctx, 0, -47.6, 4.2); fs(ctx, c); }
  if (st === 'spiky') {
    poly(ctx, [-8.5, -41, -8.8, -46, -5.6, -44.2, -4, -48.6, -1.5, -45.6, 0.8, -49.6, 2.9, -45.6, 5.6, -48.2, 6.3, -44.2, 8.9, -45.2, 8.5, -41]);
    fs(ctx, c);
  } else {
    ctx.beginPath(); ctx.arc(0, -38, 8.75, Math.PI + 0.3, TAU - 0.3); ctx.closePath(); fs(ctx, c);
  }
}

function drawHeld(ctx, item, hx, hy, p) {
  const c = p.itemC || '#e8453c';
  switch (item) {
    case 'balloon':
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx + 4, hy - 16, hx + 2, hy - 30);
      ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();
      ell(ctx, hx + 2, hy - 39, 7.2, 8.8); fs(ctx, c);
      ell(ctx, hx - 0.4, hy - 42, 1.6, 2.6, -0.5); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); break;
    case 'icecream':
      poly(ctx, [hx - 2.6, hy - 3, hx + 2.6, hy - 3, hx, hy + 3.5]); fs(ctx, '#e2a85a', 1);
      circ(ctx, hx, hy - 5.4, 3.5); fs(ctx, c, 1.1); break;
    case 'flag':
      line(ctx, hx, hy + 4, hx, hy - 22, INK, 1.5);
      poly(ctx, [hx, hy - 22, hx + 12, hy - 18.5, hx, hy - 15]); fs(ctx, c, 1.1); break;
    case 'umbrella':
      line(ctx, hx, hy + 2, hx, hy - 34, INK, 1.5);
      dome(ctx, hx, hy - 30, 17); fs(ctx, c); break;
    case 'drink':
      rr(ctx, hx - 2.2, hy - 6, 4.4, 6.5, 1); fs(ctx, '#ffffff', 1);
      ctx.fillStyle = c; ctx.fillRect(hx - 1.8, hy - 3.6, 3.6, 2);
      line(ctx, hx + 0.6, hy - 6, hx + 2, hy - 9.5, INK, 0.9); break;
    case 'snowball':
      circ(ctx, hx, hy - 2.4, 3.3); fs(ctx, '#ffffff', 1.1); break;
    case 'rod':
      line(ctx, hx - 2, hy + 2, hx + 24, hy - 26, '#7b4f2c', 1.6);
      line(ctx, hx + 24, hy - 26, hx + 24, hy + 30, 'rgba(42,33,54,.55)', 0.6);
      circ(ctx, hx + 24, hy + 30, 1.6); fs(ctx, '#e8453c', 0.7); break;
    case 'marsh':
      line(ctx, hx - 2, hy + 2, hx + 15, hy - 8, '#7b4f2c', 1.3);
      rr(ctx, hx + 12.5, hy - 11.5, 5, 4.4, 1.6); fs(ctx, '#ffffff', 0.9); break;
    case 'net':
      line(ctx, hx, hy + 5, hx + 4, hy - 26, '#7b4f2c', 1.5);
      circ(ctx, hx + 5, hy - 32, 6.5); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke(); break;
    case 'guitar':
      ctx.save(); ctx.translate(hx - 9, hy + 4); ctx.rotate(-0.5);
      rr(ctx, 4, -1.6, 17, 3.2, 1); fs(ctx, '#7b4f2c', 1);
      ell(ctx, 0, 0, 6.5, 5); fs(ctx, c, 1.1); circ(ctx, 0, 0, 1.7); fs(ctx, INK, 0);
      ctx.restore(); break;
    case 'mic':
      line(ctx, hx, hy, hx - 3, hy - 7, INK, 1.6);
      circ(ctx, hx - 3.6, hy - 8.4, 2.3); fs(ctx, '#8d99ae', 1); break;
  }
}

function drawHuman(ctx, p) {
  const pose = p.pose || 'stand';
  const skin = p.skin, top = p.top || { c1: '#ffffff' }, bot = p.bottom || { type: 'pants', c: '#3a3350' };
  const acc = p.acc || NOACC;
  const swim = pose === 'swim', sit = pose === 'sit';

  if (pose === 'lie') { ctx.translate(-20, -7.5); ctx.rotate(Math.PI / 2); }
  else if (swim) {
    if (p.tube) {
      ctx.beginPath(); ctx.ellipse(0, 0, 14.5, 5.2, 0, Math.PI, TAU);
      ctx.strokeStyle = INK; ctx.lineWidth = 7.4; ctx.stroke(); ctx.strokeStyle = p.tube; ctx.lineWidth = 5; ctx.stroke();
    }
    ctx.save(); ctx.translate(0, 23);
    ctx.beginPath(); ctx.rect(-40, -110, 80, 87); ctx.clip();
  } else if (!p.lift) shadow(ctx, 10, 3.2);

  const arms = ARMS[p.arms || pose] || ARMS.stand;
  const longSleeve = (p.sleeve === 'long' || top.coat) && !top.bare;
  const armC = longSleeve ? top.c1 : skin;

  if (acc.includes('board')) {
    ell(ctx, -12, -27, 6, 27, -0.06); fs(ctx, p.itemC || '#35c2b0');
    line(ctx, -12.7, -50, -11.4, -5, 'rgba(255,255,255,.75)', 1.4);
  }
  if (acc.includes('backpack')) { rr(ctx, -12.2, -30, 8, 14, 3); fs(ctx, p.packC || '#8a5bd6'); }

  /* 다리 */
  const legC = bot.type === 'pants' ? bot.c : skin;
  if (sit) {
    limb(ctx, -2.5, -4.5, 10, -3, legC, 4.4); limb(ctx, 2.5, -3, 13.5, -1.2, legC, 4.4);
    if (p.shoes) { ell(ctx, 11.5, -3.8, 2.4, 3.4); fs(ctx, p.shoes, 1.1); ell(ctx, 15, -2, 2.4, 3.4); fs(ctx, p.shoes, 1.1); }
    ctx.translate(0, 9.5);
  } else {
    const sp = pose === 'walk' ? 2.4 : 0;
    limb(ctx, -3.3, -14, -3.3 - sp, -2.6, legC, 4.6); limb(ctx, 3.3, -14, 3.3 + sp, -2.6, legC, 4.6);
    if (p.shoes) { ell(ctx, -2.6 - sp, -1.2, 4, 2.4); fs(ctx, p.shoes, 1.1); ell(ctx, 4 + sp, -1.2, 4, 2.4); fs(ctx, p.shoes, 1.1); }
    if (pose === 'ski') { rr(ctx, -15, -1, 33, 2.2, 1.1); fs(ctx, p.itemC || '#e8453c', 1); }
  }
  /* 엉덩이 · 치마 */
  if (bot.type === 'skirt') { poly(ctx, [-7.6, -17, 7.6, -17, 10.8, -7, -10.8, -7]); fs(ctx, bot.c); }
  else if (bot.type !== 'dress' && !top.coat) { rr(ctx, -7.7, -17.5, 15.4, bot.type === 'pants' ? 6.5 : 9, 2.4); fs(ctx, bot.c); }

  /* 몸통 */
  let tp;
  if (bot.type === 'dress') tp = () => {
    ctx.beginPath(); ctx.moveTo(-5, -30.5); ctx.lineTo(5, -30.5); ctx.quadraticCurveTo(8, -30.5, 8, -27);
    ctx.lineTo(11.2, -8); ctx.lineTo(-11.2, -8); ctx.lineTo(-8, -27); ctx.quadraticCurveTo(-8, -30.5, -5, -30.5); ctx.closePath();
  };
  else if (top.coat) tp = () => rr(ctx, -8.6, -30.5, 17.2, 22.5, 4);
  else tp = () => rr(ctx, -7.8, -30.5, 15.6, 18.5, 4);
  if (top.bare) { tp(); fs(ctx, skin); }
  else patternFill(ctx, tp, top.pat, top.c1, top.c2 || '#ffffff', -11.5, -30.5, 23, 23);
  if (top.coat) line(ctx, 0, -27, 0, -9, 'rgba(42,33,54,.4)', 0.8);

  /* 팔 */
  const hand = p.mitt || skin;
  for (let i = 0; i < 8; i += 4) {
    const x1 = arms[i], y1 = arms[i + 1], x2 = arms[i + 2], y2 = arms[i + 3];
    limb(ctx, x1, y1, x2, y2, armC, 3.6);
    if (!longSleeve && !top.bare) limb(ctx, x1, y1, x1 + (x2 - x1) * 0.42, y1 + (y2 - y1) * 0.42, top.c1, 3.8);
    circ(ctx, x2, y2, 2.2); fs(ctx, hand, 1);
  }
  if (p.scarf) { rr(ctx, -7.4, -32.6, 14.8, 4.6, 2.2); fs(ctx, p.scarf); rr(ctx, 2.6, -30, 4.2, 9.5, 1.6); fs(ctx, p.scarf); }

  /* 머리 */
  hairBack(ctx, p);
  circ(ctx, 0, -38, 8.2); fs(ctx, skin);
  const fx = 1.1;
  if (p.beard) { ctx.beginPath(); ctx.arc(0, -38, 8.25, 0.3, Math.PI - 0.3); ctx.closePath(); fs(ctx, p.beard, 1); }
  if (acc.includes('sunglasses')) { rr(ctx, fx - 6.6, -41, 13.2, 4.3, 1.9); fs(ctx, '#2a2136', 0.8); }
  else {
    if (p.face === 'sleep') {
      line(ctx, fx - 4.2, -38.6, fx - 1.6, -38.6, INK, 1); line(ctx, fx + 1.6, -38.6, fx + 4.2, -38.6, INK, 1);
    } else {
      ctx.fillStyle = INK; circ(ctx, fx - 2.9, -38.8, 1.05); ctx.fill(); circ(ctx, fx + 2.9, -38.8, 1.05); ctx.fill();
    }
    if (acc.includes('glasses')) {
      ctx.strokeStyle = INK; ctx.lineWidth = 0.9;
      circ(ctx, fx - 2.9, -38.8, 2.5); ctx.stroke(); circ(ctx, fx + 2.9, -38.8, 2.5); ctx.stroke();
    }
  }
  if (p.cheeks) { ctx.fillStyle = 'rgba(255,105,120,.45)'; circ(ctx, fx - 5, -36.2, 1.6); ctx.fill(); circ(ctx, fx + 5, -36.2, 1.6); ctx.fill(); }
  ctx.strokeStyle = INK; ctx.lineWidth = 1;
  if (p.face === 'open' || p.face === 'grin') {
    ctx.beginPath(); ctx.arc(fx, -36.3, 2.5, 0.1, Math.PI - 0.1); ctx.closePath();
    ctx.fillStyle = p.face === 'grin' ? '#ffffff' : '#b0413e'; ctx.fill(); ctx.stroke();
  } else if (p.face === 'o') { circ(ctx, fx, -34.9, 1.3); ctx.fillStyle = '#b0413e'; ctx.fill(); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(fx, -36.7, 2.3, 0.25, Math.PI - 0.25); ctx.stroke(); }

  const ht = p.hat && p.hat.type;
  hairFront(ctx, p, !!DOMED[ht]);
  if (p.hat) drawHat(ctx, p.hat);
  if (p.item) drawHeld(ctx, p.item, arms[6], arms[7], p);

  if (swim) {
    ctx.restore();
    if (p.tube) {
      ctx.beginPath(); ctx.ellipse(0, 0, 14.5, 5.2, 0, 0, Math.PI);
      ctx.strokeStyle = INK; ctx.lineWidth = 7.4; ctx.stroke(); ctx.strokeStyle = p.tube; ctx.lineWidth = 5; ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(0, 1.5, 16, 4.4, 0, 0.2, Math.PI - 0.2);
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.5; ctx.stroke();
  }
}

/* ---------- 로봇 ---------- */
function drawMark(ctx, mark, x, y) {
  if (mark === 'heart') { heart(ctx, x, y, 3.1); fs(ctx, '#ff5d8f', 0.9); }
  else if (mark === 'star') { star(ctx, x, y, 3.8, 1.7, 5); fs(ctx, '#ffd23f', 0.9); }
  else if (mark === 'bolt') { poly(ctx, [x + 1, y - 4, x - 2.6, y + 0.6, x - 0.2, y + 0.6, x - 1, y + 4, x + 2.6, y - 0.6, x + 0.2, y - 0.6]); fs(ctx, '#ffd23f', 0.9); }
  else if (mark === 'square') { rr(ctx, x - 2.7, y - 2.7, 5.4, 5.4, 1); fs(ctx, '#3fe0ff', 0.9); }
}
function drawRobot(ctx, p) {
  shadow(ctx, 11, 3.2);
  const b = p.body, dk = p.dark || '#6c7a96';
  rr(ctx, -6.5, -10, 4.6, 9, 1); fs(ctx, dk); rr(ctx, 1.9, -10, 4.6, 9, 1); fs(ctx, dk);
  rr(ctx, -8.6, -3.4, 7.6, 3.6, 1.6); fs(ctx, dk); rr(ctx, 1, -3.4, 7.6, 3.6, 1.6); fs(ctx, dk);
  limb(ctx, -10.5, -24, -13.5, -14.5, dk, 3);
  if (p.pose === 'wave') limb(ctx, 10.5, -24, 15, -35, dk, 3); else limb(ctx, 10.5, -24, 13.5, -14.5, dk, 3);
  rr(ctx, -9.6, -28.5, 19.2, 20, 3); fs(ctx, b);
  drawMark(ctx, p.mark, 0, -18.6);
  rr(ctx, -8.6, -44.5, 17.2, 14.5, 3.6); fs(ctx, b);
  rr(ctx, -6.4, -41.6, 12.8, 6.6, 2.5); fs(ctx, '#2a3350', 1);
  ctx.fillStyle = p.eye; circ(ctx, -2.9, -38.3, 1.6); ctx.fill(); circ(ctx, 2.9, -38.3, 1.6); ctx.fill();
  rr(ctx, -10.8, -40, 2.5, 5.2, 1); fs(ctx, dk, 1); rr(ctx, 8.3, -40, 2.5, 5.2, 1); fs(ctx, dk, 1);
  line(ctx, 0, -44.5, 0, -50.5, INK, 1.5);
  circ(ctx, 0, -52, 2.4); fs(ctx, p.ball);
}

/* ---------- 고양이 · 강아지 ---------- */
function drawCat(ctx, p) {
  shadow(ctx, 10.5, 2.6);
  const f = p.fur, s2 = p.stripe || f;
  ctx.beginPath(); ctx.moveTo(-8, -6); ctx.quadraticCurveTo(-15.5, -8, -12.5, -17.5);
  ctx.strokeStyle = INK; ctx.lineWidth = 4.6; ctx.stroke(); ctx.strokeStyle = f; ctx.lineWidth = 2.3; ctx.stroke();
  rr(ctx, -7.2, -4, 3.3, 4.2, 1.2); fs(ctx, f); rr(ctx, 2.6, -4, 3.3, 4.2, 1.2); fs(ctx, f);
  ell(ctx, -1.2, -6.6, 9.2, 5.8); fs(ctx, f);
  ctx.strokeStyle = s2; ctx.lineWidth = 1.5;
  for (const x of [-5.5, -2, 1.5]) { ctx.beginPath(); ctx.moveTo(x, -12); ctx.lineTo(x - 0.8, -8.4); ctx.stroke(); }
  if (p.dog) {
    circ(ctx, 7.4, -14, 5.6); fs(ctx, f);
    ell(ctx, 11.6, -12.4, 3.2, 2.4); fs(ctx, f);
    ell(ctx, 2.6, -13.6, 2.2, 4.4, 0.25); fs(ctx, s2);
    circ(ctx, 14, -13, 1.1); fs(ctx, INK, 0);
    ctx.fillStyle = INK; circ(ctx, 8, -15.4, 1); ctx.fill();
  } else {
    poly(ctx, [2.3, -16.4, 3.4, -22, 6.5, -18]); fs(ctx, f); poly(ctx, [8.3, -18, 11.4, -22, 12.5, -16.4]); fs(ctx, f);
    circ(ctx, 7.4, -13.8, 5.7); fs(ctx, f);
    ctx.fillStyle = INK; circ(ctx, 5.5, -14.4, 0.95); ctx.fill(); circ(ctx, 9.6, -14.4, 0.95); ctx.fill();
    poly(ctx, [6.9, -12.5, 8.3, -12.5, 7.6, -11.5]); ctx.fillStyle = '#e8739a'; ctx.fill();
  }
  if (p.band) { rr(ctx, 2, -9.9, 11, 3.5, 1.6); fs(ctx, p.band, 1); poly(ctx, [5.4, -6.8, 9.8, -6.8, 7.6, -3.2]); fs(ctx, p.band, 1); }
}

/* ---------- 진입점 ---------- */
function drawPerson(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y - (p.lift || 0));
  const s = p.s || 1; ctx.scale(p.flip ? -s : s, s);
  if (p.kind === 'robot') drawRobot(ctx, p);
  else if (p.kind === 'cat') drawCat(ctx, p);
  else drawHuman(ctx, p);
  ctx.restore();
}
