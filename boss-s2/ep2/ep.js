// บอสหมู ซีซั่น 2 ตอนที่ 2: เดินทางไปทำงาน — a luxury car, a kilometre of traffic, the boss runs; page turn: the office is shut, it's Sunday.
import { film, seg, ss, eio, eo, ei, back, lerp, clamp, TAU, A } from './common/core.js';
import { makeCrit, WALK, walkKey } from './common/cast.js';
const { cut, box, sign, cloud, bangCard, star, drop, page, wallpaper, tiles, wood, rug, sky, PW, PH, txt, rr, sh, blob, crescent, shade, LW, LW2, INK } = A;

const VO = { v1: 0.6, v2: 2.51, v3: 4.81, v4: 6.32, v5: 8.39, v6: 12.82, v7: 15.23, v8: 17.84, v9: 22.16, v10: 23.92, v11: 25.04, v12: 26.28 };
const DUR = 30, OPEN = [.4, 2.0], TURN = [14.2, 16.4];
const DRIVE = [3.4, 5.4], JAM = 6.2, EXIT = [8.9, 9.4], RUN = [9.6, 13.9];
const ARRIVE = [15.9, 17.2], PUSH = [19.3, 20.8], CAL = 21.4;

// ---------------------------------------------------------------- props
const car = (col, driver, long = false) => cut(long ? .12 : .085, .045, (x, W, H) => {
  const body = () => { x.beginPath(); x.moveTo(W * .03, H * .82); x.lineTo(W * .03, H * .52); x.quadraticCurveTo(W * .05, H * .42, W * .16, H * .42); x.lineTo(W * (long ? .3 : .26), H * .42); x.lineTo(W * (long ? .38 : .36), H * .08); x.lineTo(W * (long ? .78 : .72), H * .08); x.lineTo(W * (long ? .86 : .84), H * .42); x.lineTo(W * .92, H * .44); x.quadraticCurveTo(W * .99, H * .48, W * .98, H * .82); x.closePath(); };
  crescent(x, body, shade(col), 0, 16, col); body(); sh(x, null, LW);
  x.beginPath(); x.moveTo(W * (long ? .41 : .39), H * .14); x.lineTo(W * (long ? .75 : .7), H * .14); x.lineTo(W * (long ? .81 : .79), H * .4); x.lineTo(W * (long ? .35 : .31), H * .4); x.closePath(); sh(x, '#bfe6ff', LW2);
  if (driver === 'boss') A.drawHead(x, W * (long ? .62 : .58), H * .3, H * .17, 'cool');
  else if (driver) { blob(x, W * .58, H * .3, H * .13, H * .12, .03, 3); sh(x, driver, LW2); x.beginPath(); for (const s of [-1, 1]) x.arc(W * .58 + s * H * .05, H * .28, 4, 0, TAU); x.fillStyle = INK; x.fill(); }
  rr(x, W * .9, H * .5, W * .06, H * .08, 4); sh(x, '#fff3b0', 4); rr(x, W * .03, H * .52, W * .04, H * .08, 4); sh(x, '#ff5a4a', 4);
  for (const cx of [.22, .78]) { x.beginPath(); x.arc(W * cx, H * .84, H * .16, 0, TAU); sh(x, '#2b2b2b', LW); x.beginPath(); x.arc(W * cx, H * .84, H * .07, 0, TAU); sh(x, '#c9c2b0', 4); }
  if (long) { txt(x, 'BOSS', W * .2, H * .62, H * .14, '#7a5a10', 700); }
}, { ppm: 7000 });
const tlight = () => cut(.02, .08, (x, W, H) => { rr(x, W * .4, H * .4, W * .2, H * .6, 4); sh(x, '#3a3f4a', LW2); rr(x, 0, 0, W, H * .45, 12); sh(x, '#2f3540', LW); for (const [i, c] of [[0, '#ff4b3a'], [1, '#5a4a2a'], [2, '#2a4a2a']]) { x.beginPath(); x.arc(W / 2, H * (.08 + i * .13), W * .3, 0, TAU); sh(x, c, 4); } }, { ppm: 7000 });
const tower = (col, h, n) => box(.07, h, col, { dy: 0, dx: 18, draw: (x, W, H) => { for (let i = 0; i < 3; i++) for (let j = 0; j < n; j++) { rr(x, W * (.12 + i * .28), H * (.06 + j / n * .9), W * .2, H * .5 / n, 4); x.fillStyle = (i + j) % 3 ? 'rgba(255,255,255,.55)' : 'rgba(255,230,140,.8)'; x.fill(); } } });
const office = () => box(.26, .2, '#d6dde6', { dx: 0, dy: 16, draw: (x, W, H) => { rr(x, W * .25, H * .06, W * .5, H * .16, 10); sh(x, '#2f3550', LW2); txt(x, 'บอสกรุ๊ป', W / 2, H * .145, H * .1, '#f2c23a', 700); for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { if (i > 1 && i < 4) continue; rr(x, W * (.06 + i * .155), H * (.3 + j * .25), W * .11, H * .18, 6); sh(x, '#9fd0ea', 4); } } });
const door = () => cut(.09, .1, (x, W, H) => { rr(x, 0, 0, W, H, 8); sh(x, '#5a6478', LW); for (const s of [0, 1]) { rr(x, W * (.06 + s * .47), H * .06, W * .41, H * .92, 6); sh(x, '#bfe6ff', LW2); } for (const s of [-1, 1]) { rr(x, W * .5 + s * W * .06 - 4, H * .45, 8, H * .14, 4); sh(x, '#c9c2b0', 3); } }, { ppm: 7000 });
const closed = () => cut(.04, .02, (x, W, H) => { x.beginPath(); x.moveTo(W * .2, 0); x.lineTo(W / 2, -H * .3); x.lineTo(W * .8, 0); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(); rr(x, 0, 0, W, H, 8); sh(x, '#ff5a4a', LW2); txt(x, 'ปิด', W / 2, H * .55, H * .62, '#fffaf0', 700); }, { ppm: 9000, ay: 0, border: 10, pad: 40 });
const calendar = () => cut(.07, .07, (x, W, H) => { rr(x, 0, 0, W, H, 14); sh(x, '#fffaf0', LW); rr(x, 0, 0, W, H * .3, 14); sh(x, '#e8413a', LW); txt(x, 'วันนี้', W / 2, H * .16, H * .15, '#fffaf0', 700); txt(x, 'อาทิตย์', W / 2, H * .55, H * .21, '#e8413a', 700); txt(x, 'วันหยุด', W / 2, H * .82, H * .12, INK, 600); for (const s of [.3, .7]) { x.beginPath(); x.arc(W * s, H * .02, 9, 0, TAU); sh(x, '#9aa3ad', 3); } }, { ppm: 7000, ay: .5 });

