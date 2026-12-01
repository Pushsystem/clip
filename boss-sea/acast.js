// Episode 3 props: the BOSS MART dome on the moon, opening ribbon and gold scissors, a blazing sun, thermometer,
// heater and air-conditioner, a UFO with a tractor beam, the alien customer (our own design), a moon rock, planets.
import { PAL, shape, ink, ellipse, spline, xform, move, rrect, rect, TAU, clamp, lerp, text, star, sparkle, rays, reg } from './engine/toon.js';
import { GOLD, GOLDD } from './mcast.js';
const rib = (ctx, pts, w, col, seed) => { ink(ctx, pts, w + 8, { seed, taper: false }); const o = reg(seed, 1); ink(ctx, move(pts, o[0] * 0.4, o[1] * 0.4), w, { seed: seed + 1, taper: false, color: col }); };

export function shop(ctx, x, y, s = 1, night = 0, icicles = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shape(ctx, [...ellipse(0, 0, 420, 330, 50, Math.PI, TAU), [420, 0]], { fill: '#E4E1DA', line: 5, seed: 1300, grain: 0.2, shade: [{ pts: [[150, -340], [430, -340], [430, 0], [180, 0]], color: '#C9C5BC', alpha: 0.7 }] });
  for (let i = 0; i < 3; i++) ink(ctx, ellipse(0, 0, 420 - i * 0 , 330 - (i + 1) * 70, 50, Math.PI, TAU), 3, { seed: 1301 + i, color: '#B3AEA5' });
  [[-250, -120], [250, -120]].forEach(([wx, wy], i) => shape(ctx, ellipse(wx, wy, 60, 50, 24), { fill: night ? '#F3D37F' : PAL.blueL, line: 4, seed: 1305 + i, grain: 0.1 }));
  shape(ctx, [...ellipse(0, 0, 110, 170, 30, Math.PI, TAU), [110, 0]], { fill: night ? '#F3D37F' : PAL.inkSoft, line: 4, seed: 1307, grain: 0.1 });
  shape(ctx, rrect(-260, -460, 520, 130, 18), { fill: PAL.ink, line: 5, seed: 1308, grain: 0.1 });
  text(ctx, 'BOSS MART', 0, -372, { font: '82px Slab', fill: GOLD, align: 'center' });
  if (icicles > 0) for (let i = 0; i < 9; i++) shape(ctx, [[-240 + i * 60, -330], [-220 + i * 60, -330], [-230 + i * 60, -330 + (40 + (i % 3) * 20) * icicles]], { fill: '#D8F0F8', line: 2.4, seed: 1310 + i, grain: 0 });
  ctx.restore();
}
export function ribbon(ctx, x, y, w, cut = 0) {
  if (cut <= 0) { ink(ctx, [[x - w / 2, y], [x + w / 2, y]], 26, { seed: 1320, color: PAL.coralD, taper: false }); shape(ctx, ellipse(x, y, 50, 34, 20), { fill: PAL.coral, line: 4, seed: 1321, grain: 0.1 }); return; }
  ink(ctx, [[x - w / 2, y], [x - 20, y + cut * 260]], 26, { seed: 1322, color: PAL.coralD, taper: false });
  ink(ctx, [[x + w / 2, y], [x + 20, y + cut * 260]], 26, { seed: 1323, color: PAL.coralD, taper: false });
}
export function scissors(ctx, x, y, s = 1, open = 0.4) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  [-1, 1].forEach(sd => { ctx.save(); ctx.rotate(sd * open * 0.5); shape(ctx, [[0, -10], [180, -4], [180, 4], [0, 10]], { fill: PAL.chrome, line: 3.6, seed: 1330, grain: 0 }); shape(ctx, ellipse(-60, sd * 24, 40, 26, 20), { fill: 'rgba(0,0,0,0)', line: 0, seed: 1331 }); ink(ctx, ellipse(-60, sd * 24, 40, 26, 20), 12, { closed: true, color: GOLD, seed: 1332 }); ctx.restore(); });
  shape(ctx, ellipse(0, 0, 10, 10, 12), { fill: GOLDD, line: 2.5, seed: 1333, grain: 0 });
  ctx.restore();
}
export function sun(ctx, x, y, r, t = 0) {
  rays(ctx, x, y, 24, r * 2.4, PAL.mustard, { alpha: 0.5, rot: t * 0.2, r0: r * 1.05 });
  shape(ctx, ellipse(x, y, r, r, 50), { fill: PAL.mustard, line: 5, seed: 1340, grain: 0.2 });
  shape(ctx, ellipse(x, y, r * 0.75, r * 0.75, 50), { fill: '#F7DD8A', line: 0, seed: 1341, grain: 0.1, off: [0, 0] });
}
export function thermometer(ctx, x, y, level, hot = true, s = 1) {   // level 0..1
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shape(ctx, rrect(-40, -520, 80, 500, 40), { fill: PAL.white, line: 5, seed: 1350, grain: 0.1 });
  const col = hot ? PAL.coral : PAL.blue;
  shape(ctx, rrect(-20, -40 - level * 440, 40, 40 + level * 440, 20), { fill: col, line: 0, seed: 1351, grain: 0, off: [0, 0] });
  shape(ctx, ellipse(0, 0, 70, 70, 40), { fill: col, line: 5, seed: 1352, grain: 0.1 });
  for (let i = 0; i < 6; i++) ink(ctx, [[40, -110 - i * 70], [70, -110 - i * 70]], 4, { seed: 1353 + i });
  ctx.restore();
}
export function heater(ctx, x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shape(ctx, rrect(-110, -200, 220, 200, 20), { fill: PAL.coralD, line: 4.4, seed: 1360, grain: 0.2 });
  for (let i = 0; i < 4; i++) ink(ctx, [[-80, -160 + i * 40], [80, -160 + i * 40]], 10, { seed: 1361 + i, color: (Math.floor(t * 12) + i) % 2 ? PAL.mustard : '#F7A35C', taper: false });
  for (let i = 0; i < 3; i++) { const q = (t * 1.5 + i / 3) % 1; ink(ctx, spline([[-50 + i * 50, -220 - q * 150], [-30 + i * 50, -260 - q * 150], [-50 + i * 50, -300 - q * 150]], false, 6), 6, { seed: 1365 + i, color: PAL.coral, alpha: 1 - q }); }
  ctx.restore();
}
export function aircon(ctx, x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shape(ctx, rrect(-150, -80, 300, 110, 20), { fill: PAL.white, line: 4.4, seed: 1370, grain: 0.1 });
  for (let i = 0; i < 3; i++) ink(ctx, [[-120, 0 + i * 8], [120, 0 + i * 8]], 3, { seed: 1371 + i, color: PAL.paperDD });
  for (let i = 0; i < 4; i++) { const q = (t * 1.5 + i / 4) % 1; ink(ctx, spline([[-90 + i * 60, 50 + q * 160], [-70 + i * 60, 90 + q * 160], [-90 + i * 60, 130 + q * 160]], false, 6), 6, { seed: 1375 + i, color: PAL.blueL, alpha: 1 - q }); }
  ctx.restore();
}
export function ufo(ctx, x, y, s = 1, t = 0, beam = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (beam > 0) { ctx.save(); ctx.globalAlpha = 0.3 * beam; ctx.fillStyle = '#F7EA9C'; ctx.beginPath(); ctx.moveTo(-90, 40); ctx.lineTo(90, 40); ctx.lineTo(260, 40 + 700 * beam); ctx.lineTo(-260, 40 + 700 * beam); ctx.closePath(); ctx.fill(); ctx.restore(); }
  shape(ctx, [...ellipse(0, -40, 120, 110, 40, Math.PI, TAU), [120, -40]], { fill: PAL.tealL, line: 4.4, seed: 1380, grain: 0.1 });
  ink(ctx, spline([[-70, -100], [-40, -130], [0, -140]], false, 6), 8, { seed: 1381, color: PAL.white });
  shape(ctx, ellipse(0, 0, 260, 60, 50), { fill: PAL.chrome, line: 5, seed: 1382, grain: 0.2, shade: [{ pts: [[-270, 10], [270, 10], [270, 70], [-270, 70]], color: PAL.chromeD, alpha: 0.7 }] });
  for (let i = 0; i < 7; i++) { const lx = -180 + i * 60, on = (Math.floor(t * 8) + i) % 3 === 0; shape(ctx, ellipse(lx, 10, 14, 10, 12), { fill: on ? PAL.mustard : PAL.coral, line: 2.5, seed: 1383 + i, grain: 0 }); }
  ctx.restore();
}
// the alien customer: small teal suit, big round green head, two huge eyes, antenna with a bobble
export function alien(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, face = o.face || 'happy';
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir || 1), s);
  ctx.save(); ctx.globalAlpha = 0.2; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(0, 4, 110, 14, 0, 0, TAU); ctx.fill(); ctx.restore();
  [[-1], [1]].forEach(([sx], i) => { rib(ctx, [[sx * 28, -120], [sx * 34, -10]], 30, '#2F7A74', 1400 + i * 3); shape(ctx, ellipse(sx * 40, -8, 30, 14, 16), { fill: '#1F2A2A', line: 3, seed: 1406 + i, grain: 0 }); });
  shape(ctx, spline([[-60, -260], [60, -260], [80, -150], [60, -110], [-60, -110], [-80, -150]], true, 6), { fill: PAL.teal, line: 4.2, seed: 1410, grain: 0.2 });
  shape(ctx, ellipse(0, -190, 26, 26, 16), { fill: PAL.mustard, line: 3, seed: 1411, grain: 0 });
  const armsUp = o.arms === 'up', out = o.arms === 'out';
  [[-1, 1412], [1, 1415]].forEach(([sx, seed]) => { const hand = armsUp ? [sx * 130, -330] : out ? [sx * 150, -170] : o.give && sx === 1 ? [150, -230] : [sx * 90, -120];
    rib(ctx, [[sx * 55, -240], [(sx * 55 + hand[0]) / 2, (-240 + hand[1]) / 2 + 10], hand], 22, '#9BD18A', seed); shape(ctx, ellipse(hand[0], hand[1], 20, 18, 14), { fill: '#9BD18A', line: 3.4, seed: seed + 2, grain: 0 }); });
  // head
  ink(ctx, spline([[0, -420], [10, -480], [-6, -530]], false, 6), 6, { seed: 1420 }); shape(ctx, ellipse(-6, -540, 18, 18, 14), { fill: PAL.coral, line: 3, seed: 1421, grain: 0 });
  shape(ctx, ellipse(0, -350, 120, 100, 40), { fill: '#9BD18A', line: 4.6, seed: 1422, grain: 0.2 });
  [-1, 1].forEach(sx => { shape(ctx, ellipse(sx * 46, -360, 36, 42, 24), { fill: PAL.ink, line: 0, seed: 1423, grain: 0, off: [0, 0] }); shape(ctx, ellipse(sx * 46 + 10, -374, 11, 13, 12), { fill: PAL.white, line: 0, seed: 1424, grain: 0, off: [0, 0] }); });
  if (face === 'happy') ink(ctx, spline([[-30, -300], [0, -284], [30, -300]], false, 6), 5, { seed: 1425 });
  else if (face === 'sad') ink(ctx, spline([[-26, -290], [0, -302], [26, -290]], false, 6), 5, { seed: 1426 });
  else shape(ctx, ellipse(0, -294, 16, 14, 14), { fill: '#3A2A2E', line: 3, seed: 1427, grain: 0 });
  ctx.restore();
}
export function moonRock(ctx, x, y, s = 1, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) rays(ctx, 0, 0, 16, 140 * glow, PAL.mustardL, { alpha: 0.6 });
  shape(ctx, spline([[-60, 10], [-50, -40], [-10, -60], [40, -50], [62, -10], [50, 34], [0, 46], [-40, 38]], true, 6), { fill: '#A7A29C', line: 4, seed: 1430, grain: 0.6 });
  [[-20, -20, 9], [20, 10, 7], [-28, 18, 6]].forEach(([a, b, r], i) => shape(ctx, ellipse(a, b, r, r * 0.7, 10), { fill: '#7D7975', line: 0, seed: 1431 + i, grain: 0, off: [0, 0] }));
  if (glow > 0) sparkle(ctx, 40, -50, 26 * glow, { fill: PAL.white });
  ctx.restore();
}
export function planet(ctx, x, y, r, col, ring = false, seed = 0) {
  if (ring) ink(ctx, ellipse(x, y, r * 1.8, r * 0.5, 50, 0, TAU, -0.3), 10, { closed: true, color: PAL.mustardL, seed: 1440 + seed });
  shape(ctx, ellipse(x, y, r, r, 40), { fill: col, line: 4, seed: 1441 + seed, grain: 0.3 });
  ink(ctx, ellipse(x, y + r * 0.2, r * 0.9, r * 0.15, 30), 4, { closed: true, color: '#00000030', seed: 1442 + seed });
}
