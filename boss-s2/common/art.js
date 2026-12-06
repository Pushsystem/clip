// Season 2 cut-paper art: the boss pig (full body, poses × moods), shared props, page helpers, the season cover.
// Every item = {c: canvas (white border + card edge + grain), w, h (metres), ax, ay (anchor 0..1)}
import { mulberry, TAU, clamp, lerp } from './engine/lib.js';
import { cv, finishCut, sh, blob, crescent, INK, GRAIN, rr, smoothOpen, smoothClosed } from './engine/paper.js';
export { INK };
export const LW = 9, LW2 = 5, FONT = 'Mitr';
export function cut(wm, hm, draw, o = {}) {
  const ppm = o.ppm ?? 6000, pad = o.pad ?? 34, w = Math.ceil(wm * ppm) + pad * 2, h = Math.ceil(hm * ppm) + pad * 2;
  const c = cv(w, h), x = c.getContext('2d'); x.save(); x.translate(pad, pad); draw(x, w - pad * 2, h - pad * 2); x.restore();
  const out = o.raw ? c : finishCut(c, o.border ?? 14, o);
  return { c: out, w: w / ppm, h: h / ppm, ax: o.ax ?? .5, ay: o.ay ?? 1 - pad / h, pad, ppm };
}
export const shade = (hex, f = .78) => { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; return `rgb(${r * f | 0},${g * f | 0},${b * f | 0})`; };
const txt = (x, s, X, Y, size, col = INK, w = 700, al = 'center') => { x.font = `${w} ${size}px ${FONT}`; x.textAlign = al; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(s, X, Y); };

