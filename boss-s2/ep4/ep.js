// บอสหมู ซีซั่น 2 ตอนที่ 4 (ตอนจบซีซั่น): วันเกิดบอสหมู — a one-tier order becomes ten tiers and a hundred candles; one big blow folds the whole book.
import { film, seg, ss, eio, eo, ei, back, lerp, clamp, spring, TAU, A } from './common/core.js';
const { cut, box, sign, cloud, bangCard, star, drop, page, wallpaper, tiles, wood, rug, sky, gx, gz, PW, PH, txt, rr, sh, blob, crescent, shade, LW, LW2, INK } = A;

const VO = { v1: 1.0, v2: 4.1, v3: 6.4, v4: 9.9, v5: 12.2, v6: 15.3, v7: 19.7, v8: 22.6 };
const DUR = 30, OPEN = [.4, 2.0], TURN = [17.0, 19.2];
const ORDER = [4.2, 7.0], PARCEL = [6.6, 7.6], TIER0 = 7.7, CANDLE0 = 10.0, INHALE = [12.6, 13.9], BLOW = 14.0, FOLD1 = 15.4;
const CLOSE = [26.9, 28.4];
const NT = 10, TH = .0155, CX = .035, CZ = .12;
const tw = i => .1 - i * .0062;

// ---------------------------------------------------------------- props
const TIERC = ['#ffd6e0', '#fff1c9', '#d6f0ff', '#e6dcff', '#d9f7d0'];
const tier = i => cut(tw(i), TH, (x, W, H) => { rr(x, 0, 0, W, H, 10); sh(x, TIERC[i % 5], LW2); x.beginPath(); for (let k = 0; k <= 12; k++) { const px = W * k / 12; x.lineTo(px, H * .28 + (k % 2) * H * .16); } x.lineTo(W, 0); x.lineTo(0, 0); x.closePath(); sh(x, '#fffaf0', 4); for (let k = 0; k < 6; k++) { x.beginPath(); x.arc(W * (.1 + k * .16), H * .7, 5, 0, TAU); x.fillStyle = ['#ff5a7a', '#3fa7d6', '#ffd21f'][k % 3]; x.fill(); } }, { ppm: 9000, border: 10 });
const candles = (i, lit) => cut(tw(i), .012, (x, W, H) => { const n = Math.max(3, Math.round(W / 36)); for (let k = 0; k < n; k++) { const px = W * (k + .5) / n; rr(x, px - 5, H * .4, 10, H * .6, 3); sh(x, ['#ff8fb1', '#7ad3ff', '#ffe14a'][k % 3], 3); if (lit) { x.beginPath(); x.moveTo(px, H * .02); x.quadraticCurveTo(px + 9, H * .3, px, H * .38); x.quadraticCurveTo(px - 9, H * .3, px, H * .02); sh(x, '#ffb21f', 3); } else { x.beginPath(); x.moveTo(px, H * .38); x.quadraticCurveTo(px + 6, H * .2, px - 2, H * .05); x.lineWidth = 3; x.strokeStyle = 'rgba(120,120,120,.6)'; x.stroke(); } } }, { ppm: 9000, border: 6 });
const parcel = () => box(.1, .05, '#c9935a', { dy: 10, draw: (x, W, H) => { x.fillStyle = '#e8b57a'; x.fillRect(W * .44, 0, W * .12, H); txt(x, 'ร้านเค้ก', W / 2, H * .55, H * .28, '#5b3a21', 700); } });
const orderCard = () => cut(.05, .036, (x, W, H) => { rr(x, 0, 0, W, H, 16); sh(x, '#fffaf0', LW); txt(x, 'สั่ง: เค้ก 1 ชั้น', W / 2, H * .2, H * .15, INK, 700); rr(x, W * .3, H * .55, W * .4, H * .3, 8); sh(x, '#ffd6e0', LW2); rr(x, W * .48, H * .38, W * .04, H * .17, 3); sh(x, '#7ad3ff', 3); }, { ppm: 9000, ay: .5 });
const wind = () => cut(.04, .006, (x, W, H) => { x.beginPath(); x.moveTo(0, H / 2); x.quadraticCurveTo(W * .5, -H * .2, W, H / 2); x.lineWidth = 10; x.strokeStyle = '#fffaf0'; x.lineCap = 'round'; x.stroke(); }, { ppm: 9000, ay: .5, border: 8 });
const balloon = col => cut(.03, .06, (x, W, H) => { x.beginPath(); x.moveTo(W / 2, H * .5); x.quadraticCurveTo(W * .3, H * .75, W * .55, H); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(); blob(x, W / 2, H * .27, W * .46, H * .26, .03, 4); crescent(x, () => blob(x, W / 2, H * .27, W * .46, H * .26, .03, 4), shade(col, .82), 10, 0, col); blob(x, W / 2, H * .27, W * .46, H * .26, .03, 4); sh(x, null, LW2); x.fillStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.ellipse(W * .36, H * .17, W * .07, H * .05, -.5, 0, TAU); x.fill(); }, { ppm: 7000, border: 10 });
const bunting = () => cut(.26, .03, (x, W, H) => { x.beginPath(); x.moveTo(0, H * .1); x.quadraticCurveTo(W / 2, H * .5, W, H * .1); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(); for (let k = 0; k < 11; k++) { const u = (k + .5) / 11, px = W * u, py = H * .1 + Math.sin(u * Math.PI) * H * .2; x.beginPath(); x.moveTo(px - W * .03, py); x.lineTo(px + W * .03, py); x.lineTo(px, py + H * .6); x.closePath(); sh(x, ['#ff5a7a', '#ffd21f', '#3fa7d6', '#7ad36a'][k % 4], 4); } }, { ppm: 6000, border: 10 });
const smallCake = () => cut(.04, .03, (x, W, H) => { rr(x, 0, H * .45, W, H * .55, 10); sh(x, '#ffd6e0', LW2); rr(x, W * .46, H * .05, W * .08, H * .4, 4); sh(x, '#7ad3ff', 4); x.beginPath(); x.moveTo(W / 2, -H * .1); x.quadraticCurveTo(W * .6, H * .02, W / 2, H * .08); x.quadraticCurveTo(W * .4, H * .02, W / 2, -H * .1); sh(x, '#ffb21f', 3); }, { ppm: 9000, border: 10 });
const table = () => box(.09, .04, '#c98d55', { dy: 12, draw: (x, W, H) => { rr(x, -6, 0, W + 12, H * .2, 8); sh(x, '#fffaf0', LW2); for (let k = 0; k < 8; k++) { x.beginPath(); x.moveTo(W * k / 8, H * .2); x.lineTo(W * (k + .5) / 8, H * .38); x.lineTo(W * (k + 1) / 8, H * .2); x.fillStyle = '#fffaf0'; x.fill(); } } });

