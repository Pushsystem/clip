// Space props for "บอสหมูไปดวงจันทร์": a gold rocket with a crown, launch pad, starfield, a stylised Earth (no real coastlines),
// the moon's surface, a bubble helmet and air tank, trotter footprints, a gold crown flag, a shop sign.
import { PAL, shape, ink, ellipse, spline, xform, move, rrect, rect, TAU, clamp, lerp, text, star, sparkle, hash } from './engine/toon.js';
export const SPACE = '#1E1A33', SPACE2 = '#2C2650', MOONG = '#B9B5B0', MOOND = '#8E8A86', GOLD = '#E8B43A', GOLDD = '#B9831C';

export function stars(ctx, x0, y0, w, h, t = 0, n = 70, seed = 1) {
  for (let i = 0; i < n; i++) { const x = x0 + hash(i, seed) * w, y = y0 + hash(i, seed, 2) * h, r = 2 + hash(i, seed, 3) * 4, tw = 0.6 + 0.4 * Math.sin(t * 3 + i);
    if (i % 9 === 0) sparkle(ctx, x, y, 14 * tw, { fill: PAL.white }); else { ctx.save(); ctx.globalAlpha = tw; ctx.fillStyle = PAL.white; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); } }
}
export function earth(ctx, x, y, r) {
  shape(ctx, ellipse(x, y, r, r, 60), { fill: PAL.blue, line: 4, seed: 1200, grain: 0.2 });
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  [[-0.4, -0.3, 0.42, 0.3], [0.35, 0.1, 0.38, 0.45], [-0.2, 0.5, 0.3, 0.2]].forEach(([a, b, rx, ry], i) => shape(ctx, xform(spline([[-1, 0], [-0.6, -0.8], [0.3, -0.9], [1, -0.2], [0.6, 0.7], [-0.4, 0.8]], true, 6), x + a * r, y + b * r, i * 0.7, rx * r, ry * r), { fill: PAL.avocado, line: 0, seed: 1201 + i, grain: 0.3, off: [0, 0] }));
  ctx.globalAlpha = 0.8; [[-0.1, -0.6, 0.5, 0.08], [0.2, 0.3, 0.45, 0.07]].forEach(([a, b, rx, ry], i) => shape(ctx, ellipse(x + a * r, y + b * r, rx * r, ry * r, 30), { fill: PAL.white, line: 0, seed: 1205 + i, grain: 0, off: [0, 0] }));
  ctx.restore();
}
export function moonGround(ctx, fy = 1430, x0 = 0) {
  shape(ctx, [[-3000, fy], ...spline([[x0 - 400, fy], [x0 + 200, fy - 30], [x0 + 700, fy + 10], [x0 + 1400, fy - 20]], false, 10), [9000, fy], [9000, 4000], [-3000, 4000]], { fill: MOONG, line: 0, seed: 1210, grain: 0.5, off: [0, 0] });
  ink(ctx, spline([[x0 - 400, fy], [x0 + 200, fy - 30], [x0 + 700, fy + 10], [x0 + 1400, fy - 20]], false, 10), 5, { seed: 1211, taper: false });
  [[120, 1560, 90], [640, 1640, 130], [960, 1520, 60], [340, 1760, 70]].forEach(([cx, cy, r], i) => { shape(ctx, ellipse(x0 + cx, cy - 1430 + fy, r, r * 0.32, 30), { fill: MOOND, line: 3.4, seed: 1212 + i, grain: 0.3 }); shape(ctx, ellipse(x0 + cx + r * 0.1, cy - 1430 + fy + 4, r * 0.75, r * 0.2, 30), { fill: '#7D7975', line: 0, seed: 1216 + i, grain: 0.2, off: [0, 0] }); });
}
export function rocket(ctx, x, y, s = 1, flame = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (flame > 0) { const f = Math.floor(t * 12); const fl = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; fl.push([Math.cos(a) * 70, Math.sin(a) * (180 + (f * 7 + i * 13) % 5 * 20) * flame]); }
    shape(ctx, fl, { fill: PAL.coral, line: 4, seed: 1220 + f % 3, grain: 0.1 }); shape(ctx, fl.map(([a, b]) => [a * 0.55, b * 0.6]), { fill: PAL.mustard, line: 0, seed: 1223, grain: 0, off: [0, 0] }); }
  [[-1], [1]].forEach(([sx], i) => shape(ctx, [[sx * 90, -60], [sx * 170, 40], [sx * 160, 70], [sx * 90, 20]], { fill: PAL.coralD, line: 4, seed: 1225 + i, grain: 0.2 }));
  shape(ctx, spline([[-95, 30], [-110, -200], [-80, -380], [0, -520], [80, -380], [110, -200], [95, 30]], true, 8), { fill: GOLD, line: 4.6, seed: 1227, grain: 0.3, shade: [{ pts: [[30, -560], [140, -560], [140, 40], [40, 40]], color: GOLDD, alpha: 0.5 }] });
  shape(ctx, ellipse(0, -260, 52, 52, 40), { fill: PAL.blueL, line: 5, seed: 1228, grain: 0.1 });
  shape(ctx, [[-36, -440], [-24, -480], [-8, -456], [0, -492], [8, -456], [24, -480], [36, -440]], { fill: PAL.coral, line: 3, seed: 1229, grain: 0 });
  shape(ctx, rrect(-100, -10, 200, 40, 10), { fill: PAL.ink, line: 0, seed: 1230, grain: 0, off: [0, 0] });
  ctx.restore();
}
export function pad(ctx, x, y) {
  shape(ctx, rect(x - 260, y - 30, 520, 60), { fill: '#4A4458', line: 4, seed: 1240, grain: 0.3 });
  for (let i = 0; i < 5; i++) ink(ctx, [[x + 220, y - 30 - i * 120], [x + 280, y - 90 - i * 120]], 6, { seed: 1241 + i, color: PAL.coral, taper: false });
  ink(ctx, [[x + 250, y - 30], [x + 250, y - 640]], 14, { seed: 1246, color: '#4A4458', taper: false });
}
// the bubble helmet + air tank, in the pig's local space (head centre ≈ (0,-560))
export const helmet = c => { c.save(); c.globalAlpha = 0.22; c.fillStyle = PAL.blueL; c.beginPath(); c.arc(0, -560, 230, 0, TAU); c.fill(); c.restore();
  ink(c, ellipse(0, -560, 230, 230, 80), 7, { closed: true, color: PAL.white, seed: 1250, taper: false });
  ink(c, spline([[-150, -660], [-110, -720], [-50, -760]], false, 6), 12, { color: PAL.white, seed: 1251, taper: true });
  shape(c, rrect(-160, -404, 320, 30, 14), { fill: PAL.chrome, line: 4, seed: 1252, grain: 0.1 }); };