// ================================================================ the boss pig (after the user's mascot)
export const PINK = '#f6a9b8', PINK_S = '#e68398', PINK_D = '#d86b84', SUIT = '#2f3550', SUIT_S = '#1f2438', GOLD = '#f2c23a', GOLD_S = '#c9952a';
export function drawHead(x, cx, hy, hr, mood = 'cool') {
  for (const s of [-1, 1]) {
    const ear = () => { x.beginPath(); x.moveTo(cx + s * hr * .35, hy - hr * .78); x.quadraticCurveTo(cx + s * hr * 1.05, hy - hr * 1.25, cx + s * hr * 1.12, hy - hr * .55); x.quadraticCurveTo(cx + s * hr * .85, hy - hr * .45, cx + s * hr * .75, hy - hr * .55); x.closePath(); };
    crescent(x, ear, PINK_D, s * -14, 10, PINK_S); ear(); sh(x, null, LW);
  }
  const head = () => blob(x, cx, hy, hr, hr * .9, .03, 5);
  crescent(x, head, PINK_S, -26, -16, PINK); head(); sh(x, null, LW + 1);
  const puff = mood === 'blow';
  x.beginPath(); for (const s of [-1, 1]) x.ellipse(cx + s * hr * .55, hy + hr * .25, hr * (puff ? .26 : .16), hr * (puff ? .2 : .09), 0, 0, TAU); x.fillStyle = puff ? 'rgba(230,80,110,.55)' : 'rgba(230,80,110,.35)'; x.fill();
  const sn = () => blob(x, cx, hy + hr * .3, hr * .36, hr * .25, .03, 9);
  crescent(x, sn, PINK_D, -10, -8, PINK_S); sn(); sh(x, null, LW);
  for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * hr * .13, hy + hr * .3, hr * .06, hr * .1, 0, 0, TAU); x.fillStyle = INK; x.fill(); }
  const up = mood === 'shock' || mood === 'scared';
  if (up) for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * hr * .4, hy - hr * .2, hr * .2, hr * .25, 0, 0, TAU); sh(x, '#fff', LW2 + 1); x.beginPath(); x.arc(cx + s * hr * .36, hy - hr * .16, hr * .07, 0, TAU); x.fillStyle = INK; x.fill(); }
  const gy = up ? hy - hr * .78 : hy - hr * .18, gs = up ? .8 : 1, tilt = mood === 'scared' ? .12 : 0;
  x.save(); x.translate(cx, gy); x.rotate(tilt); x.translate(-cx, -gy);
  for (const s of [-1, 1]) {
    const lens = () => { x.beginPath(); x.roundRect(cx + s * hr * .44 * gs - hr * .36 * gs, gy - hr * .2 * gs, hr * .72 * gs, hr * .4 * gs, hr * .1); };
    lens(); sh(x, '#1b1716', LW2 + 3, GOLD_S); lens(); x.lineWidth = 4; x.strokeStyle = GOLD; x.stroke();
    x.beginPath(); x.moveTo(cx + s * hr * .44 * gs - hr * .2 * gs, gy - hr * .1 * gs); x.lineTo(cx + s * hr * .44 * gs - hr * .05 * gs, gy - hr * .1 * gs); x.lineWidth = 6; x.strokeStyle = 'rgba(255,255,255,.7)'; x.stroke();
  }
  x.beginPath(); x.moveTo(cx - hr * .08 * gs, gy - hr * .06); x.lineTo(cx + hr * .08 * gs, gy - hr * .06); x.lineWidth = 8; x.strokeStyle = GOLD_S; x.stroke();
  x.restore();
  x.lineCap = 'round'; x.strokeStyle = INK; x.lineWidth = 9;
  const my = hy + hr * .64;
  if (mood === 'shock') { x.beginPath(); x.ellipse(cx, my + hr * .05, hr * .16, hr * .14, 0, 0, TAU); sh(x, '#7a2430', LW2 + 1); x.beginPath(); x.ellipse(cx, my + hr * .12, hr * .09, hr * .05, 0, 0, TAU); x.fillStyle = '#ff8a8a'; x.fill(); }
  else if (mood === 'scared') { x.beginPath(); for (let i = 0; i <= 6; i++) x.lineTo(cx - hr * .25 + i * hr * .5 / 6, my + (i % 2 ? -1 : 1) * hr * .05); x.stroke(); }
  else if (mood === 'happy' || mood === 'tired') { x.beginPath(); x.moveTo(cx - hr * .24, my - hr * .04); x.quadraticCurveTo(cx, my + hr * .32, cx + hr * .24, my - hr * .04); x.closePath(); sh(x, '#7a2430', LW2 + 1); x.beginPath(); x.ellipse(cx, my + hr * .12, hr * .1, hr * .05, 0, 0, TAU); x.fillStyle = '#ff8a8a'; x.fill(); }
  else if (mood === 'blow') { x.beginPath(); x.ellipse(cx, my + hr * .02, hr * .07, hr * .07, 0, 0, TAU); sh(x, '#7a2430', LW2); }
  else if (mood === 'chew') { x.beginPath(); x.moveTo(cx - hr * .22, my); x.quadraticCurveTo(cx - hr * .1, my + hr * .1, cx, my); x.quadraticCurveTo(cx + hr * .1, my + hr * .1, cx + hr * .22, my); x.stroke(); }
  else if (mood === 'sleep') { x.beginPath(); x.moveTo(cx - hr * .16, my); x.quadraticCurveTo(cx, my + hr * .06, cx + hr * .16, my); x.stroke(); }
  else { x.beginPath(); x.moveTo(cx - hr * .28, my - hr * .02); x.quadraticCurveTo(cx, my + hr * .16, cx + hr * .3, my - hr * .08); x.stroke(); }   // cool / smug
  if (mood === 'tired' || mood === 'scared') for (const [dx, dy, r] of [[1.05, -.3, .1], [-1.0, -.1, .08]]) { x.beginPath(); x.moveTo(cx + hr * dx, hy + hr * dy - r * hr * 1.6); x.quadraticCurveTo(cx + hr * dx + r * hr, hy + hr * dy, cx + hr * dx, hy + hr * dy + r * hr * .6); x.quadraticCurveTo(cx + hr * dx - r * hr, hy + hr * dy, cx + hr * dx, hy + hr * dy - r * hr * 1.6); sh(x, '#bfe6ff', 4, '#4a90c0'); }
}
// full body, front view. pose: stand | walk | run | hold | cheer | point | eat | cling | blow ; ph = walk/run phase (radians)
export const BOSS = { wm: .062, hm: .1, ppm: 8800 };
export function drawBoss(x, W, H, o = {}) {
  const { pose = 'stand', mood = 'cool', ph = 0, outfit = '' } = o;
  const pj = outfit === 'pj', SU = outfit === 'pink' ? '#f08cb0' : SUIT, SUS = outfit === 'pink' ? '#d86b94' : SUIT_S;
  const cx = W / 2, hr = W * .31, hy = H * .27;
  const sy = H * .5, hipY = H * .8, footY = H * .985;
  // legs
  const legSw = pose === 'run' ? .55 : pose === 'walk' ? .3 : pose === 'cling' ? .25 : 0, lift = pose === 'run' ? 1 : .5;
  for (const s of [-1, 1]) {
    const a = Math.sin(ph + (s > 0 ? Math.PI : 0)) * legSw, up = Math.max(0, Math.sin(ph + (s > 0 ? Math.PI : 0))) * H * .05 * lift * (legSw ? 1 : 0);
    x.save(); x.translate(cx + s * W * .12, hipY - H * .02); x.rotate(a * .6 * (pose === 'cling' ? s : 1));
    const L = footY - hipY - up;
    rr(x, -W * .085, 0, W * .17, L, 18); sh(x, pj ? '#9fd0f0' : SUS, LW);
    if (pj) { x.fillStyle = '#fffaf0'; for (let k = 0; k < 4; k++) { x.beginPath(); x.arc((k % 2 ? 1 : -1) * W * .035, L * (.18 + k * .2), W * .022, 0, TAU); x.fill(); } }
    x.beginPath(); x.ellipse(s * W * .03, L, W * .12, H * .03, 0, 0, TAU); sh(x, pj ? '#ff9ab8' : '#1b1716', LW2);
    x.restore();
  }
  // arms (behind/in front of torso by pose)
  const arm = (s, ang, len = H * .26, front = true, hand = true) => {
    x.save(); x.translate(cx + s * W * .29, sy + H * .03); x.rotate(ang);
    rr(x, -W * .07, -W * .05, W * .14, len, 22); sh(x, SU, LW);
    rr(x, -W * .075, len - W * .09, W * .15, W * .06, 8); sh(x, '#fffaf0', LW2);
    if (hand) { const tr = () => blob(x, 0, len + W * .02, W * .085, W * .085, .03, 4 + s); crescent(x, tr, PINK_S, -5, -6, PINK); tr(); sh(x, null, LW2 + 2); }
    x.restore();
  };
  const swing = pose === 'run' ? .9 : pose === 'walk' ? .45 : 0;
  const A = { stand: [.18, -.18], walk: [.18 + Math.sin(ph) * swing, -.18 + Math.sin(ph) * swing], run: [.4 + Math.sin(ph) * swing, -.4 + Math.sin(ph) * swing],
    hold: [-.95, .95], cheer: [2.7, -2.7], point: [.18, -1.55], eat: [.18, 2.6], cling: [2.95, -2.95], blow: [.9, -.9] }[pose] || [.18, -.18];
  // torso: suit jacket, shirt, tie, gold chain
  const torso = () => { x.beginPath(); x.moveTo(cx - W * .3, sy); x.quadraticCurveTo(cx - W * .4, hipY * .9, cx - W * .3, hipY + H * .01); x.lineTo(cx + W * .3, hipY + H * .01); x.quadraticCurveTo(cx + W * .4, hipY * .9, cx + W * .3, sy); x.quadraticCurveTo(cx, sy - H * .04, cx - W * .3, sy); x.closePath(); };
  if (pose === 'cheer' || pose === 'cling') { arm(-1, A[0]); arm(1, A[1]); }
  crescent(x, torso, SUS, -22, 0, SU); torso(); sh(x, null, LW + 1);
  x.beginPath(); x.moveTo(cx - W * .13, sy - H * .01); x.lineTo(cx, sy + H * .16); x.lineTo(cx + W * .13, sy - H * .01); x.closePath(); sh(x, '#fffaf0', LW2);
  x.beginPath(); x.moveTo(cx - W * .025, sy + H * .03); x.lineTo(cx + W * .025, sy + H * .03); x.lineTo(cx + W * .04, sy + H * .15); x.lineTo(cx, sy + H * .18); x.lineTo(cx - W * .04, sy + H * .15); x.closePath(); sh(x, '#d8423a', LW2);
  x.beginPath(); x.moveTo(cx - W * .2, sy); x.quadraticCurveTo(cx, sy + H * .14, cx + W * .2, sy); x.lineWidth = 16; x.strokeStyle = GOLD_S; x.stroke(); x.lineWidth = 9; x.strokeStyle = GOLD; x.stroke();
  x.beginPath(); x.arc(cx, sy + H * .11, W * .055, 0, TAU); sh(x, GOLD, LW2); txt(x, 'B', cx, sy + H * .112, W * .065, GOLD_S);
  for (const b of [.62, .7]) { x.beginPath(); x.arc(cx + W * .17, H * b, W * .02, 0, TAU); x.fillStyle = GOLD; x.fill(); }
  if (!(pose === 'cheer' || pose === 'cling')) { arm(-1, A[0]); arm(1, A[1]); }
  drawHead(x, cx, hy, hr, mood);
}
export function bossItem(o) { return cut(BOSS.wm * 1.5, BOSS.hm * 1.12, (x, W, H) => { x.translate(W * (1 - 1 / 1.5) / 2, H * (1 - 1 / 1.12)); drawBoss(x, W / 1.5, H / 1.12, o); }, { ppm: BOSS.ppm, border: 16, ay: 1 - 34 / (BOSS.hm * 1.12 * BOSS.ppm + 68) }); }

