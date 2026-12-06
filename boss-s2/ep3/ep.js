// บอสหมู ซีซั่น 2 ตอนที่ 3: ประชุมเช้า — "no sleeping in meetings", an hour of charts; page turn: the first one asleep is the boss.
import { film, seg, ss, eio, eo, ei, back, lerp, clamp, TAU, A } from './common/core.js';
import { makeCrit, WALK, walkKey } from './common/cast.js';
const { cut, box, sign, cloud, bangCard, star, drop, page, wallpaper, tiles, wood, rug, sky, PW, PH, txt, rr, sh, blob, crescent, shade, LW, LW2, INK } = A;

const VO = { v1: 0.6, v2: 2.62, v3: 4.51, v4: 6.15, v5: 7.75, v6: 9.1, v7: 11.87, v8: 15.0, v9: 16.94, v10: 20.33, v11: 22.81, v12: 24.44, v13: 26.26 };
const DUR = 30, OPEN = [.4, 2.0], TURN = [13.4, 15.6];
const RULE = 4.0, HOUR = [6.4, 8.4], CHART = 8.9, DROWSY = 10.9, NOD = 16.9, LEAVE = [21.7, 25.2];

// ---------------------------------------------------------------- props
const board = () => box(.17, .11, '#fffaf0', { dx: 0, dy: 14, draw: (x, W, H) => { rr(x, W * .02, H * .9, W * .96, H * .07, 4); sh(x, '#9aa3ad', 4); } });
const clock = () => cut(.04, .04, (x, W, H) => { x.beginPath(); x.arc(W / 2, H / 2, W * .48, 0, TAU); sh(x, '#fffaf0', LW); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; x.beginPath(); x.arc(W / 2 + Math.cos(a) * W * .38, H / 2 + Math.sin(a) * W * .38, 4, 0, TAU); x.fillStyle = INK; x.fill(); } }, { ppm: 7000, ay: .5 });
const hand = (len, w) => cut(.004, len, (x, W, H) => { rr(x, 0, 0, W, H, W / 2); x.fillStyle = INK; x.fill(); }, { ppm: 7000, ay: 1, border: 0, pad: 4 });
const chart = () => cut(.12, .07, (x, W, H) => { x.beginPath(); x.moveTo(W * .05, 0); x.lineTo(W * .05, H * .95); x.lineTo(W, H * .95); x.lineWidth = 6; x.strokeStyle = INK; x.stroke(); [.3, .45, .4, .65, .8, .95].forEach((v, i) => { rr(x, W * (.1 + i * .145), H * (.95 - v * .9), W * .1, H * v * .9, 4); sh(x, ['#3fa7d6', '#ff8a5a', '#7ad36a'][i % 3], 4); }); x.beginPath(); x.moveTo(W * .12, H * .7); x.lineTo(W * .4, H * .5); x.lineTo(W * .6, H * .45); x.lineTo(W * .95, H * .05); x.lineWidth = 7; x.strokeStyle = '#e8413a'; x.stroke(); }, { ppm: 7000 });
const numbers = () => cut(.07, .025, (x, W, H) => { txt(x, '+300%', W / 2, H * .5, H * .7, '#2f3550', 700); }, { ppm: 7000, border: 10 });
const table = () => box(.19, .03, '#c98d55', { dy: 12, draw: (x, W, H) => { rr(x, -6, 0, W + 12, H * .25, 8); sh(x, '#e0a86c', LW2); for (const px of [.2, .5, .8]) { rr(x, W * px - 24, -6, 48, 10, 3); x.fillStyle = '#fffaf0'; x.fill(); } } });
const plant = () => cut(.03, .06, (x, W, H) => { for (let i = 0; i < 5; i++) { x.save(); x.translate(W / 2, H * .6); x.rotate((i - 2) * .35); blob(x, 0, -H * .25, W * .14, H * .28, .1, i); sh(x, '#5fb84f', LW2); x.restore(); } rr(x, W * .2, H * .6, W * .6, H * .4, 8); sh(x, '#e0884a', LW); }, { ppm: 7000 });
const zz = () => bangCard('Z', '#7ad3ff');

