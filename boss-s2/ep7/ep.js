// บอสหมู ซีซั่น 2 ตอนที่ 7: วันซักผ้า — half a box of detergent, a room of foam, a pink wardrobe. Facts: dose by the label, sort whites from colours.
import { film, seg, ss, eio, eo, ei, back, lerp, clamp, TAU, A } from './common/core.js';
const { cut, box, sign, cloud, bangCard, star, drop, page, wallpaper, tiles, wood, rug, sky, PW, PH, txt, rr, sh, blob, crescent, shade, LW, LW2, INK } = A;

const VO = { v1: 0.6, v2: 2.72, v3: 4.93, v4: 7.73, v5: 9.19, v6: 12.91, v7: 14.97, v8: 17.74, v9: 19.92, v10: 22.37, v11: 24.99 };
const DUR = 30, OPEN = [.4, 2.0], TURN = [13.0, 14.9];
const THROW = 2.9, POUR = 5.0, FOAM = 7.6, SOCK = 17.8, PINK = 22.2;

const shirt = (col, w = .03) => cut(w, w * .85, (x, W, H) => { x.beginPath(); x.moveTo(W * .3, 0); x.lineTo(W * .7, 0); x.lineTo(W, H * .22); x.lineTo(W * .86, H * .42); x.lineTo(W * .76, H * .34); x.lineTo(W * .76, H); x.lineTo(W * .24, H); x.lineTo(W * .24, H * .34); x.lineTo(W * .14, H * .42); x.lineTo(0, H * .22); x.closePath(); sh(x, col, LW2); x.beginPath(); x.arc(W / 2, 0, W * .12, 0, Math.PI); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(); }, { ppm: 8000, ay: .5, border: 8 });
const sock = col => cut(.016, .026, (x, W, H) => { x.beginPath(); x.moveTo(W * .2, 0); x.lineTo(W * .62, 0); x.lineTo(W * .62, H * .6); x.quadraticCurveTo(W, H * .66, W * .95, H * .86); x.quadraticCurveTo(W * .9, H, W * .5, H * .97); x.lineTo(W * .2, H * .9); x.closePath(); sh(x, col, LW2); x.fillStyle = '#fffaf0'; x.fillRect(W * .2, H * .06, W * .42, H * .1); }, { ppm: 8000, ay: .5, border: 8 });
const washer = () => box(.085, .1, '#f2f4f6', { dx: 14, draw: (x, W, H) => { x.fillStyle = '#c9d6df'; x.fillRect(0, H * .16, W, 6); for (const [i, c] of [['#7ad36a', .14], ['#ffd21f', .26]]) { x.beginPath(); x.arc(W * c, H * .08, 12, 0, TAU); sh(x, i, 4); } rr(x, W * .55, H * .04, W * .34, H * .08, 6); sh(x, '#3a3f4a', 4); x.beginPath(); x.arc(W / 2, H * .58, W * .34, 0, TAU); sh(x, '#9aa3ad', LW); x.beginPath(); x.arc(W / 2, H * .58, W * .26, 0, TAU); sh(x, '#bfe6ff', LW2); x.beginPath(); x.arc(W * .42, H * .5, W * .07, 0, TAU); x.fillStyle = 'rgba(255,255,255,.7)'; x.fill(); } });
const powder = () => cut(.035, .045, (x, W, H) => { rr(x, 0, H * .1, W, H * .9, 6); sh(x, '#3fa7d6', LW2); x.beginPath(); x.moveTo(0, H * .1); x.lineTo(W * .5, 0); x.lineTo(W, H * .1); x.fillStyle = '#9fd0f0'; x.fill(); x.lineWidth = 4; x.stroke(); x.beginPath(); x.arc(W / 2, H * .5, W * .3, 0, TAU); sh(x, '#fffaf0', 4); txt(x, 'ผงซัก', W / 2, H * .46, H * .11, '#e8413a', 700); txt(x, 'ฟอก', W / 2, H * .58, H * .11, '#e8413a', 700); }, { ppm: 8000, ay: .1 });
const basket = () => cut(.05, .03, (x, W, H) => { x.beginPath(); x.moveTo(0, H * .2); x.lineTo(W, H * .2); x.lineTo(W * .9, H); x.lineTo(W * .1, H); x.closePath(); sh(x, '#e7c58a', LW2); for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(W * i / 6, H * .25); x.lineTo(W * (.1 + i * .133), H * .95); x.lineWidth = 3; x.stroke(); } for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(W * (.2 + i * .2), H * .18, W * .1, Math.PI, 0); sh(x, ['#fffaf0', '#e8413a', '#fffaf0', '#3fa7d6'][i], 4); } }, { ppm: 8000, pad: 20 });
const line = () => cut(.3, .02, (x, W, H) => { x.beginPath(); x.moveTo(0, H * .3); x.quadraticCurveTo(W / 2, H * .9, W, H * .3); x.lineWidth = 6; x.strokeStyle = INK; x.stroke(); }, { ppm: 4000, pad: 10, border: 0 });

