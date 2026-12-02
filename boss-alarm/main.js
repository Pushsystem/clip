// บอสหมู vs นาฬิกาปลุก — a Pop Art screen-print comedy, 1080×1920. render(t) is pure; one timeline drives picture, sound, subtitles.
import { createPop, T, rectPts, ellipsePts } from './engine/pop.js';
import { clamp, lerp, seg, ss, eio, eo, ei, back, hash } from '/core/lib.js';

const W = 1080, H = 1920, TS = 600;
const pop = createPop(document.getElementById('c'), { W, H });
const Q = new URLSearchParams(location.search);
await Promise.all(['40px Anton', '900 40px ThaiBlack'].map(f => document.fonts.load(f, 'กขค 7:00')));
const FONT = "Anton, ThaiBlack";
const durs = await (await fetch('vo/dur.json')).json();
const LINES = Object.fromEntries((await (await fetch('vo/lines.json')).json()).map(l => [l.id, l.text]));
const VO = { v1: 0.6, v2: 5.0, v3: 9.0, v4: 12.2, v5: 15.9, v6: 18.0, v7: 20.8, v8: 26.6 };
const DUR = 30.0; window.DUR = DUR;
const SH = { s1: 0, s2: 4.6, s3: 8.6, s4: 15.4, s5: 20.4, s6: 24.8 };
const SUBS = Object.keys(VO).map((id, i, a) => { const t0 = VO[id], d = durs[id] || 2, nx = i + 1 < a.length ? VO[a[i + 1]] - .12 : DUR - .3; return { t0: t0 - .05, t1: Math.min(nx, t0 + Math.max(1.85, d + .6)), text: LINES[id] }; });
window.SRT = SUBS;
const EV = []; const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const [id, t] of Object.entries(VO)) ev(t, 'vo', { id, dur: durs[id] || 2 });

