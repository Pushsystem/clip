// core.js — the episode engine of "บอสหมู ซีซั่น 3 · รักข้ามมิติ" (Sci-Fi Sitcom Toon, 1080×1920, 24 fps).
// An episode (ep.js) gives: lines (vo/lines.json) + gaps, shots [[when, name, opts]], its own shot/world drawers, wipes, tags, cues and events.
// "when" is a number (s) or a line reference: 'v3' (start), 'v3e' (end), 'v3+.4', 'v3e-.2'.
// Dialogue start times are derived from the voice durations, so the speech runs back to back (gap .15 s unless the episode asks for more).
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, vnoise, TAU } from '/core/lib.js';
import * as K from './toon.js';
import * as C from './chars.js';
const { W, H, INK, init, frame, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, reset, noodle, quad } = K;
export { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, vnoise, TAU, K, C };

export const FPS_ANIM = 12;
export const q = t => Math.floor(t * FPS_ANIM + 1e-6) / FPS_ANIM;
export const WHO = { B: ['บอส', '#f06a8a'], T: ['บิต', '#2f9fb0'], M: ['มิว', '#f08a2a'], B2: ['บอสอีกมิติ', '#8a93a6'] };
export const FLOOR = 1500;
const SUB_FONT = '600 52px Mitr', SUB_BASE = H - 190;

const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };

// —— camera ——
export function cam(cx, cy, z, rot = 0, shake = 0, t = 0) {
  reset(); translate(W / 2, H / 2);
  if (shake) { const f = Math.floor(t * 24); translate((hash(f) - .5) * shake * 2, (hash(f + 77) - .5) * shake * 2); }
  scale(z); if (rot) rotate(rot); translate(-cx, -cy);
}
export const popOpen = x => x <= 0 ? 0 : back(clamp(x / .32), 1.7);
export const landSq = (t, tl) => { const u = t - tl; if (u < 0 || u > .5) return 1; return 1 - .22 * Math.exp(-u * 9) * Math.cos(u * 30); };
export const arcPos = (t, t0, t1, a, b, h) => { const u = clamp((t - t0) / (t1 - t0)); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * h]; };
export const legsWalk = (tq, on, amp = 22) => on ? [[Math.sin(tq * 12) * amp, -Math.max(0, Math.cos(tq * 12)) * 14], [-Math.sin(tq * 12) * amp, -Math.max(0, -Math.cos(tq * 12)) * 14]] : [[0, 0], [0, 0]];
export function sucked(P, t, t0, t1, px, py) { const u = ei(seg(t, t0, t1)); if (u <= 0) return P; return { ...P, x: lerp(P.x, px, u), y: lerp(P.y, py + 200, u), s: (P.s ?? 1) * (1 - u * .95), sq: 1 + u * .6, lean: (P.lean || 0) + u * .4 }; }
export function spit(P, t, t0, tl, from, h = 160) {
  if (t < t0) return null;
  if (t < tl) { const [x, y] = arcPos(t, t0, tl, from, [P.x, P.y], h); const u = seg(t, t0, tl); return { ...P, x, y, sq: 1.25 - u * .25, lean: (P.lean || 0) + (1 - u) * .5 * (P.face || 1), s: (P.s ?? 1) * lerp(.4, 1, eo(u * 2)), armR: { h: [60, -150], bend: 30 }, armL: { h: [-60, -150], bend: -30 } }; }
  return { ...P, sq: (P.sq ?? 1) * landSq(t, tl) };
}

