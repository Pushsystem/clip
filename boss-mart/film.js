// "บอสหมูผจญภัย ตอน 3: BOSS MART เปิดแล้ว!" — the boss pig opens his shop on the moon and meets an alien customer, 1080×1920.
import { PAL, setClock, shape, ink, plane, text, fit, measure, star, sparkle, rays, ellipse, rrect, rect, spline, xform,
  arrow, dashed, clamp, lerp, seg, ss, eo, eio, back, twos, TAU, paperFinish, kidney } from './engine/toon.js';
import { mark } from './cast.js';
import { drawBoss, armJoints, hand, SUIT } from './bosspig.js';
import { SPACE, SPACE2, MOONG, MOOND, GOLD, GOLDD, stars, earth, moonGround, rocket, pad, helmet, tank, trotter, flag, sign } from './mcast.js';
import { shop, ribbon, scissors, sun, thermometer, heater, aircon, ufo, alien, moonRock, planet } from './acast.js';

const W = 1080, H = 1920;
export const BPM = 120, BEAT = 60 / BPM;
const COL = { ink: PAL.ink, paper: '#FBF3E2', accent: PAL.coral };
const STEPC = [PAL.coral, PAL.blue, PAL.teal];
const VO_T = { v1: 0.4, v2: 4.5, v3: 6.5, v4: 9.9, v5: 12.4, v6: 15.3, v7: 17.5, v8: 19.3, v9: 21.8, v10: 23.9, v11: 27.9, v12: 31.3 };
export const DUR = 35.2;
const S = [
  { id: 'open', t0: 0, t1: 4.2 },
  { id: 'heat', t0: 4.2, t1: 9.6, n: 1, small: 'ปัญหาข้อ 1', label: 'กลางวันร้อน', tr: 'iris' },
  { id: 'cold', t0: 9.6, t1: 15.0, n: 2, small: 'ปัญหาข้อ 2', label: 'กลางคืนหนาว', tr: 'iris' },
  { id: 'arrive', t0: 15.0, t1: 19.0, tr: 'cut' },
  { id: 'deal', t0: 19.0, t1: 27.6, n: 3, small: 'ลูกค้าคนแรก', label: 'ค้าข้ามดาว', tr: 'iris' },
  { id: 'win', t0: 27.6, t1: 31.0, tr: 'wipeUp' },
  { id: 'end', t0: 31.0, t1: DUR, tr: 'cut' },
];
const SILENCE = [[17.05, 17.45]];
const sec = id => S.find(s => s.id === id);
export function section(t) { return S.find(s => t >= s.t0 && t < s.t1) || S[S.length - 1]; }
let SUBS = [], EVS = [], LINES = {};
export function setup(durs, lines) {
  for (const l of lines) LINES[l.id] = l.text;
  const ids = Object.keys(VO_T);
  SUBS = ids.map((id, i) => {
    const t0 = VO_T[id], d = durs[id] || 2.2, next = i + 1 < ids.length ? VO_T[ids[i + 1]] - 0.12 : DUR - 0.5;
    return { id, t0: t0 - 0.05, t1: Math.min(next, t0 + Math.max(1.85, d + 0.6)), text: LINES[id] || id };
  });
  buildEvents(durs);
}
export const srtCues = () => SUBS.map(s => ({ t0: s.t0, t1: s.t1, text: s.text }));
export const events = () => EVS;
const ev = (t, type, o = {}) => EVS.push({ t: +t.toFixed(4), type, ...o });

// ------------------------------------------------------------------ helpers
const pop = (t, t0, d = 0.28) => back(seg(t, t0, t0 + d), 1.9);
function cam(ctx, cx, cy, z = 1, r = 0) { ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.rotate(r); ctx.translate(-cx, -cy); }
function ground(ctx, wall, floor, fy = 1250) {
  ctx.fillStyle = wall; ctx.fillRect(-3000, -3000, 9000, 9000);
  plane(ctx, rect(-3000, fy, 9000, 4000), floor);
  ink(ctx, [[-3000, fy], [9000, fy]], 4, { seed: 50, breaks: 0.3, taper: false });
}
// arms keyframes, sampled on twos with an ease (one in-between feel)
function keys(t, K) {
  t = twos(t);
  if (t <= K[0].t) return K[0].v;
  for (let i = 1; i < K.length; i++) if (t <= K[i].t) {
    const u = eio(seg(t, K[i - 1].t, K[i].t)), a = K[i - 1].v, b = K[i].v, o = {};
    for (const k in b) o[k] = typeof b[k] === 'number' ? lerp(a[k], b[k], u) : (u < 0.5 ? a[k] : b[k]);
    return o;
  }
  return K[K.length - 1].v;
}
const blinkAt = (t, ts) => ts.some(b => t > b && t < b + 0.13) ? 1 : 0;