let R = {};
await film({
  ep: 4, title: 'วันเกิดบอสหมู', cloth: '#6a3a8c', coverPose: { pose: 'cheer', mood: 'happy' },
  VO, DUR, OPEN, TURN, RISE: { 1: 1.6, 2: TURN[1] - .5 }, FOLD: { 1: FOLD1, 2: 26.4 },
  bookOpen: t => Math.PI / 2 * eio(seg(t, OPEN[0], OPEN[1])) * (1 - eio(seg(t, CLOSE[0], CLOSE[1]))),
  pages: () => ({
    sky1: page(x => wallpaper(x, '#e6dcff', 'rgba(255,255,255,.3)', 20, (x, px, py) => { x.fillStyle = 'rgba(255,210,31,.5)'; x.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU - Math.PI / 2, r = k % 2 ? 5 : 12; x.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r); } x.fill(); })),
    ground1: page(x => { wood(x, '#d9a86e'); rug(x, .01, .19, 700, 220, '#c9a0e8', '#9a6fc0'); }),
    sky2: page(x => wallpaper(x, '#ffe0ea', 'rgba(255,255,255,.35)', 18, (x, px, py) => { x.fillStyle = 'rgba(255,120,150,.35)'; x.beginPath(); x.arc(px, py, 8, 0, TAU); x.fill(); })),
    ground2: page(x => { wood(x, '#d9a86e'); rug(x, 0, .19, 640, 210, '#ffd96a', '#e0b23a'); }),
  }),
  async build(c) {
    const { S, K, pop, makeBoss, THREE, cutMesh } = c;
    const grp = (item, x, y, z, P = S) => { const g = new THREE.Group(); g.add(cutMesh(item)); g.position.set(x, y, z); P.add(g); return g; };
    // spread 1 — the boss's living room
    R.banner1 = pop(K, sign(.1, .024, 'วันเกิดบอส!', { col: '#ff8fb1', shade: '#d8667f', ink: '#fffaf0' }), -.08, .25, .006, 1, { flat: true, d: .1 });
    R.b1 = [['#ff5a7a', .14, .14], ['#3fa7d6', -.17, .12]].map(([c, x, y], i) => pop(K, balloon(c), x, y, .007, 1, { flat: true, d: .2 + i * .1 }));
    R.parcel = pop(S, parcel(), CX, 0, CZ + .01, 1, { manual: true });
    R.order = grp(orderCard(), .05, .07, .16);
    R.tiers = Array.from({ length: NT }, (_, i) => grp(tier(i), CX, i * TH, CZ + i * .0003));
    R.lit = Array.from({ length: NT }, (_, i) => grp(candles(i, true), CX, (i + 1) * TH - .0015, CZ + .004 + i * .0003));
    R.out = Array.from({ length: NT }, (_, i) => grp(candles(i, false), CX, (i + 1) * TH - .0015, CZ + .004 + i * .0003));
    R.wind = [0, 1, 2, 3, 4].map(() => grp(wind(), 0, 0, .15));
    R.boss = makeBoss(S);
    // spread 2 — the party
    R.bunt = pop(K, bunting(), 0, .24, .006, 2, { flat: true, d: .05 });
    R.hbd = pop(K, sign(.14, .028, 'สุขสันต์วันเกิด บอสหมู', { col: '#ffd21f', shade: '#e0a92a' }), 0, .19, .007, 2, { flat: true, d: .15 });
    R.b2 = [['#ff5a7a', -.16, .1], ['#7ad36a', -.12, .13], ['#3fa7d6', .13, .12], ['#ffd21f', .17, .09]].map(([c, x, y], i) => pop(K, balloon(c), x, y, .007 + i * .001, 2, { flat: true, d: .2 + i * .08 }));
    R.table = pop(S, table(), .045, 0, .13, 2, { d: .3 });
    R.cake = pop(S, smallCake(), .045, .04, .132, 2, { d: .5 });
    R.see = grp(sign(.11, .026, 'พบกันใหม่ ซีซั่นหน้า!', { col: '#fffaf0', shade: '#e0d6c0' }), 0, .145, .1);
    R.conf = Array.from({ length: 9 }, (_, i) => grp(star(.006, ['#ffd21f', '#ff8fb1', '#7ad3ff'][i % 3]), 0, 0, .17));
  },
  update(t, c) {
    if (t > TURN[0] + .3 && t < TURN[1] - .5) R.boss.set({ vis: false });
    const B = R.boss, in1 = t < TURN[0] + .3, in2 = t > TURN[1] - .5;
    const fold1 = ss(seg(t, FOLD1, FOLD1 + .5)), kb1 = R.banner1.k ?? 0;
    // the order card
    const ko = back(seg(t, ORDER[0], ORDER[0] + .3), 2) * (1 - seg(t, ORDER[1] - .2, ORDER[1]));
    R.order.visible = in1 && ko > .01; R.order.scale.setScalar(Math.max(ko, .001)); R.order.rotation.z = Math.sin(t * 2) * .04;
    // the parcel arrives, then folds flat as the tiers rise out of it
    const kp = back(seg(t, PARCEL[0], PARCEL[0] + .35), 1.8) * (1 - ei(seg(t, PARCEL[1], PARCEL[1] + .3)));
    R.parcel.g.visible = in1 && kp > .01; R.parcel.g.rotation.x = -(Math.PI / 2) * (1 - kp);
    // ten tiers stack up; candles pop; the blow puts them out; everything folds
    const shake = t > BLOW && t < FOLD1 ? Math.sin(t * 30) * .04 * seg(t, BLOW, FOLD1) : 0;
    R.tiers.forEach((g, i) => { const t0 = TIER0 + i * .17, k = back(seg(t, t0, t0 + .3), 2); g.visible = in1 && k > .01 && fold1 < .99; g.scale.set(1, Math.max(k, .001), 1); g.rotation.z = shake * (i / NT); g.position.x = CX + shake * i * .01; g.rotation.x = -(Math.PI / 2) * fold1; g.position.y = i * TH * (1 - fold1); });
    R.lit.forEach((g, i) => { const t0 = CANDLE0 + i * .1, k = back(seg(t, t0, t0 + .25), 2.4); g.visible = in1 && k > .01 && t < BLOW + i * .03; g.scale.set(1, Math.max(k, .001), 1); g.position.x = R.tiers[i].position.x; g.rotation.z = R.tiers[i].rotation.z; });
    R.out.forEach((g, i) => { g.visible = in1 && t >= BLOW + i * .03 && fold1 < .99; g.position.x = R.tiers[i].position.x; g.rotation.z = R.tiers[i].rotation.z; g.rotation.x = -(Math.PI / 2) * fold1; g.position.y = ((i + 1) * TH - .0015) * (1 - fold1); });
    R.wind.forEach((g, i) => { const u = ((t * 2.5 + i / 5) % 1); g.visible = in1 && t > BLOW && t < FOLD1 + .3; g.position.set(-.05 + u * .16, .07 + (i - 2) * .018 + Math.sin(u * 6 + i) * .004, .15); g.scale.set(.6 + u, 1, 1); });
    if (in1) {
      const walking = t > 2.2 && t < 3.4, bx = lerp(-.2, -.075, eio(seg(t, 2.2, 3.4)));
      const inh = seg(t, INHALE[0], INHALE[1]), blowing = t > BLOW && t < FOLD1;
      const pose = walking ? 'walk' : t < ORDER[1] ? 'point' : t < 9.6 ? 'stand' : t < INHALE[0] ? 'cheer' : t < FOLD1 ? 'blow' : 'stand';
      const mood = t < 6.6 ? 'smug' : t < 9.6 ? 'shock' : t < INHALE[0] ? 'happy' : t < FOLD1 + .2 ? 'blow' : 'shock';
      const puff = t > INHALE[0] && t < BLOW ? 1 + .12 * eo(inh) : blowing ? 1.12 - .12 * seg(t, BLOW, BLOW + .8) : 1;
      B.set({ vis: t > 2.1 && kb1 > .5, x: bx, y: t > 6.8 && t < 9.6 ? Math.abs(Math.sin(t * 8)) * .006 : 0, z: .15, pose, mood, walk: walking ? (bx + .2) / .018 * Math.PI : null, sx: puff, sy: puff, rx: -(Math.PI / 2) * Math.max(1 - kb1, fold1) });
    }
    // --- spread 2
    if (in2) {
      const kB = back(seg(t, TURN[1] - .2, TURN[1] + .3), 1.7), kf = ss(seg(t, 26.4, 26.8));
      const pose = t < 19.6 ? 'stand' : t < 22.6 ? (Math.sin(t * 6) > 0 ? 'cheer' : 'stand') : Math.sin(t * 5) > 0 ? 'point' : 'cheer';
      B.set({ vis: true, x: -.05, y: t > 19.6 && t < 26.4 ? Math.abs(Math.sin(t * 6)) * .006 : 0, z: .15, pose, mood: 'happy', rx: -(Math.PI / 2) * Math.max(1 - kB, kf) });
    }
    const ks = back(seg(t, 22.8, 23.2), 2) * (1 - ss(seg(t, 26.3, 26.6))); R.see.visible = in2 && ks > .01; R.see.scale.setScalar(Math.max(ks, .001));
    R.conf.forEach((g, i) => { const t0 = 19.7 + (i % 3) * .25, u = ((t - t0) * .45 + i / 9) % 1; g.visible = in2 && t > t0 && t < 26.4; g.position.set(-.12 + i * .03 + Math.sin(t * 2 + i) * .01, .26 - u * .24, .17 + (i % 2) * .01); g.rotation.z = t * 3 + i; });
  },
  SHOTS: [
    [0, [[0, [0, 1.15, .62, 0, 0, .16, 1.0]], [1.6, [0, .7, .82, 0, .03, .14, 1.2]], [3.4, [-.03, .14, .6, -.03, .08, .12, 1.6]]]],
    [3.4, [[3.4, [-.03, .14, .6, -.03, .08, .12, 1.6]], [7.4, [-.01, .13, .58, -.01, .08, .12, 1.6]]]],
    [7.4, [[7.4, [-.015, .12, .64, -.015, .08, .12, 1.5]], [9.8, [-.01, .16, .68, -.01, .1, .1, 1.4]]]],
    [9.8, [[9.8, [.0, .16, .64, .0, .1, .1, 1.5]], [12.4, [.0, .15, .64, .0, .1, .1, 1.5]]]],
    [12.4, [[12.4, [-.06, .13, .46, -.06, .1, .13, 1.9]], [13.95, [-.065, .12, .4, -.065, .1, .13, 2.0]]]],
    [13.95, [[13.95, [-.01, .15, .66, -.01, .1, .1, 1.4]], [15.4, [-.01, .15, .68, -.01, .09, .1, 1.4]], [16.6, [0, .3, .7, 0, .05, .13, 1.3]]]],
    [16.6, [[16.6, [0, .3, .7, 0, .05, .13, 1.3]], [17.1, [.24, .26, .58, 0, .08, .12, 1.4]], [19.4, [.12, .22, .62, 0, .08, .12, 1.4]]]],
    [19.4, [[19.4, [.0, .15, .64, .0, .1, .1, 1.5]], [22.6, [.0, .14, .58, .0, .09, .11, 1.6]]]],
    [22.6, [[22.6, [.0, .15, .62, .0, .1, .1, 1.5]], [26.2, [.0, .15, .6, .0, .1, .1, 1.5]], [27.0, [0, .55, .85, 0, .03, .14, 1.2]], [30, [0, 1.05, .66, 0, 0, .16, 1.0]]]],
  ],
  BUB: [[ORDER[0] + .2, 6.4, 'ชั้นเดียวพอ เป็นบอสต้องประหยัด', () => toHead()], [24.4, 26.3, 'ขอบคุณที่ดูนะ!', () => toSide()]],
  ACT: [[8.2, 9.8, 'สิบชั้น!', 250, 190, ['#ff8fb1', '#ff4b6a']], [BLOW + .1, FOLD1 + .4, 'ฟู่ววว!', 260, 190, ['#bfe6ff', '#3fa7d6']]],
  events(ev) {
    ev(ORDER[0], 'pop'); ev(ORDER[0] + .3, 'click');
    ev(PARCEL[0], 'thud'); ev(PARCEL[1], 'fold');
    for (let i = 0; i < NT; i++) ev(TIER0 + i * .17, 'glock', { n: i });
    ev(TIER0 + NT * .17, 'hit', { chord: 'clu2' });
    for (let i = 0; i < NT; i++) ev(CANDLE0 + i * .1, 'pop', { v: .5 }); ev(CANDLE0 + .5, 'fire', { dur: 4 });
    ev(INHALE[0], 'whoosh'); ev(BLOW, 'whoosh'); ev(BLOW + .1, 'whoosh'); ev(BLOW + .3, 'whoosh'); ev(BLOW + .1, 'bang');
    ev(FOLD1, 'fold'); ev(FOLD1 + .2, 'flop');
    ev(TURN[1] + .2, 'sparkle'); ev(19.7, 'hit', { chord: 'C69' }); [0, 1, 2, 3, 4].forEach(i => ev(19.8 + i * .15, 'glock', { n: i * 2 }));
    ev(22.8, 'pop'); ev(26.4, 'fold'); ev(CLOSE[1] - .1, 'thump');
    [[0, 3.4, 'F6', 'toy'], [3.4, 7.6, 'Bb6', 'toy'], [7.6, 12.4, 'C9', 'party'], [12.4, 14.0, 'Dm7', 'tense'], [16.4, 19.4, 'F6', 'float'], [19.4, 26.4, 'C9', 'party'], [26.4, 29.6, 'F6', 'end']].forEach(([a, b, ch, st]) => ev(a, 'mus', { t1: b, chord: ch, style: st }));
    ev(14.0, 'silence', { dur: .3 }); ev(29.3, 'button');
  },
});
function toSide() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, -.03, A.BOSS.hm * .7, 0); }
function toHead() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, 0, A.BOSS.hm * 1.02, 0); }
