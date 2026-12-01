// "บอสหมูผจญภัย ตอน 5: บอสไปดาวเสาร์" — rings of ice, a planet lighter than water, short days, fierce winds. 1080×1920.
import { PAL, shape, ink, plane, text, star, sparkle, rays, ellipse, rrect, rect, spline, xform, dashed, clamp, lerp, seg, ss, eo, eio, twos, TAU, hash } from './engine/toon.js';
import { configure, setup as baseSetup, srtCues, events, renderFilm, texts, pop, cam, note, tag, callout, ik, boss, titleCard, burst, COL } from './epbase.js';
import { SPACE, GOLD, stars, rocket } from './mcast.js';
import { sun } from './acast.js';
import { clock } from './marscast.js';

const SAT = '#E3C27E', SATD = '#C79A52', SATL = '#F1DDA6', RING = '#D9CFB8', ICE = '#DDF1F7';
function saturn(ctx, x, y, r, tilt = -0.25) {
  const ringBack = () => { ink(ctx, ellipse(x, y, r * 2.1, r * 0.55, 80, Math.PI, TAU, tilt), r * 0.22, { color: RING, seed: 1600, taper: false }); ink(ctx, ellipse(x, y, r * 1.75, r * 0.45, 80, Math.PI, TAU, tilt), r * 0.1, { color: '#BFB397', seed: 1601, taper: false }); };
  ringBack();
  shape(ctx, ellipse(x, y, r, r, 60), { fill: SAT, line: 4.4, seed: 1602, grain: 0.3 });
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  for (let i = 0; i < 5; i++) shape(ctx, xform(rect(-r, -r * 0.08, r * 2, r * 0.12), x, y - r * 0.6 + i * r * 0.3, tilt), { fill: i % 2 ? SATD : SATL, line: 0, seed: 1603 + i, grain: 0.2, off: [0, 0] });
  ctx.restore();
  ink(ctx, ellipse(x, y, r * 2.1, r * 0.55, 80, 0, Math.PI, tilt), r * 0.22, { color: RING, seed: 1610, taper: false });
  ink(ctx, ellipse(x, y, r * 1.75, r * 0.45, 80, 0, Math.PI, tilt), r * 0.1, { color: '#BFB397', seed: 1611, taper: false });
}
function iceRock(ctx, x, y, s = 1, seed = 0) { shape(ctx, xform(spline([[-1, 0], [-0.7, -0.6], [0, -0.8], [0.8, -0.5], [1, 0.1], [0.5, 0.6], [-0.6, 0.5]], true, 6), x, y, seed * 0.7, s), { fill: ICE, line: 4, seed: 1620 + seed, grain: 0.2 }); }
function platform(ctx, x, y, w) { shape(ctx, spline([[x - w / 2, y], [x - w * 0.4, y - 30], [x + w * 0.4, y - 30], [x + w / 2, y], [x + w * 0.3, y + 120], [x - w * 0.3, y + 110]], true, 6), { fill: ICE, line: 5, seed: 1630, grain: 0.3, shade: [{ pts: [[x - w, y + 20], [x + w, y + 20], [x + w, y + 200], [x - w, y + 200]], color: '#B7D9E3', alpha: 0.7 }] }); }
function bowl(ctx, x, y, s = 1, fill = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shape(ctx, spline([[-80 * fill, 0], [-60, -90 * fill], [0, -130 * fill], [60, -90 * fill], [80 * fill, 0]], true, 6), { fill: PAL.white, line: 3.6, seed: 1640, grain: 0.1 });
  shape(ctx, spline([[-40, -60 * fill], [0, -110 * fill], [40, -60 * fill]], true, 4), { fill: PAL.pink, line: 0, seed: 1641, grain: 0, off: [0, 0] });
  shape(ctx, [[-90, 0], [90, 0], [60, 60], [-60, 60]], { fill: PAL.blueL, line: 4, seed: 1642, grain: 0.1 });
  ctx.restore();
}
function tub(ctx, x, y, w) {
  shape(ctx, [[x - w / 2, y - 260], [x + w / 2, y - 260], [x + w / 2 - 40, y], [x - w / 2 + 40, y]], { fill: PAL.white, line: 5, seed: 1650, grain: 0.15, shade: [{ pts: [[x + w * 0.2, y - 270], [x + w, y - 270], [x + w, y + 10], [x + w * 0.2, y + 10]], color: PAL.paperD, alpha: 0.7 }] });
  shape(ctx, rrect(x - w / 2 + 10, y - 270, w - 20, 40, 12), { fill: PAL.blueL, line: 4, seed: 1651, grain: 0.2 });
  [[x - w / 2 + 70], [x + w / 2 - 70]].forEach(([fx], i) => shape(ctx, rect(fx - 18, y, 36, 50), { fill: GOLD, line: 3, seed: 1652 + i, grain: 0 }));
}
function duck(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shape(ctx, ellipse(0, 0, 50, 30, 20), { fill: PAL.mustard, line: 3.6, seed: 1660, grain: 0.1 }); shape(ctx, ellipse(30, -36, 26, 24, 16), { fill: PAL.mustard, line: 3.6, seed: 1661, grain: 0.1 }); shape(ctx, [[52, -36], [74, -32], [52, -26]], { fill: PAL.coral, line: 2.5, seed: 1662, grain: 0 }); shape(ctx, ellipse(36, -42, 4, 5, 8), { fill: PAL.ink, line: 0, seed: 1663, grain: 0, off: [0, 0] }); ctx.restore(); }
function openSign(ctx, x, y, open, a = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); shape(ctx, rrect(-150, -60, 300, 120, 18), { fill: open ? PAL.teal : PAL.coralD, line: 4.4, seed: 1670, grain: 0.15 }); text(ctx, open ? 'เปิด' : 'ปิด', 0, 26, { font: '70px Chonburi', fill: PAL.white, align: 'center' }); ink(ctx, [[-100, -60], [0, -130], [100, -60]], 4, { seed: 1671 }); ctx.restore(); }
function spaceBg(ctx, t) { ctx.fillStyle = SPACE; ctx.fillRect(-3000, -3000, 9000, 9000); stars(ctx, -200, -200, 1500, 2400, t, 90, 7); }
function scene0(ctx, t) {
  spaceBg(ctx, t);
  const u = eo(seg(t, 0.2, 3.2));
  saturn(ctx, 560, 1100, lerp(120, 300, u));
  ctx.save(); ctx.translate(lerp(160, 360, u), lerp(1700, 760, u)); ctx.rotate(0.35); rocket(ctx, 0, 0, 0.4, 1, t); ctx.restore();
  titleCard(ctx, t, 0.3, 'บอสหมูผจญภัย ตอน 5', 'ไปดาวเสาร์!', SATL);
}
function sceneRings(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 1.05, ss(seg(t, s.t0, s.t1))));
  spaceBg(ctx, t); saturn(ctx, 560, 620, 230);
  for (let i = 0; i < 8; i++) iceRock(ctx, (i * 173 + t * 30) % 1300 - 100, 950 + (i % 3) * 60, 30 + (i % 3) * 14, i);
  platform(ctx, 540, 1440, 760);
  const ice = t > 6.4;
  boss(ctx, t, { y: 1430, face: ice ? 'laugh' : 'cool', armR: ice ? ik('R', [230, -300], -1) : { a1: -0.5, a2: -1.57 }, handR: ice ? 'grip' : 'thumb', front: ice ? c => bowl(c, 270, -300, 0.9, ss(seg(t, 6.6, 7.6))) : null });
  ctx.restore();
  tag(ctx, t, 3.8, 'วงแหวน = ก้อนน้ำแข็ง', 60, 420, { px: 46, star: ICE });
  tag(ctx, t, 6.6, 'น้ำแข็งไสดาวเสาร์!', 60, 540, { px: 46, star: PAL.pink });
}
function sceneFloat(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  spaceBg(ctx, t);
  tub(ctx, 540, 1400, 980);
  const bobY = Math.sin(twos(t) * 3) * 14, k = eo(seg(t, 10.9, 11.8));
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1080, 1160 + bobY * 0); ctx.clip(); saturn(ctx, 540, lerp(500, 1040, k) + bobY, 190, -0.15); ctx.restore();
  shape(ctx, rrect(70, 1140, 940, 40, 14), { fill: PAL.blueL, line: 4, seed: 30, grain: 0.2 });
  for (let i = 0; i < 6; i++) ink(ctx, spline([[120 + i * 150, 1150], [150 + i * 150, 1135], [180 + i * 150, 1150]], false, 4), 4, { seed: 31 + i, color: PAL.white });
  duck(ctx, 860, 1130 + bobY * 0.6, 1.2);
  boss(ctx, t, { x: 200, y: 1430, s: 0.55, face: 'laugh', armR: { a1: -0.5, a2: -1.57 }, handR: 'thumb' });
  ctx.restore();
  tag(ctx, t, 9.4, 'เบากว่าน้ำ', 60, 420, { px: 50, star: PAL.blue });
  tag(ctx, t, 11.2, 'ลอยน้ำได้!', 60, 540, { px: 50, star: SAT });
}
function sceneDay(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  const ph = (t - 13.4) * 1.4, light = 0.5 + 0.5 * Math.sin(ph * 2);
  ctx.fillStyle = light > 0.5 ? '#3A3570' : '#151230'; ctx.fillRect(-3000, -3000, 9000, 9000); stars(ctx, -200, -200, 1500, 2400, t, 80, 7);
  if (light > 0.5) sun(ctx, 860, 400, 70, t);
  platform(ctx, 540, 1440, 760);
  openSign(ctx, 880, 700, light > 0.5, Math.sin(t * 8) * 0.05);
  boss(ctx, t, { x: 540, s: 0.85, face: t > 16.4 ? 'grumpy' : 'cool', armR: ik('R', [120, -560], -1), handR: 'fist', tilt: -0.1 });
  ctx.restore();
  clock(ctx, 200, 620, 120, (t - 13.4) * 3, 1);
  tag(ctx, t, 13.9, '1 วัน ~10.7 ชม.', 360, 520, { px: 46, star: PAL.mustard });
  tag(ctx, t, 16.4, 'เปิดได้ครึ่งวัน', 360, 640, { px: 46, star: PAL.coral });
}
function sceneWind(ctx, t, s) {
  const f = Math.floor(t * 12);
  ctx.save(); cam(ctx, 540, 960, 1.0);
  ctx.translate(Math.sin(t * 50) * 4, 0);
  spaceBg(ctx, t); saturn(ctx, 300, 520, 160, -0.2);
  platform(ctx, 540, 1440, 760);
  const fly = eo(seg(t, 22.0, 23.0));
  openSign(ctx, lerp(820, 1500, fly), lerp(1050, 300, fly), true, fly * 4);
  boss(ctx, t, { x: 440, face: 'worried', armR: ik('R', [260, -230], -1), armL: ik('L', [-260, -260], 1), handR: 'grip', handL: 'grip', bob: Math.sin(t * 40) * 6, tilt: 0.12 });
  for (let i = 0; i < 9; i++) { const y = 300 + i * 150, x = ((f * 90 + i * 377) % 1600) - 300; ink(ctx, [[x, y], [x + 320, y - 10]], 8, { seed: 40 + i, color: PAL.white, taper: true }); }
  ctx.restore();
  burst(ctx, t, 19.4, 780, 560, 230, PAL.blueL, '1,800 กม./ชม.', 40, 'wind');
}
function sceneEnd(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 1.05, ss(seg(t, 23.6, 27.2))));
  spaceBg(ctx, t); sun(ctx, 860, 520, 90, t); saturn(ctx, 220, 760, 110, -0.2);
  platform(ctx, 540, 1440, 760);
  boss(ctx, t, { face: 'laugh', armR: { a1: -0.5, a2: -1.57 }, handR: 'thumb' });
  ctx.restore();
  titleCard(ctx, t, 24.0, 'ตอนหน้า...', 'ดวงอาทิตย์!', PAL.mustard);
}
const S = [
  { id: 'hook', t0: 0, t1: 3.2 },
  { id: 'rings', t0: 3.2, t1: 8.9, tr: 'wipeUp' },
  { id: 'float', t0: 8.9, t1: 13.4, n: 1, small: 'ดาวเสาร์ ข้อ 1', label: 'ลอยน้ำได้', tr: 'iris' },
  { id: 'day', t0: 13.4, t1: 18.6, n: 2, small: 'ดาวเสาร์ ข้อ 2', label: 'วันสั้น', tr: 'iris' },
  { id: 'wind', t0: 18.6, t1: 23.6, n: 3, small: 'ดาวเสาร์ ข้อ 3', label: 'ลมแรง', tr: 'iris' },
  { id: 'end', t0: 23.6, t1: 28.2, tr: 'cut' },
];
export const DUR = 28.2;
configure({ DUR, S, VO_T: { v1: 0.4, v2: 3.5, v3: 6.5, v4: 9.2, v5: 10.9, v6: 13.7, v7: 16.4, v8: 18.9, v9: 22.0, v10: 23.9 },
  SCENE: { hook: scene0, rings: sceneRings, float: sceneFloat, day: sceneDay, wind: sceneWind, end: sceneEnd },
  wipe: SATD, irisOut: { t: 27.2, x: 540, y: 880 }, stepc: [PAL.blue, PAL.mustard, PAL.teal],
  events: ev => {
    [[0, 3.2, 'Bb6', 'float'], [3.2, 8.9, 'F6', 'groove'], [8.9, 13.4, 'Bb6', 'lazy'], [13.4, 18.6, 'C9', 'groove'], [18.6, 23.6, 'Dm7', 'tense'], [23.6, 27.2, 'F6', 'end']].forEach(([a, b, c, st]) => ev(a, 'mus', { t1: b, chord: c, style: st }));
    ev(0.5, 'hit', { chord: 'Bb69' }); ev(11.8, 'hit', { chord: 'F69' }); ev(6.6, 'run_up'); ev(22.0, 'run_up'); ev(27.2, 'button'); ev(21.75, 'silence', { dur: 0.25 }); ev(24.0, 'flute', { notes: [77, 81, 84] });
    ev(0.0, 'whir', { dur: 3.2 }); ev(0.3, 'pop'); ev(3.8, 'pop'); ev(6.6, 'pop'); for (let k = 0; k < 6; k++) ev(6.6 + k * 0.16, 'crunch');
    ev(9.4, 'pop'); ev(10.9, 'whistle', { up: 0 }); ev(11.8, 'splash'); ev(11.2, 'pop'); ev(12.2, 'squeak');
    for (let k = 0; k < 18; k++) ev(13.6 + k * 0.25, 'tick'); ev(13.9, 'pop'); ev(16.4, 'pop'); [14.0, 15.1, 16.2, 17.3].forEach(t => ev(t, 'click'));
    ev(18.6, 'wind', { dur: 5.0 }); ev(19.4, 'pop'); ev(22.0, 'whoosh', { dur: 0.8 }); ev(22.1, 'whistle', { up: 1 });
    ev(24.0, 'pop'); ev(24.1, 'sparkle'); } });
export function setup(d, l) { baseSetup(d, l); }
export { srtCues, events, renderFilm, texts };
