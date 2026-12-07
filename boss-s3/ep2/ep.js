// บอสหมู ซีซั่น 3 ตอนที่ 2: จดหมายรัก — Boss wants a love poem from the rhyme world; the quill-bird writes 300 pages. He scribbles two words instead.
import { film, seg, ss, eo, ei, eio, back, lerp, clamp, hash, TAU, K, C, FLOOR } from './common/core.js';
const { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text } = K;

// the rhyme world: parchment sky, ink letters drifting, mint hills, a quill-bird on an inkwell
const RW = { sky: ['#fff3cf', '#ffe7ad', '#ffd98c', '#ffc970'], hill: '#5fb39a', hillS: '#3f927b', ink: '#26305e' };
const GLYPHS = ['รัก', 'ใจ', 'กลอน', 'ฝัน', 'จันทร์', 'หวาน', 'มิว'];
function rhyme(t) {
  K.bands(RW.sky, -600, 1500);
  for (let i = 0; i < 14; i++) { const x = (80 + i * 97 + t * 30 * (i % 2 ? 1 : -1)) % 1200 - 60, y = 160 + hash(i) * 900 + Math.sin(t * 1.5 + i) * 14;
    text(GLYPHS[i % GLYPHS.length], x, y, { font: '700 58px Mitr', fill: i % 3 ? 'rgba(38,48,94,.25)' : 'rgba(38,48,94,.45)', rot: Math.sin(t + i) * .2 }); }
  shape(spline([[-600, 1900], [-600, 1360], [200, 1300], [800, 1380], [1700, 1320], [1700, 1900]]), { fill: RW.hill, lw: 7, shade: () => { for (let i = 0; i < 9; i++) fillOnly(ell(-100 + i * 150, 1560 + (i % 2) * 80, 50, 14, 12), RW.hillS, { boil: .3 }); } });
}
function inkwell(x, y) { shape(spline([[x - 70, y], [x - 80, y - 90], [x - 40, y - 120], [x + 40, y - 120], [x + 80, y - 90], [x + 70, y]]), { fill: '#3a3f6e', lw: 7, shade: () => fillOnly(rect(x + 20, y - 130, 70, 140), '#2a2e55', { boil: .3 }) }); shape(ell(x, y - 120, 46, 12, 18), { fill: '#151838', lw: 6 }); }
// the quill-bird: a big white feather with eyes and a nib for a beak; write 0..1 bobs it like it's writing
function quill(x, y, t, o = {}) {
  push(); translate(x, y + (o.write ? Math.sin(t * 22) * 10 * o.write : Math.sin(t * 2) * 8)); rotate(-.35 + (o.write ? Math.sin(t * 22) * .06 : 0)); scale(o.s ?? 1);
  shape(spline([[0, 0], [70, -120], [80, -300], [30, -430], [-20, -300], [-50, -150]]), { fill: '#fbfbff', lw: 7, shade: () => { for (let k = 0; k < 6; k++) stroke([[10, -60 - k * 55], [60 - k * 4, -100 - k * 55]], 4, { line: '#c9cbe6', boil: .2 }); fillOnly(spline([[30, -430], [80, -300], [70, -120], [40, -100]]), '#dfe2f6', { boil: .3 }); } });
  stroke([[0, 0], [10, -380]], 5, { line: '#9aa0c8' });
  shape([[-14, 6], [14, 6], [0, 60]], { fill: RW.ink, lw: 5 });
  for (const ex of [-14, 26]) C.eye(ex, -250, 16, 20, { look: o.look || [-.4, .1], pupil: 4, skin: '#fbfbff', lw: 5, lid: o.lid ?? .1 });
  shape(ell(8, -330, 34, 12, 14), { fill: '#c4302b', lw: 5 });   // a little beret
  pop();
}
// the 300-page scroll: unrolls from (x0,y0) to the floor and piles up; u 0..1
function scroll(x0, y0, u, t) {
  if (u <= 0) return;
  const x1 = x0 - 1100 * u, pts = [];
  for (let k = 0; k <= 24; k++) { const x = lerp(x0, x1, k / 24); pts.push([x, y0 - Math.sin(k * .9 + t * 6) * 26 - k * 6]); }
  const top = pts.map(([x, y]) => [x, y - 70]), poly = [...pts, ...top.reverse()];
  shape(poly, { fill: '#fffaf0', lw: 6, shade: () => { for (let k = 1; k < 24; k += 1) { const [x, y] = pts[k]; for (let j = 0; j < 3; j++) stroke([[x - 18, y - 18 - j * 16], [x + 14, y - 18 - j * 16]], 3, { line: '#8c93c2', boil: .2 }); } } });
  const [ex, ey] = pts[24]; shape(ell(ex, ey - 35, 26, 40, 18), { fill: '#e8dcbc', lw: 6 });
  if (u > .6) text('หน้า ' + Math.floor(300 * clamp((u - .6) / .35)), 620, FLOOR - 640, { font: '700 64px Mitr', fill: RW.ink, outlineCol: '#fff', outlineW: 8 });
}
function desk(x) { shape(rect(x - 160, FLOOR - 230, 320, 30), { fill: '#a86a3c', lw: 7 }); for (const dx of [-140, 140]) shape(rect(x + dx - 12, FLOOR - 200, 24, 200), { fill: '#8a5a3c', lw: 6 });
  push(); translate(x + 40, FLOOR - 236); rotate(.05); shape(rr(-70, -16, 140, 16, 3), { fill: '#fffaf0', lw: 5 }); pop(); }