// ------------------------------------------------------------ the prints
const C = (x, y, r) => ellipsePts(x, y, r, r, 64);
// the alarm clock: body, white face, two bells, hammer, legs; hands set to minutes past seven; ring = shake marks
function clock(min, inks, ring = 0) {
  const { ground, body, bells } = inks;
  pop.fill(rectPts(-TS / 2, -TS / 2, TS, TS), ground);
  const sh = ring ? Math.sin(ring * 40) * 10 : 0;
  pop.save(); pop.translate(sh, 30); pop.rotate(ring ? Math.sin(ring * 40) * .04 : 0);
  [-1, 1].forEach(s => pop.line([[s * 110, 150], [s * 150, 230]], 22, { taper: 0 }));
  [[-1], [1]].forEach(([s]) => { const b = ellipsePts(s * 140, -190, 90, 70, 40, Math.PI, 2 * Math.PI); pop.shape(b, bells, 10); pop.over(ellipsePts(s * 140 + 20, -200, 50, 30, 30), { r: .5 }); });
  pop.line([[0, -230], [0, -290]], 18, { taper: 0 }); pop.shape(C(0, -300, 26), bells, 8);
  pop.shape(C(0, 0, 210), body, 12);
  pop.over(ellipsePts(60, 60, 170, 150, 50), { b: .35 });
  pop.shape(C(0, 0, 160), T.white, 8);
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; pop.line([[Math.cos(a) * 130, Math.sin(a) * 130], [Math.cos(a) * 148, Math.sin(a) * 148]], k % 3 ? 6 : 12, { taper: 0 }); }
  const ma = (min / 60) * Math.PI * 2 - Math.PI / 2, ha = ((7 + min / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  pop.line([[0, 0], [Math.cos(ha) * 80, Math.sin(ha) * 80]], 22, { taper: 0 });
  pop.line([[0, 0], [Math.cos(ma) * 125, Math.sin(ma) * 125]], 12, { taper: 0 });
  pop.shape(C(0, 0, 16), T.red, 0); pop.black(C(0, 0, 10));
  if (ring) { [[-1], [1]].forEach(([s]) => { for (let k = 0; k < 3; k++) pop.line([[s * (250 + k * 30), -230 + k * 40], [s * (290 + k * 30), -260 + k * 40]], 12, { taper: .4 }); }); }
  pop.restore();
}
// the boss pig as a pop-art portrait (after the user's mascot): head, folded ears, gold-rimmed shades, suit, gold chain
function boss(mood, inks, bleed = false) {
  const { ground } = inks;
  pop.fill(bleed ? rectPts(-4000, -4000, 8000, 8000) : rectPts(-TS / 2, -TS / 2, TS, TS), ground);
  // suit + shirt
  pop.shape([[-280, 300], [-250, 150], [-120, 90], [120, 90], [250, 150], [280, 300]], { r: .55, b: .9 }, 10);
  pop.shape([[-90, 300], [-70, 110], [70, 110], [90, 300]], T.white, 8);
  pop.line([[-80, 100], [0, 170], [80, 100]], 14, { taper: 0 }); pop.fill(ellipsePts(0, 200, 34, 40, 30), T.yellow); pop.outline(ellipsePts(0, 200, 34, 40, 30), 6);
  // ears
  [[-1], [1]].forEach(([s]) => { const e = [[s * 70, -200], [s * 160, -250], [s * 235, -190], [s * 230, -120], [s * 150, -130]]; pop.shape(e, { r: .5 }, 10); });
  // head
  pop.shape(ellipsePts(0, -30, 210, 185, 70), { r: .32 }, 12);
  pop.over(ellipsePts(-90, -130, 60, 30, 30), { r: 0 }); pop.fill(ellipsePts(-90, -130, 50, 22, 30), T.white);
  // brows + shades
  const lift = mood === 'shock' ? -26 : 0, ang = mood === 'shock' ? -.25 : .3;
  [[-1], [1]].forEach(([s]) => { pop.save(); pop.translate(s * 80, -130 + lift); pop.rotate(-s * ang); pop.black(rectPts(-55, -12, 110, 26)); pop.restore(); });
  [[-1], [1]].forEach(([s]) => { const g = rectPts(s * 90 - 75, -110, 150, 84); pop.fill(rectPts(s * 90 - 83, -118, 166, 100), T.yellow); pop.outline(rectPts(s * 90 - 83, -118, 166, 100), 5); pop.black(g); pop.unblack(rectPts(s * 90 - 55, -98, 30, 12)); });
  pop.fill(rectPts(-15, -86, 30, 14), T.yellow);
  // snout
  pop.shape(ellipsePts(0, 10, 78, 56, 40), { r: .55 }, 10); [[-1], [1]].forEach(([s]) => pop.black(ellipsePts(s * 26, 10, 12, 20, 20)));
  // mouth
  if (mood === 'shock') { pop.black(ellipsePts(0, 105, 60, 48, 30)); pop.fill(ellipsePts(0, 128, 34, 16, 20), T.red); }
  else if (mood === 'sleep') { pop.line([[-40, 95], [0, 105], [40, 95]], 10, { taper: .2 }); pop.fill(C(70, 112, 22), T.white); pop.outline(C(70, 112, 22), 5); }
  else pop.line([[-50, 96], [0, 110], [56, 88]], 12, { taper: .2 });
}
const INK = { day: { ground: T.yellow, body: T.red, bells: T.blue }, late: { ground: T.red, body: T.blue, bells: T.yellow }, wall: { ground: T.blue, body: T.red, bells: T.yellow } };
// a label slip (top-left) and the subtitle slip (bottom)
function slip(x, y, str, size, p, o = {}) {
  if (p <= 0) return;
  const e = eo(seg(p, 0, .55)), w = pop.measure(str, { size, font: FONT }) + 70, h = size * 1.25 + 40;
  const ax = o.align === 'center' ? x - w / 2 : x;
  pop.save(); pop.translate(ax + w / 2, y + h / 2); pop.rotate(o.rot ?? -.03); pop.translate(-(ax + w / 2), -(y + h / 2));
  pop.fill(rectPts(ax + 12 - (1 - e) * 60, y + 12 + (1 - e) * 26, w, h), o.ink || T.red);
  pop.fill(rectPts(ax + (1 - e) * 40, y - (1 - e) * 20, w, h), T.white);
  if (p > .3) { pop.outline(rectPts(ax, y, w, h), 5); pop.text(str, ax + w / 2, y + h / 2 + 2, { size, font: FONT, read: o.id || 'slip:' + str }); }
  pop.restore();
}
function subtitle(t) {
  const L = SUBS.find(s => t >= s.t0 && t < s.t1); if (!L) return;
  let size = 46; while (pop.measure(L.text, { size, font: FONT }) > 880 && size > 30) size -= 2;
  const w = pop.measure(L.text, { size, font: FONT }) + 64, h = size * 1.3 + 36, x = W / 2 - w / 2, y = 1500;
  pop.fill(rectPts(x + 9, y + 9, w, h), T.red); pop.fill(rectPts(x, y, w, h), T.white); pop.outline(rectPts(x, y, w, h), 4);
  pop.text(L.text, W / 2, y + h / 2 + 2, { size, font: FONT, read: 'sub:' + L.text });
}
function headline(str, x, y, size, p, o = {}) {
  if (p <= 0) return;
  const e = eo(seg(p, 0, .6)), dx = 70 * (1 - e), dy = -30 * (1 - e);
  pop.text(str, x + 14 - dx * .5, y + 14 - dy * .5, { size, font: FONT, fill: o.drop || T.red });
  pop.text(str, x + dx, y + dy, { size, font: FONT, fill: o.ink || T.yellow, outline: p > .45 ? Math.max(6, size * .05) : 0, read: p > .45 ? 'head:' + str : null });
}
// stamp landing: scale 1.1 → 1 with the plates sliding into register
const stampK = (t, t0) => t < t0 ? 0 : 1 + .1 * (1 - eo(seg(t, t0, t0 + .18)));
function tileAt(i, j, draw, k) { if (!k) return; pop.save(); pop.translate(i * TS, j * TS); pop.scale(k); draw(); pop.restore(); }

// ------------------------------------------------------------ shots
// S1: an empty sheet takes its first stamp: "7:00", then the ringing clock
function s1(t) {
  pop.begin({ x: 0, y: -60, zoom: lerp(1.08, 1.16, ss(seg(t, 0, 4.6))) }, { desk: null });
  pop.fill(rectPts(-2000, -2000, 4000, 4000), T.white);
  tileAt(0, .08, () => clock(0, INK.day, t > 1.4 && t < 4.4 ? t : 0), stampK(t, 1.4));
  headline('7:00', 0, -480, 300, seg(t, .3, 1.1), { ink: T.blue, drop: T.red });
}
// S2: push through the "0" into the boss portrait, asleep
function s2(t) {
  const u = seg(t, SH.s2, SH.s2 + .5);
  if (u < 1) {   // still pushing into the counter of the 0
    pop.begin({ x: pop.measure('7:00', { size: 300, font: FONT }) / 2 - pop.measure('0', { size: 300, font: FONT }) / 2, y: -480, zoom: Math.exp(lerp(Math.log(1.35), Math.log(9), ei(u))) }, { desk: null });
    pop.fill(rectPts(-3000, -3000, 6000, 6000), T.white);
    tileAt(0, .08, () => clock(0, INK.day, 0), 1);
    headline('7:00', 0, -480, 300, 1, { ink: T.blue, drop: T.red });
    return;
  }
  pop.begin({ x: 0, y: 20, zoom: lerp(1.75, 1.65, ss(seg(t, SH.s2 + .5, SH.s3))) }, { desk: null });
  boss('sleep', { ground: T.blue }, true);
}
// S3: pull back while the clock print is stamped again and again: nine snoozes, a ring of copies, faster and faster
const RING = [[0, 0], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const SNOOZE = RING.map((_, n) => SH.s3 + .25 + 4.4 * Math.pow(n / 8, .7));
function s3(t) {
  const u = ss(seg(t, SH.s3, SH.s3 + 3.5));
  pop.begin({ x: 0, y: 40, zoom: Math.exp(lerp(Math.log(1.6), Math.log(.52), u)) }, { desk: null });
  pop.fill(rectPts(-3000, -3000, 6000, 6000), T.white);
  RING.forEach(([i, j], n) => tileAt(i, j, () => clock(5 + n * 10, INK.day, 0), stampK(t, SNOOZE[n])));
  const cnt = SNOOZE.filter(x => t >= x).length;
  return cnt;
}
function s3overlay(t, cnt) {
  if (!cnt) return;
  slip(60, 200, 'เลื่อนปลุกครั้งที่', 56, seg(t, SNOOZE[0], SNOOZE[0] + .5), { id: 'snooze', rot: -.03 });
  // the count itself is a big printed numeral that restamps on every snooze (voiced: "เก้าครั้ง"), decorative for the reading check
  const k = stampK(t, SNOOZE[cnt - 1]);
  pop.save(); pop.translate(860, 270); pop.scale(k); pop.text(String(cnt), 14, 14, { size: 220, font: FONT, fill: T.blue }); pop.text(String(cnt), 0, 0, { size: 220, font: FONT, fill: T.yellow, outline: 11 }); pop.restore();
}
// S4: one tile flips to "late", then a wave flips the whole wall red
function s4(t) {
  pop.begin({ x: 0, y: 40, zoom: lerp(.52, .58, ss(seg(t, SH.s4, SH.s5))) }, { desk: null });
  pop.fill(rectPts(-3000, -3000, 6000, 6000), T.white);
  RING.forEach(([i, j], n) => {
    const tf = n === 0 ? 15.8 : 16.4 + Math.hypot(i, j) * .35, f = seg(t, tf, tf + .3), sx = Math.abs(Math.cos(f * Math.PI)) || .01, late = f > .5;
    pop.save(); pop.translate(i * TS, j * TS); pop.scale(sx, 1); clock(late ? 90 : 5 + n * 10, late ? INK.late : INK.day, late && t < 18 ? t : 0); pop.restore();
  });
}
// S5: the boss portrait, late (red ground, shocked), then smug with the plan
function s5(t) {
  pop.begin({ x: 0, y: 20, zoom: lerp(1.6, 1.72, ss(seg(t, SH.s5, SH.s6))) }, { desk: null });
  boss(t < 21.6 ? 'shock' : 'smug', { ground: T.red }, true);
}
// S6: a lateral track along a wall of 100 alarm clocks, ending on the one tile that is the boss, asleep
const BX = 7, BY = 0;   // the boss tile in the 10×10 wall (columns -2..7)
function s6(t) {
  const u = eio(seg(t, SH.s6 + .2, 26.5)), z = lerp(.62, .3, ss(seg(t, 28.0, 29.8)));
  pop.begin({ x: lerp(-2 * TS, BX * TS, u), y: lerp(0, 0, u), zoom: z }, { desk: null });
  pop.fill(rectPts(-12000, -12000, 24000, 24000), T.white);
  for (let j = -9; j <= 9; j++) for (let i = -4; i <= 12; i++) {
    const ta = SH.s6 + .05 + Math.hypot(i + 2, j) * .035;
    tileAt(i, j, () => (i === BX && j === BY) ? boss('sleep', { ground: T.yellow }) : clock((i * 7 + j * 13 + 70) % 60, INK.wall, 0), stampK(t, (i === BX && j === BY) ? 26.75 : ta));
  }
}
// ------------------------------------------------------------ the frame
const screen = fn => { pop.save(); [pop.P, pop.L, pop.S].forEach(c => c.setTransform(1, 0, 0, 1, 0, 0)); fn(); pop.restore(); };
window.render = t => {
  let cnt = 0;
  if (t < SH.s2) s1(t); else if (t < SH.s3) s2(t); else if (t < SH.s4) cnt = s3(t); else if (t < SH.s5) s4(t); else if (t < SH.s6) s5(t); else s6(t);
  // labels, headlines and subtitles go into the same plates, in screen space
  screen(() => {
    if (t >= SH.s2 + .5 && t < SH.s3) slip(60, 200, 'บอสกดเลื่อนปลุก', 58, seg(t, 5.4, 5.9), { id: 'snooze1' });
    if (t >= SH.s3 && t < SH.s4) s3overlay(t, cnt);
    if (t >= SH.s4 && t < SH.s5) { headline('8:30', W / 2, 330, 260, seg(t, 15.9, 16.6), { ink: T.yellow, drop: T.blue }); slip(60, 1240, 'สาย 90 นาที!', 56, seg(t, 18.0, 18.5), { id: 'late', ink: T.blue }); }
    if (t >= SH.s5 && t < SH.s6) { headline('สาย!', W / 2, 330, 240, seg(t, SH.s5 + .1, SH.s5 + .7), { ink: T.yellow, drop: T.blue }); slip(60, 1330, 'ซื้อนาฬิกาปลุก +100', 52, seg(t, 21.6, 22.1), { id: 'buy', ink: T.blue }); }
    if (t >= 26.95) slip(W / 2, 220, 'บอสหมู 1 : 0 นาฬิกาปลุก', 60, seg(t, 26.95, 27.45), { id: 'end', ink: T.yellow, align: 'center' });
    if (Q.get('nosubs') !== '1') subtitle(t);
  });
  pop.present({ cell: 5.6 });
};
window.TEXTS = () => pop.reads.filter(r => !r.id.startsWith('sub:'));
window.READY = true;

// events
ev(.3, 'stamp'); ev(1.4, 'stamp'); ev(1.5, 'bell', { dur: 2.9 });
ev(SH.s2, 'whoosh'); ev(5.4, 'slip');
SNOOZE.forEach((x, n) => { ev(x, 'stamp', { v: .7 }); ev(x, 'marimba', { n }); });
ev(15.2, 'silence', { dur: .45 }); ev(15.8, 'flick'); RING.forEach(([i, j], n) => { if (n) ev(16.4 + Math.hypot(i, j) * .35, 'flick', { v: .6 }); }); ev(16.4, 'bell', { dur: 1.6 }); ev(15.9, 'stamp'); ev(18.0, 'slip');
ev(SH.s5, 'stamp'); ev(21.6, 'slip'); ev(SH.s6, 'whoosh');
for (let k = 0; k < 12; k++) ev(SH.s6 + .05 + k * .05, 'stamp', { v: .35 }); ev(26.75, 'stamp', { v: 1 }); ev(26.95, 'slip'); ev(28.0, 'snore', { dur: 1.6 });
[[0, 4.6, 'F6', 'groove'], [4.6, 8.6, 'Bb6', 'lazy'], [8.6, 15.2, 'F6', 'groove'], [15.65, 20.4, 'Dm7', 'tense'], [20.4, 24.8, 'C9', 'groove'], [24.8, 29.2, 'F6', 'party']].forEach(([a, b, c, st]) => ev(a, 'mus', { t1: b, chord: c, style: st }));
ev(1.4, 'hit', { chord: 'F69' }); ev(15.8, 'hit', { chord: 'clu2' }); ev(21.6, 'hit', { chord: 'C69' }); ev(29.2, 'button');
EV.sort((a, b) => a.t - b.t); window.EV = EV;
