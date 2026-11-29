// Cartoon zombies and a ruined city for "บอสหมู vs ซอมบี้". Comic, not gory: green-grey skin, ragged clothes, arms out, wobbly eyes.
import { PAL, shape, ink, ellipse, spline, xform, move, rrect, rect, TAU, clamp, lerp, reg, path, text, star } from './engine/toon.js';

const ZSKIN = ['#9DB58A', '#A9B9A0', '#8FAE90'], ZCLOTH = ['#6E7BA0', '#8C6B5A', '#7A8A5A'];
function rib(ctx, pts, w, col, seed) { ink(ctx, pts, w + 8, { seed, taper: false, wob: 0.06 }); const o = reg(seed, 1); ink(ctx, move(pts, o[0] * 0.4, o[1] * 0.4), w, { seed: seed + 1, taper: false, color: col }); }
// v: variant 0..2, ph: shuffle phase, turn: 0 facing right .. 1 looking at camera, sniff
export function zombie(ctx, x, y, s = 1, o = {}) {
  const v = (o.v || 0) % 3, skin = ZSKIN[v], cloth = ZCLOTH[v], ph = o.ph || 0, dir = o.dir || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  ctx.save(); ctx.globalAlpha = 0.2; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(0, 4, 110, 14, 0, 0, TAU); ctx.fill(); ctx.restore();
  const lean = Math.sin(ph) * 0.06;
  ctx.rotate(lean);
  // legs (one drags)
  [[-1, 0], [1, Math.PI]].forEach(([sx, off], i) => { const sw = Math.sin(ph + off) * 18; rib(ctx, [[sx * 30, -170], [sx * 34 + sw, -10]], 40, '#4B4A55', 900 + i * 3); shape(ctx, ellipse(sx * 38 + sw, -6, 32, 14, 16), { fill: '#3A3540', line: 3, seed: 906 + i, grain: 0 }); });
  // body: ragged shirt
  shape(ctx, [[-70, -330], [70, -330], [80, -160], [50, -150], [36, -170], [14, -146], [-10, -170], [-34, -146], [-56, -168], [-80, -160]], { fill: cloth, line: 4.2, seed: 910 + v, grain: 0.4, breaks: 0.2 });
  ink(ctx, [[-30, -300], [-10, -260]], 3, { seed: 913, color: '#00000055' });
  // arms straight out (the zombie walk), slight bob
  const ay = -300 + Math.sin(ph * 2) * 6;
  rib(ctx, [[-50, -310], [60, ay - 10], [150, ay]], 30, skin, 914);
  rib(ctx, [[50, -300], [130, ay + 16], [200, ay + 20]], 30, skin, 917);
  [[150, ay], [200, ay + 20]].forEach(([hx, hy], i) => shape(ctx, ellipse(hx + 14, hy, 22, 18, 16), { fill: skin, line: 3.6, seed: 920 + i, grain: 0.1 }));
  // head
  const turn = o.turn || 0;
  shape(ctx, spline([[-60, -360], [-64, -440], [-20, -480], [40, -476], [70, -430], [66, -370], [20, -340], [-30, -340]], true, 6), { fill: skin, line: 4.4, seed: 925 + v, grain: 0.3 });
  ink(ctx, [[-40, -470], [-30, -490], [-18, -472], [-6, -494], [6, -474]], 5, { seed: 928, color: '#3A3530' });          // tufts of hair
  ink(ctx, [[20, -460], [40, -450]], 3, { seed: 929 }); ink(ctx, [[26, -466], [30, -446]], 3, { seed: 930 });            // a stitch
  const ex = lerp(18, 0, turn);
  [[ex - 22, -420, 15], [ex + 18, -416, 11]].forEach(([cx, cy, r], i) => { shape(ctx, ellipse(cx, cy, r, r, 16), { fill: '#F4F0D8', line: 3, seed: 931 + i, grain: 0, off: [0, 0] });
    shape(ctx, ellipse(cx + (o.alert ? 0 : 3) * (i ? -1 : 1), cy + 2, o.alert ? 6 : 4, o.alert ? 6 : 4, 10), { fill: PAL.ink, line: 0, seed: 933, grain: 0, off: [0, 0] }); });
  const mo = o.sniff ? 4 : 10 + Math.abs(Math.sin(ph * 1.5)) * 8;
  shape(ctx, ellipse(ex + 4, -372, 22, mo, 16), { fill: '#3A2A2E', line: 3, seed: 934, grain: 0, off: [0, 0] });
  if (!o.sniff) [[-8, -380], [12, -380]].forEach(([tx, ty]) => shape(ctx, rect(ex + tx, ty, 8, 8), { fill: '#F4F0D8', line: 0, seed: 935, grain: 0, off: [0, 0] }));
  if (o.alert) { ctx.save(); ctx.scale(dir, 1); text(ctx, '!', 0, -520, { font: '110px Slab', fill: PAL.coral, plate: PAL.ink, off: [4, 4], align: 'center' }); ctx.restore(); }
  ctx.restore();
}
// a ruined city at dusk: purple sky, moon, broken towers, a cracked street
export function city(ctx, fy = 1430, x0 = 0) {
  ctx.fillStyle = '#4B3A5E'; ctx.fillRect(-3000, -3000, 9000, 9000);
  shape(ctx, ellipse(x0 + 820, 360, 120, 120, 40), { fill: '#F3E6B5', line: 0, seed: 950, grain: 0.2, off: [0, 0] });
  const tw = [[-60, 640, 200], [170, 500, 150], [350, 720, 180], [560, 560, 140], [730, 680, 200], [960, 520, 170]];
  tw.forEach(([bx, top, w], i) => { const X = x0 + bx;
    shape(ctx, [[X, fy], [X, top + 40], [X + w * 0.3, top], [X + w * 0.55, top + 60], [X + w * 0.8, top + 10], [X + w, top + 50], [X + w, fy]], { fill: i % 2 ? '#2F2440' : '#3A2E4E', line: 0, seed: 951 + i, grain: 0.3, off: [0, 0] });
    for (let k = 0; k < 6; k++) if ((k + i) % 3) shape(ctx, rect(X + 20 + (k % 2) * (w * 0.45), top + 90 + Math.floor(k / 2) * 110, 34, 46), { fill: (k + i) % 5 ? '#241B33' : '#F3D37F', line: 0, seed: 960, grain: 0, off: [0, 0] }); });
  shape(ctx, rect(-3000, fy, 9000, 2000), { fill: '#5B5566', line: 0, seed: 970, grain: 0.3, off: [0, 0] });
  ink(ctx, [[-3000, fy], [9000, fy]], 5, { seed: 971, taper: false });
  ink(ctx, [[x0 + 120, fy + 60], [x0 + 200, fy + 110], [x0 + 170, fy + 180]], 4, { seed: 972, color: '#3C3746' });
  ink(ctx, [[x0 + 760, fy + 40], [x0 + 700, fy + 120], [x0 + 760, fy + 190]], 4, { seed: 973, color: '#3C3746' });
}
export function door(ctx, x, y, open = 0) {   // a shop door seen from inside; open = gap 0..1
  shape(ctx, rect(x - 190, y - 620, 380, 620), { fill: '#3A2E2A', line: 5, seed: 980, grain: 0.3 });
  shape(ctx, rect(x - 170, y - 600, 170 - open * 60, 600), { fill: '#7A5A44', line: 4, seed: 981, grain: 0.4 });
  shape(ctx, rect(x + open * 60, y - 600, 170 - open * 60, 600), { fill: '#7A5A44', line: 4, seed: 982, grain: 0.4 });
  [x - 30, x + 30 + open * 60].forEach((hx, i) => shape(ctx, ellipse(hx, y - 300, 10, 10, 10), { fill: '#E8B43A', line: 2.5, seed: 983 + i, grain: 0 }));
}
export function box(ctx, x, y, w, h, seed = 0) {
  shape(ctx, rect(x - w / 2, y - h, w, h), { fill: PAL.kraft, line: 3.6, seed: 990 + seed, grain: 0.3 });
  ink(ctx, [[x - w / 2, y - h + 20], [x + w / 2, y - h + 20]], 8, { seed: 995 + seed, color: PAL.kraftL, taper: false });
}
export function baconCloud(ctx, x, y, s = 1) {   // a thought bubble with bacon
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shape(ctx, spline([[-150, 0], [-160, -70], [-90, -130], [0, -140], [90, -130], [160, -70], [150, 0], [60, 40], [-60, 40]], true, 6), { fill: PAL.white, line: 4, seed: 1000, grain: 0.1 });
  [[-60, 70, 22], [-90, 110, 14]].forEach(([a, b, r], i) => shape(ctx, ellipse(a, b, r, r, 14), { fill: PAL.white, line: 3.6, seed: 1001 + i, grain: 0 }));
  const top = [], bot = []; for (let i = 0; i <= 10; i++) { const u = i / 10, xx = -100 + u * 200, yy = -60 + Math.sin(u * 9) * 10; top.push([xx, yy - 20]); bot.push([xx, yy + 20]); }
  shape(ctx, [...top, ...bot.reverse()], { fill: '#C8553D', line: 3.4, seed: 1003, grain: 0.3 });
  ctx.restore();
}
