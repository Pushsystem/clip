// "บอสหมู vs ซอมบี้" — the boss pig's rules for surviving a zombie world (original comic story), Mid-century Cartoon, 1080×1920.
import { PAL, setClock, shape, ink, plane, text, fit, measure, star, sparkle, rays, ellipse, rrect, rect, spline, xform,
  arrow, dashed, clamp, lerp, seg, ss, eo, eio, back, twos, TAU, paperFinish, kidney } from './engine/toon.js';
import { mark } from './cast.js';
import { drawBoss, armJoints, hand, GOLD, GOLDD, SUIT } from './bosspig.js';
import { zombie, city, door, box, baconCloud } from './zcast.js';

const W = 1080, H = 1920;
export const BPM = 120, BEAT = 60 / BPM;
const COL = { ink: PAL.ink, paper: '#FBF3E2', accent: PAL.coral };
const STEPC = [PAL.teal, PAL.mustard, PAL.coral, PAL.blue];
const VO_T = { v1: 0.5, v2: 3.3, v3: 6.1, v4: 8.9, v5: 11.9, v6: 13.9, v7: 16.9, v8: 21.5, v9: 26.4, v10: 30.3, v11: 34.5 };
export const DUR = 38.8;
const S = [
  { id: 'hook', t0: 0, t1: 5.8 },
  { id: 'quiet', t0: 5.8, t1: 11.6, n: 1, small: 'กฎข้อ 1', label: 'เดินให้เงียบ', tr: 'iris' },
  { id: 'stock', t0: 11.6, t1: 16.6, n: 2, small: 'กฎข้อ 2', label: 'ตุนเสบียง', tr: 'iris' },
  { id: 'door', t0: 16.6, t1: 21.2, n: 3, small: 'กฎข้อ 3', label: 'ปิดประตู', tr: 'iris' },
  { id: 'run', t0: 21.2, t1: 26.0, n: 4, small: 'กฎข้อ 4', label: 'วิ่งให้ไว', tr: 'iris' },
  { id: 'twist', t0: 26.0, t1: 30.0, tr: 'cut' },
  { id: 'disguise', t0: 30.0, t1: 34.2, tr: 'wipeUp' },
  { id: 'end', t0: 34.2, t1: DUR, tr: 'cut' },
];
const SILENCE = [[25.85, 26.3]];
const sec = id => S.find(s => s.id === id);
export function section(t) { return S.find(s => t >= s.t0 && t < s.t1) || S[S.length - 1]; }
let SUBS = [], EVS = [], LINES = {}, IMG = {};
export function setup(durs, lines, imgs) {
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
// the store: warm dark wall, gold-lit shelves with boxes and bottles, a neon house outline, a glossy floor
function store(ctx, t, fy = 1300, x0 = 0) {
  ctx.fillStyle = '#56443B'; ctx.fillRect(-3000, -3000, 9000, 9000);
  ink(ctx, [[x0 + 330, 520], [x0 + 540, 330], [x0 + 750, 520], [x0 + 750, 900], [x0 + 330, 900], [x0 + 330, 520]], 10, { seed: 40, color: GOLD, taper: false });
  for (let side = 0; side < 2; side++) for (let r = 0; r < 4; r++) {
    const sx = x0 + (side ? 820 : -40), y = 420 + r * 220;
    ink(ctx, [[sx, y], [sx + 300, y]], 10, { seed: 42 + r, color: GOLD, taper: false });
    for (let k = 0; k < 4; k++) { const bx = sx + 20 + k * 70, c = [PAL.white, PAL.pink, PAL.blueL, PAL.tealL][(r + k + side) % 4];
      if ((r + k) % 3 === 0) { shape(ctx, rrect(bx, y - 110, 34, 104, 8), { fill: c, line: 3, seed: 50 + k, grain: 0.1 }); shape(ctx, rect(bx + 8, y - 128, 18, 20), { fill: PAL.blue, line: 2.5, seed: 51, grain: 0 }); }
      else shape(ctx, rrect(bx, y - 70, 60, 64, 8), { fill: c, line: 3, seed: 52 + k, grain: 0.1 }); }
  }
  plane(ctx, rect(-3000, fy, 9000, 2000), '#5C5352'); ink(ctx, [[-3000, fy], [9000, fy]], 5, { seed: 60, taper: false });
  for (let i = -6; i < 14; i++) ink(ctx, [[x0 + i * 180, fy], [x0 + i * 260 - 400, fy + 700]], 3, { seed: 61 + i, color: '#6E6463', taper: false });
}
function mopHead(ctx, x, y) {
  shape(ctx, ellipse(x, y, 150, 30, 30), { fill: PAL.white, line: 4, seed: 70, grain: 0.3 });
  for (let i = 0; i < 12; i++) ink(ctx, [[x - 140 + i * 25, y + 6], [x - 146 + i * 25, y + 34]], 9, { seed: 71 + i, color: PAL.white });
  shape(ctx, ellipse(x, y - 8, 110, 18, 30), { fill: PAL.mustard, line: 3.5, seed: 72, grain: 0 });
}
function spray(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shape(ctx, rrect(-34, -60, 68, 130, 16), { fill: PAL.blueL, line: 4, seed: 80, grain: 0.1 });
  shape(ctx, rrect(-34, 0, 68, 70, 14), { fill: PAL.blue, line: 0, seed: 81, grain: 0, off: [0, 0] });
  shape(ctx, [[-20, -60], [20, -60], [24, -96], [60, -96], [60, -80], [-20, -80]], { fill: PAL.white, line: 3.6, seed: 82, grain: 0 });
  ctx.restore();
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
function truffle(c) {
  shape(c, spline([[-90, 20], [-80, -50], [-20, -90], [50, -80], [95, -20], [80, 50], [10, 80], [-60, 70]], true, 6), { fill: '#5A4031', line: 4.4, seed: 110, grain: 0.6 });
  for (let i = 0; i < 9; i++) shape(c, ellipse(-50 + (i % 3) * 45, -40 + Math.floor(i / 3) * 40, 7, 6, 8), { fill: '#3D2A20', line: 0, grain: 0, off: [0, 0], seed: 111 + i });
}
function joystick(c, s = 1) {
  c.save(); c.scale(s, s);
  shape(c, rrect(-110, 20, 220, 90, 20), { fill: PAL.ink, line: 4, seed: 120, grain: 0.1 });
  ink(c, [[0, 30], [30, -80]], 18, { seed: 121, taper: false }); shape(c, ellipse(30, -90, 34, 34, 20), { fill: PAL.coral, line: 4, seed: 122, grain: 0.1 });
  shape(c, ellipse(70, 66, 16, 16, 14), { fill: PAL.mustard, line: 3, seed: 123, grain: 0 });
  c.restore();
}
function mud(c) {
  shape(c, ellipse(0, 60, 170, 60, 40), { fill: PAL.brown, line: 4, seed: 130, grain: 0.5 });
  for (let i = 0; i < 4; i++) ink(c, ellipse(-80 + i * 50, 50 + (i % 2) * 14, 12, 8, 12), 3, { closed: true, seed: 131 + i, color: PAL.brownL });
  shape(c, ellipse(70, -80, 46, 46, 24), { fill: PAL.mustard, line: 4, seed: 135, grain: 0.1 });
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ink(c, [[70 + Math.cos(a) * 60, -80 + Math.sin(a) * 60], [70 + Math.cos(a) * 82, -80 + Math.sin(a) * 82]], 5, { seed: 136 + i, color: PAL.mustardD }); }
}
function boxes(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  [[0, 0, 170, 110], [10, -110, 150, 100], [20, -205, 130, 95]].forEach(([bx, by, w, h], i) => { shape(ctx, rect(bx - w / 2, by - h, w, h), { fill: PAL.kraft, line: 3.6, seed: 140 + i, grain: 0.3 }); ink(ctx, [[bx - w / 2, by - h + 20], [bx + w / 2, by - h + 20]], 8, { seed: 143 + i, color: PAL.kraftL, taper: false }); });
  ctx.restore();
}

// ------------------------------------------------------------------ scenes
const P0 = { x: 540, y: 1430, s: 1.0 };
function boss(ctx, t, p) { drawBoss(ctx, { ...P0, talk: talk(t), t, ...p }); }
const sneak = { armR: ik('R', [120, -470], -1), armL: ik('L', [-120, -470], 1), handR: 'open', handL: 'open' };
const zwalk = { armR: ik('R', [260, -380], -1), armL: ik('L', [-260, -380], 1), handR: 'fist', handL: 'fist' };
function horde(ctx, t, n, x0, y, s, spd = 0.25, dir = 1, o = {}) {
  for (let i = 0; i < n; i++) zombie(ctx, x0 + i * 230 * dir + (t * 60 * spd * dir) % 230, y + (i % 2) * 20, s, { v: i, ph: twos(t) * 4 + i, dir, ...o });
}
function sceneHook(ctx, t) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 1.06, ss(seg(t, 0, 5.8))));
  city(ctx, 1430);
  horde(ctx, t, 5, -150, 1300, 0.45, 0.3, 1);
  const u = ss(seg(t, 0.2, 1.8)), walking = u > 0 && u < 1;
  boss(ctx, t, { x: lerp(-200, 540, u), walk: walking ? twos(t) * 10 : null, face: 'cool', bob: walking ? -Math.abs(Math.sin(twos(t) * 10)) * 10 : 0,
    armR: t > 2.0 ? { a1: -0.5, a2: -1.57 } : undefined, handR: t > 2.0 ? 'thumb' : 'fist' });
  ctx.restore();
  const k = pop(t, 0.4, 0.32);
  if (k > 0) {
    ctx.save(); ctx.translate(540, 260); ctx.scale(k, k); ctx.translate(-540, -260);
    shape(ctx, rrect(90, 150, 900, 250, 26), { fill: COL.paper, line: 5, seed: 10, grain: 0.15 });
    text(ctx, 'บอสหมู', 540, 260, { font: '90px Chonburi', fill: COL.ink, plate: PAL.mustard, off: [6, 5], align: 'center' });
    text(ctx, 'vs ซอมบี้', 540, 370, { font: '84px Chonburi', fill: COL.ink, plate: '#9DB58A', off: [6, 5], align: 'center' });
    ctx.restore();
    if (k > 0.9) note('title', 'บอสหมู vs ซอมบี้', 90, 150, 990, 400);
  }
  tag(ctx, t, 3.4, 'กฎเอาชีวิตรอด', 540, 440, { px: 50, align: 'center', star: PAL.coral });
}
function sceneQuiet(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  city(ctx, 1430);
  const alert = t > 8.6 && t < 10.4;
  zombie(ctx, 820, 1400, 0.85, { v: 1, ph: twos(t) * 2, dir: alert ? -1 : 1, alert, turn: alert ? 1 : 0 });
  const u = ss(seg(t, 6.0, 8.2));
  const chainOff = t > 9.8;
  const p = t < 9.1 ? { ...sneak, walk: u < 1 ? twos(t) * 5 : null, face: t > 8.4 ? 'worried' : 'cool' }
    : { armR: ik('R', t < 9.8 ? [40, -420] : [230, -260], -1), handR: 'grip', face: 'worried', noChain: chainOff };
  boss(ctx, t, { x: lerp(120, 380, u), s: 0.9, bob: u < 1 ? -Math.abs(Math.sin(twos(t) * 5)) * 18 : 0, ...p,
    front: chainOff ? c => { const ch = spline([[200, -250], [230, -210], [260, -250]], false, 6); ink(c, ch, 7, { seed: 200, color: GOLD, taper: false }); text(c, '$', 230, -150, { font: '60px Slab', fill: GOLD, plate: GOLDD, off: [2, 2], align: 'center' }); } : null });
  if (t > 8.3 && t < 9.1) { const k = pop(t, 8.3, 0.15); star(ctx, 380, 1060, 120 * k, { n: 12, inner: 0.6, fill: PAL.mustard, line: 4, seed: 201 }); text(ctx, 'กริ๊ง!', 380, 1080, { font: '56px Chonburi', fill: COL.ink, align: 'center', alpha: k }); }
  ctx.restore();
  tag(ctx, t, 6.6, 'ซอมบี้ตามเสียง', 60, 420, { px: 46, star: PAL.coral });
  tag(ctx, t, 9.0, 'ถอดสร้อยก่อน!', 60, 540, { px: 46, star: GOLD });
}
function sceneStock(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  store(ctx, t, 1430);
  const g = eo(seg(t, 13.9, 15.3));
  // the cart load grows into a tower of goods, taller than the frame
  const n = Math.floor(lerp(3, 16, g)), cx = 760;
  cart(ctx, cx, 1430, 0.9);
  for (let i = 0; i < n; i++) { const w = 220 - (i % 3) * 30, c = [PAL.blueL, PAL.pink, PAL.white, PAL.mustardL, PAL.tealL][i % 5]; shape(ctx, rrect(cx - w / 2 + 70 + (i % 2) * 14, 1430 - 330 - i * 70, w, 66, 10), { fill: c, line: 3.6, seed: 210 + i, grain: 0.1 }); }
  boss(ctx, t, { x: 330, face: t > 13.9 ? 'laugh' : 'cool', armR: ik('R', [300, -360], -1), armL: ik('L', [220, -330], -1), handR: 'grip', handL: 'grip', bob: Math.abs(Math.sin(twos(t) * 3)) * 6 });
  ctx.restore();
  tag(ctx, t, 12.3, 'ตุนให้พอ', 60, 420, { px: 46, star: PAL.teal });
  tag(ctx, t, 14.6, 'ตุนทั้งร้าน!', 60, 540, { px: 52, star: PAL.coral });
}
function sceneDoor(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  store(ctx, t, 1430);
  const op = t < 18.4 ? 0.45 + Math.sin(twos(t) * 10) * 0.08 : 0, shake = t > 19.6 && t < 20.6 ? Math.sin(t * 60) * 6 : 0;
  ctx.save(); ctx.translate(shake, 0);
  if (op > 0) { // zombie hands poking through the gap
    [[-20, 900], [10, 1040]].forEach(([dx, hy], i) => { ink(ctx, [[580 + dx, hy], [520 + dx + Math.sin(twos(t) * 8 + i) * 20, hy + 10]], 34, { seed: 220 + i, color: '#2A2A2A', taper: false }); shape(ctx, ellipse(510 + dx + Math.sin(twos(t) * 8 + i) * 20, hy + 10, 24, 20, 16), { fill: '#9DB58A', line: 3.6, seed: 222 + i, grain: 0.1 }); });
  }
  door(ctx, 540, 1430, op);
  ctx.restore();
  [[17.4, 400, 1430, 200, 140], [17.9, 700, 1430, 200, 140], [18.4, 550, 1290, 220, 130]].forEach(([tt, x, y, w, h], i) => { const k = eo(seg(t, tt, tt + 0.25)); if (k > 0) box(ctx, lerp(x - 300, x, k), y, w, h, i); });
  boss(ctx, t, { x: t < 18.6 ? 200 : 180, s: 0.85, face: t > 19.0 ? 'cool' : 'grumpy', armR: t < 18.6 ? ik('R', [260, -330], -1) : { a1: -0.5, a2: -1.57 }, handR: t < 18.6 ? 'open' : 'thumb', armL: t < 18.6 ? ik('L', [180, -280], -1) : undefined, handL: t < 18.6 ? 'open' : 'fist' });
  ctx.restore();
  mark(ctx, 860, 640, 100, true, pop(t, 19.0, 0.2), 6);
  tag(ctx, t, 17.2, 'ปิดให้แน่น', 60, 420, { px: 46, star: PAL.coral });
}
function sceneRun(ctx, t, s) {
  const u = seg(t, 21.3, 26.0), wx = lerp(-100, 2400, u);
  ctx.save(); cam(ctx, wx + 80, 960, 0.85);
  const tile = Math.floor((wx - 900) / 1080) * 1080; city(ctx, 1430, tile); city(ctx, 1430, tile + 1080); city(ctx, 1430, tile + 2160);
  const tw = twos(t);
  for (let i = 0; i < 6; i++) ink(ctx, [[wx - 300 - i * 40, 860 + i * 70], [wx - 560 - i * 60, 860 + i * 70]], 8, { seed: 230 + i, color: PAL.white, breaks: 0.2 });
  // the zombies fall further behind (slow)
  for (let i = 0; i < 3; i++) zombie(ctx, lerp(-300, 700, u) - i * 260, 1420, 0.8, { v: i, ph: tw * 4 + i, dir: 1 });
  cart(ctx, wx + 400, 1430, 1.0);
  boss(ctx, t, { x: wx, face: 'laugh', walk: tw * 18, run: true, bob: -Math.abs(Math.sin(tw * 18)) * 24, armR: ik('R', [235, -300], -1), armL: ik('L', [150, -320], -1), handR: 'grip', handL: 'grip', tilt: 0.06, noChain: true });
  ctx.restore();
  const k = pop(t, 22.6, 0.28);
  if (k > 0) { ctx.save(); ctx.translate(820, 520); ctx.scale(k, k); ctx.rotate(-0.06);
    star(ctx, 0, 0, 200, { n: 16, inner: 0.72, fill: PAL.mustard, line: 4.5, seed: 240 });
    text(ctx, '~17', 0, 18, { font: '110px Slab', fill: COL.ink, plate: PAL.white, off: [5, 4], align: 'center' });
    text(ctx, 'กม./ชม.', 0, 88, { font: '600 42px Prompt', fill: COL.ink, align: 'center' }); ctx.restore();
    if (k > 0.95) note('speed', '~17 กม./ชม.', 640, 350, 1000, 700); }
  tag(ctx, t, 23.2, 'ซอมบี้: ช้ามาก', 60, 440, { px: 44, star: '#9DB58A' });
}
function sceneTwist(ctx, t, s) {
  ctx.save(); cam(ctx, 540, lerp(1000, 900, ss(seg(t, 26.0, 30.0))), lerp(1.0, 1.12, ss(seg(t, 26.0, 30.0))));
  city(ctx, 1430);
  boss(ctx, t, { face: t > 27.6 ? 'worried' : 'cool', noChain: true, bob: Math.sin(twos(t) * 12) * 3 });
  // zombies close in from both sides, sniffing; bacon on their minds
  const c = ss(seg(t, 26.3, 28.4));
  zombie(ctx, lerp(-200, 140, c), 1450, 0.85, { v: 0, ph: twos(t) * 3, dir: 1, sniff: true });
  zombie(ctx, lerp(1280, 940, c), 1450, 0.85, { v: 2, ph: twos(t) * 3 + 1, dir: -1, sniff: true });
  if (t > 27.4) { const k = pop(t, 27.4, 0.3); ctx.save(); ctx.translate(160, 820); ctx.scale(k, k); baconCloud(ctx, 0, 0, 0.8); ctx.restore(); ctx.save(); ctx.translate(920, 800); ctx.scale(k, k); baconCloud(ctx, 0, 0, 0.8); ctx.restore(); }
  ctx.restore();
}
function sceneDisguise(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  city(ctx, 1430);
  const tw = twos(t), x = lerp(200, 700, seg(t, 30.0, 34.2));
  zombie(ctx, x - 420, 1420, 0.8, { v: 0, ph: tw * 4, dir: 1 });
  boss(ctx, t, { x, s: 0.85, ...zwalk, face: 'grumpy', headCol: '#9DB58A', snoutCol: '#8AA67A', noChain: true, walk: tw * 6, bob: Math.sin(tw * 6) * 6, tilt: Math.sin(tw * 3) * 0.06, talk: 0 });
  zombie(ctx, x + 380, 1420, 0.8, { v: 1, ph: tw * 4 + 2, dir: 1 });
  ctx.restore();
  tag(ctx, t, 31.0, 'กลมกลืน 100%', 540, 440, { px: 52, align: 'center', star: '#9DB58A' });
}
function sceneEnd(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 1.08, ss(seg(t, 34.2, 37.6))));
  city(ctx, 1430);
  horde(ctx, t, 5, -150, 1300, 0.45, 0.3, 1);
  boss(ctx, t, { face: 'cool', headCol: '#9DB58A', snoutCol: '#8AA67A', noChain: true, armR: { a1: -0.5, a2: -1.57 }, handR: 'thumb' });
  ctx.restore();
  const k = pop(t, 34.6, 0.32);
  if (k > 0) {
    ctx.save(); ctx.translate(540, 260); ctx.scale(k, k); ctx.translate(-540, -260);
    shape(ctx, rrect(90, 150, 900, 250, 26), { fill: COL.paper, line: 5, seed: 11, grain: 0.15 });
    text(ctx, 'บอสหมู', 540, 260, { font: '80px Chonburi', fill: COL.ink, align: 'center' });
    text(ctx, 'รอดเสมอ!', 540, 370, { font: '96px Chonburi', fill: COL.ink, plate: PAL.mustard, off: [6, 5], align: 'center' });
    ctx.restore();
    if (k > 0.95) note('end', 'บอสหมู รอดเสมอ!', 90, 150, 990, 400);
  }
}

