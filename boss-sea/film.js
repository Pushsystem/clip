// "บอสหมูผจญภัย ตอน 7: บอสดำทะเลลึก" — the Mariana Trench: ~11 km deep, ~1,000x pressure, an anglerfish customer. 1080×1920.
import { PAL, shape, ink, plane, text, star, sparkle, rays, ellipse, rrect, rect, spline, xform, dashed, clamp, lerp, seg, ss, eo, eio, twos, TAU, hash, move } from './engine/toon.js';
import { configure, setup as baseSetup, srtCues, events, renderFilm, texts, pop, cam, note, tag, callout, ik, boss, titleCard, burst, COL } from './epbase.js';
import { drawBoss } from './bosspig.js';
import { GOLD, GOLDD } from './mcast.js';
import { everest } from './marscast.js';

const SEA = ['#5FB3C9', '#2F7F9E', '#1C4F6F', '#0F2D45', '#06121E'];
function sea(ctx, depth) {   // depth 0 (surface) .. 1 (abyss)
  const i = Math.min(3, Math.floor(depth * 4)), k = depth * 4 - i;
  const mix = (a, b, u) => { const h = c => [1, 3, 5].map(j => parseInt(c.slice(j, j + 2), 16)); const A = h(a), B = h(b); return '#' + A.map((v, j) => Math.round(v + (B[j] - v) * u).toString(16).padStart(2, '0')).join(''); };
  ctx.fillStyle = mix(SEA[i], SEA[i + 1], k); ctx.fillRect(-3000, -3000, 9000, 9000);
}
function bubbles(ctx, t, n = 14, alpha = 0.6) { for (let i = 0; i < n; i++) { const q = (t * 0.25 + hash(i, 1)) % 1; const x = hash(i, 2) * 1080 + Math.sin(t * 2 + i) * 20, y = 1900 - q * 2000; ctx.save(); ctx.globalAlpha = alpha * (1 - q * 0.5); ctx.strokeStyle = PAL.white; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 6 + hash(i, 3) * 14, 0, TAU); ctx.stroke(); ctx.restore(); } }
// the boss's yellow submarine; the boss shows in the big porthole
function sub(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sq = o.squeeze || 0;
  ctx.scale(1 - sq * 0.06, 1 + sq * 0.04);
  shape(ctx, rrect(-60, -330, 160, 110, 30), { fill: PAL.mustard, line: 5, seed: 1800, grain: 0.3 });
  ink(ctx, [[40, -330], [40, -400], [110, -400]], 14, { seed: 1801, color: PAL.chromeD, taper: false });
  shape(ctx, spline([[-380, 0], [-340, -180], [-120, -240], [200, -230], [380, -120], [400, 0], [300, 130], [-120, 160], [-340, 120]], true, 8), { fill: PAL.mustard, line: 5.5, seed: 1802, grain: 0.35, shade: [{ pts: [[-420, 40], [420, 40], [420, 200], [-420, 200]], color: PAL.mustardD, alpha: 0.6 }] });
  if (o.plates) for (let i = 0; i < 6; i++) ink(ctx, [[-300 + i * 110, -200 + Math.abs(i - 2.5) * 10], [-300 + i * 110, 140]], 6, { seed: 1803 + i, color: PAL.mustardD });
  for (let i = 0; i < 6; i++) shape(ctx, ellipse(-330 + i * 130, 100, 9, 9, 10), { fill: PAL.chromeD, line: 2, seed: 1810, grain: 0 });
  shape(ctx, [[-380, 0], [-470, -110], [-500, -60], [-500, 60], [-470, 110]], { fill: PAL.coral, line: 4.4, seed: 1811, grain: 0.2 });
  const pr = Math.floor(t * 12) % 4;
  ink(ctx, [[-500, -60 + pr * 20], [-540, -40 + pr * 20]], 10, { seed: 1812, color: PAL.chromeD });
  // porthole with the boss
  const R = 150;
  shape(ctx, ellipse(60, -40, R + 26, R + 26, 50), { fill: PAL.chrome, line: 5, seed: 1815, grain: 0.2 });
  ctx.save(); ctx.beginPath(); ctx.arc(60, -40, R, 0, TAU); ctx.clip(); ctx.fillStyle = '#3A6B7A'; ctx.fillRect(-200, -300, 520, 520);
  drawBoss(ctx, { x: 60, y: 330, s: 0.66, t, face: o.face || 'cool', talk: o.talk || 0, noChain: false, armR: o.armR, handR: o.handR, shadow: false });
  ctx.restore();
  ink(ctx, ellipse(60, -40, R, R, 50), 8, { closed: true, seed: 1816, taper: false });
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; shape(ctx, ellipse(60 + Math.cos(a) * (R + 13), -40 + Math.sin(a) * (R + 13), 7, 7, 10), { fill: PAL.chromeD, line: 0, seed: 1817, grain: 0, off: [0, 0] }); }
  if (o.lamp) { ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#FFF3B0'; ctx.beginPath(); ctx.moveTo(390, -40); ctx.lineTo(1100, -320); ctx.lineTo(1100, 260); ctx.closePath(); ctx.fill(); ctx.restore(); shape(ctx, ellipse(392, -40, 22, 30, 16), { fill: '#FFF3B0', line: 3, seed: 1818, grain: 0 }); }
  ctx.restore();
}
function angler(ctx, x, y, s, t, mouth = 0.3) {
  ctx.save(); ctx.translate(x, y); ctx.scale(-s, s);
  const glow = 0.6 + 0.4 * Math.sin(t * 5);
  ink(ctx, spline([[60, -130], [120, -260], [230, -250]], false, 6), 6, { seed: 1830, color: '#3A3A50' });
  ctx.save(); ctx.globalAlpha = 0.35 * glow; ctx.fillStyle = '#FFF3B0'; ctx.beginPath(); ctx.arc(240, -250, 70, 0, TAU); ctx.fill(); ctx.restore();
  shape(ctx, ellipse(240, -250, 22, 22, 16), { fill: '#FFF3B0', line: 3, seed: 1831, grain: 0 });
  shape(ctx, [[-240, -20], [-330, -110], [-330, 80]], { fill: '#2E2E44', line: 4, seed: 1832, grain: 0.3 });
  shape(ctx, spline([[-240, -30], [-120, -170], [80, -170], [200, -60], [210, 40], [80, 130], [-140, 110]], true, 8), { fill: '#3A3A56', line: 5, seed: 1833, grain: 0.4 });
  const m = 30 + mouth * 60;
  shape(ctx, spline([[110, 0], [210, -m * 0.4], [215, m * 0.6], [110, 40]], true, 6), { fill: '#1A1222', line: 4, seed: 1834, grain: 0 });
  for (let i = 0; i < 5; i++) { shape(ctx, [[130 + i * 18, -m * 0.25 + 4], [138 + i * 18, -m * 0.25 + 26], [146 + i * 18, -m * 0.25 + 4]], { fill: PAL.white, line: 1.8, seed: 1835, grain: 0 }); shape(ctx, [[130 + i * 18, 34], [138 + i * 18, 14], [146 + i * 18, 34]], { fill: PAL.white, line: 1.8, seed: 1836, grain: 0 }); }
  shape(ctx, ellipse(60, -80, 26, 26, 16), { fill: PAL.white, line: 3, seed: 1837, grain: 0 }); shape(ctx, ellipse(66, -80, 10, 12, 12), { fill: PAL.ink, line: 0, seed: 1838, grain: 0, off: [0, 0] });
  ctx.restore();
}
function battery(ctx, x, y, s = 1, a = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); shape(ctx, rrect(-30, -80, 60, 160, 12), { fill: PAL.ink, line: 4, seed: 1840, grain: 0.1 }); shape(ctx, rrect(-30, -80, 60, 60, 12), { fill: GOLD, line: 0, seed: 1841, grain: 0, off: [0, 0] }); shape(ctx, rect(-12, -96, 24, 16), { fill: PAL.chrome, line: 3, seed: 1842, grain: 0 }); text(ctx, '+', 0, -40, { font: '40px Slab', fill: PAL.ink, align: 'center' }); ctx.restore(); }
function gauge(ctx, x, y, v, label) { shape(ctx, rrect(x - 260, y - 80, 520, 160, 24), { fill: PAL.ink, line: 5, seed: 1850, grain: 0.1 }); text(ctx, label, x, y + 30, { font: '74px Slab', fill: '#7FE0C8', align: 'center' }); }