// —— shared worlds ——
export const HOME = { wall: '#f2c45a', wallS: '#dba843', wains: '#2f8f8a', wainsS: '#24706c', floor: '#8a5a3c', floorS: '#6f4630', frame: '#fff4dc', sky: ['#9fd4f0', '#b5def3', '#cbe8f7'], brick: '#e07a5f', brickS: '#c4604a' };
// The apartment: mustard wall, teal wainscot, a big window onto มิว's building across the street. o.miwWin: 0..1 her window lit; o.miw: draw her in it
export function home(t, o = {}) {
  fillOnly(rect(-3000, -2000, 7000, 3600), HOME.wall, { boil: .2 });
  for (let i = -6; i < 14; i++) fillOnly(rect(i * 140 + 60, -2000, 22, 3600), HOME.wallS, { boil: .2 });
  // window
  const wx = o.winX ?? 540, wy = o.winY ?? 640, ww = 560, wh = 600;
  shape(rr(wx - ww / 2 - 30, wy - wh / 2 - 30, ww + 60, wh + 60, 16), { fill: HOME.frame, lw: 7 });
  shape(rect(wx - ww / 2, wy - wh / 2, ww, wh), {
    fill: HOME.sky[0], lw: 6, shade: () => {
      K.bands(HOME.sky, wy - wh / 2, wy + wh / 2, wx - ww / 2, wx + ww / 2);
      // the building across
      shape(rect(wx - ww / 2 - 20, wy - 120, ww + 40, 600), { fill: HOME.brick, lw: 6, shade: () => { for (let k = 0; k < 6; k++) fillOnly(rect(wx - ww / 2, wy - 80 + k * 50, ww, 6), HOME.brickS, { boil: .2 }); } });
      for (const [dx, lit] of [[-170, 0], [10, 1], [190, 0]]) {
        const on = lit ? (o.miwWin ?? 1) : 0;
        shape(rr(wx + dx - 70, wy - 70, 140, 170, 8), { fill: on > .5 ? '#ffe9a8' : '#4b5a7a', lw: 6, shade: () => { if (on > .5 && o.miw) o.miw(wx + dx, wy + 100); fillOnly(rect(wx + dx - 80, wy - 80, 18, 200), on > .5 ? '#ff9a9a' : '#3a4560', { boil: .3 }); } });
        if (lit && o.shut) { const u = o.shut; shape(rect(wx + dx - 70, wy - 70, 140, 170 * u), { fill: '#d96b5e', lw: 6, shade: () => { for (let k = 0; k < 8; k++) stroke([[wx + dx - 70, wy - 70 + k * 22 * u], [wx + dx + 70, wy - 70 + k * 22 * u]], 3); } }); }
      }
    }
  });
  stroke([[wx, wy - wh / 2], [wx, wy + wh / 2]], 8); stroke([[wx - ww / 2, wy], [wx + ww / 2, wy]], 8);
  // wainscot + floor
  shape(rect(-3000, 1060, 7000, 440), { fill: HOME.wains, lw: 7, shade: () => { for (let i = -10; i < 30; i++) fillOnly(rect(i * 120, 1060, 10, 440), HOME.wainsS, { boil: .2 }); } });
  shape(rect(-3000, FLOOR - 10, 7000, 1400), { fill: HOME.floor, lw: 7, shade: () => { for (let i = 0; i < 8; i++) fillOnly(rect(-3000, FLOOR + 40 + i * 70, 7000, 8), HOME.floorS, { boil: .2 }); } });
  // a framed "B" portrait and a plant
  if (o.props !== false) {
    shape(rr(40, 240, 170, 210, 10), { fill: '#c9951a', lw: 7, shade: () => fillOnly(rr(60, 260, 130, 170, 6), '#f6a5b8', { boil: .3 }) });
    text('B', 125, 345, { font: '700 90px Kanit', fill: '#26305e' });
    shape(spline([[880, 1500], [870, 1380], [990, 1380], [980, 1500]]), { fill: '#c9643a', lw: 7 });
    for (let k = 0; k < 5; k++) { const a = -1.2 + k * .6 + Math.sin(t * 1.3 + k) * .04; push(); translate(930, 1380); rotate(a); shape(spline([[0, 0], [30, -90], [0, -200], [-30, -90]]), { fill: k % 2 ? '#3aa04a' : '#2f8a3a', lw: 6 }); pop(); }
  }
  if (o.parcel) { shape(rr(o.parcel[0] - 90, FLOOR - 130, 180, 130, 6), { fill: '#c99a5a', lw: 7, shade: () => { fillOnly(rect(o.parcel[0] - 20, FLOOR - 140, 40, 150), '#e8d6a0', { boil: .3 }); } }); text('ด่วน!', o.parcel[0] + 48, FLOOR - 60, { font: '700 28px Mitr', fill: '#c4302b', rot: -.15 }); }
}
// a flat banded sky + hills (used by many worlds)
export function skyHills(cols, hill, hillS, t, { y0 = -400, y1 = 1100, hy = 1150 } = {}) {
  K.bands(cols, y0, y1);
  shape(spline([[-1200, hy + 400], [-1200, hy], [-300, hy - 140], [300, hy - 40], [900, hy - 170], [1700, hy - 30], [2300, hy + 400]]), { fill: hill, lw: 7, shade: () => fillOnly(spline([[-1200, hy + 120], [300, hy + 40], [2300, hy + 100], [2300, hy + 500], [-1200, hy + 500]]), hillS, { boil: .3 }) });
}

