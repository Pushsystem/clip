// บอสหมู ซีซั่น 2 ตอนที่ 3: ปลูกผัก — seed, water, wait, wait, a whole sack of fertiliser; page turn: a vegetable through the clouds, and a boss afraid of heights.
import { film, seg, ss, eio, eo, ei, back, lerp, clamp, spring, TAU, A } from './common/core.js';
const { cut, box, sign, cloud, bangCard, star, drop, page, wallpaper, tiles, wood, rug, sky, gx, gz, PW, PH, txt, rr, sh, blob, crescent, shade, LW, LW2, INK } = A;

const VO = { v1: 1.0, v2: 4.0, v3: 6.9, v4: 9.2, v5: 11.7, v6: 17.5, v7: 18.9, v8: 22.3 };
const DUR = 30, OPEN = [.4, 2.0], TURN = [14.9, 17.1];
const SEED = [4.3, 4.8], WATER = [5.1, 6.4], DAY1 = [6.5, 7.4], DAY2 = [8.8, 9.7], SACK = [12.0, 12.4], POUR = [12.6, 14.2];
const GROW = [18.9, 20.2], CLING = 21.2;

// ---------------------------------------------------------------- props
const bed = () => box(.12, .03, '#7a4f2e', { dy: 12, draw: (x, W, H) => { rr(x, -4, 0, W + 8, H * .3, 10); sh(x, '#5b3a21', LW2); x.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(W * (.08 + i * .105), H * .15, 7, 0, TAU); x.fill(); } } });
const fence = () => box(.2, .04, '#f4ecd9', { dy: 0, draw: (x, W, H) => { x.clearRect(0, 0, W, H); for (let i = 0; i < 10; i++) { const px = W * (.02 + i * .1); x.beginPath(); x.moveTo(px, H); x.lineTo(px, H * .15); x.lineTo(px + W * .035, 0); x.lineTo(px + W * .07, H * .15); x.lineTo(px + W * .07, H); x.closePath(); sh(x, '#fffaf0', LW2); } rr(x, 0, H * .45, W, H * .12, 4); sh(x, '#f4ecd9', LW2); } });
const sun = () => cut(.04, .04, (x, W, H) => { for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; x.save(); x.translate(W / 2, H / 2); x.rotate(a); x.beginPath(); x.moveTo(W * .3, -10); x.lineTo(W * .48, 0); x.lineTo(W * .3, 10); x.closePath(); sh(x, '#ffb21f', 4); x.restore(); } x.beginPath(); x.arc(W / 2, H / 2, W * .3, 0, TAU); sh(x, '#ffd21f', LW); }, { ppm: 7000, ay: .5 });
const moon = () => cut(.03, .03, (x, W, H) => { x.beginPath(); x.arc(W / 2, H / 2, W * .46, -1.2, 2.4); x.arc(W * .66, H * .36, W * .36, 2.2, -1.0, true); x.closePath(); sh(x, '#fff3b0', LW); }, { ppm: 7000, ay: .5 });
const seed = () => cut(.006, .008, (x, W, H) => { blob(x, W / 2, H / 2, W * .45, H * .45, .05, 2); sh(x, '#8a5a2a', 4); }, { ppm: 9000, ay: .5, border: 6 });
const can = () => cut(.04, .03, (x, W, H) => { x.beginPath(); x.moveTo(W * .7, H * .5); x.lineTo(W, H * .1); x.lineTo(W, H * .25); x.lineTo(W * .74, H * .7); x.closePath(); sh(x, '#4fa3d9', LW2); rr(x, W * .1, H * .3, W * .6, H * .7, 12); sh(x, '#5fb8ee', LW); x.beginPath(); x.arc(W * .4, H * .3, W * .2, Math.PI, 0); x.lineWidth = 12; x.strokeStyle = INK; x.stroke(); }, { ppm: 8000, ax: .3, ay: .6 });
const sack = () => cut(.04, .05, (x, W, H) => { x.beginPath(); x.moveTo(W * .15, H * .12); x.quadraticCurveTo(W * .5, 0, W * .85, H * .12); x.lineTo(W * .95, H * .95); x.quadraticCurveTo(W * .5, H, W * .05, H * .95); x.closePath(); sh(x, '#d7b47a', LW); txt(x, 'ปุ๋ย', W / 2, H * .5, H * .26, '#5b3a21', 700); txt(x, 'สูตรบอส', W / 2, H * .76, H * .12, '#5b3a21', 600); }, { ppm: 8000, ay: .5 });
const sprout = () => cut(.012, .014, (x, W, H) => { x.beginPath(); x.moveTo(W / 2, H); x.lineTo(W / 2, H * .4); x.lineWidth = 8; x.strokeStyle = '#3d9a3a'; x.stroke(); for (const s of [-1, 1]) { blob(x, W / 2 + s * W * .22, H * .3, W * .22, H * .14, .1, s + 3); sh(x, '#6fd15a', 4); } }, { ppm: 9000, border: 8 });
const stalk = () => cut(.07, .27, (x, W, H) => {
  const p = () => { x.beginPath(); x.moveTo(W * .42, H); for (let i = 0; i <= 20; i++) { const y = H * (1 - i / 20); x.lineTo(W * .42 + Math.sin(i * .9) * W * .08 + (i / 20) * W * .05, y); } for (let i = 20; i >= 0; i--) { const y = H * (1 - i / 20); x.lineTo(W * .58 + Math.sin(i * .9) * W * .08 + (i / 20) * W * .02, y); } x.closePath(); };
  crescent(x, p, '#2f8a3a', 14, 0, '#4fbf4a'); p(); sh(x, null, LW);
  for (let i = 1; i < 9; i++) { const y = H * (1 - i / 9.5), s = i % 2 ? 1 : -1, cx = W * .5 + Math.sin(i * 2) * W * .06; x.save(); x.translate(cx, y); x.rotate(s * .5); blob(x, s * W * .2, 0, W * .2, H * .018, .08, i); sh(x, '#6fd15a', LW2); x.restore(); }
}, { ppm: 4200 });
const cabbage = () => cut(.07, .06, (x, W, H) => { for (const [cx, cy, r, c] of [[.25, .6, .3, '#4fbf4a'], [.75, .6, .3, '#4fbf4a'], [.5, .55, .38, '#8fe07a'], [.5, .62, .26, '#c6f2a6']]) { blob(x, W * cx, H * cy, W * r, H * r * 1.05, .06, cx * 10); sh(x, c, LW); } x.beginPath(); x.moveTo(W * .5, H * .3); x.lineTo(W * .5, H * .85); x.lineWidth = 6; x.strokeStyle = '#4f9a3a'; x.stroke(); }, { ppm: 6000, ay: .5 });
const dayCard = n => sign(.06, .02, n, { col: '#fffaf0', shade: '#e0d6c0' });

