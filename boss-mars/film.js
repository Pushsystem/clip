// "บอสหมูผจญภัย ตอน 4: บอสบุกดาวอังคาร" — BOSS MART goes to Mars (original comic story with real Mars facts), 1080×1920.
import { PAL, setClock, shape, ink, plane, text, fit, measure, star, sparkle, rays, ellipse, rrect, rect, spline, xform,
  arrow, dashed, clamp, lerp, seg, ss, eo, eio, back, twos, TAU, paperFinish, kidney } from './engine/toon.js';
import { mark } from './cast.js';
import { drawBoss, armJoints, hand, SUIT } from './bosspig.js';
import { SPACE, GOLD, GOLDD, stars, earth, rocket, helmet, tank, trotter } from './mcast.js';
import { shop, alien } from './acast.js';
import { RUST, RUSTD, RUSTL, marsSky, marsGround, mars, olympus, everest, dustStorm, clock, snack, zzz, mopProp } from './marscast.js';

const W = 1080, H = 1920;
export const BPM = 120, BEAT = 60 / BPM;
const COL = { ink: PAL.ink, paper: '#FBF3E2', accent: PAL.coral };
const STEPC = [PAL.mustard, PAL.coral, PAL.plum];
const VO_T = { v1: 0.4, v2: 3.6, v3: 6.7, v4: 10.5, v5: 13.6, v6: 16.2, v7: 19.3, v8: 23.3, v9: 25.7, v10: 28.9, v11: 32.7 };
export const DUR = 36.6;
const S = [
  { id: 'hook', t0: 0, t1: 3.4 },
  { id: 'red', t0: 3.4, t1: 6.4, tr: 'wipeUp' },
  { id: 'trip', t0: 6.4, t1: 10.2, tr: 'cut' },
  { id: 'sol', t0: 10.2, t1: 15.9, n: 1, small: 'ดาวอังคาร ข้อ 1', label: 'วันยาวขึ้น', tr: 'iris' },
  { id: 'volc', t0: 15.9, t1: 23.0, n: 2, small: 'ดาวอังคาร ข้อ 2', label: 'ภูเขาไฟยักษ์', tr: 'iris' },
  { id: 'storm', t0: 23.0, t1: 28.6, n: 3, small: 'ดาวอังคาร ข้อ 3', label: 'พายุฝุ่น', tr: 'iris' },
  { id: 'mop', t0: 28.6, t1: 32.4, tr: 'cut' },
  { id: 'end', t0: 32.4, t1: DUR, tr: 'wipeUp' },
];
const SILENCE = [[28.5, 28.9]];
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
function space(ctx, t) { ctx.fillStyle = SPACE; ctx.fillRect(-3000, -3000, 9000, 9000); stars(ctx, -200, -200, 1500, 2400, t, 80, 5); }
function sceneHook(ctx, t) {
  space(ctx, t);
  const u = eo(seg(t, 0.2, 3.4));
  mars(ctx, 540, 1150, lerp(160, 520, u));
  ctx.save(); ctx.translate(lerp(200, 520, u), lerp(1700, 640, u)); ctx.rotate(0.25); rocket(ctx, 0, 0, lerp(0.6, 0.35, u), 1, t); ctx.restore();
  const k = pop(t, 0.3, 0.32);
  if (k > 0) {
    ctx.save(); ctx.translate(540, 260); ctx.scale(k, k); ctx.translate(-540, -260);
    shape(ctx, rrect(90, 150, 900, 250, 26), { fill: COL.paper, line: 5, seed: 10, grain: 0.15 });
    text(ctx, 'บอสหมูผจญภัย ตอน 4', 540, 240, { font: '600 46px Prompt', fill: PAL.coralD, align: 'center' });
    text(ctx, 'บุกดาวอังคาร!', 540, 360, { font: '96px Chonburi', fill: COL.ink, plate: RUSTL, off: [6, 5], align: 'center' });
    ctx.restore();
    if (k > 0.9) note('title', 'บอสหมูผจญภัย ตอน 4 บุกดาวอังคาร!', 90, 150, 990, 400);
  }
}
function sceneRed(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 1.05, ss(seg(t, 3.4, 6.4))));
  marsSky(ctx); marsGround(ctx, 1430);
  // the boss scoops a handful of rusty dust
  const scoop = t > 4.4;
  boss(ctx, t, { face: scoop ? 'laugh' : 'cool', armR: scoop ? ik('R', [180, -470], -1) : undefined, handR: scoop ? 'open' : 'fist',
    front: scoop ? c => { for (let i = 0; i < 8; i++) shape(c, ellipse(170 + (i % 4) * 14 - 20, -500 - Math.floor(i / 4) * 12, 10, 8, 10), { fill: RUST, line: 0, seed: 40 + i, grain: 0, off: [0, 0] }); } : null });
  ctx.restore();
  tag(ctx, t, 3.75, 'ฝุ่นมีสนิมเหล็ก', 60, 420, { px: 48, star: RUST });
}
function sceneTrip(ctx, t, s) {
  space(ctx, t);
  const u = seg(t, 6.5, 9.8);
  earth(ctx, lerp(200, 90, u), lerp(1500, 1700, u), lerp(160, 80, u)); mars(ctx, lerp(880, 820, u), lerp(420, 520, u), lerp(60, 160, u));
  // the porthole: the boss among a pile of snacks
  ctx.save(); ctx.translate(540, 960);
  shape(ctx, ellipse(0, 0, 400, 400, 80), { fill: GOLD, line: 6, seed: 50, grain: 0.3 });
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 340, 0, TAU); ctx.clip(); ctx.fillStyle = '#3A3550'; ctx.fillRect(-400, -400, 800, 800);
  const n = Math.floor(lerp(2, 14, seg(t, 7.6, 9.4)));
  for (let i = 0; i < n; i++) snack(ctx, -260 + (i % 6) * 104, 300 - Math.floor(i / 6) * 120, 0.9, [PAL.coral, PAL.mustard, PAL.teal, PAL.pink][i % 4], i);
  drawBoss(ctx, { x: 0, y: 640, s: 0.9, face: 'laugh', talk: talk(t), t, armR: ik('R', [60, -500 + Math.abs(Math.sin(twos(t) * 8)) * 20], -1), handR: 'fist', front: c => snack(c, 90, -520, 0.6, PAL.coral, 99) });
  ctx.restore(); ink(ctx, ellipse(0, 0, 340, 340, 80), 8, { closed: true, seed: 51, taper: false });
  ctx.restore();
  const m = Math.min(7, 1 + Math.floor(seg(t, 6.7, 7.9) * 7));
  shape(ctx, rrect(330, 240, 420, 150, 20), { fill: COL.paper, line: 4, seed: 52, grain: 0.15 });
  text(ctx, `เดือนที่ ${m}`, 540, 340, { font: '72px Chonburi', fill: COL.ink, align: 'center' });
  note('month', `เดือนที่ ${m}`, 330, 240, 750, 390, m !== 7);
}
function sceneSol(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  marsSky(ctx); marsGround(ctx, 1430);
  shop(ctx, 830, 1440, 0.5);
  const sleep = t > 13.6;
  if (!sleep) boss(ctx, t, { x: 420, face: 'cool', armR: { a1: -0.5, a2: -1.57 }, handR: 'thumb' });
  else { ctx.save(); ctx.translate(820, 1400); ctx.rotate(-Math.PI / 2 + 0.05); drawBoss(ctx, { x: 0, y: 0, s: 0.7, face: 'cool', talk: 0, t, behind: tank, front: helmet, shadow: false }); ctx.restore(); zzz(ctx, 420, 1050, t); }
  ctx.restore();
  clock(ctx, 820, 700, 150, seg(t, 10.6, 15.5) * 1.6, 1);
  tag(ctx, t, 11.0, '1 วัน = 24 ชม. 39 นาที', 60, 420, { px: 42, star: PAL.mustard });
  tag(ctx, t, 13.8, 'นอนเพิ่มได้!', 60, 540, { px: 46, star: PAL.blue });
}
function sceneVolc(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 0.85, ss(seg(t, 16.0, 19.0))));
  marsSky(ctx); marsGround(ctx, 1430);
  const k = eo(seg(t, 16.3, 17.2));
  olympus(ctx, 560, 1430, 1300, 900 * k);
  if (t > 19.3) { const e = eo(seg(t, 19.3, 19.8)); everest(ctx, 140, 1430, 370 * e); text(ctx, 'เอเวอเรสต์', 140, 1490, { font: '600 38px Prompt', fill: PAL.white, align: 'center', alpha: e }); }
  // scale arrows
  if (t > 19.6) { dashed(ctx, [[1010, 1430], [1010, 1430 - 900]], 6, 18, 12, 0, PAL.ink, seg(t, 19.6, 20.2)); }
  boss(ctx, t, { x: 860, s: 0.18, face: 'cool', shadow: false });
  ctx.restore();
  tag(ctx, t, 16.8, 'สูงที่สุดในระบบสุริยะ', 60, 420, { px: 44, star: RUST });
  if (t > 19.8) { const k2 = pop(t, 19.8, 0.25); ctx.save(); ctx.translate(820, 560); ctx.scale(k2, k2); star(ctx, 0, 0, 170, { n: 14, inner: 0.72, fill: PAL.mustard, line: 4, seed: 60 }); text(ctx, '~22 กม.', 0, 22, { font: '64px Slab', fill: COL.ink, align: 'center' }); ctx.restore(); if (k2 > 0.9) note('h', '~22 กม.', 650, 400, 990, 720); }
  tag(ctx, t, 20.6, 'เอเวอเรสต์ x2.5', 60, 540, { px: 44, star: '#7C8796' });
}
function sceneStorm(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  marsSky(ctx); marsGround(ctx, 1430);
  const red = ss(seg(t, 25.8, 27.2));
  shop(ctx, 680, 1440, 0.75);
  if (red > 0) { ctx.save(); ctx.globalAlpha = 0.6 * red; ctx.fillStyle = RUST; ctx.beginPath(); ctx.ellipse(680, 1440, 320, 250, 0, Math.PI, TAU); ctx.fill(); ctx.restore(); }
  boss(ctx, t, { x: 260, s: 0.85, face: t > 25.7 ? 'worried' : 'cool', bob: t > 24.0 ? Math.sin(t * 40) * 3 : 0, armR: t > 25.7 ? ik('R', [100, -560], -1) : undefined, handR: 'open' });
  dustStorm(ctx, ss(seg(t, 23.6, 25.0)) * (1 - 0.4 * ss(seg(t, 27.6, 28.6))), t);
  ctx.restore();
  tag(ctx, t, 23.8, 'ปกคลุมได้ทั้งดาว', 60, 420, { px: 46, star: RUST });
  tag(ctx, t, 26.0, 'ร้านแดงทั้งร้าน', 60, 540, { px: 46, star: PAL.coral });
}
function sceneMop(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  marsSky(ctx); marsGround(ctx, 1430);
  shop(ctx, 540, 1440, 0.7);
  rays(ctx, 540, 1000, 28, 1100, PAL.mustardL, { alpha: 0.25, rot: t * 0.1 });
  // a queue of aliens walking off with mops
  for (let i = 0; i < 3; i++) { const x = lerp(1200, 620, eo(seg(t, 29.0 + i * 0.4, 30.0 + i * 0.4))) + i * 160; alien(ctx, x, 1440, 0.7, { t, face: 'happy', dir: -1 }); mopProp(ctx, x - 60, 1440 - 160, 0.8, -0.3); }
  boss(ctx, t, { x: 250, s: 0.9, face: 'laugh', armR: ik('R', [140, -420], -1), handR: 'grip', front: c => mopProp(c, 160, -340, 1.0, 0.2) });
  ctx.restore();
  const k = pop(t, 29.6, 0.3);
  if (k > 0) { ctx.save(); ctx.translate(540, 440); ctx.scale(k, k); ctx.rotate(-0.05); star(ctx, 0, 0, 270, { n: 16, inner: 0.78, fill: GOLD, line: 4.5, seed: 70 }); text(ctx, 'ขายดี!', 0, 30, { font: '100px Chonburi', fill: COL.ink, plate: PAL.white, off: [5, 4], align: 'center' }); ctx.restore(); if (k > 0.9) note('sell', 'ขายดี!', 300, 300, 780, 580); }
}
function sceneEnd(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 1.05, ss(seg(t, 32.4, 35.6))));
  marsSky(ctx); marsGround(ctx, 1430); shop(ctx, 860, 1440, 0.5);
  const wave = Math.sin(twos(t) * 9) * 0.35;
  boss(ctx, t, { x: 440, face: 'laugh', armR: { a1: -0.55 + wave * 0.2, a2: -1.5 + wave }, handR: 'open' });
  ctx.restore();
  const k = pop(t, 32.8, 0.32);
  if (k > 0) {
    ctx.save(); ctx.translate(540, 260); ctx.scale(k, k); ctx.translate(-540, -260);
    shape(ctx, rrect(90, 150, 900, 250, 26), { fill: COL.paper, line: 5, seed: 11, grain: 0.15 });
    text(ctx, 'ตอนหน้า...', 540, 250, { font: '70px Chonburi', fill: COL.ink, align: 'center' });
    text(ctx, 'เจออะไรอีก?', 540, 365, { font: '92px Chonburi', fill: COL.ink, plate: RUSTL, off: [6, 5], align: 'center' });
    ctx.restore();
    if (k > 0.95) note('end', 'ตอนหน้า... เจออะไรอีก?', 90, 150, 990, 400);
  }
}

