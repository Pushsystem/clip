// Episode 4 props: Mars (rust ground, butterscotch sky, the red planet), Olympus Mons vs Everest, a dust storm,
// a clock, a calendar, snack bags, Zzz.
import { PAL, shape, ink, ellipse, spline, xform, move, rrect, rect, TAU, clamp, lerp, text, star, sparkle, rays, hash } from './engine/toon.js';
export const RUST = '#C1592F', RUSTD = '#8E3B1E', RUSTL = '#D98A5F', MSKY = '#E9B48C', MSKY2 = '#D9926E';
export function marsSky(ctx) { ctx.fillStyle = MSKY; ctx.fillRect(-3000, -3000, 9000, 9000); shape(ctx, rect(-3000, 700, 9000, 800), { fill: MSKY2, line: 0, seed: 1500, grain: 0.3, off: [0, 0] }); }
export function marsGround(ctx, fy = 1430, x0 = 0) {
  shape(ctx, [[-3000, fy], ...spline([[x0 - 400, fy], [x0 + 300, fy - 40], [x0 + 800, fy + 10], [x0 + 1500, fy - 30]], false, 10), [9000, fy], [9000, 4000], [-3000, 4000]], { fill: RUST, line: 0, seed: 1501, grain: 0.6, off: [0, 0] });
  ink(ctx, spline([[x0 - 400, fy], [x0 + 300, fy - 40], [x0 + 800, fy + 10], [x0 + 1500, fy - 30]], false, 10), 5, { seed: 1502, taper: false });
  [[100, 1560, 40], [420, 1700, 60], [880, 1580, 34], [700, 1820, 50], [240, 1840, 30]].forEach(([cx, cy, r], i) => shape(ctx, spline([[-r, 0], [-r * 0.6, -r * 0.7], [r * 0.4, -r * 0.8], [r, -r * 0.1], [r * 0.6, r * 0.3], [-r * 0.6, r * 0.3]].map(([a, b]) => [x0 + cx + a, cy - 1430 + fy + b]), true, 5), { fill: RUSTD, line: 3, seed: 1503 + i, grain: 0.4 }));
}
export function mars(ctx, x, y, r) {
  shape(ctx, ellipse(x, y, r, r, 60), { fill: RUST, line: 4.4, seed: 1510, grain: 0.4 });
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  [[-0.3, 0.1, 0.4, 0.15], [0.3, -0.2, 0.3, 0.12], [0.1, 0.45, 0.35, 0.1]].forEach(([a, b, rx, ry], i) => shape(ctx, ellipse(x + a * r, y + b * r, rx * r, ry * r, 30, 0, TAU, 0.3), { fill: RUSTD, line: 0, seed: 1511 + i, grain: 0.3, off: [0, 0] }));
  shape(ctx, ellipse(x, y - r * 0.92, r * 0.4, r * 0.14, 30), { fill: PAL.white, line: 0, seed: 1514, grain: 0, off: [0, 0] });
  ctx.restore();
}
// Olympus Mons: a broad, gentle shield with a caldera; Everest drawn to the same scale beside it
export function olympus(ctx, x, y, w, h) {
  shape(ctx, [[x - w / 2, y], ...spline([[x - w / 2, y], [x - w * 0.3, y - h * 0.55], [x - w * 0.08, y - h], [x + w * 0.08, y - h], [x + w * 0.3, y - h * 0.55], [x + w / 2, y]], false, 10), [x + w / 2, y]], { fill: RUSTL, line: 5, seed: 1520, grain: 0.4, shade: [{ pts: [[x, y - h - 20], [x + w / 2 + 20, y - h - 20], [x + w / 2 + 20, y + 10], [x, y + 10]], color: RUST, alpha: 0.6 }] });
  shape(ctx, ellipse(x, y - h + 6, w * 0.07, h * 0.05, 24), { fill: RUSTD, line: 3, seed: 1521, grain: 0.2 });
}
export function everest(ctx, x, y, h) {
  shape(ctx, [[x - h * 0.9, y], [x - h * 0.15, y - h * 0.8], [x, y - h], [x + h * 0.2, y - h * 0.75], [x + h * 0.9, y]], { fill: '#7C8796', line: 4, seed: 1525, grain: 0.3 });
  shape(ctx, [[x - h * 0.15, y - h * 0.8], [x, y - h], [x + h * 0.2, y - h * 0.75], [x + h * 0.08, y - h * 0.7], [x - h * 0.05, y - h * 0.76]], { fill: PAL.white, line: 2.5, seed: 1526, grain: 0 });
}
export function dustStorm(ctx, k, t) {   // k 0..1 coverage
  if (k <= 0) return;
  const f = Math.floor(t * 12);
  for (let i = 0; i < 7; i++) { const y = 200 + i * 260, off = ((f * (30 + i * 7)) % 1600) - 400;
    ctx.save(); ctx.globalAlpha = 0.35 * k; ctx.fillStyle = i % 2 ? RUSTL : RUST;
    ctx.beginPath(); ctx.ellipse(off, y, 900, 140, 0.05, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(off - 1500, y + 60, 900, 120, -0.05, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = 0.45 * k; ctx.fillStyle = RUST; ctx.fillRect(-3000, -3000, 9000, 9000); ctx.restore();
  for (let i = 0; i < 40; i++) { const x = (hash(i, 3) * 1300 + f * 25 * (1 + hash(i, 4))) % 1300 - 100, y = hash(i, 5) * 1900; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = RUSTD; ctx.beginPath(); ctx.arc(x, y, 3 + hash(i, 6) * 4, 0, TAU); ctx.fill(); ctx.restore(); }
}
export function clock(ctx, x, y, r, t, spin = 1) {
  shape(ctx, ellipse(x, y, r, r, 50), { fill: PAL.white, line: 6, seed: 1530, grain: 0.1 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ink(ctx, [[x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8], [x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9]], 5, { seed: 1531 + i }); }
  const m = t * spin * TAU, hh = m / 12;
  ink(ctx, [[x, y], [x + Math.sin(hh) * r * 0.5, y - Math.cos(hh) * r * 0.5]], 12, { seed: 1545, taper: false });
  ink(ctx, [[x, y], [x + Math.sin(m) * r * 0.75, y - Math.cos(m) * r * 0.75]], 7, { seed: 1546, taper: false, color: PAL.coral });
  shape(ctx, ellipse(x, y, 12, 12, 12), { fill: PAL.ink, line: 0, seed: 1547, grain: 0, off: [0, 0] });
}
export function snack(ctx, x, y, s = 1, col = PAL.coral, seed = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shape(ctx, [[-50, -70], [50, -70], [56, 60], [-56, 60]], { fill: col, line: 4, seed: 1550 + seed, grain: 0.2 });
  ink(ctx, [[-50, -70], [-40, -84], [-26, -70], [-12, -84], [2, -70], [16, -84], [30, -70], [44, -84], [50, -70]], 4, { seed: 1551 });
  shape(ctx, ellipse(0, 0, 28, 20, 16), { fill: PAL.mustardL, line: 3, seed: 1552, grain: 0.1 });
  ctx.restore();
}
export function zzz(ctx, x, y, t) { for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; text(ctx, 'Z', x + q * 80 + i * 10, y - q * 160, { font: `${40 + i * 14}px Slab`, fill: PAL.white, align: 'center', alpha: 1 - q }); } }
export function mopProp(ctx, x, y, s = 1, a = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
  ink(ctx, [[0, -300], [0, 0]], 12, { seed: 1560, color: PAL.chromeD, taper: false }); ink(ctx, [[0, -300], [0, 0]], 6, { seed: 1561, color: PAL.chrome, taper: false });
  shape(ctx, ellipse(0, 10, 80, 20, 24), { fill: PAL.white, line: 3.6, seed: 1562, grain: 0.3 });
  ctx.restore();
}