let TXT = [];   // texts drawn this frame (for window.TEXTS)
function note(id, str, x0, y0, x1, y1, pass) { TXT.push({ id, text: str, x0: Math.round(x0), y0: Math.round(y0), x1: Math.round(x1), y1: Math.round(y1), ...(pass ? { pass: true } : {}) }); }

// caption card (bottom, above the phone UI band)
function caption(ctx, t) {
  const cue = SUBS.find(s => t >= s.t0 && t < s.t1); if (!cue) return;
  const a = Math.min(ss(seg(t, cue.t0, cue.t0 + 0.16)), 1 - ss(seg(t, cue.t1 - 0.14, cue.t1)));
  const f = fit(ctx, cue.text, '500 {px}px Prompt', 48, 860, 1, 34);
  const w = measure(ctx, f.lines[0], f.font) + 130, h = 100, x = W / 2 - w / 2, y = 1500;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - a) * 12);
  shape(ctx, rrect(x, y, w, h, 16), { fill: COL.paper, line: 3.4, seed: 901, grain: 0.15, breaks: 0.08, off: [5, 5] });
  star(ctx, x + 34, y + h / 2, 15, { n: 8, inner: 0.4, fill: COL.accent, off: [0, 0], rot: t * 0.8 });
  star(ctx, x + w - 34, y + h / 2, 15, { n: 8, inner: 0.4, fill: COL.accent, off: [0, 0], rot: -t * 0.8 });
  text(ctx, f.lines[0], W / 2, y + h / 2 + f.px * 0.36, { font: f.font, fill: COL.ink, align: 'center' });
  ctx.restore();
  note('cap_' + cue.id, cue.text, x, y, x + w, y + h);
}
// step header: ink disc with numeral, "ขั้นที่ n จาก 5", slab title with cream plate; slides in on twos
function stepHeader(ctx, t, s) {
  const k = eo(seg(twos(t), s.t0 + 0.3, s.t0 + 0.65));
  if (k <= 0) return;
  ctx.save(); ctx.translate(-(1 - k) * 700, 0);
  shape(ctx, rrect(40, 176, 220 + measure(ctx, s.label, '70px Chonburi'), 160, 24), { fill: COL.paper, line: 4, seed: 699, grain: 0.15, off: [5, 5] });
  shape(ctx, ellipse(122, 252, 58, 58, 40), { fill: COL.ink, line: 0, seed: 700, grain: 0.1, off: [0, 0] });
  text(ctx, String(s.n), 122, 278, { font: '68px Slab', fill: COL.paper, align: 'center' });
  text(ctx, s.small, 204, 222, { font: '600 30px Prompt', fill: COL.ink, track: 3 });
  text(ctx, s.label, 202, 300, { font: '70px Chonburi', fill: COL.ink, plate: PAL.white, off: [4, 4] });
  ctx.restore();
  if (k > 0.95) note('hdr' + s.id, `${s.small} ${s.label}`, 64, 190, 204 + measure(ctx, s.label, '70px Chonburi'), 320);
}
// detail tag: paper card with an accent star, pops on its beat
function tag(ctx, t, t0, str, x, y, o = {}) {
  const k = pop(t, t0); if (k <= 0) return null;
  const font = `600 ${o.px || 44}px Prompt`, px = o.px || 44;
  const w = measure(ctx, str, font) + 110, h = px * 1.2 + 40;
  const X = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.save(); ctx.translate(X + w / 2, y + h / 2); ctx.scale(k, k); ctx.rotate(o.rot || 0); ctx.translate(-(X + w / 2), -(y + h / 2));
  shape(ctx, rrect(X, y, w, h, 16), { fill: COL.paper, line: 3.8, seed: 710, grain: 0.15, off: [6, 5] });
  star(ctx, X + 42, y + h / 2, 19, { n: 8, inner: 0.42, fill: o.star || COL.accent, off: [0, 0], rot: t * 0.6 });
  text(ctx, str, X + 74, y + h / 2 + px * 0.36, { font, fill: COL.ink });
  ctx.restore();
  if (k > 0.9) note('tag_' + str, str, X, y, X + w, y + h);
  return { x: X, y, w, h };
}
// round call-out with a dashed leader line
function callout(ctx, t, t0, cx, cy, r, inner, bgc, leader) {
  const k = back(seg(t, t0, t0 + 0.32), 1.5); if (k <= 0) return;
  const R = r * k;
  if (leader) { const a = Math.atan2(leader[1] - cy, leader[0] - cx); dashed(ctx, [[cx + Math.cos(a) * (R + 16), cy + Math.sin(a) * (R + 16)], leader], 4.5, 16, 11, -t * 40, COL.ink, clamp(k)); shape(ctx, ellipse(leader[0], leader[1], 10, 10, 12), { fill: COL.ink, line: 0, off: [0, 0], grain: 0 }); }
  shape(ctx, ellipse(cx, cy, R + 18, R + 18, 72), { fill: COL.paper, line: 4.8, seed: 720, grain: 0.15, breaks: 0.05 });
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
  ctx.fillStyle = bgc; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  ctx.translate(cx, cy); ctx.scale(k, k); inner(ctx); ctx.restore();
  ink(ctx, ellipse(cx, cy, R, R, 72), 4.5, { closed: true, seed: 721, breaks: 0.1 });
}
function medallion(ctx, t, tStamp, x, y, n, r = 120) {
  const k = pop(t, tStamp, 0.24); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((1 - k) * 0.4);
  star(ctx, 0, 0, r * 1.22, { n: 16, inner: 0.84, fill: PAL.white, off: [0, 0], rot: n * 0.2 });
  shape(ctx, ellipse(0, 0, r, r, 64), { fill: STEPC[(n - 1) % STEPC.length], line: 5, seed: 730 + n, grain: 0.3 });
  text(ctx, String(n), 0, r * 0.38, { font: `${Math.round(r * 1.1)}px Slab`, fill: COL.ink, plate: PAL.white, off: [5, 5], align: 'center' });
  ctx.restore();
}
// ------------------------------------------------------------------ the boss pig in action
let DURS = {};
function talk(t) { for (const [id, t0] of Object.entries(VO_T)) { const d = DURS[id] || 2; if (t >= t0 && t < t0 + d) return Math.floor(twos(t) * 7) % 2 ? 0.9 : 0.15; } return 0; }
// two-bone IK in the pig's local space: shoulder → target, bend ±1
function ik(side, tgt, bend = 1) {
  const sh = side === 'R' ? [190, -400] : [-190, -400], L1 = 105, L2 = 95;
  const dx = tgt[0] - sh[0], dy = tgt[1] - sh[1], d = clamp(Math.hypot(dx, dy), 20, L1 + L2 - 1);
  const a = Math.atan2(dy, dx), al = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const a1 = a + bend * al, el = [sh[0] + Math.cos(a1) * L1, sh[1] + Math.sin(a1) * L1];
  return { a1, a2: Math.atan2(tgt[1] - el[1], tgt[0] - el[0]) };
}