const SCENE = { hook: sceneHook, quiet: sceneQuiet, stock: sceneStock, door: sceneDoor, run: sceneRun, twist: sceneTwist, disguise: sceneDisguise, end: sceneEnd };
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
      ctx.fillStyle = '#9DB58A';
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
    ctx.save(); ctx.fillStyle = COL.ink; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(540, 900, r, 0, TAU, true); ctx.fill(); ctx.restore();
  }
  if (Q.get('nosubs') !== '1') caption(ctx, t);
  paperFinish(ctx, W, H, 0.6);
}
export function texts(t) { return TXT; }

function buildEvents(durs) {
  DURS = durs;
  EVS = [];
  for (const [id, t] of Object.entries(VO_T)) ev(t, 'vo', { id, dur: durs[id] || 2 });
  ev(0.0, 'wind', { dur: 5.8 }); ev(0.4, 'pop'); for (let k = 0; k < 6; k++) ev(0.25 + k * 0.27, 'step'); ev(1.2, 'groan'); ev(3.4, 'pop');
  for (const s of S) {
    if (s.n && s.tr === 'iris') { ev(s.t0 - 0.36, 'stamp'); ev(s.t0, 'iris', { dur: 0.42 }); }
    if (s.tr === 'wipeUp') ev(s.t0, 'paper_swish', { gain: 1.2 });
    if (s.n) ev(s.t0 + 0.3, 'slide');
  }
  for (let k = 0; k < 8; k++) ev(6.0 + k * 0.27, 'tiptoe'); ev(6.6, 'pop'); ev(8.3, 'jingle'); ev(8.6, 'groan'); ev(8.65, 'whistle', { up: 1 }); ev(9.0, 'pop'); ev(9.8, 'jingle', { gain: 0.5 });
  ev(12.3, 'pop'); for (let k = 0; k < 13; k++) ev(13.9 + k * 0.11, 'box_thump', { pitch: k % 5, gain: 0.5 }); ev(14.6, 'pop');
  ev(16.9, 'groan'); ev(17.2, 'pop'); [17.4, 17.9, 18.4].forEach(t => ev(t + 0.25, 'box_thump', { pitch: -2 })); ev(18.45, 'slam'); ev(19.0, 'stamp_ok'); ev(19.6, 'knock'); ev(20.2, 'knock');
  ev(21.4, 'whoosh', { dur: 0.6 }); for (let k = 0; k < 16; k++) ev(21.4 + k * 0.28, 'wheel'); ev(22.6, 'pop'); ev(22.7, 'whistle', { up: 1 }); ev(23.2, 'pop'); ev(23.6, 'groan', { gain: 0.6 });
  ev(26.4, 'sniff'); ev(26.9, 'sniff'); ev(27.4, 'pop'); ev(27.5, 'groan'); ev(27.7, 'gulp');
  ev(30.5, 'groan', { gain: 0.6 }); for (let k = 0; k < 8; k++) ev(30.3 + k * 0.5, 'step', { gain: 0.6 }); ev(31.0, 'pop');
  ev(34.6, 'pop'); ev(34.7, 'sparkle'); ev(36.6, 'groan', { gain: 0.5 }); ev(37.8, 'iris', { dur: 0.7 });
  EVS.sort((a, b) => a.t - b.t);
}