let R = {};
await film({
  ep: 2, title: 'ไปทำงาน', cloth: '#2c6e8f', coverPose: { pose: 'run', mood: 'tired' },
  WARP: [[0, 0], [2, 2], [3.4, 2.5], [6.2, 4.8], [8.9, 6.5], [13.9, 17.4], [14.2, 17.7], [16.4, 19.9], [17.2, 22.0], [19.3, 23.9], [21.4, 25.0], [23.4, 26.3], [30, 30]],
  FACTS: [[8.39, 12.88, "เดินหรือปั่นจักรยานไปทำงาน ได้ออกกำลัง + ลดมลพิษ"], [12.82, 17.91, "เหงื่อที่ระเหย ช่วยพาความร้อนออกจากร่างกาย"], [17.84, 22.23, "WHO แนะนำ: ขยับร่างกายอย่างน้อย 150 นาที/สัปดาห์"]],
  VO, DUR, OPEN, TURN, RISE: { 1: 1.6, 2: TURN[1] - .5 }, FOLD: { 1: TURN[0] - .1, 2: 1e9 },
  pages: () => ({
    sky1: page(x => { sky(x, '#9fd8f2', '#e6f4f8'); }),
    ground1: page(x => { x.fillStyle = '#6b707a'; x.fillRect(0, 0, PW, PH); x.fillStyle = '#c9c2b0'; x.fillRect(0, 0, PW, PH * .12); x.fillStyle = '#fffaf0'; for (let i = 0; i < 12; i++) x.fillRect(i * PW / 12 + 30, PH * .52, PW / 24, 14); }),
    sky2: page(x => { sky(x, '#bfe6f6', '#f4f0e0'); }),
    ground2: page(x => { tiles(x, '#e0d6c0', '#cfc3a8', 12); }),
  }),
  async build(c) {
    const { S, K, pop, makeBoss, THREE, cutMesh } = c;
    const grp = (item, x, y, z, P = S) => { const g = new THREE.Group(); g.add(cutMesh(item)); g.position.set(x, y, z); P.add(g); return g; };
    // spread 1 — the road into town
    R.tw = [['#e0b88a', .16, 5, -.16], ['#9fb8d6', .22, 7, -.07], ['#d6a0a8', .13, 4, .03], ['#a8cfa0', .19, 6, .12]].map(([c2, h, n, x], i) => pop(K, tower(c2, h, n), x, 0, .005, 1, { flat: true, d: .05 + i * .07 }));
    R.light = pop(S, tlight(), .19, 0, .05, 1, { d: .2 });
    R.back = [['#ff8a5a', '#f2b36a', -.15], ['#7ad36a', '#d9b48f', -.03], ['#3fa7d6', '#f4f0ea', .09]].map(([c2, d, x], i) => pop(S, car(c2, d), x, 0, .085, 1, { d: .3 + i * .1 }));
    R.front = [['#e8413a', '#a9784f', .03], ['#9a6fc0', '#ffd94a', .15]].map(([c2, d, x]) => pop(S, car(c2, d), x, 0, .15, 1, { manual: true }));
    R.boss_car = pop(S, car('#f2c23a', 'boss', true), -.12, 0, .15, 1, { manual: true });
    R.boss_car_empty = grp(car('#f2c23a', null, true), -.12, 0, .1505);
    R.honk = [0, 1, 2].map(() => grp(bangCard('!', '#ffd21f'), 0, 0, .17));
    R.sweat = [0, 1, 2].map(() => grp(drop(), 0, 0, .19));
    R.boss = makeBoss(S);
    // spread 2 — the office, shut
    R.office = pop(K, office(), 0, 0, .005, 2, { flat: true, d: .05 });
    R.door = pop(S, door(), .02, 0, .07, 2, { d: .2 });
    R.closed = grp(closed(), .02, .072, .075);
    R.cal = grp(calendar(), .075, .15, .16);
    R.guard = makeCrit(c, S, { kind: 'dog', body: '#3a4a6a', hat: '#2f3550' }, { ok: {}, sleepy: { mood: 'sleepy' } });
    R.guard.g.position.set(.14, 0, .09);
  },
  update(t, c) {
    const rt = c.rt;
    if (t > TURN[0] + .3 && t < TURN[1] - .5) R.boss.set({ vis: false });
    const B = R.boss, in1 = t < TURN[0] + .3, in2 = t > TURN[1] - .5, kc = R.back[0].k ?? 0;
    const fold1 = ss(seg(t, TURN[0] - .1, TURN[0] + .3));
    // boss car pops up and rolls into the queue; front cars pop ahead of it (the jam)
    const kb = back(seg(t, DRIVE[0], DRIVE[0] + .45), 1.8) * (1 - fold1), cx = lerp(-.17, -.11, eio(seg(t, DRIVE[0], DRIVE[1]))) + (t > DRIVE[0] && t < DRIVE[1] ? Math.sin(rt * 30) * .0006 : 0);
    const out = t > EXIT[0];
    R.boss_car.g.visible = in1 && kb > .01 && !out; R.boss_car.g.rotation.x = -(Math.PI / 2) * (1 - kb); R.boss_car.g.position.x = cx;
    R.boss_car_empty.visible = in1 && kb > .01 && out; R.boss_car_empty.rotation.x = R.boss_car.g.rotation.x; R.boss_car_empty.position.x = cx;
    R.front.forEach((r, i) => { const t0 = JAM + i * .25, k = back(seg(t, t0, t0 + .4), 2) * (1 - fold1); r.g.visible = in1 && k > .01; r.g.rotation.x = -(Math.PI / 2) * (1 - k); r.g.position.y = Math.abs(Math.sin(rt * 9 + i)) * .0012 * (t > JAM + 1 ? 1 : 0); });
    // honks: little "!" cards over the cars
    R.honk.forEach((g, i) => { const t0 = 6.9 + i * .45, k = back(seg(t, t0, t0 + .2), 2.4) * (1 - seg(t, t0 + .5, t0 + .65)); g.visible = in1 && k > .01; g.position.set([.03, .15, -.03][i], .06, .17); g.scale.setScalar(Math.max(k, .001) * .8); });
    // the boss: in the car, then out and running past the jam
    if (in1) {
      if (t < EXIT[0]) B.set({ vis: false });
      else {
        const ru = seg(t, RUN[0], RUN[1]), bx = t < RUN[0] ? lerp(-.12, -.1, seg(t, EXIT[0], EXIT[1])) : lerp(-.1, .15, ru);
        const kB = back(seg(t, EXIT[0], EXIT[1]), 2);
        B.set({ vis: true, x: bx, y: t > RUN[0] ? Math.abs(Math.sin(rt * 13)) * .006 : 0, z: .19, pose: t < RUN[0] ? 'point' : 'run', walk: t > RUN[0] ? rt * 24 : null, mood: t > 11.6 ? 'tired' : 'cool', s: Math.max(kB, .001), rx: -(Math.PI / 2) * fold1 });
      }
    }
    R.sweat.forEach((g, i) => { const u = ((rt * 1.8 + i / 3) % 1), bx = lerp(-.1, .15, seg(t, RUN[0], RUN[1])); g.visible = in1 && t > 11.4 && t < RUN[1]; g.position.set(bx - .02 - u * .03, .1 + (i - 1) * .012 - u * .01, .19); });
    // --- spread 2
    const kd = R.door.k ?? 0;
    const rattle = t > PUSH[0] && t < PUSH[1] ? Math.sin(rt * 40) * .004 : 0;
    R.door.g.position.x = .02 + rattle;
    R.closed.visible = in2 && kd > .95; R.closed.position.x = .02 + rattle; R.closed.rotation.z = Math.sin(rt * 3) * .08 + (rattle ? Math.sin(rt * 30) * .2 : 0);
    const kcal = back(seg(t, CAL, CAL + .4), 2.2); R.cal.visible = in2 && kcal > .01; R.cal.scale.setScalar(Math.max(kcal, .001)); R.cal.rotation.z = Math.sin(rt * 2) * .03;
    R.guard.g.visible = false;
    if (in2) {
      const kB = back(seg(t, TURN[1] - .2, TURN[1] + .3), 1.7);
      const au = seg(t, ARRIVE[0], ARRIVE[1]), bx = t < PUSH[0] - .4 ? lerp(-.22, -.05, eio(au)) : lerp(-.05, -.025, eio(seg(t, PUSH[0] - .4, PUSH[0])));
      const run = t < ARRIVE[1], cheer = t > ARRIVE[1] && t < PUSH[0] - .4;
      const pose = run ? 'run' : cheer ? (Math.sin(rt * 7) > 0 ? 'cheer' : 'stand') : t < PUSH[1] ? 'point' : t < CAL + .2 ? 'stand' : t > 23.2 ? 'stand' : 'cheer';
      const mood = t < PUSH[0] ? 'happy' : t < CAL ? 'cool' : t < 23.2 ? 'shock' : 'tired';
      B.set({ vis: true, x: bx, y: run ? Math.abs(Math.sin(rt * 13)) * .006 : cheer ? Math.abs(Math.sin(rt * 7)) * .006 : 0, z: .15, pose, walk: run ? rt * 24 : null, mood, rx: -(Math.PI / 2) * (1 - kB) });
    }
  },
  SHOTS: [
    [0, [[0, [0, 1.15, .62, 0, 0, .16, 1.0]], [1.6, [0, .7, .82, 0, .03, .14, 1.2]], [3.3, [-.07, .13, .66, -.07, .06, .12, 1.5]]]],
    [3.3, [[3.3, [-.07, .13, .66, -.07, .06, .12, 1.5]], [6.0, [-.06, .13, .62, -.06, .06, .12, 1.5]]]],
    [6.0, [[6.0, [.02, .17, .7, .02, .07, .1, 1.4]], [8.6, [.0, .16, .68, .0, .07, .1, 1.4]]]],
    [8.6, [[8.6, [-.08, .13, .6, -.08, .07, .14, 1.6]], [9.6, [-.07, .13, .6, -.07, .07, .14, 1.6]], [13.9, [.12, .13, .62, .12, .07, .14, 1.6]]]],
    [13.9, [[13.9, [.12, .13, .62, .12, .07, .14, 1.6]], [14.2, [.2, .24, .6, 0, .08, .12, 1.4]], [16.4, [.12, .22, .62, 0, .08, .12, 1.4]]]],
    [16.4, [[16.4, [-.04, .13, .6, -.04, .08, .1, 1.6]], [19.2, [-.02, .13, .55, -.02, .08, .1, 1.7]]]],
    [19.2, [[19.2, [.0, .12, .48, .0, .08, .1, 1.8]], [21.2, [.0, .12, .46, .0, .08, .1, 1.8]]]],
    [21.2, [[21.2, [.025, .14, .6, .025, .1, .1, 1.6]], [26.0, [.02, .14, .57, .02, .1, .1, 1.6]], [27.4, [.0, .16, .66, .0, .1, .1, 1.4]], [30, [0, .7, .85, 0, .05, .13, 1.2]]]],
  ],
  BUB: [[EXIT[0] + .1, 11.9, 'วิ่งเร็วกว่า!', () => toHead()], [23.4, 27.8, 'งั้น... วิ่งกลับบ้าน?', () => toSide()]],
  ACT: [[6.5, 8.3, 'รถติด!', 260, 190, ['#ffd21f', '#ff6a3a']]],
  events(ev) {
    ev(DRIVE[0], 'whir', { dur: 2 }); ev(DRIVE[1], 'squeak');
    [0, 1].forEach(i => ev(JAM + i * .25, 'pop')); for (let i = 0; i < 3; i++) { ev(6.9 + i * .45, 'beep'); ev(7.0 + i * .45, 'beep'); }
    ev(EXIT[0], 'click'); ev(EXIT[0] + .2, 'boing'); for (let t = RUN[0]; t < RUN[1]; t += .17) ev(t, 'thud', { v: .25 }); ev(RUN[0], 'whoosh');
    for (let t = ARRIVE[0]; t < ARRIVE[1]; t += .17) ev(t, 'thud', { v: .25 }); ev(ARRIVE[1], 'squeak');
    for (let t = PUSH[0]; t < PUSH[1]; t += .22) ev(t, 'thump'); ev(CAL, 'pop'); ev(CAL + .1, 'hit', { chord: 'clu2' }); ev(CAL + .15, 'bang');
    [[0, 3.3, 'F6', 'toy'], [3.3, 6.2, 'Bb6', 'groove'], [6.2, 8.8, 'Dm7', 'tense'], [8.8, 14.0, 'C9', 'party'], [16.0, 21.3, 'F6', 'groove'], [21.6, 29.0, 'Dm7', 'lazy']].forEach(([a, b, ch, st]) => ev(a, 'mus', { t1: b, chord: ch, style: st }));
    ev(29.3, 'button');
  },
});
function toSide() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, -.03, A.BOSS.hm * .85, 0); }
function toHead() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, 0, A.BOSS.hm * 1.02, 0); }
