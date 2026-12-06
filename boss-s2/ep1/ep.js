// บอสหมู ซีซั่น 2 ตอนที่ 1: บอสเข้าครัว — the boss makes an omelette (shell and all, max heat, smoke alarm); page turn: delivery, a five-star self-review.
import { film, seg, ss, eio, eo, ei, back, lerp, clamp, spring, TAU, A } from './common/core.js';
const { cut, box, sign, cloud, bangCard, star, page, wallpaper, tiles, wood, rug, sky, gx, gz, PW, PH, txt, rr, sh, blob, crescent, shade, LW, LW2, INK } = A;

const VO = { v1: 0.6, v2: 3.15, v3: 5.15, v4: 7.78, v5: 9.47, v6: 11.72, v7: 13.36, v8: 16.32, v9: 18.54, v10: 20.69, v11: 23.31, v12: 25.39 };
const DUR = 30, OPEN = [.4, 2.0], TURN = [15.7, 17.9];
const EGG_T = [7.2, 7.75], KNOB = [9.3, 9.8], SMOKE = 10.6, ALARM = [12.6, 15.3];
const RIDER = [18.6, 19.8, 22.4, 23.4], EAT = [21.6, 24.0], STARS = [24.9, 25.25, 25.6, 25.95, 26.3];

// ---------------------------------------------------------------- props
const counter = () => box(.13, .055, '#f3efe6', { dx: 20, draw: (x, W, H) => {
  rr(x, 0, 0, W, H * .16, 10); sh(x, '#9aa3ad', LW2);                                     // worktop
  rr(x, W * .06, H * .3, W * .5, H * .6, 10); sh(x, '#2f3540', LW2);                      // oven door
  rr(x, W * .12, H * .42, W * .38, H * .34, 8); sh(x, '#ffb24a', LW2); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(W * .14, H * .44, W * .1, H * .1);
  rr(x, W * .64, H * .3, W * .3, H * .6, 10); sh(x, '#d9d2c4', LW2); x.beginPath(); x.arc(W * .7, H * .6, 6, 0, TAU); x.fillStyle = INK; x.fill();
} });
const knob = () => cut(.016, .016, (x, W, H) => { x.beginPath(); x.arc(W / 2, H / 2, W * .48, 0, TAU); sh(x, '#d8423a', LW); rr(x, W * .44, H * .05, W * .12, H * .5, 4); sh(x, '#fffaf0', LW2); }, { ppm: 9000, ay: .5, border: 10 });
const knobLabel = () => cut(.034, .012, (x, W, H) => { txt(x, 'ปิด', W * .12, H * .5, H * .7, INK, 700); txt(x, 'MAX', W * .86, H * .5, H * .7, '#d8423a', 700); }, { ppm: 9000, ay: .5, border: 10 });
const pan = v => cut(.07, .026, (x, W, H) => {
  x.beginPath(); x.moveTo(W * .62, H * .35); x.lineTo(W, H * .2); x.lineTo(W, H * .36); x.lineTo(W * .62, H * .55); x.closePath(); sh(x, '#2b2b2b', LW2);
  const body = () => { x.beginPath(); x.moveTo(0, H * .3); x.lineTo(W * .64, H * .3); x.lineTo(W * .58, H); x.lineTo(W * .06, H); x.closePath(); };
  crescent(x, body, '#1d1d1d', 12, 0, '#3a3a3a'); body(); sh(x, null, LW);
  if (v !== 'empty') { // egg + shell bits on top
    const burnt = v === 'burnt';
    blob(x, W * .32, H * .22, W * .2, H * .16, .12, 6); sh(x, burnt ? '#3a2416' : '#fffaf0', LW2);
    x.beginPath(); x.arc(W * .32, H * .2, H * .1, 0, TAU); x.fillStyle = burnt ? '#1a120c' : '#ffc21f'; x.fill();
    for (const [dx, a] of [[.14, -.5], [.46, .6], [.26, 1.4]]) { x.save(); x.translate(W * dx, H * .12); x.rotate(a); x.beginPath(); x.moveTo(-16, 8); x.lineTo(-8, -12); x.lineTo(2, 2); x.lineTo(10, -12); x.lineTo(18, 8); x.closePath(); sh(x, burnt ? '#5a3a24' : '#f4e1c4', 4); x.restore(); }
  }
}, { ppm: 8000, border: 12 });
const flame = () => cut(.05, .03, (x, W, H) => {
  for (const [cx, s, c] of [[.25, .8, '#ff6a3a'], [.5, 1, '#ff6a3a'], [.75, .8, '#ff6a3a'], [.5, .62, '#ffd21f'], [.3, .5, '#ffd21f'], [.7, .5, '#ffd21f']]) { x.beginPath(); x.moveTo(W * (cx - .14 * s), H); x.quadraticCurveTo(W * (cx - .16 * s), H * (1 - .6 * s), W * cx, H * (1 - s)); x.quadraticCurveTo(W * (cx + .16 * s), H * (1 - .6 * s), W * (cx + .14 * s), H); x.closePath(); sh(x, c, LW2); }
}, { ppm: 8000, border: 10 });
const egg = () => cut(.012, .015, (x, W, H) => { blob(x, W / 2, H / 2, W * .45, H * .48, .02, 3); crescent(x, () => blob(x, W / 2, H / 2, W * .45, H * .48, .02, 3), '#e8d3b0', -6, -6, '#fff3df'); blob(x, W / 2, H / 2, W * .45, H * .48, .02, 3); sh(x, null, LW2); }, { ppm: 9000, ay: .5, border: 10 });
const alarm = on => cut(.03, .03, (x, W, H) => { x.beginPath(); x.arc(W / 2, H / 2, W * .48, 0, TAU); sh(x, '#fffaf0', LW); x.beginPath(); x.arc(W / 2, H / 2, W * .3, 0, TAU); sh(x, '#e7e1d4', LW2); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; x.beginPath(); x.arc(W / 2 + Math.cos(a) * W * .18, H / 2 + Math.sin(a) * W * .18, 4, 0, TAU); x.fillStyle = INK; x.fill(); } x.beginPath(); x.arc(W * .78, H * .24, W * .08, 0, TAU); sh(x, on ? '#ff3a2a' : '#7a2420', 4); }, { ppm: 8000, ay: .5, border: 12 });
const cabinet = () => box(.17, .045, '#86c8b8', { dx: 0, dy: 16, draw: (x, W, H) => { for (let i = 0; i < 3; i++) { rr(x, W * (.03 + i * .325), H * .1, W * .3, H * .8, 8); sh(x, '#a6dccd', LW2); x.beginPath(); x.arc(W * (.3 + i * .325), H * .5, 6, 0, TAU); x.fillStyle = INK; x.fill(); } } });
const fridge = () => box(.05, .14, '#e9f1f6', { dx: 16, draw: (x, W, H) => { x.beginPath(); x.moveTo(0, H * .36); x.lineTo(W, H * .36); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke(); for (const y of [.12, .48]) { rr(x, W * .78, H * y, W * .08, H * .16, 6); sh(x, '#9aa3ad', 4); } x.beginPath(); x.arc(W * .3, H * .2, 14, 0, TAU); sh(x, '#ffcf3f', 4); } });
const table = () => box(.13, .042, '#c98d55', { dx: 0, dy: 14, draw: (x, W, H) => { rr(x, -6, 0, W + 12, H * .18, 8); sh(x, '#e0a86c', LW2); x.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 6; i++) x.fillRect(W * (.05 + i * .16), H * .2, W * .07, H * .8); } });
const plate = () => cut(.05, .016, (x, W, H) => { x.beginPath(); x.ellipse(W / 2, H * .7, W * .5, H * .3, 0, 0, TAU); sh(x, '#fffaf0', LW2); blob(x, W / 2, H * .45, W * .3, H * .35, .1, 7); crescent(x, () => blob(x, W / 2, H * .45, W * .3, H * .35, .1, 7), '#f0a91a', 0, 10, '#ffd24a'); blob(x, W / 2, H * .45, W * .3, H * .35, .1, 7); sh(x, null, LW2); x.fillStyle = '#62c24c'; for (const dx of [.38, .55]) { x.beginPath(); x.arc(W * dx, H * .38, 6, 0, TAU); x.fill(); } }, { ppm: 9000, border: 12 });
const rider = () => cut(.085, .085, (x, W, H) => {
  // a generic delivery rider on a scooter (our own design)
  for (const cx of [.2, .78]) { x.beginPath(); x.arc(W * cx, H * .86, W * .11, 0, TAU); sh(x, '#2b2b2b', LW); x.beginPath(); x.arc(W * cx, H * .86, W * .045, 0, TAU); sh(x, '#c9c2b0', 4); }
  const body = () => { x.beginPath(); x.moveTo(W * .1, H * .8); x.quadraticCurveTo(W * .1, H * .6, W * .35, H * .62); x.lineTo(W * .62, H * .62); x.lineTo(W * .8, H * .4); x.lineTo(W * .88, H * .42); x.lineTo(W * .8, H * .8); x.closePath(); };
  crescent(x, body, '#2f9a4f', 16, 0, '#3fbf62'); body(); sh(x, null, LW);
  rr(x, W * .04, H * .28, W * .3, H * .3, 10); sh(x, '#ff8a2a', LW); txt(x, 'ส่งไว', W * .19, H * .43, H * .09, '#fffaf0', 700);
  rr(x, W * .42, H * .34, W * .2, H * .3, 16); sh(x, '#3fbf62', LW);                     // body
  x.beginPath(); x.arc(W * .52, H * .22, W * .1, 0, TAU); sh(x, '#ffe2bd', LW);            // face
  x.beginPath(); x.arc(W * .52, H * .19, W * .11, Math.PI, 0); x.closePath(); sh(x, '#3fbf62', LW); // helmet
  x.beginPath(); x.arc(W * .56, H * .23, 5, 0, TAU); x.fillStyle = INK; x.fill(); x.beginPath(); x.arc(W * .55, H * .26, 10, .2, Math.PI - .2); x.lineWidth = 5; x.stroke();
  x.beginPath(); x.moveTo(W * .6, H * .42); x.lineTo(W * .82, H * .42); x.lineWidth = 16; x.strokeStyle = '#3fbf62'; x.stroke();
}, { ppm: 7000 });
const bag = () => cut(.022, .024, (x, W, H) => { rr(x, 0, H * .2, W, H * .8, 8); sh(x, '#c9935a', LW2); x.beginPath(); x.arc(W / 2, H * .2, W * .25, Math.PI, 0); x.lineWidth = 6; x.strokeStyle = INK; x.stroke(); txt(x, 'ส่งไว', W / 2, H * .6, H * .22, '#fffaf0'); }, { ppm: 9000, border: 10 });
const door = () => box(.06, .13, '#b0733f', { dx: 14, draw: (x, W, H) => { for (const [y, h] of [[.08, .36], [.52, .4]]) { rr(x, W * .14, H * y, W * .72, H * h, 8); sh(x, '#c98d55', LW2); } x.beginPath(); x.arc(W * .82, H * .5, 8, 0, TAU); sh(x, '#ffcf3f', 4); } });
const pictureFrame = () => box(.05, .04, '#ffcf3f', { dx: 0, dy: 10, draw: (x, W, H) => { rr(x, W * .1, H * .12, W * .8, H * .76, 6); sh(x, '#bfe3f6', LW2); const b = A.cv(300, 480); A.drawBoss(b.getContext('2d'), 300, 480, { pose: 'stand', mood: 'cool' }); x.drawImage(b, W * .35, H * .16, W * .3, H * .7); } });

