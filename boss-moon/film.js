// "บอสหมูผจญภัย ตอน 2: ไปดวงจันทร์" — the boss pig flies to the moon (original comic story with real moon facts), 1080×1920.
import { PAL, setClock, shape, ink, plane, text, fit, measure, star, sparkle, rays, ellipse, rrect, rect, spline, xform,
  arrow, dashed, clamp, lerp, seg, ss, eo, eio, back, twos, TAU, paperFinish, kidney } from './engine/toon.js';
import { mark } from './cast.js';
import { drawBoss, armJoints, hand, SUIT } from './bosspig.js';
import { SPACE, SPACE2, MOONG, MOOND, GOLD, GOLDD, stars, earth, moonGround, rocket, pad, helmet, tank, trotter, flag, sign } from './mcast.js';

const W = 1080, H = 1920;
export const BPM = 120, BEAT = 60 / BPM;
const COL = { ink: PAL.ink, paper: '#FBF3E2', accent: PAL.coral };
const STEPC = [PAL.blue, PAL.mustard, PAL.coral];
const VO_T = { v1: 0.4, v2: 4.7, v3: 7.8, v4: 10.4, v5: 13.9, v6: 17.3, v7: 19.6, v8: 22.5, v9: 25.4, v10: 27.7, v11: 31.3, v12: 34.7 };
export const DUR = 38.8;
const S = [
  { id: 'launch', t0: 0, t1: 4.4 },
  { id: 'travel', t0: 4.4, t1: 13.6, tr: 'wipeUp' },
  { id: 'air', t0: 13.6, t1: 17.0, n: 1, small: 'ดวงจันทร์ ข้อ 1', label: 'ไม่มีอากาศ', tr: 'iris' },
  { id: 'grav', t0: 17.0, t1: 22.2, n: 2, small: 'ดวงจันทร์ ข้อ 2', label: 'ตัวเบา', tr: 'iris' },
  { id: 'prints', t0: 22.2, t1: 27.4, n: 3, small: 'ดวงจันทร์ ข้อ 3', label: 'ไม่มีลม', tr: 'iris' },
  { id: 'twist', t0: 27.4, t1: 31.0, tr: 'cut' },
  { id: 'flag', t0: 31.0, t1: 34.4, tr: 'wipeUp' },
  { id: 'end', t0: 34.4, t1: DUR, tr: 'cut' },
];
const SILENCE = [[27.3, 27.7]];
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
const suit = { behind: tank, noChain: false };
function boss(ctx, t, p) { const f = p.front; drawBoss(ctx, { ...P0, talk: talk(t), t, ...suit, ...p, front: c => { if (f) f(c); if (p.helmet !== false) helmet(c); } }); }
function space(ctx, t) { ctx.fillStyle = SPACE; ctx.fillRect(-3000, -3000, 9000, 9000); stars(ctx, -200, -200, 1500, 2400, t, 90, 3); }
function sceneLaunch(ctx, t) {
  const lift = eio(seg(t, 3.6, 4.4)) * 1600;
  ctx.save(); cam(ctx, 540, 960, 1.0);
  ctx.fillStyle = SPACE2; ctx.fillRect(-3000, -3000, 9000, 9000); stars(ctx, 0, 0, 1080, 1200, t, 50, 2);
  shape(ctx, ellipse(830, 330, 110, 110, 40), { fill: '#F3E6B5', line: 0, seed: 20, grain: 0.2, off: [0, 0] });
  plane(ctx, rect(-500, 1430, 2100, 600), '#3A3550');
  pad(ctx, 300, 1430);
  const shake = t > 3.2 && t < 4.0 ? Math.sin(t * 70) * 5 : 0;
  rocket(ctx, 300 + shake, 1400 - lift, 1.15, t > 3.2 ? 1 : 0, t);
  if (t > 3.4) for (let i = 0; i < 6; i++) { const q = seg(t, 3.4 + i * 0.05, 4.4); shape(ctx, ellipse(300 + (i - 2.5) * 90 * (1 + q), 1450 - q * 80, 70 + q * 60, 50 + q * 40, 24), { fill: PAL.white, line: 3, seed: 21 + i, grain: 0.2, alpha: 1 - q * 0.5 }); }
  if (t < 3.3) boss(ctx, t, { x: 760, s: 0.75, face: 'laugh', armR: { a1: -0.55 + Math.sin(twos(t) * 9) * 0.1, a2: -1.5 + Math.sin(twos(t) * 9) * 0.35 }, handR: 'open' });
  ctx.restore();
  // countdown cards
  [[2.4, '3'], [2.8, '2'], [3.2, '1']].forEach(([tt, n]) => { if (t >= tt && t < tt + 0.4) { const k = pop(t, tt, 0.12); ctx.save(); ctx.translate(780, 760); ctx.scale(k, k); star(ctx, 0, 0, 140, { n: 14, inner: 0.7, fill: PAL.coral, line: 4, seed: 30 }); text(ctx, n, 0, 50, { font: '150px Slab', fill: COL.paper, plate: PAL.ink, off: [5, 4], align: 'center' }); ctx.restore(); note('cd' + n, n, 640, 620, 920, 900, true); } });
  const k = pop(t, 0.3, 0.32);
  if (k > 0) {
    ctx.save(); ctx.translate(540, 260); ctx.scale(k, k); ctx.translate(-540, -260);
    shape(ctx, rrect(90, 150, 900, 250, 26), { fill: COL.paper, line: 5, seed: 10, grain: 0.15 });
    text(ctx, 'บอสหมูผจญภัย ตอน 2', 540, 240, { font: '600 46px Prompt', fill: PAL.coralD, align: 'center' });
    text(ctx, 'ไปดวงจันทร์!', 540, 360, { font: '100px Chonburi', fill: COL.ink, plate: PAL.mustard, off: [6, 5], align: 'center' });
    ctx.restore();
    if (k > 0.9) note('title', 'บอสหมูผจญภัย ตอน 2 ไปดวงจันทร์!', 90, 150, 990, 400);
  }
}
function sceneTravel(ctx, t, s) {
  space(ctx, t);
  const u = seg(t, 4.6, 10.2);
  earth(ctx, lerp(260, 120, u), lerp(1500, 1700, u), lerp(260, 130, u));
  shape(ctx, ellipse(lerp(900, 760, u), lerp(400, 600, u), lerp(60, 220, u), lerp(60, 220, u), 50), { fill: MOONG, line: 4, seed: 40, grain: 0.4 });
  if (t < 10.3) {
    dashed(ctx, spline([[320, 1350], [560, 1000], [780, 640]], false, 12), 6, 18, 14, -t * 60, PAL.white, u);
    const p = spline([[320, 1350], [560, 1000], [780, 640]], false, 12), q = p[Math.min(p.length - 1, Math.floor(u * (p.length - 1)))];
    ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(0.6); rocket(ctx, 0, 0, 0.45, 1, t); ctx.restore();
    const km = Math.round(384000 * ss(seg(t, 5.0, 7.3)));
    if (t > 4.9) { shape(ctx, rrect(200, 220, 680, 150, 22), { fill: PAL.ink, line: 0, seed: 41, grain: 0, off: [0, 0] }); text(ctx, `${km.toLocaleString('en-US')} กม.`, 540, 325, { font: '86px Slab', fill: GOLD, align: 'center' }); note('km', `${km.toLocaleString('en-US')} กม.`, 200, 220, 880, 370, km !== 384000); }
    tag(ctx, t, 7.9, 'อพอลโล ~3 วัน', 540, 420, { px: 48, align: 'center', star: PAL.blue });
  } else {
    // through the porthole: the boss, bored, day 3
    const k = pop(t, 10.3, 0.3);
    ctx.save(); ctx.translate(540, 900); ctx.scale(k, k);
    shape(ctx, ellipse(0, 0, 420, 420, 80), { fill: GOLD, line: 6, seed: 42, grain: 0.3 });
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 360, 0, TAU); ctx.clip(); ctx.fillStyle = '#3A3550'; ctx.fillRect(-400, -400, 800, 800);
    drawBoss(ctx, { x: 0, y: 620, s: 0.95, face: 'grumpy', talk: talk(t), armR: ik('R', [40, -560], -1), handR: 'fist', tilt: 0.12, noChain: false, t });
    ctx.restore(); ink(ctx, ellipse(0, 0, 360, 360, 80), 8, { closed: true, seed: 43, taper: false });
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; shape(ctx, ellipse(Math.cos(a) * 390, Math.sin(a) * 390, 12, 12, 12), { fill: GOLDD, line: 2.5, seed: 44, grain: 0 }); }
    ctx.restore();
    tag(ctx, t, 10.9, 'วันที่ 3...', 540, 260, { px: 52, align: 'center', star: PAL.mustard });
  }
}
function moonSet(ctx, t, x0 = 0) { space(ctx, t); earth(ctx, x0 + 840, 520, 120); moonGround(ctx, 1430, x0); }
function sceneAir(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 1.06, ss(seg(t, s.t0, s.t1))));
  moonSet(ctx, t);
  boss(ctx, t, { face: 'cool', armR: { a1: -0.5, a2: -1.57 }, handR: 'thumb', bob: Math.sin(twos(t) * 2) * 6 });
  ctx.restore();
  tag(ctx, t, 14.3, 'ไม่มีอากาศ', 60, 420, { px: 48, star: PAL.blue });
  tag(ctx, t, 14.9, 'หมวกห้ามถอด!', 60, 540, { px: 48, star: PAL.coral });
}
function sceneGrav(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 900, 0.85);
  moonSet(ctx, t);
  const u = seg(t, 18.0, 21.4), h = Math.sin(Math.PI * u) * 560;
  // the Earth jump for comparison: a small dashed arc
  if (t > 17.6) { const k = seg(t, 17.6, 18.2); dashed(ctx, spline([[160, 1420], [230, 1280], [300, 1420]], false, 10), 5, 14, 10, 0, PAL.white, k); text(ctx, 'บนโลก', 230, 1240, { font: '600 40px Prompt', fill: PAL.white, align: 'center', alpha: k }); }
  if (u > 0 && u < 1) dashed(ctx, spline([[540, 1430], [540, 1430 - 560 * 1.1], [540, 1430]], false, 10), 4, 14, 12, 0, GOLD, 1);
  const flail = u > 0 && u < 1 ? Math.sin(twos(t) * 6) * 0.4 : 0;
  boss(ctx, t, { y: 1430 - h, face: u > 0 && u < 1 ? 'laugh' : 'cool', armR: { a1: -0.7 + flail * 0.3, a2: -1.2 + flail }, armL: { a1: Math.PI + 0.7 - flail * 0.3, a2: Math.PI + 1.2 - flail }, handR: 'open', handL: 'open', walk: u > 0 && u < 1 ? 1.2 : null, shadow: u <= 0 || u >= 1 });
  if (u > 0 && u < 1) { ctx.save(); ctx.globalAlpha = 0.25 * (1 - h / 900); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(540, 1434, 220, 18, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.restore();
  tag(ctx, t, 17.6, 'แรงโน้มถ่วง 1/6', 60, 420, { px: 48, star: PAL.mustard });
  tag(ctx, t, 19.9, 'ลอยเหมือนลูกโป่ง', 60, 540, { px: 46, star: PAL.pink });
}
function scenePrints(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 1080, 1.0);
  moonSet(ctx, t);
  const u = ss(seg(t, 22.4, 24.6)), x = lerp(120, 560, u);
  // footprints stay where he stepped
  for (let i = 0; i < 12; i++) { const fx = 160 + i * 52; if (fx < x - 60) trotter(ctx, fx, 1470 + (i % 2) * 40, 0); }
  // the signature: a $ drawn in the dust
  const d = seg(t, 25.5, 26.8);
  if (d > 0) { const S$ = spline([[900, 1580], [810, 1550], [830, 1505], [915, 1512], [935, 1478], [850, 1450]], false, 10); ink(ctx, S$, 10, { seed: 50, color: '#6E6A66', upto: d, taper: false }); if (d > 0.5) ink(ctx, [[870, 1436], [870, 1598]], 8, { seed: 51, color: '#6E6A66', upto: (d - 0.5) * 2, taper: false }); }
  const writing = t > 25.4;
  boss(ctx, t, { x: writing ? 560 : x, face: writing ? 'laugh' : 'cool', walk: !writing && u < 1 ? twos(t) * 8 : null, bob: !writing && u < 1 ? -Math.abs(Math.sin(twos(t) * 8)) * 12 : 0,
    armR: writing ? ik('R', [270 + Math.sin(twos(t) * 8) * 30, -200], -1) : undefined, handR: 'fist' });
  ctx.restore();
  tag(ctx, t, 22.8, 'รอยเท้าอยู่ได้เป็นล้านปี', 60, 420, { px: 44, star: PAL.coral });
  tag(ctx, t, 25.2, 'ลายเซ็นบอส', 1020, 540, { px: 46, align: 'right', star: GOLD });
}
function sceneTwist(ctx, t, s) {
  ctx.save(); cam(ctx, 540, lerp(980, 900, ss(seg(t, 27.4, 31.0))), lerp(1.0, 1.12, ss(seg(t, 27.4, 31.0))));
  moonSet(ctx, t);
  const look = Math.sin(twos(t) * 2.5);
  boss(ctx, t, { face: t > 29.0 ? 'worried' : 'cool', tilt: look * 0.12, armR: ik('R', [120, -560], -1), handR: 'open' });
  ctx.restore();
  if (t > 28.6) { const k = pop(t, 28.6, 0.3); ctx.save(); ctx.translate(820, 480); ctx.scale(k, k);
    shape(ctx, spline([[-170, 0], [-180, -80], [-100, -150], [0, -160], [100, -150], [180, -80], [170, 0], [60, 50], [-60, 50]], true, 6), { fill: PAL.white, line: 4, seed: 60, grain: 0.1 });
    [[-70, 90, 24], [-110, 140, 14]].forEach(([a, b, r], i) => shape(ctx, ellipse(a, b, r, r, 14), { fill: PAL.white, line: 3.6, seed: 61 + i, grain: 0 }));
    ctx.save(); ctx.translate(-10, -60); ctx.scale(0.45, 0.45); cart(ctx, 0, 140, 1); ctx.restore();
    ctx.restore(); mark(ctx, 900, 440, 60, false, pop(t, 29.3, 0.2), 4); }
  tag(ctx, t, 28.6, 'ไม่มีร้านค้า!', 60, 420, { px: 50, star: PAL.coral });
}
function sceneFlag(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  moonSet(ctx, t);
  const drop = eo(seg(t, 31.4, 31.7));
  flag(ctx, 160, 1440 - (1 - drop) * 400, 1.0, t * 3);
  if (t > 32.3) sign(ctx, 870, 1440, 0.8 * pop(t, 32.3, 0.3));
  boss(ctx, t, { x: 470, face: 'laugh', armR: { a1: -0.5, a2: -1.57 }, handR: 'thumb', armL: ik('L', [-260, -330], 1), handL: 'grip' });
  ctx.restore();
  if (t > 32.6) note('sign', 'BOSS MART สาขาดวงจันทร์', 590, 1000, 1050, 1200);
}
function sceneEnd(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 1.06, ss(seg(t, 34.4, 37.6))));
  moonSet(ctx, t);
  flag(ctx, 120, 1440, 0.8, t * 3); sign(ctx, 930, 1440, 0.6); note('sign', 'BOSS MART สาขาดวงจันทร์', 790, 1170, 1070, 1300);
  const wave = Math.sin(twos(t) * 9) * 0.35;
  boss(ctx, t, { face: 'laugh', armR: { a1: -0.55 + wave * 0.2, a2: -1.5 + wave }, handR: 'open' });
  ctx.restore();
  const k = pop(t, 34.8, 0.32);
  if (k > 0) {
    ctx.save(); ctx.translate(540, 260); ctx.scale(k, k); ctx.translate(-540, -260);
    shape(ctx, rrect(90, 150, 900, 250, 26), { fill: COL.paper, line: 5, seed: 11, grain: 0.15 });
    text(ctx, 'เจอกันตอนหน้า', 540, 250, { font: '70px Chonburi', fill: COL.ink, align: 'center' });
    text(ctx, 'บอสหมูผจญภัย', 540, 365, { font: '84px Chonburi', fill: COL.ink, plate: PAL.mustard, off: [6, 5], align: 'center' });
    ctx.restore();
    if (k > 0.95) note('end', 'เจอกันตอนหน้า บอสหมูผจญภัย', 90, 150, 990, 400);
  }
}

