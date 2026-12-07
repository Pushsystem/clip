// บอสหมู ซีซั่น 3 ตอนที่ 3: เดทแรก — Boss books "the best restaurant in every dimension": lava, ice, underwater. มิว points at the noodle stall across the street.
import { film, seg, ss, eo, ei, eio, back, lerp, clamp, hash, TAU, K, C, FLOOR } from './common/core.js';
const { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text } = K;

// a date table with a candle (candle flame is flat, not glowing)
function table(x, t, { cloth = '#fff4dc', melt = 0 } = {}) {
  shape(rect(x - 12, FLOOR - 190, 24, 190), { fill: '#6f4630', lw: 6 });
  shape(spline([[x - 130, FLOOR - 200], [x + 130, FLOOR - 200], [x + 120, FLOOR - 150], [x - 120, FLOOR - 150]]), { fill: cloth, lw: 7 });
  shape(rr(x - 10, FLOOR - 270 + melt * 40, 20, 70 - melt * 40, 4), { fill: '#fff', lw: 5 });
  const fl = 1 + .2 * hash(Math.floor(t * 12));
  shape(spline([[x - 9, FLOOR - 272 + melt * 40], [x, FLOOR - 300 * fl + melt * 40], [x + 9, FLOOR - 272 + melt * 40]]), { fill: '#ffb02e', lw: 4 });
}
function flames(x, y, s, t) { for (let k = 0; k < 3; k++) { const h = (40 + 20 * hash(Math.floor(t * 12) + k)) * s; shape(spline([[x - 16 * s + k * 14 * s, y], [x - 8 * s + k * 14 * s, y - h], [x + 4 * s + k * 14 * s, y]]), { fill: k % 2 ? '#ffd23c' : '#ff7a1a', lw: 4 }); } }
// —— the worlds ——
function lava(t) {
  K.bands(['#3b1418', '#5a1d18', '#7a2716', '#9a3414'], -600, 1500);
  for (const [x, w] of [[120, 80], [930, 120]]) { shape(rect(x - w / 2, -400, w, 1900), { fill: '#ff7a1a', lw: 7, shade: () => { for (let k = 0; k < 6; k++) fillOnly(rect(x - w / 2 + 10, ((t * 500 + k * 260) % 1900) - 400, w - 20, 60), '#ffb02e', { boil: .3 }); } }); }
  shape(spline([[-600, 1900], [-600, 1430], [400, 1400], [1700, 1440], [1700, 1900]]), { fill: '#2a2222', lw: 7, shade: () => { for (let i = 0; i < 6; i++) fillOnly(spline([[i * 220 - 100, 1600], [i * 220, 1580 + (i % 2) * 30], [i * 220 + 120, 1620], [i * 220, 1640]]), '#ff7a1a', { boil: .3 }); } });
}
function ice(t) {
  K.bands(['#e7f7ff', '#cfeeff', '#b4e1fb', '#9ad3f5'], -600, 1500);
  for (let i = 0; i < 18; i++) dot((hash(i) * 1200 + t * 40) % 1200 - 60, (hash(i + 7) * 1500 + t * 160) % 1500, 5, '#fff');
  for (let i = 0; i < 8; i++) shape([[i * 150 - 40, -200], [i * 150 + 40, -200], [i * 150, -40 + hash(i) * 140]], { fill: '#e7f7ff', lw: 6 });
  shape(spline([[-600, 1900], [-600, 1430], [500, 1410], [1700, 1440], [1700, 1900]]), { fill: '#f4fbff', lw: 7, shade: () => { for (let i = 0; i < 7; i++) fillOnly(ell(-100 + i * 180, 1600, 70, 14, 12), '#cde6f5', { boil: .3 }); } });
}
function sea(t) {
  K.bands(['#0f4a6a', '#145a80', '#1a6c94', '#2280a8'], -600, 1500);
  for (let i = 0; i < 4; i++) { const x = (t * 160 * (i % 2 ? 1 : -1) + i * 400) % 1600 - 250, y = 300 + i * 220; push(); translate(x, y); scale(i % 2 ? 1 : -1, 1);
    shape(spline([[-60, 0], [0, -34], [60, 0], [0, 34]]), { fill: i % 2 ? '#ffb02e' : '#ff7a6a', lw: 6 }); shape([[-60, 0], [-100, -30], [-100, 30]], { fill: i % 2 ? '#ffb02e' : '#ff7a6a', lw: 6 }); dot(30, -6, 6, '#1a1a2e'); pop(); }
  for (let k = 0; k < 7; k++) { const x = 100 + k * 150, sw = Math.sin(t * 2 + k) * 30; stroke(spline([[x, 1500], [x + sw, 1300], [x - sw, 1150]], false), 14, { line: '#2f8a3a' }); }
  shape(spline([[-600, 1900], [-600, 1430], [500, 1410], [1700, 1440], [1700, 1900]]), { fill: '#e8c98a', lw: 7, shade: () => { for (let i = 0; i < 7; i++) fillOnly(ell(-100 + i * 180, 1600, 50, 12, 12), '#cfae6c', { boil: .3 }); } });
}
function bubbles(t, n = 14) { for (let i = 0; i < n; i++) { const x = hash(i) * 1080, y = 1500 - ((t * 220 + hash(i + 4) * 1500) % 1700); shape(ell(x + Math.sin(t * 3 + i) * 12, y, 12 + 8 * hash(i + 2), 12 + 8 * hash(i + 2), 12), { fill: 'rgba(220,245,255,.35)', lw: 4 }); } }
// the noodle stall across the street at night
function street(t) {
  K.bands(['#1d2550', '#25306a', '#2e3c80'], -600, 1100);
  for (let i = 0; i < 10; i++) dot(60 + i * 110, 120 + hash(i) * 300, 3, '#fff6c8');
  for (const [x, w, h] of [[80, 220, 700], [380, 200, 560], [700, 260, 760], [1000, 220, 620]]) shape(rect(x - w / 2, 1100 - h, w, h + 20), { fill: '#3a4270', lw: 7, shade: () => { for (let k = 0; k < 5; k++) for (let j = 0; j < 2; j++) fillOnly(rect(x - w / 2 + 30 + j * (w / 2), 1100 - h + 40 + k * 110, 50, 60), hash(x + k * 3 + j) > .5 ? '#ffe28a' : '#2a3058', { boil: .2 }); } });
  shape(rect(-600, 1080, 2400, 900), { fill: '#5a5f7a', lw: 7, shade: () => { for (let i = 0; i < 8; i++) fillOnly(rect(i * 160 - 40, 1300, 90, 10), '#f4f1ea', { boil: .2 }); } });
}
function stall(x, t) {
  shape(rect(x - 260, FLOOR - 420, 520, 300), { fill: '#e8e2d0', lw: 7, shade: () => fillOnly(rect(x + 120, FLOOR - 420, 140, 300), '#c9c2ac', { boil: .3 }) });
  for (const dx of [-250, 250]) shape(rect(x + dx - 10, FLOOR - 720, 20, 320), { fill: '#6f4630', lw: 6 });
  shape(spline([[x - 300, FLOOR - 660], [x + 300, FLOOR - 660], [x + 280, FLOOR - 560], [x - 280, FLOOR - 560]]), { fill: '#d8433a', lw: 7, shade: () => { for (let k = 0; k < 5; k++) fillOnly(rect(x - 260 + k * 120, FLOOR - 660, 50, 100), '#f4f1ea', { boil: .2 }); } });
  text('ก๋วยเตี๋ยว', x, FLOOR - 340, { font: '700 64px Mitr', fill: '#d8433a' });
  for (const dx of [-200, 200]) { stroke([[x + dx, FLOOR - 560], [x + dx, FLOOR - 520]], 4); shape(ell(x + dx, FLOOR - 480, 34, 44, 18), { fill: '#ff8a3a', lw: 6 }); }
  for (const dx of [-120, 30]) { shape(rect(x + dx, FLOOR - 470, 70, 50), { fill: '#b0b5c8', lw: 5 }); for (let k = 0; k < 2; k++) stroke(spline([[x + dx + 20 + k * 30, FLOOR - 480], [x + dx + 10 + k * 30 + Math.sin(t * 4 + k) * 10, FLOOR - 530], [x + dx + 24 + k * 30, FLOOR - 580]], false), 5, { line: '#fff' }); }
}
function bowl(x, y, t) { shape(spline([[x - 46, y - 30], [x + 46, y - 30], [x + 30, y + 10], [x - 30, y + 10]]), { fill: '#f4f1ea', lw: 6, shade: () => fillOnly(rect(x - 46, y - 18, 92, 8), '#d8433a', { boil: .2 }) });
  for (let k = 0; k < 2; k++) stroke(spline([[x - 10 + k * 20, y - 36], [x - 20 + k * 20 + Math.sin(t * 4 + k) * 8, y - 70], [x - 6 + k * 20, y - 100]], false), 4, { line: '#fff' }); }
