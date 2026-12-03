// บอสหมู ซีซั่น 2 ตอนที่ 2: ลดน้ำหนัก — scale says 99, one minute on the treadmill, a donut reward, 101; page turn: a scale you set yourself.
import { film, seg, ss, eio, eo, ei, back, lerp, clamp, spring, TAU, A } from './common/core.js';
const { cut, box, sign, cloud, bangCard, star, drop, page, wallpaper, tiles, wood, rug, gx, gz, PW, PH, txt, rr, sh, blob, crescent, shade, LW, LW2, INK } = A;

const VO = { v1: 1.0, v2: 3.8, v3: 6.6, v4: 9.9, v5: 13.0, v6: 16.9, v7: 19.4, v8: 21.7 };
const DUR = 30, OPEN = [.4, 2.0], TURN = [14.3, 16.5];
const STEP1 = [3.0, 3.7], RUN = [6.0, 9.2], DONUT = [10.2, 12.4], STEP2 = [12.5, 13.1];
const SWAP = [21.0, 21.8], TWIST = [23.6, 25.0], CHEER = 25.2;

// ---------------------------------------------------------------- props
const digits = (n, col = '#3a2a24', bg = '#bfe9b0') => cut(.034, .016, (x, W, H) => { rr(x, 0, 0, W, H, 10); sh(x, bg, LW2); txt(x, String(n), W / 2, H * .54, H * .72, col, 700); }, { ppm: 9000, ay: .5, border: 8 });
const bigDigits = (n, col) => cut(.07, .03, (x, W, H) => { rr(x, 0, 0, W, H, 14); sh(x, '#1d2a24', LW); txt(x, String(n), W / 2, H * .56, H * .74, col, 700); }, { ppm: 8000, ay: .5, border: 10 });
const scale = (body = '#e9eef2', trim = '#8fa3b4', h = .125) => cut(.06, h, (x, W, H) => {
  rr(x, W * .02, H * .9, W * .96, H * .1, 12); sh(x, trim, LW2);                                   // platform
  rr(x, W * .44, H * .2, W * .12, H * .72, 8); sh(x, body, LW2);                                   // pole
  rr(x, W * .08, 0, W * .84, H * .24, 16); sh(x, body, LW); rr(x, W * .14, H * .03, W * .72, H * .17, 10); sh(x, '#1d2a24', LW2);
}, { ppm: 8000 });
const treadmill = () => cut(.11, .07, (x, W, H) => {
  x.beginPath(); x.moveTo(W * .78, H * .78); x.lineTo(W * .86, H * .05); x.lineWidth = 22; x.strokeStyle = INK; x.stroke(); x.lineWidth = 12; x.strokeStyle = '#9aa3ad'; x.stroke();
  rr(x, W * .72, 0, W * .26, H * .14, 10); sh(x, '#2f3540', LW2); x.fillStyle = '#ff5a4a'; x.beginPath(); x.arc(W * .8, H * .07, 8, 0, TAU); x.fill(); x.fillStyle = '#7ad36a'; x.fillRect(W * .85, H * .04, W * .1, H * .06);
  rr(x, 0, H * .78, W, H * .2, 22); sh(x, '#3a3f4a', LW); rr(x, W * .04, H * .8, W * .92, H * .08, 10); sh(x, '#20232a', 4);
}, { ppm: 7000 });
const dash = () => cut(.02, .003, (x, W, H) => { rr(x, 0, 0, W, H, H / 2); sh(x, '#fffaf0', 4); }, { ppm: 9000, ay: .5, border: 6 });
const donut = (ic = '#ff8fb1') => cut(.02, .014, (x, W, H) => { x.beginPath(); x.ellipse(W / 2, H / 2, W * .48, H * .46, 0, 0, TAU); sh(x, '#d9954e', LW2); x.beginPath(); x.ellipse(W / 2, H * .44, W * .4, H * .34, 0, 0, TAU); sh(x, ic, 4); x.beginPath(); x.ellipse(W / 2, H * .46, W * .12, H * .1, 0, 0, TAU); sh(x, '#d9954e', 4); for (let i = 0; i < 7; i++) { x.fillStyle = ['#fff', '#7ad3ff', '#ffe14a'][i % 3]; x.fillRect(W * (.2 + i * .09), H * (.25 + (i % 2) * .3), 8, 4); } }, { ppm: 9000, border: 10 });
const donutBox = () => box(.07, .02, '#ff8fb1', { dy: 10, draw: (x, W, H) => { txt(x, 'โดนัท', W / 2, H * .55, H * .5, '#fffaf0', 700); } });
const bench = () => box(.05, .025, '#5a6b8c', { dx: 10 });
const dumbbell = () => cut(.034, .012, (x, W, H) => { rr(x, W * .1, H * .4, W * .8, H * .2, 4); sh(x, '#9aa3ad', 4); for (const cx of [.12, .88]) { rr(x, W * (cx - .1), 0, W * .2, H, 8); sh(x, '#3a3f4a', LW2); } }, { ppm: 9000, border: 8 });
const mirror = () => box(.06, .1, '#d9eef7', { dx: 0, dy: 12, draw: (x, W, H) => { x.fillStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.moveTo(W * .2, H * .1); x.lineTo(W * .4, H * .1); x.lineTo(W * .15, H * .6); x.lineTo(W * .1, H * .4); x.fill(); } });
const giftBox = () => box(.06, .045, '#3fa7d6', { dy: 10, draw: (x, W, H) => { x.fillStyle = '#ffd21f'; x.fillRect(W * .44, 0, W * .12, H); x.fillRect(0, H * .4, W, H * .14); } });
const dial = () => cut(.018, .018, (x, W, H) => { x.beginPath(); x.arc(W / 2, H / 2, W * .48, 0, TAU); sh(x, '#ffd21f', LW); rr(x, W * .44, H * .06, W * .12, H * .46, 4); sh(x, '#d8423a', LW2); }, { ppm: 9000, ay: .5, border: 10 });