// —— the film ——
export async function film(EP) {
  init(document.getElementById('c'));
  const LINES = (await J('vo/lines.json')) || [], DURS = (await J('vo/dur.json')) || {}, LIPS = (await J('vo/lips.json')) || {};
  const LINE = Object.fromEntries(LINES.map(l => [l.id, l]));
  const vdur = id => DURS[id] ?? (LINE[id].text.length * .07);
  // dialogue times: back to back
  const VO = {}; let tt = EP.start ?? 1.6;
  LINES.forEach((l, i) => { if (i) tt += (EP.gaps?.[l.id] ?? (EP.gap ?? .3)); VO[l.id] = +tt.toFixed(3); tt += vdur(l.id); });
  const speechEnd = tt;
  const DUR = EP.dur ?? +(speechEnd + (EP.tail ?? 3.2)).toFixed(2);
  const ENDCARD = DUR - (EP.endLen ?? 2.2);
  const T = s => {
    if (typeof s === 'number') return s;
    if (s === 'end') return ENDCARD;
    const m = String(s).match(/^(v\d+)(e?)([+-][\d.]+)?$/); if (!m) { if (EP.T && s in EP.T) return T(EP.T[s]); throw new Error('bad time ' + s); }
    return VO[m[1]] + (m[2] ? vdur(m[1]) : 0) + (m[3] ? +m[3] : 0);
  };
  const c = { EP, VO, T, vdur, LINE, DUR, ENDCARD, speechEnd, q, cam, popOpen, landSq, arcPos, legsWalk, sucked, spit, home, skyHills, K, C, FLOOR };
  // lip sync for the speaker's current line (12 fps)
  c.talk = (who, t) => {
    const tq = q(t);
    for (const [id, t0] of Object.entries(VO)) {
      if (LINE[id].who !== who) continue;
      if (tq >= t0 && tq < t0 + vdur(id)) { const k = Math.floor((tq - t0) * 24), lp = LIPS[id]; const o = lp ? (lp.o[k] ?? 0) : .5, b = lp ? (lp.b[k] ?? .5) : .5; return { o, w: .8 + .45 * b - .2 * o, talking: true, id }; }
    }
    return { o: 0, w: 1, talking: false };
  };
  const blinkOf = (t, seed) => { const k = Math.floor(t * 12), p = Math.floor(k / 30); return hash(p * 7.1 + seed) > .35 && (k % 30 === Math.floor(hash(p + seed) * 20) || k % 30 === Math.floor(hash(p + seed) * 20) + 1); };
  // default poses (talking mouth, breathing on twos, blinks)
  c.B = (t, o = {}) => { const m = c.talk(o.alt ? 'B2' : 'B', t), tq = q(t); return { x: 360, y: FLOOR, s: 1, face: 1, look: [0, 0], mouth: { o: m.o, w: m.w, sm: .25 }, sq: 1 + .008 * Math.sin(tq * 2.3), headTilt: m.talking ? (m.o - .3) * .06 : 0, blink: blinkOf(t, 3), ...o }; };
  c.Bt = (t, o = {}) => { const m = c.talk('T', t); return { x: 760, y: 1180, s: 1.25, face: -1, o: m.o, mood: 'ok', blink: blinkOf(t, 9), ...o }; };
  c.Mw = (t, o = {}) => { const m = c.talk('M', t), tq = q(t); return { x: 760, y: FLOOR, s: 1, face: -1, look: [0, 0], mouth: { o: m.o, w: m.w, sm: .4 }, sq: 1 + .008 * Math.sin(tq * 2.1 + 1), headTilt: m.talking ? (m.o - .3) * .06 : .04, blink: blinkOf(t, 5), ...o }; };
  // world position of Boss's hand (no lean): side 'R' (front arm) or 'L'
  c.bossHand = (P, side = 'R') => { const sh = side === 'R' ? [88, -318] : [-92, -318], a = (side === 'R' ? P.armR : P.armL) || { h: [26 * (side === 'R' ? 1 : -1), 150] }, s = P.s ?? 1, f = P.face ?? 1; return [P.x + (sh[0] + a.h[0]) * s * f, P.y + (sh[1] + a.h[1]) * s * (P.sq ?? 1)]; };
  c.boss = P => C.boss(P); c.bit = (P, t) => C.bit(P, t); c.miw = (P, t) => C.miw(P, t);

  // shots: resolve times, sort
  const SH = (EP.shots || []).map(([w, name, o = {}]) => ({ t0: T(w), name, o })).sort((a, b) => a.t0 - b.t0);
  SH.forEach((s, i) => { s.t1 = i + 1 < SH.length ? SH[i + 1].t0 : ENDCARD; s.o.t0 = s.t0; s.o.t1 = s.t1; });
  const shotAt = t => { let s = SH[0]; for (const x of SH) if (x.t0 <= t) s = x; return s; };
  const WIPES = (EP.wipes || []).map(w => Array.isArray(w) ? [T(w[0]), w[1]] : [T(w), .2]);
  const TAGS = (EP.tags || []).map(([a, b, code, desc, bg, fg]) => [T(a), T(b), code, desc, bg, fg || '#fff']);
  const FACT = LINES.find(l => l.fact); const factT = FACT ? [VO[FACT.id], VO[FACT.id] + vdur(FACT.id)] : null;
  c.fact = FACT; c.factT = factT; c.shotAt = shotAt; c.WIPES = WIPES;

  // fact screen close-up: Bit's screen fills the frame, the fact types in
  c.factShot = (t, tq, o = {}) => {
    const s = 4.6, bx = 540, by = 1320;
    cam(bx - 15 * s / s, by - 118, s * (1 + .02 * seg(t, o.t0, o.t1)));
    (EP.factBg || (() => home(t, { props: false })))(t);
    const P = c.Bt(t, { x: bx, y: by, face: 1, screenText: true, bob: 0, s: 1 });
    C.bit(P, t);
    // text on the screen (local coordinates of the screen rect)
    const lines = wrapFact(FACT.fact); const u = seg(t, o.t0 + .15, o.t0 + .15 + Math.max(.8, FACT.fact.length * .035));
    let n = Math.floor(u * FACT.fact.length);
    reset(); cam(bx - 15 * s / s, by - 118, s * (1 + .02 * seg(t, o.t0, o.t1)));
    translate(bx, by);
    text('รู้หรือไม่?', -15, -170, { font: '700 15px "Chakra Petch"', fill: '#ffe066' });
    lines.forEach((l, i) => { const shown = l.slice(0, Math.max(0, n)); n -= l.length; text(shown + (n < 0 && n > -l.length && Math.floor(t * 6) % 2 ? '▌' : ''), -15, -138 + i * 19, { font: '600 14px "Chakra Petch"', fill: C.PAL.pix }); });
    const ux = seg(t, o.t0 + .15, o.t0 + .5);
    stroke([[-80, -152], [lerp(-80, 50, ux), -152]], 3, { line: '#ffe066', boil: .2 });
  };
  function wrapFact(s) {
    K.g.setTransform(1, 0, 0, 1, 0, 0); K.g.font = '600 14px "Chakra Petch"';
    const words = s.split(' '), out = []; let cur = '';
    for (const w of words) { const nx = cur ? cur + ' ' + w : w; if (K.g.measureText(nx).width > 132 && cur) { out.push(cur); cur = w; } else cur = nx; }
    if (cur) out.push(cur);
    return out.flatMap(l => { if (K.g.measureText(l).width <= 140) return [l]; const h = Math.ceil(l.length / 2); return [l.slice(0, h), l.slice(h)]; });
  }

  // —— overlays ——
  function wipe(t) {
    for (const [tc, hw] of WIPES) {
      const d = Math.abs(t - tc); if (d > hw) continue;
      const u = 1 - d / hw, R = 1500 * Math.pow(u, .6);
      reset(); C.portal(540, 900, R, t, { open: 1, sx: 1, spin: 2.2 });
      if (d < .03) screenRect('#ffe6fb', .7);
    }
  }
  function tag(t) {
    for (const [a, b, code, desc, bg, fg] of TAGS) {
      if (t < a || t >= b) continue;
      const u = t - a, n = Math.floor(u * 40), s1 = code.slice(0, n), s2 = desc.slice(0, Math.max(0, Math.floor((u - code.length / 40) * 30)));
      const pp = back(seg(t, a, a + .18), 2.2);
      reset(); push(); translate(50, 70); scale(pp);
      K.g.font = '600 40px "Chakra Petch"'; const w1 = Math.max(330, K.g.measureText(desc).width + 60, code.length * 30 + 80);
      shape(rr(0, 0, w1, 120, 12), { fill: bg, lw: 7 });
      text('▶ ' + s1 + (n < code.length && Math.floor(t * 6) % 2 ? '█' : ''), 24, 38, { font: '400 56px VT323', fill: fg, align: 'left' });
      text(s2, 26, 88, { font: '600 36px "Chakra Petch"', fill: fg, align: 'left' });
      pop();
    }
  }
  const CUTS = [...WIPES.map(w => w[0]), ...(EP.subCuts || []).map(T), ENDCARD];
  const SUBS = LINES.map((l, i) => {
    const t0 = VO[l.id], d = vdur(l.id), txt = l.sub || l.text;
    let t1 = t0 + Math.max(d + .35, .9 + txt.length / 17);
    const nx = i + 1 < LINES.length ? VO[LINES[i + 1].id] : ENDCARD; t1 = Math.min(t1, Math.max(nx - .02, t0 + d + .1));
    const cut = CUTS.find(x => x > t0 + .1); if (cut && t1 > cut) t1 = Math.max(cut - .02, t0 + d + .1);
    return { id: l.id, t0, t1, who: l.who, text: txt };
  });
  function wrapSub(str) {
    K.g.setTransform(1, 0, 0, 1, 0, 0); K.g.font = SUB_FONT;
    if (K.g.measureText(str).width < 820) return [str];
    const mid = str.length / 2; let best = -1;
    for (let i = 0; i < str.length; i++) if (str[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
    return best > 0 ? [str.slice(0, best), str.slice(best + 1)] : [str.slice(0, Math.ceil(mid)), str.slice(Math.ceil(mid))];
  }
  function subs(t) {
    const act = SUBS.filter(s => t >= s.t0 && t < s.t1).slice(-1);
    let y = SUB_BASE;
    for (let i = act.length - 1; i >= 0; i--) {
      const s = act[i], a = i === act.length - 1 ? 1 : .7, lines = wrapSub(s.text), [nm, col] = WHO[s.who];
      const pp = back(seg(t, s.t0, s.t0 + .12), 2);
      K.g.setTransform(1, 0, 0, 1, 0, 0); K.g.font = SUB_FONT;
      const tw = Math.max(...lines.map(l => K.g.measureText(l).width));
      K.g.font = '600 36px Mitr'; const nw = K.g.measureText(nm).width + 36;
      const y0 = y - (lines.length - 1) * 70;
      reset(); K.g.globalAlpha = a;
      push(); translate(W / 2, y0 - 66); scale(pp); translate(-nw / 2, 0);
      shape(rr(0, -28, nw, 56, 18), { fill: col, lw: 5 });
      text(nm, nw / 2, 1, { font: '600 36px Mitr', fill: '#fff' });
      pop();
      lines.forEach((l, k) => text(l, W / 2, y0 + k * 70, { font: SUB_FONT, fill: '#fff', outlineW: 11 }));
      K.g.globalAlpha = 1;
      y = y0 - 150;
    }
  }
  // title: chunky TV-guide lettering popped on 12 fps steps
  const TITLE = EP.titleAt ? [T(EP.titleAt[0]), T(EP.titleAt[1])] : [.1, 1.5];
  function titleArt(t, k = 1) {
    rotate(-.05);
    const ringP = (a0, a1) => arc(0, 40 * k, 470 * k, 80 * k, a0, a1, 40);
    push(); rotate(.1); stroke(ringP(Math.PI, TAU), 22, { boil: .5 }); stroke(ringP(Math.PI, TAU), 10, { line: '#ffd23c', boil: .5 }); pop();
    text('บอสหมู', 10 * k, -40 * k + 10 * k, { font: `900 ${150 * k}px Kanit`, fill: '#f06a8a', outlineW: 22, outlineCol: INK });
    text('บอสหมู', 0, -40 * k, { font: `900 ${150 * k}px Kanit`, fill: '#fff3d6', outlineW: 22, outlineCol: INK });
    push(); rotate(.1); stroke(ringP(0, Math.PI), 22, { boil: .5 }); stroke(ringP(0, Math.PI), 10, { line: '#ffd23c', boil: .5 }); pop();
    shape(rr(-250 * k, 70 * k, 500 * k, 76 * k, 18), { fill: '#26305e', lw: 6 });
    text('ซีซั่น 3 · รักข้ามมิติ', 0, 110 * k, { font: `600 ${44 * k}px Mitr`, fill: '#ffd23c' });
    for (let i = 0; i < 4; i++) { const x = [-430, 440, -330, 360][i] * k, y = [-150, -130, 150, 160][i] * k, r = (14 + 8 * Math.sin(t * 5 + i * 1.7)) * k; C.heartShape(x, y, r, i % 2 ? '#ff4f6d' : '#ffd23c', 5); }
  }
  function titleCard(t) {
    const [a, b] = TITLE; if (t < a || t >= b) return;
    const u = seg(q(t), a, a + .25), s = u < 1 ? back(u, 2.4) : 1, out = 1 - seg(t, b - .2, b);
    reset(); translate(540, 330); scale(s * out, s); titleArt(t, .95);
  }
  function epTag(t) {   // episode tag, typed in
    const a = EP.epTagAt ? T(EP.epTagAt) : TITLE[1] - .1, b = a + 2.4; if (t < a || t >= b) return;
    const s = `ตอนที่ ${EP.ep} · ${EP.title}`, n = Math.floor((t - a) * 26), out = 1 - seg(t, b - .2, b);
    reset(); K.g.globalAlpha = out; translate(540, 150);
    K.g.setTransform(1, 0, 0, 1, 0, 0); K.g.font = '600 46px "Chakra Petch"'; const w = K.g.measureText(s).width + 60; reset(); translate(540, 150);
    shape(rr(-w / 2, -40, w, 80, 14), { fill: '#26305e', lw: 6 });
    text(s.slice(0, n), -w / 2 + 30, 2, { font: '600 46px "Chakra Petch"', fill: '#ffd23c', align: 'left' });
    K.g.globalAlpha = 1;
  }
  function endCard(t) {
    reset(); screenRect('#241339');
    C.portal(540, 760, 380, t * .6, { open: spring(t - ENDCARD, 7, .45), sx: 1 });
    screenRect('#241339', .45);
    const s = back(seg(q(t), ENDCARD, ENDCARD + .3), 2.2);
    reset(); translate(540, 560); scale(s); titleArt(t, .95);
    reset(); const b = ss(seg(t, ENDCARD + .3, ENDCARD + .7)); K.g.globalAlpha = b;
    text(`ตอนที่ ${EP.ep} · ${EP.title}`, 540, 1080, { font: '600 54px Mitr', fill: '#fff', outlineW: 10 });
    text(EP.next || (EP.ep < 8 ? 'ติดตามตอนต่อไป' : 'จบซีซั่น 3 · ขอบคุณที่ติดตาม'), 540, 1170, { font: '600 46px "Chakra Petch"', fill: '#ffd23c', outlineW: 9 });
    K.g.globalAlpha = 1;
  }

  const DR = EP.draw || {};
  function render(t) {
    frame(t);
    screenRect('#000');
    const tq = q(t);
    if (t >= ENDCARD) endCard(t);
    else { const s = shotAt(t); if (s.name === 'fact') c.factShot(t, tq, s.o); else DR[s.name](t, tq, s.o, c); }
    wipe(t);
    if (t < ENDCARD) { titleCard(t); epTag(t); tag(t); subs(t); }
  }
  // readcheck: text the viewer must read (subtitles are timed by the .srt; tags/titles are pass)
  window.TEXTS = t => {
    const out = [];
    if (factT && t >= factT[0] && t < factT[1] + .6 && shotAt(t).name === 'fact') out.push({ id: 'fact', text: FACT.fact, x0: 150, y0: 400, x1: 930, y1: 1100 });
    if (t >= ENDCARD) out.push({ id: 'end', text: EP.title, x0: 100, y0: 300, x1: 980, y1: 1200, pass: true });
    return out;
  };
  // —— events: dialogue, cues, ambience, wipes, title, typing ——
  const ev = [], add = (type, t, o = {}) => ev.push({ type, t: +(+t).toFixed(3), ...o });
  for (const [id, t0] of Object.entries(VO)) add('vo', t0, { id, who: LINE[id].who });
  for (const s of SUBS) add('sub', s.t0, { t1: +s.t1.toFixed(3), text: s.text });
  for (const cu of EP.cues || []) add('cue', T(cu.t0), { ...cu, t0: T(cu.t0), t1: T(cu.t1), hits: (cu.hits || []).map(T), pickup: cu.pickup != null ? T(cu.pickup) : undefined });
  let cur = null;
  for (const s of SH) { const w = s.o.w || 'home'; if (cur && cur.w === w) cur.b = s.t1; else { if (cur) add('amb', cur.a, { w: cur.w, d: +(cur.b - cur.a).toFixed(3) }); cur = { a: s.t0, b: s.t1, w }; } }
  if (cur) add('amb', cur.a, { w: cur.w, d: +(cur.b - cur.a).toFixed(3) });
  for (const [tc] of WIPES) add('portalWhoosh', tc - .16);
  add('slam', TITLE[0] + .02, { v: .7 });
  for (const [a, b, code] of TAGS) for (let k = 0; k < Math.min(8, code.length); k++) add('blip', a + k / 40, { v: .35 });
  if (factT) for (let k = 0; k < 10; k++) add('blip', factT[0] + .15 + k * .09, { v: .3 });
  add('slam', ENDCARD, { v: .6 });
  if (EP.events) EP.events((t, type, o) => add(type, T(t), o), c);
  window.render = render; window.DUR = DUR; window.EV = ev.sort((a, b) => a.t - b.t); window.SUBS = SUBS; window.VO = VO;
  for (const f of [SUB_FONT, '600 30px Mitr', '900 60px Kanit', '600 40px "Chakra Petch"', '700 15px "Chakra Petch"', '400 40px VT323']) await document.fonts.load(f, 'กขabc');
  render(parseFloat(new URLSearchParams(location.search).get('t') ?? '3'));
  window.READY = true;
  return c;
}