// the three together in a world; mood per world
function trio(c, t, tq, w) {
  const B = { x: 280, look: [.6, 0], holdR: 'rose', armR: { h: [80, 40], bend: 30 } };
  if (w === 'lava') Object.assign(B, { sweat: t * 2, brow: .5, jit: (hash(Math.floor(t * 12)) - .5) * 4 });
  if (w === 'ice') Object.assign(B, { brow: .4, jit: (hash(Math.floor(t * 24)) - .5) * 10 });
  if (w === 'sea') Object.assign(B, { brow: .3, look: [.4, -.4] });
  const P = c.B(t, B); c.boss(P);
  if (w === 'lava') { const [hx, hy] = c.bossHand(P); flames(hx + 4, hy - 130, 1, t); }
  c.miw(c.Mw(t, { x: 620, face: -1, look: [-.5, .1], mouth: { o: 0, w: .7, sm: w === 'sea' ? -.4 : -.2 }, jit: w === 'ice' ? (hash(Math.floor(t * 24) + 3) - .5) * 10 : 0 }), t);
  c.bit(c.Bt(t, { x: 880, y: 1120, mood: 'worry', look: [-.6, .1] }), t);
  if (w === 'ice') shape(rr(140, FLOOR - 640, 300, 660, 30), { fill: 'rgba(200,240,255,.45)', line: '#7fc4e8', lw: 6 });
}

