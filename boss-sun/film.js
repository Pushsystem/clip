// "บอสหมูผจญภัย ตอน 6: บอสไปดวงอาทิตย์" — seen from a safe distance: 5,500°C, light takes 8 minutes, 1.3 million Earths. 1080×1920.
import { PAL, shape, ink, plane, text, star, sparkle, rays, ellipse, rrect, rect, spline, xform, dashed, clamp, lerp, seg, ss, eo, eio, twos, TAU, hash } from './engine/toon.js';
import { configure, setup as baseSetup, srtCues, events, renderFilm, texts, pop, cam, note, tag, callout, ik, boss, titleCard, burst, COL } from './epbase.js';
import { mark } from './cast.js';
import { SPACE, GOLD, GOLDD, stars, rocket, earth } from './mcast.js';
import { alien, thermometer } from './acast.js';
import { clock } from './marscast.js';

const SUN = '#F6B73C', SUND = '#E98A2B', SUNL = '#FCE08A';
function bigSun(ctx, x, y, r, t) {
  rays(ctx, x, y, 36, r * 1.6, SUNL, { alpha: 0.35, rot: t * 0.05, r0: r });
  shape(ctx, ellipse(x, y, r, r, 90), { fill: SUN, line: 5, seed: 1700, grain: 0.4 });
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  for (let i = 0; i < 9; i++) { const a = i * 2.1 + t * 0.1, rr = r * (0.2 + (i % 4) * 0.18); shape(ctx, ellipse(x + Math.cos(a) * rr, y + Math.sin(a) * rr, r * 0.16, r * 0.1, 20, 0, TAU, a), { fill: SUND, line: 0, seed: 1701 + i, grain: 0.3, off: [0, 0] }); }
  ctx.restore();
  for (let i = 0; i < 3; i++) { const a = -1.2 + i * 0.9 + Math.sin(t + i) * 0.05; ink(ctx, spline([[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a + 0.1) * r * 1.2, y + Math.sin(a + 0.1) * r * 1.2], [x + Math.cos(a + 0.22) * r, y + Math.sin(a + 0.22) * r]], false, 6), 12, { seed: 1710 + i, color: SUND }); }
}
function rockPlat(ctx, x, y, w) { shape(ctx, spline([[x - w / 2, y], [x - w * 0.4, y - 30], [x + w * 0.4, y - 30], [x + w / 2, y], [x + w * 0.3, y + 120], [x - w * 0.3, y + 110]], true, 6), { fill: '#8E8A86', line: 5, seed: 1720, grain: 0.4, shade: [{ pts: [[x - w, y + 20], [x + w, y + 20], [x + w, y + 200], [x - w, y + 200]], color: '#6E6A66', alpha: 0.7 }] }); }
function sunscreen(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shape(ctx, rrect(-60, -180, 120, 200, 20), { fill: PAL.white, line: 4.4, seed: 1730, grain: 0.1 });
  shape(ctx, rrect(-60, -80, 120, 70, 0), { fill: SUN, line: 0, seed: 1731, grain: 0, off: [0, 0] });
  shape(ctx, rrect(-30, -230, 60, 56, 10), { fill: PAL.coral, line: 4, seed: 1732, grain: 0.1 });
  text(ctx, 'SPF ∞', 0, -110, { font: '40px Slab', fill: PAL.ink, align: 'center' });
  ctx.restore();
}
function spaceBg(ctx, t) { ctx.fillStyle = SPACE; ctx.fillRect(-3000, -3000, 9000, 9000); stars(ctx, -200, -200, 1500, 2400, t, 70, 9); }
function scene0(ctx, t) {
  spaceBg(ctx, t);
  const u = eo(seg(t, 0.2, 3.0));
  bigSun(ctx, 820, 1000, lerp(200, 520, u), t);
  ctx.save(); ctx.translate(lerp(160, 300, u), lerp(1700, 1100, u)); ctx.rotate(0.6); rocket(ctx, 0, 0, 0.4, 1, t); ctx.restore();
  titleCard(ctx, t, 0.3, 'บอสหมูผจญภัย ตอน 6', 'ไปดวงอาทิตย์!', SUNL);
}
function sceneFar(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  spaceBg(ctx, t); bigSun(ctx, 1200, 700, 520, t);
  rockPlat(ctx, 430, 1440, 700);
  boss(ctx, t, { x: 400, face: t > 4.0 ? 'worried' : 'cool', armR: ik('R', [260, -560], -1), handR: 'open', tilt: -0.05 });
  ctx.restore();
  tag(ctx, t, 3.6, 'ลงจอดไม่ได้!', 60, 420, { px: 50, star: PAL.coral });
  tag(ctx, t, 4.2, 'ดูจากไกล ๆ', 60, 540, { px: 46, star: SUN });
}
function sceneHot(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  spaceBg(ctx, t); bigSun(ctx, 1150, 760, 460, t);
  rockPlat(ctx, 430, 1440, 700);
  thermometer(ctx, 170, 1400, ss(seg(t, 6.6, 7.8)), true, 0.9);
  if (t > 7.8) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, q = seg(t, 7.8, 8.4); shape(ctx, ellipse(170 + Math.cos(a) * 140 * q, 1000 + Math.sin(a) * 140 * q, 14, 14, 10), { fill: PAL.coral, line: 2.5, seed: 30 + i, grain: 0, alpha: 1 - q }); }
  boss(ctx, t, { x: 520, s: 0.85, face: 'worried', armR: { a1: -0.4 + Math.sin(twos(t) * 10) * 0.1, a2: -1.2 + Math.sin(twos(t) * 10) * 0.4 }, handR: 'open' });
  ctx.restore();
  burst(ctx, t, 7.8, 380, 700, 220, PAL.coral, '~5,500°C', 44, 'hot');
}
function sceneLight(ctx, t, s) {
  spaceBg(ctx, t);
  bigSun(ctx, 60, 760, 260, t);
  earth(ctx, 900, 1080, 90);
  const u = seg(t, 10.4, 13.2);
  dashed(ctx, [[330, 800], [810, 1050]], 6, 18, 12, -t * 60, SUNL, 1);
  if (u > 0 && u < 1) { const x = lerp(330, 810, u), y = lerp(800, 1050, u); sparkle(ctx, x, y, 40, { fill: PAL.white }); }
  const mins = Math.min(8, Math.floor(u * 8 + 1e-6));
  shape(ctx, rrect(330, 360, 420, 150, 20), { fill: PAL.ink, line: 0, seed: 40, grain: 0, off: [0, 0] });
  text(ctx, `${mins}:00 นาที`, 540, 462, { font: '76px Slab', fill: SUNL, align: 'center' }); note('m', `${mins}:00 นาที`, 330, 360, 750, 510, mins !== 8);
  boss(ctx, t, { x: 880, y: 1000, s: 0.35, face: 'laugh', armR: { a1: -0.55, a2: -1.5 + Math.sin(twos(t) * 9) * 0.35 }, handR: 'open', shadow: false });
  tag(ctx, t, 13.3, 'แสงที่เห็น = 8 นาทีก่อน', 60, 1250, { px: 44, star: SUN });
}
function sceneSize(ctx, t, s) {
  spaceBg(ctx, t);
  bigSun(ctx, 540, 960, 420, t);
  // tiny Earths filling the Sun, faster and faster
  const n = Math.floor(lerp(0, 220, ss(seg(t, 16.6, 18.3))));
  for (let i = 0; i < n; i++) { const a = i * 2.39996, r = 400 * Math.sqrt((i + 0.5) / 220); const x = 540 + Math.cos(a) * r, y = 960 + Math.sin(a) * r; ctx.fillStyle = PAL.blue; ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill(); ctx.fillStyle = PAL.avocado; ctx.beginPath(); ctx.arc(x - 2, y - 2, 4, 0, TAU); ctx.fill(); }
  const cnt = Math.round(1300000 * ss(seg(t, 16.6, 18.3)));
  shape(ctx, rrect(200, 360, 680, 150, 20), { fill: PAL.ink, line: 0, seed: 41, grain: 0, off: [0, 0] });
  text(ctx, `${cnt.toLocaleString('en-US')} ใบ`, 540, 462, { font: '76px Slab', fill: SUNL, align: 'center' }); note('c', `${cnt.toLocaleString('en-US')} ใบ`, 200, 360, 880, 510, cnt !== 1300000);
}
function sceneSale(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  spaceBg(ctx, t); bigSun(ctx, 1150, 600, 380, t);
  rockPlat(ctx, 540, 1440, 900);
  const sell = t > 22.9, leave = eo(seg(t, 25.9, 26.6));
  if (sell) for (let i = 0; i < 3; i++) { const x = lerp(lerp(1300, 700, eo(seg(t, 23.0 + i * 0.3, 23.8 + i * 0.3))) + i * 150, 1500 + i * 150, leave); alien(ctx, x, 1440, 0.6, { t, face: leave > 0 ? 'sad' : 'happy', dir: leave > 0 ? 1 : -1 }); if (t > 23.6 + i * 0.3) sunscreen(ctx, x - 60, 1240, 0.5); }
  boss(ctx, t, { x: 300, face: 'laugh', armR: ik('R', [220, -420], -1), handR: 'grip', front: c => sunscreen(c, 230, -360, 1.0) });
  ctx.restore();
  burst(ctx, t, 21.2, 600, 560, 240, SUN, 'ครีมกันแดด!', 46, 'cream');
  tag(ctx, t, 24.2, 'ขอกลับบ้าน...', 1020, 960, { px: 46, align: 'right', star: PAL.teal });
}
function sceneEnd(ctx, t, s) {
  spaceBg(ctx, t);
  bigSun(ctx, -60, 1500, 360, t);
  earth(ctx, 840, 620, 150);
  const u = eo(seg(t, 26.7, 29.4));
  ctx.save(); ctx.translate(lerp(220, 640, u), lerp(1300, 820, u)); ctx.rotate(0.75); rocket(ctx, 0, 0, 0.5, 1, t); ctx.restore();
  titleCard(ctx, t, 27.0, 'ตอนหน้า...', 'กลับโลก!', PAL.blueL);
}
const S = [
  { id: 'hook', t0: 0, t1: 3.0 },
  { id: 'far', t0: 3.0, t1: 6.2, tr: 'wipeUp' },
  { id: 'hot', t0: 6.2, t1: 9.8, n: 1, small: 'ดวงอาทิตย์ ข้อ 1', label: 'ร้อนสุด ๆ', tr: 'iris' },
  { id: 'light', t0: 9.8, t1: 16.0, n: 2, small: 'ดวงอาทิตย์ ข้อ 2', label: 'แสง 8 นาที', tr: 'iris' },
  { id: 'size', t0: 16.0, t1: 20.6, n: 3, small: 'ดวงอาทิตย์ ข้อ 3', label: 'ใหญ่มาก', tr: 'iris' },
  { id: 'sale', t0: 20.6, t1: 26.6, tr: 'cut' },
  { id: 'end', t0: 26.6, t1: 30.8, tr: 'wipeUp' },
];
export const DUR = 30.8;
configure({ DUR, S, VO_T: { v1: 0.4, v2: 3.3, v3: 6.5, v4: 10.1, v5: 13.6, v6: 16.3, v7: 20.9, v8: 23.0, v9: 26.9 },
  SCENE: { hook: scene0, far: sceneFar, hot: sceneHot, light: sceneLight, size: sceneSize, sale: sceneSale, end: sceneEnd },
  wipe: SUND, irisOut: { t: 29.9, x: 640, y: 860 }, stepc: [PAL.coral, PAL.mustard, SUN],
  events: ev => {
    [[0, 3.0, 'F6', 'float'], [3.0, 6.2, 'Dm7', 'tense'], [6.2, 9.8, 'C9', 'groove'], [9.8, 16.0, 'Bb6', 'float'], [16.0, 20.5, 'F6', 'groove'], [20.8, 26.6, 'Bb6', 'party'], [26.6, 29.9, 'F6', 'end']].forEach(([a, b, c, st]) => ev(a, 'mus', { t1: b, chord: c, style: st }));
    ev(0.5, 'hit', { chord: 'C69' }); ev(7.8, 'hit', { chord: 'clu2' }); ev(6.6, 'run_up'); ev(16.6, 'run_up'); ev(18.3, 'hit', { chord: 'F69' }); ev(20.5, 'silence', { dur: 0.3 }); ev(29.9, 'button'); ev(27.0, 'flute', { notes: [72, 77, 81] });
    ev(0.0, 'rumble', { dur: 3.0 }); ev(0.3, 'pop'); ev(3.6, 'stamp_no'); ev(4.2, 'pop'); ev(6.6, 'riser', { dur: 1.2 }); ev(7.8, 'pop'); ev(7.85, 'sizzle', { dur: 1.2 });
    for (let k = 0; k < 8; k++) ev(10.4 + k * 0.35, 'tick'); ev(13.2, 'ding'); ev(13.3, 'pop');
    for (let k = 0; k < 24; k++) ev(16.6 + k * 0.1, 'pop', { gain: 0.25 }); ev(21.2, 'pop'); ev(21.3, 'sparkle'); [23.6, 23.9, 24.2].forEach(t => ev(t, 'coin')); ev(24.2, 'pop'); ev(25.9, 'whoosh', { dur: 0.7 });
    ev(26.7, 'whir', { dur: 2.8 }); ev(27.0, 'pop'); } });
export function setup(d, l) { baseSetup(d, l); }
export { srtCues, events, renderFilm, texts };
