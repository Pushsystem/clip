// บอสหมู vs นาฬิกาปลุก — Paper Pop-up Book cut, 1080×1920. Scene + timeline; render(t) is pure.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clamp, lerp, seg, ss, eio, eo, back, spring, TAU, track, mulberry } from './engine/lib.js';
import { cv, paperFill } from './engine/paper.js';
import { makeBook, texOf, BW, BD, PG } from './engine/book.js';
import { cutMesh, thread, blobShadow } from './engine/cutmesh.js';
import { makePost } from './engine/post.js';
import * as A from './art.js';

const W = 1080, H = 1920, Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
document.getElementById('stage').appendChild(renderer.domElement);
const ov = document.getElementById('ov'), OX = ov.getContext('2d');
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, W / H, .004, 30);
const post = makePost(renderer, scene, cam, W, H);
post.dof.gat.material.uniforms.res.value.set(W, H);

await Promise.all(['500 40px Mitr', '600 40px Mitr', '700 40px Mitr'].map(f => document.fonts.load(f, 'กขค 7:00')));
const durs = await (await fetch('vo/dur.json')).json();
const LINES = Object.fromEntries((await (await fetch('vo/lines.json')).json()).map(l => [l.id, l.text]));

// ---------------------------------------------------------------- timeline (one source of truth)
const DUR = 30; window.DUR = DUR;
const VO = { v1: 1.3, v2: 5.4, v3: 8.7, v4: 12.5, v5: 15.7, v6: 18.0, v7: 20.5, v8: 26.2 };
const OPEN = [.5, 2.3], TURN = [19.8, 22.1];
const RISE1 = 1.8, FOLD1 = TURN[0] - .1, RISE2 = TURN[1] - .5;
const SLAPS = [5.0]; for (let n = 1; n < 9; n++) SLAPS.push(8.5 + 5.2 * Math.pow(n / 8, .75));   // slap n lands here
const RINGS = SLAPS.map((s, n) => n ? [s - .45 - .2 * (1 - n / 8), s] : [3.0, s]);                // the clock rings before each slap
const WAKE = 15.5, SIT = 15.95, LIEDOWN = 25.0, RING2 = [23.9, 24.9];
const SUBS = Object.keys(VO).map((id, i, a) => { const t0 = VO[id], d = durs[id] || 2, nx = i + 1 < a.length ? VO[a[i + 1]] - .12 : DUR - .3; return { t0: t0 - .05, t1: Math.min(nx, t0 + Math.max(1.85, d + .6)), text: LINES[id] }; });
const BUB = [[5.45, 7.9, 'ขออีก 5 นาที...'], [26.9, 29.6, 'Zzz... ชนะขาด']];
const snoozeCount = t => SLAPS.filter(s => t >= s).length;
const clockMin = t => t >= WAKE ? 90 : snoozeCount(t) * 5;

