// บอสหมู ซีซั่น 2 ตอนที่ 4: พักเที่ยง — a famous chicken-rice stall, a VIP sign, a house rule; page turn: sold out, instant noodles.
import { film, seg, ss, eio, eo, ei, back, lerp, clamp, TAU, A } from './common/core.js';
import { makeCrit, WALK, walkKey } from './common/cast.js';
const { cut, box, sign, cloud, bangCard, star, drop, page, wallpaper, tiles, wood, rug, sky, PW, PH, txt, rr, sh, blob, crescent, shade, LW, LW2, INK } = A;

const VO = { v1: 0.6, v2: 2.91, v3: 5.12, v4: 7.22, v5: 9.75, v6: 10.87, v7: 12.31, v8: 15.47, v9: 17.54, v10: 21.3, v11: 24.09 };
const DUR = 30, OPEN = [.4, 2.0], TURN = [12.8, 15.0];
const ARRIVE = [3.2, 4.6], VIP = 6.4, CUT = [6.9, 8.1], RULE = 10.2, BACKW = [10.9, 12.4];
const SOLD = 17.9, NOODLE = 21.6;

// ---------------------------------------------------------------- props
const shop = () => box(.24, .1, '#f6e2b8', { dx: 0, dy: 14, draw: (x, W, H) => { rr(x, -8, 0, W + 16, H * .28, 10); sh(x, '#e8413a', LW); for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(W * i / 8, H * .28); x.quadraticCurveTo(W * (i + .5) / 8, H * .42, W * (i + 1) / 8, H * .28); x.closePath(); sh(x, i % 2 ? '#fffaf0' : '#e8413a', 4); } txt(x, 'ข้าวมันไก่เจ้าดัง', W / 2, H * .15, H * .15, '#fffaf0', 700); rr(x, W * .62, H * .5, W * .3, H * .45, 6); sh(x, '#9fd0ea', LW2); } });
const cart = () => box(.09, .05, '#3fa7d6', { dx: 16, draw: (x, W, H) => { rr(x, W * .06, -H * .55, W * .5, H * .5, 8); x.fillStyle = 'rgba(220,240,255,.7)'; x.fill(); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke(); blob(x, W * .3, -H * .22, W * .14, H * .13, .1, 3); sh(x, '#ffd9a0', 4); rr(x, W * .64, -H * .3, W * .24, H * .28, 8); sh(x, '#c9c2b0', LW2); for (const cx of [.2, .8]) { x.beginPath(); x.arc(W * cx, H * .95, H * .14, 0, TAU); sh(x, '#2b2b2b', LW2); } } , cut: { pad: 120 } });
const vipSign = () => cut(.04, .022, (x, W, H) => { rr(x, 0, 0, W, H, 10); sh(x, '#2f3550', LW); txt(x, 'VIP', W / 2, H * .55, H * .7, '#f2c23a', 700); rr(x, W * .46, H, W * .08, H * .9, 3); sh(x, '#c98d55', 4); }, { ppm: 9000, ay: 0, border: 10, pad: 60 });
const ruleSign = () => cut(.13, .055, (x, W, H) => { rr(x, 0, 0, W, H, 12); sh(x, '#fffaf0', LW); txt(x, 'กฎของร้าน', W / 2, H * .25, H * .2, '#e8413a', 700); txt(x, 'VIP ต่อท้ายแถว', W / 2, H * .66, H * .26, INK, 700); }, { ppm: 7000, ay: .5 });
const soldOut = () => cut(.07, .035, (x, W, H) => { rr(x, 0, 0, W, H, 12); sh(x, '#e8413a', LW); txt(x, 'หมดแล้ว', W / 2, H * .55, H * .55, '#fffaf0', 700); }, { ppm: 7000, ay: .5 });
const cup = () => cut(.015, .019, (x, W, H) => { x.beginPath(); x.moveTo(W * .05, H * .2); x.lineTo(W * .95, H * .2); x.lineTo(W * .8, H); x.lineTo(W * .2, H); x.closePath(); sh(x, '#fffaf0', LW2); rr(x, W * .1, H * .42, W * .8, H * .2, 4); sh(x, '#e8413a', 4); x.beginPath(); for (let k = 0; k < 6; k++) x.arc(W * (.15 + k * .14), H * .2, W * .08, Math.PI, 0); x.lineWidth = 5; x.strokeStyle = '#f2c23a'; x.stroke(); }, { ppm: 9000, ay: .5, border: 10 });
const steam = () => cut(.006, .016, (x, W, H) => { x.beginPath(); x.moveTo(W / 2, H); x.bezierCurveTo(0, H * .7, W, H * .3, W / 2, 0); x.lineWidth = 8; x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineCap = 'round'; x.stroke(); }, { ppm: 9000, ay: .5, border: 0, raw: true, pad: 10 });

