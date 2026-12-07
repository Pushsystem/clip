// บอสหมู ซีซั่น 3 ตอนที่ 1: รักแรกพบ — a dimension remote arrives; Boss fetches a flower from another world for the new neighbour. It bites.
import { film, seg, ss, eo, ei, eio, back, lerp, clamp, hash, TAU, K, C, FLOOR } from './common/core.js';
const { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, noodle } = K;

// the flower jungle: dark teal sky bands, coral ground, giant toothy flowers
const JG = { sky: ['#123f47', '#185660', '#1f6d78', '#2a8590'], ground: '#ff7b3a', groundS: '#d85a22', leaf: '#3fbf6f', leafS: '#2c9452' };
function jungle(t) {
  K.bands(JG.sky, -600, 1500);
  for (let i = 0; i < 9; i++) dot(80 + i * 130, 200 + hash(i) * 500, 4 + hash(i + 3) * 4, '#9fe3e8');
  for (const [x, s, a] of [[-60, 1.3, -.2], [1120, 1.5, .25], [860, 1.0, .1]]) { push(); translate(x, 1450); rotate(a); scale(s);
    shape(spline([[0, 0], [-60, -300], [0, -620], [60, -300]]), { fill: JG.leaf, lw: 7, shade: () => fillOnly(spline([[0, 0], [30, -300], [0, -620], [60, -300]]), JG.leafS, { boil: .3 }) }); pop(); }
  // a giant flower creature in the back
  push(); translate(880, 860); scale(2.3); bigFlower(t, { bite: Math.abs(Math.sin(t * 3)) * .6, look: [-.6, .2] }); pop();
  shape(spline([[-600, 1900], [-600, 1420], [300, 1380], [1700, 1440], [1700, 1900]]), { fill: JG.ground, lw: 7, shade: () => { for (let i = 0; i < 12; i++) fillOnly(ell(-200 + i * 140, 1600 + (i % 3) * 60, 40, 12, 12), JG.groundS, { boil: .3 }); } });
}
function bigFlower(t, o) {   // a flower head on a stalk; local origin at the head centre
  stroke(spline([[0, 40], [-20, 200], [10, 400]], false), 12, { line: '#2f8a3a' });
  for (let k = 0; k < 8; k++) { push(); rotate(k / 8 * TAU + t * .3); shape(spline([[0, -30], [34, -84], [0, -118], [-34, -84]]), { fill: k % 2 ? '#ff5a4e' : '#ffa23a', lw: 6 }); pop(); }
  shape(ell(0, 0, 58, 58, 30), { fill: '#ffd23c', lw: 6 });
  for (const ex of [-20, 20]) C.eye(ex, -16, 13, 15, { look: o.look, pupil: 3.4, skin: '#ffd23c', lw: 5, lid: .2 });
  const b = o.bite || 0;
  shape([[-34, 12], [34, 12], [26, 14 + 34 * b], [-26, 14 + 34 * b]], { fill: C.PAL.mouthIn, lw: 5, shade: () => { for (let k = 0; k < 5; k++) fillOnly([[-32 + k * 13, 12], [-20 + k * 13, 12], [-26 + k * 13, 28]], '#fff', { boil: .2 }); } });
}
// flower pot held in Boss's front hand; bite 0..1; chomping on his hand after the bite
function potAt(c, P, t, o = {}) { const [hx, hy] = c.bossHand(P); C.flowerPot(hx + 10 * (P.face ?? 1), hy + 30, .62 * (P.s ?? 1), t, o); }
function bandage(c, P) { const [hx, hy] = c.bossHand(P); push(); translate(hx, hy); rotate(.4); shape(rr(-30, -12, 60, 24, 8), { fill: '#ffe2c4', lw: 5 }); for (const dx of [-8, 8]) dot(dx, 0, 3, '#c9a27a'); pop(); }