// ---------------------------------------------------------------- the episode
let R = {};
await film({
  ep: 1, title: 'บอสเข้าครัว', cloth: '#8c2a32', coverPose: { pose: 'hold', mood: 'happy' },
  WARP: [[0, 0], [2, 2], [4, 3.2], [7.2, 8.3], [9.3, 11.9], [12.6, 16.5], [15.3, 19.6], [17.9, 21.6], [21.5, 23.0], [24.9, 25.0], [30, 30]],
  FACTS: [[5.15, 7.93, "ไข่ไก่ 1 ฟอง มีโปรตีนราว 6 กรัม"], [9.47, 11.87, "เปลือกไข่คือแคลเซียมคาร์บอเนต สารเดียวกับชอล์ก"], [13.36, 16.47, "ทอดไข่เจียวใช้ไฟกลาง จะไม่ไหม้นอกดิบใน"], [18.54, 20.84, "กดปุ่มทดสอบเครื่องตรวจจับควัน เดือนละครั้ง"]],
  VO, DUR, OPEN, TURN, RISE: { 1: 1.6, 2: TURN[1] - .5 }, FOLD: { 1: TURN[0] - .1, 2: 1e9 },
  pages: () => ({
    sky1: page(x => { wallpaper(x, '#f6e6c8', 'rgba(255,255,255,.0)', 2); tiles(x, '#ffffff', '#d9eef0', 26); x.fillStyle = 'rgba(0,0,0,.0)';
      x.fillStyle = '#7cc6ef'; x.fillRect(PW * .07, PH * .1, PW * .2, PH * .3); x.lineWidth = 16; x.strokeStyle = '#fffaf0'; x.strokeRect(PW * .07, PH * .1, PW * .2, PH * .3); x.beginPath(); x.moveTo(PW * .17, PH * .1); x.lineTo(PW * .17, PH * .4); x.stroke(); }),
    ground1: page(x => { tiles(x, '#e8d9bd', '#d6c2a0', 14); }),
    sky2: page(x => wallpaper(x, '#9fd5c2', 'rgba(255,255,255,.22)', 22, (x, px, py) => { x.fillStyle = 'rgba(255,255,255,.45)'; x.beginPath(); x.arc(px, py, 7, 0, TAU); x.fill(); })),
    ground2: page(x => { wood(x, '#d9a86e'); rug(x, -.02, .19, 600, 210, '#f29aa8', '#d8718a'); }),
  }),
  async build(c) {
    const { S, K, pop, makeBoss, THREE, cutMesh } = c;
    // spread 1 — the kitchen
    R.cab = pop(K, cabinet(), .03, .16, .006, 1, { flat: true, d: .1 });
    R.alarm = pop(K, alarm(false), -.05, .245, .006, 1, { flat: true, d: .2 });
    R.alarmOn = pop(K, alarm(true), -.05, .245, .007, 1, { flat: true, d: .2, snd: false });
    R.fridge = pop(S, fridge(), .15, 0, .05, 1);
    R.counter = pop(S, counter(), .03, 0, .1, 1, { d: .35 });
    R.knob = (() => { const g = new THREE.Group(); g.add(cutMesh(knob())); g.position.set(.077, .03, .103); S.add(g); return g; })();
    R.knobL = (() => { const g = new THREE.Group(); g.add(cutMesh(knobLabel())); g.position.set(.077, .043, .102); S.add(g); return g; })();
    R.flame = (() => { const g = new THREE.Group(); g.add(cutMesh(flame())); g.position.set(.018, .055, .096); S.add(g); return g; })();
    R.pans = ['empty', 'egg', 'burnt'].map(v => { const g = new THREE.Group(); g.add(cutMesh(pan(v))); g.position.set(.02, .055, .099); S.add(g); return g; });
    R.egg = (() => { const g = new THREE.Group(); g.add(cutMesh(egg())); S.add(g); return g; })();
    R.smoke = [0, 1, 2, 3, 4, 5].map(i => { const g = new THREE.Group(); g.add(cutMesh(cloud(.05, '#d8d4cf', { shade: '#b9b3ab' }))); S.add(g); return g; });
    R.boss = makeBoss(S);
    R.bang = (() => { const g = new THREE.Group(); g.add(cutMesh(bangCard())); S.add(g); return g; })();
    // spread 2 — the dining room
    R.door = pop(K, door(), .11, 0, .005, 2, { flat: true, d: .05 });
    R.pic = pop(K, pictureFrame(), -.09, .17, .005, 2, { flat: true, d: .1 });
    R.table = pop(S, table(), -.03, 0, .15, 2, { d: .35 });
    R.plate = (() => { const g = new THREE.Group(); g.add(cutMesh(plate())); g.position.set(-.035, .042, .152); S.add(g); return g; })();
    R.rider = (() => { const g = new THREE.Group(); g.add(cutMesh(rider())); S.add(g); return g; })();
    R.bag = (() => { const g = new THREE.Group(); g.add(cutMesh(bag())); S.add(g); return g; })();
    R.stars = STARS.map((t0, i) => { const g = new THREE.Group(); g.add(cutMesh(star(.011))); g.position.set(-.08 + i * .04, .225, .012); K.add(g); return g; });
    R.review = (() => { const g = new THREE.Group(); g.add(cutMesh(sign(.1, .024, 'รีวิว: ฝีมือบอสเอง', { col: '#fffaf0', shade: '#e0d6c0' }))); g.position.set(0, .17, .012); K.add(g); return g; })();
  },
  update(t, c) {
    const rt = c.rt;
    const B = R.boss, k1 = R.counter.k ?? 0;
    // --- spread 1
    const in1 = t < TURN[0] + .3;
    R.knob.visible = R.knobL.visible = in1 && k1 > .9; R.knob.rotation.z = -lerp(0, 2.4, eio(seg(t, KNOB[0], KNOB[1])));
    const heat = t < KNOB[1] ? .35 : lerp(.35, 1.6, eo(seg(t, KNOB[1], KNOB[1] + .6)));
    R.flame.visible = in1 && t > 5 && k1 > .9; R.flame.scale.set(.8 + heat * .2 + Math.sin(rt * 31) * .03, heat * (1 + Math.sin(rt * 23) * .08), 1);
    const panV = t < EGG_T[1] ? 0 : t < 11.4 ? 1 : 2;
    R.pans.forEach((g, i) => { g.visible = in1 && k1 > .5 && i === panV; g.rotation.x = -(Math.PI / 2) * (1 - k1); });
    // the egg: in the boss's hands, then thrown in an arc into the pan
    const eu = seg(t, EGG_T[0], EGG_T[1]);
    R.egg.visible = t > 2.9 && t < EGG_T[1];
    const bx = lerp(-.2, -.075, eio(seg(t, 3.0, 4.8)));
    if (t < EGG_T[0]) R.egg.position.set(bx + .0, .058 + (t > 6.6 ? .025 * eo(seg(t, 6.6, 7.0)) : 0), .146);
    else R.egg.position.set(lerp(bx, .015, eu), lerp(.083, .075, eu) + Math.sin(eu * Math.PI) * .05, lerp(.146, .1, eu));
    R.egg.rotation.z = eu * 9;
    // smoke rises from the pan, then fills the kitchen
    R.smoke.forEach((g, i) => { const t0 = SMOKE + i * .55, u = ((rt - t0) % 3.3) / 3.3; g.visible = in1 && t > t0; if (!g.visible) return; g.position.set(.015 + Math.sin(i * 2.1 + u * 3) * .03, .08 + u * .17, .09 - i * .004); g.scale.setScalar(.4 + u * 1.3 + (t > ALARM[0] ? .4 : 0)); });
    // smoke alarm: blinks + shakes
    const ring = t > ALARM[0] && t < ALARM[1];
    R.alarmOn.g.visible = R.alarm.g.visible && ring && Math.sin(rt * 18) > 0; R.alarm.g.rotation.z = ring ? Math.sin(rt * 50) * .08 : 0; R.alarmOn.g.rotation.z = R.alarm.g.rotation.z;
    // the boss: walks in with the egg, throws it, points at the knob, panics in the smoke
    if (in1) {
      const walking = t > 3.0 && t < 4.8, panic = t > ALARM[0];
      const pose = walking ? 'walk' : t < EGG_T[0] ? 'hold' : t < EGG_T[0] + .5 ? 'cheer' : (t > KNOB[0] - .3 && t < KNOB[1] + .8) ? 'point' : panic ? (Math.sin(rt * 9) > 0 ? 'cheer' : 'hold') : 'stand';
      const mood = panic ? 'shock' : t > EGG_T[1] && t < EGG_T[1] + 1 ? 'happy' : 'cool';
      B.set({ vis: t > 2.9 && k1 > .5, x: bx, z: .145, pose: walking ? 'walk' : pose, walk: walking ? (bx + .2) / .018 * Math.PI : null, mood, rx: -(Math.PI / 2) * (1 - k1), y: panic ? Math.abs(Math.sin(rt * 9)) * .006 : 0 });
    }
    const kb = back(seg(t, ALARM[0] + .1, ALARM[0] + .35), 2.2) * (1 - seg(t, 14.8, 15.1)); R.bang.visible = kb > .01; R.bang.position.set(bx + .03, .115, .15); R.bang.scale.setScalar(Math.max(kb, .001));
    // --- spread 2
    const in2 = t > TURN[1] - .5, k2 = R.table.k ?? 0;
    R.plate.visible = in2 && t > EAT[0]; R.plate.scale.setScalar(Math.max(.001, back(seg(t, EAT[0], EAT[0] + .4), 2)));
    // rider slides in on a pull strip, hands over the bag, leaves
    const rIn = eio(seg(t, RIDER[0], RIDER[1])), rOut = ei(seg(t, RIDER[2], RIDER[3]));
    R.rider.visible = in2 && t > RIDER[0] && t < RIDER[3]; R.rider.position.set(lerp(.32, .1, rIn) + rOut * .3, Math.abs(Math.sin(rt * 20)) * .001 * (rIn < 1 || rOut > 0 ? 1 : 0), .2);
    const bu = seg(t, 20.9, 21.5); R.bag.visible = in2 && t > RIDER[0] && t < EAT[0];
    R.bag.position.set(lerp(R.rider.position.x - .01, -.0, eio(bu)), lerp(.058, .043, eio(bu)) + Math.sin(bu * Math.PI) * .02, lerp(.205, .155, bu));
    if (in2) {
      const eating = t > EAT[0] + .2 && t < EAT[1];
      const pose = t < RIDER[1] ? 'stand' : t < 21.0 ? 'hold' : eating ? (Math.sin(rt * 7) > 0 ? 'eat' : 'stand') : t > STARS[0] ? 'cheer' : 'stand';
      const kB = back(seg(t, TURN[1] - .2, TURN[1] + .3), 1.7);
      B.set({ vis: true, x: -.035, z: .12, pose, mood: eating ? 'chew' : t > STARS[0] ? 'happy' : 'cool', rx: -(Math.PI / 2) * (1 - kB) });
    }
    R.stars.forEach((g, i) => { const k = back(seg(t, STARS[i], STARS[i] + .3), 2.4); g.visible = in2 && k > .01; g.scale.setScalar(Math.max(k, .001)); g.rotation.z = Math.sin(rt * 2 + i) * .1; });
    const kr = back(seg(t, 26.6, 27.0), 2); R.review.visible = in2 && kr > .01; R.review.scale.setScalar(Math.max(kr, .001));
  },
  SHOTS: [
    [0, [[0, [0, 1.15, .62, 0, 0, .16, 1.0]], [1.6, [0, .7, .82, 0, .03, .14, 1.2]], [3.4, [-.02, .14, .62, -.018, .075, .1, 1.6]]]],
    [3.4, [[3.4, [-.02, .14, .62, -.018, .075, .1, 1.6]], [8.8, [-.018, .12, .56, -.018, .07, .1, 1.8]]]],
    [8.8, [[8.8, [.035, .1, .42, .035, .06, .1, 2.0]], [12.0, [.035, .1, .4, .035, .06, .1, 2.0]]]],
    [12.0, [[12.0, [-.02, .16, .6, -.02, .12, .08, 1.6]], [15.7, [-.02, .15, .57, -.02, .11, .08, 1.6]]]],
    [15.7, [[15.7, [.24, .26, .58, 0, .08, .12, 1.4]], [18.2, [.12, .22, .62, 0, .08, .12, 1.4]]]],
    [18.2, [[18.2, [.03, .13, .58, .03, .08, .12, 1.6]], [23.8, [.0, .12, .52, -.01, .08, .12, 1.8]]]],
    [23.8, [[23.8, [-.01, .15, .52, -.01, .12, .1, 1.6]], [28.2, [-.01, .15, .5, -.01, .12, .1, 1.6]], [30, [0, .7, .85, 0, .05, .13, 1.2]]]],
  ],
  BUB: [[EGG_T[1] + .1, 9.0, 'เสร็จไปครึ่งนึงแล้ว!', t => R.boss.g.visible ? toHead(t) : null], [26.9, 29.5, 'ฝีมือบอสเองล้วน ๆ', t => toHead(t)]],
  ACT: [[13.0, 15.2, 'ควันโขมง!', 260, 160]],
  events(ev) {
    ev(EGG_T[0], 'whoosh'); ev(EGG_T[1], 'crunch'); ev(EGG_T[1] + .05, 'sizzle', { dur: 3 });
    ev(KNOB[0], 'click'); ev(KNOB[1], 'click'); ev(KNOB[1] + .05, 'fire', { dur: 5.5 }); ev(SMOKE, 'sizzle', { dur: 4 });
    for (let t = ALARM[0]; t < ALARM[1]; t += .35) ev(t, 'beep');
    ev(ALARM[0] + .15, 'bang'); ev(14.8, 'silence', { dur: .5 });
    ev(RIDER[0], 'whir', { dur: 1.3 }); ev(RIDER[1], 'squeak'); ev(21.0, 'rustle'); ev(RIDER[2], 'whir', { dur: 1.1 });
    ev(EAT[0], 'pop'); for (let t = EAT[0] + .3; t < EAT[1]; t += .45) ev(t, 'chew');
    STARS.forEach((t, i) => ev(t, 'glock', { n: i * 2 })); ev(26.6, 'pop'); ev(26.3, 'sparkle');
    [[0, 3.4, 'F6', 'toy'], [3.4, 8.8, 'Bb6', 'toy'], [8.8, 12.4, 'C9', 'toy'], [12.4, 14.8, 'Dm7', 'tense'], [15.7, 24.6, 'F6', 'lazy'], [24.6, 29.0, 'C9', 'toy']].forEach(([a, b, ch, st]) => ev(a, 'mus', { t1: b, chord: ch, style: st }));
    ev(12.6, 'hit', { chord: 'clu2' }); ev(STARS[4] + .1, 'hit', { chord: 'C69' }); ev(29.3, 'button');
  },
});
function toHead() { const W = window.DBG?.ctx; if (!W) return null; return W.toScreen(R.boss.g, 0, A.BOSS.hm * 1.02, 0); }