function scene0(ctx, t) {
  sea(ctx, 0.2); bubbles(ctx, t);
  const u = eo(seg(t, 0.2, 3.0));
  sub(ctx, lerp(-200, 540, u), lerp(700, 1150, u), 0.95, t, { face: 'laugh', talk: 0 });
  titleCard(ctx, t, 0.3, 'บอสหมูผจญภัย ตอน 7', 'ดำทะเลลึก!', PAL.tealL);
}
function sceneHome(ctx, t, s) {
  const dive = ss(seg(t, 6.3, 9.3));
  ctx.save(); cam(ctx, 540, lerp(900, 1500, dive), 1.0);
  ctx.fillStyle = '#9CD3E6'; ctx.fillRect(-3000, -3000, 9000, 1900); sea(ctx, 0); ctx.fillRect(-3000, 1000, 9000, 4000);
  ctx.fillStyle = '#9CD3E6'; ctx.fillRect(-3000, -3000, 9000, 4000);
  shape(ctx, ellipse(860, 330, 90, 90, 40), { fill: '#FCE08A', line: 0, seed: 20, grain: 0.2, off: [0, 0] });
  shape(ctx, rect(-3000, 1000, 9000, 4000), { fill: SEA[0], line: 0, seed: 21, grain: 0.3, off: [0, 0] });
  for (let i = 0; i < 8; i++) ink(ctx, spline([[i * 150, 1000], [i * 150 + 40, 985], [i * 150 + 80, 1000]], false, 4), 4, { seed: 22 + i, color: PAL.white });
  sub(ctx, 540, lerp(1040, 1700, dive), 0.85, t, { face: 'cool', talk: 0, armR: { a1: -0.5, a2: -1.57 }, handR: 'thumb' });
  ctx.restore();
  tag(ctx, t, 3.6, 'กลับโลกแล้ว!', 60, 420, { px: 48, star: PAL.blue });
  tag(ctx, t, 6.4, 'ร่องลึกมาเรียนา', 60, 540, { px: 48, star: PAL.teal });
}
function sceneDepth(ctx, t, s) {
  const u = ss(seg(t, 9.6, 11.1));
  sea(ctx, lerp(0.3, 0.75, u)); bubbles(ctx, t, 10, 0.4);
  // Everest drawn upside down, to scale, inside the trench
  if (t > 10.4) { const e = eo(seg(t, 10.4, 11.0)); ctx.save(); ctx.translate(250, 520); ctx.scale(0.45, -1); everest(ctx, 0, 0, 1000 * 8.85 / 11 * 0.95 * e); ctx.restore(); text(ctx, 'เอเวอเรสต์', 250, 1430, { font: '600 40px Prompt', fill: PAL.white, align: 'center', alpha: e }); }
  dashed(ctx, [[560, 520], [560, 520 + 950]], 6, 18, 12, 0, PAL.white, 1);
  sub(ctx, 800, lerp(600, 1350, u), 0.45, t, { face: 'cool' });
  const m = Math.round(10935 * u);
  gauge(ctx, 540, 400, m, `${m.toLocaleString('en-US')} ม.`); note('d', `${m.toLocaleString('en-US')} ม.`, 280, 320, 800, 480, m !== 10935);
}
function scenePress(ctx, t, s) {
  sea(ctx, 0.85); bubbles(ctx, t, 8, 0.35);
  const sq = t < 16.3 ? Math.abs(Math.sin(twos(t) * 6)) * 0.6 : 0;
  sub(ctx, 540, 1100, 0.95, t, { face: t < 16.3 ? 'worried' : 'laugh', squeeze: sq, plates: t > 16.3, talk: 0 });
  // pressure arrows pushing in from all sides
  if (t < 16.3) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = 560 - Math.abs(Math.sin(twos(t) * 6)) * 40; ink(ctx, [[540 + Math.cos(a) * (r + 120), 1080 + Math.sin(a) * (r + 120) * 0.8], [540 + Math.cos(a) * r, 1080 + Math.sin(a) * r * 0.8]], 12, { seed: 30 + i, color: PAL.coral }); }
  burst(ctx, t, 13.6, 540, 480, 250, PAL.coral, '~1,000 เท่า', 42, 'press');
  tag(ctx, t, 15.9, 'เกราะหนาพิเศษ!', 60, 1260, { px: 46, star: PAL.mustard });
}
function sceneDark(ctx, t, s) {
  ctx.fillStyle = SEA[4]; ctx.fillRect(0, 0, 1080, 1920);
  const lamp = t > 18.6;
  sub(ctx, 330, 1100, 0.7, t, { face: t > 21.6 ? 'laugh' : 'cool', lamp, armR: t > 22.8 ? { a1: -0.2, a2: -0.2 } : undefined, handR: 'open' });
  const ax = lerp(1300, 820, eo(seg(t, 19.4, 21.0)));
  angler(ctx, ax, 1080, 0.85, t, t > 21.4 && t < 22.4 ? 0.9 : 0.3);
  if (t > 22.8) { const k = eo(seg(t, 22.8, 23.4)); battery(ctx, lerp(500, 700, k), 1060, 0.6, 0.3); battery(ctx, lerp(500, 740, k), 1120, 0.6, -0.2); }
  if (t > 23.6) { const k = pop(t, 23.6, 0.25); ctx.save(); ctx.translate(940, 820); ctx.scale(k, k); star(ctx, 0, 0, 80, { n: 10, inner: 0.6, fill: '#FFF3B0', line: 3, seed: 40 }); ctx.restore(); }
  tag(ctx, t, 18.6, 'มืดสนิท', 60, 420, { px: 48, star: PAL.blueL });
  tag(ctx, t, 19.6, 'ปลามีไฟฉายในตัว', 60, 540, { px: 46, star: '#FFF3B0' });
  tag(ctx, t, 21.6, 'ซื้อถ่านไฟฉาย!', 1020, 1380, { px: 46, align: 'right', star: GOLD });
}
function sceneEnd(ctx, t, s) {
  const u = ss(seg(t, 24.6, 27.6));
  sea(ctx, lerp(0.6, 0.05, u)); bubbles(ctx, t, 18, 0.6);
  sub(ctx, 540, lerp(1500, 1050, u), 0.9, t, { face: 'laugh', armR: { a1: -0.55, a2: -1.5 + Math.sin(twos(t) * 9) * 0.35 }, handR: 'open' });
  titleCard(ctx, t, 25.0, 'ตอนหน้า...', 'จบซีซั่น!', PAL.mustard);
}
const S = [
  { id: 'hook', t0: 0, t1: 3.0 },
  { id: 'home', t0: 3.0, t1: 9.3, tr: 'wipeUp' },
  { id: 'depth', t0: 9.3, t1: 12.8, n: 1, small: 'ทะเลลึก ข้อ 1', label: 'ลึก 11 กม.', tr: 'iris' },
  { id: 'press', t0: 12.8, t1: 18.0, n: 2, small: 'ทะเลลึก ข้อ 2', label: 'แรงดันมหาศาล', tr: 'iris' },
  { id: 'dark', t0: 18.0, t1: 24.6, n: 3, small: 'ทะเลลึก ข้อ 3', label: 'มืดสนิท', tr: 'iris' },
  { id: 'end', t0: 24.6, t1: 29.0, tr: 'wipeUp' },
];
export const DUR = 29.0;
configure({ DUR, S, VO_T: { v1: 0.4, v2: 3.3, v3: 6.2, v4: 9.6, v5: 13.1, v6: 16.3, v7: 18.3, v8: 21.4, v9: 24.9 },
  SCENE: { hook: scene0, home: sceneHome, depth: sceneDepth, press: scenePress, dark: sceneDark, end: sceneEnd },
  wipe: SEA[2], irisOut: { t: 28.1, x: 540, y: 1000 }, stepc: [PAL.teal, PAL.coral, PAL.blue],
  events: ev => {
    [[0, 3.0, 'F6', 'groove'], [3.0, 9.3, 'Bb6', 'groove'], [9.3, 12.8, 'Dm7', 'deep'], [12.8, 16.3, 'Dm7', 'tense'], [16.3, 18.0, 'F6', 'lazy'], [18.0, 21.3, 'Dm7', 'deep'], [21.4, 24.6, 'Bb6', 'party'], [24.6, 28.1, 'F6', 'end']].forEach(([a, b, c, st]) => ev(a, 'mus', { t1: b, chord: c, style: st }));
    ev(0.5, 'hit', { chord: 'F69' }); ev(9.6, 'run_down'); ev(11.1, 'hit', { chord: 'clu2' }); ev(16.3, 'hit', { chord: 'Bb69' }); ev(21.3, 'silence', { dur: 0.2 }); ev(28.1, 'button'); ev(25.0, 'flute', { notes: [72, 77, 81, 84] });
    ev(0.0, 'bubbles', { dur: 3.0 }); ev(0.3, 'pop'); ev(3.6, 'pop'); ev(6.4, 'pop'); ev(6.3, 'splash'); ev(6.5, 'bubbles', { dur: 3.0 });
    for (let k = 0; k < 14; k++) ev(9.6 + k * 0.14, 'tick'); ev(10.4, 'sonar'); ev(12.0, 'sonar');
    [13.2, 14.0, 14.8, 15.6].forEach(t => ev(t, 'creak2')); ev(13.6, 'pop'); ev(16.3, 'clunk'); ev(15.9, 'pop');
    ev(18.6, 'click'); ev(18.6, 'pop'); ev(19.4, 'sonar'); ev(19.6, 'pop'); ev(21.6, 'pop'); ev(21.5, 'gulp'); ev(22.8, 'whoosh', { dur: 0.4 }); ev(23.6, 'sparkle');
    ev(24.6, 'bubbles', { dur: 3.4 }); ev(25.0, 'pop'); } });
export function setup(d, l) { baseSetup(d, l); }
export { srtCues, events, renderFilm, texts };
