// บอสหมู ซีซั่น 3 ตอนที่ 4: ของขวัญวันเกิด — Boss wants to give มิว a whole star. The small one has someone living on it. He takes her stargazing instead.
import { film, seg, ss, eo, ei, eio, back, lerp, clamp, hash, TAU, K, C, FLOOR } from './common/core.js';
const { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text } = K;

const SKY = ['#0d1330', '#111a3e', '#16224e', '#1c2b5e'];
function stars(t, n = 40, y1 = 1500) { for (let i = 0; i < n; i++) { const tw = hash(i + Math.floor(t * 4) * .01) > .85 ? 7 : 4; dot(hash(i) * 1080, hash(i + 9) * y1, tw * (.6 + hash(i + 3) * .6), '#fff6c8'); } }
function space(t) {
  K.bands(SKY, -800, 2600);
  stars(t, 60, 2000);
  // a ringed planet far behind
  push(); translate(860, 420); rotate(-.3);
  shape(ell(0, 0, 150, 150, 36), { fill: '#e8a04a', lw: 7, shade: () => { fillOnly(ell(40, 30, 130, 130, 30), '#c47a2a', { boil: .3 }); for (let k = 0; k < 3; k++) fillOnly(rect(-160, -60 + k * 50, 320, 14), '#d48c3a', { boil: .3 }); } });
  stroke(ell(0, 0, 250, 50, 40), 10, { line: '#9fd4f0' });
  pop();
}
// the little planet with someone living on it; s scale, door 0..1 the resident pops out, wave
function tiny(x, y, s, t, { door = 0, wave = 0 } = {}) {
  push(); translate(x, y); scale(s);
  shape(ell(0, 0, 90, 90, 30), { fill: '#3fbf6f', lw: 7, shade: () => { fillOnly(ell(30, 30, 80, 80, 24), '#2c9452', { boil: .3 }); fillOnly(ell(-30, 20, 30, 18, 12), '#3a8fd0', { boil: .3 }); fillOnly(ell(20, -40, 22, 12, 10), '#3a8fd0', { boil: .3 }); } });
  // house on top
  shape(rect(-30, -126, 60, 46), { fill: '#fff4dc', lw: 5 });
  shape([[-40, -122], [0, -160], [40, -122]], { fill: '#d8433a', lw: 5 });
  shape(rect(-10, -110, 20, 30), { fill: '#6f4630', lw: 4 });
  if (door > 0) {   // the resident: a little green blob with one eye
    push(); translate(16, -96 - 30 * door);
    shape(ell(0, 0, 18, 20, 14), { fill: '#b6e35a', lw: 4 }); C.eye(0, -4, 7, 8, { look: [-.3, 0], pupil: 2.4, skin: '#b6e35a', lw: 3 });
    stroke([[0, -20], [0, -34]], 3); dot(0, -36, 4, '#ff4a3a');
    if (wave) { push(); translate(18, -4); rotate(-.6 + Math.sin(t * 10) * .5 * wave); stroke([[0, 0], [16, -12]], 4); pop(); }
    pop();
  }
  pop();
}
function roof(t) {
  K.bands(SKY, -800, 1500);
  stars(t, 50, 1100);
  for (const [x, w, h] of [[60, 200, 260], [300, 160, 380], [560, 240, 300], [820, 200, 420], [1040, 180, 300]]) shape(rect(x - w / 2, 1300 - h, w, h + 400), { fill: '#262f5a', lw: 6, shade: () => { for (let k = 0; k < 4; k++) fillOnly(rect(x - w / 2 + 24, 1300 - h + 30 + k * 70, 34, 34), hash(x + k) > .55 ? '#ffe28a' : '#1d2448', { boil: .2 }); } });
}
function parapet() { shape(rect(-600, FLOOR - 200, 2400, 900), { fill: '#a86a3c', lw: 7, shade: () => { for (let i = -4; i < 14; i++) fillOnly(rect(i * 120, FLOOR - 200, 8, 900), '#8a5a3c', { boil: .2 }); fillOnly(rect(-600, FLOOR - 200, 2400, 26), '#c98a52', { boil: .2 }); } }); }

