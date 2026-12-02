// Cut-paper art for "บอสหมู vs นาฬิกาปลุก" (pop-up book): the boss pig card, alarm clocks, bed, nightstand, pages, signs.
// Every item = {c: canvas (with white border + card edge + grain), w, h (metres), ax, ay (anchor 0..1)}
import { mulberry, TAU, clamp } from './engine/lib.js';
import { cv, finishCut, sh, blob, crescent, paperFill, INK, GRAIN, rr, smoothOpen } from './engine/paper.js';

const LW = 9, LW2 = 5;
export const FONT = 'Mitr';
// a cut-out at its own resolution (ppm = pixels per metre)
export function cut(wm, hm, draw, o = {}) {
  const ppm = o.ppm ?? 6000, pad = o.pad ?? 34, w = Math.ceil(wm * ppm) + pad * 2, h = Math.ceil(hm * ppm) + pad * 2;
  const c = cv(w, h), x = c.getContext('2d'); x.save(); x.translate(pad, pad); draw(x, w - pad * 2, h - pad * 2); x.restore();
  const out = o.raw ? c : finishCut(c, o.border ?? 14, o);
  return { c: out, art: c, w: w / ppm, h: h / ppm, ax: o.ax ?? .5, ay: o.ay ?? 1 - pad / h, pad, ppm };
}