await film({
  ep: 2, title: 'จดหมายรัก',
  start: 1.0, gaps: { v4: 1.6, v7: .9, v8: .35 },
  shots: [
    [0, 'desk'], ['v2', 'bitCU'], ['v3', 'remote'], ['v3e+.05', 'press'], ['v3e+.35', 'open'],
    ['v4-.2', 'arrive', { w: 'rhyme' }], ['v5', 'ask', { w: 'rhyme' }], ['v6-.3', 'pages', { w: 'rhyme' }],
    ['v7-.2', 'rush'], ['v8-.1', 'fact'], ['v9', 'give'], ['v10', 'bossCU'], ['v11', 'bitCU2'],
  ],
  wipes: ['v4-.2', 'v7-.2'],
  tags: [['v4', 'v5+.6', 'DIM P-7', 'โลกแห่งกวี', '#3f927b']],
  cues: [{ name: 'under', t0: 0, t1: 'v3' }, { name: 'riser', t0: 'v3', t1: 'v3e+.35' }, { name: 'theme', t0: 'v3e+.35', t1: 'v4-.2' },
    { name: 'polka', t0: 'v4-.2', t1: 'v6+.25', hard: true, silence: .5 }, { name: 'panic', t0: 'v7-.2', t1: 'v8-.1' }, { name: 'under', t0: 'v8-.1', t1: 'v9' },
    { name: 'love', t0: 'v9', t1: 'v11' }, { name: 'sting', t0: 'v11e', t1: 'v11e' }, { name: 'finale', t0: 'end', t1: 'end' }],
  draw: {
    desk(t, tq, o, c) {
      c.cam(520, 1080, 1.05);
      c.home(t, { miwWin: 1 });
      desk(330);
      c.boss(c.B(t, { x: 330, armR: { h: [80, 80], bend: 30, fist: true }, look: [.6, -.3], glasses: tq > c.T('v1+.9') ? 'up' : 'on', heart: tq > c.T('v1+.9') ? 1 : 0, blush: tq > c.T('v1+.9') ? 1 : 0 }));
      c.bit(c.Bt(t, { x: 770, y: 1150, mood: 'happy', look: [-.5, 0] }), t);
    },
    bitCU(t, tq, o, c) {
      c.cam(700, 980, 2.1); c.home(t);
      c.bit(c.Bt(t, { x: 700, y: 1180, mood: 'ok', look: [-.5, 0], armR: { h: [60, -40], bend: 20 } }), t);
    },
    remote(t, tq, o, c) {
      c.cam(420, 1040, 1.7); c.home(t); desk(330);
      const up = ss(seg(tq, o.t0 + .1, o.t0 + .45));
      c.boss(c.B(t, { x: 360, holdR: 'remote', armR: { h: [lerp(40, 80, up), lerp(140, -10, up)], bend: 30 }, look: [.3, -.2], brow: .4 }));
    },
    press(t, tq, o, c) {
      const P = c.B(t, { x: 360, holdR: 'remote', armR: { h: [80, -10], bend: 30 }, press: tq > o.t0 + .12 ? 1 : 0 });
      const [hx, hy] = c.bossHand(P); c.cam(hx + 6, hy - 50, 4.2); c.home(t); c.boss(P);
    },
    open(t, tq, o, c) {
      const ob = o.t0 + .05, sh = t > ob && t < ob + .4 ? 12 * (1 - seg(t, ob, ob + .4)) : 0;
      c.cam(540, 1080, lerp(1.0, 1.06, seg(t, o.t0, o.t1)), 0, sh, t); c.home(t); desk(250);
      C.portal(690, 1180, 230, t, { open: c.popOpen(t - ob) });
      const tin = c.T('v4-.75');
      let B = c.B(t, { x: 330, holdR: 'remote', armR: { h: [60, 60], bend: 30 }, look: [.6, 0] }), T_ = c.Bt(t, { x: 880, y: 1150, mood: 'shock', look: [-.6, 0] });
      B = c.sucked(B, t, tin, tin + .3, 690, 1180); T_ = c.sucked({ ...T_, sq: 1 }, t, tin + .1, tin + .4, 690, 1080);
      if (t < tin + .3) c.boss(B); if (t < tin + .4) c.bit(T_, t);
    },
    arrive(t, tq, o, c) {
      c.cam(540, 1060, 1.0); rhyme(t);
      inkwell(820, FLOOR - 10); quill(800, FLOOR - 140, t, { look: [-.6, .2] });
      const tl = o.t0 + .2;
      C.portal(230, 760, 150, t, { open: t < o.t0 + 1.1 ? c.popOpen(t - o.t0) : 1 - ei(seg(t, o.t0 + 1.1, o.t0 + 1.4)) });
      const B = c.spit(c.B(t, { x: 330, y: FLOOR - 20, holdR: 'remote', armR: { h: [60, 60], bend: 30 }, look: [.8, -.2] }), tq, tl, tl + .4, [230, 760], 100);
      const T_ = c.spit(c.Bt(t, { x: 560, y: 1120, mood: 'happy', face: 1, look: [.6, 0] }), tq, tl + .15, tl + .55, [230, 760], 120);
      if (B) c.boss(B); if (T_) c.bit(T_, t);
    },
    ask(t, tq, o, c) {
      c.cam(600, 1130, 1.45); rhyme(t);
      inkwell(820, FLOOR - 10); quill(800, FLOOR - 140, t, { look: [-.7, .2], lid: .25 });
      c.boss(c.B(t, { x: 380, y: FLOOR - 20, holdL: 'remote', armL: { h: [-30, 130], bend: -20 }, armR: { h: [110, -20], bend: 30 }, look: [.7, -.3], glasses: 'up', heart: 1, blush: .6 }));
    },
    pages(t, tq, o, c) {
      const u = ss(seg(tq, o.t0 + .15, o.t1 - .2)), hit = c.T('v6+.25'), sh = t > hit && t < hit + .3 ? 10 : 0;
      c.cam(lerp(600, 560, u), lerp(1120, 1180, u), lerp(1.4, 1.1, u), 0, sh, t); rhyme(t);
      inkwell(820, FLOOR - 10); quill(800, FLOOR - 140, t, { write: 1, look: [-.2, .6] });
      scroll(760, FLOOR - 260, u, t);
      const buried = ss(seg(tq, c.T('v6+.25'), c.T('v6+.6')));
      c.boss(c.B(t, { x: 380, y: FLOOR - 20 + buried * 120, holdL: 'remote', armL: { h: [-30, 130], bend: -20 }, armR: { h: [100, -120], bend: 20 }, look: [.6, -.4], brow: .5, sweat: t * 1.5 }));
      if (buried > 0) for (let k = 0; k < 6; k++) shape(ell(380 + (k - 2.5) * 70, FLOOR - 60 - (k % 2) * 40 - buried * 40, 90, 30, 20), { fill: k % 2 ? '#fffaf0' : '#f3ead4', lw: 6 });
      c.bit(c.Bt(t, { x: 560, y: 1060, mood: 'shock', face: 1, look: [.6, .4], armR: { h: [50, -70], bend: 20 }, armL: { h: [-50, -70], bend: -20 } }), t);
    },
    rush(t, tq, o, c) {
      c.cam(450, 1000, 1.6, 0, 3, t); c.home(t, { miwWin: 0 }); desk(380);
      const P = c.B(t, { x: 330, holdR: 'note', noteText: tq > o.t0 + .4 ? 'ชอบนะ' : '', armR: { h: [100, 20 + Math.sin(t * 40) * 8], bend: 30 }, look: [.6, .4], brow: .6, sweat: t * 2, jit: (hash(Math.floor(t * 12)) - .5) * 8 });
      c.boss(P);
    },
    give(t, tq, o, c) {
      c.cam(540, 1080, 1.15); c.home(t);
      const pass = ss(seg(tq, o.t0 + .1, o.t0 + .5));
      c.boss(c.B(t, { x: 330, holdR: pass < .5 ? 'note' : null, noteText: 'ชอบนะ', armR: { h: [lerp(100, 40, pass), lerp(20, 120, pass)], bend: 30 }, look: [.6, 0], glasses: pass > .5 ? 'up' : 'on', heart: pass > .5 ? 1 : 0, blush: pass }));
      c.miw(c.Mw(t, { x: 790, face: -1, look: [-.2, .3], blush: pass, hearts: pass > .5 ? 1 : 0, armR: pass >= .5 ? { h: [-20, 20], bend: 20, hold: 'note' } : undefined }), t);
    },
    bossCU(t, tq, o, c) {
      c.cam(330, 1020, 2.05); c.home(t);
      c.boss(c.B(t, { x: 330, glasses: 'up', heart: 1, blush: 1, brow: .3, look: [.2, -.3], armR: { h: [60, -60], bend: 30, fist: true }, headTilt: -.05 }));
    },
    bitCU2(t, tq, o, c) {
      c.cam(660, 1000, 2.0); c.home(t);
      c.bit(c.Bt(t, { x: 690, y: 1180, mood: 'flat', look: [-.6, .2] }), t);
      c.boss(c.B(t, { x: 280, glasses: 'up', heart: 1, blush: 1, sweat: t * 1.5 }));
    },
  },
  events(ev, c) {
    ev('v1+.9', 'boing', { v: .6 }); ev('v1+.95', 'heartbeat', { v: .6 });
    ev('v3+.1', 'cloth'); ev('v3e+.17', 'click'); ev('v3e+.4', 'portalOpen'); ev('v3e+.45', 'portalHum', { d: 1.2 }); ev('v4-.75', 'whoosh'); ev('v4-.7', 'suck');
    ev('v4', 'pop'); ev('v4+.35', 'pop'); ev('v4+.6', 'thud', { v: .6 }); ev('v4+1.1', 'portalClose', { v: .6 });
    ev('v6-.15', 'scribble', { v: .8 }); ev('v6+.25', 'thud'); ev('v6+.3', 'page'); ev('v6+.45', 'page');
    ev('v7-.2', 'doorbell'); ev('v7+.3', 'scribble', { v: .9 });
    ev('v9+.3', 'swish', { v: .5 }); ev('v9+.5', 'chime'); ev('v10+.1', 'heartbeat', { v: .6 });
  },
});