await film({
  ep: 1, title: 'รักแรกพบ',
  start: 1.0, gaps: { v7: 1.7, v9: 1.0 },
  shots: [
    [0, 'two'], ['v2+.7', 'window'], ['v4', 'bossCU'], ['v5', 'bitCU'], ['v6', 'remote'], ['v6e+.05', 'press'], ['v6e+.4', 'open'],
    ['v7-.2', 'jungle', { w: 'jungle' }], ['v8', 'grab', { w: 'jungle' }], ['v9-.15', 'fact'], ['v10+.4', 'bitten'], ['v11', 'give'], ['v12', 'bitCU2'], ['v13-.1', 'final'],
  ],
  wipes: ['v7-.2', 'v9-.15'],
  tags: [['v7', 'v8', 'DIM F-13', 'ป่าดอกไม้ดุ', '#1f6d78']],
  cues: [{ name: 'under', t0: 0, t1: 'v6' }, { name: 'riser', t0: 'v6', t1: 'v6e+.4' }, { name: 'theme', t0: 'v6e+.4', t1: 'v7-.2' },
    { name: 'surf', t0: 'v7-.2', t1: 'v8e+.12', hard: true, silence: .5 }, { name: 'under', t0: 'v9-.15', t1: 'v11' }, { name: 'love', t0: 'v11', t1: 'end' }, { name: 'finale', t0: 'end', t1: 'end' }],
  draw: {
    two(t, tq, o, c) {
      c.cam(540, 1080, 1.0);
      c.home(t, { parcel: [790, 0], miwWin: 1 });
      const look = tq > c.T('v2+.3') ? [-.2, -.6] : [.6, 0];
      c.boss(c.B(t, { x: 300, look, headTilt: tq > c.T('v2+.3') ? -.05 : 0 }));
      C.remote(790, FLOOR - 150, .2);
      c.bit(c.Bt(t, { x: 690, y: 1160, mood: tq < c.T('v2') ? 'happy' : 'ok', armR: { h: [60, 70], bend: 20 } }), t);
    },
    window(t, tq, o, c) {
      c.cam(lerp(560, 550, seg(t, o.t0, o.t1)), 640, lerp(2.0, 2.3, ss(seg(t, o.t0, o.t1))));
      c.home(t, { miw: (x, y) => c.miw(c.Mw(t, { x, y: y + 60, s: .42, face: -1, armR: { h: [60, -80 + Math.sin(t * 8) * 20], bend: 20 }, look: [-.3, 0] }), t) });
    },
    bossCU(t, tq, o, c) {
      c.cam(330, 1020, 2.05);
      c.home(t);
      const up = tq > c.T('v4+.35');
      c.boss(c.B(t, { x: 330, glasses: up ? 'up' : 'on', heart: up ? 1 : 0, blush: up ? 1 : 0, brow: up ? .6 : 0, look: [.3, -.2], headTilt: -.04 + Math.sin(tq * 3) * .02 }));
    },
    bitCU(t, tq, o, c) {
      c.cam(700, 980, 2.1);
      c.home(t);
      c.bit(c.Bt(t, { x: 700, y: 1180, mood: 'worry', look: [-.5, 0], armR: { h: [70, 20], bend: 30 } }), t);
    },
    remote(t, tq, o, c) {
      c.cam(420, 1040, 1.7);
      c.home(t);
      const up = ss(seg(tq, o.t0 + .1, o.t0 + .45));
      c.boss(c.B(t, { x: 360, holdR: 'remote', armR: { h: [lerp(40, 80, up), lerp(140, -10, up)], bend: 30 }, look: [.3, 0], brow: -.4 }));
    },
    press(t, tq, o, c) {
      const P = c.B(t, { x: 360, holdR: 'remote', armR: { h: [80, -10], bend: 30 }, press: tq > o.t0 + .12 ? 1 : 0 });
      const [hx, hy] = c.bossHand(P);
      c.cam(hx + 6, hy - 50, 4.2); c.home(t); c.boss(P);
    },
    open(t, tq, o, c) {
      const ob = o.t0 + .05, sh = t < ob + .4 && t > ob ? 12 * (1 - seg(t, ob, ob + .4)) : 0;
      c.cam(540, 1080, lerp(1.0, 1.06, seg(t, o.t0, o.t1)), 0, sh, t);
      c.home(t);
      C.portal(690, 1180, 230, t, { open: c.popOpen(t - ob) });
      const tin = c.T('v7-.75');
      let B = c.B(t, { x: 330, holdR: 'remote', armR: { h: [60, 60], bend: 30 }, look: [.6, 0] });
      let T_ = c.Bt(t, { x: 880, y: 1150, mood: 'shock', look: [-.6, 0] });
      B = c.sucked(B, t, tin, tin + .3, 690, 1180); T_ = c.sucked({ ...T_, sq: 1 }, t, tin + .1, tin + .4, 690, 1080);
      if (t < tin + .3) c.boss(B);
      if (t < tin + .4) c.bit(T_, t);
    },
    jungle(t, tq, o, c) {
      c.cam(540, 1060, 1.0);
      jungle(t);
      const tl = o.t0 + .2;
      C.portal(230, 760, 150, t, { open: t < o.t0 + 1.2 ? c.popOpen(t - o.t0) : 1 - ei(seg(t, o.t0 + 1.2, o.t0 + 1.5)) });
      C.flowerPot(560, FLOOR - 40, .7, t, { bite: Math.abs(Math.sin(t * 4)) * .7 });
      const B = c.spit(c.B(t, { x: 330, y: FLOOR - 20, holdR: 'remote', armR: { h: [60, 60], bend: 30 }, look: [.8, 0] }), tq, tl, tl + .4, [230, 760], 100);
      const T_ = c.spit(c.Bt(t, { x: 820, y: 1120, mood: 'shock', face: -1, look: [-.8, .3], armR: { h: [80, -60], bend: 20 }, armL: { h: [-80, -60], bend: -20 } }), tq, tl + .15, tl + .55, [230, 760], 120);
      if (B) c.boss(B); if (T_) c.bit(T_, t);
    },
    grab(t, tq, o, c) {
      const bt = c.T('v8e+.1'), shk = t > bt && t < bt + .35 ? 10 : 0;
      c.cam(470, 1120, 1.55, 0, shk, t);
      jungle(t);
      const reach = ss(seg(tq, o.t0 + .2, o.t0 + .5));
      const P = c.B(t, { x: 360, y: FLOOR - 20, holdL: 'remote', armL: { h: [-30, 130], bend: -20 }, armR: { h: [lerp(26, 110, reach), lerp(150, 80, reach)], bend: 20 }, look: [.6, .3], brow: t > bt ? .2 : -.3, glasses: 'on' });
      c.boss(P);
      if (t < bt) C.flowerPot(560, FLOOR - 40, .7, t, { bite: Math.abs(Math.sin(t * 4)) * .7, look: [-.6, -.2] });
      else potAt(c, P, t, { bite: .25 + .25 * Math.abs(Math.sin(t * 9)), look: [-.4, -.4] });
      if (t > bt) c.bit(c.Bt(t, { x: 820, y: 1100, mood: 'shock', look: [-.6, .2] }), t);
    },
    bitten(t, tq, o, c) {
      c.cam(380, 1000, 1.9);
      c.home(t);
      const P = c.B(t, { x: 360, holdR: 'flower', armR: { h: [100, 40], bend: 30 }, look: [.5, .3], sweat: t * 1.5, brow: .5, jit: (hash(Math.floor(t * 12)) - .5) * 6 });
      c.boss(P); potAt(c, P, t, { bite: .3 + .3 * Math.abs(Math.sin(t * 10)), look: [-.5, -.4] });
    },
    give(t, tq, o, c) {
      c.cam(540, 1080, 1.15);
      c.home(t);
      const pass = ss(seg(tq, o.t0 + .3, o.t0 + .8));
      const P = c.B(t, { x: 330, holdR: pass < .5 ? 'flower' : null, armR: { h: [lerp(100, 40, pass), lerp(40, 120, pass)], bend: 30 }, look: [.6, 0], glasses: pass > .5 ? 'up' : 'on', heart: pass > .5 ? 1 : 0, blush: pass });
      c.boss(P); if (pass < .5) potAt(c, P, t, { bite: .3, look: [.4, -.3] });
      if (pass >= .5) bandage(c, P);
      c.miw(c.Mw(t, { x: 790, face: -1, look: [-.4, .2], blush: pass, hearts: pass > .5 ? 1 : 0, armR: pass >= .5 ? { h: [-10, 60], bend: 20, hold: 'flower' } : undefined }), t);
    },
    bitCU2(t, tq, o, c) {
      c.cam(660, 1000, 2.0);
      c.home(t);
      c.bit(c.Bt(t, { x: 690, y: 1180, mood: 'flat', look: [-.6, .2] }), t);
      const P = c.B(t, { x: 280, armR: { h: [60, 40], bend: 30 } }); c.boss(P); bandage(c, P);
    },
    final(t, tq, o, c) {
      c.cam(lerp(360, 350, seg(t, o.t0, o.t1)), 1000, lerp(1.9, 2.15, ss(seg(t, o.t0, o.t1))));
      c.home(t);
      const P = c.B(t, { x: 350, glasses: 'up', heart: 1, blush: 1, brow: .5, armR: { h: [90, -40], bend: 40, fist: true }, look: [.2, -.1] });
      c.boss(P); bandage(c, P);
    },
  },
  events(ev, c) {
    ev('v1-.6', 'doorbell'); ev('v2+.3', 'swish', { v: .5 }); ev('v4+.35', 'boing', { v: .6 }); ev('v4+.4', 'heartbeat');
    ev('v6+.1', 'cloth'); ev('v6e+.17', 'click'); ev('v6e+.45', 'portalOpen'); ev('v6e+.5', 'portalHum', { d: 1.3 }); ev('v7-.75', 'whoosh'); ev('v7-.7', 'suck');
    ev('v7', 'pop'); ev('v7+.2', 'boing'); ev('v7+.35', 'pop'); ev('v7+.6', 'thud', { v: .6 }); ev('v7+.6', 'portalClose', { v: .6 });
    ev('v8e+.1', 'chomp'); ev('v8e+.12', 'kazoo'); ev('v8e+.4', 'click');
    for (let k = 0; k < 4; k++) ev(`v10+${(k * .5).toFixed(2)}`, 'chomp', { v: .5 });
    ev('v11+.55', 'chime'); ev('v11+.6', 'squeakToy', { v: .6 }); ev('v13', 'heartbeat', { v: .7 });
  },
});