const NC = 6, NF = 10;
let R = {};
await film({
  ep: 7, title: 'วันซักผ้า', cloth: '#3a6f9a', coverPose: { pose: 'hold', mood: 'happy' },
  FACTS: [[9.19, 12.8, 'ใส่ผงซักฟอกตามปริมาณบนฉลาก ใส่มากไม่ได้สะอาดขึ้น'], [19.92, 22.2, 'แยกผ้าขาวกับผ้าสีก่อนซัก ผ้าสีใหม่อาจสีตก']],
  VO, DUR, OPEN, TURN, RISE: { 1: 1.6, 2: TURN[1] - .5 }, FOLD: { 1: TURN[0] - .1, 2: 1e9 },
  pages: () => ({
    sky1: page(x => wallpaper(x, '#dbeef6', 'rgba(255,255,255,.4)', 22)),
    ground1: page(x => tiles(x, '#eef3f6', '#d7e1e8', 10)),
    sky2: page(x => sky(x, '#bfe6ff', '#fff6d8')),
    ground2: page(x => { x.fillStyle = '#9fd67a'; x.fillRect(0, 0, x.canvas.width, x.canvas.height); }),
  }),
  async build(c) {
    const { S, K, pop, makeBoss, THREE, cutMesh } = c;
    const grp = (item, x, y, z, P = S) => { const g = new THREE.Group(); g.add(cutMesh(item)); g.position.set(x, y, z); P.add(g); return g; };
    R.shelf = pop(K, sign(.08, .024, 'ห้องซักผ้า', { col: '#3fa7d6', shade: '#2a7fae', ink: '#fffaf0' }), .06, .22, .007, 1, { flat: true, d: .1 });
    R.washer = pop(S, washer(), .07, 0, .1, 1, { d: .3 });
    R.basket = pop(S, basket(), -.13, 0, .15, 1, { d: .35 });
    R.clothes = Array.from({ length: NC }, (_, i) => grp(i % 3 === 2 ? sock('#e8413a') : shirt(['#fffaf0', '#9fd0f0', '#fffaf0', '#ffd21f', '#fffaf0'][i % 5], .022), 0, 0, .15));
    R.powder = grp(powder(), .04, .12, .16);
    R.grains = Array.from({ length: 8 }, () => grp(drop('#f4f8ff'), 0, 0, .16));
    R.foam = Array.from({ length: NF }, (_, i) => grp(cloud(.05 + (i % 3) * .015, '#ffffff', { shade: '#cfe6f6' }), 0, 0, .17 + i * .001));
    R.boss = makeBoss(S);
    // spread 2 — backyard clothesline
    R.line = pop(K, line(), 0, .2, .008, 2, { flat: true, d: .05 });
    R.pinks = [-.11, -.04, .03, .1].map((x, i) => pop(K, shirt(i === 1 ? '#ff8fb1' : '#ffb6c9', .045), x, .14, .009, 2, { flat: true, d: .1 + i * .04 }));
    R.sock = grp(sock('#e8413a'), .07, .09, .16);
    R.bang = grp(bangCard(), 0, 0, .18);
    R.stars = [0, 1, 2, 3].map(() => grp(star(.008), 0, 0, .18));
  },
  update(t, c) {
    if (t > TURN[0] + .3 && t < TURN[1] - .5) R.boss.set({ vis: false });
    const B = R.boss, in1 = t < TURN[0] + .3, in2 = t > TURN[1] - .5, kw = R.washer.k ?? 0, rt = t;
    // clothes arc from the basket into the washer door
    R.clothes.forEach((g, i) => { const t0 = THROW + i * .3, u = eio(seg(t, t0, t0 + .5)); g.visible = in1 && t > t0 && u < 1; g.position.set(lerp(-.12, .07, u), lerp(.04, .055, u) + Math.sin(u * Math.PI) * .07, lerp(.16, .13, u)); g.rotation.z = u * 7; g.scale.setScalar(1 - u * .5); });
    // detergent box tips and pours
    const kp = back(seg(t, POUR - .3, POUR), 2) * (1 - seg(t, 7.3, 7.6)); R.powder.visible = in1 && kp > .01; R.powder.scale.setScalar(Math.max(kp, .001));
    const tip = eio(seg(t, POUR, POUR + .5)); R.powder.position.set(.04, .125, .16); R.powder.rotation.z = tip * 2.2 + (t > POUR + .5 ? Math.sin(rt * 20) * .1 : 0);
    R.grains.forEach((g, i) => { const ph = ((rt * 1.6 + i / 8) % 1); g.visible = in1 && t > POUR + .5 && t < 7.4; g.position.set(.045 + Math.sin(i * 3) * .008, .1 - ph * .05, .161); g.scale.setScalar(.6); });
    // foam spreads from the washer and fills the room
    R.foam.forEach((g, i) => {
      const t0 = FOAM + i * .18, u = eo(seg(t, t0, t0 + .9)), a = i * 2.4;
      const ex = .07 + Math.cos(a) * (.04 + i * .014), ey = .05 + Math.abs(Math.sin(a)) * (.03 + i * .011);
      g.visible = in1 && t > t0; g.position.set(lerp(.07, ex, u), lerp(.06, ey, u) + Math.sin(rt * 2 + i) * .003, .17 + i * .001); g.scale.setScalar(Math.max(.001, u * (1 + .06 * Math.sin(rt * 3 + i))));
    });
    if (in1) {
      const walking = t > 2.0 && t < 2.8, x = lerp(-.2, -.06, eio(seg(t, 2.0, 2.8)));
      const pose = walking ? 'walk' : t < POUR ? (t > THROW && t < THROW + NC * .3 ? (Math.sin(rt * 10) > 0 ? 'point' : 'hold') : 'stand') : t < FOAM ? 'point' : 'cheer';
      const mood = t < FOAM ? 'cool' : t < 9.2 ? 'shock' : 'sad';
      B.set({ vis: t > 1.9 && kw > .3, x: t > FOAM ? lerp(-.06, -.07, eio(seg(t, FOAM, FOAM + .6))) : x, z: .14, pose, mood, walk: walking ? rt * 10 : null, y: t > FOAM ? Math.abs(Math.sin(rt * 9)) * .006 : 0, rx: -(Math.PI / 2) * (1 - kw) });
    }
    // --- spread 2
    const ks = back(seg(t, SOCK, SOCK + .35), 2) * (1 - seg(t, 19.7, 19.95)); R.sock.visible = in2 && ks > .01; R.sock.scale.setScalar(Math.max(ks * 1.8, .001)); R.sock.rotation.z = Math.sin(rt * 4) * .2;
    if (in2) {
      const kB = back(seg(t, TURN[1] - .2, TURN[1] + .3), 1.7), pink = t > PINK;
      const pose = t < 17.6 ? 'stand' : t < 19.9 ? 'point' : t < PINK ? 'hold' : t < 24.9 ? (Math.sin(rt * 5) > 0 ? 'cheer' : 'stand') : 'hold';
      const mood = t < 15.0 ? 'cool' : t < PINK ? 'shock' : 'happy';
      B.set({ vis: true, x: -.05, z: .16, pose, mood, outfit: pink ? 'pink' : undefined, y: pink && t < 24.9 ? Math.abs(Math.sin(rt * 5)) * .006 : 0, rx: -(Math.PI / 2) * (1 - kB) });
    }
    const kb = back(seg(t, 15.0, 15.25), 2.4) * (1 - seg(t, 16.4, 16.6)); R.bang.visible = in2 && kb > .01; R.bang.position.set(-.02, .125, .18); R.bang.scale.setScalar(Math.max(kb, .001));
    R.stars.forEach((g, i) => { const u = seg(t, PINK + i * .1, PINK + .9 + i * .1); g.visible = in2 && u > 0 && u < 1; const a = i * 1.6; g.position.set(-.05 + Math.cos(a) * .05 * eo(u), .06 + Math.sin(a) * .06 * eo(u), .18); g.scale.setScalar(Math.max(.001, Math.sin(u * Math.PI))); g.rotation.z = u * 3; });
  },
  SHOTS: [
    [0, [[0, [0, 1.15, .62, 0, 0, .16, 1.0]], [1.6, [0, .7, .82, 0, .03, .14, 1.2]], [2.8, [-.02, .12, .6, -.02, .08, .14, 1.6]]]],
    [2.8, [[2.8, [-.03, .12, .68, -.03, .08, .13, 1.45]], [4.9, [-.01, .12, .66, -.01, .08, .13, 1.45]]]],
    [4.9, [[4.9, [.01, .13, .62, .01, .09, .13, 1.5]], [7.6, [.01, .13, .6, .01, .09, .13, 1.5]]]],
    [7.6, [[7.6, [.0, .12, .66, .0, .08, .13, 1.45]], [12.9, [-.01, .12, .62, -.01, .08, .13, 1.45]]]],
    [12.9, [[12.9, [.24, .26, .58, 0, .08, .12, 1.4]], [14.9, [.12, .22, .62, 0, .08, .12, 1.4]]]],
    [14.9, [[14.9, [-.03, .12, .54, -.03, .08, .13, 1.7]], [17.6, [-.03, .12, .5, -.03, .08, .13, 1.7]]]],
    [17.6, [[17.6, [.0, .13, .6, .0, .09, .13, 1.55]], [19.9, [.0, .13, .58, .0, .09, .13, 1.55]]]],
    [19.9, [[19.9, [-.01, .13, .62, -.01, .09, .13, 1.5]], [22.2, [-.01, .13, .6, -.01, .09, .13, 1.5]]]],
    [22.2, [[22.2, [-.04, .12, .5, -.04, .08, .13, 1.7]], [25.0, [-.04, .12, .48, -.04, .08, .13, 1.7]], [28.0, [-.01, .14, .62, -.01, .08, .12, 1.5]], [30, [0, .7, .85, 0, .05, .13, 1.2]]]],
  ],
  BUB: [[4.9, 7.5, 'ใส่เยอะ ๆ จะได้สะอาด!', () => toHead()], [25.0, 29.3, 'ทีมชมพูถาวร!', () => toHead()]],
  ACT: [[FOAM + .1, 9.1, 'ฟองล้น!', 270, 200, ['#ffffff', '#3fa7d6']], [PINK + .1, 24.8, 'สีชมพูก็หล่อ!', 230, 160, ['#ff8fb1', '#e8413a']]],
  events(ev) {
    for (let t = 2.0; t < 2.8; t += .3) ev(t, 'squeak', { v: .2 });
    for (let i = 0; i < NC; i++) ev(THROW + i * .3, 'whoosh', { v: .3 });
    ev(POUR - .3, 'pop'); ev(POUR + .5, 'whir', { dur: 1.8 }); ev(FOAM, 'boing'); for (let i = 0; i < NF; i += 2) ev(FOAM + i * .18, 'pop', { v: .4 });
    ev(TURN[1] + .1, 'glock', { n: 2 }); ev(15.0, 'bang'); ev(15.05, 'hit', { chord: 'clu2' }); ev(SOCK, 'boing'); ev(PINK, 'sparkle'); ev(PINK + .05, 'glock', { n: 3 });
    [[0, 2.8, 'F6', 'toy'], [2.8, 7.6, 'Bb6', 'groove'], [7.6, 13.0, 'C9', 'party'], [14.9, 22.0, 'Dm7', 'lazy'], [22.2, 29.0, 'F6', 'groove']].forEach(([a, b, ch, st]) => ev(a, 'mus', { t1: b, chord: ch, style: st }));
    ev(29.3, 'button');
  },
});
function toHead() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, 0, A.BOSS.hm * 1.02, 0); }
