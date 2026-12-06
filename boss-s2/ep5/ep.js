// บอสหมู ซีซั่น 2 ตอนที่ 5: ประชุมออนไลน์ — suit on top, pajamas below, mic off; page turn: he stands up on camera. Facts: the 20-20-20 rule, move often.
import { film, seg, ss, eio, eo, ei, back, lerp, clamp, TAU, A } from './common/core.js';
import { makeCrit } from './common/cast.js';
const { cut, box, sign, cloud, bangCard, star, drop, page, wallpaper, tiles, wood, rug, sky, PW, PH, txt, rr, sh, blob, crescent, shade, LW, LW2, INK } = A;

const VO = { v1: 0.6, v2: 2.91, v3: 4.46, v4: 6.37, v5: 8.9, v6: 10.36, v7: 13.59, v8: 16.97, v9: 19.07, v10: 21.24, v11: 23.98, v12: 25.98 };
const DUR = 30, OPEN = [.4, 2.0], TURN = [17.2, 19.0];
const PEEK = [4.5, 6.3], MUTE = 8.9, LOOK = [13.6, 16.6], STAND = 19.2, STRETCH = 21.3;

// ---------------------------------------------------------------- props
const crHead = (x, cx, cy, s, o) => { const c = A.cv(300, 500); A.drawCritter(c.getContext('2d'), 300, 500, o); x.drawImage(c, 0, 0, 300, 300, cx - s / 2, cy - s / 2, s, s); };
const micOff = (x, cx, cy, r) => { x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fillStyle = '#e8413a'; x.fill(); x.lineWidth = r * .14; x.strokeStyle = '#fffaf0'; rr(x, cx - r * .22, cy - r * .55, r * .44, r * .7, r * .22); x.stroke(); x.beginPath(); x.arc(cx, cy - r * .05, r * .38, .2, Math.PI - .2); x.stroke(); x.beginPath(); x.moveTo(cx - r * .6, cy - r * .6); x.lineTo(cx + r * .6, cy + r * .6); x.stroke(); };
const TEAM = [{ kind: 'cat', body: '#5f8fd0' }, { kind: 'rabbit', body: '#e8817a' }, { kind: 'duck', body: '#6fb39d' }];
const laptop = () => cut(.075, .055, (x, W, H) => {
  rr(x, W * .04, 0, W * .92, H * .82, 12); sh(x, '#2f3540', LW); rr(x, W * .08, H * .05, W * .84, H * .7, 6); sh(x, '#1d2430', 4);
  const tw = W * .41, th = H * .33; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j], k) => { const tx = W * .09 + i * (tw + W * .01), ty = H * .06 + j * (th + H * .02); rr(x, tx, ty, tw, th, 6); x.fillStyle = ['#cfe3f6', '#f6dccf', '#d6f0d0', '#f2e6c8'][k]; x.fill(); if (k < 3) crHead(x, tx + tw / 2, ty + th * .58, th * 1.0, TEAM[k]); else { const c = A.cv(300, 300); A.drawHead(c.getContext('2d'), 150, 170, 110, 'cool'); x.drawImage(c, tx + tw / 2 - th * .5, ty, th, th); micOff(x, tx + tw * .85, ty + th * .78, th * .16); } });
  x.beginPath(); x.moveTo(0, H * .84); x.lineTo(W, H * .84); x.lineTo(W * .94, H); x.lineTo(W * .06, H); x.closePath(); sh(x, '#9aa3ad', LW2);
}, { ppm: 9000 });
const desk = () => box(.15, .05, '#c98d55', { dy: 12, draw: (x, W, H) => { rr(x, -6, 0, W + 12, H * .18, 8); sh(x, '#e0a86c', LW2); rr(x, W * .64, H * .32, W * .3, H * .3, 6); sh(x, '#b0733f', LW2); x.beginPath(); x.arc(W * .79, H * .47, 6, 0, TAU); x.fillStyle = INK; x.fill(); } });
const shelf = () => box(.06, .1, '#b0733f', { dx: 0, dy: 10, draw: (x, W, H) => { for (let j = 0; j < 3; j++) { for (let i = 0; i < 5; i++) { rr(x, W * (.08 + i * .17), H * (.06 + j * .32), W * .13, H * .24, 3); x.fillStyle = ['#e8413a', '#3fa7d6', '#ffd21f', '#7ad36a', '#9a6fc0'][(i + j) % 5]; x.fill(); } x.fillStyle = '#8a5a2a'; x.fillRect(0, H * (.3 + j * .32), W, 8); } } });
const win = () => box(.07, .07, '#bfe6ff', { dy: 10, draw: (x, W, H) => { x.fillStyle = '#7cc46a'; x.beginPath(); x.ellipse(W * .5, H, W * .6, H * .3, 0, 0, TAU); x.fill(); x.fillStyle = '#4f9a3a'; x.beginPath(); x.arc(W * .7, H * .62, W * .12, 0, TAU); x.fill(); x.fillStyle = '#fffaf0'; x.fillRect(W * .47, 0, W * .06, H); x.fillRect(0, H * .47, W, H * .06); } });
const bigScreen = () => box(.26, .17, '#2f3540', { dx: 0, dy: 16, draw: (x, W, H) => { rr(x, W * .03, H * .05, W * .94, H * .9, 10); sh(x, '#e9eef2', LW2); rr(x, W * .03, H * .82, W * .94, H * .13, 8); x.fillStyle = '#3a3f4a'; x.fill(); micOff(x, W * .45, H * .885, H * .045); x.beginPath(); x.arc(W * .55, H * .885, H * .045, 0, TAU); x.fillStyle = '#3fa7d6'; x.fill(); txt(x, 'ประชุมบอส', W * .15, H * .885, H * .05, '#fffaf0', 600); } });
const tile = o => box(.05, .036, '#cfe3f6', { dx: 0, dy: 8, draw: (x, W, H) => crHead(x, W / 2, H * .6, H * 1.05, o) });
const bang = () => bangCard('!', '#ff4b3a');