// ---------------------------------------------------------------- the boss pig (after the user's mascot)
export const PINK = '#f6a9b8', PINK_S = '#e68398', PINK_D = '#d86b84', SUIT = '#2f3550', SUIT_S = '#1f2438', GOLD = '#f2c23a', GOLD_S = '#c9952a';
export const BOSS = { wm: .082, hm: .09, ppm: 7600 };
// draws the upper body (in bed). mood: 'sleep' | 'shock' | 'smug' | 'wake'
export function drawBoss(x, W, H, mood = 'sleep') {
  const cx = W / 2, hy = H * .40, hr = W * .33;
  // suit + shirt + chain (shoulders)
  const suit = () => { x.beginPath(); x.moveTo(cx - W * .46, H); x.quadraticCurveTo(cx - W * .44, H * .70, cx - W * .2, H * .66); x.lineTo(cx + W * .2, H * .66); x.quadraticCurveTo(cx + W * .44, H * .70, cx + W * .46, H); x.closePath(); };
  crescent(x, suit, SUIT_S, -24, 0, SUIT); suit(); sh(x, null, LW);
  x.beginPath(); x.moveTo(cx - W * .13, H * .66); x.lineTo(cx, H * .9); x.lineTo(cx + W * .13, H * .66); x.closePath(); sh(x, '#fffaf0', LW2);
  x.beginPath(); x.moveTo(cx - W * .02, H * .74); x.lineTo(cx + W * .02, H * .74); x.lineTo(cx + W * .035, H * .9); x.lineTo(cx - W * .035, H * .9); x.closePath(); sh(x, '#d8423a', LW2);
  x.beginPath(); x.moveTo(cx - W * .2, H * .67); x.quadraticCurveTo(cx, H * .86, cx + W * .2, H * .67); x.lineWidth = 16; x.strokeStyle = GOLD_S; x.stroke(); x.lineWidth = 9; x.strokeStyle = GOLD; x.stroke();
  x.beginPath(); x.arc(cx, H * .81, W * .05, 0, TAU); sh(x, GOLD, LW2);
  x.font = `700 ${W * .06}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = GOLD_S; x.fillText('B', cx, H * .812);
  // ears (folded forward)
  for (const s of [-1, 1]) {
    const ear = () => { x.beginPath(); x.moveTo(cx + s * hr * .35, hy - hr * .78); x.quadraticCurveTo(cx + s * hr * 1.05, hy - hr * 1.25, cx + s * hr * 1.12, hy - hr * .55); x.quadraticCurveTo(cx + s * hr * .85, hy - hr * .45, cx + s * hr * .75, hy - hr * .55); x.closePath(); };
    crescent(x, ear, PINK_D, s * -14, 10, PINK_S); ear(); sh(x, null, LW);
  }
  // head
  const head = () => blob(x, cx, hy, hr, hr * .9, .03, 5);
  crescent(x, head, PINK_S, -26, -16, PINK); head(); sh(x, null, LW + 1);
  x.beginPath(); x.ellipse(cx - hr * .55, hy + hr * .25, hr * .16, hr * .09, 0, 0, TAU); x.ellipse(cx + hr * .55, hy + hr * .25, hr * .16, hr * .09, 0, 0, TAU); x.fillStyle = 'rgba(230,80,110,.35)'; x.fill();
  // snout
  const sn = () => blob(x, cx, hy + hr * .3, hr * .36, hr * .25, .03, 9);
  crescent(x, sn, PINK_D, -10, -8, PINK_S); sn(); sh(x, null, LW);
  for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * hr * .13, hy + hr * .3, hr * .06, hr * .1, 0, 0, TAU); x.fillStyle = INK; x.fill(); }
  // glasses: on the eyes, or pushed up onto the forehead when shocked
  const gy = mood === 'shock' ? hy - hr * .78 : hy - hr * .18, gs = mood === 'shock' ? .8 : 1;
  const lens = s => { x.beginPath(); x.roundRect(cx + s * hr * .44 * gs - hr * .36 * gs, gy - hr * .2 * gs, hr * .72 * gs, hr * .4 * gs, hr * .1); };
  if (mood === 'shock') {
    for (const s of [-1, 1]) { // wide eyes
      x.beginPath(); x.ellipse(cx + s * hr * .4, hy - hr * .2, hr * .2, hr * .25, 0, 0, TAU); sh(x, '#fff', LW2 + 1);
      x.beginPath(); x.arc(cx + s * hr * .36, hy - hr * .18, hr * .07, 0, TAU); x.fillStyle = INK; x.fill();
    }
  }
  for (const s of [-1, 1]) { lens(s); sh(x, '#1b1716', LW2 + 3, GOLD_S); lens(s); x.lineWidth = 4; x.strokeStyle = GOLD; x.stroke();
    x.beginPath(); x.moveTo(cx + s * hr * .44 * gs - hr * .2 * gs, gy - hr * .1 * gs); x.lineTo(cx + s * hr * .44 * gs - hr * .05 * gs, gy - hr * .1 * gs); x.lineWidth = 6; x.strokeStyle = 'rgba(255,255,255,.7)'; x.stroke(); }
  x.beginPath(); x.moveTo(cx - hr * .08 * gs, gy - hr * .06); x.lineTo(cx + hr * .08 * gs, gy - hr * .06); x.lineWidth = 8; x.strokeStyle = GOLD_S; x.stroke();
  // mouth
  x.lineCap = 'round'; x.strokeStyle = INK; x.lineWidth = 9;
  const my = hy + hr * .64;
  if (mood === 'shock') { x.beginPath(); x.ellipse(cx, my + hr * .05, hr * .16, hr * .14, 0, 0, TAU); sh(x, '#7a2430', LW2 + 1); x.beginPath(); x.ellipse(cx, my + hr * .12, hr * .09, hr * .05, 0, 0, TAU); x.fillStyle = '#ff8a8a'; x.fill(); }
  else if (mood === 'smug') { x.beginPath(); x.moveTo(cx - hr * .28, my - hr * .02); x.quadraticCurveTo(cx, my + hr * .16, cx + hr * .3, my - hr * .08); x.stroke(); }
  else { x.beginPath(); x.moveTo(cx - hr * .16, my); x.quadraticCurveTo(cx, my + hr * .06, cx + hr * .16, my); x.stroke(); }
  if (mood === 'sleep') { // a snot bubble
    x.beginPath(); x.arc(cx + hr * .3, hy + hr * .5, hr * .14, 0, TAU); x.fillStyle = 'rgba(200,235,255,.85)'; x.fill(); x.lineWidth = 4; x.strokeStyle = '#6aa6c8'; x.stroke();
    x.beginPath(); x.arc(cx + hr * .26, hy + hr * .45, hr * .04, 0, TAU); x.fillStyle = '#fff'; x.fill();
  }
}
export function bossItem(mood) { return cut(BOSS.wm, BOSS.hm, (x, W, H) => drawBoss(x, W, H, mood), { ppm: BOSS.ppm, border: 16, ay: .5, ax: .5 }); }

// the boss's arm: suit sleeve + trotter, drawn pointing +x, anchored at the shoulder (left end)
export function arm(lm) {
  return cut(lm, lm * .22, (x, W, H) => {
    rr(x, 0, H * .18, W * .8, H * .64, H * .3); sh(x, SUIT, LW);
    rr(x, W * .66, H * .14, W * .12, H * .72, 10); sh(x, '#fffaf0', LW2);
    const tr = () => blob(x, W * .87, H * .5, W * .12, H * .42, .03, 4);
    crescent(x, tr, PINK_S, -6, -8, PINK); tr(); sh(x, null, LW);
    x.beginPath(); x.moveTo(W * .96, H * .3); x.lineTo(W * .9, H * .5); x.lineWidth = 6; x.strokeStyle = INK; x.stroke();
  }, { ppm: 9000, border: 14, ax: 0, ay: .5 });
}

// ---------------------------------------------------------------- alarm clocks
// one clock card; minutes past seven drive the hands; time label printed below the face
export function drawClock(x, W, H, o = {}) {
  const { min = 0, body = '#e8413a', bodyS = '#b92f2b', bells = '#ffcf3f', label = true } = o;
  const cx = W / 2, cy = H * .55, r = W * .36;
  x.lineCap = 'round';
  // legs
  for (const s of [-1, 1]) { x.beginPath(); x.moveTo(cx + s * r * .55, cy + r * .75); x.lineTo(cx + s * r * .8, H * .97); x.lineWidth = 16; x.strokeStyle = INK; x.stroke(); }
  // bells + hammer
  for (const s of [-1, 1]) { const b = () => { x.beginPath(); x.arc(cx + s * r * .62, cy - r * .82, r * .36, Math.PI, 0); x.closePath(); }; crescent(x, b, '#e0a92a', s * 8, -8, bells); b(); sh(x, null, LW); }
  x.beginPath(); x.moveTo(cx, cy - r); x.lineTo(cx, cy - r * 1.18); x.lineWidth = 10; x.strokeStyle = INK; x.stroke();
  x.beginPath(); x.arc(cx, cy - r * 1.22, r * .09, 0, TAU); sh(x, bells, LW2);
  // body + face
  const bd = () => { x.beginPath(); x.arc(cx, cy, r, 0, TAU); };
  crescent(x, bd, bodyS, -18, -14, body); bd(); sh(x, null, LW + 1);
  x.beginPath(); x.arc(cx, cy, r * .76, 0, TAU); sh(x, '#fffaf0', LW2);
  x.strokeStyle = INK;
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU, l = k % 3 ? .1 : .16; x.beginPath(); x.moveTo(cx + Math.cos(a) * r * .64, cy + Math.sin(a) * r * .64); x.lineTo(cx + Math.cos(a) * r * (.64 - l), cy + Math.sin(a) * r * (.64 - l)); x.lineWidth = k % 3 ? 4 : 7; x.stroke(); }
  const ma = min / 60 * TAU - Math.PI / 2, ha = (7 + min / 60) / 12 * TAU - Math.PI / 2;
  x.lineWidth = 12; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(ha) * r * .36, cy + Math.sin(ha) * r * .36); x.stroke();
  x.lineWidth = 7; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(ma) * r * .58, cy + Math.sin(ma) * r * .58); x.stroke();
  x.beginPath(); x.arc(cx, cy, r * .07, 0, TAU); x.fillStyle = '#d8423a'; x.fill();
  if (label) { // digital time on the clock's base plate (big enough to read)
    const t = 7 * 60 + min, s = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
    x.font = `700 ${r * .42}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    rr(x, cx - r * .48, cy + r * .2, r * .96, r * .42, 10); sh(x, '#2b3a2e', LW2);
    x.fillStyle = '#9bf07a'; x.fillText(s, cx, cy + r * .43);
  }
}
export const CLOCK = { wm: .042, hm: .05 };
export function clockItem(o = {}, wm = CLOCK.wm, ppm = 8000) { return cut(wm, wm * CLOCK.hm / CLOCK.wm, (x, W, H) => drawClock(x, W, H, o), { ppm, border: 14, ay: 1 }); }