const STAFF = [['cat', '#5f8fd0', -.015], ['rabbit', '#e8817a', .045], ['duck', '#6fb39d', .105]];
let R = {};
await film({
  ep: 3, title: 'ประชุมเช้า', cloth: '#3f7a3a', coverPose: { pose: 'point', mood: 'smug' },
  WARP: [[0, 0], [2, 2], [4.0, 2.7], [6.4, 4.5], [8.9, 6.2], [10.9, 7.8], [13.4, 12.6], [15.6, 14.6], [16.9, 16.0], [21.7, 24.4], [30, 30]],
  FACTS: [[9.1, 12.04, "ผู้ใหญ่ควรนอนคืนละ 7 ชั่วโมงขึ้นไป"], [11.87, 15.17, "นอนไม่พอ สมาธิลดลง ง่วงง่ายตอนกลางวัน"], [16.94, 22.98, "งีบสั้น ๆ ราว 20 นาที ช่วยให้ตื่นตัวขึ้น"]],
  VO, DUR, OPEN, TURN, RISE: { 1: 1.6, 2: TURN[1] - .5 }, FOLD: { 1: TURN[0] - .1, 2: 1e9 },
  pages: () => ({
    sky1: page(x => { wallpaper(x, '#dfe8d8', 'rgba(255,255,255,.3)', 14); x.fillStyle = '#b6c7aa'; x.fillRect(0, PH * .7, PW, PH * .3); }),
    ground1: page(x => { tiles(x, '#c7cdd6', '#bcc3cd', 16); rug(x, .03, .16, 760, 200, '#7a8fb0', '#5a6f90'); }),
    sky2: page(x => { wallpaper(x, '#dfe8d8', 'rgba(255,255,255,.3)', 14); x.fillStyle = '#b6c7aa'; x.fillRect(0, PH * .7, PW, PH * .3); }),
    ground2: page(x => { tiles(x, '#c7cdd6', '#bcc3cd', 16); rug(x, .03, .16, 760, 200, '#7a8fb0', '#5a6f90'); }),
  }),
  async build(c) {
    const { S, K, pop, makeBoss, THREE, cutMesh } = c;
    const grp = (item, x, y, z, P = S) => { const g = new THREE.Group(); g.add(cutMesh(item)); g.position.set(x, y, z); P.add(g); return g; };
    R.sp = [1, 2].map(sp => {
      const o = {};
      o.board = pop(K, board(), .045, .06, .006, sp, { flat: true, d: .05 });
      o.clock = pop(K, clock(), -.13, .22, .006, sp, { flat: true, d: .15 });
      o.hh = grp(hand(.011), -.13, .22, .0075, K); o.mh = grp(hand(.016), -.13, .22, .008, K);
      o.plant = pop(S, plant(), -.18, 0, .06, sp, { d: .2 });
      o.rule = grp(sign(.15, .024, 'ห้ามหลับในที่ประชุม!', { col: '#ffd21f', shade: '#e0a92a' }), .045, .19, .009, K);
      o.chart = grp(chart(), .045, .085, .009, K); o.num = grp(numbers(), .115, .1, .011, K);
      o.staff = STAFF.map(([kind, body, x], i) => { const cr = makeCrit(c, S, { kind, body, tie: i === 0 ? '#e8413a' : null }, { ok: {}, sleepy: { mood: 'sleepy' }, shock: { mood: 'shock' }, happy: { mood: 'happy' }, ...WALK }); cr.g.position.set(x, .0, .125); return cr; });
      o.table = pop(S, table(), .045, 0, .16, sp, { d: .4 });
      return o;
    });
    R.z = [0, 1, 2, 3, 4].map(() => grp(zz(), 0, 0, .18));
    R.boss = makeBoss(S);
  },
  update(t, c) {
    const rt = c.rt;
    if (t > TURN[0] + .3 && t < TURN[1] - .5) R.boss.set({ vis: false });
    const B = R.boss, in1 = t < TURN[0] + .3, in2 = t > TURN[1] - .5;
    R.sp.forEach((o, si) => {
      const on = si === 0 ? in1 : in2, kb = o.board.k ?? 0, kt = o.table.k ?? 0;
      // the clock: hands race through an hour while the boss talks
      const spin = si === 0 ? eio(seg(t, HOUR[0], HOUR[1])) : 1 + (t - 15) * .01;
      o.hh.visible = o.mh.visible = on && (o.clock.k ?? 0) > .9; o.mh.rotation.z = -spin * TAU - .5; o.hh.rotation.z = -(spin / 12) * TAU - 2.6;
      const kr = si === 0 ? back(seg(t, RULE, RULE + .35), 2) : 1; o.rule.visible = on && kb > .9 && kr > .01; o.rule.scale.setScalar(Math.max(kr, .001) * Math.min(1, kb));
      const kc = si === 0 ? back(seg(t, CHART, CHART + .4), 1.8) : 1; o.chart.visible = on && kb > .9 && kc > .01; o.chart.scale.set(Math.min(1, kb), Math.max(kc, .001), 1);
      const kn = si === 0 ? back(seg(t, CHART + .5, CHART + .8), 2.2) : 1; o.num.visible = on && kc > .9 && kn > .01; o.num.scale.setScalar(Math.max(kn, .001)); o.num.position.set(.115, .1, .011); o.num.rotation.z = .12;
      o.staff.forEach((cr, i) => {
        cr.g.visible = on && kt > .05; if (!cr.g.visible) return;
        cr.g.rotation.x = -(Math.PI / 2) * (1 - kt); let key = 'ok', x = STAFF[i][2], rz = 0, y = .012;
        if (si === 0) { if (t > DROWSY + i * .35) { key = 'sleepy'; rz = Math.sin(rt * 1.6 + i) * .12 - .06; y = .008; } }
        else {
          const tl = LEAVE[0] + (2 - i) * .8;
          if (t < NOD + .6) key = 'happy'; else if (t < tl) key = 'shock';
          else { key = walkKey(rt); x = STAFF[i][2] + (t - tl) * .09; y = .012 + Math.abs(Math.sin(rt * 8)) * .003; }
          if (x > .24) cr.g.visible = false;
        }
        cr.show(key); cr.g.position.set(x, y, .125); cr.g.rotation.z = rz;
      });
    });
    // the boss: talks and points; in spread 2 he nods off and snores
    if (in1) {
      const k1 = R.sp[0].table.k ?? 0, talk = t > RULE && t < 13;
      B.set({ vis: k1 > .5, x: -.085, z: .15, pose: talk ? (Math.sin(rt * 2.2) > -.3 ? 'point' : 'stand') : 'stand', mood: t > HOUR[0] && t < HOUR[1] ? 'smug' : t > DROWSY ? 'cool' : 'happy', rx: -(Math.PI / 2) * (1 - k1), y: talk ? Math.abs(Math.sin(rt * 5)) * .002 : 0 });
    }
    if (in2) {
      const kB = back(seg(t, TURN[1] - .2, TURN[1] + .3), 1.7), nod = seg(t, NOD, NOD + .8);
      const asleep = t > NOD;
      B.set({ vis: true, x: -.085, z: .15, pose: asleep ? 'stand' : 'point', mood: t < NOD - .2 ? 'smug' : asleep ? 'sleep' : 'tired', rx: -(Math.PI / 2) * (1 - kB), rz: asleep ? -.18 * eio(nod) + Math.sin(rt * 1.4) * .04 : 0, y: asleep ? -.004 * nod + Math.sin(rt * 2.8) * .0015 : 0, sy: asleep ? 1 + Math.sin(rt * 2.8) * .02 : 1 });
    }
    R.z.forEach((g, i) => { const u = ((rt * .45 + i / 5) % 1); const on = (in2 && t > NOD + .8); g.visible = on; g.position.set(-.065 + u * .05 + Math.sin(u * 6 + i) * .01, .1 + u * .09, .18); g.scale.setScalar((.4 + u * .7) * Math.min(1, (1 - u) * 4)); g.rotation.z = Math.sin(t + i) * .3; });
    // spread-1 sleepy z's over the staff
  },
  SHOTS: [
    [0, [[0, [0, 1.15, .62, 0, 0, .16, 1.0]], [1.6, [0, .7, .82, 0, .03, .14, 1.2]], [3.6, [.01, .14, .7, .01, .09, .1, 1.5]]]],
    [3.6, [[3.6, [.01, .14, .7, .01, .09, .1, 1.5]], [6.2, [.0, .14, .66, .0, .1, .1, 1.5]]]],
    [6.2, [[6.2, [-.06, .16, .52, -.065, .14, .1, 1.7]], [8.7, [-.06, .15, .48, -.065, .13, .1, 1.8]]]],
    [8.7, [[8.7, [.04, .14, .56, .045, .11, .05, 1.6]], [10.8, [.04, .14, .54, .045, .11, .05, 1.6]]]],
    [10.8, [[10.8, [.04, .11, .5, .045, .08, .12, 1.8]], [13.4, [.04, .11, .46, .045, .08, .12, 1.8]]]],
    [13.4, [[13.4, [.24, .26, .58, 0, .08, .12, 1.4]], [15.8, [.12, .22, .62, 0, .08, .12, 1.4]]]],
    [15.8, [[15.8, [-.005, .14, .7, -.005, .09, .1, 1.5]], [17.4, [-.03, .13, .58, -.035, .1, .12, 1.6]]]],
    [17.4, [[17.4, [-.05, .13, .46, -.055, .11, .14, 1.9]], [21.2, [-.05, .13, .44, -.055, .11, .14, 1.9]]]],
    [21.2, [[21.2, [.0, .14, .7, .0, .09, .1, 1.5]], [25.4, [.0, .14, .68, .0, .09, .1, 1.5]]]],
    [25.4, [[25.4, [-.04, .14, .52, -.045, .11, .12, 1.7]], [28.2, [-.04, .14, .5, -.045, .11, .12, 1.7]], [30, [0, .7, .85, 0, .05, .13, 1.2]]]],
  ],
  BUB: [[RULE + .2, 7.6, 'ใครหลับ หักเงินเดือน!', () => toHead()], [25.6, 29.4, '...ห้ามหลับ... นะ... ครอก', () => toSide()]],
  ACT: [[18.4, 20.3, 'ครอกกก...', 260, 170, ['#bfe6ff', '#3fa7d6']]],
  events(ev) {
    ev(RULE, 'pop'); ev(RULE + .1, 'bell', { dur: .4 });
    for (let t = HOUR[0]; t < HOUR[1]; t += .1) ev(t, 'click', { v: .3 }); ev(HOUR[1], 'glock', { n: 0 });
    ev(CHART, 'pop'); ev(CHART + .5, 'pop'); ev(CHART + .3, 'whir', { dur: .6 });
    [0, 1, 2].forEach(i => ev(DROWSY + i * .35, 'boing', { v: .4 }));
    ev(NOD, 'whoosh'); ev(NOD + .8, 'snore'); ev(NOD + 3.0, 'snore'); ev(NOD + 5.2, 'snore'); ev(NOD + 7.4, 'snore'); ev(NOD + 9.6, 'snore');
    ev(17.6, 'hit', { chord: 'clu2' });
    [0, 1, 2].forEach(i => { const tl = LEAVE[0] + (2 - i) * .8; for (let k = 0; k < 6; k++) ev(tl + k * .25, 'squeak', { v: .2 }); });
    [[0, 3.6, 'F6', 'toy'], [3.6, 8.7, 'Bb6', 'groove'], [8.7, 13.4, 'F6', 'lazy'], [15.6, 17.4, 'C9', 'toy'], [17.6, 29.0, 'F6', 'lazy']].forEach(([a, b, ch, st]) => ev(a, 'mus', { t1: b, chord: ch, style: st }));
    ev(29.3, 'button');
  },
});
function toSide() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, .03, A.BOSS.hm * 1.0, 0); }
function toHead() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, 0, A.BOSS.hm * 1.02, 0); }
