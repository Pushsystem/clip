// บอสหมู ซีซั่น 3 ตอนที่ 5: คู่แข่งต่างมิติ — a "better" Boss steps out of the portal: cooks, sings, no sunglasses, brings roses. มิว laughs at the real Boss's bad jokes anyway.
import { film, seg, ss, eo, ei, eio, back, lerp, clamp, hash, TAU, K, C, FLOOR } from './common/core.js';
const { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text } = K;

function sparkle(x, y, r, t, k = 0) { const s = r * (.7 + .3 * Math.abs(Math.sin(t * 6 + k))); shape([[x, y - s], [x + s * .25, y - s * .25], [x + s, y], [x + s * .25, y + s * .25], [x, y + s], [x - s * .25, y + s * .25], [x - s, y], [x - s * .25, y - s * .25]], { fill: '#fff6a8', lw: 4 }); }
function note(x, y, s = 1) { push(); translate(x, y); scale(s); shape(ell(0, 0, 16, 12, 12), { fill: '#26305e', lw: 3 }); stroke([[14, -2], [14, -60], [36, -46]], 6); pop(); }
function pan(x, y, t) { push(); translate(x, y); rotate(-.2 + Math.sin(t * 8) * .1); stroke([[0, 0], [90, 0]], 14, { line: '#3a3a3a' }); shape(ell(140, 0, 70, 22, 20), { fill: '#2a2a2a', lw: 6 }); pop();
  const ey = y - 30 - Math.abs(Math.sin(t * 4)) * 120; shape(ell(x + 140, ey, 34, 22, 16), { fill: '#fff', lw: 5 }); shape(ell(x + 140, ey - 2, 13, 13, 12), { fill: '#ffc23a', lw: 4 }); }
function rosesBunch(x, y, s = 1) { push(); translate(x, y); scale(s); for (const [dx, dy] of [[-20, 0], [0, -14], [20, 0]]) { stroke([[dx * .3, 60], [dx, dy - 30]], 5, { line: '#2f8a3a' }); shape(ell(dx, dy - 40, 18, 16, 12), { fill: '#e5383b', lw: 5 }); } shape([[-34, 30], [34, 30], [10, 80], [-10, 80]], { fill: '#fff4dc', lw: 5 }); pop(); }
// mirror Boss: c.B with alt (voice B2 drives his mouth)
const alt = (c, t, o) => c.B(t, { alt: true, glasses: 'off', ...o });