// ---------------------------------------------------------------- the room (real world)
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .35;
{ // a soft warm bedroom far behind (DOF blurs it)
  const c = cv(1024, 512), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#3b3140'); g.addColorStop(.55, '#6b5246'); g.addColorStop(1, '#2a2120'); x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
  const R = mulberry(5); for (let i = 0; i < 40; i++) { const px = R() * 1024, py = 120 + R() * 220, r = 10 + R() * 40, gg = x.createRadialGradient(px, py, 0, px, py, r); gg.addColorStop(0, `rgba(255,${190 + R() * 50 | 0},140,${.25 + R() * .3})`); gg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gg; x.fillRect(px - r, py - r, 2 * r, 2 * r); }
  x.fillStyle = 'rgba(255,240,210,.35)'; x.fillRect(620, 90, 180, 210);    // a window in the real room
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sph = new THREE.Mesh(new THREE.SphereGeometry(6, 48, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide })); sph.rotation.y = -1.3; scene.add(sph);
}
const tl = new THREE.TextureLoader(), LIBA = '/core/assets/polyhaven/';
const wt = n => { const t = tl.load(`${LIBA}walnut_${n}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.2, 1.4); return t; };
const wdiff = wt('diff'); wdiff.colorSpace = THREE.SRGBColorSpace;
const desk = new THREE.Mesh(new THREE.BoxGeometry(2.6, .04, 1.7), new THREE.MeshStandardMaterial({ map: wdiff, normalMap: wt('nor'), roughnessMap: wt('rough'), color: '#c9a88a', envMapIntensity: .8 }));
desk.position.set(0, -.02, .25); desk.receiveShadow = true; scene.add(desk);
const gl = new GLTFLoader();
async function prop(name, x, z, s, ry) {
  const m = (await gl.loadAsync(`${LIBA}${name}/${name}.gltf`)).scene; m.position.set(x, 0, z); m.scale.setScalar(s); m.rotation.y = ry;
  m.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); scene.add(m); return m;
}
const lamp = await prop('desk_lamp_arm_01', -.36, .42, .55, -.7);
lamp.traverse(o => { if (o.isMesh && o.material.name.includes('light')) { o.material = o.material.clone(); o.material.emissive = new THREE.Color('#ffd9a0'); o.material.emissiveIntensity = 6; } });
const tea = await prop('tea_set_01', .05, .05, 1, .3);
{ const keep = new Set(['tea_set_01_cup_small_01', 'tea_set_01_saucer_circular_04']); const dead = []; tea.traverse(o => { if (o.name.startsWith('tea_set_01_') && !keep.has(o.name)) dead.push(o); }); dead.forEach(o => o.parent && o.parent.remove(o)); tea.traverse(o => { if (keep.has(o.name)) { o.position.x = .27; o.position.z = .42; } }); }
// a real alarm clock on the bedside table (procedural): it plays the same part as the paper one
const realClock = new THREE.Group(); {
  const red = new THREE.MeshStandardMaterial({ color: '#b8322c', roughness: .35, metalness: .3 }), brass = new THREE.MeshStandardMaterial({ color: '#d7a640', roughness: .3, metalness: 1 }), face = new THREE.MeshStandardMaterial({ color: '#f6efe0', roughness: .6 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .03, 40), red); body.rotation.x = Math.PI / 2; body.position.y = .06;
  const f = new THREE.Mesh(new THREE.CircleGeometry(.038, 40), face); f.position.set(0, .06, .0151);
  const hh = new THREE.Mesh(new THREE.BoxGeometry(.003, .022, .001), new THREE.MeshStandardMaterial({ color: '#222' })); hh.position.set(.006, .068, .016); hh.rotation.z = -.9;
  const mh = new THREE.Mesh(new THREE.BoxGeometry(.002, .03, .001), new THREE.MeshStandardMaterial({ color: '#222' })); mh.position.set(0, .074, .0162);
  const bells = [-1, 1].map(s => { const b = new THREE.Mesh(new THREE.SphereGeometry(.018, 24, 12, 0, TAU, 0, Math.PI / 2), brass); b.position.set(s * .028, .1, 0); b.rotation.z = -s * .5; return b; });
  const legs = [-1, 1].map(s => { const l = new THREE.Mesh(new THREE.CylinderGeometry(.003, .004, .025, 8), brass); l.position.set(s * .03, .012, 0); l.rotation.z = s * .4; return l; });
  realClock.add(body, f, hh, mh, ...bells, ...legs); realClock.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  realClock.position.set(.34, 0, .2); realClock.rotation.y = -.55; scene.add(realClock);
}

// ---------------------------------------------------------------- lights
const key = new THREE.DirectionalLight('#fff1dc', 2.4); key.position.set(-.35, .65, .8); key.target.position.set(0, .03, .12);
key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.00008; key.shadow.normalBias = .0004; key.shadow.radius = 4;
Object.assign(key.shadow.camera, { left: -.35, right: .35, top: .35, bottom: -.35, near: .1, far: 3 }); scene.add(key, key.target);
const hemi = new THREE.HemisphereLight('#ffeedd', '#5a4030', .5); scene.add(hemi);
const lampPt = new THREE.PointLight('#ffcf90', .6, 2.5, 2); lampPt.position.set(-.3, .4, .45); scene.add(lampPt);

// ---------------------------------------------------------------- the book
const book = makeBook(A.coverCanvases()); scene.add(book.root);
book.root.traverse(o => { if (o.isMesh && !Array.isArray(o.material) && o.material.color && o.material.color.getHexString() === '1f5566') o.material.color.set('#8c2a32'); });
const P = A.pages(), T = {}; for (const k in P) T[k] = texOf(P[k]);
book.groundMat.map = T.ground1; book.backMat.map = T.sky1;
book.leafFront.material.map = T.ground1; book.leafBack.material.map = T.sky2; book.leafBack.material.emissiveMap = T.sky2; book.leafFront.material.emissiveMap = T.ground1;
const S = book.stage, K = book.sky;

// pop-up pieces: [group, spread, delay, dir]; far pieces rise first, near pieces last
const POPS = [];
function pop(parent, item, x, y, z, spread, o = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); const m = cutMesh(item, o); g.add(m); parent.add(g);
  const r = { g, m, spread, d: o.d ?? z * 3.2, dir: o.dir ?? 1, pop: o.pop !== false, stay: o.stay }; POPS.push(r); return r;
}
function riseOf(r, t) {
  const t0 = (r.spread === 1 ? RISE1 : RISE2) + r.d, up = back(seg(t, t0, t0 + .5), 1.7);
  let dn = 1;
  if (r.spread === 1) { const tf = FOLD1 + (.3 - r.g.position.z) * .5; dn = 1 - ss(seg(t, tf, tf + .35)); }
  if (r.spread === 2 && !r.stay) { const tf = 27.6 + r.d * .5; dn = 1 - ss(seg(t, tf, tf + .35)); }
  return Math.min(up, dn);
}
// --- spread 1: the bedroom
const wall = pop(K, A.wallCard(), 0, 0, .006, 1, { d: 0, dir: -1 });
wall.wallPlane = true;
const sun = (() => { const g = new THREE.Group(); const m = cutMesh(A.sunCard(.018, .12)); g.add(m); g.position.set(.055, 0, .003); K.add(g); return { g, m }; })();
const BX = -.035, BZ = .115;
const head1 = pop(S, A.headboard(.15, .085), BX, 0, .06, 1);
const pill1 = pop(S, A.pillow(.08, .026), BX, .03, .075, 1, { d: .25 });
const bossG = new THREE.Group(); bossG.position.set(BX, .016, BZ); S.add(bossG);
const BOSS_T = {}; for (const md of ['sleep', 'shock', 'smug']) { const it = A.bossItem(md); BOSS_T[md] = { it, tex: texOf(it.c) }; }
const bossM = cutMesh(BOSS_T.sleep.it, { tex: BOSS_T.sleep.tex }); bossM.position.y = A.BOSS.hm / 2 + .004; bossG.add(bossM);
const setBossTex = md => { const tx = BOSS_T[md].tex, ud = bossM.userData; ud.front.material = ud.front.material.clone(); ud.front.material.map = tx; ud.back.material = ud.back.material.clone(); ud.back.material.map = tx; ud.front.customDepthMaterial = ud.front.customDepthMaterial.clone(); ud.front.customDepthMaterial.map = tx; };
const BOSS_MAT = {}; { // pre-build one material set per mood
  for (const md in BOSS_T) { const m = cutMesh(BOSS_T[md].it, { tex: BOSS_T[md].tex }); BOSS_MAT[md] = { f: m.userData.front.material, b: m.userData.back.material, d: m.userData.front.customDepthMaterial }; }
}
let bossMood = 'sleep';
const mood = md => { if (md === bossMood) return; bossMood = md; const M = BOSS_MAT[md], ud = bossM.userData; ud.front.material = M.f; ud.back.material = M.b; ud.front.customDepthMaterial = M.d; };
const blank1 = pop(S, A.blanket(.165, .05), BX, 0, .13, 1, { d: .45 });
const armIt = A.arm(.085), armG = new THREE.Group(); armG.position.set(BX + .036, .036, .124); armG.add(cutMesh(armIt)); S.add(armG);
const stand = pop(S, A.nightstand(.05, .036), .085, 0, .12, 1, { d: .5 });
// the paper alarm clock: its canvas is redrawn when the time changes; flips (scale.x) on each change
const CLK = { c: cv(10, 10) }; const clkItem = A.clockItem({ min: 0 }, .044);
const clkTex = texOf(clkItem.c); const clkG = new THREE.Group(); clkG.position.set(.085, .036, .116); S.add(clkG);
const clkM = cutMesh(clkItem, { tex: clkTex }); clkG.add(clkM);
let clkShown = 0;
const redrawClock = min => { const it = A.clockItem({ min }, .044); const x = clkItem.c.getContext('2d'); x.clearRect(0, 0, clkItem.c.width, clkItem.c.height); x.drawImage(it.c, 0, 0); clkTex.needsUpdate = true; clkShown = min; };
// the snooze tally sign on the wall (in front of the wall card)
const tally = { it: A.signCard(.075, .022, 'เลื่อนปลุก ×0'), n: -1 }; tally.tex = texOf(tally.it.c);
const tallyG = new THREE.Group(); tallyG.position.set(-.05, .105, .012); tallyG.add(cutMesh(tally.it, { tex: tally.tex })); K.add(tallyG);
const tallyThreads = [-1, 1].map(s => { const th = thread(.03); th.position.set(-.05 + s * .03, .105 + .022, .011); K.add(th); return th; });
const setTally = n => { if (n === tally.n) return; tally.n = n; const it = A.signCard(.075, .022, `เลื่อนปลุก ×${n}`); const x = tally.it.c.getContext('2d'); x.clearRect(0, 0, 1e4, 1e4); x.drawImage(it.c, 0, 0); tally.tex.needsUpdate = true; };
const bang = (() => { const g = new THREE.Group(); g.add(cutMesh(A.bangCard())); S.add(g); return g; })();
// --- spread 2: a hundred clocks around the same bed
const head2 = pop(S, A.headboard(.15, .085), BX, 0, .06, 2, { d: .05, stay: true });
const pill2 = pop(S, A.pillow(.08, .026), BX, .03, .075, 2, { d: .1, stay: true });
const blank2 = pop(S, A.blanket(.165, .05), BX, 0, .13, 2, { d: .2, stay: true });
const CC = [['#e8413a', '#b92f2b', '#ffcf3f'], ['#3fa1de', '#2a78b3', '#ffcf3f'], ['#62c24c', '#3e9a34', '#ffcf3f'], ['#b06ad8', '#7f45a8', '#ffcf3f'], ['#ff9a3a', '#d8741e', '#3fa1de']];
const CLK_IT = CC.map(([b, s, bl], i) => A.clockItem({ min: (i * 13) % 60, body: b, bodyS: s, bells: bl, label: false }, .04, 4200));
const CLK_TX = CLK_IT.map(it => texOf(it.c));
const MANY = [];
{ const R = mulberry(77);
  for (let z = .025; z <= .285; z += .021) for (let x = -.205; x <= .205; x += .026) {
    const xx = x + (R() - .5) * .01, zz = z + (R() - .5) * .006;
    if (xx > BX - .1 && xx < BX + .1 && zz > .035 && zz < .15) continue;    // keep the bed clear
    if (xx > -.02 && xx < .05 && zz > .19) continue;                         // keep the front centre open for the lens
    const k = R() * CC.length | 0, s = .7 + R() * .55;
    const r = pop(S, CLK_IT[k], xx, 0, zz, 2, { tex: CLK_TX[k], s, d: .4 + zz * 4.5 + R() * .08 }); r.ph = R() * TAU; MANY.push(r);
  } }
const banner = (() => { const it = A.signCard(.11, .03, 'ซื้อเพิ่ม +100 เรือน', { col: '#e8413a', shade: '#b92f2b', ink: '#fffaf0', k: .55 }); const g = new THREE.Group(); g.add(cutMesh(it)); const th = [-1, 1].map(s => { const t = thread(.3); t.position.set(s * .045, it.h * .98, -.001); g.add(t); return t; }); K.add(g); return { g, it }; })();
const zs = [0, 1, 2].map(() => { const g = new THREE.Group(); g.add(cutMesh(A.zCard())); S.add(g); return g; });
console.log('pieces', POPS.length, 'clocks', MANY.length);

// ---------------------------------------------------------------- camera (keys: t, pos xyz, target xyz, aperture); a new list = a hard cut
const SHOTS = [
  [0, [[0, [0, 1.15, .62, 0, 0, .16, 1.0]], [1.6, [0, .7, .82, 0, .03, .14, 1.2]], [3.0, [.02, .2, .62, .02, .07, .1, 1.6]], [4.6, [.025, .13, .55, .025, .065, .1, 1.8]]]],
  [4.6, [[4.6, [.01, .11, .62, .008, .068, .11, 2.0]], [8.5, [.008, .105, .58, .008, .068, .11, 2.0]]]],
  [8.5, [[8.5, [.0, .2, .6, .015, .085, .08, 1.6]], [15.0, [.0, .18, .55, .015, .085, .08, 1.6]]]],
  [15.0, [[15.0, [-.03, .088, .4, BX, .072, BZ, 2.4]], [19.8, [-.03, .085, .36, BX, .072, BZ, 2.4]]]],
  [19.8, [[19.8, [.24, .26, .58, 0, .08, .12, 1.4]], [22.4, [.12, .24, .64, 0, .07, .12, 1.4]], [24.4, [.01, .16, .48, BX + .01, .05, .1, 1.8]]]],
  [24.4, [[24.4, [.01, .16, .48, BX + .01, .05, .1, 1.8]], [26.0, [.0, .12, .42, BX, .055, .11, 2.0]], [30, [.0, .85, .9, 0, .03, .14, 1.2]]]],
];
const SHOT_TR = SHOTS.map(([t0, keys]) => [t0, track(keys)]);
function camAt(t) { let tr = SHOT_TR[0][1]; for (const [t0, f] of SHOT_TR) if (t >= t0) tr = f; return tr(t); }

// ---------------------------------------------------------------- sound events
const EV = []; const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const [id, t] of Object.entries(VO)) ev(t, 'vo', { id, dur: durs[id] || 2 });
ev(OPEN[0], 'creak'); ev(OPEN[1] - .15, 'thump');
for (const r of POPS) { const t0 = (r.spread === 1 ? RISE1 : RISE2) + r.d; if (r.spread === 1 || MANY.indexOf(r) % 4 === 0 || !MANY.includes(r)) ev(t0 + .08, 'pop', { v: r.spread === 2 ? .6 : 1 }); }
RINGS.forEach(([a, b], n) => { ev(a, 'bell', { dur: b - a }); ev(b, 'slap'); ev(b + .05, 'flip'); ev(b, 'glock', { n }); });
ev(14.5, 'silence', { dur: .9 }); ev(WAKE, 'flip'); ev(WAKE + .05, 'bell', { dur: 1.3 }); ev(SIT, 'boing'); ev(SIT + .1, 'bang');
ev(TURN[0] + .3, 'page', { dur: TURN[1] - TURN[0] - .4 }); ev(23.2, 'drop');
ev(RING2[0], 'bell', { dur: RING2[1] - RING2[0], big: 1 }); ev(LIEDOWN, 'flop'); ev(26.0, 'snore', { dur: 3.6 });
ev(27.6, 'fold');
[[0, 4.6, 'F6', 'toy'], [4.6, 8.4, 'Bb6', 'lazy'], [8.4, 14.4, 'F6', 'toy'], [15.4, 19.8, 'Dm7', 'tense'], [19.8, 24.0, 'C9', 'toy'], [24.0, 29.0, 'F6', 'lazy']].forEach(([a, b, c, st]) => ev(a, 'mus', { t1: b, chord: c, style: st }));
ev(15.5, 'hit', { chord: 'clu2' }); ev(23.2, 'hit', { chord: 'C69' }); ev(29.3, 'button');
EV.sort((a, b) => a.t - b.t); window.EV = EV; window.SRT = SUBS;

// ---------------------------------------------------------------- the frame
const v3 = new THREE.Vector3();
const toScreen = (obj, lx = 0, ly = 0, lz = 0) => { v3.set(lx, ly, lz); obj.localToWorld(v3); v3.project(cam); return [(v3.x * .5 + .5) * W, (-v3.y * .5 + .5) * H]; };
window.render = t => {
  // book + page turn
  book.setOpen(Math.PI / 2 * eio(seg(t, OPEN[0], OPEN[1])));
  const lu = eio(seg(t, TURN[0], TURN[1]));
  book.setLeaf(lu);
  book.groundMat.map = t < TURN[0] ? T.ground1 : T.ground2;
  book.backMat.map = t < TURN[1] ? T.sky1 : T.sky2;
  // pop-ups
  for (const r of POPS) {
    const k = riseOf(r, t); r.g.visible = k > .002; if (!r.g.visible) continue;
    r.g.rotation.x = (r.wallPlane ? -1 : 1) * r.dir * (Math.PI / 2) * (1 - k) * (r.wallPlane ? -1 : 1);
    r.g.rotation.z = 0;
    if (r.ph !== undefined && t > RING2[0] && t < RING2[1] + .4) r.g.rotation.z = Math.sin(t * 60 + r.ph) * .08 * (1 - seg(t, RING2[1], RING2[1] + .4));
  }
  // the wall card lies flat on the backdrop: it rises with the book (k ≈ cover angle) — simply hidden until the book is open
  wall.g.rotation.x = 0; wall.g.visible = t > OPEN[0] + .3 && t < TURN[0] + (TURN[1] - TURN[0]) * .8;
  if (wall.g.visible) wall.g.scale.y = 1;
  // spread 1 actors
  const in1 = t >= RISE1 && t < FOLD1 + .5, k1 = Math.min(back(seg(t, RISE1 + .3, RISE1 + .8), 1.7), 1 - ss(seg(t, FOLD1, FOLD1 + .4)));
  // boss: lying back (asleep), sitting bolt upright at SIT; rises with the bed
  const lie = t < SIT ? 1 : 1 - eo(seg(t, SIT, SIT + .25));
  bossG.visible = k1 > .002 || t >= RISE2;
  const kB = t < RISE2 ? k1 : back(seg(t, RISE2 + .15, RISE2 + .65), 1.7);
  const lie2 = t < LIEDOWN ? 0 : eio(seg(t, LIEDOWN, LIEDOWN + .5));
  const lean = t < RISE2 ? (.5 * lie) : .5 * lie2;
  bossG.rotation.x = -(Math.PI / 2) * (1 - kB) - lean;
  bossG.scale.y = 1 + (t > SIT && t < SIT + .35 ? .12 * Math.sin(seg(t, SIT, SIT + .35) * Math.PI) : 0);
  mood(t >= WAKE + .3 && t < RISE2 ? 'shock' : (t >= RISE2 && t < LIEDOWN) ? 'smug' : (t >= LIEDOWN ? 'smug' : 'sleep'));
  // the arm: rests down (behind the blanket); on each slap it swings up and whacks the clock's button
  let aa = -1.75;
  const cTop = [clkG.position.x - armG.position.x, clkG.position.y + clkItem.h * .93 - armG.position.y], hitA = Math.atan2(cTop[1], cTop[0]);
  for (const s of SLAPS) { const a0 = s - .38; if (t >= a0 && t < s + .5) { const u = seg(t, a0, s - .1), w = seg(t, s - .1, s), r = seg(t, s + .12, s + .5); aa = t < s - .1 ? lerp(-1.75, 1.2, eo(u)) : t < s + .12 ? lerp(1.2, hitA, eio(w)) : lerp(hitA, -1.75, eio(r)); } }
  armG.rotation.z = aa; armG.visible = in1 && k1 > .5 && t > 3.5;
  // the paper clock: ring = shake; time flips on each slap (+5 min) and to 8:30 at WAKE
  const want = clockMin(t); if (want !== clkShown) redrawClock(want);
  const lastChange = Math.max(...[...SLAPS, WAKE].filter(s => s <= t), -9);
  const fl = seg(t, lastChange, lastChange + .22);
  clkG.scale.x = t - lastChange < .22 ? Math.max(.04, Math.abs(Math.cos(fl * Math.PI))) : 1;
  let ring = 0; for (const [a, b] of RINGS) if (t >= a && t < b) ring = 1; if (t >= WAKE && t < WAKE + 1.3) ring = 1;
  clkG.rotation.z = ring ? Math.sin(t * 55) * .09 : 0; clkG.position.y = .036 + (ring ? Math.abs(Math.sin(t * 27)) * .002 : 0);
  clkG.visible = in1 && k1 > .3; clkG.rotation.x = -(Math.PI / 2) * (1 - k1);
  // the sun behind the window climbs one notch per snooze, then jumps high at 8:30
  const notch = t >= WAKE ? 1 : snoozeCount(t) / 9 * .8;
  sun.g.position.y = lerp(-.005, .135, notch) + (t >= WAKE ? 0 : 0); sun.g.visible = t > OPEN[1] - .2 && t < TURN[1];
  // tally sign
  setTally(snoozeCount(t)); tallyG.visible = t >= SLAPS[0] && t < TURN[0] + .3; tallyG.rotation.z = Math.sin(t * 2.1) * .03 + (t - lastChange < .6 ? Math.sin((t - lastChange) * 25) * .1 * (1 - (t - lastChange) / .6) : 0);
  tallyThreads.forEach(th => th.visible = tallyG.visible);
  // "!" over the head when he wakes
  const kb = back(seg(t, SIT + .05, SIT + .3), 2.2) * (1 - seg(t, 18.6, 18.9)); bang.visible = kb > .01; bang.position.set(BX + .03, .104, BZ + .008); bang.scale.setScalar(Math.max(kb, .001)); bang.rotation.z = -.15;
  // spread 2: clocks ring together; banner drops on strings
  const kd = spring(Math.max(0, t - 23.2), 7, .3); banner.g.visible = t > 23.2 && t < 27.8; banner.g.position.set(-.03, lerp(.36, .185, Math.min(1.2, kd)), .02); banner.g.rotation.z = Math.sin(t * 2.4) * .04 * (1 - seg(t, 23.2, 26));
  // Z's rising from the sleeping boss at the end
  zs.forEach((g, i) => { const t0 = 26.9 + i * .7, u = ((t - t0) % 2.1) / 2.1; g.visible = t >= t0 && t < 29.8; if (!g.visible) return; g.position.set(BX + .03 + u * .03 + Math.sin(u * 6) * .006, .09 + u * .07, BZ - .01); g.scale.setScalar(.6 + u * .8); });
  // the real alarm clock on the table rattles with the paper one (cause and effect)
  realClock.rotation.z = ring ? Math.sin(t * 50) * .03 : 0;
  // camera
  const c = camAt(t); cam.position.set(c[0], c[1], c[2]); cam.lookAt(c[3], c[4], c[5]); cam.updateProjectionMatrix();
  post.dof.focus = cam.position.distanceTo(new THREE.Vector3(c[3], c[4], c[5])); post.dof.aper = c[6] * 1.4; post.dof.maxCoc = 14;
  post.vig.uniforms.amt.value = .32; post.vig.uniforms.warm.value = .35; post.vig.uniforms.fade.value = 1 - seg(t, 29.4, 30);
  scene.updateMatrixWorld(true); post.composer.render();
  // ---- 2D overlay: bubbles, action word, subtitles
  OX.clearRect(0, 0, W, H); const reads = [];
  const headS = toScreen(bossG, 0, A.BOSS.hm + .004, 0);
  for (const [t0, t1, str] of BUB) bubble(t, t0, t1, str, headS, reads);
  action(t, reads);
  if (Q.get('nosubs') !== '1') subtitle(t);
  window.__reads = reads;
};
// ---------------------------------------------------------------- HUD
function bubble(t, t0, t1, str, an, reads) {
  if (t < t0 - .05 || t > t1 + .25) return;
  const k = back(seg(t, t0, t0 + .22), 2.2) * (1 - ss(seg(t, t1, t1 + .2))); if (k <= 0) return;
  const n = Math.floor(clamp((t - t0 - .1) * 22, 0, [...str].length));
  const x = OX; x.save(); x.font = `600 56px ${A.FONT}`;
  const tw = Math.max(x.measureText(str).width, 200), bw = tw + 80, bh = 120;
  const bx = clamp(an[0] - bw * .3, 40, W - 40 - bw), by = clamp(an[1] - bh - 120, 140, 1100), tx = clamp(an[0], bx + 50, bx + bw - 50);
  x.translate(tx, by + bh); x.scale(k, k); x.translate(-tx, -(by + bh));
  x.shadowColor = 'rgba(0,0,0,.3)'; x.shadowBlur = 18; x.shadowOffsetY = 6;
  x.beginPath(); x.roundRect(bx, by, bw, bh, 44); x.moveTo(tx - 22, by + bh - 2); x.lineTo(an[0], Math.min(an[1] - 10, by + bh + 70)); x.lineTo(tx + 22, by + bh - 2); x.fillStyle = '#fffdf7'; x.fill();
  x.shadowBlur = 0; x.shadowOffsetY = 0; x.lineWidth = 6; x.strokeStyle = '#3a2a24'; x.lineJoin = 'round';
  x.beginPath(); x.roundRect(bx, by, bw, bh, 44); x.stroke();
  x.beginPath(); x.moveTo(tx - 22, by + bh); x.lineTo(an[0], Math.min(an[1] - 10, by + bh + 70)); x.lineTo(tx + 22, by + bh); x.stroke();
  x.fillStyle = '#fffdf7'; x.fillRect(tx - 19, by + bh - 6, 38, 8);
  x.fillStyle = '#3a2a24'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText([...str].slice(0, n).join(''), bx + 40, by + bh / 2 + 2);
  x.restore();
  if (k > .9 && n === [...str].length) reads.push({ id: 'bub:' + str, text: str, x0: bx + 40, y0: by + 20, x1: bx + 40 + tw, y1: by + bh - 20 });
}
function action(t, reads) {
  const t0 = 17.3, t1 = 19.6; if (t < t0 || t > t1 + .2) return;
  const k = back(seg(t, t0, t0 + .25), 2.4) * (1 - ss(seg(t, t1, t1 + .2))); if (k <= 0) return;
  const x = OX, cx = W / 2, cy = 250, str = 'สาย!';
  x.save(); x.translate(cx, cy); x.rotate(-.08); x.scale(k, k);
  x.save(); x.rotate(t * .4); for (let i = 0; i < 16; i++) { x.rotate(TAU / 16); x.fillStyle = i % 2 ? 'rgba(255,210,80,.75)' : 'rgba(255,120,60,.6)'; x.beginPath(); x.moveTo(0, 0); x.lineTo(-40, -330); x.lineTo(40, -330); x.closePath(); x.fill(); } x.restore();
  x.font = `italic 700 190px ${A.FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  const g = x.createLinearGradient(0, -110, 0, 110); g.addColorStop(0, '#ffe066'); g.addColorStop(1, '#ff6a3a');
  x.lineWidth = 46; x.strokeStyle = '#fffdf7'; x.strokeText(str, 0, 0); x.lineWidth = 20; x.strokeStyle = '#3a2a24'; x.strokeText(str, 0, 0); x.fillStyle = g; x.fillText(str, 0, 0);
  x.restore();
  if (k > .9) reads.push({ id: 'act:สาย', text: str, x0: cx - 230, y0: cy - 120, x1: cx + 230, y1: cy + 120 });
}
function subtitle(t) {
  for (const s of SUBS) {
    const a = Math.min(seg(t, s.t0 - .15, s.t0 + .1), 1 - seg(t, s.t1, s.t1 + .25)); if (a <= 0) continue;
    const x = OX; x.save(); x.globalAlpha = a; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    let size = 52; x.font = `500 ${size}px ${A.FONT}`; while (x.measureText(s.text).width > 960 && size > 36) { size -= 2; x.font = `500 ${size}px ${A.FONT}`; }
    x.shadowColor = 'rgba(0,0,0,.4)'; x.shadowBlur = 16; x.lineWidth = 11; x.strokeStyle = 'rgba(28,18,12,.85)'; x.strokeText(s.text, W / 2, 1560);
    x.shadowBlur = 0; x.fillStyle = '#fffaf0'; x.fillText(s.text, W / 2, 1560); x.restore();
  }
}
window.TEXTS = () => (window.__reads || []).slice();
window.DBG = { book, cam, THREE };
window.READY = true;