let R = {};
await film({
  ep: 3, title: 'ปลูกผัก', cloth: '#3f7a3a', coverPose: { pose: 'hold', mood: 'happy' },
  VO, DUR, OPEN, TURN, RISE: { 1: 1.6, 2: TURN[1] - .5 }, FOLD: { 1: TURN[0] - .1, 2: 1e9 },
  pages: () => ({
    sky1: page(x => { sky(x, '#8fd0f0', '#d8f0f6'); x.fillStyle = '#7cc46a'; x.beginPath(); x.ellipse(PW * .25, PH * 1.05, PW * .45, PH * .3, 0, 0, TAU); x.fill(); x.fillStyle = '#5fae54'; x.beginPath(); x.ellipse(PW * .8, PH * 1.08, PW * .4, PH * .28, 0, 0, TAU); x.fill(); }),
    ground1: page(x => { x.fillStyle = '#8fc96a'; x.fillRect(0, 0, PW, PH); x.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 400; i++) x.fillRect((i * 733) % PW, (i * 397) % PH, 6, 16); }),
    sky2: page(x => { sky(x, '#ffc58a', '#bfe8f6'); }),
    ground2: page(x => { x.fillStyle = '#8fc96a'; x.fillRect(0, 0, PW, PH); x.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 400; i++) x.fillRect((i * 733) % PW, (i * 397) % PH, 6, 16); }),
  }),
  async build(c) {
    const { S, K, pop, makeBoss, THREE, cutMesh } = c;
    const grp = (item, x, y, z, P = S) => { const g = new THREE.Group(); g.add(cutMesh(item)); g.position.set(x, y, z); P.add(g); return g; };
    // spread 1 — the vegetable patch
    R.fence = pop(K, fence(), 0, .0, .006, 1, { flat: true, d: .05 });
    R.sign = pop(S, sign(.06, .022, 'แปลงผักบอส', { col: '#fffaf0', shade: '#e0d6c0' }), .1, .0, .06, 1, { d: .2 });
    R.bed = pop(S, bed(), .02, 0, .11, 1, { d: .3 });
    R.sun = grp(sun(), .1, .23, .008, K); R.moon = grp(moon(), -.1, .23, .008, K);
    R.seed = grp(seed(), 0, 0, .135);
    R.can = grp(can(), 0, 0, .15);
    R.water = [0, 1, 2, 3, 4].map(() => grp(drop(), 0, 0, .14));
    R.day = ['หนึ่งวัน', 'สองวัน'].map(s => grp(dayCard(s), .02, .085, .13));
    R.q = [0, 1].map(() => grp(bangCard('?', '#ffd21f'), .02, .06, .14));
    R.sack = grp(sack(), 0, 0, .16);
    R.grains = [0, 1, 2, 3, 4, 5, 6].map(() => grp(drop('#8a5a2a'), 0, 0, .14));
    R.boss = makeBoss(S);
    // spread 2 — the next morning
    R.sun2 = grp(sun(), .12, .2, .008, K);
    R.bed2 = pop(S, bed(), .02, 0, .11, 2, { d: .1 });
    R.stalk = grp(stalk(), .02, .028, .112);
    R.cab = grp(cabbage(), .025, .255, .113);
    R.clouds = [[-.08, .19, .13, .07], [.11, .2, .12, .06], [-.03, .215, .118, .06], [.07, .17, .14, .05]].map(([x, y, z, w]) => grp(cloud(w), x, y, z));
    R.sweat = [0, 1, 2].map(() => grp(drop(), 0, 0, .14));
  },
  update(t, c) {
    if (t > TURN[0] + .3 && t < TURN[1] - .5) R.boss.set({ vis: false });
    const B = R.boss, kb = R.bed.k ?? 0, in1 = t < TURN[0] + .3, in2 = t > TURN[1] - .5;
    // day/night: sun sets, moon rises, twice
    const night = Math.max(Math.sin(Math.PI * seg(t, DAY1[0], DAY1[1])), Math.sin(Math.PI * seg(t, DAY2[0], DAY2[1])));
    R.sun.visible = in1 && t > 1.8; R.sun.position.set(.11, .23 - night * .2, .008); R.sun.rotation.z = t * .5;
    R.moon.visible = in1 && night > .02; R.moon.position.set(-.1, .03 + night * .2, .008);
    // boss
    let bx = -.06, pose = 'stand', mood = 'cool', walk = null, by = 0;
    if (t < 3.6) { bx = lerp(-.2, -.06, eio(seg(t, 2.4, 3.6))); pose = t > 2.4 ? 'walk' : 'stand'; walk = (bx + .2) / .018 * Math.PI; }
    else if (t < SEED[1]) pose = t > SEED[0] - .3 ? 'point' : 'hold';
    else if (t < WATER[1]) pose = 'hold';
    else if (t < 11.6) { mood = (t > DAY1[1] && t < 8.6) || t > DAY2[1] ? 'shock' : 'cool'; pose = 'stand'; by = Math.abs(Math.sin(t * 3)) * .002; }
    else if (t < POUR[1]) { pose = t > POUR[0] ? 'hold' : 'stand'; mood = t > POUR[0] ? 'smug' : 'cool'; }
    else { pose = 'cheer'; mood = 'happy'; by = Math.abs(Math.sin(t * 7)) * .006; }
    if (in1) B.set({ vis: t > 2.3 && kb > .5, x: bx, y: by, z: .15, pose, mood, walk, rx: -(Math.PI / 2) * (1 - kb) });
    // seed falls into the bed
    const su = seg(t, SEED[0], SEED[1]); R.seed.visible = in1 && t > SEED[0] && t < 6.0; R.seed.position.set(lerp(-.035, .02, su), lerp(.06, .03, ei(su)) + Math.sin(su * Math.PI) * .02, .135);
    // watering can tilts, drops fall
    const cu = seg(t, WATER[0], WATER[1]); R.can.visible = in1 && t > WATER[0] - .2 && t < WATER[1] + .2;
    R.can.position.set(-.03, .055, .158); R.can.rotation.z = -.6 * Math.sin(Math.PI * cu);
    R.water.forEach((g, i) => { const u = ((t * 2.4 + i / 5) % 1); g.visible = in1 && t > WATER[0] + .2 && t < WATER[1] - .1; g.position.set(.005 + i * .004, .07 - u * .04, .14); });
    // day cards + question marks
    R.day.forEach((g, i) => { const t0 = i ? DAY2[1] - .3 : DAY1[1] - .3, k = back(seg(t, t0, t0 + .3), 2) * (1 - seg(t, t0 + 1.7, t0 + 1.9)); g.visible = in1 && k > .01; g.scale.setScalar(Math.max(k, .001)); g.position.set(.06, .12, .13); });
    R.q.forEach((g, i) => { const t0 = i ? DAY2[1] + .6 : DAY1[1] + .4, k = back(seg(t, t0, t0 + .25), 2.4) * (1 - seg(t, t0 + 1.0, t0 + 1.2)); g.visible = in1 && k > .01; g.scale.setScalar(Math.max(k, .001)); g.position.set(.02, .045 + Math.sin(t * 4) * .003, .14); });
    // the sack: pops into the boss's hands, tips over the bed, everything goes in
    const ks = back(seg(t, SACK[0], SACK[1]), 2), pu = eio(seg(t, POUR[0], POUR[0] + .5));
    R.sack.visible = in1 && ks > .01 && t < POUR[1] + .1; R.sack.scale.setScalar(Math.max(ks, .001) * (1 - .3 * seg(t, POUR[0] + .5, POUR[1])));
    R.sack.position.set(lerp(-.035, .01, pu), lerp(.05, .085, pu), .16); R.sack.rotation.z = -1.35 * pu + Math.sin(t * 20) * .05 * pu;
    R.grains.forEach((g, i) => { const u = ((t * 3 + i / 7) % 1); g.visible = in1 && t > POUR[0] + .4 && t < POUR[1]; g.position.set(.0 + (i % 3) * .01 + Math.sin(i) * .006, .075 - u * .045, .14); });
    // --- spread 2: the stalk shoots up through the clouds
    const kg = back(seg(t, GROW[0], GROW[1]), 1.3);
    R.sun2.visible = in2; R.sun2.position.set(.12, lerp(.04, .2, eo(seg(t, TURN[1] - .3, 18.6))), .008); R.sun2.rotation.z = t * .5;
    R.stalk.visible = in2 && kg > .01; R.stalk.scale.set(1 + .1 * Math.sin(t * 2) * (1 - seg(t, GROW[0], GROW[1])), Math.max(kg, .001) * .85, 1);
    R.cab.visible = in2 && kg > .9; R.cab.scale.setScalar(Math.max(.001, back(seg(t, GROW[1] - .2, GROW[1] + .2), 2)));
    R.clouds.forEach((g, i) => { const k = back(seg(t, GROW[0] + .3 + i * .12, GROW[0] + .6 + i * .12), 2); g.visible = in2 && k > .01; g.scale.setScalar(Math.max(k, .001)); g.position.x += Math.sin(t * .6 + i) * .00006; });
    if (in2) {
      const kB = back(seg(t, TURN[1] - .2, TURN[1] + .3), 1.7);
      if (t < CLING) B.set({ vis: true, x: -.06, y: t > GROW[0] ? Math.abs(Math.sin(t * 7)) * .008 : 0, z: .15, pose: t > GROW[0] ? 'cheer' : 'stand', mood: t > GROW[0] ? 'shock' : 'cool', rx: -(Math.PI / 2) * (1 - kB) });
      else { const cu2 = eio(seg(t, CLING, CLING + .7)); B.set({ vis: true, x: lerp(-.06, .0, cu2), y: lerp(0, .1, cu2) + Math.sin(t * 40) * .0012, z: .135, pose: 'cling', mood: 'scared', s: .8, rz: Math.sin(t * 40) * .02, rx: 0 }); }
    }
    R.sweat.forEach((g, i) => { const u = ((t * 1.6 + i / 3) % 1); g.visible = in2 && t > CLING + .8; g.position.set(.0 + (i - 1) * .02 * (1 + u), .18 + Math.sin(u * Math.PI) * .01 - u * .012, .15); g.scale.setScalar(.8 - u * .4); });
  },
  SHOTS: [
    [0, [[0, [0, 1.15, .62, 0, 0, .16, 1.0]], [1.6, [0, .7, .82, 0, .03, .14, 1.2]], [3.4, [-.02, .15, .62, -.02, .08, .1, 1.6]]]],
    [3.4, [[3.4, [-.02, .15, .62, -.02, .08, .1, 1.6]], [6.4, [-.015, .13, .54, -.015, .07, .12, 1.7]]]],
    [6.4, [[6.4, [.0, .16, .66, .0, .1, .08, 1.5]], [11.4, [.0, .15, .6, .0, .09, .08, 1.5]]]],
    [11.4, [[11.4, [-.01, .13, .52, -.01, .07, .12, 1.8]], [14.9, [-.01, .12, .5, -.01, .07, .12, 1.8]]]],
    [14.9, [[14.9, [.24, .26, .58, 0, .08, .12, 1.4]], [17.3, [.12, .22, .62, 0, .08, .12, 1.4]]]],
    [17.3, [[17.3, [.0, .12, .62, .0, .07, .12, 1.5]], [18.9, [.0, .12, .64, .0, .08, .12, 1.5]], [20.6, [.01, .17, .66, .01, .14, .1, 1.4]]]],
    [20.6, [[20.6, [.01, .17, .66, .01, .14, .1, 1.4]], [22.0, [.0, .16, .5, .0, .13, .12, 1.7]], [26.0, [.0, .16, .46, .0, .13, .12, 1.8]]]],
    [26.0, [[26.0, [.01, .17, .62, .01, .14, .1, 1.5]], [28.6, [.01, .17, .64, .01, .14, .1, 1.5]], [30, [0, .7, .85, 0, .05, .13, 1.2]]]],
  ],
  BUB: [[POUR[0] + .2, 14.6, 'ใส่หมดนี่แหละ โตไว!', () => toHead()], [25.0, 29.4, 'ใครก็ได้... ช่วยบอสด้วย!', () => toSide()]],
  ACT: [[19.4, 21.0, 'ทะลุเมฆ!', 250, 180, ['#8fe07a', '#2f9a3a']]],
  events(ev) {
    ev(SEED[0], 'whoosh'); ev(SEED[1], 'click'); ev(WATER[0] + .2, 'sizzle', { dur: 1.2 });
    for (const d of [DAY1, DAY2]) { ev(d[0], 'whoosh'); ev((d[0] + d[1]) / 2, 'glock', { n: 0 }); ev(d[1] - .3, 'pop'); }
    ev(DAY1[1] + .4, 'boing'); ev(DAY2[1] + .6, 'boing');
    ev(SACK[0], 'pop'); ev(POUR[0] + .4, 'rustle'); ev(POUR[0] + .6, 'crunch'); ev(POUR[0] + 1.0, 'rustle'); ev(POUR[0] + 1.3, 'thud');
    ev(TURN[1] + .3, 'glock', { n: 4 }); ev(GROW[0], 'whir', { dur: 1.3 }); ev(GROW[0] + .1, 'boing'); ev(GROW[1] - .1, 'pop');
    [0, 1, 2, 3].forEach(i => ev(GROW[0] + .3 + i * .12, 'pop', { v: .6 })); ev(GROW[1], 'sparkle'); ev(GROW[0] + .2, 'hit', { chord: 'C69' });
    ev(CLING, 'whoosh'); ev(CLING + .8, 'squeak'); ev(23.5, 'squeak'); ev(26.0, 'squeak');
    [[0, 3.4, 'F6', 'toy'], [3.4, 6.4, 'Bb6', 'toy'], [6.4, 11.4, 'F6', 'lazy'], [11.4, 14.6, 'C9', 'party'], [17.2, 21.0, 'F6', 'toy'], [21.0, 29.0, 'Dm7', 'tense']].forEach(([a, b, ch, st]) => ev(a, 'mus', { t1: b, chord: ch, style: st }));
    ev(CLING + .7, 'hit', { chord: 'clu2' }); ev(29.3, 'button');
  },
});
function toSide() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, -.04, A.BOSS.hm * .9, 0); }
function toHead() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, 0, A.BOSS.hm * 1.02, 0); }