// ---------------------------------------------------------------- bedroom furniture
export function headboard(wm, hm) {
  return cut(wm, hm, (x, W, H) => {
    const p = () => { x.beginPath(); x.moveTo(0, H); x.lineTo(0, H * .3); x.quadraticCurveTo(W / 2, -H * .2, W, H * .3); x.lineTo(W, H); x.closePath(); };
    crescent(x, p, '#8a5530', 30, 0, '#b0733f'); p(); sh(x, null, LW);
    x.strokeStyle = 'rgba(80,45,20,.5)'; x.lineWidth = 5;
    for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(W * i / 6, H * .3); x.lineTo(W * i / 6, H * .95); x.stroke(); }
    x.beginPath(); x.arc(W / 2, H * .28, W * .07, 0, TAU); sh(x, '#ffcf3f', LW2); // a gold crown medallion
  }, { ppm: 6000 });
}
export function pillow(wm, hm) {
  return cut(wm, hm, (x, W, H) => { const p = () => blob(x, W / 2, H / 2, W * .48, H * .44, .05, 3); crescent(x, p, '#dfe6f0', 0, -12, '#ffffff'); p(); sh(x, null, LW); }, { ppm: 6000, ay: 1 - 34 / (hm * 6000 + 68) });
}
export function blanket(wm, hm) {
  return cut(wm, hm, (x, W, H) => {
    const p = () => { x.beginPath(); x.moveTo(0, H); x.lineTo(W * .01, H * .12); x.quadraticCurveTo(W * .25, -H * .02, W * .5, H * .08); x.quadraticCurveTo(W * .75, -H * .02, W * .99, H * .12); x.lineTo(W, H); x.closePath(); };
    crescent(x, p, '#2a78b3', 0, -30, '#3fa1de'); p(); sh(x, null, LW);
    x.save(); p(); x.clip(); // quilt squares + a folded sheet edge
    for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) { x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(i * W / 8, H * .25 + j * H * .2, W / 8, H * .2); }
    x.fillStyle = '#fffaf0'; x.fillRect(0, 0, W, H * .2); x.restore();
    x.beginPath(); x.moveTo(0, H * .2); x.lineTo(W, H * .2); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
    x.strokeStyle = 'rgba(30,60,100,.35)'; x.lineWidth = 4; x.setLineDash([12, 10]); for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(i * W / 8, H * .24); x.lineTo(i * W / 8, H * .96); x.stroke(); } x.setLineDash([]);
  }, { ppm: 6000 });
}
export function nightstand(wm, hm) {
  return cut(wm, hm, (x, W, H) => {
    rr(x, 0, 0, W, H * .2, 8); sh(x, '#c98d55', LW);
    rr(x, W * .06, H * .2, W * .88, H * .72, 6); crescent(x, () => rr(x, W * .06, H * .2, W * .88, H * .72, 6), '#9a6236', 18, 0, '#b97a45'); rr(x, W * .06, H * .2, W * .88, H * .72, 6); sh(x, null, LW);
    rr(x, W * .18, H * .38, W * .64, H * .3, 6); sh(x, '#d7a06a', LW2); x.beginPath(); x.arc(W / 2, H * .53, 9, 0, TAU); x.fillStyle = INK; x.fill();
    for (const s of [.12, .88]) { x.beginPath(); x.moveTo(W * s, H * .92); x.lineTo(W * s, H); x.lineWidth = 14; x.strokeStyle = INK; x.stroke(); }
  }, { ppm: 6000 });
}
// the paper sun on a stick (behind the window in the wall card)
export function sunCard(rm, stickm) {
  return cut(rm * 2.6, rm * 2.6 + stickm, (x, W, H) => {
    const cx = W / 2, cy = W / 2, r = rm * 6000;
    rr(x, cx - 12, cy, 24, H - cy, 6); sh(x, '#b27a45', LW2);
    x.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, rad = i % 2 ? r * 1.08 : r * 1.28; x.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad); } x.closePath(); sh(x, '#ffb52e', LW);
    const disk = () => { x.beginPath(); x.arc(cx, cy, r * .9, 0, TAU); };
    crescent(x, disk, '#ffb02a', 22, 22, '#ffd84a'); disk(); sh(x, null, LW);
    x.lineCap = 'round'; x.strokeStyle = INK; x.lineWidth = 9;
    x.beginPath(); x.arc(cx - r * .3, cy - r * .05, r * .14, 0, Math.PI); x.moveTo(cx + r * .44, cy - r * .05); x.arc(cx + r * .3, cy - r * .05, r * .14, 0, Math.PI); x.stroke();
    x.beginPath(); x.arc(cx, cy + r * .28, r * .14, 0, TAU); x.fillStyle = INK; x.fill();
  }, { ppm: 6000 });
}
// a small hanging paper sign; text is redrawn when it changes
export function signCard(wm, hm, text, o = {}) {
  return cut(wm, hm, (x, W, H) => {
    const p = () => { x.beginPath(); x.moveTo(W * .03, H * .06); x.lineTo(W * .97, H * .02); x.lineTo(W * .98, H * .96); x.lineTo(W * .02, H * .98); x.closePath(); };
    crescent(x, p, o.shade || '#e0a92a', 0, 16, o.col || '#ffcf3f'); p(); sh(x, null, LW);
    x.font = `${o.weight || 700} ${H * (o.k || .5)}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = o.ink || '#5a3417';
    let fs = H * (o.k || .5); while (x.measureText(text).width > W * .86 && fs > 10) { fs -= 2; x.font = `${o.weight || 700} ${fs}px ${FONT}`; }
    x.fillText(text, W / 2, H * .54);
  }, { ppm: 7000, border: 12, ay: 0, ...o });
}
export function bangCard() {
  return cut(.014, .02, (x, W, H) => { x.font = `700 ${H * 1.1}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 16; x.strokeStyle = INK; x.strokeText('!', W / 2, H * .55); x.fillStyle = '#ff4b3a'; x.fillText('!', W / 2, H * .55); }, { ppm: 7000, border: 12 });
}
export function zCard() {
  return cut(.02, .02, (x, W, H) => { x.font = `700 ${H * .7}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 12; x.strokeStyle = INK; x.strokeText('Z', W / 2, H * .5); x.fillStyle = '#9fd0ff'; x.fillText('Z', W / 2, H * .5); }, { ppm: 7000, border: 10, ay: .5 });
}

// ---------------------------------------------------------------- pages (2048 × 1396, page frame metres → px)
export const PW = 2048, BWm = .44, BDm = .30, PH = Math.round(2048 * BDm / BWm);
const gx = xm => (xm / BWm + .5) * PW, gz = zm => zm / BDm * PH, sy = ym => (1 - ym / BDm) * PH;
function page(fn) { const c = cv(PW, PH), x = c.getContext('2d'); fn(x); x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore(); return c; }
function floor(x, col, line, rug, rugS) {
  x.fillStyle = col; x.fillRect(0, 0, PW, PH);
  for (let i = 0; i < 14; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.04)'; x.fillRect(0, i * PH / 14, PW, PH / 14); x.fillStyle = line; x.fillRect(0, i * PH / 14, PW, 3); }
  x.beginPath(); x.ellipse(gx(.0), gz(.19), 620, 230, 0, 0, TAU); x.fillStyle = rugS; x.fill(); x.beginPath(); x.ellipse(gx(.0), gz(.19), 570, 195, 0, 0, TAU); x.fillStyle = rug; x.fill();
  x.setLineDash([18, 14]); x.lineWidth = 6; x.strokeStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.ellipse(gx(.0), gz(.19), 520, 165, 0, 0, TAU); x.stroke(); x.setLineDash([]);
}
export function pages() {
  const P = {};
  // spread 1: bedroom, morning; the wall is a separate card (with a window hole); the page shows the sky behind the window
  P.sky1 = page(x => { const g = x.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, '#7cc6ef'); g.addColorStop(.7, '#c9ecf7'); g.addColorStop(1, '#ffe9c7'); x.fillStyle = g; x.fillRect(0, 0, PW, PH);
    x.fillStyle = 'rgba(255,255,255,.7)'; for (const [a, b, w] of [[.62, .28, 140], [.78, .42, 110], [.55, .5, 90]]) for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(PW * a + (k - 1.5) * w * .4, PH * b - Math.sin(k / 3 * Math.PI) * w * .2, w * .3, w * .2, 0, 0, TAU); x.fill(); } });
  P.ground1 = page(x => floor(x, '#d9a86e', 'rgba(120,70,30,.25)', '#9ec9ea', '#6fa6d3'));
  // spread 2: the "solution" — a warm yellow room with clocks printed on the wallpaper
  P.sky2 = page(x => {
    x.fillStyle = '#ffe08a'; x.fillRect(0, 0, PW, PH);
    for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.18)' : 'rgba(230,150,40,.12)'; x.fillRect(i * PW / 9, 0, PW / 9, PH); }
    const R = mulberry(31);
    for (let j = 0; j < 6; j++) for (let i = 0; i < 12; i++) { const c = cv(150, 180); drawClock(c.getContext('2d'), 150, 180, { min: (i * 7 + j * 11) % 60, body: ['#e8413a', '#3fa1de', '#62c24c', '#b06ad8'][(i + j) % 4], bodyS: 'rgba(0,0,0,.25)', label: false }); x.globalAlpha = .55; x.drawImage(c, i * PW / 12 + (j % 2) * 60 + R() * 10, j * PH / 6 + 10, 130, 156); x.globalAlpha = 1; }
  });
  P.ground2 = page(x => floor(x, '#e0b07a', 'rgba(120,70,30,.25)', '#f29aa8', '#d8718a'));
  return P;
}
// the bedroom wall: a card covering the backdrop with a window hole (the sun card slides behind it)
export const WIN = { x0: -.005, x1: .115, y0: .125, y1: .255 };
export function wallCard() {
  return cut(.43, .29, (x, W, H) => {
    const X = xm => (xm / .43 + .5) * W, Y = ym => (1 - ym / .29) * H;
    x.fillStyle = '#c7b8e8'; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 22; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.2)' : 'rgba(110,90,170,.08)'; x.fillRect(i * W / 22, 0, W / 22, H); }
    const R = mulberry(4); x.fillStyle = 'rgba(255,255,255,.55)';
    for (let i = 0; i < 60; i++) { const px = R() * W, py = R() * H, s = 8 + R() * 8; x.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU - Math.PI / 2, rad = k % 2 ? s * .45 : s; x.lineTo(px + Math.cos(a) * rad, py + Math.sin(a) * rad); } x.fill(); }
    // skirting board
    x.fillStyle = '#efe2c8'; x.fillRect(0, H - 70, W, 70); x.fillStyle = 'rgba(0,0,0,.15)'; x.fillRect(0, H - 70, W, 5);
    // the window: frame + hole
    const fx0 = X(WIN.x0), fx1 = X(WIN.x1), fy0 = Y(WIN.y1), fy1 = Y(WIN.y0);
    rr(x, fx0 - 40, fy0 - 40, fx1 - fx0 + 80, fy1 - fy0 + 80, 14); sh(x, '#fffaf0', LW);
    x.save(); x.globalCompositeOperation = 'destination-out'; x.fillRect(fx0, fy0, fx1 - fx0, fy1 - fy0); x.restore();
    x.beginPath(); x.rect(fx0, fy0, fx1 - fx0, fy1 - fy0); x.lineWidth = LW; x.strokeStyle = INK; x.stroke();
    x.fillStyle = '#fffaf0'; x.fillRect((fx0 + fx1) / 2 - 12, fy0, 24, fy1 - fy0); x.strokeRect((fx0 + fx1) / 2 - 12, fy0, 24, fy1 - fy0);
    // curtains
    for (const [ax, s] of [[fx0 - 40, 1], [fx1 + 40, -1]]) { x.beginPath(); x.moveTo(ax, fy0 - 50); x.lineTo(ax + s * 120, fy0 - 50); x.quadraticCurveTo(ax + s * 40, (fy0 + fy1) / 2, ax + s * 90, fy1 + 60); x.lineTo(ax, fy1 + 60); x.closePath(); sh(x, '#e8413a', LW); }
    x.beginPath(); x.moveTo(fx0 - 80, fy0 - 50); x.lineTo(fx1 + 80, fy0 - 50); x.lineWidth = 14; x.strokeStyle = '#8a5530'; x.stroke();
  }, { ppm: 4200, border: 0, edge: '#b9ad9c', ay: 1 - 34 / (.29 * 4200 + 68) });
}

// ---------------------------------------------------------------- the cover (cloth + gold foil; m = roughness(g)/metalness(b))
export function coverCanvases() {
  const w = 2048, h = Math.round(2048 * BDm / BWm), c = cv(w, h), x = c.getContext('2d'), m = cv(w, h), y = m.getContext('2d');
  x.fillStyle = '#8c2a32'; x.fillRect(0, 0, w, h);
  const R = mulberry(3);
  for (let i = 0; i < h; i += 3) { x.fillStyle = `rgba(0,0,0,${.05 + R() * .07})`; x.fillRect(0, i, w, 1.2); }
  for (let i = 0; i < w; i += 3) { x.fillStyle = `rgba(255,255,255,${.02 + R() * .04})`; x.fillRect(i, 0, 1.2, h); }
  y.fillStyle = 'rgb(0,235,0)'; y.fillRect(0, 0, w, h);
  const GOLDF = '#e0b456';
  const both = fn => { x.save(); fn(x, GOLDF); x.restore(); y.save(); fn(y, 'rgb(0,90,255)'); y.restore(); };
  both((k, col) => { k.strokeStyle = col; k.lineWidth = 10; k.strokeRect(90, 90, w - 180, h - 180); k.lineWidth = 4; k.strokeRect(120, 120, w - 240, h - 240); });
  both((k, col) => { k.fillStyle = col; k.textAlign = 'center'; k.textBaseline = 'alphabetic'; k.font = `700 230px ${FONT}`; k.fillText('บอสหมู', w * .62, h * .45); k.font = `600 120px ${FONT}`; k.fillText('กับนาฬิกาปลุก', w * .62, h * .66); });
  const cx = w * .23, cy = h * .53, r = 300;
  both((k, col) => { k.beginPath(); k.arc(cx, cy, r + 26, 0, TAU); k.lineWidth = 14; k.strokeStyle = col; k.stroke(); });
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.clip(); x.fillStyle = '#f4e9cf'; x.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  const b = cv(600, 654); drawBoss(b.getContext('2d'), 600, 654, 'smug'); x.drawImage(b, cx - r * .95, cy - r * .9, r * 1.9, r * 2.07); x.restore();
  y.save(); y.beginPath(); y.arc(cx, cy, r, 0, TAU); y.fillStyle = 'rgb(0,200,0)'; y.fill(); y.restore();
  return { c, m };
}