function cart(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shape(ctx, rrect(-60, -360, 130, 130, 14), { fill: PAL.blueL, line: 3.6, seed: 90, grain: 0.1 }); shape(ctx, rrect(80, -340, 120, 110, 14), { fill: PAL.pink, line: 3.6, seed: 91, grain: 0.1 });
  shape(ctx, rrect(-10, -440, 140, 80, 14), { fill: PAL.white, line: 3.6, seed: 92, grain: 0.1 });
  ink(ctx, [[190, -420], [210, -250]], 10, { seed: 93, color: PAL.kraft, taper: false }); shape(ctx, [[180, -470], [250, -470], [230, -410], [196, -410]], { fill: PAL.mustard, line: 3, seed: 94, grain: 0 });
  shape(ctx, [[-120, -260], [260, -260], [230, -80], [-90, -80]], { fill: 'rgba(0,0,0,0)', line: 0, seed: 95 });
  ink(ctx, [[-120, -260], [260, -260], [230, -80], [-90, -80], [-120, -260]], 8, { seed: 96, color: GOLD, taper: false });
  for (let i = 1; i < 6; i++) ink(ctx, [[-120 + i * 63, -260], [-90 + i * 53, -80]], 4, { seed: 97 + i, color: GOLD, taper: false });
  ink(ctx, [[-90, -170], [245, -170]], 4, { seed: 103, color: GOLD, taper: false });
  ink(ctx, [[-120, -260], [-200, -300]], 9, { seed: 104, color: PAL.chromeD, taper: false });
  ink(ctx, [[-90, -80], [-110, -30], [230, -30], [230, -80]], 7, { seed: 105, color: PAL.chromeD, taper: false });
  [-90, 200].forEach((wx, i) => shape(ctx, ellipse(wx, -10, 22, 22, 16), { fill: PAL.ink, line: 0, seed: 106 + i, grain: 0, off: [0, 0] }));
  ctx.restore();
}
// ------------------------------------------------------------------ scenes
const P0 = { x: 540, y: 1430, s: 1.0 };
function boss(ctx, t, p) { const f = p.front; drawBoss(ctx, { ...P0, talk: talk(t), t, behind: tank, ...p, front: c => { if (f) f(c); helmet(c); } }); }
function space(ctx, t, night = false) { ctx.fillStyle = night ? '#141127' : SPACE; ctx.fillRect(-3000, -3000, 9000, 9000); stars(ctx, -200, -200, 1500, 2400, t, night ? 110 : 60, 3); }
function sceneOpen(ctx, t) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 1.05, ss(seg(t, 0, 4.2))));
  space(ctx, t); earth(ctx, 860, 520, 110); moonGround(ctx, 1430);
  shop(ctx, 660, 1440, 0.95);
  const cut = seg(t, 2.0, 2.6);
  ribbon(ctx, 660, 1230, 860, cut);
  boss(ctx, t, { x: 170, s: 0.72, face: 'laugh', armR: ik('R', [300, -400], -1), handR: 'grip', front: c => { const J = armJoints({ armR: ik('R', [300, -400], -1) }, 'R'); scissors(c, J.ha[0] + 30, J.ha[1] - 10, 1.1, t < 2.0 ? 0.6 : 0.05); } });
  if (t > 2.0) for (let i = 0; i < 26; i++) { const q = (t - 2.0) * 0.6, px = 540 + Math.sin(i * 7.1) * 500 * Math.min(1, q * 2), py = 500 + q * 800 + (i * 37) % 200; shape(ctx, rect(px, py, 18, 10), { fill: [PAL.coral, GOLD, PAL.teal, PAL.pink][i % 4], line: 0, seed: 30 + i, grain: 0, off: [0, 0] }); }
  ctx.restore();
  const k = pop(t, 0.3, 0.32);
  if (k > 0) {
    ctx.save(); ctx.translate(540, 260); ctx.scale(k, k); ctx.translate(-540, -260);
    shape(ctx, rrect(90, 150, 900, 250, 26), { fill: COL.paper, line: 5, seed: 10, grain: 0.15 });
    text(ctx, 'บอสหมูผจญภัย ตอน 3', 540, 240, { font: '600 46px Prompt', fill: PAL.coralD, align: 'center' });
    text(ctx, 'เปิดร้านแล้ว!', 540, 360, { font: '100px Chonburi', fill: COL.ink, plate: PAL.mustard, off: [6, 5], align: 'center' });
    ctx.restore();
    if (k > 0.9) note('title', 'บอสหมูผจญภัย ตอน 3 เปิดร้านแล้ว!', 90, 150, 990, 400);
  }
}
function sceneHeat(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  space(ctx, t); sun(ctx, 800, 560, 110, t); moonGround(ctx, 1430);
  shop(ctx, 760, 1440, 0.6);
  thermometer(ctx, 170, 1400, ss(seg(t, 6.6, 8.0)) * 0.95, true, 0.8);
  const fan = Math.sin(twos(t) * 10) * 0.4;
  boss(ctx, t, { x: 470, s: 0.85, face: 'worried', armR: { a1: -0.4 + fan * 0.2, a2: -1.2 + fan }, handR: 'open', bob: Math.sin(twos(t) * 6) * 3 });
  ctx.restore();
  if (t > 7.8) { const k = pop(t, 7.8, 0.25); ctx.save(); ctx.translate(250, 900); ctx.scale(k, k); star(ctx, 0, 0, 120, { n: 14, inner: 0.7, fill: PAL.coral, line: 4, seed: 40 }); text(ctx, '>100°C', 0, 18, { font: '52px Slab', fill: PAL.white, align: 'center' }); ctx.restore(); if (k > 0.9) note('hot', '>100°C', 130, 800, 370, 1000); }
  const day = Math.min(14, 1 + Math.floor(seg(t, 6.7, 7.3) * 13));
  if (t > 6.6) { shape(ctx, rrect(60, 540, 300, 170, 18), { fill: COL.paper, line: 4, seed: 41, grain: 0.15 }); text(ctx, `วันที่ ${day}`, 210, 610, { font: '600 46px Prompt', fill: COL.ink, align: 'center' }); text(ctx, 'ยังกลางวัน', 210, 680, { font: '600 34px Prompt', fill: PAL.coralD, align: 'center' }); note('day', `วันที่ ${day} ยังกลางวัน`, 60, 540, 360, 710, day !== 14); }
  tag(ctx, t, 6.8, 'กลางวัน ~2 สัปดาห์', 60, 420, { px: 44, star: PAL.mustard });
}
function sceneCold(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  space(ctx, t, true); earth(ctx, 830, 520, 110); moonGround(ctx, 1430);
  shop(ctx, 760, 1440, 0.6, 1, ss(seg(t, 10.2, 11.4)));
  thermometer(ctx, 170, 1280, 0.05 + (1 - ss(seg(t, 9.9, 11.2))) * 0.9, false, 1.0);
  const on = t > 12.6;
  if (on) { heater(ctx, 400, 1440, 0.8, t); aircon(ctx, 870, 980, 0.7, t); }
  const shiver = !on ? Math.sin(t * 60) * 4 : 0;
  boss(ctx, t, { x: 620 + shiver, s: 0.8, face: on ? 'laugh' : 'worried', armR: on ? { a1: -0.5, a2: -1.57 } : ik('R', [-60, -330], -1), handR: on ? 'thumb' : 'fist', armL: on ? undefined : ik('L', [60, -300], 1), handL: 'fist' });
  ctx.restore();
  if (t > 11.0) { const k = pop(t, 11.0, 0.25); ctx.save(); ctx.translate(250, 760); ctx.scale(k, k); star(ctx, 0, 0, 120, { n: 14, inner: 0.7, fill: PAL.blue, line: 4, seed: 42 }); text(ctx, '<−100°C', 0, 18, { font: '50px Slab', fill: PAL.white, align: 'center' }); ctx.restore(); if (k > 0.9) note('cold', '<−100°C', 130, 660, 370, 860); }
  tag(ctx, t, 12.55, 'แอร์ + ฮีตเตอร์', 60, 420, { px: 46, star: PAL.coral });
}
function sceneArrive(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 1.06, ss(seg(t, 15.0, 19.0))));
  space(ctx, t); earth(ctx, 860, 480, 100); moonGround(ctx, 1430);
  shop(ctx, 220, 1440, 0.5);
  const dn = eo(seg(t, 15.6, 17.0)), uy = lerp(-300, 760, dn);
  ufo(ctx, 640, uy + Math.sin(t * 2) * 10, 0.9, t, t > 17.0 ? seg(t, 17.0, 17.4) : 0);
  if (t > 17.4) { const k = pop(t, 17.4, 0.3); ctx.save(); ctx.translate(640, 1430); ctx.scale(k, k); alien(ctx, 0, 0, 0.9, { t, arms: 'up', face: 'happy' }); ctx.restore(); }
  boss(ctx, t, { x: 260, s: 0.7, face: t > 17.4 ? 'worried' : 'cool', tilt: t > 15.6 && t < 17.4 ? -0.12 : 0 });
  ctx.restore();
  if (t > 17.3) { const k = pop(t, 17.3, 0.25); ctx.save(); ctx.translate(540, 420); ctx.scale(k, k); ctx.rotate(-0.05); star(ctx, 0, 0, 260, { n: 16, inner: 0.78, fill: PAL.tealL, line: 4.5, seed: 50 }); text(ctx, 'ต่างดาว!', 0, 28, { font: '90px Chonburi', fill: COL.ink, plate: PAL.white, off: [5, 4], align: 'center' }); ctx.restore(); if (k > 0.9) note('alien', 'ต่างดาว!', 300, 300, 780, 540); }
}
function sceneDeal(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  space(ctx, t); earth(ctx, 880, 470, 90); moonGround(ctx, 1430);
  // the counter: boss on the left, alien on the right
  const want = t < 21.8, pay = t >= 21.8 && t < 23.9, deal = t >= 23.9;
  if (want) { const k = pop(t, 19.6, 0.25); if (k > 0) { ctx.save(); ctx.translate(780, 700); ctx.scale(k, k);
      shape(ctx, spline([[-150, 0], [-160, -70], [-90, -130], [0, -140], [90, -130], [160, -70], [150, 0], [60, 40], [-60, 40]], true, 6), { fill: PAL.white, line: 4, seed: 60, grain: 0.1 });
      ink(ctx, [[-90, -20], [60, -110]], 10, { seed: 61, color: PAL.chromeD, taper: false }); shape(ctx, ellipse(-100, -14, 50, 14, 20), { fill: PAL.white, line: 3, seed: 62, grain: 0 }); ctx.restore(); } }
  alien(ctx, 780, 1430, 1.0, { t, face: pay ? 'sad' : 'happy', arms: t > 20.6 && t < 21.8 ? 'out' : undefined, give: pay || deal, dir: -1 });
  if (t > 20.6 && t < 21.8) { mark(ctx, 780, 1060, 70, false, pop(t, 20.7, 0.2), 3); }
  if (pay || deal) { const gx = deal ? lerp(630, 480, eo(seg(t, 23.9, 24.4))) : 630; moonRock(ctx, gx, 1200 - (deal ? eo(seg(t, 23.9, 24.4)) * 40 : 0), 1.1, pay ? seg(t, 21.9, 22.3) : 1); }
  boss(ctx, t, { x: 300, s: 0.9, face: deal ? 'laugh' : t > 21.0 ? 'grumpy' : 'cool', armR: deal ? ik('R', [200, -280], -1) : { a1: -0.5, a2: -1.57 }, handR: deal ? 'open' : 'thumb' });
  if (deal) { const k = pop(t, 25.0, 0.3); if (k > 0) { ctx.save(); ctx.translate(760, 760); ctx.scale(k, k);
      shape(ctx, rrect(-190, -90, 380, 180, 20), { fill: COL.paper, line: 4, seed: 63, grain: 0.15 });
      moonRock(ctx, -110, 0, 0.7); text(ctx, '>', -20, 22, { font: '70px Slab', fill: COL.ink, align: 'center' });
      shape(ctx, [[30, 30], [60, -30], [150, -30], [170, 30]], { fill: GOLD, line: 4, seed: 64, grain: 0.2 }); ctx.restore(); if (k > 0.9) note('cmp', 'หินดวงจันทร์ > ทอง', 570, 670, 950, 850, true); } }
  ctx.restore();
  tag(ctx, t, 19.6, 'อยากได้ไม้ถูพื้น', 60, 420, { px: 46, star: PAL.teal });
  tag(ctx, t, 20.8, 'ไม่มีเงิน', 60, 540, { px: 46, star: PAL.coral });
  tag(ctx, t, 24.2, 'แพงกว่าทอง (บางก้อน)', 1020, 540, { px: 42, align: 'right', star: GOLD });
}
function sceneWin(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  space(ctx, t); earth(ctx, 880, 470, 90); moonGround(ctx, 1430);
  rays(ctx, 540, 1100, 28, 1000, PAL.mustardL, { alpha: 0.25, rot: t * 0.1 });
  // the alien flies off with its mop; the boss holds up the rock
  const fly = eo(seg(t, 29.4, 31.0));
  ufo(ctx, lerp(800, 1300, fly), lerp(1000, 300, fly), 0.6, t);
  if (fly < 0.05) { alien(ctx, 800, 1430, 0.85, { t, face: 'happy', arms: 'up', dir: -1, give: false });
    const hy = 1430 - 0.85 * 330; ink(ctx, [[910, hy - 80], [690, hy + 200]], 10, { seed: 70, color: PAL.chromeD, taper: false }); shape(ctx, ellipse(690, hy + 210, 60, 16, 20), { fill: PAL.white, line: 3, seed: 71, grain: 0 }); }
  boss(ctx, t, { x: 330, face: 'laugh', armR: ik('R', [120, -660], -1), handR: 'open', front: c => moonRock(c, 150, -720, 1.0, 1) });
  ctx.restore();
  const k = pop(t, 28.2, 0.3);
  if (k > 0) { ctx.save(); ctx.translate(540, 420); ctx.scale(k, k); ctx.rotate(-0.05); star(ctx, 0, 0, 240, { n: 16, inner: 0.78, fill: GOLD, line: 4.5, seed: 72 }); text(ctx, 'วิน-วิน!', 0, 28, { font: '96px Chonburi', fill: COL.ink, plate: PAL.white, off: [5, 4], align: 'center' }); ctx.restore(); if (k > 0.9) note('win', 'วิน-วิน!', 310, 300, 770, 540); }
}
function sceneEnd(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 1.05, ss(seg(t, 31.0, 34.2))));
  space(ctx, t);
  [[200, 700, 70, PAL.coral, false], [520, 620, 90, PAL.mustard, true], [860, 760, 60, PAL.tealL, false]].forEach(([x, y, r, c, ring], i) => { const k = pop(t, 31.6 + i * 0.3, 0.3); if (k > 0) planet(ctx, x, y, r * k, c, ring, i); });
  moonGround(ctx, 1430); shop(ctx, 860, 1440, 0.45);
  boss(ctx, t, { x: 420, face: 'cool', armR: ik('R', [170, -560], -1), handR: 'fist', tilt: -0.08 + Math.sin(twos(t) * 2) * 0.04 });
  ctx.restore();
  const k = pop(t, 31.4, 0.32);
  if (k > 0) {
    ctx.save(); ctx.translate(540, 260); ctx.scale(k, k); ctx.translate(-540, -260);
    shape(ctx, rrect(90, 150, 900, 250, 26), { fill: COL.paper, line: 5, seed: 11, grain: 0.15 });
    text(ctx, 'ตอนหน้า...', 540, 250, { font: '70px Chonburi', fill: COL.ink, align: 'center' });
    text(ctx, 'ดาวไหนดี?', 540, 365, { font: '92px Chonburi', fill: COL.ink, plate: PAL.mustard, off: [6, 5], align: 'center' });
    ctx.restore();
    if (k > 0.95) note('end', 'ตอนหน้า... ดาวไหนดี?', 90, 150, 990, 400);
  }
}

