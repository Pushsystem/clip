// บอสหมู ซีซั่น 2 ตอนที่ 8 (ตอนจบ): เข้านอน — "one quick look" at the phone until 2 a.m., then five alarms. Facts: screens before bed, a dark, quiet, cool bedroom.
import { film, seg, ss, eio, eo, ei, back, lerp, clamp, TAU, A } from './common/core.js';
const { cut, box, sign, cloud, bangCard, star, drop, page, wallpaper, tiles, wood, rug, sky, PW, PH, txt, rr, sh, blob, crescent, shade, LW, LW2, INK } = A;

const VO = { v1: 0.6, v2: 3.51, v3: 5.6, v4: 7.4, v5: 10.27, v6: 12.58, v7: 15.07, v8: 17.7, v9: 19.89, v10: 21.86, v11: 24.85 };
const DUR = 30, OPEN = [.4, 2.0], TURN = [16.5, 18.1], CLOSE = [26.9, 28.4], FOLD2 = 26.4;
const PHONE = 3.6, LATE = 5.6, OFF = 15.0, SET = 15.6, RING = 17.9, JUMP = 19.8;

const bed = () => cut(.15, .05, (x, W, H) => { rr(x, 0, H * .05, W * .12, H * .95, 10); sh(x, '#8a5a3a', LW2); rr(x, W * .05, H * .25, W * .95, H * .75, 14); sh(x, '#7aa7e0', LW2); for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(W * (.2 + i * .14), H * (.5 + (i % 2) * .2), 9, 0, TAU); x.fillStyle = '#fffaf0'; x.fill(); } x.beginPath(); x.moveTo(W * .05, H * .42); x.lineTo(W, H * .42); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(); }, { ppm: 7000, pad: 20 });
const phone = () => cut(.014, .024, (x, W, H) => { x.save(); x.shadowColor = '#9fe0ff'; x.shadowBlur = 40; rr(x, 0, 0, W, H, 10); sh(x, '#2b2f3a', LW2); x.restore(); rr(x, W * .12, H * .08, W * .76, H * .84, 6); x.fillStyle = '#bff0ff'; x.fill(); for (let i = 0; i < 3; i++) { rr(x, W * .2, H * (.15 + i * .25), W * .6, H * .18, 4); x.fillStyle = ['#ff8fb1', '#ffd21f', '#7ad36a'][i]; x.fill(); } }, { ppm: 9000, ay: .5, border: 8 });
const glow = () => cut(.06, .06, (x, W, H) => { const g = x.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2); g.addColorStop(0, 'rgba(160,225,255,.55)'); g.addColorStop(1, 'rgba(160,225,255,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }, { ppm: 6000, ay: .5, border: 0 });
const clockCard = s => cut(.06, .028, (x, W, H) => { rr(x, 0, 0, W, H, 12); sh(x, '#1d2230', LW2); txt(x, s, W / 2, H * .55, H * .62, s === '02:00' ? '#ff4b3a' : '#7ad36a', 700); }, { ppm: 8000, ay: .5 });
const alarm = col => cut(.03, .034, (x, W, H) => { for (const s of [-1, 1]) { x.beginPath(); x.arc(W / 2 + s * W * .3, H * .18, W * .15, Math.PI, 0); sh(x, '#ffd21f', 4); x.beginPath(); x.moveTo(W / 2 + s * W * .25, H * .9); x.lineTo(W / 2 + s * W * .35, H); x.lineWidth = 6; x.strokeStyle = INK; x.stroke(); } x.beginPath(); x.arc(W / 2, H * .55, W * .4, 0, TAU); sh(x, col, LW2); x.beginPath(); x.arc(W / 2, H * .55, W * .3, 0, TAU); sh(x, '#fffaf0', 4); x.beginPath(); x.moveTo(W / 2, H * .55); x.lineTo(W / 2, H * .35); x.moveTo(W / 2, H * .55); x.lineTo(W * .64, H * .6); x.lineWidth = 5; x.stroke(); }, { ppm: 8000, ay: .5 });
const moonWin = () => box(.08, .09, '#26305a', { dx: 12, draw: (x, W, H) => { x.fillStyle = '#1b2244'; x.fillRect(W * .06, H * .06, W * .88, H * .88); x.beginPath(); x.arc(W * .62, H * .36, W * .18, 0, TAU); x.fillStyle = '#ffe9a8'; x.fill(); x.beginPath(); x.arc(W * .7, H * .3, W * .16, 0, TAU); x.fillStyle = '#1b2244'; x.fill(); for (const [a, b] of [[.2, .2], [.3, .62], [.8, .75], [.15, .8]]) { x.beginPath(); x.arc(W * a, H * b, 5, 0, TAU); x.fillStyle = '#fff'; x.fill(); } x.fillStyle = '#c9b8a0'; x.fillRect(W * .48, H * .06, 10, H * .88); x.fillRect(W * .06, H * .48, W * .88, 10); } });
const sunWin = () => box(.08, .09, '#bfe6ff', { dx: 12, draw: (x, W, H) => { x.fillStyle = '#cdeeff'; x.fillRect(W * .06, H * .06, W * .88, H * .88); x.beginPath(); x.arc(W * .32, H * .32, W * .16, 0, TAU); sh(x, '#ffd21f', 5); x.fillStyle = '#e0e8ee'; x.fillRect(W * .48, H * .06, 10, H * .88); x.fillRect(W * .06, H * .48, W * .88, 10); } });
const zzz = () => cut(.03, .03, (x, W, H) => { txt(x, 'Z', W * .3, H * .7, H * .4, '#fffaf0', 700); txt(x, 'z', W * .7, H * .3, H * .3, '#fffaf0', 700); }, { ppm: 7000, ay: .5, border: 6 });

const CL = ['#e8413a', '#3fa7d6', '#ffd21f', '#7ad36a', '#ff8fb1'];
let R = {};
await film({
  ep: 8, title: 'เข้านอน', cloth: '#2c3566', coverPose: { pose: 'hold', mood: 'sleepy', outfit: 'pj' },
  FACTS: [[7.4, 12.3, 'ใช้มือถือก่อนนอน ทำให้หลับยากขึ้น วางจอก่อนนอน 30-60 นาที'], [12.58, 16.4, 'ห้องนอนที่ดี ควรมืด เงียบ และเย็นสบาย']],
  VO, DUR, OPEN, TURN, RISE: { 1: 1.6, 2: TURN[1] - .5 }, FOLD: { 1: TURN[0] - .1, 2: FOLD2 },
  bookOpen: t => Math.PI / 2 * eio(seg(t, OPEN[0], OPEN[1])) * (1 - eio(seg(t, CLOSE[0], CLOSE[1]))),
  pages: () => ({
    sky1: page(x => wallpaper(x, '#3a4475', 'rgba(255,255,255,.08)', 20)),
    ground1: page(x => { wood(x, '#6d5440'); rug(x, 0, .19, 600, 200, '#4d5fa0', '#3a4a85'); }),
    sky2: page(x => wallpaper(x, '#fff1c9', 'rgba(255,255,255,.4)', 20)),
    ground2: page(x => { wood(x, '#d9a86e'); rug(x, 0, .19, 600, 200, '#ffb6c9', '#e88aa3'); }),
  }),
  async build(c) {
    const { S, K, pop, makeBoss, THREE, cutMesh } = c;
    const grp = (item, x, y, z, P = S) => { const g = new THREE.Group(); g.add(cutMesh(item)); g.position.set(x, y, z); P.add(g); return g; };
    R.win = pop(K, moonWin(), .1, .1, .007, 1, { flat: true, d: .1 });
    R.c22 = pop(K, clockCard('22:00'), -.1, .19, .008, 1, { flat: true, d: .2 });
    R.c02 = grp(clockCard('02:00'), -.1, .19, .0085, K);
    R.boss = makeBoss(S);
    R.bed = pop(S, bed(), .0, 0, .16, 1, { d: .3 });
    R.glow = grp(glow(), 0, 0, .165);
    R.phone = grp(phone(), 0, 0, .168);
    R.zzz = grp(zzz(), 0, 0, .17);
    R.set = CL.map((col, i) => grp(alarm(col), 0, 0, .17));
    R.dark = grp(cut(.5, .5, (x, W, H) => { x.fillStyle = 'rgba(10,14,35,.55)'; x.fillRect(0, 0, W, H); }, { ppm: 1500, border: 0 }), 0, .12, .2);
    // spread 2 — morning
    R.sun = pop(K, sunWin(), .1, .1, .007, 2, { flat: true, d: .1 });
    R.bed2 = pop(S, bed(), .0, 0, .16, 2, { d: .3 });
    R.alarms = CL.map((col, i) => pop(S, alarm(col), -.12 + i * .06, .0, .175, 2, { d: .35 + i * .07 }));
    R.stars = [0, 1, 2, 3, 4].map(() => grp(star(.008), 0, 0, .18));
  },
  update(t, c) {
    if (t > TURN[0] + .3 && t < TURN[1] - .5) R.boss.set({ vis: false });
    const B = R.boss, in1 = t < TURN[0] + .3, in2 = t > TURN[1] - .5, rt = t, kbed = R.bed.k ?? 0;
    const late = t > LATE; R.c22.g.visible = in1 && !late; R.c02.visible = in1 && late && (R.c22.k ?? 0) > .9; R.c02.rotation.z = late && t < 7 ? Math.sin(rt * 30) * .06 * (1 - seg(t, LATE, 7)) : 0;
    const onPh = t > PHONE && t < OFF, kph = back(seg(t, PHONE, PHONE + .3), 2) * (1 - seg(t, OFF - .2, OFF));
    R.phone.visible = in1 && kph > .01; R.phone.scale.setScalar(Math.max(kph, .001)); R.phone.position.set(.03, .085 + Math.sin(rt * 2) * .002, .168); R.phone.rotation.z = -.2;
    R.glow.visible = R.phone.visible; R.glow.position.set(.0, .09, .165); R.glow.scale.setScalar(Math.max(kph, .001) * (1 + .05 * Math.sin(rt * 7)));
    const kd = seg(t, OFF, OFF + .3); R.dark.visible = false; R.dark.traverse(o => { if (o.material) { o.material.transparent = true; o.material.opacity = kd * .9; } });
    R.set.forEach((g, i) => { const t0 = SET + i * .15, k = back(seg(t, t0, t0 + .25), 2); g.visible = in1 && t > t0 && t < TURN[0]; g.scale.setScalar(Math.max(k, .001)); g.position.set(.03 + i * .022, .065 + (i % 2) * .012, .17 + i * .001); g.rotation.z = (i - 2) * .15; });
    const kz = seg(t, OFF + .4, TURN[0]); R.zzz.visible = in1 && kz > 0; R.zzz.position.set(.05, .14 + kz * .02, .17); R.zzz.scale.setScalar(.6 + kz * .5); R.zzz.rotation.z = Math.sin(rt * 3) * .2;
    if (in1) {
      const walking = t > 2.0 && t < 2.8, inBed = t > 2.8;
      const pose = walking ? 'walk' : t > PHONE && t < OFF ? 'hold' : 'stand';
      const mood = !inBed ? 'sleepy' : t < LATE ? 'happy' : t < 7.3 ? 'shock' : t < OFF ? 'tired' : 'sleep';
      B.set({ vis: t > 1.9 && kbed > .3, outfit: 'pj', x: inBed ? lerp(-.12, -.03, eio(seg(t, 2.8, 3.3))) : lerp(-.2, -.12, eio(seg(t, 2.0, 2.8))), y: inBed ? -.014 * eio(seg(t, 2.8, 3.3)) + (t > LATE && t < 6.6 ? Math.abs(Math.sin(rt * 14)) * .004 : 0) : 0, z: .145, pose, mood, walk: walking ? rt * 10 : null, rx: -(Math.PI / 2) * (1 - kbed) });
    }
    // --- spread 2: five alarms ring together
    R.alarms.forEach((a, i) => { const ring = t > RING && t < JUMP + 1.2; a.g.position.x = -.12 + i * .06 + (ring ? Math.sin(rt * 40 + i) * .003 : 0); a.g.rotation.z = ring ? Math.sin(rt * 35 + i * 2) * .18 : 0; a.g.position.y = ring ? Math.abs(Math.sin(rt * 30 + i)) * .004 : 0; });
    if (in2) {
      const kB = back(seg(t, TURN[1] - .2, TURN[1] + .3), 1.7), kf = ss(seg(t, FOLD2, FOLD2 + .5)), up = eo(seg(t, JUMP, JUMP + .4));
      const pose = t < JUMP ? 'stand' : t < 21.8 ? 'cheer' : t < 24.8 ? (Math.sin(rt * 5) > 0 ? 'cheer' : 'hold') : (Math.sin(rt * 6) > 0 ? 'point' : 'hold');
      const mood = t < RING ? 'sleep' : t < JUMP ? 'shock' : 'happy';
      const jy = t < JUMP ? -.014 + (t > RING ? Math.abs(Math.sin(rt * 20)) * .003 : 0) : lerp(-.014, .0, up) + (t < 24.8 ? Math.abs(Math.sin(rt * 5)) * .008 * up : 0);
      B.set({ vis: true, outfit: t < JUMP ? 'pj' : undefined, x: t < JUMP ? -.03 : lerp(-.03, .0, up), y: jy, z: t < JUMP ? .145 : lerp(.145, .18, up), pose, mood, rx: -(Math.PI / 2) * Math.max(1 - kB, kf) });
    }
    R.stars.forEach((g, i) => { const u = seg(t, JUMP + i * .08, JUMP + .9 + i * .08); g.visible = in2 && u > 0 && u < 1; const a = i * 1.3 + .3; g.position.set(Math.cos(a) * .06 * eo(u), .07 + Math.sin(a) * .06 * eo(u), .19); g.scale.setScalar(Math.max(.001, Math.sin(u * Math.PI))); g.rotation.z = u * 3; });
  },
  SHOTS: [
    [0, [[0, [0, 1.15, .62, 0, 0, .16, 1.0]], [1.6, [0, .7, .82, 0, .03, .14, 1.2]], [2.9, [-.03, .13, .62, -.03, .09, .14, 1.5]]]],
    [2.9, [[2.9, [-.03, .13, .62, -.03, .09, .14, 1.5]], [5.5, [-.02, .13, .56, -.02, .1, .14, 1.6]]]],
    [5.5, [[5.5, [-.05, .14, .54, -.05, .11, .13, 1.6]], [7.3, [-.05, .14, .52, -.05, .11, .13, 1.6]]]],
    [7.3, [[7.3, [-.01, .13, .62, -.01, .09, .13, 1.5]], [15.0, [-.01, .13, .58, -.01, .09, .13, 1.5]]]],
    [15.0, [[15.0, [-.04, .12, .58, -.04, .08, .13, 1.55]], [16.5, [-.04, .12, .56, -.04, .08, .13, 1.55]]]],
    [16.5, [[16.5, [.24, .26, .58, 0, .08, .12, 1.4]], [18.1, [.12, .22, .62, 0, .08, .12, 1.4]]]],
    [18.1, [[18.1, [.0, .1, .66, .0, .055, .14, 1.45]], [19.8, [.0, .1, .64, .0, .055, .14, 1.45]]]],
    [19.8, [[19.8, [.0, .11, .62, .0, .07, .14, 1.5]], [24.8, [.0, .11, .6, .0, .07, .14, 1.5]]]],
    [24.8, [[24.8, [.0, .14, .62, .0, .09, .13, 1.5]], [26.4, [.0, .3, .72, 0, .06, .13, 1.3]], [28.4, [0, 1.05, .66, 0, 0, .16, 1.0]], [30, [0, 1.05, .66, 0, 0, .16, 1.0]]]],
  ],
  BUB: [[3.7, 5.5, 'แป๊บเดียวน่า...', () => toHead()], [21.9, 24.6, 'แล้วเจอกันนะ!', () => toHead()]],
  ACT: [[LATE + .05, 7.2, 'ตีสอง!', 260, 200, ['#bfe6ff', '#3fa7d6']], [RING + .05, 19.7, 'กริ๊งงง!!', 250, 180, ['#ffd21f', '#e8413a']]],
  events(ev) {
    for (let t = 2.0; t < 2.8; t += .3) ev(t, 'squeak', { v: .2 });
    ev(2.9, 'flop'); ev(PHONE, 'pop'); for (let t = 3.9; t < 5.4; t += .5) ev(t, 'click', { v: .3 });
    ev(LATE, 'bang'); ev(LATE + .05, 'hit', { chord: 'clu2' });
    ev(OFF, 'click'); for (let i = 0; i < 5; i++) ev(SET + i * .15, 'pop', { v: .4 });
    ev(TURN[1] + .1, 'glock', { n: 2 });
    for (let t = RING; t < JUMP + 1.1; t += .12) ev(t, 'click', { v: .35 });
    ev(RING, 'bang'); ev(JUMP, 'boing'); ev(JUMP + .1, 'sparkle');
    ev(CLOSE[0] + 1.2, 'flop');
    [[0, 2.9, 'F6', 'toy'], [2.9, 5.5, 'Bb6', 'lazy'], [5.6, 16.4, 'Dm7', 'lazy'], [18.1, 21.8, 'C9', 'party'], [21.8, 28.6, 'F6', 'groove']].forEach(([a, b, ch, st]) => ev(a, 'mus', { t1: b, chord: ch, style: st }));
    ev(28.7, 'button');
  },
});
function toHead() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, 0, A.BOSS.hm * 1.02, 0); }
