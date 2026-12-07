// บอสหมู ซีซั่น 3 ตอนที่ 8: สารภาพรัก — the moon plan dies with the remote. On the plain rooftop Boss takes off his glasses and says it. มิว: "รู้นานแล้ว".
import { film, seg, ss, eo, ei, eio, back, lerp, clamp, hash, TAU, K, C, FLOOR } from './common/core.js';
const { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text } = K;

const SKY = ['#0d1330', '#111a3e', '#16224e', '#1c2b5e'];
function roof(t) {
  K.bands(SKY, -800, 1500);
  for (let i = 0; i < 50; i++) dot(hash(i) * 1080, hash(i + 9) * 1100, (hash(i + Math.floor(t * 4) * .01) > .85 ? 6 : 3.5) * (.6 + hash(i + 3) * .6), '#fff6c8');
  shape(ell(820, 330, 120, 120, 36), { fill: '#fff2c4', lw: 7, shade: () => { fillOnly(ell(790, 300, 26, 22, 14), '#e8d79a', { boil: .3 }); fillOnly(ell(860, 370, 18, 16, 12), '#e8d79a', { boil: .3 }); } });
  for (const [x, w, h] of [[60, 200, 260], [300, 160, 380], [560, 240, 300], [820, 200, 420], [1040, 180, 300]]) shape(rect(x - w / 2, 1300 - h, w, h + 400), { fill: '#262f5a', lw: 6, shade: () => { for (let k = 0; k < 4; k++) fillOnly(rect(x - w / 2 + 24, 1300 - h + 30 + k * 70, 34, 34), hash(x + k) > .55 ? '#ffe28a' : '#1d2448', { boil: .2 }); } });
}
function parapet() { shape(rect(-600, FLOOR - 200, 2400, 900), { fill: '#a86a3c', lw: 7, shade: () => { for (let i = -4; i < 14; i++) fillOnly(rect(i * 120, FLOOR - 200, 8, 900), '#8a5a3c', { boil: .2 }); fillOnly(rect(-600, FLOOR - 200, 2400, 26), '#c98a52', { boil: .2 }); } }); }
function parcel(x, y) { shape(rr(x - 90, y - 130, 180, 130, 6), { fill: '#c99a5a', lw: 7, shade: () => fillOnly(rect(x - 20, y - 140, 40, 150), '#e8d6a0', { boil: .3 }) }); text('ด่วน!', x + 48, y - 60, { font: '700 28px Mitr', fill: '#c4302b', rot: -.15 }); }
function smoke(x, y, t, t0) { for (let k = 0; k < 4; k++) { const u = clamp((t - t0 - k * .12) / .9); if (u <= 0 || u >= 1) continue; shape(ell(x + Math.sin(k * 2) * 30 * u, y - u * 160, 20 + 30 * u, 20 + 30 * u, 14), { fill: `rgba(120,120,130,${(.8 * (1 - u)).toFixed(2)})`, lw: 4 }); } }