// ================================================================ generic paper props
export function box(wm, hm, col, o = {}) {   // a rounded paper slab with optional drawing on top
  return cut(wm, hm, (x, W, H) => { const p = () => rr(x, 0, 0, W, H, o.r ?? 14); crescent(x, p, o.shade || shade(col), o.dx ?? 24, o.dy ?? 0, col); p(); sh(x, null, LW); if (o.draw) o.draw(x, W, H); }, { ppm: o.ppm ?? 6000, ...o.cut });
}
export function sign(wm, hm, text, o = {}) {
  return cut(wm, hm, (x, W, H) => {
    const p = () => { x.beginPath(); x.moveTo(W * .03, H * .06); x.lineTo(W * .97, H * .02); x.lineTo(W * .98, H * .96); x.lineTo(W * .02, H * .98); x.closePath(); };
    crescent(x, p, o.shade || '#e0a92a', 0, 16, o.col || '#ffcf3f'); p(); sh(x, null, LW);
    let fs = H * (o.k || .52); x.font = `700 ${fs}px ${FONT}`; while (x.measureText(text).width > W * .86 && fs > 10) { fs -= 2; x.font = `700 ${fs}px ${FONT}`; }
    txt(x, text, W / 2, H * .54, fs, o.ink || '#5a3417');
  }, { ppm: o.ppm ?? 7000, border: 12, ay: o.ay ?? 0, ...o });
}
export function cloud(wm, col = '#ffffff', o = {}) {
  return cut(wm, wm * .55, (x, W, H) => {
    const p = () => { x.beginPath(); x.moveTo(W * .1, H * .9); x.arc(W * .22, H * .66, H * .28, Math.PI * .6, Math.PI * 1.55); x.arc(W * .45, H * .42, H * .38, Math.PI * 1.1, Math.PI * 1.85); x.arc(W * .72, H * .5, H * .32, Math.PI * 1.25, Math.PI * .1); x.arc(W * .82, H * .72, H * .2, Math.PI * 1.6, Math.PI * .5); x.closePath(); };
    crescent(x, p, o.shade || '#d7e6f2', 0, -22, col); p(); sh(x, null, LW);
  }, { ay: .5, ...o });
}
export function bangCard(ch = '!', col = '#ff4b3a') {
  return cut(.014, .02, (x, W, H) => { x.font = `700 ${H * 1.1}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 16; x.strokeStyle = INK; x.strokeText(ch, W / 2, H * .55); x.fillStyle = col; x.fillText(ch, W / 2, H * .55); }, { ppm: 7000, border: 12 });
}
export function drop(col = '#bfe6ff') { return cut(.006, .009, (x, W, H) => { x.beginPath(); x.moveTo(W / 2, 0); x.quadraticCurveTo(W, H * .7, W / 2, H); x.quadraticCurveTo(0, H * .7, W / 2, 0); sh(x, col, 5, '#4a90c0'); }, { ppm: 8000, border: 8, ay: .5 }); }
export function star(rm, col = '#ffd21f') { return cut(rm * 2, rm * 2, (x, W, H) => { x.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU - Math.PI / 2, r = k % 2 ? W * .22 : W * .5; x.lineTo(W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r); } x.closePath(); crescent(x, () => { x.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU - Math.PI / 2, r = k % 2 ? W * .22 : W * .5; x.lineTo(W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r); } x.closePath(); }, '#e0a92a', 8, 10, col); sh(x, null, LW); }, { ppm: 7000, ay: .5 }); }

// ================================================================ pages (2048 × 1396)
export const PW = 2048, BWm = .44, BDm = .30, PH = Math.round(2048 * BDm / BWm);
export const gx = xm => (xm / BWm + .5) * PW, gz = zm => zm / BDm * PH;
export function page(fn) { const c = cv(PW, PH), x = c.getContext('2d'); fn(x); x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore(); return c; }
export function wood(x, col, line = 'rgba(120,70,30,.25)') { x.fillStyle = col; x.fillRect(0, 0, PW, PH); for (let i = 0; i < 14; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.04)'; x.fillRect(0, i * PH / 14, PW, PH / 14); x.fillStyle = line; x.fillRect(0, i * PH / 14, PW, 3); } }
export function tiles(x, a, b, n = 12) { const s = PW / n; for (let i = 0; i < n; i++) for (let j = 0; j < Math.ceil(PH / s); j++) { x.fillStyle = (i + j) % 2 ? a : b; x.fillRect(i * s, j * s, s, s); } }
export function rug(x, cx, cz, rx, rz, col, edge) { x.beginPath(); x.ellipse(gx(cx), gz(cz), rx + 40, rz + 30, 0, 0, TAU); x.fillStyle = edge; x.fill(); x.beginPath(); x.ellipse(gx(cx), gz(cz), rx, rz, 0, 0, TAU); x.fillStyle = col; x.fill(); x.setLineDash([18, 14]); x.lineWidth = 6; x.strokeStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.ellipse(gx(cx), gz(cz), rx - 50, rz - 35, 0, 0, TAU); x.stroke(); x.setLineDash([]); }
export function wallpaper(x, col, stripe = 'rgba(255,255,255,.2)', n = 22, motif) {
  x.fillStyle = col; x.fillRect(0, 0, PW, PH); for (let i = 0; i < n; i++) if (i % 2) { x.fillStyle = stripe; x.fillRect(i * PW / n, 0, PW / n, PH); }
  if (motif) { const R = mulberry(4); for (let i = 0; i < 70; i++) motif(x, R() * PW, R() * PH * .8, R); }
  x.fillStyle = '#efe2c8'; x.fillRect(0, PH - 90, PW, 90); x.fillStyle = 'rgba(0,0,0,.15)'; x.fillRect(0, PH - 90, PW, 6);
}
export function sky(x, top, bottom, clouds = true) { const g = x.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, top); g.addColorStop(1, bottom); x.fillStyle = g; x.fillRect(0, 0, PW, PH); if (clouds) { x.fillStyle = 'rgba(255,255,255,.6)'; const R = mulberry(9); for (let c = 0; c < 6; c++) { const a = R(), b = .1 + R() * .4, w = 90 + R() * 80; for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(PW * a + (k - 1.5) * w * .4, PH * b - Math.sin(k / 3 * Math.PI) * w * .2, w * .3, w * .2, 0, 0, TAU); x.fill(); } } } }

// ================================================================ the cover (cloth + gold foil; m = roughness(g)/metalness(b))
export function coverCanvases(ep, title, cloth = '#8c2a32', pose = { pose: 'cheer', mood: 'happy' }) {
  const w = 2048, h = Math.round(2048 * BDm / BWm), c = cv(w, h), x = c.getContext('2d'), m = cv(w, h), y = m.getContext('2d');
  x.fillStyle = cloth; x.fillRect(0, 0, w, h);
  const R = mulberry(3);
  for (let i = 0; i < h; i += 3) { x.fillStyle = `rgba(0,0,0,${.05 + R() * .07})`; x.fillRect(0, i, w, 1.2); }
  for (let i = 0; i < w; i += 3) { x.fillStyle = `rgba(255,255,255,${.02 + R() * .04})`; x.fillRect(i, 0, 1.2, h); }
  y.fillStyle = 'rgb(0,235,0)'; y.fillRect(0, 0, w, h);
  const both = fn => { x.save(); fn(x, '#e0b456'); x.restore(); y.save(); fn(y, 'rgb(0,90,255)'); y.restore(); };
  both((k, col) => { k.strokeStyle = col; k.lineWidth = 10; k.strokeRect(90, 90, w - 180, h - 180); k.lineWidth = 4; k.strokeRect(120, 120, w - 240, h - 240); });
  both((k, col) => { k.fillStyle = col; k.textAlign = 'center'; k.textBaseline = 'alphabetic'; k.font = `700 96px ${FONT}`; k.fillText(`บอสหมู ซีซั่น 2 · ตอนที่ ${ep}`, w * .66, h * .33); let fs = 200; k.font = `700 ${fs}px ${FONT}`; while (k.measureText(title).width > w * .5 && fs > 80) { fs -= 8; k.font = `700 ${fs}px ${FONT}`; } k.fillText(title, w * .66, h * .62); });
  const cx = w * .22, cy = h * .53, r = 320;
  both((k, col) => { k.beginPath(); k.arc(cx, cy, r + 26, 0, TAU); k.lineWidth = 14; k.strokeStyle = col; k.stroke(); });
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.clip(); x.fillStyle = '#f4e9cf'; x.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  const b = cv(546, 880); drawBoss(b.getContext('2d'), 546, 880, pose); x.drawImage(b, cx - r * .62, cy - r * .9, r * 1.24, r * 2.0); x.restore();
  y.save(); y.beginPath(); y.arc(cx, cy, r, 0, TAU); y.fillStyle = 'rgb(0,200,0)'; y.fill(); y.restore();
  return { c, m };
}
export { txt, rr, sh, blob, crescent, smoothOpen, smoothClosed, mulberry, TAU, cv };

// ================================================================ the supporting cast: paper animals (cat, dog, bear, rabbit) in work clothes
const KIND = { cat: '#f2b36a', dog: '#d9b48f', bear: '#a9784f', rabbit: '#f4f0ea', duck: '#ffd94a' };
export function drawCritter(x, W, H, o = {}) {
  const kind = o.kind || 'cat', fur = o.fur || KIND[kind], body = o.body || '#5f8fd0', mood = o.mood || 'ok', pose = o.pose || 'stand', ph = o.ph ?? 0;
  const cx = W / 2, hr = W * .27, hy = H * .27, by0 = H * .45, by1 = H * .82;
  // legs
  for (const s of [-1, 1]) { const sw = pose === 'walk' ? Math.sin(ph + (s > 0 ? Math.PI : 0)) * .35 : 0; x.save(); x.translate(cx + s * W * .1, by1 - H * .04); x.rotate(sw); rr(x, -W * .055, 0, W * .11, H * .17, 8); sh(x, o.pants || '#3a3f4a', LW2); rr(x, -W * .07, H * .14, W * .15, H * .05, 8); sh(x, INK, 3); x.restore(); }
  // body
  const bp = () => rr(x, cx - W * .22, by0, W * .44, by1 - by0, 26);
  crescent(x, bp, shade(body), 14, 0, body); bp(); sh(x, null, LW);
  if (o.apron) { rr(x, cx - W * .15, by0 + H * .06, W * .3, (by1 - by0) * .8, 10); sh(x, o.apron, LW2); }
  if (o.tie) { x.beginPath(); x.moveTo(cx - 10, by0 + 4); x.lineTo(cx + 10, by0 + 4); x.lineTo(cx + 6, by0 + H * .14); x.lineTo(cx, by0 + H * .17); x.lineTo(cx - 6, by0 + H * .14); x.closePath(); sh(x, o.tie, 4); }
  // arms
  for (const s of [-1, 1]) {
    let a = s * .18; if (pose === 'walk') a = Math.sin(ph + (s > 0 ? 0 : Math.PI)) * .4; if (pose === 'point' && s > 0) a = -1.45; if (pose === 'hold') a = -s * .9; if (pose === 'cheer') a = s * 2.6;
    x.save(); x.translate(cx + s * W * .2, by0 + H * .05); x.rotate(a); rr(x, -W * .05, 0, W * .1, H * .22, 14); sh(x, body, LW2); x.beginPath(); x.arc(0, H * .23, W * .06, 0, TAU); sh(x, fur, 4); x.restore();
  }
  // ears
  for (const s of [-1, 1]) {
    x.beginPath();
    if (kind === 'cat') { x.moveTo(cx + s * hr * .25, hy - hr * .8); x.lineTo(cx + s * hr * .85, hy - hr * 1.3); x.lineTo(cx + s * hr * .9, hy - hr * .45); }
    else if (kind === 'rabbit') { x.ellipse(cx + s * hr * .38, hy - hr * 1.25, hr * .2, hr * .62, s * .15, 0, TAU); }
    else if (kind === 'dog') { x.ellipse(cx + s * hr * .95, hy - hr * .1, hr * .25, hr * .5, s * -.4, 0, TAU); }
    else if (kind === 'bear') { x.arc(cx + s * hr * .7, hy - hr * .75, hr * .3, 0, TAU); }
    else { x.ellipse(cx, hy - hr, hr * .1, hr * .18, s * .5, 0, TAU); }
    x.closePath(); sh(x, kind === 'dog' ? shade(fur, .7) : fur, LW2);
  }
  const hp = () => blob(x, cx, hy, hr, hr * .92, .03, 3);
  crescent(x, hp, shade(fur, .85), -20, -14, fur); hp(); sh(x, null, LW);
  if (o.hat) { rr(x, cx - hr * .7, hy - hr * 1.25, hr * 1.4, hr * .5, 14); sh(x, o.hat, LW2); }
  // face
  const ey = hy - hr * .05;
  for (const s of [-1, 1]) {
    const ex = cx + s * hr * .38;
    if (mood === 'sleepy' || mood === 'happy') { x.beginPath(); if (mood === 'sleepy') { x.moveTo(ex - hr * .16, ey); x.lineTo(ex + hr * .16, ey); } else x.arc(ex, ey + hr * .05, hr * .13, Math.PI * 1.1, Math.PI * 1.9); x.lineWidth = 6; x.strokeStyle = INK; x.stroke(); }
    else { x.beginPath(); x.arc(ex, ey, hr * (mood === 'shock' ? .15 : .1), 0, TAU); x.fillStyle = '#fffaf0'; x.fill(); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(); x.beginPath(); x.arc(ex, ey, hr * .06, 0, TAU); x.fillStyle = INK; x.fill(); }
  }
  if (kind === 'duck') { x.beginPath(); x.ellipse(cx, hy + hr * .3, hr * .3, hr * .14, 0, 0, TAU); sh(x, '#ff9a2a', 4); }
  else { x.beginPath(); x.ellipse(cx, hy + hr * .22, hr * .1, hr * .07, 0, 0, TAU); x.fillStyle = INK; x.fill(); }
  x.beginPath();
  if (mood === 'shock') { x.ellipse(cx, hy + hr * .5, hr * .1, hr * .14, 0, 0, TAU); x.fillStyle = '#7a2430'; x.fill(); }
  else if (mood === 'sad') { x.arc(cx, hy + hr * .6, hr * .15, Math.PI * 1.15, Math.PI * 1.85); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(); }
  else if (mood === 'sleepy') { x.ellipse(cx, hy + hr * .48, hr * .06, hr * .05, 0, 0, TAU); x.fillStyle = INK; x.fill(); }
  else { x.arc(cx, hy + hr * .35, hr * .16, Math.PI * .15, Math.PI * .85); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(); }
  if (kind !== 'duck' && kind !== 'rabbit') for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * hr * .62, hy + hr * .28, hr * .13, hr * .08, 0, 0, TAU); x.fillStyle = 'rgba(230,80,110,.3)'; x.fill(); }
}
export const CRIT = { wm: .045, hm: .075, ppm: 8800 };
export function critter(o = {}) { return cut(CRIT.wm * 1.4, CRIT.hm * 1.25, (x, W, H) => { x.translate(W * (1 - 1 / 1.4) / 2, H * (1 - 1 / 1.25)); drawCritter(x, W / 1.4, H / 1.25, o); }, { ppm: CRIT.ppm, border: 12 }); }
