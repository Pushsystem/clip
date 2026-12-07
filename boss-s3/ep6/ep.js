// บอสหมู ซีซั่น 3 ตอนที่ 6: ลืมนัด — Boss missed the movie date. He "fixes" it with time travel: pyjamas, a year early, three of him. มิว only wanted him on time.
import { film, seg, ss, eo, ei, eio, back, lerp, clamp, hash, TAU, K, C, FLOOR } from './common/core.js';
const { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text } = K;

function clock(x, y, r, t, dir = -1) {
  shape(ell(x, y, r, r, 30), { fill: '#fff4dc', lw: 7 });
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; dot(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8, 4, '#26305e'); }
  const a1 = dir * t * 9, a2 = dir * t * 1.2;
  stroke([[x, y], [x + Math.sin(a1) * r * .7, y - Math.cos(a1) * r * .7]], 6); stroke([[x, y], [x + Math.sin(a2) * r * .45, y - Math.cos(a2) * r * .45]], 9);
}
// the cinema: dark plum walls, a flat pale screen, red seat backs that hide everyone below the chest
function cinema(t, { film_ = true } = {}) {
  fillOnly(rect(-600, -800, 2400, 3000), '#3a1f33', { boil: .2 });
  for (const sx of [-1, 1]) shape(spline([[540 + sx * 700, -400], [540 + sx * 460, -400], [540 + sx * 500, 700], [540 + sx * 760, 760]]), { fill: '#a8283a', lw: 7, shade: () => { for (let k = 0; k < 4; k++) fillOnly(rect(540 + sx * (480 + k * 60), -400, 14, 1200), '#861d2d', { boil: .3 }); } });
  shape(rect(80, 120, 920, 520), { fill: film_ ? '#cfe8f4' : '#8a93a6', lw: 7, shade: () => { if (film_) { fillOnly(ell(300 + Math.sin(t) * 40, 420, 90, 90, 20), '#f2c45a', { boil: .3 }); fillOnly(spline([[80, 640], [400, 480], [700, 560], [1000, 460], [1000, 640]]), '#9ad0a0', { boil: .3 }); } } });
}
function seats() { for (let k = 0; k < 6; k++) shape(rr(-80 + k * 220, FLOOR - 170, 200, 400, 30), { fill: '#c4302b', lw: 7, shade: () => fillOnly(rect(-80 + k * 220 + 140, FLOOR - 170, 60, 400), '#9c2420', { boil: .3 }) }); }
function popcorn(x, y) { shape([[x - 40, y - 90], [x + 40, y - 90], [x + 30, y], [x - 30, y]], { fill: '#fff', lw: 6, shade: () => { for (let k = 0; k < 3; k++) fillOnly(rect(x - 34 + k * 26, y - 90, 12, 90), '#d8433a', { boil: .2 }); } });
  for (let k = 0; k < 5; k++) shape(ell(x - 32 + k * 16, y - 100 - (k % 2) * 12, 14, 12, 10), { fill: '#fff2b0', lw: 4 }); }
function lot(t) {
  K.bands(['#9fd4f0', '#b5def3', '#cbe8f7'], -600, 1300);
  shape(rect(-600, 1300, 2400, 900), { fill: '#c9a26a', lw: 7, shade: () => { for (let i = 0; i < 8; i++) fillOnly(ell(-100 + i * 170, 1600 + (i % 2) * 60, 60, 12, 12), '#a9824e', { boil: .3 }); } });
  for (let k = 0; k < 9; k++) shape(rect(-60 + k * 140, 1060, 110, 260), { fill: k % 2 ? '#ffb02e' : '#f4f1ea', lw: 6 });
  shape(rr(620, 700, 400, 260, 10), { fill: '#fff4dc', lw: 7 }); for (const dx of [680, 960]) shape(rect(dx - 10, 960, 20, 340), { fill: '#6f4630', lw: 6 });
  text('โรงหนัง', 820, 780, { font: '700 64px Mitr', fill: '#c4302b' }); text('เปิดปีหน้า', 820, 880, { font: '700 56px Mitr', fill: '#26305e' });
}
// Miw cross: arms folded
const crossed = { armR: { h: [-50, 60], bend: 40 }, armL: { h: [50, 60], bend: -40 } };