await film({
  ep: 8, title: 'สารภาพรัก',
  gaps: { v5: .8, v6: .6, v9: .5 },
  shots: [
    [0, 'plan'], ['v2', 'bitCU'], ['v3-.1', 'broke'], ['v4', 'shrug'], ['v5-.1', 'roof', { w: 'wind' }], ['v6', 'miwCU', { w: 'wind' }], ['v7', 'bossCU', { w: 'wind' }],
    ['v8', 'laugh', { w: 'wind' }], ['v9', 'hurt', { w: 'wind' }], ['v10', 'miwCU', { w: 'wind' }], ['v11', 'close', { w: 'wind' }], ['v12', 'fact', { w: 'wind' }], ['v13+.35', 'parcel', { w: 'wind' }], ['v14', 'last', { w: 'wind' }],
  ],
  factBg: t => roof(t),
  endLen: 2.4, tail: 3.4,
  cues: [{ name: 'theme', t0: 0, t1: 'v3', hard: true, silence: .25 }, { name: 'sting', t0: 'v3+.1', t1: 'v3+.1' }, { name: 'under', t0: 'v4', t1: 'v5-.1' },
    { name: 'love', t0: 'v5-.1', t1: 'v7' }, { name: 'love', t0: 'v8', t1: 'v12' }, { name: 'under', t0: 'v12', t1: 'v13+.35' }, { name: 'love', t0: 'v14', t1: 'end' }, { name: 'finale', t0: 'end', t1: 'end' }],
  draw: {
    plan(t, tq, o, c) {
      c.cam(lerp(500, 400, ss(seg(t, o.t0 + 1, o.t1))), 1060, lerp(1.05, 1.5, ss(seg(t, o.t0 + 1, o.t1))));
      c.home(t, { miwWin: 1 });
      const up = tq > c.T('v1+1.2');
      c.boss(c.B(t, { x: 360, holdR: 'remote', armR: { h: [80, -20], bend: 30 }, glasses: up ? 'up' : 'on', heart: up ? 1 : 0, blush: up ? 1 : 0, look: [.4, -.4], brow: .4 }));
      c.bit(c.Bt(t, { x: 780, y: 1150, mood: 'ok', look: [-.6, 0] }), t);
    },
    bitCU(t, tq, o, c) {
      c.cam(700, 980, 2.1); c.home(t);
      c.bit(c.Bt(t, { x: 700, y: 1180, mood: 'flat', look: [-.5, 0] }), t);
    },
    broke(t, tq, o, c) {
      const P = c.B(t, { x: 360, holdR: 'remote', armR: { h: [80, -10], bend: 30 }, press: 1, broken: tq > o.t0 + .15 ? 1 : 0 });
      const [hx, hy] = c.bossHand(P); c.cam(hx + 6, hy - 50, 3.2, 0, t < o.t0 + .5 ? 6 : 0, t); c.home(t); c.boss(P);
      smoke(hx + 6, hy - 90, t, o.t0 + .15);
      if (t > o.t0 + .15 && t < o.t0 + .5) for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + t * 3; stroke([[hx + Math.cos(a) * 40, hy - 70 + Math.sin(a) * 40], [hx + Math.cos(a) * 70, hy - 70 + Math.sin(a) * 70]], 5, { line: '#ffd23c' }); }
    },
    shrug(t, tq, o, c) {
      c.cam(420, 1020, 1.7); c.home(t);
      c.boss(c.B(t, { x: 360, look: [.3, -.3], brow: -.2, armR: { h: [90, -40], bend: -30 }, armL: { h: [-90, -40], bend: 30 }, headTilt: -.06 }));
      smoke(560, 1180, t, o.t0 - .7);
    },
    roof(t, tq, o, c) {
      c.cam(540, lerp(1060, 1040, seg(t, o.t0, o.t1)), lerp(1.3, 1.5, ss(seg(t, o.t0, o.t1)))); roof(t);
      const off = tq > c.T('v5+.3');
      c.boss(c.B(t, { x: 380, y: FLOOR + 60, look: [.6, 0], glasses: off ? 'off' : 'on', blush: off ? 1 : 0, armR: off ? { h: [70, 40], bend: 30, fist: true } : { h: [50, -120], bend: 30 } }));
      c.miw(c.Mw(t, { x: 690, y: FLOOR + 60, face: -1, look: [-.5, 0] }), t);
      parapet();
    },
    miwCU(t, tq, o, c) {
      c.cam(690, 1010, 2.2); roof(t);
      c.miw(c.Mw(t, { x: 690, y: FLOOR + 60, face: -1, look: [-.5, .1], blush: 1, headTilt: .06 }), t);
      parapet();
    },
    bossCU(t, tq, o, c) {
      c.cam(380, 1010, 2.2); roof(t);
      c.boss(c.B(t, { x: 380, y: FLOOR + 60, glasses: 'off', blush: 1, brow: .7, look: [.5, -.1], sweat: t * 1.5 }));
      parapet();
    },
    laugh(t, tq, o, c) {
      c.cam(540, 1020, 1.35); roof(t);
      const sh = Math.sin(t * 28) * 4, hold = ss(seg(tq, o.t0 + .3, o.t0 + .7));
      c.boss(c.B(t, { x: 380, y: FLOOR + 60, glasses: 'up', heart: 1, blush: 1, look: [.5, 0], bob: tq > c.T('v8e-.4') ? sh : 0 }));
      c.miw(c.Mw(t, { x: 690, y: FLOOR + 60, face: -1, look: [-.5, 0], hearts: 1, blush: 1, bob: tq > c.T('v8e-.4') ? -sh : 0 }), t);
      parapet();
      C.flowerPot(540, FLOOR - 200, .7, t, { bite: hold * .3 * Math.abs(Math.sin(t * 6)), look: [-.4, -.3] });
    },
    hurt(t, tq, o, c) {
      c.cam(380, 1010, 2.2); roof(t);
      const P = c.B(t, { x: 380, y: FLOOR + 60, glasses: 'up', heart: 1, blush: 1, look: [.4, .3], armR: { h: [90, -30], bend: 40 } }); c.boss(P);
      const [hx, hy] = c.bossHand(P); push(); translate(hx, hy); rotate(.4); shape(rr(-30, -12, 60, 24, 8), { fill: '#ffe2c4', lw: 5 }); for (const dx of [-8, 8]) dot(dx, 0, 3, '#c9a27a'); pop();
      parapet();
    },
    close(t, tq, o, c) {
      const u = ss(seg(t, o.t0, o.t1));
      c.cam(540, lerp(1020, 960, u), lerp(1.4, 1.75, u)); roof(t);
      c.boss(c.B(t, { x: lerp(400, 430, u), y: FLOOR + 60, glasses: 'up', heart: 1, blush: 1, look: [.5, -.1], headTilt: .06 * u }));
      c.miw(c.Mw(t, { x: lerp(660, 630, u), y: FLOOR + 60, face: -1, look: [-.5, -.1], blush: 1, hearts: 1, headTilt: -.1 * u }), t);
      parapet();
    },
    parcel(t, tq, o, c) {
      c.cam(560, 1080, 1.25); roof(t);
      c.boss(c.B(t, { x: 380, y: FLOOR + 60, glasses: 'up', heart: 1, blush: 1, look: [.5, 0] }));
      c.miw(c.Mw(t, { x: 650, y: FLOOR + 60, face: -1, look: [-.5, 0], blush: 1 }), t);
      parapet();
      const fly = ss(seg(tq, o.t0, o.t0 + .5));
      const bx = lerp(1180, 830, fly);
      c.bit(c.Bt(t, { x: bx, y: 1120, mood: 'happy', look: [-.6, .2], s: 1.2, armR: { h: [40, 60], bend: 20 }, armL: { h: [-40, 60], bend: -20 } }), t);
      parcel(bx - 10, 1300);
    },
    last(t, tq, o, c) {
      c.cam(lerp(540, 520, seg(t, o.t0, o.t1)), lerp(980, 900, seg(t, o.t0, o.t1)), lerp(1.35, 1.6, ss(seg(t, o.t0, o.t1)))); roof(t);
      c.boss(c.B(t, { x: 400, y: FLOOR + 60, glasses: 'up', heart: 1, blush: 1, look: [.5, -.2], headTilt: .06 }));
      c.miw(c.Mw(t, { x: 640, y: FLOOR + 60, face: -1, look: [-.5, -.2], blush: 1, hearts: 1, headTilt: -.1 }), t);
      parapet();
      parcel(860, FLOOR - 200);
    },
  },
  events(ev, c) {
    ev('v1+1.2', 'boing', { v: .6 }); ev('v1+1.25', 'heartbeat', { v: .6 }); ev('v3-.05', 'click'); ev('v3+.05', 'fizz'); ev('v3+.1', 'pop', { v: .6 });
    ev('v4', 'swish', { v: .4 }); ev('v5+.3', 'cloth', { v: .5 }); ev('v5e', 'heartbeat', { v: .7 }); ev('v7', 'boing', { v: .4 });
    ev('v8+.6', 'chomp', { v: .4 }); ev('v8e-.3', 'chime'); ev('v11e', 'heartbeat', { v: .7 }); ev('v13+.2', 'rocket', { v: .5 }); ev('v13+.9', 'thud', { v: .4 }); ev('v14+.1', 'heartbeat', { v: .6 });
  },
});