await film({
  ep: 5, title: 'คู่แข่งต่างมิติ',
  gaps: { v4: .5, v7: .5, v11: .6, v15: .5 },
  shots: [
    [0, 'arrive'], ['v2', 'hello', { w: 'mirror' }], ['v3', 'cook', { w: 'mirror' }], ['v3+.85', 'sing', { w: 'mirror' }], ['v3+1.7', 'noglass', { w: 'mirror' }],
    ['v4', 'bossCU'], ['v5', 'roses'], ['v6', 'fact'], ['v7+.6', 'flat'], ['v8', 'laugh'], ['v9', 'point'], ['v10', 'send'], ['v11', 'joke'],
  ],
  subCuts: ['v3+.85', 'v3+1.7'],
  cues: [{ name: 'under', t0: 0, t1: 'v1e' }, { name: 'bossa', t0: 'v2', t1: 'v5e', hard: true, silence: .3 }, { name: 'under', t0: 'v6', t1: 'v8' },
    { name: 'love', t0: 'v8', t1: 'v9' }, { name: 'theme', t0: 'v9', t1: 'v11' }, { name: 'under', t0: 'v11', t1: 'v15', hard: true, silence: .2 }, { name: 'love', t0: 'v15e', t1: 'end' }, { name: 'finale', t0: 'end', t1: 'end' }],
  draw: {
    arrive(t, tq, o, c) {
      const ob = o.t0 + .3;
      c.cam(560, 1080, 1.0); c.home(t);
      C.portal(720, 1180, 230, t, { open: c.popOpen(t - ob) });
      const out = ss(seg(tq, c.T('v1+.9'), c.T('v1e+.1')));
      if (out > 0) c.boss(alt(c, t, { x: lerp(720, 640, out), s: lerp(.4, 1, out), face: -1, look: [-.5, 0] }));
      c.boss(c.B(t, { x: 260, look: [.6, 0], brow: .4 }));
      c.bit(c.Bt(t, { x: 430, y: 1000, mood: 'shock', face: 1, look: [.7, 0], s: 1.0 }), t);
    },
    hello(t, tq, o, c) {
      c.cam(600, 1000, 1.75); c.home(t);
      C.portal(760, 1180, 230, t, { open: 1 - ei(seg(t, o.t0 + .6, o.t0 + 1.0)) });
      const bow = Math.sin(clamp(seg(tq, o.t0 + .3, o.t0 + 1.3)) * Math.PI);
      c.boss(alt(c, t, { x: 640, face: -1, lean: -.25 * bow, look: [-.5, .1], armR: { h: [60, 80], bend: 30 } }));
      sparkle(520, 560, 30, t); sparkle(780, 480, 22, t, 2);
    },
    cook(t, tq, o, c) {
      c.cam(560, 1000, 1.6); c.home(t);
      const P = alt(c, t, { x: 560, face: 1, look: [.6, -.5], armR: { h: [90, 0], bend: 30, fist: true } }); c.boss(P);
      const [hx, hy] = c.bossHand(P); pan(hx, hy, t);
    },
    sing(t, tq, o, c) {
      c.cam(560, 1000, 1.6); c.home(t);
      c.boss(alt(c, t, { x: 560, face: 1, look: [.3, -.6], armR: { h: [100, -120], bend: 30 }, armL: { h: [-100, -100], bend: -30 }, headTilt: -.1 }));
      for (let k = 0; k < 3; k++) { const u = (t * .8 + k / 3) % 1; note(700 + k * 60 + Math.sin(u * 6) * 20, 700 - u * 300, 1.2); }
    },
    noglass(t, tq, o, c) {
      c.cam(560, 860, 2.6); c.home(t);
      c.boss(alt(c, t, { x: 560, face: 1, look: [.2, -.1], brow: .2 }));
      sparkle(470, 760, 26, t); sparkle(660, 730, 20, t, 3);
    },
    bossCU(t, tq, o, c) {
      c.cam(330, 1020, 2.05); c.home(t);
      const push_ = ss(seg(tq, o.t0 + .1, o.t0 + .5));
      c.boss(c.B(t, { x: 330, armR: { h: [lerp(40, 70, push_), lerp(140, -230, push_)], bend: 30 }, look: [.3, -.1], brow: -.4, headTilt: .05 }));
      if (push_ > .9) sparkle(300, 720, 34, t);
    },
    roses(t, tq, o, c) {
      c.cam(600, 1080, 1.15); c.home(t);
      const give = ss(seg(tq, o.t0 + .2, o.t0 + .7));
      const P = alt(c, t, { x: 520, face: 1, look: [.6, 0], armR: { h: [lerp(60, 120, give), lerp(60, -20, give)], bend: 30, fist: true } }); c.boss(P);
      const [hx, hy] = c.bossHand(P); rosesBunch(hx + 10, hy - 50, 1.2);
      c.miw(c.Mw(t, { x: 860, face: -1, look: [-.5, .1], blush: .3 }), t);
      c.boss(c.B(t, { x: 190, look: [.8, 0], brow: .6, sweat: t * 1.5, jit: (hash(Math.floor(t * 12)) - .5) * 4 }));
    },
    flat(t, tq, o, c) {
      c.cam(620, 1000, 1.5); c.home(t);
      c.boss(alt(c, t, { x: 470, face: 1, look: [.6, 0] }));
      c.miw(c.Mw(t, { x: 780, face: -1, look: [-.6, 0], armR: { h: [-20, 20], bend: 20 } }), t);
      rosesBunch(770, FLOOR - 220, 1.0);
    },
    laugh(t, tq, o, c) {
      c.cam(540, 1060, 1.2); c.home(t);
      const shake = Math.sin(t * 30) * 4;
      c.boss(c.B(t, { x: 260, look: [.7, 0], glasses: tq > o.t0 + .6 ? 'up' : 'on', heart: tq > o.t0 + .6 ? 1 : 0, blush: seg(tq, o.t0 + .5, o.t0 + .9) }));
      c.boss(alt(c, t, { x: 520, face: 1, look: [.5, 0], brow: .5, sweat: t * 1.5 }));
      c.miw(c.Mw(t, { x: 820, face: -1, look: [-.7, -.1], hearts: 1, blush: 1, bob: shake, headTilt: .08 }), t);
    },
    point(t, tq, o, c) {
      c.cam(380, 1020, 1.8); c.home(t);
      c.boss(c.B(t, { x: 330, glasses: 'on', look: [.5, -.2], armR: { h: [150, -60], bend: 10 }, brow: -.4, headTilt: .05 }));
      c.bit(c.Bt(t, { x: 660, y: 1100, mood: 'happy', look: [-.5, 0], s: 1.1 }), t);
    },
    joke(t, tq, o, c) {
      const won = tq > c.T('v15e'), sh = won ? Math.sin(t * 30) * 4 : 0;
      c.cam(lerp(560, 540, seg(t, o.t0, o.t1)), 1040, lerp(1.25, 1.4, ss(seg(t, o.t0, o.t1)))); c.home(t);
      c.boss(c.B(t, { x: 320, look: [.6, -.1], glasses: won ? 'up' : 'on', heart: won ? 1 : 0, blush: won ? 1 : 0, brow: tq > c.T('v13') && !won ? .3 : 0, armR: tq > c.T('v13') ? { h: [110, -60], bend: 30 } : undefined }));
      c.miw(c.Mw(t, { x: 770, face: -1, look: [-.6, 0], bob: sh, blush: won ? 1 : 0, hearts: won ? 1 : 0, headTilt: won ? .08 : 0, ...(won ? {} : { armR: { h: [-50, 60], bend: 40 }, armL: { h: [50, 60], bend: -40 } }) }), t);
    },
    send(t, tq, o, c) {
      const ob = o.t0 + .2;
      c.cam(560, 1080, 1.0); c.home(t);
      C.portal(760, 1180, 230, t, { open: c.popOpen(t - ob) });
      let A = alt(c, t, { x: 640, face: -1, look: [-.3, -.4], brow: .6 });
      A = c.sucked(A, t, ob + .35, ob + .7, 760, 1180); if (t < ob + .7) c.boss(A);
      c.boss(c.B(t, { x: 250, look: [.7, 0], glasses: 'up', heart: 1, armR: { h: [80, -60], bend: 30, fist: true } }));
      const P = c.Bt(t, { x: 460, y: 1000, mood: 'happy', face: 1, look: [.6, 0], s: 1.0, armR: { h: [40, 20], bend: 20 } }); c.bit(P, t);
      C.remote(510, 980, .3, { press: tq > o.t0 + .1 ? 1 : 0, s: .7 });
      if (t > ob + .55) rosesBunch(740, FLOOR - 60, 1.0);
    },
  },
  events(ev, c) {
    ev('v1+.2', 'portalOpen'); ev('v1+.3', 'portalHum', { d: 1.6 }); ev('v1+1.0', 'whoosh', { v: .6 }); ev('v2+.6', 'portalClose', { v: .6 }); ev('v2+.3', 'chime', { v: .6 });
    ev('v3+.1', 'sizzle', { v: .6 }); ev('v3+.85', 'swish', { v: .4 }); ev('v3+1.7', 'chime', { v: .5 }); ev('v4+.5', 'boing', { v: .5 });
    ev('v5+.3', 'swish', { v: .5 }); ev('v7e', 'kazoo', { v: .7 }); ev('v8+.6', 'heartbeat', { v: .6 });
    ev('v10+.1', 'click'); ev('v10+.2', 'portalOpen'); ev('v10+.55', 'suck'); ev('v10+.9', 'portalClose', { v: .7 }); ev('v10+.95', 'thud', { v: .4 }); ev('v12e', 'tic', { v: .6 }); ev('v14e', 'tic', { v: .6 }); ev('v15e+.05', 'boing', { v: .6 }); ev('v15e+.2', 'chime'); ev('v15e+.3', 'heartbeat', { v: .6 });
  },
});
