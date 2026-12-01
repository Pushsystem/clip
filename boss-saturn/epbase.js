// Shared episode machinery for the boss-pig series: timeline state, captions, step headers, tags, call-outs,
// medallion irises and colour-block wipes, the boss pig's talking jaw and two-bone IK. Each episode's film.js
// calls configure({...}) with its sections, voice timings, scenes and events, then exports the page contract.
import { PAL, setClock, shape, ink, plane, text, fit, measure, star, sparkle, rays, ellipse, rrect, rect, spline, xform,
  arrow, dashed, clamp, lerp, seg, ss, eo, eio, back, twos, TAU, paperFinish, kidney } from './engine/toon.js';
import { drawBoss, armJoints } from './bosspig.js';
import { helmet, tank } from './mcast.js';

export const W = 1080, H = 1920;
export const COL = { ink: PAL.ink, paper: '#FBF3E2', accent: PAL.coral };
let STEPC = [PAL.mustard, PAL.coral, PAL.blue];
let VO_T = {}, S = [], SCENE = {}, WIPE = PAL.teal, IRIS_OUT = null, DUR_ = 30, BUILD = () => {};
export let SUBS = [], EVS = [], LINES = {};
export const ev = (t, type, o = {}) => EVS.push({ t: +t.toFixed(4), type, ...o });
export function configure(c) { VO_T = c.VO_T; S = c.S; SCENE = c.SCENE; WIPE = c.wipe || PAL.teal; IRIS_OUT = c.irisOut; DUR_ = c.DUR; BUILD = c.events; if (c.stepc) STEPC = c.stepc; }
export const sec = id => S.find(s => s.id === id);
export function section(t) { return S.find(s => t >= s.t0 && t < s.t1) || S[S.length - 1]; }
export function setup(durs, lines) {
  for (const l of lines) LINES[l.id] = l.text;
  const ids = Object.keys(VO_T);
  SUBS = ids.map((id, i) => {
    const t0 = VO_T[id], d = durs[id] || 2.2, next = i + 1 < ids.length ? VO_T[ids[i + 1]] - 0.12 : DUR_ - 0.5;
    return { id, t0: t0 - 0.05, t1: Math.min(next, t0 + Math.max(1.85, d + 0.6)), text: LINES[id] || id };
  });
  DURS = durs; EVS = [];
  for (const [id, t] of Object.entries(VO_T)) ev(t, 'vo', { id, dur: durs[id] || 2 });
  for (const s of S) {
    if (s.n && s.tr === 'iris') { ev(s.t0 - 0.36, 'stamp'); ev(s.t0, 'iris', { dur: 0.42 }); }
    if (s.tr === 'wipeUp') ev(s.t0, 'paper_swish', { gain: 1.2 });
    if (s.n) ev(s.t0 + 0.3, 'slide');
  }
  if (IRIS_OUT) ev(IRIS_OUT.t, 'iris', { dur: 0.7 });
  BUILD(ev);
  EVS.sort((a, b) => a.t - b.t);
}
export const srtCues = () => SUBS.map(s => ({ t0: s.t0, t1: s.t1, text: s.text }));
export const events = () => EVS;
// ------------------------------------------------------------------ helpers
export const pop = (t, t0, d = 0.28) => back(seg(t, t0, t0 + d), 1.9);
export function cam(ctx, cx, cy, z = 1, r = 0) { ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.rotate(r); ctx.translate(-cx, -cy); }
export function ground(ctx, wall, floor, fy = 1250) {
  ctx.fillStyle = wall; ctx.fillRect(-3000, -3000, 9000, 9000);
  plane(ctx, rect(-3000, fy, 9000, 4000), floor);
  ink(ctx, [[-3000, fy], [9000, fy]], 4, { seed: 50, breaks: 0.3, taper: false });
}
// arms keyframes, sampled on twos with an ease (one in-between feel)
export function keys(t, K) {
  t = twos(t);
  if (t <= K[0].t) return K[0].v;
  for (let i = 1; i < K.length; i++) if (t <= K[i].t) {
    const u = eio(seg(t, K[i - 1].t, K[i].t)), a = K[i - 1].v, b = K[i].v, o = {};
    for (const k in b) o[k] = typeof b[k] === 'number' ? lerp(a[k], b[k], u) : (u < 0.5 ? a[k] : b[k]);
    return o;
  }
  return K[K.length - 1].v;
}
export const blinkAt = (t, ts) => ts.some(b => t > b && t < b + 0.13) ? 1 : 0;

export let TXT = [];
export function resetTXT() { TXT = []; }   // texts drawn this frame (for window.TEXTS)
export function note(id, str, x0, y0, x1, y1, pass) { TXT.push({ id, text: str, x0: Math.round(x0), y0: Math.round(y0), x1: Math.round(x1), y1: Math.round(y1), ...(pass ? { pass: true } : {}) }); }