export const tank = c => { shape(c, rrect(-150, -500, 300, 300, 40), { fill: PAL.chrome, line: 4, seed: 1255, grain: 0.2 }); };
export function trotter(ctx, x, y, a = 0) { [[-9, 0], [9, 0]].forEach(([dx]) => shape(ctx, xform(ellipse(dx, 0, 9, 16, 14), x, y, a), { fill: '#77736F', line: 0, seed: 1260, grain: 0, off: [0, 0] })); }
export function flag(ctx, x, y, s = 1, wave = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ink(ctx, [[0, 0], [0, -520]], 12, { seed: 1270, color: PAL.chromeD, taper: false });
  const top = [], bot = []; for (let i = 0; i <= 10; i++) { const u = i / 10, dy = Math.sin(u * 5 + wave) * 10 * u; top.push([u * 280, -510 + dy]); bot.push([u * 280, -330 + dy]); }
  shape(ctx, [...top, ...bot.reverse()], { fill: GOLD, line: 4, seed: 1271, grain: 0.2 });
  shape(ctx, [[90, -380], [90, -450], [118, -420], [140, -470], [162, -420], [190, -450], [190, -380]], { fill: PAL.coral, line: 3, seed: 1272, grain: 0 });
  ctx.restore();
}
export function sign(ctx, x, y, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ink(ctx, [[-150, 0], [-150, -260]], 12, { seed: 1280, color: PAL.brown, taper: false }); ink(ctx, [[150, 0], [150, -260]], 12, { seed: 1281, color: PAL.brown, taper: false });
  shape(ctx, rrect(-230, -440, 460, 200, 18), { fill: PAL.ink, line: 5, seed: 1282, grain: 0.1 });
  text(ctx, 'BOSS MART', 0, -360, { font: '66px Slab', fill: GOLD, align: 'center' });
  text(ctx, 'สาขาดวงจันทร์', 0, -282, { font: '600 46px Prompt', fill: PAL.white, align: 'center' });
  ctx.restore();
}