await film({
  ep: 4, title: 'ของขวัญวันเกิด',
  gaps: { v5: 1.5, v6: .7, v8: .4, v11: .5 },
  shots: [
    [0, 'two'], ['v2', 'bossCU'], ['v3', 'bitCU'], ['v4', 'remote'], ['v4e+.05', 'press'], ['v4e+.35', 'open'],
    ['v5-.2', 'space', { w: 'space' }], ['v6', 'sorry', { w: 'space' }], ['v7', 'fact', { w: 'space' }],
    ['v8+.45', 'roof', { w: 'wind' }], ['v9', 'gaze', { w: 'wind' }], ['v10', 'wave', { w: 'wind' }], ['v11', 'gaze', { w: 'wind' }],
  ],
  wipes: ['v5-.2', 'v8+.45'],
  tags: [['v5', 'v6', 'DIM S-42', 'อวกาศชั้นนอก', '#1c2b5e']],
  factBg: t => space(t),
  cues: [{ name: 'under', t0: 0, t1: 'v4' }, { name: 'riser', t0: 'v4', t1: 'v4e+.35' }, { name: 'theme', t0: 'v4e+.35', t1: 'v5-.2' },
    { name: 'lullaby', t0: 'v5-.2', t1: 'v5e+.1', hard: true, silence: .35 }, { name: 'lullaby', t0: 'v6', t1: 'v8+.45' },
    { name: 'love', t0: 'v8+.45', t1: 'end' }, { name: 'finale', t0: 'end', t1: 'end' }],
  draw: {
    two(t, tq, o, c) {
      c.cam(540, 1080, 1.0); c.home(t, { miwWin: 1 });
      c.boss(c.B(t, { x: 320, look: [.6, -.2], holdR: 'remote', armR: { h: [60, 80], bend: 30 } }));
      c.bit(c.Bt(t, { x: 760, y: 1150, mood: 'happy', look: [-.6, 0], armR: { h: [50, -60], bend: 20 } }), t);
      // a calendar on the wall
      shape(rr(780, 260, 170, 190, 8), { fill: '#fff', lw: 6, shade: () => fillOnly(rect(780, 260, 170, 50), '#d8433a', { boil: .2 }) });
      heartShapeAt(865, 380, 34);
    },
    bossCU(t, tq, o, c) {
      c.cam(330, 1020, 2.05); c.home(t);
      const up = tq > o.t0 + .3;
      c.boss(c.B(t, { x: 330, glasses: up ? 'up' : 'on', heart: up ? 1 : 0, blush: up ? 1 : 0, brow: .5, look: [.2, -.5], armR: { h: [80, -140], bend: 30, fist: true } }));
    },
    bitCU(t, tq, o, c) {
      c.cam(700, 980, 2.1); c.home(t);
      c.bit(c.Bt(t, { x: 700, y: 1180, mood: 'flat', look: [-.5, 0], armR: { h: [80, -80], bend: 20 }, armL: { h: [-80, -80], bend: -20 } }), t);
    },
    remote(t, tq, o, c) {
      c.cam(420, 1040, 1.7); c.home(t);
      const up = ss(seg(tq, o.t0, o.t0 + .35));
      c.boss(c.B(t, { x: 360, holdR: 'remote', armR: { h: [lerp(40, 80, up), lerp(140, -10, up)], bend: 30 }, look: [.3, -.2], brow: -.3, armL: { h: [-60, 40], bend: -20 } }));
    },
    press(t, tq, o, c) {
      const P = c.B(t, { x: 360, holdR: 'remote', armR: { h: [80, -10], bend: 30 }, press: tq > o.t0 + .12 ? 1 : 0 });
      const [hx, hy] = c.bossHand(P); c.cam(hx + 6, hy - 50, 4.2); c.home(t); c.boss(P);
    },
    open(t, tq, o, c) {
      const ob = o.t0 + .05, sh = t > ob && t < ob + .4 ? 12 * (1 - seg(t, ob, ob + .4)) : 0;
      c.cam(540, 1080, 1.0, 0, sh, t); c.home(t);
      C.portal(690, 1180, 230, t, { open: c.popOpen(t - ob) });
      const tin = c.T('v5-.75');
      let B = c.B(t, { x: 330, holdR: 'remote', armR: { h: [60, 60], bend: 30 }, look: [.6, 0] }), T_ = c.Bt(t, { x: 880, y: 1150, mood: 'shock', look: [-.6, 0] });
      B = c.sucked(B, t, tin, tin + .3, 690, 1180); T_ = c.sucked({ ...T_, sq: 1 }, t, tin + .1, tin + .4, 690, 1080);
      if (t < tin + .3) c.boss(B); if (t < tin + .4) c.bit(T_, t);
    },
    space(t, tq, o, c) {
      c.cam(540, 1000, lerp(1.0, 1.15, ss(seg(t, o.t0, o.t1)))); space(t);
      const grab = ss(seg(tq, o.t0 + .4, o.t0 + .8));
      const P = c.B(t, { x: 360, y: 1500 + Math.sin(t * 1.5) * 20, lean: -.1, legL: [-10, 20], legR: [20, -10], armR: { h: [lerp(60, 100, grab), lerp(40, -120, grab)], bend: 30 }, glasses: 'up', heart: 1, look: [.5, -.4] });
      c.boss(P);
      const [hx, hy] = c.bossHand(P);
      tiny(lerp(720, hx + 20, grab), lerp(700, hy - 60, grab), 1, t, { door: ss(seg(tq, c.T('v5+.2'), c.T('v5+.5'))) });
      c.bit(c.Bt(t, { x: 820, y: 1160 + Math.sin(t * 2) * 20, mood: tq > c.T('v5') ? 'shock' : 'ok', look: [-.6, -.4] }), t);
    },
    sorry(t, tq, o, c) {
      c.cam(520, 1050, 1.35); space(t);
      const back_ = ss(seg(tq, o.t0 + .3, o.t0 + 1.0));
      const P = c.B(t, { x: 360, y: 1500 + Math.sin(t * 1.5) * 20, lean: .25 * (1 - back_) + .1, armR: { h: [lerp(100, 110, back_), lerp(-120, -40, back_)], bend: 30 }, brow: .6, sweat: t * 1.5, look: [.6, -.3] });
      c.boss(P);
      const [hx, hy] = c.bossHand(P);
      tiny(lerp(hx + 20, 760, back_), lerp(hy - 60, 620, back_), 1, t, { door: 1 });
    },
    roof(t, tq, o, c) {
      c.cam(540, 1060, 1.0); roof(t);
      c.boss(c.B(t, { x: 380, y: FLOOR + 60, look: [.6, -.2], armR: { h: [110, -150], bend: 20 } }));
      c.miw(c.Mw(t, { x: 690, y: FLOOR + 60, face: -1, look: [-.5, -.2] }), t);
      parapet();
      c.bit(c.Bt(t, { x: 880, y: 900, mood: 'happy', look: [-.6, .3], s: 1.0 }), t);
    },
    gaze(t, tq, o, c) {
      c.cam(540, lerp(1000, 960, seg(t, o.t0, o.t1)), 1.35); roof(t);
      c.boss(c.B(t, { x: 400, y: FLOOR + 60, look: [.5, -.6], glasses: 'up', heart: 1, blush: 1 }));
      c.miw(c.Mw(t, { x: 660, y: FLOOR + 60, face: -1, look: [.2, -.7], blush: 1, hearts: tq > o.t0 + .8 ? 1 : 0, headTilt: -.12 }), t);
      parapet();
    },
    wave(t, tq, o, c) {
      c.cam(540, 700, 2.2); roof(t);
      tiny(540, 700, 1.25, t, { door: 1, wave: 1 });
    },
  },
  events(ev, c) {
    ev('v2+.3', 'boing', { v: .6 }); ev('v3+.1', 'blip');
    ev('v4+.1', 'cloth'); ev('v4e+.17', 'click'); ev('v4e+.4', 'portalOpen'); ev('v4e+.45', 'portalHum', { d: 1.2 }); ev('v5-.75', 'whoosh'); ev('v5-.7', 'suck');
    ev('v5-.2', 'portalWhoosh'); ev('v5+.2', 'pop'); ev('v5+.25', 'squeak'); ev('v6+.3', 'swish', { v: .5 });
    ev('v8+.45', 'swish', { v: .5 }); ev('v9+.9', 'chime'); ev('v10+.2', 'squeak', { v: .6 }); ev('v10+.5', 'squeak', { v: .5 }); ev('v12', 'heartbeat', { v: .6 }); ev('v12e+.2', 'chime', { v: .6 });
  },
});
function heartShapeAt(x, y, r) { C.heartShape(x, y, r, '#ff4f6d', 5); }
