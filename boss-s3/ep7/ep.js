// บอสหมู ซีซั่น 3 ตอนที่ 7: ขอโทษ — Boss apologises with fireworks from another dimension: misspelled, the balloon floats off, a cloud eats the sky-writing. Then he just says it.
import { film, seg, ss, eo, ei, eio, back, lerp, clamp, hash, TAU, K, C, FLOOR } from './common/core.js';
const { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text } = K;

const NIGHT = ['#0d1330', '#141d44', '#1c2858', '#26346a'];
// the night sky over มิว's building; she's in her lit window looking up
function sky(t, c, o = {}) {
  K.bands(NIGHT, -800, 1300);
  for (let i = 0; i < 40; i++) dot(hash(i) * 1080, hash(i + 5) * 1100, 3 + hash(i + 2) * 3, '#fff6c8');
  shape(rect(-600, 1150, 2400, 1200), { fill: '#e07a5f', lw: 7, shade: () => { for (let k = 0; k < 18; k++) fillOnly(rect(-600, 1190 + k * 50, 2400, 6), '#c4604a', { boil: .2 }); } });
  for (const [dx, lit] of [[260, 0], [540, 1], [820, 0]]) shape(rr(dx - 90, 1260, 180, 220, 8), { fill: lit ? '#ffe9a8' : '#4b5a7a', lw: 6, shade: () => { if (lit) c.miw(c.Mw(t, { x: dx, y: 1560, s: .55, face: -1, look: o.look || [0, -.8], ...(o.miw || {}) }), t); } });
}
function burst(x, y, r, col, u) { if (u <= 0 || u >= 1) return; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU, r0 = r * u * .5, r1 = r * u; stroke([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], 8 * (1 - u) + 2, { line: col }); } }
function fireText(s, x, y, t, t0) {
  const u = seg(t, t0, t0 + .4);
  burst(x - 260, y - 60, 200, '#ff8a3a', seg(t, t0 - .2, t0 + .5)); burst(x + 280, y - 20, 180, '#ffd23c', seg(t, t0, t0 + .7)); burst(x, y - 200, 160, '#5fd0e8', seg(t, t0 + .2, t0 + .9));
  if (u > 0) { push(); translate(x, y); scale(back(u, 1.6)); text(s, 0, 0, { font: '900 190px Kanit', fill: '#ffd23c', outlineCol: '#ff5a4e', outlineW: 14 }); pop(); }
}
function balloon(x, y, s) { stroke(spline([[x, y + 120 * s], [x - 20 * s, y + 260 * s], [x + 10 * s, y + 380 * s]], false), 4, { line: '#fff' });
  push(); translate(x, y); scale(s); C.heartShape(0, 0, 120, '#ff4f6d', 7); text('ขอโทษ', 0, -10, { font: '700 54px Mitr', fill: '#fff' }); pop(); }
function cloud(x, y, s, bite, t) { push(); translate(x, y); scale(s);
  shape(spline([[-220, 60], [-250, -20], [-170, -100], [-60, -150], [60, -140], [170, -90], [250, -10], [220, 60]]), { fill: '#e8ecf6', lw: 7, shade: () => fillOnly(spline([[-200, 60], [0, 20], [220, 60], [200, 70], [-200, 70]]), '#c4cadf', { boil: .3 }) });
  for (const ex of [-60, 40]) C.eye(ex, -60, 20, 24, { look: [-.6, .2], pupil: 5, skin: '#e8ecf6', lw: 5 });
  shape(ell(-10, 10, 50, 10 + 40 * bite, 20), { fill: C.PAL.mouthIn, lw: 6 }); pop(); }