await film({
  ep: 3, title: 'เดทแรก',
  gaps: { v4: 1.5, v5: .6, v6: .6, v7: .9, v8: .6 }, tail: 3.4,
  shots: [
    [0, 'plan'], ['v2', 'fact'], ['v3+.3', 'go'], ['v3e+.15', 'press'], ['v3e+.45', 'open'],
    ['v4-.2', 'lava', { w: 'lava' }], ['v5-.15', 'ice', { w: 'wind' }], ['v6-.15', 'sea', { w: 'water' }],
    ['v7-.2', 'stall', { w: 'noodle' }], ['v8', 'bossCU', { w: 'noodle' }], ['v9', 'eat', { w: 'noodle' }], ['v10', 'bitCU', { w: 'noodle' }],
  ],
  wipes: ['v4-.2', ['v5-.15', .15], ['v6-.15', .15], 'v7-.2'],
  tags: [['v4', 'v5-.15', 'DIM L-3', 'ร้านลาวา', '#7a2716'], ['v5', 'v6-.15', 'DIM I-9', 'ร้านน้ำแข็ง', '#3f8fc0'], ['v6', 'v7-.2', 'DIM W-2', 'ร้านใต้น้ำ', '#145a80']],
  cues: [{ name: 'under', t0: 0, t1: 'v3' }, { name: 'riser', t0: 'v3', t1: 'v3e+.45' }, { name: 'theme', t0: 'v3e+.45', t1: 'v4-.2' },
    { name: 'montage', t0: 'v4-.2', t1: 'v7-.2', hits: ['v4-.2', 'v5-.15', 'v6-.15'], hard: true, silence: .45 },
    { name: 'swing', t0: 'v7-.2', t1: 'v9' }, { name: 'love', t0: 'v9', t1: 'v10' }, { name: 'sting', t0: 'v10e', t1: 'v10e' }, { name: 'finale', t0: 'end', t1: 'end' }],
  draw: {
    plan(t, tq, o, c) {
      c.cam(lerp(520, 400, ss(seg(t, o.t0 + .5, o.t1))), 1060, lerp(1.05, 1.5, ss(seg(t, o.t0 + .5, o.t1))));
      c.home(t, { miwWin: 1 });
      const up = tq > c.T('v1+1.4');
      c.boss(c.B(t, { x: 360, holdR: 'rose', armR: { h: [90, 30], bend: 30 }, glasses: up ? 'up' : 'on', heart: up ? 1 : 0, blush: up ? 1 : 0, look: [.4, -.2], brow: .3 }));
      c.bit(c.Bt(t, { x: 780, y: 1150, mood: 'ok', look: [-.6, 0] }), t);
    },
    go(t, tq, o, c) {
      c.cam(520, 1080, 1.1); c.home(t, { miwWin: 0 });
      const up = ss(seg(tq, o.t0 + .2, o.t0 + .6));
      c.boss(c.B(t, { x: 300, holdR: 'remote', armR: { h: [lerp(40, 80, up), lerp(140, -10, up)], bend: 30 }, look: [.4, -.2], brow: .4 }));
      c.miw(c.Mw(t, { x: 720, face: -1, look: [-.5, 0], mouth: { o: 0, w: .7, sm: .3 } }), t);
      c.bit(c.Bt(t, { x: 900, y: 1080, mood: 'worry', look: [-.6, 0] }), t);
    },
    press(t, tq, o, c) {
      const P = c.B(t, { x: 360, holdR: 'remote', armR: { h: [80, -10], bend: 30 }, press: tq > o.t0 + .12 ? 1 : 0 });
      const [hx, hy] = c.bossHand(P); c.cam(hx + 6, hy - 50, 4.2); c.home(t); c.boss(P);
    },
    open(t, tq, o, c) {
      const ob = o.t0 + .05, sh = t > ob && t < ob + .4 ? 12 * (1 - seg(t, ob, ob + .4)) : 0;
      c.cam(540, 1080, 1.0, 0, sh, t); c.home(t, { miwWin: 0 });
      C.portal(540, 1100, 260, t, { open: c.popOpen(t - ob) });
      const tin = c.T('v4-.8');
      let B = c.B(t, { x: 250, holdR: 'remote', armR: { h: [60, 60], bend: 30 }, look: [.6, 0] });
      let M = c.Mw(t, { x: 820, face: -1, look: [-.6, 0] }), T_ = c.Bt(t, { x: 900, y: 1000, mood: 'shock', look: [-.6, 0] });
      B = c.sucked(B, t, tin, tin + .3, 540, 1100); M = c.sucked(M, t, tin + .08, tin + .38, 540, 1100); T_ = c.sucked({ ...T_, sq: 1 }, t, tin + .16, tin + .46, 540, 1000);
      if (t < tin + .3) c.boss(B); if (t < tin + .38) c.miw(M, t); if (t < tin + .46) c.bit(T_, t);
    },
    lava(t, tq, o, c) { c.cam(560, 1060, lerp(1.0, 1.08, seg(t, o.t0, o.t1)), 0, 4, t); lava(t); table(450, t, { cloth: '#ffd0a0', melt: seg(t, o.t0, o.t1) }); trio(c, t, tq, 'lava'); },
    ice(t, tq, o, c) { c.cam(560, 1060, lerp(1.0, 1.08, seg(t, o.t0, o.t1))); ice(t); table(450, t, { cloth: '#e7f7ff' }); trio(c, t, tq, 'ice'); },
    sea(t, tq, o, c) { c.cam(560, 1060, lerp(1.0, 1.08, seg(t, o.t0, o.t1))); sea(t); table(450, t, { cloth: '#bfe9ff' }); trio(c, t, tq, 'sea'); bubbles(t); },
    stall(t, tq, o, c) {
      c.cam(560, 1080, 1.0); street(t); stall(560, t);
      const drip = ((t * 2) % 1);
      c.boss(c.B(t, { x: 260, look: [.6, -.1], brow: .4, sweat: t * 2, armR: { h: [30, 150], bend: 16 } }));
      dot(240, FLOOR - 600 + drip * 300, 7, '#bfe9ff'); dot(310, FLOOR - 450 + ((drip + .5) % 1) * 300, 7, '#bfe9ff');
      c.miw(c.Mw(t, { x: 820, face: -1, look: [-.6, -.1], armR: { h: [-110, -60], bend: 10 } }), t);
      c.bit(c.Bt(t, { x: 560, y: 900, mood: 'ok', look: [.3, .3], s: 1.0 }), t);
    },
    bossCU(t, tq, o, c) {
      c.cam(330, 1020, 2.05); street(t); stall(760, t);
      c.boss(c.B(t, { x: 330, look: [.3, -.3], brow: -.3, sweat: t * 2, armR: { h: [60, -70], bend: 30 }, headTilt: .05 }));
    },
    eat(t, tq, o, c) {
      c.cam(540, 1150, 1.25); street(t); stall(540, t);
      shape(rect(150, FLOOR - 200, 780, 30), { fill: '#a86a3c', lw: 7 });
      bowl(380, FLOOR - 210, t); bowl(700, FLOOR - 210, t);
      c.boss(c.B(t, { x: 260, look: [.6, 0], glasses: 'up', heart: 1, blush: 1 }));
      c.miw(c.Mw(t, { x: 820, face: -1, look: [-.5, .2], blush: 1, hearts: 1 }), t);
    },
    bitCU(t, tq, o, c) {
      c.cam(660, 1000, 2.0); street(t); stall(400, t);
      c.bit(c.Bt(t, { x: 690, y: 1180, mood: 'happy', look: [-.4, 0], armR: { h: [60, -60], bend: 20 } }), t);
    },
  },
  events(ev, c) {
    ev('v1+1.4', 'boing', { v: .6 }); ev('v3+.2', 'cloth'); ev('v3e+.27', 'click'); ev('v3e+.5', 'portalOpen'); ev('v3e+.55', 'portalHum', { d: 1.2 });
    ev('v4-.8', 'whoosh'); ev('v4-.75', 'suck'); ev('v4-.2', 'portalWhoosh');
    ev('v4', 'sizzle'); ev('v4+.3', 'sizzle', { v: .6 }); ev('v5', 'brr'); ev('v5+.3', 'brr', { v: .6 }); ev('v6', 'splash'); ev('v6+.2', 'bloop'); ev('v6+.5', 'bloop');
    ev('v7-.2', 'splash', { v: .6 }); ev('v8e', 'boing', { v: .5 }); ev('v9', 'heartbeat', { v: .5 }); ev('v9+.2', 'chime');
  },
});
