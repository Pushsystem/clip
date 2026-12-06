// บอสหมู ซีซั่น 2 ตอนที่ 6: แวะซูเปอร์ฯ — one carton of milk planned, a cart of snacks bought, the milk forgotten. Facts: shopping lists, the GDA label, sugar.
import { film, seg, ss, eio, eo, ei, back, lerp, clamp, TAU, A } from './common/core.js';
const { cut, box, sign, cloud, bangCard, star, drop, page, wallpaper, tiles, wood, rug, sky, PW, PH, txt, rr, sh, blob, crescent, shade, LW, LW2, INK } = A;

const VO = { v1: 0.6, v2: 3.1, v3: 4.64, v4: 5.71, v5: 7.98, v6: 10.96, v7: 13.29, v8: 16.33, v9: 20.18, v10: 22.23, v11: 24.1, v12: 24.96 };
const DUR = 30, OPEN = [.4, 2.0], TURN = [16.7, 18.7];
const GRAB = 5.8, LIST = 8.0, LABEL = 11.0, FRIDGE = 22.3, FORGOT = 24.1;

// ---------------------------------------------------------------- props
const PK = ['#e8413a', '#ffd21f', '#3fa7d6', '#9a6fc0', '#7ad36a', '#ff8a5a', '#ff8fb1'];
const packet = (col, i) => cut(.016, .022, (x, W, H) => { x.beginPath(); x.moveTo(W * .05, H * .08); for (let k = 0; k <= 6; k++) x.lineTo(W * (.05 + k * .15), H * (k % 2 ? .02 : .08)); x.lineTo(W * .95, H * .92); for (let k = 6; k >= 0; k--) x.lineTo(W * (.05 + k * .15), H * (k % 2 ? .98 : .92)); x.closePath(); sh(x, col, LW2); x.beginPath(); x.arc(W / 2, H * .5, W * .22, 0, TAU); x.fillStyle = 'rgba(255,255,255,.7)'; x.fill(); txt(x, ['ขนม', 'กรอบ', 'หวาน', 'อร่อย'][i % 4], W / 2, H * .5, H * .12, INK, 700); }, { ppm: 9000, ay: .5, border: 8 });
const shelfWall = () => box(.3, .17, '#f4ecd9', { dx: 0, dy: 14, draw: (x, W, H) => { for (let j = 0; j < 3; j++) { x.fillStyle = '#c9b8a0'; x.fillRect(0, H * (.3 + j * .32), W, 12); for (let i = 0; i < 14; i++) { const c = PK[(i * 3 + j) % 7]; rr(x, W * (.01 + i * .071), H * (.06 + j * .32), W * .055, H * .23, 5); x.fillStyle = c; x.fill(); x.lineWidth = 3; x.strokeStyle = INK; x.stroke(); } } } });
const cart = full => cut(.075, .06, (x, W, H) => {
  if (full) for (let i = 0; i < 16; i++) { const px = W * (.12 + (i % 6) * .13), py = H * (.36 - Math.floor(i / 6) * .14) - (i % 3) * 6; x.save(); x.translate(px, py); x.rotate((i % 5 - 2) * .2); rr(x, -W * .06, -H * .1, W * .12, H * .2, 6); sh(x, PK[i % 7], 4); x.restore(); }
  x.beginPath(); x.moveTo(W * .04, H * .3); x.lineTo(W * .96, H * .3); x.lineTo(W * .86, H * .78); x.lineTo(W * .14, H * .78); x.closePath(); x.fillStyle = 'rgba(160,175,190,.45)'; x.fill(); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
  for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(W * (.04 + i * .115), H * .3); x.lineTo(W * (.14 + i * .09), H * .78); x.lineWidth = 3; x.stroke(); }
  x.beginPath(); x.moveTo(W * .04, H * .3); x.lineTo(0, H * .12); x.lineTo(-W * .03, H * .12); x.lineWidth = 9; x.stroke();
  for (const cx of [.22, .78]) { x.beginPath(); x.arc(W * cx, H * .9, H * .08, 0, TAU); sh(x, '#3a3f4a', LW2); }
}, { ppm: 7500, pad: 60 });
const listCard = () => cut(.05, .06, (x, W, H) => { rr(x, 0, 0, W, H, 8); sh(x, '#fffaf0', LW); for (let j = 0; j < 5; j++) { x.fillStyle = 'rgba(63,167,214,.3)'; x.fillRect(W * .08, H * (.3 + j * .14), W * .84, 3); } txt(x, 'รายการ', W / 2, H * .15, H * .11, '#e8413a', 700); txt(x, '☐ นม 1 กล่อง', W / 2, H * .37, H * .1, INK, 600); }, { ppm: 7500, ay: .5 });
const gda = () => cut(.12, .055, (x, W, H) => { rr(x, 0, 0, W, H, 12); sh(x, '#fffaf0', LW); txt(x, 'คุณค่าทางโภชนาการต่อ 1 ห่อ', W / 2, H * .15, H * .1, INK, 600); ['พลังงาน', 'น้ำตาล', 'ไขมัน', 'โซเดียม'].forEach((s, i) => { const cx = W * (.14 + i * .24); x.beginPath(); x.ellipse(cx, H * .6, W * .1, H * .3, 0, 0, TAU); sh(x, ['#ffd21f', '#ff8fb1', '#ffb47a', '#9fd0f0'][i], LW2); txt(x, s, cx, H * .5, H * .1, INK, 700); txt(x, ['250', '18 ก.', '12 ก.', '300'][i], cx, H * .7, H * .12, INK, 700); }); }, { ppm: 7500, ay: .5 });
const fridge = open => box(.06, .13, '#e9f1f6', { dx: 14, draw: (x, W, H) => { if (open) { rr(x, W * .08, H * .05, W * .84, H * .9, 8); sh(x, '#fffdf2', LW2); for (const y of [.3, .55, .8]) { x.fillStyle = '#c9d6df'; x.fillRect(W * .1, H * y, W * .8, 6); } x.setLineDash([12, 10]); rr(x, W * .35, H * .34, W * .3, H * .2, 6); x.lineWidth = 5; x.strokeStyle = '#3fa7d6'; x.stroke(); x.setLineDash([]); txt(x, 'นม?', W / 2, H * .44, H * .06, '#3fa7d6', 700); } else { x.beginPath(); x.moveTo(0, H * .36); x.lineTo(W, H * .36); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke(); for (const y of [.12, .48]) { rr(x, W * .78, H * y, W * .08, H * .16, 6); sh(x, '#9aa3ad', 4); } } } });
const door = () => box(.06, .13, '#b0733f', { dx: 14, draw: (x, W, H) => { for (const [y, h] of [[.08, .36], [.52, .4]]) { rr(x, W * .14, H * y, W * .72, H * h, 8); sh(x, '#c98d55', LW2); } x.beginPath(); x.arc(W * .82, H * .5, 8, 0, TAU); sh(x, '#ffcf3f', 4); } });