const ROLL1 = [0, 18, 42, 63, 80, 91, 97, 99];
const ROLL2 = [101, 97, 90, 82, 74, 67, 62, 59];
const SPIN2 = [99, 100, 101];

let R = {};
await film({
  ep: 2, title: 'ลดน้ำหนัก', cloth: '#2c6e8f', coverPose: { pose: 'run', mood: 'tired' },
  VO, DUR, OPEN, TURN, RISE: { 1: 1.6, 2: TURN[1] - .5 }, FOLD: { 1: TURN[0] - .1, 2: 1e9 },
  pages: () => ({
    sky1: page(x => { wallpaper(x, '#cfe6f2', 'rgba(255,255,255,.35)', 18); x.fillStyle = '#ff8a5a'; x.fillRect(0, PH * .62, PW, PH * .06); }),
    ground1: page(x => { tiles(x, '#c7cdd6', '#b6bdc8', 10); rug(x, 0, .2, 760, 180, '#4f6fb0', '#3a548a'); }),
    sky2: page(x => wallpaper(x, '#ffe2a8', 'rgba(255,255,255,.3)', 20, (x, px, py) => { x.fillStyle = 'rgba(255,140,90,.35)'; x.beginPath(); x.arc(px, py, 8, 0, TAU); x.fill(); })),
    ground2: page(x => { wood(x, '#d9a86e'); rug(x, 0, .19, 640, 210, '#9ad3c0', '#6fb39d'); }),
  }),
  async build(c) {
    const { S, K, pop, makeBoss, THREE, cutMesh } = c;
    const grp = (item, x, y, z, P = S) => { const g = new THREE.Group(); g.add(cutMesh(item)); g.position.set(x, y, z); P.add(g); return g; };
    // spread 1 — the gym
    R.banner = pop(K, sign(.12, .026, 'ฟิตเนสบอส', { col: '#ff8a5a', shade: '#d8663a', ink: '#fffaf0' }), 0, .25, .006, 1, { flat: true, d: .1 });
    R.poster = pop(K, sign(.05, .03, 'สู้ ๆ!', { col: '#fffaf0', shade: '#e0d6c0' }), .135, .17, .006, 1, { flat: true, d: .2 });
    R.mirror = pop(K, mirror(), -.15, .02, .006, 1, { flat: true, d: .15 });
    R.bench = pop(S, bench(), -.15, 0, .06, 1, { d: .3 });
    R.db = grp(dumbbell(), -.15, .025, .062);
    R.scale = pop(S, scale(), -.065, 0, .1, 1, { d: .3 });
    R.tm = pop(S, treadmill(), .06, 0, .11, 1, { d: .4 });
    R.d1 = ROLL1.map(n => grp(digits(n), -.065, .1135, .102));
    R.d1b = SPIN2.map(n => grp(digits(n, '#b8231a'), -.065, .1135, .1022));
    R.dash = [0, 1, 2].map(() => grp(dash(), 0, .009, .145));
    R.sweat = [0, 1, 2].map(() => grp(drop(), 0, 0, .15));
    R.dbox = pop(S, donutBox(), .02, 0, .16, 1, { manual: true });
    R.donuts = ['#ff8fb1', '#7a4a2a', '#ffe14a'].map(c => grp(donut(c), 0, 0, .163));
    R.boss = makeBoss(S);
    R.bang = grp(bangCard(), 0, 0, .17);
    // spread 2 — the boss's living room, the new scale
    R.win = pop(K, box(.08, .07, '#bfe6ff', { dy: 10, draw: (x, W, H) => { x.fillStyle = '#fffaf0'; x.fillRect(W * .47, 0, W * .06, H); x.fillRect(0, H * .47, W, H * .06); } }), -.12, .14, .005, 2, { flat: true, d: .05 });
    R.old = pop(S, scale('#e9eef2', '#8fa3b4', .15), -.02, 0, .1, 2, { d: .1 });
    R.big101 = grp(bigDigits(101, '#ff5a4a'), -.02, .136, .103);
    R.gift = pop(S, giftBox(), .11, 0, .13, 2, { manual: true });
    R.neu = pop(S, scale('#ffd96a', '#d8a23a', .15), -.02, 0, .1, 2, { manual: true });
    R.tag = grp(sign(.05, .014, 'ตั้งเองได้', { col: '#fffaf0', shade: '#e0d6c0' }), .06, .1, .106);
    R.dial = grp(dial(), .022, .128, .104);
    R.d2 = ROLL2.map(n => grp(bigDigits(n, n === 59 ? '#7ad36a' : '#ffd21f'), -.02, .136, .104));
    R.stars = [0, 1, 2, 3, 4].map(i => grp(star(.009, ['#ffd21f', '#ff8fb1', '#7ad3ff'][i % 3]), -.1 + i * .05, .21 + (i % 2) * .02, .012, K));
  },
  update(t, c) {
    if (t > TURN[0] + .3 && t < TURN[1] - .5) R.boss.set({ vis: false });
    const B = R.boss, k1 = R.scale.k ?? 0, kt = R.tm.k ?? 0, in1 = t < TURN[0] + .3, in2 = t > TURN[1] - .5;
    // scale display — rolls to 99, later spins
    const r1 = Math.min(ROLL1.length - 1, Math.floor(eo(seg(t, STEP1[1] + .2, 5.4)) * (ROLL1.length - 1) + .001));
    const spinning = t > STEP2[1];
    R.d1.forEach((g, i) => g.visible = in1 && k1 > .9 && !spinning && (t < STEP1[1] + .2 ? i === 0 : i === r1));
    const s2 = t < 13.9 ? Math.floor(t * 12) % 3 : 2;
    R.d1b.forEach((g, i) => g.visible = in1 && spinning && i === s2);
    R.db.visible = in1 && (R.bench.k ?? 0) > .9; R.db.position.y = .025 + Math.max(0, Math.sin(t * 3)) * .0;
    // where is the boss?
    let bx = -.065, by = .0, pose = 'stand', mood = 'cool', walk = null;
    if (t < STEP1[0]) { bx = lerp(-.2, -.065, eio(seg(t, 2.2, STEP1[0]))); pose = t > 2.2 ? 'walk' : 'stand'; walk = (bx + .2) / .018 * Math.PI; }
    else if (t < STEP1[1]) { const u = seg(t, STEP1[0], STEP1[1]); by = Math.sin(u * Math.PI) * .012 + u * .006; }
    else if (t < 5.6) { by = .006; mood = t > 5.0 ? 'shock' : 'cool'; }
    else if (t < RUN[0]) { const u = eio(seg(t, 5.6, RUN[0])); bx = lerp(-.065, .045, u); by = .006 + Math.sin(u * Math.PI) * .02 + u * .004; pose = 'cheer'; }
    else if (t < RUN[1]) { bx = .045 + Math.sin(t * 2) * .004; by = .01 + Math.abs(Math.sin(t * 13)) * .004; pose = 'run'; walk = t * 26; mood = t > 7.8 ? 'tired' : 'cool'; }
    else if (t < DONUT[0]) { const u = eio(seg(t, RUN[1], RUN[1] + .5)); bx = lerp(.045, .0, u); by = lerp(.01, 0, u); pose = 'stand'; mood = 'tired'; }
    else if (t < DONUT[1]) { bx = 0; pose = Math.sin(t * 8) > 0 ? 'eat' : 'stand'; mood = t > DONUT[0] + .3 ? 'chew' : 'happy'; }
    else if (t < STEP2[0]) { bx = 0; mood = 'happy'; }
    else { const u = seg(t, STEP2[0], STEP2[1]); bx = lerp(0, -.065, eio(u)); by = u < 1 ? Math.sin(u * Math.PI) * .014 + u * .006 : .006; pose = u < 1 ? 'walk' : 'stand'; walk = u * 8; mood = t > 13.9 ? 'scared' : 'cool'; }
    if (in1) B.set({ vis: t > 2.1 && k1 > .5, x: bx, y: by, z: .135, pose, mood, walk, rx: -(Math.PI / 2) * (1 - Math.min(k1, kt)) });
    // treadmill belt dashes + sweat
    R.dash.forEach((g, i) => { const u = ((t * 2.2 + i / 3) % 1); g.visible = in1 && kt > .9 && t > RUN[0] && t < RUN[1]; g.position.x = .095 - u * .085; });
    R.sweat.forEach((g, i) => { const u = ((t * 1.8 + i / 3) % 1); g.visible = in1 && t > 7.0 && t < DONUT[0]; g.position.set(bx + (i - 1) * .02 * (1 + u), by + .1 + Math.sin(u * Math.PI) * .012 - u * .01, .15); g.scale.setScalar(1 - u * .5); });
    // donut box pops up from the floor, donuts vanish one by one
    const kd = back(seg(t, DONUT[0] - .5, DONUT[0]), 1.8) * (1 - eio(seg(t, STEP2[0], STEP2[0] + .4)));
    R.dbox.g.visible = in1 && kd > .01; R.dbox.g.rotation.x = -(Math.PI / 2) * (1 - kd);
    R.donuts.forEach((g, i) => { const gone = DONUT[0] + .45 + i * .62; g.visible = in1 && kd > .9 && t < gone; g.position.set(.0 + (i - 1) * .022, .021 + Math.abs(Math.sin(t * 5 + i)) * .002, .163); });
    const kb = back(seg(t, 5.0, 5.25), 2.2) * (1 - seg(t, 5.6, 5.8)) + back(seg(t, 13.85, 14.1), 2.2) * (1 - seg(t, 14.2, 14.35));
    R.bang.visible = kb > .01; R.bang.position.set(bx + .03, by + .115, .17); R.bang.scale.setScalar(Math.max(kb, .001));
    // --- spread 2
    const ko = R.old.k ?? 0, kn = back(seg(t, SWAP[0] + .3, SWAP[1]), 1.8), oldDown = eio(seg(t, SWAP[0], SWAP[0] + .4));
    R.old.g.rotation.x = -(Math.PI / 2) * Math.max(1 - ko, oldDown); R.old.g.visible = in2 && t < SWAP[0] + .45;
    R.big101.visible = in2 && ko > .9 && t < SWAP[0];
    R.neu.g.visible = in2 && kn > .01; R.neu.g.rotation.x = -(Math.PI / 2) * (1 - kn);
    const kg = back(seg(t, 20.0, 20.4), 2) * (1 - ei(seg(t, SWAP[0], SWAP[0] + .4)));
    R.gift.g.visible = in2 && kg > .01; R.gift.g.rotation.x = -(Math.PI / 2) * (1 - kg);
    R.dial.visible = R.tag.visible = in2 && kn > .95; R.dial.rotation.z = -lerp(0, 4.2, eio(seg(t, TWIST[0], TWIST[1])));
    const r2 = Math.min(ROLL2.length - 1, Math.floor(eio(seg(t, TWIST[0], TWIST[1])) * (ROLL2.length - 1) + .001));
    R.d2.forEach((g, i) => g.visible = in2 && kn > .95 && i === r2);
    if (in2) {
      const kB = back(seg(t, TURN[1] - .2, TURN[1] + .3), 1.7);
      const sx = t < SWAP[1] + .3 ? -.02 : lerp(-.02, -.075, eio(seg(t, SWAP[1] + .3, SWAP[1] + .9)));
      const onNew = t > SWAP[1] + .9 && t < TWIST[0] - .2 ? lerp(-.075, -.02, eio(seg(t, 22.6, 23.2))) : null;
      const x2 = t > 22.6 ? -.02 : sx;
      const pose2 = t < SWAP[0] ? (Math.sin(t * 10) > 0 && t < 19.2 ? 'cheer' : 'stand') : t > TWIST[0] - .3 && t < TWIST[1] ? 'point' : t > CHEER ? (Math.sin(t * 6) > 0 ? 'cheer' : 'stand') : (t > SWAP[1] + .3 && t < 23.2) ? 'walk' : 'stand';
      const mood2 = t < 19.3 ? 'shock' : t < SWAP[0] ? 'smug' : t > CHEER ? 'happy' : 'cool';
      B.set({ vis: true, x: onNew ?? x2, y: (t < SWAP[0] || t > 23.2) ? .006 + (t > CHEER ? Math.abs(Math.sin(t * 6)) * .008 : 0) : 0, z: .135, pose: pose2, mood: mood2, walk: pose2 === 'walk' ? t * 10 : null, rx: -(Math.PI / 2) * (1 - kB), face: t > SWAP[1] + .3 && t < 22.6 ? -1 : 1 });
    }
    R.stars.forEach((g, i) => { const k = back(seg(t, CHEER + i * .2, CHEER + i * .2 + .3), 2.4); g.visible = in2 && k > .01; g.scale.setScalar(Math.max(k, .001)); g.rotation.z = Math.sin(t * 2 + i) * .15; });
  },
  SHOTS: [
    [0, [[0, [0, 1.15, .62, 0, 0, .16, 1.0]], [1.6, [0, .7, .82, 0, .03, .14, 1.2]], [3.0, [-.04, .15, .62, -.04, .08, .1, 1.6]]]],
    [3.0, [[3.0, [-.04, .15, .62, -.04, .08, .1, 1.6]], [5.8, [-.05, .14, .56, -.05, .085, .1, 1.7]]]],
    [5.8, [[5.8, [.05, .13, .62, .05, .07, .12, 1.6]], [9.6, [.045, .12, .58, .045, .065, .12, 1.7]]]],
    [9.6, [[9.6, [.0, .13, .6, .0, .07, .13, 1.6]], [12.4, [-.01, .12, .56, -.01, .065, .13, 1.7]]]],
    [12.4, [[12.4, [-.04, .15, .6, -.04, .09, .1, 1.6]], [14.3, [-.05, .14, .54, -.05, .095, .1, 1.8]]]],
    [14.3, [[14.3, [.24, .26, .58, 0, .08, .12, 1.4]], [16.6, [.12, .22, .62, 0, .08, .12, 1.4]]]],
    [16.6, [[16.6, [-.02, .16, .6, -.02, .1, .1, 1.6]], [20.8, [-.01, .15, .66, -.01, .09, .1, 1.5]]]],
    [20.8, [[20.8, [.02, .15, .66, .02, .09, .11, 1.5]], [23.4, [-.01, .14, .58, -.01, .09, .1, 1.6]]]],
    [23.4, [[23.4, [-.015, .15, .52, -.015, .1, .1, 1.8]], [25.4, [-.015, .15, .54, -.015, .1, .1, 1.8]]]],
    [25.4, [[25.4, [-.01, .16, .64, -.01, .11, .08, 1.5]], [28.4, [-.01, .16, .6, -.01, .11, .08, 1.5]], [30, [0, .7, .85, 0, .05, .13, 1.2]]]],
  ],
  BUB: [[RUN[1] + .3, 11.4, 'วิ่งตั้ง 1 นาทีแน่ะ!', () => toHead()], [26.2, 29.5, 'ผอมแล้ว! ง่ายนิดเดียว', () => toSide()]],
  ACT: [[16.8, 18.9, '101 กิโล!', 260, 190, ['#ff5a4a', '#ffd21f']], [24.9, 26.0, 'ตึ่ง!', 260, 170]],
  events(ev) {
    ev(STEP1[1], 'thud'); for (let t = STEP1[1] + .2; t < 5.4; t += .12) ev(t, 'click', { v: .4 }); ev(5.4, 'beep'); ev(5.0, 'bang');
    ev(5.7, 'boing'); for (let t = RUN[0]; t < RUN[1]; t += .17) ev(t, 'thud', { v: .25 }); ev(RUN[0], 'whir', { dur: 3.2 }); ev(RUN[1] + .1, 'flop');
    ev(DONUT[0] - .5, 'pop'); ev(DONUT[0] - .3, 'sparkle'); for (let i = 0; i < 3; i++) { ev(DONUT[0] + .2 + i * .62, 'chew'); ev(DONUT[0] + .45 + i * .62, 'chew'); }
    ev(STEP2[1], 'thud'); for (let t = STEP2[1]; t < 13.9; t += .09) ev(t, 'click', { v: .35 }); ev(13.85, 'bang'); ev(13.95, 'beep');
    ev(16.85, 'hit', { chord: 'clu2' }); ev(20.0, 'pop'); ev(SWAP[0], 'fold'); ev(SWAP[0] + .4, 'pop');
    ev(TWIST[0], 'click'); for (let t = TWIST[0] + .1; t < TWIST[1]; t += .1) ev(t, 'click', { v: .35 }); ev(TWIST[1], 'sparkle');
    [0, 1, 2, 3, 4].forEach(i => ev(CHEER + i * .2, 'glock', { n: i * 2 })); ev(CHEER + .1, 'sparkle');
    [[0, 3.0, 'F6', 'toy'], [3.0, 5.8, 'Bb6', 'toy'], [5.8, 9.4, 'C9', 'party'], [9.4, 12.5, 'F6', 'lazy'], [12.5, 14.3, 'Dm7', 'tense'], [16.6, 19.3, 'Dm7', 'tense'], [19.3, 24.9, 'Bb6', 'groove'], [24.9, 29.2, 'C9', 'party']].forEach(([a, b, ch, st]) => ev(a, 'mus', { t1: b, chord: ch, style: st }));
    ev(25.0, 'hit', { chord: 'C69' }); ev(29.3, 'button');
  },
});
function toSide() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, -.045, A.BOSS.hm * .75, 0); }
function toHead() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, 0, A.BOSS.hm * 1.02, 0); }