const SCENE = { hook: sceneHook, red: sceneRed, trip: sceneTrip, sol: sceneSol, volc: sceneVolc, storm: sceneStorm, mop: sceneMop, end: sceneEnd };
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
      ctx.fillStyle = RUST;
      const top = p < 1 ? H * (1 - p) : 0, bot = p < 1 ? H : H * (2 - p); ctx.fillRect(0, top, W, bot - top); ink(ctx, [[0, top], [W, top]], 6, { seed: 981, taper: false });
    }
  } else {
    drawSection(ctx, t, s);
    const nx = S[i + 1];
    if (nx && nx.n && nx.tr === 'iris' && t >= nx.t0 - 0.36) medallion(ctx, t, nx.t0 - 0.36, MED[0], MED[1], nx.n);
  }
  ctx.restore();
  if (t > 35.6) {
    const u = eo(seg(t, 35.6, 36.3)), r = lerp(1500, 380, u);
    ctx.save(); ctx.fillStyle = COL.ink; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(440, 880, r, 0, TAU, true); ctx.fill(); ctx.restore();
  }
  if (Q.get('nosubs') !== '1') caption(ctx, t);
  paperFinish(ctx, W, H, 0.6);
}
export function texts(t) { return TXT; }

function buildEvents(durs) {
  DURS = durs;
  EVS = [];
  for (const [id, t] of Object.entries(VO_T)) ev(t, 'vo', { id, dur: durs[id] || 2 });
  ev(0.0, 'whir', { dur: 3.4 }); ev(0.3, 'pop');
  for (const s of S) {
    if (s.n && s.tr === 'iris') { ev(s.t0 - 0.36, 'stamp'); ev(s.t0, 'iris', { dur: 0.42 }); }
    if (s.tr === 'wipeUp') ev(s.t0, 'paper_swish', { gain: 1.2 });
    if (s.n) ev(s.t0 + 0.3, 'slide');
  }
  ev(3.75, 'pop'); ev(4.4, 'crunch'); ev(4.6, 'crunch');
  for (let k = 0; k < 7; k++) ev(6.7 + k * 0.17, 'tick'); for (let k = 0; k < 12; k++) ev(7.6 + k * 0.15, 'pop', { gain: 0.4 }); for (let k = 0; k < 6; k++) ev(8.0 + k * 0.3, 'crunch');
  ev(11.0, 'pop'); for (let k = 0; k < 20; k++) ev(10.6 + k * 0.25, 'tick'); ev(13.6, 'snore', { dur: 2.0 }); ev(13.8, 'pop');
  ev(16.3, 'rumble', { dur: 1.2 }); ev(16.8, 'pop'); ev(19.3, 'pop'); ev(19.6, 'whistle', { up: 1 }); ev(19.8, 'stamp_ok'); ev(20.6, 'pop');
  ev(23.4, 'wind', { dur: 5.0 }); ev(23.8, 'pop'); ev(25.0, 'cough'); ev(26.0, 'pop'); ev(26.6, 'cough');
  ev(29.0, 'cheer'); [29.0, 29.4, 29.8].forEach(t => ev(t, 'step', { gain: 0.6 })); ev(29.6, 'stamp_ok'); ev(30.2, 'coin'); ev(30.6, 'coin'); ev(31.0, 'coin');
  ev(32.8, 'pop'); ev(32.9, 'sparkle'); ev(35.6, 'iris', { dur: 0.7 });
  EVS.sort((a, b) => a.t - b.t);
}