await film({
  ep: 7, title: 'ขอโทษ',
  gaps: { v2: .6, v3: .6, v4: .6, v6: .8, v8: .4, v11: .5, v12: .7 }, tail: 3.8,
  shots: [
    [0, 'plan'], ['v1e+.05', 'press'], ['v1e+.3', 'spell', { w: 'wind' }], ['v3', 'balloon', { w: 'wind' }], ['v4', 'cloud', { w: 'wind' }],
    ['v5-.1', 'fact'], ['v6+.5', 'sorry'], ['v7', 'miwCU'], ['v8', 'fond'], ['v9', 'hope'], ['v10', 'tease'], ['v11', 'bitCU'], ['v12', 'drawer'],
  ],
  subCuts: ['v3', 'v4'],
  cues: [{ name: 'under', t0: 0, t1: 'v1e' }, { name: 'montage', t0: 'v1e+.3', t1: 'v4e+.1', hits: ['v2', 'v3', 'v4'], hard: true, silence: .4 },
    { name: 'under', t0: 'v5', t1: 'v6+.5' }, { name: 'love', t0: 'v6+.5', t1: 'v11' }, { name: 'theme', t0: 'v11', t1: 'end' }, { name: 'finale', t0: 'end', t1: 'end' }],
  draw: {
    plan(t, tq, o, c) {
      c.cam(lerp(520, 400, ss(seg(t, o.t0 + 1, o.t1))), 1060, lerp(1.05, 1.6, ss(seg(t, o.t0 + 1, o.t1))));
      c.home(t, { miwWin: 1 });
      const up = ss(seg(tq, c.T('v1+2.1'), c.T('v1+2.5')));
      c.boss(c.B(t, { x: 360, holdR: 'remote', armR: { h: [lerp(40, 80, up), lerp(140, -10, up)], bend: 30 }, look: [.4, -.3], brow: .4 }));
      c.bit(c.Bt(t, { x: 780, y: 1150, mood: 'worry', look: [-.6, 0] }), t);
    },
    press(t, tq, o, c) {
      const P = c.B(t, { x: 360, holdR: 'remote', armR: { h: [80, -10], bend: 30 }, press: tq > o.t0 + .1 ? 1 : 0 });
      const [hx, hy] = c.bossHand(P); c.cam(hx + 6, hy - 50, 4.2); c.home(t); c.boss(P);
    },
    spell(t, tq, o, c) {
      c.cam(540, 960, 1.0); sky(t, c);
      C.portal(540, 300, 160, t, { open: c.popOpen(t - o.t0) });
      fireText('ขอโทด', 540, 700, t, c.T('v2-.25'));
      if (tq > c.T('v2+.2')) { push(); translate(800, 560); rotate(.3); stroke([[-60, -60], [60, 60]], 14, { line: '#ff4f6d' }); stroke([[60, -60], [-60, 60]], 14, { line: '#ff4f6d' }); pop(); }
    },
    balloon(t, tq, o, c) {
      c.cam(540, 960, 1.0); sky(t, c, { look: [.2, -.9] });
      const u = ss(seg(tq, o.t0, o.t1 + .3));
      balloon(540 + Math.sin(t * 2) * 30, lerp(800, 150, u), lerp(1.3, .5, u));
    },
    cloud(t, tq, o, c) {
      c.cam(540, 960, 1.0); sky(t, c, { look: [.5, -.8] });
      const eat = seg(tq, o.t0 + .1, o.t1 - .1), n = Math.max(0, 5 - Math.floor(eat * 6));
      text('ขอโทษ'.slice(0, n), 240, 560, { font: '700 150px Mitr', fill: '#fff', align: 'left' });
      cloud(lerp(1000, 520, ss(eat)), 560, 1.1, Math.abs(Math.sin(t * 12)), t);
    },
    sorry(t, tq, o, c) {
      c.cam(540, 1060, 1.15); c.home(t, { miwWin: 0 });
      const bow = ss(seg(tq, c.T('v6+.9'), c.T('v6+1.4')));
      c.boss(c.B(t, { x: 330, lean: .35 * bow, glasses: 'off', look: [.6, .3 * bow], brow: .6, armR: { h: [26, 150], bend: 16 } }));
      C.remote(200, FLOOR - 20, -1.4, { s: .8 });
      c.miw(c.Mw(t, { x: 790, face: -1, look: [-.6, .2], armR: { h: [-50, 60], bend: 40 }, armL: { h: [50, 60], bend: -40 } }), t);
    },
    miwCU(t, tq, o, c) {
      c.cam(760, 900, 2.2); c.home(t, { miwWin: 0 });
      c.miw(c.Mw(t, { x: 790, face: -1, look: [-.6, .1], blush: 1, hearts: tq > o.t0 + .5 ? 1 : 0, headTilt: .08 }), t);
    },
    fond(t, tq, o, c) {
      c.cam(560, 1040, 1.3); c.home(t, { miwWin: 0 });
      c.boss(c.B(t, { x: 330, glasses: 'off', look: [.6, 0], blush: .5 }));
      c.miw(c.Mw(t, { x: 790, face: -1, look: [-.6, -.1], blush: 1, headTilt: .06 }), t);
    },
    hope(t, tq, o, c) {
      c.cam(330, 1020, 2.05); c.home(t, { miwWin: 0 });
      c.boss(c.B(t, { x: 330, glasses: 'off', look: [.4, -.3], brow: .5, blush: 1, armR: { h: [80, -40], bend: 30, fist: true } }));
    },
    tease(t, tq, o, c) {
      c.cam(600, 1060, 1.3); c.home(t, { miwWin: 0 });
      c.boss(c.B(t, { x: 330, glasses: 'off', look: [.6, .1], brow: .6, sweat: t * 1.5, jit: tq > o.t0 + .4 ? (hash(Math.floor(t * 12)) - .5) * 4 : 0 }));
      c.miw(c.Mw(t, { x: 790, face: -1, look: [-.6, 0], blush: .6, headTilt: -.08, armR: { h: [-60, -120], bend: 20 } }), t);
    },
    bitCU(t, tq, o, c) {
      c.cam(700, 980, 2.1); c.home(t);
      c.bit(c.Bt(t, { x: 700, y: 1180, mood: 'happy', look: [-.5, 0], armR: { h: [60, -60], bend: 20 } }), t);
    },
    drawer(t, tq, o, c) {
      c.cam(420, 1060, 1.45); c.home(t);
      shape(rect(40, FLOOR - 260, 240, 260), { fill: '#a86a3c', lw: 7, shade: () => fillOnly(rect(200, FLOOR - 260, 80, 260), '#8a5a3c', { boil: .3 }) });
      const open_ = ss(seg(tq, o.t0, o.t0 + .3)) * (1 - ss(seg(tq, o.t0 + .7, o.t0 + .9)));
      shape(rect(60 + open_ * 90, FLOOR - 230, 200, 90), { fill: '#c98a52', lw: 6 }); dot(160 + open_ * 90, FLOOR - 185, 8, '#6f4630');
      const P = c.B(t, { x: 420, holdR: tq < o.t0 + .7 ? 'remote' : null, armR: { h: [lerp(-40, 26, ss(seg(tq, o.t0 + .7, o.t0 + 1))), lerp(130, 150, ss(seg(tq, o.t0 + .7, o.t0 + 1)))], bend: 20 }, face: -1, look: [-.5, .3], glasses: tq > o.t0 + .9 ? 'up' : 'on', heart: tq > o.t0 + .9 ? 1 : 0, blush: 1 });
      c.boss(P);
      c.miw(c.Mw(t, { x: 820, face: -1, look: [-.6, 0], blush: .6, hearts: 1 }), t);
    },
  },
  events(ev, c) {
    ev('v1e+.12', 'click'); ev('v1e+.32', 'portalOpen'); ev('v1e+.4', 'rocket', { v: .6 });
    ev('v2-.25', 'firework'); ev('v2-.05', 'firework', { v: .7 }); ev('v2+.2', 'kazoo', { v: .8 });
    ev('v3', 'squeak', { v: .5 }); ev('v4+.2', 'chomp'); ev('v4+.5', 'chomp', { v: .7 });
    ev('v6+1.0', 'cloth', { v: .5 }); ev('v6+1.4', 'thud', { v: .3 }); ev('v7+.5', 'chime'); ev('v9+.2', 'boing', { v: .5 }); ev('v10e', 'kazoo', { v: .6 }); ev('v12+.1', 'cloth'); ev('v12+.7', 'slam', { v: .4 }); ev('v12+.9', 'heartbeat', { v: .5 });
  },
});