const N = 9;
let R = {};
await film({
  ep: 6, title: 'แวะซูเปอร์ฯ', cloth: '#3f7a3a', coverPose: { pose: 'hold', mood: 'happy' },
  FACTS: [[7.98, 10.7, 'จดรายการก่อนไปซื้อของ ช่วยไม่ให้ซื้อเกินจำเป็น'], [10.96, 16.0, 'ฉลากหวาน มัน เค็ม บอกพลังงาน น้ำตาล ไขมัน โซเดียม'], [16.33, 20.0, 'น้ำตาลไม่ควรเกินวันละ 6 ช้อนชา (≈ 24 กรัม)']],
  VO, DUR, OPEN, TURN, RISE: { 1: 1.6, 2: TURN[1] - .5 }, FOLD: { 1: TURN[0] - .1, 2: 1e9 },
  pages: () => ({
    sky1: page(x => { wallpaper(x, '#e6f2e0', 'rgba(255,255,255,.35)', 20); }),
    ground1: page(x => { tiles(x, '#eef0f2', '#dfe3e8', 12); }),
    sky2: page(x => wallpaper(x, '#f6e6c8', 'rgba(255,255,255,.3)', 18)),
    ground2: page(x => { wood(x, '#d9a86e'); rug(x, 0, .19, 600, 200, '#f29aa8', '#d8718a'); }),
  }),
  async build(c) {
    const { S, K, pop, makeBoss, THREE, cutMesh } = c;
    const grp = (item, x, y, z, P = S) => { const g = new THREE.Group(); g.add(cutMesh(item)); g.position.set(x, y, z); P.add(g); return g; };
    R.wall = pop(K, shelfWall(), 0, .04, .006, 1, { flat: true, d: .05 });
    R.aisle = pop(K, sign(.07, .022, 'ทางเดินขนม', { col: '#ff8a5a', shade: '#d8663a', ink: '#fffaf0' }), -.06, .23, .007, 1, { flat: true, d: .15 });
    R.sale = pop(S, sign(.05, .025, 'ลดราคา!', { col: '#ffd21f', shade: '#e0a92a' }), .13, 0, .08, 1, { d: .25 });
    R.cart = pop(S, cart(false), .045, 0, .15, 1, { d: .35 });
    R.packs = Array.from({ length: N }, (_, i) => grp(packet(PK[i % 7], i), 0, 0, .16));
    R.list = grp(listCard(), -.075, .15, .17);
    R.gda = grp(gda(), .0, .15, .17);
    R.boss = makeBoss(S);
    // spread 2 — home
    R.door = pop(K, door(), -.13, 0, .006, 2, { flat: true, d: .05 });
    R.fridgeC = pop(S, fridge(false), .12, 0, .08, 2, { d: .2 });
    R.fridgeO = grp(fridge(true), .12, 0, .0805);
    R.cart2 = pop(S, cart(true), .03, 0, .15, 2, { d: .35 });
    R.bang = grp(bangCard(), 0, 0, .18);
  },
  update(t, c) {
    if (t > TURN[0] + .3 && t < TURN[1] - .5) R.boss.set({ vis: false });
    const B = R.boss, in1 = t < TURN[0] + .3, in2 = t > TURN[1] - .5, kc = R.cart.k ?? 0;
    // snacks fly from the shelf into the cart, one after another
    R.packs.forEach((g, i) => {
      const t0 = GRAB + i * .24, u = eio(seg(t, t0, t0 + .45)); g.visible = in1 && t > t0 && kc > .5;
      const sx = -.12 + (i * .061) % .25, sy = .08 + (i % 3) * .05, ex = .02 + (i % 5) * .012, ey = .03 + Math.floor(i / 5) * .012;
      g.position.set(lerp(sx, ex, u), lerp(sy, ey, u) + Math.sin(u * Math.PI) * .04, lerp(.12, .152 + i * .0004, u)); g.rotation.z = (1 - u) * 6 + (i % 3 - 1) * .3; g.rotation.x = -(Math.PI / 2) * (1 - kc);
    });
    const kl = back(seg(t, LIST, LIST + .3), 2) * (1 - seg(t, 10.6, 10.9)); R.list.visible = in1 && kl > .01; R.list.scale.setScalar(Math.max(kl, .001)); R.list.rotation.z = -.08 + Math.sin(t * 2) * .03;
    const kg = back(seg(t, LABEL, LABEL + .35), 2) * (1 - seg(t, 16.0, 16.3)); R.gda.visible = in1 && kg > .01; R.gda.scale.setScalar(Math.max(kg, .001));
    if (in1) {
      const bx = lerp(-.2, -.05, eio(seg(t, 2.2, 3.4))), walking = t > 2.2 && t < 3.4, grabbing = t > GRAB && t < GRAB + N * .24 + .3;
      const pose = walking ? 'walk' : grabbing ? (Math.sin(t * 13) > 0 ? 'point' : 'hold') : t > LIST && t < 10.7 ? 'point' : t > 4.6 && t < GRAB ? 'stand' : 'hold';
      const mood = t > 4.6 && t < GRAB ? 'tired' : grabbing ? 'happy' : t > LABEL ? 'shock' : 'cool';
      B.set({ vis: t > 2.1 && kc > .3, x: bx, z: .14, pose, mood, walk: walking ? t * 10 : null, rx: -(Math.PI / 2) * (1 - kc), y: grabbing ? Math.abs(Math.sin(t * 10)) * .004 : 0 });
    }
    // --- spread 2
    const ko = t > FRIDGE; R.fridgeO.visible = in2 && ko && (R.fridgeC.k ?? 0) > .9; R.fridgeC.g.visible = in2 && !ko;
    if (in2) {
      const kB = back(seg(t, TURN[1] - .2, TURN[1] + .3), 1.7);
      const pose = t < 21.0 ? (Math.sin(t * 6) > 0 ? 'cheer' : 'stand') : t < FRIDGE ? 'walk' : t < FORGOT ? 'point' : t < 25.6 ? 'cheer' : 'stand';
      const x = t < 21.0 ? -.02 : lerp(-.02, .05, eio(seg(t, 21.0, FRIDGE)));
      const mood = t < FRIDGE ? 'happy' : t < FORGOT ? 'cool' : t < 25.6 ? 'shock' : 'tired';
      B.set({ vis: true, x, z: .17, pose, mood, walk: pose === 'walk' ? t * 10 : null, y: t < 21 ? Math.abs(Math.sin(t * 6)) * .005 : 0, rx: -(Math.PI / 2) * (1 - kB) });
    }
    const kb = back(seg(t, FORGOT, FORGOT + .25), 2.4) * (1 - seg(t, 25.4, 25.6)); R.bang.visible = in2 && kb > .01; R.bang.position.set(.08, .118, .18); R.bang.scale.setScalar(Math.max(kb, .001));
  },
  SHOTS: [
    [0, [[0, [0, 1.15, .62, 0, 0, .16, 1.0]], [1.6, [0, .7, .82, 0, .03, .14, 1.2]], [3.0, [-.02, .12, .58, -.02, .08, .14, 1.6]]]],
    [3.0, [[3.0, [-.02, .12, .58, -.02, .08, .14, 1.6]], [5.7, [-.04, .12, .46, -.04, .09, .14, 1.8]]]],
    [5.7, [[5.7, [-.01, .14, .64, -.01, .09, .12, 1.5]], [7.9, [.0, .14, .6, .0, .09, .12, 1.5]]]],
    [7.9, [[7.9, [-.03, .15, .56, -.03, .11, .14, 1.6]], [10.9, [-.03, .15, .54, -.03, .11, .14, 1.6]]]],
    [10.9, [[10.9, [.0, .15, .52, .0, .12, .14, 1.7]], [16.6, [.0, .15, .5, .0, .12, .14, 1.7]]]],
    [16.6, [[16.6, [.24, .26, .58, 0, .08, .12, 1.4]], [18.9, [.12, .22, .62, 0, .08, .12, 1.4]]]],
    [18.9, [[18.9, [.0, .13, .62, .0, .08, .13, 1.5]], [22.2, [.02, .13, .58, .02, .08, .13, 1.6]]]],
    [22.2, [[22.2, [.06, .12, .5, .06, .08, .13, 1.7]], [26.0, [.06, .12, .48, .06, .08, .13, 1.7]], [28.0, [.03, .14, .62, .03, .08, .12, 1.5]], [30, [0, .7, .85, 0, .05, .13, 1.2]]]],
  ],
  BUB: [[3.2, 4.6, 'นมกล่องเดียวพอ!', () => toHead()], [25.6, 29.3, 'พรุ่งนี้... ค่อยซื้อนะ', () => toHead()]],
  ACT: [[4.7, 5.7, 'โครกกก~', 250, 150, ['#ffd21f', '#ff8a5a']], [FORGOT + .1, 25.5, 'ลืมนม!', 260, 190, ['#bfe6ff', '#3fa7d6']]],
  events(ev) {
    for (let t = 2.2; t < 3.4; t += .3) ev(t, 'squeak', { v: .2 });
    ev(4.7, 'boing', { v: .5 }); for (let i = 0; i < N; i++) { ev(GRAB + i * .24, 'whoosh', { v: .3 }); ev(GRAB + i * .24 + .45, 'rustle'); }
    ev(LIST, 'pop'); ev(LABEL, 'pop'); ev(LABEL + .1, 'sparkle');
    ev(TURN[1] + .1, 'glock', { n: 2 }); ev(21.0, 'whir', { dur: 1.2 }); ev(FRIDGE, 'click'); ev(FRIDGE + .1, 'squeak');
    ev(FORGOT, 'bang'); ev(FORGOT + .05, 'hit', { chord: 'clu2' }); ev(25.6, 'flop');
    [[0, 3.0, 'F6', 'toy'], [3.0, 5.7, 'Bb6', 'toy'], [5.7, 8.0, 'C9', 'party'], [8.0, 16.6, 'F6', 'lazy'], [18.8, 24.0, 'Bb6', 'groove'], [24.2, 29.0, 'Dm7', 'lazy']].forEach(([a, b, ch, st]) => ev(a, 'mus', { t1: b, chord: ch, style: st }));
    ev(29.3, 'button');
  },
});
function toHead() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, 0, A.BOSS.hm * 1.02, 0); }