const Q = [['dog', '#ff8a5a', .045], ['cat', '#7ad36a', .005], ['duck', '#9a6fc0', -.035], ['rabbit', '#3fa7d6', -.075]];
let R = {};
await film({
  ep: 4, title: 'พักเที่ยง', cloth: '#6a3a8c', coverPose: { pose: 'eat', mood: 'chew' },
  WARP: [[0, 0], [2, 2], [3.2, 2.6], [4.6, 3.9], [6.4, 5.2], [8.1, 6.9], [10.2, 7.6], [12.4, 9.4], [12.8, 9.6], [15.0, 11.3], [17.9, 11.9], [21.6, 15.6], [30, 30]],
  FACTS: [[12.31, 15.57, "ข้าวมันไก่ มีรากมาจากอาหารของชาวไหหลำ"], [17.54, 21.4, "บะหมี่กึ่งสำเร็จรูป คิดค้นที่ญี่ปุ่น ปี 1958"], [21.3, 27.94, "WHO แนะนำ: โซเดียมไม่เกิน 2,000 มก./วัน"]],
  VO, DUR, OPEN, TURN, RISE: { 1: 1.6, 2: TURN[1] - .5 }, FOLD: { 1: TURN[0] - .1, 2: 1e9 },
  pages: () => ({
    sky1: page(x => { sky(x, '#8fd0f0', '#e6f4f8'); x.fillStyle = '#c9b8a0'; x.fillRect(0, PH * .72, PW, PH * .28); }),
    ground1: page(x => { tiles(x, '#d8cfc0', '#c9bfae', 14); }),
    sky2: page(x => { sky(x, '#ffb47a', '#ffe6c0'); x.fillStyle = '#b8a088'; x.fillRect(0, PH * .72, PW, PH * .28); }),
    ground2: page(x => { tiles(x, '#d8cfc0', '#c9bfae', 14); }),
  }),
  async build(c) {
    const { S, K, pop, makeBoss, THREE, cutMesh } = c;
    const grp = (item, x, y, z, P = S) => { const g = new THREE.Group(); g.add(cutMesh(item)); g.position.set(x, y, z); P.add(g); return g; };
    R.sp = [1, 2].map(sp => {
      const o = {};
      o.shop = pop(K, shop(), .02, .02, .006, sp, { flat: true, d: .05 });
      o.cart = pop(S, cart(), .12, 0, .11, sp, { d: .35 });
      o.vendor = makeCrit(c, S, { kind: 'bear', body: '#fffaf0', apron: '#e8413a', hat: '#fffaf0' }, { ok: {}, happy: { mood: 'happy' }, point: { pose: 'point', mood: 'happy' }, sad: { mood: 'sad' }, hold: { pose: 'hold', mood: 'sad' } });
      o.vendor.g.position.set(.135, .02, .085);
      return o;
    });
    R.sun = grp(star(.02, '#ffd21f'), -.14, .22, .008, K);
    R.queue = Q.map(([kind, body, x]) => { const cr = makeCrit(c, S, { kind, body }, { ok: {}, shock: { mood: 'shock' }, happy: { mood: 'happy' } }); cr.g.position.set(x, 0, .14); return cr; });
    R.vip = grp(vipSign(), 0, 0, .17);
    R.rule = grp(ruleSign(), -.02, .17, .03);
    R.sold = grp(soldOut(), .1, .118, .13);
    R.cup = grp(cup(), 0, 0, .17);
    R.steam = [0, 1, 2].map(() => grp(steam(), 0, 0, .168));
    R.bang = grp(bangCard(), 0, 0, .18);
    R.boss = makeBoss(S);
  },
  update(t, c) {
    const rt = c.rt;
    if (t > TURN[0] + .3 && t < TURN[1] - .5) R.boss.set({ vis: false });
    const B = R.boss, in1 = t < TURN[0] + .3, in2 = t > TURN[1] - .5;
    const fold1 = ss(seg(t, TURN[0] - .1, TURN[0] + .3));
    R.sun.visible = in1 && t > 1.6; R.sun.rotation.z = t * .3;
    R.sp.forEach((o, si) => {
      const on = si === 0 ? in1 : in2, kc = o.cart.k ?? 0, v = o.vendor;
      v.g.visible = on && kc > .05; v.g.rotation.x = -(Math.PI / 2) * (1 - kc);
      if (si === 0) v.show(t > 8.9 && t < 10.6 ? 'point' : t > CUT[1] ? 'happy' : 'ok');
      else v.show(t < SOLD - .3 ? 'ok' : t < 20 ? 'hold' : 'sad');
      v.g.position.y = .02 + (si === 0 && t > 8.9 && t < 10.6 ? Math.abs(Math.sin(rt * 8)) * .003 : 0);
    });
    // the queue — shocked when the boss cuts in, pleased when he walks back
    const kq = R.sp[0].cart.k ?? 0;
    R.queue.forEach((cr, i) => { cr.g.visible = in1 && kq > .05; cr.g.rotation.x = -(Math.PI / 2) * Math.max(1 - kq, fold1); cr.show(t > CUT[0] + i * .12 && t < RULE + .6 ? 'shock' : t > BACKW[0] ? 'happy' : 'ok'); cr.g.position.y = t > BACKW[0] ? Math.abs(Math.sin(rt * 6 + i)) * .003 : 0; });
    const kr = back(seg(t, RULE, RULE + .35), 2) * (1 - fold1); R.rule.visible = in1 && kr > .01; R.rule.scale.setScalar(Math.max(kr, .001)); R.rule.rotation.z = Math.sin(rt * 2) * .03;
    // boss in spread 1
    let bx = -.13, pose = 'stand', mood = 'cool', walk = null, face = 1, by = 0;
    if (t < ARRIVE[1]) { bx = lerp(-.22, -.125, eio(seg(t, ARRIVE[0], ARRIVE[1]))); pose = t > ARRIVE[0] ? 'walk' : 'stand'; walk = rt * 10; }
    else if (t < CUT[0]) { pose = t > VIP ? 'cheer' : 'stand'; mood = t > VIP ? 'smug' : t > 5.2 ? 'tired' : 'cool'; }
    else if (t < CUT[1]) { const u = seg(t, CUT[0], CUT[1]); bx = lerp(-.125, .075, eio(u)); pose = 'walk'; walk = rt * 10; mood = 'smug'; }
    else if (t < BACKW[0]) { bx = .075; pose = t > RULE + .3 ? 'stand' : 'cheer'; mood = t > RULE + .2 ? 'shock' : 'smug'; }
    else { const u = seg(t, BACKW[0], BACKW[1]); bx = lerp(.075, -.13, eio(u)); pose = u < 1 ? 'walk' : 'stand'; walk = rt * 8; face = u < 1 ? -1 : 1; mood = 'tired'; }
    if (in1) B.set({ vis: t > ARRIVE[0] - .1 && kq > .5, x: bx, y: by, z: .165, pose, mood, walk, face, rx: -(Math.PI / 2) * fold1 });
    const holdVip = in1 && t > VIP && t < RULE + .3;
    const kv = back(seg(t, VIP, VIP + .3), 2.2); R.vip.visible = holdVip && kv > .01; R.vip.position.set(bx - .002, .105 + Math.abs(Math.sin(rt * 6)) * .003, .17); R.vip.scale.setScalar(Math.max(kv, .001)); R.vip.rotation.z = Math.sin(rt * 4) * .1;
    // --- spread 2: sold out, noodles instead
    const ks = back(seg(t, SOLD, SOLD + .35), 2.2); R.sold.visible = in2 && ks > .01; R.sold.scale.setScalar(Math.max(ks, .001)); R.sold.rotation.z = Math.sin(rt * 2) * .05;
    const kn = back(seg(t, NOODLE, NOODLE + .3), 2.2), eating = t > NOODLE + .6;
    if (in2) {
      const kB = back(seg(t, TURN[1] - .2, TURN[1] + .3), 1.7);
      const pose2 = t < SOLD ? (t > 16.4 ? 'cheer' : 'stand') : t < NOODLE ? 'stand' : eating ? (Math.sin(rt * 7) > 0 ? 'eat' : 'hold') : 'hold';
      const mood2 = t < 16.4 ? 'tired' : t < SOLD ? 'happy' : t < NOODLE ? 'shock' : eating ? 'chew' : 'cool';
      B.set({ vis: true, x: t < NOODLE - .6 ? .03 : lerp(.03, -.04, eio(seg(t, NOODLE - .6, NOODLE))), y: t > 16.4 && t < SOLD ? Math.abs(Math.sin(rt * 7)) * .006 : 0, z: .165, pose: pose2, mood: mood2, walk: null, rx: -(Math.PI / 2) * (1 - kB) });
    }
    R.cup.visible = in2 && kn > .01; R.cup.scale.setScalar(Math.max(kn, .001)); R.cup.position.set(-.04, .038 + (eating && Math.sin(rt * 7) > 0 ? .01 : 0), .175);
    R.steam.forEach((g, i) => { const u = ((rt * .9 + i / 3) % 1); g.visible = R.cup.visible && kn > .9; g.position.set(-.045 + i * .005 + Math.sin(u * 5 + i) * .002, R.cup.position.y + .014 + u * .012, .174); g.scale.setScalar(.6 - u * .3); });
    const kb = back(seg(t, SOLD + .1, SOLD + .35), 2.4) * (1 - seg(t, 19.6, 19.9)); R.bang.visible = in2 && kb > .01; R.bang.position.set(-.005, .122, .18); R.bang.scale.setScalar(Math.max(kb, .001));
  },
  SHOTS: [
    [0, [[0, [0, 1.15, .62, 0, 0, .16, 1.0]], [1.6, [0, .7, .82, 0, .03, .14, 1.2]], [3.2, [.0, .14, .7, .0, .08, .12, 1.5]]]],
    [3.2, [[3.2, [.0, .14, .7, .0, .08, .12, 1.5]], [6.2, [-.02, .14, .66, -.02, .08, .12, 1.5]]]],
    [6.2, [[6.2, [-.06, .13, .54, -.06, .09, .14, 1.7]], [8.6, [.04, .13, .56, .04, .09, .14, 1.7]]]],
    [8.6, [[8.6, [.06, .14, .56, .06, .1, .12, 1.7]], [10.8, [.02, .15, .64, .02, .11, .1, 1.5]]]],
    [10.8, [[10.8, [.0, .14, .7, .0, .09, .12, 1.5]], [12.8, [-.02, .14, .68, -.02, .09, .12, 1.5]]]],
    [12.8, [[12.8, [.24, .26, .58, 0, .08, .12, 1.4]], [15.2, [.12, .22, .62, 0, .08, .12, 1.4]]]],
    [15.2, [[15.2, [.05, .14, .6, .05, .09, .12, 1.6]], [17.6, [.06, .13, .54, .06, .09, .12, 1.7]]]],
    [17.6, [[17.6, [.07, .13, .5, .07, .09, .12, 1.8]], [21.2, [.06, .13, .5, .06, .09, .12, 1.8]]]],
    [21.2, [[21.2, [.0, .13, .5, .0, .09, .14, 1.8]], [26.0, [-.02, .13, .44, -.02, .09, .14, 1.9]], [28.2, [-.01, .14, .56, -.01, .09, .12, 1.6]], [30, [0, .7, .85, 0, .05, .13, 1.2]]]],
  ],
  BUB: [[VIP + .1, 9.9, 'หลีกทาง บอสมาแล้ว!', () => toHead()], [23.9, 29.0, 'อร่อยกว่าข้าวมันไก่อีก... มั้ง', () => toHead()]],
  ACT: [[SOLD + .1, 19.8, 'หมด!', 260, 200, ['#ff8fb1', '#e8413a']]],
  events(ev) {
    for (let t = ARRIVE[0]; t < ARRIVE[1]; t += .3) ev(t, 'squeak', { v: .2 });
    ev(VIP, 'pop'); ev(VIP + .1, 'sparkle'); for (let t = CUT[0]; t < CUT[1]; t += .25) ev(t, 'squeak', { v: .2 }); [0, 1, 2, 3].forEach(i => ev(CUT[0] + i * .12, 'boing', { v: .3 }));
    ev(RULE, 'pop'); ev(RULE + .1, 'hit', { chord: 'clu2' }); for (let t = BACKW[0]; t < BACKW[1]; t += .3) ev(t, 'squeak', { v: .2 });
    ev(TURN[1] + .2, 'glock', { n: 0 }); ev(16.4, 'sparkle'); ev(SOLD, 'pop'); ev(SOLD + .1, 'bang'); ev(SOLD + .15, 'hit', { chord: 'clu2' });
    ev(NOODLE, 'pop'); ev(NOODLE + .1, 'sizzle', { dur: .8 }); for (let t = NOODLE + .7; t < 28.6; t += .5) ev(t, 'chew');
    [[0, 3.2, 'F6', 'toy'], [3.2, 6.3, 'Bb6', 'groove'], [6.3, 10.2, 'C9', 'party'], [10.4, 12.8, 'Dm7', 'lazy'], [15.0, 17.9, 'F6', 'toy'], [18.2, 21.4, 'Dm7', 'tense'], [21.6, 29.0, 'F6', 'lazy']].forEach(([a, b, ch, st]) => ev(a, 'mus', { t1: b, chord: ch, style: st }));
    ev(29.3, 'button');
  },
});
function toHead() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, 0, A.BOSS.hm * 1.02, 0); }