await film({
  ep: 6, title: 'ลืมนัด',
  gaps: { v4: 1.3, v5: .6, v6: .6, v9: .5, v10: .8 },
  shots: [
    [0, 'angry'], ['v2', 'bitCU'], ['v3', 'remote'], ['v3e+.05', 'press'], ['v3e+.35', 'rewind'],
    ['v4-.2', 'pj', { w: 'party' }], ['v5-.15', 'early', { w: 'wind' }], ['v6-.15', 'three', { w: 'party' }],
    ['v7-.2', 'fact'], ['v8+.4', 'count'], ['v9', 'miw'], ['v10', 'shut'],
  ],
  wipes: ['v4-.2', ['v5-.15', .15], ['v6-.15', .15], 'v7-.2'],
  tags: [['v4', 'v5-.15', 'TIME -1d', 'เมื่อวาน · รอบแรก', '#3a1f33'], ['v5', 'v6-.15', 'TIME -1y', 'ปีที่แล้ว · รอบสอง', '#a9824e'], ['v6', 'v7-.2', 'TIME -1d', 'เมื่อวาน · รอบสาม', '#3a1f33']],
  cues: [{ name: 'sad', t0: 0, t1: 'v3' }, { name: 'riser', t0: 'v3', t1: 'v3e+.35' },
    { name: 'montage', t0: 'v4-.2', t1: 'v7-.2', hits: ['v4-.2', 'v5-.15', 'v6-.15'], hard: true, silence: .4 },
    { name: 'under', t0: 'v7-.2', t1: 'v9' }, { name: 'love', t0: 'v9', t1: 'v10' }, { name: 'sting', t0: 'v10e', t1: 'v10e' }, { name: 'finale', t0: 'end', t1: 'end' }],
  draw: {
    angry(t, tq, o, c) {
      c.cam(lerp(540, 560, seg(t, o.t0, o.t1)), 760, lerp(1.6, 1.8, seg(t, o.t0, o.t1)));
      c.home(t, { miw: (x, y) => c.miw(c.Mw(t, { x, y: y + 60, s: .42, face: -1, ...crossed, look: [-.3, .2], mouth: { o: c.talk('M', t).o, w: c.talk('M', t).w, sm: -.5 } }), t) });
    },
    bitCU(t, tq, o, c) {
      c.cam(700, 980, 2.1); c.home(t);
      c.bit(c.Bt(t, { x: 700, y: 1180, mood: 'flat', look: [-.5, 0] }), t);
    },
    remote(t, tq, o, c) {
      c.cam(420, 1040, 1.7); c.home(t);
      const up = ss(seg(tq, o.t0 + .3, o.t0 + .7));
      c.boss(c.B(t, { x: 360, holdR: 'remote', armR: { h: [lerp(40, 80, up), lerp(140, -10, up)], bend: 30 }, look: [.3, -.2], brow: -.4 }));
    },
    press(t, tq, o, c) {
      const P = c.B(t, { x: 360, holdR: 'remote', armR: { h: [80, -10], bend: 30 }, press: tq > o.t0 + .12 ? 1 : 0 });
      const [hx, hy] = c.bossHand(P); c.cam(hx + 6, hy - 50, 4.2); c.home(t); c.boss(P);
    },
    rewind(t, tq, o, c) {
      const ob = o.t0 + .05;
      c.cam(540, 1080, 1.0, 0, t < ob + .4 ? 10 : 0, t); c.home(t);
      C.portal(690, 1180, 230, t, { open: c.popOpen(t - ob), spin: -1.5 });
      if (t > ob + .2) clock(690, 1180, 90 * clamp((t - ob - .2) / .3), t);
      const tin = c.T('v4-.7');
      let B = c.B(t, { x: 330, holdR: 'remote', armR: { h: [60, 60], bend: 30 }, look: [.6, 0] }); B = c.sucked(B, t, tin, tin + .3, 690, 1180);
      if (t < tin + .3) c.boss(B);
      c.bit(c.Bt(t, { x: 880, y: 1000, mood: 'worry', look: [-.6, .2], s: 1.0 }), t);
    },
    pj(t, tq, o, c) {
      c.cam(540, 1000, 1.05); cinema(t);
      c.miw(c.Mw(t, { x: 720, y: FLOOR + 60, face: -1, look: [-.6, .3], mouth: { o: .6, w: .6, sm: -.3 } }), t);
      seats();
      c.boss(c.B(t, { x: 360, y: FLOOR + 240, pj: true, look: [.6, 0], glasses: 'on', armR: { h: [60, -20], bend: 30 } }));
    },
    early(t, tq, o, c) {
      c.cam(540, 1080, 1.05); lot(t);
      const P = c.B(t, { x: 330, look: [.6, -.2], armR: { h: [60, 60], bend: 30, fist: true }, brow: .4 }); c.boss(P);
      const [hx, hy] = c.bossHand(P); popcorn(hx + 10, hy);
      for (let k = 0; k < 3; k++) { const u = (t * .6 + k / 3) % 1; dot(-50 + u * 1200, 1340 - Math.abs(Math.sin(u * 20)) * 60, 12, '#a9824e'); }
    },
    three(t, tq, o, c) {
      c.cam(540, 1000, 1.05); cinema(t);
      for (const [x, lk] of [[150, [.6, 0]], [330, [.8, -.2]], [510, [.5, .2]]]) c.boss(c.B(t, { x, y: FLOOR + 60, look: lk, s: .9, glasses: 'up', heart: 1 }));
      c.miw(c.Mw(t, { x: 850, y: FLOOR + 60, face: -1, look: [-.7, 0], mouth: { o: .6, w: .6, sm: -.3 } }), t);
      seats();
    },
    count(t, tq, o, c) {
      c.cam(380, 1020, 1.8); c.home(t);
      const n = Math.min(5, 1 + Math.floor((tq - o.t0) / .35));
      c.boss(c.B(t, { x: 330, look: [.3, -.4], brow: .3, armR: { h: [110, -100], bend: 30 } }));
      text(String(n), 520, 640, { font: '900 120px Kanit', fill: '#fff', outlineW: 12 });
    },
    miw(t, tq, o, c) {
      c.cam(550, 640, 2.3);
      c.home(t, { miw: (x, y) => c.miw(c.Mw(t, { x, y: y + 60, s: .42, face: -1, look: [-.4, .1], blush: .6, ...(tq < o.t0 + 1 ? crossed : {}) }), t) });
    },
    shut(t, tq, o, c) {
      c.cam(540, 900, 1.2);
      c.home(t, { shut: ss(seg(tq, o.t0, o.t0 + .4)) });
      const n = 5;
      c.boss(c.B(t, { x: 330, look: [.3, -.4], brow: .3, armR: { h: [110, -100], bend: 30 }, sweat: t * 1.5 }));
      c.bit(c.Bt(t, { x: 760, y: 1150, mood: 'flat', look: [.2, -.5] }), t);
    },
  },
  events(ev, c) {
    ev('v3e+.17', 'click'); ev('v3e+.4', 'portalOpen'); ev('v3e+.5', 'rewind'); ev('v4-.7', 'suck'); ev('v4-.2', 'portalWhoosh');
    ev('v4+.2', 'squeakToy', { v: .6 }); ev('v5+.2', 'thud', { v: .5 }); ev('v6+.1', 'pop'); ev('v6+.25', 'pop'); ev('v6+.4', 'pop');
    for (let k = 0; k < 5; k++) ev(`v8+${(.4 + k * .35).toFixed(2)}`, 'tic', { v: .7 });
    ev('v10', 'shutter'); ev('v10+.45', 'thud', { v: .4 });
  },
});