const SCENE = { open: sceneOpen, heat: sceneHeat, cold: sceneCold, arrive: sceneArrive, deal: sceneDeal, win: sceneWin, end: sceneEnd };
function drawSection(ctx, t, s) {
  ctx.save(); SCENE[s.id](ctx, t, s); ctx.restore();
  if (s.n) { ctx.save(); stepHeader(ctx, t, s); ctx.restore(); }
}
const MED = [540, 860];
export function renderFilm(ctx, t, Q) {
  setClock(t); TXT = [];
  ctx.fillStyle = PAL.ink; ctx.fillRect(0, 0, W, H);
  const s = section(t), i = S.indexOf(s), prev = S[i - 1];
  const TR = 0.42;
  ctx.save();
  if (prev && t < s.t0 + TR && s.tr !== 'cut') {
    const u = seg(t, s.t0, s.t0 + TR);
    const tOld = Math.min(t, prev.t1 - 0.02);
    if (s.tr === 'iris') {
      drawSection(ctx, tOld, prev);
      ctx.save(); ctx.beginPath(); ctx.arc(MED[0], MED[1], eo(u) * 2300 + 1, 0, TAU); ctx.clip();
      drawSection(ctx, Math.max(t, s.t0 + 0.01), s); ctx.restore();
      ink(ctx, ellipse(MED[0], MED[1], eo(u) * 2300 + 1, eo(u) * 2300 + 1, 90), 8, { closed: true, seed: 980, breaks: 0.05 });
      if (s.n && u < 0.6) medallion(ctx, t, s.t0 - 0.36, MED[0], MED[1], s.n);
    } else {
      const p = eio(u) * 2;
      drawSection(ctx, p < 1 ? tOld : Math.max(t, s.t0 + 0.01), p < 1 ? prev : s);
      ctx.fillStyle = PAL.teal;
      const top = p < 1 ? H * (1 - p) : 0, bot = p < 1 ? H : H * (2 - p); ctx.fillRect(0, top, W, bot - top); ink(ctx, [[0, top], [W, top]], 6, { seed: 981, taper: false });
    }
  } else {
    drawSection(ctx, t, s);
    const nx = S[i + 1];
    if (nx && nx.n && nx.tr === 'iris' && t >= nx.t0 - 0.36) medallion(ctx, t, nx.t0 - 0.36, MED[0], MED[1], nx.n);
  }
  ctx.restore();
  if (t > 34.2) {
    const u = eo(seg(t, 34.2, 34.9)), r = lerp(1500, 380, u);
    ctx.save(); ctx.fillStyle = COL.ink; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(420, 880, r, 0, TAU, true); ctx.fill(); ctx.restore();
  }
  if (Q.get('nosubs') !== '1') caption(ctx, t);
  paperFinish(ctx, W, H, 0.6);
}
export function texts(t) { return TXT; }