// caption card (bottom, above the phone UI band)
export function caption(ctx, t) {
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
export function stepHeader(ctx, t, s) {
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
export function tag(ctx, t, t0, str, x, y, o = {}) {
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
export function callout(ctx, t, t0, cx, cy, r, inner, bgc, leader) {
  const k = back(seg(t, t0, t0 + 0.32), 1.5); if (k <= 0) return;
  const R = r * k;
  if (leader) { const a = Math.atan2(leader[1] - cy, leader[0] - cx); dashed(ctx, [[cx + Math.cos(a) * (R + 16), cy + Math.sin(a) * (R + 16)], leader], 4.5, 16, 11, -t * 40, COL.ink, clamp(k)); shape(ctx, ellipse(leader[0], leader[1], 10, 10, 12), { fill: COL.ink, line: 0, off: [0, 0], grain: 0 }); }
  shape(ctx, ellipse(cx, cy, R + 18, R + 18, 72), { fill: COL.paper, line: 4.8, seed: 720, grain: 0.15, breaks: 0.05 });
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
  ctx.fillStyle = bgc; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  ctx.translate(cx, cy); ctx.scale(k, k); inner(ctx); ctx.restore();
  ink(ctx, ellipse(cx, cy, R, R, 72), 4.5, { closed: true, seed: 721, breaks: 0.1 });
}
export function medallion(ctx, t, tStamp, x, y, n, r = 120) {
  const k = pop(t, tStamp, 0.24); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((1 - k) * 0.4);
  star(ctx, 0, 0, r * 1.22, { n: 16, inner: 0.84, fill: PAL.white, off: [0, 0], rot: n * 0.2 });
  shape(ctx, ellipse(0, 0, r, r, 64), { fill: STEPC[(n - 1) % STEPC.length], line: 5, seed: 730 + n, grain: 0.3 });
  text(ctx, String(n), 0, r * 0.38, { font: `${Math.round(r * 1.1)}px Slab`, fill: COL.ink, plate: PAL.white, off: [5, 5], align: 'center' });
  ctx.restore();
}
// ------------------------------------------------------------------ the boss pig in action
export let DURS = {};
export function talk(t) { for (const [id, t0] of Object.entries(VO_T)) { const d = DURS[id] || 2; if (t >= t0 && t < t0 + d) return Math.floor(twos(t) * 7) % 2 ? 0.9 : 0.15; } return 0; }
// two-bone IK in the pig's local space: shoulder → target, bend ±1
export function ik(side, tgt, bend = 1) {
  const sh = side === 'R' ? [190, -400] : [-190, -400], L1 = 105, L2 = 95;
  const dx = tgt[0] - sh[0], dy = tgt[1] - sh[1], d = clamp(Math.hypot(dx, dy), 20, L1 + L2 - 1);
  const a = Math.atan2(dy, dx), al = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const a1 = a + bend * al, el = [sh[0] + Math.cos(a1) * L1, sh[1] + Math.sin(a1) * L1];
  return { a1, a2: Math.atan2(tgt[1] - el[1], tgt[0] - el[0]) };
}

export function cart(ctx, x, y, s = 1) {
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

export const P0 = { x: 540, y: 1430, s: 1.0 };
export function boss(ctx, t, p) { const f = p.front, space = p.space !== false; drawBoss(ctx, { ...P0, talk: talk(t), t, ...(space ? { behind: tank } : {}), ...p, front: c => { if (f) f(c); if (space) helmet(c); } }); }
export function titleCard(ctx, t, t0, small, big, plate = PAL.mustard) {
  const k = pop(t, t0, 0.32); if (k <= 0) return;
  ctx.save(); ctx.translate(540, 260); ctx.scale(k, k); ctx.translate(-540, -260);
  shape(ctx, rrect(90, 150, 900, 250, 26), { fill: COL.paper, line: 5, seed: 10, grain: 0.15 });
  text(ctx, small, 540, 240, { font: small.length > 14 ? '600 46px Prompt' : '70px Chonburi', fill: small.length > 14 ? PAL.coralD : COL.ink, align: 'center' });
  text(ctx, big, 540, 362, { font: '92px Chonburi', fill: COL.ink, plate, off: [6, 5], align: 'center' });
  ctx.restore();
  if (k > 0.9) note('title_' + big, small + ' ' + big, 90, 150, 990, 400);
}
export function burst(ctx, t, t0, x, y, r, fill, str, px = 90, id) {
  const k = pop(t, t0, 0.25); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-0.05);
  star(ctx, 0, 0, r, { n: 16, inner: 0.76, fill, line: 4.5, seed: 70 });
  text(ctx, str, 0, px * 0.32, { font: `${px}px Chonburi`, fill: COL.ink, plate: PAL.white, off: [5, 4], align: 'center' });
  ctx.restore(); if (k > 0.9) note(id || 'burst_' + str, str, x - r * 0.8, y - r * 0.5, x + r * 0.8, y + r * 0.5);
}
function drawSection(ctx, t, s) {
  ctx.save(); SCENE[s.id](ctx, t, s); ctx.restore();
  if (s.n) { ctx.save(); stepHeader(ctx, t, s); ctx.restore(); }
}
const MED = [540, 860];
export function renderFilm(ctx, t, Q) {
  setClock(t); resetTXT();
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
      ctx.fillStyle = WIPE;
      const top = p < 1 ? H * (1 - p) : 0, bot = p < 1 ? H : H * (2 - p); ctx.fillRect(0, top, W, bot - top); ink(ctx, [[0, top], [W, top]], 6, { seed: 981, taper: false });
    }
  } else {
    drawSection(ctx, t, s);
    const nx = S[i + 1];
    if (nx && nx.n && nx.tr === 'iris' && t >= nx.t0 - 0.36) medallion(ctx, t, nx.t0 - 0.36, MED[0], MED[1], nx.n);
  }
  ctx.restore();
  if (IRIS_OUT && t > IRIS_OUT.t) {
    const u = eo(seg(t, IRIS_OUT.t, IRIS_OUT.t + 0.7)), r = lerp(1500, 380, u);
    ctx.save(); ctx.fillStyle = COL.ink; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(IRIS_OUT.x, IRIS_OUT.y, r, 0, TAU, true); ctx.fill(); ctx.restore();
  }
  if (Q.get('nosubs') !== '1') caption(ctx, t);
  paperFinish(ctx, W, H, 0.6);
}
export function texts(t) { return TXT; }
