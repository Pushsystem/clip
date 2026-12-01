// "บอสหมูผจญภัย ตอน 8: ตอนจบซีซั่น" — home again: a photo-album recap of the season, then the Earth's own speed. 1080×1920.
import { PAL, shape, ink, plane, text, star, sparkle, rays, ellipse, rrect, rect, spline, xform, dashed, clamp, lerp, seg, ss, eo, eio, twos, TAU, hash } from './engine/toon.js';
import { configure, setup as baseSetup, srtCues, events, renderFilm, texts, pop, cam, note, tag, callout, ik, boss, titleCard, burst, COL } from './epbase.js';
import { drawBoss } from './bosspig.js';
import { SPACE, GOLD, GOLDD, stars, earth, flag, trotter, rocket } from './mcast.js';
import { alien, sun, shop } from './acast.js';
import { zombie } from './zcast.js';
import { mopProp, RUST, MSKY } from './marscast.js';

function room(ctx) {
  ctx.fillStyle = '#56443B'; ctx.fillRect(-3000, -3000, 9000, 9000);
  ink(ctx, [[330, 520], [540, 330], [750, 520], [750, 900], [330, 900], [330, 520]], 10, { seed: 40, color: GOLD, taper: false });
  shape(ctx, rect(-3000, 1430, 9000, 2000), { fill: '#5C5352', line: 0, seed: 41, grain: 0.3, off: [0, 0] }); ink(ctx, [[-3000, 1430], [9000, 1430]], 5, { seed: 42, taper: false });
  // a sofa
  shape(ctx, rrect(80, 1180, 920, 260, 60), { fill: PAL.coralD, line: 5, seed: 43, grain: 0.3 });
  shape(ctx, rrect(40, 1260, 140, 200, 40), { fill: PAL.coral, line: 5, seed: 44, grain: 0.3 }); shape(ctx, rrect(900, 1260, 140, 200, 40), { fill: PAL.coral, line: 5, seed: 45, grain: 0.3 });
}
// a polaroid with a tiny scene drawn inside
function polaroid(ctx, x, y, w, a, k, draw, caption) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(k, k);
  ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#000'; ctx.fillRect(-w / 2 + 14, -w / 2 + 14, w, w * 1.2); ctx.restore();
  shape(ctx, rect(-w / 2, -w / 2, w, w * 1.2), { fill: PAL.white, line: 4, seed: 50, grain: 0.15 });
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2 + 24, -w / 2 + 24, w - 48, w - 48); ctx.clip(); ctx.translate(0, -24); draw(ctx, w - 48); ctx.restore();
  ink(ctx, rect(-w / 2 + 24, -w / 2 + 24, w - 48, w - 48), 3, { closed: true, seed: 51 });
  text(ctx, caption, 0, w * 0.62, { font: '44px Sriracha', fill: PAL.ink, align: 'center' });
  ctx.restore();
}
const mini = (c, s, p) => drawBoss(c, { x: 0, y: s * 0.42, s: s / 1100, t: 0, talk: 0, shadow: false, ...p });
const helm = c => { c.save(); c.globalAlpha = 0.22; c.fillStyle = PAL.blueL; c.beginPath(); c.arc(0, -560, 230, 0, TAU); c.fill(); c.restore(); ink(c, ellipse(0, -560, 230, 230, 60), 7, { closed: true, color: PAL.white, seed: 60, taper: false }); };
const CARDS = [
  { t: 6.4, cap: 'ซอมบี้', draw: (c, s) => { c.fillStyle = '#4B3A5E'; c.fillRect(-s, -s, 2 * s, 2 * s); zombie(c, -s * 0.28, s * 0.42, s / 1500, { v: 0, ph: 1 }); mini(c, s, { x: s * 0.18, headCol: '#9DB58A', snoutCol: '#8AA67A', noChain: true, armR: { a1: -0.5, a2: -1.57 }, handR: 'thumb' }); } },
  { t: 8.6, cap: 'ดวงจันทร์', draw: (c, s) => { c.fillStyle = SPACE; c.fillRect(-s, -s, 2 * s, 2 * s); c.fillStyle = '#B9B5B0'; c.fillRect(-s, s * 0.3, 2 * s, s); flag(c, -s * 0.3, s * 0.38, s / 1400); mini(c, s, { x: s * 0.15, front: helm, armR: { a1: -0.5, a2: -1.57 }, handR: 'thumb' }); } },
  { t: 10.6, cap: 'ดาวอังคาร', draw: (c, s) => { c.fillStyle = MSKY; c.fillRect(-s, -s, 2 * s, 2 * s); c.fillStyle = RUST; c.fillRect(-s, s * 0.3, 2 * s, s); alien(c, s * 0.26, s * 0.42, s / 1500, { face: 'happy', dir: -1 }); mopProp(c, s * 0.12, s * 0.2, s / 1000, -0.3); mini(c, s, { x: -s * 0.18, front: helm, face: 'laugh' }); } },
  { t: 13.3, cap: 'ดวงอาทิตย์ + ทะเล', draw: (c, s) => { c.fillStyle = SPACE; c.fillRect(-s, -s, 2 * s, s); c.fillStyle = '#1C4F6F'; c.fillRect(-s, 0, 2 * s, s); sun(c, -s * 0.2, -s * 0.2, s * 0.16, 0); for (let i = 0; i < 6; i++) { c.strokeStyle = PAL.white; c.lineWidth = 3; c.beginPath(); c.arc(-s * 0.3 + i * s * 0.12, s * 0.2 + (i % 2) * s * 0.1, 8, 0, TAU); c.stroke(); } mini(c, s, { x: s * 0.2, face: 'laugh', front: helm }); } },
];
function scene0(ctx, t) {
  ctx.save(); cam(ctx, 540, 960, lerp(1.0, 1.05, ss(seg(t, 0, 3.0))));
  room(ctx);
  const u = ss(seg(t, 0.2, 1.6));
  boss(ctx, t, { x: lerp(-200, 540, u), space: false, face: 'laugh', walk: u > 0 && u < 1 ? twos(t) * 10 : null, armR: t > 1.8 ? { a1: -0.55, a2: -1.5 + Math.sin(twos(t) * 9) * 0.35 } : undefined, handR: 'open' });
  ctx.restore();
  titleCard(ctx, t, 0.3, 'บอสหมูผจญภัย ตอน 8', 'ตอนจบซีซั่น', PAL.mustard);
}
function sceneRecap(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  room(ctx);
  boss(ctx, t, { x: 540, y: 1440, space: false, face: t > 6.2 ? 'laugh' : 'cool', armR: ik('R', [120, -330], -1), armL: ik('L', [-120, -330], 1), handR: 'grip', handL: 'grip',
    front: c => { shape(c, rrect(-170, -420, 340, 220, 14), { fill: PAL.coralD, line: 4, seed: 70, grain: 0.3 }); text(c, 'ALBUM', 0, -295, { font: '50px Slab', fill: GOLD, align: 'center' }); } });
  ctx.restore();
  const pos = [[300, 640, -0.12], [780, 660, 0.1], [320, 1010, 0.08], [770, 1030, -0.08]];
  CARDS.forEach((cd, i) => { const k = pop(t, cd.t, 0.35); const [x, y, a] = pos[i]; polaroid(ctx, x, y, 380, a, k, cd.draw, cd.cap); if (k > 0.9) note('card' + i, cd.cap, x - 190, y + 200, x + 190, y + 260); });
  tag(ctx, t, 3.6, 'ย้อนดูการผจญภัย', 540, 320, { px: 48, align: 'center', star: GOLD });
}
function sceneSpeed(ctx, t, s) {
  ctx.fillStyle = SPACE; ctx.fillRect(0, 0, 1080, 1920); stars(ctx, 0, 0, 1080, 1920, t, 90, 11);
  sun(ctx, 540, 1000, 120, t);
  ink(ctx, ellipse(540, 1000, 400, 400, 120), 4, { closed: true, color: '#FFFFFF55', seed: 80, breaks: 0.3 });
  const a = -Math.PI / 2 + (t - 15.4) * 0.9, ex = 540 + Math.cos(a) * 400, ey = 1000 + Math.sin(a) * 400;
  for (let i = 1; i < 6; i++) { const b = a - i * 0.08; ink(ctx, [[540 + Math.cos(b) * 400, 1000 + Math.sin(b) * 400], [540 + Math.cos(b + 0.06) * 400, 1000 + Math.sin(b + 0.06) * 400]], 10 - i, { seed: 81 + i, color: PAL.white }); }
  earth(ctx, ex, ey, 90);
  drawBoss(ctx, { x: ex, y: ey - 80, s: 0.16, t, talk: 0, face: 'laugh', shadow: false });
  const v = Math.round(107000 * ss(seg(t, 16.0, 18.4)));
  shape(ctx, rrect(170, 360, 740, 150, 22), { fill: PAL.ink, line: 0, seed: 90, grain: 0, off: [0, 0] });
  text(ctx, `${v.toLocaleString('en-US')} กม./ชม.`, 540, 462, { font: '72px Slab', fill: GOLD, align: 'center' }); note('v', `${v.toLocaleString('en-US')} กม./ชม.`, 170, 360, 910, 510, v !== 107000);
  burst(ctx, t, 21.2, 540, 1000, 290, PAL.tealL, 'นักเดินทางอวกาศ!', 46, 'all');
}
function sceneEnd(ctx, t, s) {
  ctx.save(); cam(ctx, 540, 960, 1.0);
  room(ctx);
  rays(ctx, 540, 1000, 28, 1200, PAL.mustardL, { alpha: 0.25, rot: t * 0.1 });
  const wave = Math.sin(twos(t) * 9) * 0.35;
  boss(ctx, t, { space: false, face: 'laugh', armR: { a1: -0.55 + wave * 0.2, a2: -1.5 + wave }, handR: 'open', armL: { a1: Math.PI + 0.55 - wave * 0.2, a2: Math.PI + 1.5 - wave }, handL: 'open' });
  if (t > 24.0) for (let i = 0; i < 30; i++) { const q = (t - 24.0) * 0.5, px = 540 + Math.sin(i * 7.1) * 520, py = 300 + ((q * 900 + i * 61) % 1400); shape(ctx, rect(px, py, 18, 10), { fill: [PAL.coral, GOLD, PAL.teal, PAL.pink][i % 4], line: 0, seed: 100 + i, grain: 0, off: [0, 0] }); }
  ctx.restore();
  titleCard(ctx, t, 24.0, 'ขอบคุณที่ติดตาม', 'ซีซั่นหน้าเจอกัน!', PAL.mustard);
}
const S = [
  { id: 'hook', t0: 0, t1: 3.0 },
  { id: 'recap', t0: 3.0, t1: 15.4, tr: 'wipeUp' },
  { id: 'speed', t0: 15.4, t1: 23.7, n: 1, small: 'ข้อสุดท้าย', label: 'โลกวิ่งเร็วมาก', tr: 'iris' },
  { id: 'end', t0: 23.7, t1: 29.2, tr: 'wipeUp' },
];
export const DUR = 29.2;
configure({ DUR, S, VO_T: { v1: 0.4, v2: 3.3, v3: 6.4, v4: 8.6, v5: 10.6, v6: 13.3, v7: 15.7, v8: 21.0, v9: 23.9 },
  SCENE: { hook: scene0, recap: sceneRecap, speed: sceneSpeed, end: sceneEnd },
  wipe: PAL.mustard, irisOut: { t: 28.3, x: 540, y: 900 }, stepc: [GOLD],
  events: ev => {
    [[0, 3.0, 'F6', 'groove'], [3.0, 6.3, 'Bb6', 'lazy'], [6.3, 15.4, 'F6', 'groove'], [15.4, 20.9, 'Bb6', 'float'], [20.9, 23.7, 'C9', 'groove'], [23.7, 28.3, 'F6', 'party']].forEach(([a, b, c, st]) => ev(a, 'mus', { t1: b, chord: c, style: st }));
    ev(0.5, 'hit', { chord: 'F69' }); [6.4, 8.6, 10.6, 13.3].forEach((t, i) => ev(t, 'hit', { chord: ['Dm7', 'Bb69', 'C69', 'F69'][i] })); ev(16.0, 'run_up'); ev(18.4, 'hit', { chord: 'Bb69' }); ev(21.2, 'hit', { chord: 'F69' }); ev(20.85, 'silence', { dur: 0.3 }); ev(28.3, 'button'); ev(24.0, 'flute', { notes: [72, 77, 81, 84, 89] });
    for (let k = 0; k < 5; k++) ev(0.25 + k * 0.27, 'step'); ev(0.3, 'pop'); ev(3.6, 'pop'); ev(3.4, 'paper_swish');
    [6.4, 8.6, 10.6, 13.3].forEach(t => { ev(t, 'click'); ev(t + 0.05, 'paper_swish'); }); ev(6.6, 'groan', { gain: 0.5 }); ev(10.8, 'blip'); ev(13.5, 'bubbles', { dur: 1.5 });
    ev(15.5, 'whir', { dur: 5.0 }); for (let k = 0; k < 18; k++) ev(16.0 + k * 0.13, 'tick'); ev(21.2, 'sparkle'); ev(21.2, 'pop');
    ev(24.0, 'cheer'); ev(24.0, 'pop'); ev(24.1, 'sparkle'); ev(25.5, 'cheer'); } });
export function setup(d, l) { baseSetup(d, l); }
export { srtCues, events, renderFilm, texts };