function buildEvents(durs) {
  DURS = durs;
  EVS = [];
  for (const [id, t] of Object.entries(VO_T)) ev(t, 'vo', { id, dur: durs[id] || 2 });
  ev(0.3, 'pop'); ev(2.0, 'snip'); ev(2.05, 'sparkle'); ev(2.1, 'cheer'); ev(2.2, 'pop', { gain: 0.7 });
  for (const s of S) {
    if (s.n && s.tr === 'iris') { ev(s.t0 - 0.36, 'stamp'); ev(s.t0, 'iris', { dur: 0.42 }); }
    if (s.tr === 'wipeUp') ev(s.t0, 'paper_swish', { gain: 1.2 });
    if (s.n) ev(s.t0 + 0.3, 'slide');
  }
  ev(6.6, 'riser', { dur: 1.4 }); for (let k = 0; k < 13; k++) ev(6.7 + k * 0.05, 'tick'); ev(6.8, 'pop'); ev(7.8, 'pop'); ev(8.3, 'sizzle', { dur: 1.0, gain: 0.6 });
  ev(9.9, 'faller', { dur: 1.3 }); ev(10.3, 'freeze'); ev(11.0, 'pop'); ev(10.5, 'chatter', { dur: 2.0 }); ev(12.6, 'click'); ev(12.7, 'pop'); ev(12.8, 'whir', { dur: 2.0 });
  ev(15.6, 'ufo', { dur: 2.4 }); ev(17.0, 'beam', { dur: 0.8 }); ev(17.45, 'pop'); ev(17.5, 'pop'); ev(17.6, 'blip');
  ev(19.6, 'pop'); ev(20.7, 'stamp_no'); ev(20.8, 'pop'); ev(21.9, 'sparkle'); ev(23.95, 'grab'); ev(24.2, 'pop'); ev(25.0, 'pop'); ev(25.2, 'coin');
  ev(28.2, 'stamp_ok'); ev(28.3, 'cheer'); ev(29.4, 'ufo', { dur: 1.6 });
  [31.6, 31.9, 32.2].forEach(t => ev(t, 'pop', { gain: 0.6 })); ev(31.4, 'pop'); ev(34.2, 'iris', { dur: 0.7 });
  EVS.sort((a, b) => a.t - b.t);
}
