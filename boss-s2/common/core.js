// Season 2 core: the desk, the book, pop-up scheduling, the boss card, camera, HUD (subtitles, bubbles, action words) and sound events.
// An episode calls film(EP) with its timeline, page art, a build() that places pieces and an update(t) that drives them.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clamp, lerp, seg, ss, eio, eo, ei, back, spring, TAU, track, mulberry } from './engine/lib.js';
import { cv } from './engine/paper.js';
import { makeBook, texOf, BW, BD, PG } from './engine/book.js';
import { cutMesh, thread, blobShadow, particles } from './engine/cutmesh.js';
import { makePost } from './engine/post.js';
import * as A from './art.js';
export { THREE, clamp, lerp, seg, ss, eio, eo, ei, back, spring, TAU, track, mulberry, cutMesh, thread, texOf, A, particles };

export async function film(EP) {
  const W = 1080, H = 1920, Q = new URLSearchParams(location.search);
  const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(W, H); renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
  document.getElementById('stage').appendChild(renderer.domElement);
  const ov = document.getElementById('ov'), OX = ov.getContext('2d');
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, W / H, .004, 30);
  const post = makePost(renderer, scene, cam, W, H); post.dof.gat.material.uniforms.res.value.set(W, H);
  await Promise.all(['500 40px Mitr', '600 40px Mitr', '700 40px Mitr'].map(f => document.fonts.load(f, 'กขค 7:00')));
  const durs = await (await fetch('vo/dur.json')).json();
  const LINES = Object.fromEntries((await (await fetch('vo/lines.json')).json()).map(l => [l.id, l.text]));
  const DUR = EP.DUR || 30; window.DUR = DUR;
  const VO = EP.VO;
  const SUBS = Object.keys(VO).map((id, i, a) => { const t0 = VO[id], d = durs[id] || 2, nx = i + 1 < a.length ? VO[a[i + 1]] - .12 : DUR - .3; return { t0: t0 - .05, t1: Math.min(nx, t0 + Math.max(1.85, d + .6)), text: LINES[id] }; });

  // ---------------------------------------------------------------- the room
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .35;
  {
    const c = cv(1024, 512), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#3b3140'); g.addColorStop(.55, '#6b5246'); g.addColorStop(1, '#2a2120'); x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
    const R = mulberry(5); for (let i = 0; i < 40; i++) { const px = R() * 1024, py = 120 + R() * 220, r = 10 + R() * 40, gg = x.createRadialGradient(px, py, 0, px, py, r); gg.addColorStop(0, `rgba(255,${190 + R() * 50 | 0},140,${.25 + R() * .3})`); gg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gg; x.fillRect(px - r, py - r, 2 * r, 2 * r); }
    x.fillStyle = 'rgba(255,240,210,.35)'; x.fillRect(620, 90, 180, 210);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const sph = new THREE.Mesh(new THREE.SphereGeometry(6, 48, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide })); sph.rotation.y = -1.3; scene.add(sph);
  }
  const tl = new THREE.TextureLoader(), LIBA = '/core/assets/polyhaven/';
  const wt = n => { const t = tl.load(`${LIBA}walnut_${n}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.2, 1.4); return t; };
  const wdiff = wt('diff'); wdiff.colorSpace = THREE.SRGBColorSpace;
  const desk = new THREE.Mesh(new THREE.BoxGeometry(2.6, .04, 1.7), new THREE.MeshStandardMaterial({ map: wdiff, normalMap: wt('nor'), roughnessMap: wt('rough'), color: '#c9a88a', envMapIntensity: .8 }));
  desk.position.set(0, -.02, .25); desk.receiveShadow = true; scene.add(desk);
  const gl = new GLTFLoader();
  async function prop(name, x, z, s, ry) { const m = (await gl.loadAsync(`${LIBA}${name}/${name}.gltf`)).scene; m.position.set(x, 0, z); m.scale.setScalar(s); m.rotation.y = ry; m.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); scene.add(m); return m; }
  const lamp = await prop('desk_lamp_arm_01', -.36, .42, .55, -.7);
  lamp.traverse(o => { if (o.isMesh && o.material.name.includes('light')) { o.material = o.material.clone(); o.material.emissive = new THREE.Color('#ffd9a0'); o.material.emissiveIntensity = 6; } });
  const tea = await prop('tea_set_01', .05, .05, 1, .3);
  { const keep = new Set(['tea_set_01_cup_small_01', 'tea_set_01_saucer_circular_04']); const dead = []; tea.traverse(o => { if (o.name.startsWith('tea_set_01_') && !keep.has(o.name)) dead.push(o); }); dead.forEach(o => o.parent && o.parent.remove(o)); tea.traverse(o => { if (keep.has(o.name)) { o.position.x = .27; o.position.z = .42; } }); }

  // ---------------------------------------------------------------- lights
  const key = new THREE.DirectionalLight('#fff1dc', 2.4); key.position.set(-.35, .65, .8); key.target.position.set(0, .03, .12);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.00008; key.shadow.normalBias = .0004; key.shadow.radius = 4;
  Object.assign(key.shadow.camera, { left: -.4, right: .4, top: .5, bottom: -.35, near: .1, far: 3 }); scene.add(key, key.target);
  const hemi = new THREE.HemisphereLight('#ffeedd', '#5a4030', .5); scene.add(hemi);
  const lampPt = new THREE.PointLight('#ffcf90', .6, 2.5, 2); lampPt.position.set(-.3, .4, .45); scene.add(lampPt);

  // ---------------------------------------------------------------- the book
  const book = makeBook(A.coverCanvases(EP.ep, EP.title, EP.cloth, EP.coverPose)); scene.add(book.root);
  book.root.traverse(o => { if (o.isMesh && !Array.isArray(o.material) && o.material.color && o.material.color.getHexString() === '1f5566') o.material.color.set(EP.cloth || '#8c2a32'); });
  const P = EP.pages(), T = {}; for (const k in P) T[k] = texOf(P[k]);
  book.groundMat.map = T.ground1; book.backMat.map = T.sky1;
  if (T.ground2) { book.leafFront.material.map = book.leafFront.material.emissiveMap = T.ground1; book.leafBack.material.map = book.leafBack.material.emissiveMap = T.sky2; }
  const S = book.stage, K = book.sky;
  const POPS = [];
  const RISE = EP.RISE, FOLD = EP.FOLD;
  function pop(parent, item, x, y, z, spread, o = {}) {
    const g = new THREE.Group(); g.position.set(x, y, z); const m = cutMesh(item, o); g.add(m); parent.add(g);
    const r = { g, m, spread, d: o.d ?? z * 3.2, dir: o.dir ?? 1, fold: o.fold, stay: o.stay, flat: o.flat, manual: o.manual, snd: o.snd !== false }; POPS.push(r); return r;
  }
  const riseOf = (r, t) => {
    const t0 = RISE[r.spread] + r.d, up = back(seg(t, t0, t0 + .5), 1.7);
    const tf = r.fold ?? (FOLD[r.spread] + (.3 - r.g.position.z) * .5);
    const dn = r.stay ? 1 : 1 - ss(seg(t, tf, tf + .35));
    return Math.min(up, dn);
  };
  // the boss card: textures cached per pose key
  const bossCache = new Map();
  const bossTex = o => { const k = `${o.pose}|${o.mood}|${o.ph ?? 0}|${o.outfit || ''}`; if (!bossCache.has(k)) { const it = A.bossItem(o); const m = cutMesh(it); bossCache.set(k, { it, f: m.userData.front.material, b: m.userData.back.material, d: m.userData.front.customDepthMaterial }); } return bossCache.get(k); };
  function makeBoss(parent = S) {
    const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner); parent.add(g);
    const first = bossTex({ pose: 'stand', mood: 'cool' }), mesh = cutMesh(first.it); inner.add(mesh);
    const shadow = blobShadow(.026, .35); parent.add(shadow);
    let cur = '';
    const B = { g, inner, mesh, shadow, headY: A.BOSS.hm * 1.0,
      set(o) {
        const vis = o.vis ?? true; g.visible = vis; shadow.visible = vis && (o.shadow ?? true); if (!vis) return;
        const ph = o.walk != null ? Math.round(((o.walk % TAU) + TAU) % TAU / TAU * 8) % 8 * TAU / 8 : 0;
        const k = `${o.pose || 'stand'}|${o.mood || 'cool'}|${ph}|${o.outfit || ''}`; if (k !== cur) { cur = k; const M = bossTex({ pose: o.pose || 'stand', mood: o.mood || 'cool', ph, outfit: o.outfit }); mesh.userData.front.material = M.f; mesh.userData.back.material = M.b; mesh.userData.front.customDepthMaterial = M.d; }
        const bob = o.walk != null && (o.pose === 'walk' || o.pose === 'run') ? Math.abs(Math.sin(o.walk)) * .0016 : 0;
        g.position.set(o.x ?? 0, (o.y ?? 0) + bob, o.z ?? .15); g.rotation.set(o.rx ?? 0, 0, o.rz ?? 0);
        const s = o.s ?? 1; inner.scale.set(s * (o.sx ?? 1) * (o.face ?? 1), s * (o.sy ?? 1), s);
        shadow.position.set(o.x ?? 0, .0004 + (o.sy0 ?? 0), (o.z ?? .15) + .004); shadow.scale.setScalar(clamp(1 - (o.y ?? 0) * 8, .2, 1) * s);
      } };
    return B;
  }
  const v3 = new THREE.Vector3();
  const toScreen = (obj, lx = 0, ly = 0, lz = 0) => { v3.set(lx, ly, lz); obj.localToWorld(v3); v3.project(cam); return [(v3.x * .5 + .5) * W, (-v3.y * .5 + .5) * H]; };
  const EV = []; const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
  // time warp: the scene is authored on its own clock; WARP = [[sceneT, filmT], ...] stretches it to fit the narration
  const WP = EP.WARP || [[0, 0], [EP.DUR, EP.DUR]];
  const pw = (a, b, x) => { for (let i = 1; i < WP.length; i++) if (x <= WP[i][a] || i === WP.length - 1) { const [p, q] = [WP[i - 1], WP[i]]; return p[b] + (q[b] - p[b]) * clamp((x - p[a]) / ((q[a] - p[a]) || 1), 0, 1); } };
  const fwd = x => pw(0, 1, x), inv = x => pw(1, 0, x);
  const evS = (t, type, o = {}) => { const e = { ...o }; if (e.t1 != null) e.t1 = fwd(e.t1); if (e.dur != null) e.dur = Math.max(.05, fwd(t + e.dur) - fwd(t)); ev(fwd(t), type, e); };
  const ctx = { THREE, scene, book, S, K, pop, cutMesh, thread, texOf, A, makeBoss, toScreen, ev: evS, fwd, inv, rt: 0, cam, POPS, riseOf, T, W, H, blobShadow, particles };
  await EP.build(ctx);

  // ---------------------------------------------------------------- camera: SHOTS = [[t0, [[t, [px,py,pz, tx,ty,tz, aper]], ...]], ...]
  const SHOT_TR = EP.SHOTS.map(([t0, keys]) => [t0, track(keys)]);
  const camAt = t => { let tr = SHOT_TR[0][1]; for (const [t0, f] of SHOT_TR) if (t >= t0) tr = f; return tr(t); };

  // ---------------------------------------------------------------- events
  for (const [id, t] of Object.entries(VO)) ev(t, 'vo', { id, dur: durs[id] || 2 });
  const OPEN = EP.OPEN, TURN = EP.TURN;
  evS(OPEN[0], 'creak'); evS(OPEN[1] - .15, 'thump');
  let pc = 0; for (const r of POPS) { if (r.manual || !r.snd) continue; const t0 = RISE[r.spread] + r.d; if (pc++ % (EP.popEvery || 1) === 0) evS(t0 + .08, 'pop', { v: .8 }); }
  if (TURN) evS(TURN[0] + .3, 'page', { dur: TURN[1] - TURN[0] - .4 });
  EP.events(evS, ctx);
  EV.sort((a, b) => a.t - b.t); window.EV = EV; window.SRT = SUBS;

  // ---------------------------------------------------------------- the frame
  window.render = tf => {
    const t = inv(tf); ctx.rt = tf;
    book.setOpen(EP.bookOpen ? EP.bookOpen(t) : Math.PI / 2 * eio(seg(t, OPEN[0], OPEN[1])));
    if (TURN) { book.setLeaf(eio(seg(t, TURN[0], TURN[1]))); book.groundMat.map = t < TURN[0] ? T.ground1 : T.ground2; book.backMat.map = t < TURN[1] ? T.sky1 : T.sky2; }
    for (const r of POPS) {
      if (r.manual) continue;
      const k = riseOf(r, t); r.g.visible = k > .002; if (!r.g.visible) continue;
      r.g.rotation.x = r.flat ? 0 : r.dir * (Math.PI / 2) * (1 - k); r.k = k;
      if (r.flat) r.g.scale.setScalar(Math.max(k, .001));
    }
    EP.update(t, ctx);
    const c = camAt(t); cam.position.set(c[0], c[1], c[2]); cam.lookAt(c[3], c[4], c[5]); cam.updateProjectionMatrix();
    post.dof.focus = cam.position.distanceTo(new THREE.Vector3(c[3], c[4], c[5])); post.dof.aper = c[6] * 1.4; post.dof.maxCoc = 14;
    post.vig.uniforms.amt.value = .32; post.vig.uniforms.warm.value = .35; post.vig.uniforms.fade.value = (1 - seg(tf, DUR - .6, DUR)) * seg(tf, 0, .25);
    scene.updateMatrixWorld(true); post.composer.render();
    OX.clearRect(0, 0, W, H); const reads = [];
    for (const [t0, t1, str, anchor] of EP.BUB || []) bubble(t, t0, t1, str, typeof anchor === 'function' ? anchor(t) : anchor, reads);
    for (const a of EP.ACT || []) action(t, a, reads);
    for (const f of EP.FACTS || []) fact(tf, f, reads);
    if (EP.overlay) EP.overlay(OX, t, reads);
    if (Q.get('nosubs') !== '1') subtitle(tf);
    window.__reads = reads;
  };
  // ---------------------------------------------------------------- HUD
  function bubble(t, t0, t1, str, an, reads) {
    if (t < t0 - .05 || t > t1 + .25 || !an) return;
    const k = back(seg(t, t0, t0 + .22), 2.2) * (1 - ss(seg(t, t1, t1 + .2))); if (k <= 0) return;
    const n = Math.floor(clamp((t - t0 - .1) * 24, 0, [...str].length));
    const x = OX; x.save(); x.font = `600 56px ${A.FONT}`;
    const tw = Math.max(x.measureText(str).width, 200), bw = tw + 80, bh = 120;
    const bx = clamp(an[0] - bw * .3, 40, W - 40 - bw), by = clamp(an[1] - bh - 110, 150, 1150), tx = clamp(an[0], bx + 50, bx + bw - 50), tipY = Math.min(an[1] - 10, by + bh + 70);
    x.translate(tx, by + bh); x.scale(k, k); x.translate(-tx, -(by + bh));
    x.shadowColor = 'rgba(0,0,0,.3)'; x.shadowBlur = 18; x.shadowOffsetY = 6;
    x.beginPath(); x.roundRect(bx, by, bw, bh, 44); x.moveTo(tx - 22, by + bh - 2); x.lineTo(an[0], tipY); x.lineTo(tx + 22, by + bh - 2); x.fillStyle = '#fffdf7'; x.fill();
    x.shadowBlur = 0; x.shadowOffsetY = 0; x.lineWidth = 6; x.strokeStyle = '#3a2a24'; x.lineJoin = 'round';
    x.beginPath(); x.roundRect(bx, by, bw, bh, 44); x.stroke();
    x.beginPath(); x.moveTo(tx - 22, by + bh); x.lineTo(an[0], tipY); x.lineTo(tx + 22, by + bh); x.stroke();
    x.fillStyle = '#fffdf7'; x.fillRect(tx - 19, by + bh - 6, 38, 8);
    x.fillStyle = '#3a2a24'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText([...str].slice(0, n).join(''), bx + 40, by + bh / 2 + 2);
    x.restore();
    if (k > .9 && n === [...str].length) reads.push({ id: 'bub:' + str, text: str, x0: bx + 40, y0: by + 20, x1: bx + 40 + tw, y1: by + bh - 20 });
  }
  function action(t, [t0, t1, str, cy = 250, size = 180, cols = ['#ffe066', '#ff6a3a']], reads) {
    if (t < t0 || t > t1 + .2) return;
    const k = back(seg(t, t0, t0 + .25), 2.4) * (1 - ss(seg(t, t1, t1 + .2))); if (k <= 0) return;
    const x = OX, cx = W / 2;
    x.save(); x.font = `italic 700 ${size}px ${A.FONT}`; const tw = x.measureText(str).width; x.translate(cx, cy); x.rotate(-.06); x.scale(k, k);
    x.save(); x.rotate(t * .4); for (let i = 0; i < 16; i++) { x.rotate(TAU / 16); x.fillStyle = i % 2 ? 'rgba(255,210,80,.75)' : 'rgba(255,120,60,.6)'; x.beginPath(); x.moveTo(0, 0); x.lineTo(-40, -size * 1.6); x.lineTo(40, -size * 1.6); x.closePath(); x.fill(); } x.restore();
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
    const g = x.createLinearGradient(0, -size * .5, 0, size * .5); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]);
    x.lineWidth = size * .22; x.strokeStyle = '#fffdf7'; x.strokeText(str, 0, 0); x.lineWidth = size * .1; x.strokeStyle = '#3a2a24'; x.strokeText(str, 0, 0); x.fillStyle = g; x.fillText(str, 0, 0);
    x.restore();
    if (k > .9) reads.push({ id: 'act:' + str, text: str, x0: cx - tw / 2, y0: cy - size * .5, x1: cx + tw / 2, y1: cy + size * .5 });
  }
  function subtitle(t) {
    for (const s of SUBS) {
      const a = Math.min(seg(t, s.t0 - .15, s.t0 + .1), 1 - seg(t, s.t1, s.t1 + .25)); if (a <= 0) continue;
      const x = OX; x.save(); x.globalAlpha = a; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
      const size = 52; x.font = `500 ${size}px ${A.FONT}`;
      const lines = wrap(x, s.text, 940), y0 = 1560 - (lines.length - 1) * 66;
      lines.forEach((ln, i) => { x.shadowColor = 'rgba(0,0,0,.4)'; x.shadowBlur = 16; x.lineWidth = 11; x.strokeStyle = 'rgba(28,18,12,.85)'; x.strokeText(ln, W / 2, y0 + i * 66);
        x.shadowBlur = 0; x.fillStyle = '#fffaf0'; x.fillText(ln, W / 2, y0 + i * 66); });
      x.restore();
    }
  }
  // split at the space nearest the middle (Thai lines here always carry spaces between phrases)
  function wrap(x, str, maxW) {
    if (x.measureText(str).width <= maxW) return [str];
    const sp = [...str.matchAll(/ /g)].map(m => m.index); if (!sp.length) return [str];
    let best = sp[0], bd = 1e9; for (const i of sp) { const d = Math.abs(x.measureText(str.slice(0, i)).width - x.measureText(str.slice(i + 1)).width); if (d < bd) { bd = d; best = i; } }
    return [str.slice(0, best), ...wrap(x, str.slice(best + 1), maxW)];
  }
  // the "did you know?" card: a paper note above the subtitles
  function fact(t, [t0, t1, str], reads) {
    if (t < t0 - .05 || t > t1 + .3) return;
    const k = back(seg(t, t0, t0 + .3), 2) * (1 - ss(seg(t, t1, t1 + .25))); if (k <= 0) return;
    const x = OX; x.save(); x.font = `600 50px ${A.FONT}`;
    const lines = wrap(x, str, 860), bw = 960, bh = 120 + lines.length * 64, bx = (W - bw) / 2, by = 1430 - bh;
    x.translate(W / 2, by + bh); x.scale(k, k); x.rotate(-.012); x.translate(-W / 2, -(by + bh));
    x.shadowColor = 'rgba(0,0,0,.3)'; x.shadowBlur = 20; x.shadowOffsetY = 8;
    x.beginPath(); x.roundRect(bx, by, bw, bh, 28); x.fillStyle = '#fffaf0'; x.fill(); x.shadowBlur = 0; x.shadowOffsetY = 0;
    x.lineWidth = 6; x.strokeStyle = '#3a2a24'; x.stroke();
    x.font = `700 42px ${A.FONT}`; const tag = 'รู้หรือไม่?', tw = x.measureText(tag).width + 56;
    x.beginPath(); x.roundRect(bx + 36, by - 34, tw, 70, 35); x.fillStyle = '#ffd21f'; x.fill(); x.stroke();
    x.fillStyle = '#3a2a24'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(tag, bx + 64, by + 2);
    x.font = `600 50px ${A.FONT}`; x.textAlign = 'center';
    lines.forEach((ln, i) => x.fillText(ln, W / 2, by + 86 + i * 64));
    x.restore();
    if (k > .9) reads.push({ id: 'fact:' + str, text: str, x0: bx + 40, y0: by + 50, x1: bx + bw - 40, y1: by + bh - 20 });
  }
  window.TEXTS = () => (window.__reads || []).slice();
  window.DBG = { book, cam, THREE, ctx };
  window.READY = true;
}