const SCENE = { launch: sceneLaunch, travel: sceneTravel, air: sceneAir, grav: sceneGrav, prints: scenePrints, twist: sceneTwist, flag: sceneFlag, end: sceneEnd };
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
      ctx.fillStyle = PAL.blue;
      const top = p < 1 ? H * (1 - p) : 0, bot = p < 1 ? H : H * (2 - p); ctx.fillRect(0, top, W, bot - top); ink(ctx, [[0, top], [W, top]], 6, { seed: 981, taper: false });
    }
  } else {
    drawSection(ctx, t, s);
    const nx = S[i + 1];
    if (nx && nx.n && nx.tr === 'iris' && t >= nx.t0 - 0.36) medallion(ctx, t, nx.t0 - 0.36, MED[0], MED[1], nx.n);
  }
  ctx.restore();
  if (t > 37.8) {
    const u = eo(seg(t, 37.8, 38.5)), r = lerp(1500, 380, u);
    ctx.save(); ctx.fillStyle = COL.ink; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(540, 880, r, 0, TAU, true); ctx.fill(); ctx.restore();
  }
  if (Q.get('nosubs') !== '1') caption(ctx, t);
  paperFinish(ctx, W, H, 0.6);
}
export function texts(t) { return TXT; }

function buildEvents(durs) {
  DURS = durs;
  EVS = [];
  for (const [id, t] of Object.entries(VO_T)) ev(t, 'vo', { id, dur: durs[id] || 2 });
  ev(0.3, 'pop'); [2.4, 2.8, 3.2].forEach(t => ev(t, 'beep')); ev(3.2, 'rumble', { dur: 1.4 }); ev(3.6, 'liftoff');
  for (const s of S) {
    if (s.n && s.tr === 'iris') { ev(s.t0 - 0.36, 'stamp'); ev(s.t0, 'iris', { dur: 0.42 }); }
    if (s.tr === 'wipeUp') ev(s.t0, 'paper_swish', { gain: 1.2 });
    if (s.n) ev(s.t0 + 0.3, 'slide');
  }
  for (let k = 0; k < 18; k++) ev(5.0 + k * 0.13, 'tick'); ev(7.9, 'pop'); ev(10.3, 'pop'); ev(10.9, 'pop'); ev(11.4, 'sigh');
  ev(14.3, 'pop'); ev(14.9, 'pop'); ev(14.0, 'breath'); ev(16.0, 'breath');
  ev(17.6, 'pop'); ev(18.0, 'boing'); ev(19.9, 'pop'); ev(21.4, 'thud');
  for (let k = 0; k < 8; k++) ev(22.5 + k * 0.27, 'crunch'); ev(22.8, 'pop'); ev(25.5, 'scratch', { dur: 1.3 }); ev(25.2, 'pop');
  ev(28.6, 'pop'); ev(29.3, 'stamp_no'); ev(28.65, 'pop'); ev(29.2, 'gulp');
  ev(31.7, 'thud'); ev(32.3, 'pop'); ev(32.5, 'sparkle');
  ev(34.8, 'pop'); ev(34.9, 'sparkle'); ev(37.8, 'iris', { dur: 0.7 });
  EVS.sort((a, b) => a.t - b.t);
}