let R = {};
await film({
  ep: 5, title: 'ประชุมออนไลน์', cloth: '#2c6e8f', coverPose: { pose: 'point', mood: 'smug' },
  FACTS: [[10.36, 17.0, 'กฎ 20-20-20: ทุก 20 นาที มองไกล 20 ฟุต (6 ม.) นาน 20 วินาที'], [21.24, 24.6, 'นั่งนาน ๆ ให้ลุกขยับตัวบ่อย ๆ']],
  VO, DUR, OPEN, TURN, RISE: { 1: 1.6, 2: TURN[1] - .5 }, FOLD: { 1: TURN[0] - .1, 2: 1e9 },
  pages: () => ({
    sky1: page(x => wallpaper(x, '#f3e3c3', 'rgba(255,255,255,.3)', 16)),
    ground1: page(x => { wood(x, '#d9a86e'); rug(x, 0, .19, 600, 200, '#9ad3c0', '#6fb39d'); }),
    sky2: page(x => { wallpaper(x, '#dbe6f2', 'rgba(255,255,255,.4)', 24); }),
    ground2: page(x => { wood(x, '#d9a86e'); rug(x, 0, .19, 600, 200, '#9ad3c0', '#6fb39d'); }),
  }),
  async build(c) {
    const { S, K, pop, makeBoss, THREE, cutMesh } = c;
    const grp = (item, x, y, z, P = S) => { const g = new THREE.Group(); g.add(cutMesh(item)); g.position.set(x, y, z); P.add(g); return g; };
    R.win = pop(K, win(), -.1, .13, .006, 1, { flat: true, d: .05 });
    R.shelf = pop(K, shelf(), .11, .06, .006, 1, { flat: true, d: .15 });
    R.desk = pop(S, desk(), .0, 0, .17, 1, { manual: true });
    R.laptop = grp(laptop(), .04, .05, .172);
    R.mic = grp((() => cut(.03, .03, (x, W, H) => micOff(x, W / 2, H / 2, W * .48), { ppm: 8000, ay: .5, border: 10 }))(), .04, .13, .18);
    R.chair = pop(S, box(.05, .03, '#3a4a6a', { dx: 10 }), -.02, 0, .13, 1, { d: .3 });
    R.boss = makeBoss(S);
    R.bang = grp(bang(), 0, 0, .18);
    // spread 2 — inside the call
    R.screen = pop(K, bigScreen(), 0, .045, .006, 2, { flat: true, d: .05 });
    R.tiles = TEAM.map((o, i) => [grp(tile(o), -.08 + i * .08, .19, .009, K), grp(tile({ ...o, mood: 'shock' }), -.08 + i * .08, .19, .0092, K)]);
  },
  update(t, c) {
    if (t > TURN[0] + .3 && t < TURN[1] - .5) R.boss.set({ vis: false });
    const B = R.boss, in1 = t < TURN[0] + .3, in2 = t > TURN[1] - .5;
    const fold1 = ss(seg(t, TURN[0] - .1, TURN[0] + .3));
    // the desk is a pull-tab: it flips down to show what's under it, then back up
    const rise = back(seg(t, 1.9, 2.4), 1.7), peek = eio(seg(t, PEEK[0], PEEK[0] + .4)) * (1 - eio(seg(t, PEEK[1] - .4, PEEK[1])));
    const kd = Math.min(rise, 1 - fold1) * (1 - peek * .92);
    R.desk.g.visible = in1 && kd > .01; R.desk.g.rotation.x = -(Math.PI / 2) * (1 - kd);
    const kl = Math.min(rise, 1 - fold1); R.laptop.visible = in1 && kl > .05 && peek < .2; R.laptop.rotation.x = -(Math.PI / 2) * (1 - kl);
    const km = back(seg(t, MUTE, MUTE + .3), 2.4) * (1 - seg(t, 10.6, 10.9)); R.mic.visible = in1 && km > .01; R.mic.scale.setScalar(Math.max(km, .001) * (1 + Math.sin(t * 12) * .05));
    if (in1) {
      const talking = t > 6.3 && t < MUTE + .1, looking = t > LOOK[0] && t < LOOK[1];
      const pose = talking ? (Math.sin(t * 3) > 0 ? 'point' : 'stand') : t > MUTE && t < 10.3 ? 'cheer' : looking ? 'point' : t > PEEK[0] && t < PEEK[1] ? 'hold' : 'stand';
      const mood = t > MUTE && t < 10.5 ? 'shock' : looking ? 'happy' : t > 2.9 && t < PEEK[0] ? 'smug' : 'cool';
      B.set({ vis: kd > .3 || peek > .1, x: -.02, z: .15, y: .026, pose, mood, outfit: 'pj', face: looking ? -1 : 1, rx: -(Math.PI / 2) * Math.max(1 - Math.min(rise, 1), fold1) });
    }
    const kb = back(seg(t, MUTE + .05, MUTE + .3), 2.4) * (1 - seg(t, 10.2, 10.4)); R.bang.visible = in1 && kb > .01; R.bang.position.set(.01, .145, .17); R.bang.scale.setScalar(Math.max(kb, .001));
    // --- spread 2
    R.tiles.forEach(([a, b], i) => { const k = back(seg(t, TURN[1] - .3 + i * .15, TURN[1] + i * .15), 2) ; const sh2 = t > STAND + .3; a.visible = in2 && k > .01 && !sh2; b.visible = in2 && k > .01 && sh2; [a, b].forEach(g => { g.scale.setScalar(Math.max(k, .001)); g.position.y = .19 + (sh2 ? Math.abs(Math.sin(t * 8 + i)) * .003 : 0); }); });
    if (in2) {
      const kB = back(seg(t, TURN[1] - .2, TURN[1] + .3), 1.7);
      const su = eio(seg(t, STAND, STAND + .5)), walking = t > 19.7 && t < 20.4;
      const pose = t < STAND ? 'stand' : walking ? 'walk' : t > STRETCH && t < 23.8 ? (Math.sin(t * 3) > 0 ? 'cheer' : 'stand') : t > 23.9 ? (Math.sin(t * 5) > 0 ? 'point' : 'stand') : 'stand';
      const mood = t < STAND + .8 ? 'cool' : t < STRETCH ? 'shock' : t < 23.9 ? 'happy' : 'smug';
      const x = t < 19.7 ? 0 : lerp(0, .04, eio(seg(t, 19.7, 20.4)));
      B.set({ vis: true, x, z: .12, y: lerp(-.03, .0, su), pose, mood, outfit: 'pj', walk: walking ? t * 10 : null, rx: -(Math.PI / 2) * (1 - kB) });
    }
  },
  SHOTS: [
    [0, [[0, [0, 1.15, .62, 0, 0, .16, 1.0]], [1.6, [0, .7, .82, 0, .03, .14, 1.2]], [2.8, [.0, .12, .52, .0, .08, .14, 1.7]]]],
    [2.8, [[2.8, [.0, .12, .52, .0, .08, .14, 1.7]], [4.4, [.0, .11, .5, .0, .08, .14, 1.7]]]],
    [4.4, [[4.4, [-.01, .09, .48, -.01, .07, .14, 1.8]], [6.3, [-.01, .09, .46, -.01, .07, .14, 1.8]]]],
    [6.3, [[6.3, [.01, .12, .5, .01, .09, .14, 1.7]], [8.8, [.02, .12, .46, .02, .09, .14, 1.8]]]],
    [8.8, [[8.8, [.01, .13, .44, .01, .1, .14, 1.9]], [10.3, [.0, .14, .5, .0, .1, .12, 1.7]]]],
    [10.3, [[10.3, [.0, .14, .6, .0, .1, .1, 1.5]], [13.5, [-.03, .14, .58, -.03, .11, .1, 1.5]], [17.2, [-.02, .14, .56, -.02, .11, .1, 1.5]]]],
    [17.2, [[17.2, [.24, .26, .58, 0, .08, .12, 1.4]], [19.2, [.12, .22, .62, 0, .08, .12, 1.4]]]],
    [19.2, [[19.2, [.0, .12, .58, .0, .08, .1, 1.5]], [21.2, [.01, .08, .44, .01, .05, .1, 1.8]]]],
    [21.2, [[21.2, [.01, .08, .44, .01, .05, .1, 1.8]], [26.0, [.02, .08, .42, .02, .05, .1, 1.8]], [28.0, [.0, .12, .6, .0, .08, .1, 1.5]], [30, [0, .7, .85, 0, .05, .13, 1.2]]]],
  ],
  BUB: [[6.6, 8.8, 'ทุกคน ฟังบอสนะ...', () => toHead()], [26.0, 29.3, 'เมื่อกี้... ไม่เห็นนะ!', () => toHead()]],
  ACT: [[19.6, 21.0, 'กางเกงนอน!', 260, 170, ['#9fd0f0', '#3fa7d6']]],
  events(ev) {
    ev(PEEK[0], 'whoosh'); ev(PEEK[0] + .3, 'boing'); ev(PEEK[1] - .3, 'fold');
    for (let t = 6.5; t < 8.8; t += .7) ev(t, 'click', { v: .3 });
    ev(MUTE, 'pop'); ev(MUTE + .05, 'hit', { chord: 'clu2' }); ev(MUTE + .1, 'bang');
    ev(LOOK[0], 'sparkle'); ev(TURN[1] - .2, 'glock', { n: 2 });
    ev(STAND, 'whoosh'); ev(STAND + .3, 'bang'); ev(19.6, 'hit', { chord: 'clu2' }); [0, 1, 2].forEach(i => ev(19.55 + i * .12, 'boing', { v: .3 }));
    ev(STRETCH, 'squeak'); ev(STRETCH + 1, 'squeak'); ev(26.0, 'sparkle');
    [[0, 4.4, 'F6', 'toy'], [4.4, 8.8, 'Bb6', 'groove'], [8.8, 10.4, 'Dm7', 'tense'], [10.4, 17.0, 'F6', 'lazy'], [19.2, 21.2, 'C9', 'party'], [21.2, 29.0, 'F6', 'groove']].forEach(([a, b, ch, st]) => ev(a, 'mus', { t1: b, chord: ch, style: st }));
    ev(29.3, 'button');
  },
});
function toHead() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, 0, A.BOSS.hm * 1.02, 0); }
