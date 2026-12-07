// chars.js — the cast of "บอสหมู ซีซั่น 3": บอสหมู (the user's own character), บิต (CRT robot), มิว (the tabby next door), the remote and the portal.
// Local coordinates: origin at the feet, y down. face = 1 looks right (3/4 view), -1 mirrors. Parts follow the style's rules:
// thick boiling outline, flat fill + one hard shadow shape, big white eyes with tiny pupils, parametric mouths.
import { clamp, lerp, hash, vnoise, TAU } from '/core/lib.js';
import { INK, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rr, rect, noodle, quad, dot, text } from './toon.js';

export const PAL = {
  pig: '#f6a5b8', pigS: '#de7f98', snout: '#f48aa4', ear: '#e86f8e',
  suit: '#26305e', suitS: '#19203f', shirt: '#f6f2e8', tie: '#e5383b', gold: '#f2c230', goldS: '#c9951a', shoe: '#1d1a24',
  glass: '#18141f', glassHi: '#6f7a9a',
  bot: '#efe3c2', botS: '#cdbf98', screen: '#20434c', pix: '#c9fbff', metal: '#8f97a6', metalS: '#6d7482', jet1: '#ff9a3c', jet2: '#ffe066',
  cat: '#f29a3a', catS: '#cf752a', stripe: '#b45a1c', cream: '#fbe6c8', creamS: '#e8c9a0', nose: '#e86f8e',
  cardi: '#e7b53c', cardiS: '#c38f20', top: '#fffaf0', skirt: '#2f7f86', skirtS: '#21606a', rim: '#2bb3a8', lens: '#e8fbff',
  mouthIn: '#4a1a2a', tongue: '#e8637a', white: '#ffffff',
  // the portal's colours belong to the portal only
  pRim: '#8a3dff', pRimS: '#5d22c9', pArm1: '#c77dff', pArm2: '#ff4fc8', pCore: '#ffe6fb', pWash: 'rgba(170,80,255,.16)',
};

// —— face parts ——
export function eye(cx, cy, rx, ry, { lid = 0, look = [0, 0], pupil = 4.5, skin = PAL.pig, closed = false, lw = 6, jitter = 0, lower = 0, heart = 0 } = {}) {
  if (closed) { stroke(arc(cx, cy + ry * .15, rx * .8, ry * .45, Math.PI * .1, Math.PI * .9, 14), lw); return; }
  shape(ell(cx, cy, rx, ry, 36), {
    fill: PAL.white, lw, shade: () => {
      const px = cx + look[0] * rx * .55 + jitter, py = cy + look[1] * ry * .5;
      if (heart > 0) { const r = pupil * 2.2 * heart; shape(spline([[px, py + r], [px - r * 1.1, py - r * .1], [px - r * .7, py - r * .9], [px, py - r * .45], [px + r * .7, py - r * .9], [px + r * 1.1, py - r * .1]]), { fill: '#ff4f6d', lw: 3 }); }
      else dot(px, py, pupil);
      if (lid > 0) {
        const yl = cy - ry + lid * 2 * ry;
        fillOnly([[cx - rx * 1.3, cy - ry * 1.4], [cx + rx * 1.3, cy - ry * 1.4], [cx + rx * 1.3, yl], [cx - rx * 1.3, yl + ry * .08]], skin, { boil: .5 });
        stroke([[cx - rx * 1.2, yl + ry * .08], [cx + rx * 1.2, yl]], lw);
      }
      if (lower > 0) { const yb = cy + ry - lower * 2 * ry; fillOnly([[cx - rx * 1.3, yb], [cx + rx * 1.3, yb], [cx + rx * 1.3, cy + ry * 1.4], [cx - rx * 1.3, cy + ry * 1.4]], skin, { boil: .5 }); stroke([[cx - rx * 1.2, yb], [cx + rx * 1.2, yb]], lw * .8); }
    }
  });
}
export function mouth(cx, cy, mw, { o = 0, w = 1, sm = 0, skew = 0, lw = 6, teeth = true, tongue = true } = {}) {
  const hw = mw * w / 2, k = mw * .22, lc = [cx - hw, cy - sm * k + skew * k], rc = [cx + hw, cy - sm * k - skew * k];
  if (o < .07) { stroke(quad(lc, [cx, cy + sm * k * 1.2], rc, 12), lw); return; }
  const h = o * mw * .62;
  const up = quad(lc, [cx, cy - h * .25 + sm * k * .4], rc, 12), dn = quad(rc, [cx, cy + h + sm * k * .6], lc, 14);
  shape([...up, ...dn], {
    fill: PAL.mouthIn, lw, shade: () => {
      if (teeth && o > .22) fillOnly(rect(cx - hw * 1.2, cy - h, hw * 2.4, h * .32 + 6), PAL.white, { boil: .3 });
      if (tongue) fillOnly(ell(cx + hw * .15, cy + h * .95, hw * .6, h * .45, 20), PAL.tongue, { boil: .3 });
    }
  });
}
export function mitt(x, y, ang, r, col, { fist = false, lw = 6 } = {}) {
  push(); translate(x, y); rotate(ang);
  const pts = fist ? spline([[-r * .6, -r * .8], [r * .7, -r * .9], [r * 1.1, -r * .1], [r * .8, r * .8], [-r * .5, r * .9], [-r * .9, 0]])
    : spline([[-r * .5, -r * .85], [r * .6, -r * 1.0], [r * 1.35, -r * .5], [r * 1.25, r * .2], [r * 1.35, r * .7], [r * .6, r * .95], [-r * .6, r * .8], [-r * .95, 0]]);
  shape(pts, { fill: col, lw });
  if (!fist) stroke([[r * .5, -r * .05], [r * 1.2, -r * .05]], lw * .6);
  pop();
}
export const sweat = (x, y, s = 1) => shape(spline([[x, y - 16 * s], [x + 9 * s, y + 4 * s], [x, y + 12 * s], [x - 9 * s, y + 4 * s]]), { fill: '#bfe9ff', lw: 5 });
export function heartShape(x, y, r, col = '#ff4f6d', lw = 6) { shape(spline([[x, y + r], [x - r * 1.1, y - r * .1], [x - r * .75, y - r * .95], [x, y - r * .45], [x + r * .75, y - r * .95], [x + r * 1.1, y - r * .1]]), { fill: col, lw }); }

// —— props ——
// The dimension remote: a battered TV remote, duct tape, one big red button
export function remote(x, y, a = 0, { press = 0, broken = 0, s = 1 } = {}) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(rr(-24, -64, 48, 104, 10), { fill: '#4b4f5c', lw: 6, shade: () => fillOnly(rect(8, -70, 24, 120), '#373a45', { boil: .3 }) });
  shape(ell(0, -38 + press * 3, 16, 14 - press * 4, 22), { fill: broken ? '#6b6b6b' : '#e8392b', lw: 5 });
  for (const [bx, by] of [[-10, -6], [10, -6], [-10, 10], [10, 10]]) shape(ell(bx, by, 6, 5, 10), { fill: '#c9ced8', lw: 3 });
  shape([[-28, 20], [28, 14], [28, 32], [-28, 38]], { fill: '#b8b8b0', lw: 4 });   // duct tape
  if (broken) for (let i = 0; i < 3; i++) stroke(spline([[-6 + i * 6, -60], [-14 + i * 10, -84], [-2 + i * 6, -96]], false), 4, { line: '#ffd23c' });
  pop();
}
// The portal: lumpy violet rim, spiral arms, pale core, sparks and drips; the only thing in the season that glows
export function portal(cx, cy, r, t, { open = 1, sx = .74, spin = 1, wash = true, fizz = 0 } = {}) {
  if (open <= .001) return;
  const R = r * open;
  push(); translate(cx, cy); scale(sx, 1);
  if (wash) { fillOnly(ell(0, 0, R * 1.55, R * 1.45, 48), 'rgba(170,80,255,.13)', { boil: .6 }); fillOnly(ell(0, 0, R * 1.28, R * 1.22, 48), 'rgba(255,79,200,.15)', { boil: .6 }); }
  const rim = [], N = 22;
  for (let i = 0; i < N; i++) { const a = i / N * TAU, k = 1 + .09 * (vnoise(i * 1.7 + t * 3) - .5) * 2 + .05 * Math.sin(a * 5 + t * 6) + fizz * .25 * (hash(i + Math.floor(t * 24)) - .5); rim.push([Math.cos(a) * R * k, Math.sin(a) * R * k]); }
  shape(spline(rim), {
    fill: PAL.pRim, lw: 8, shade: () => {
      fillOnly(ell(0, 0, R * .9, R * .9, 40), PAL.pRimS, { boil: .3 });
      const arms = 5;
      for (let k = 0; k < arms; k++) {
        const p1 = [], p2 = [];
        for (let j = 0; j <= 22; j++) {
          const u = j / 22, q = R * (1 - u) * .95, a = k / arms * TAU + u * 3.6 + t * 2.6 * spin;
          p1.push([Math.cos(a) * q, Math.sin(a) * q]); const a2 = a + .55 * (1 - u * .7); p2.push([Math.cos(a2) * q, Math.sin(a2) * q]);
        }
        fillOnly([...p1, ...p2.reverse()], k % 2 ? PAL.pArm1 : PAL.pArm2, { boil: .4 });
      }
      fillOnly(ell(0, 0, R * .3, R * .3, 24), PAL.pCore, { boil: .5 });
      fillOnly(ell(0, 0, R * .14, R * .14, 16), '#ffffff', { boil: .5 });
    }
  });
  for (let i = 0; i < 12; i++) {
    const a = hash(i) * TAU + t * (1.5 + hash(i + 4) * 2), d = R * (1.05 + .25 * ((t * .8 + hash(i + 9)) % 1));
    dot(Math.cos(a) * d, Math.sin(a) * d, 5 + hash(i + 2) * 4, i % 3 ? '#ff9de6' : '#ffffff');
  }
  if (open > .6) for (let i = 0; i < 3; i++) {
    const u = (t * .9 + i / 3) % 1, x = (-.4 + i * .4) * R, y0 = R * .92;
    shape(spline([[x - 10, y0], [x + 10, y0], [x + 7, y0 + 20 + u * 40], [x, y0 + 32 + u * 50], [x - 7, y0 + 20 + u * 40]]), { fill: PAL.pRim, lw: 6 });
  }
  pop();
}

// —— บอสหมู ——
// P: {x,y,s,face,lean,bob,sq, glasses:'on'|'up'|'off', look, lid, brow(−1 angry..+1 worried), mouth:{o,w,sm}, blink, closed, heart,
//     armR/armL:{h:[dx,dy], bend, fist}, holdR:'remote'|'rose'|'note'|null, press, legL/legR:[dx,dy], blush, sweat, suit, alt (mirror Boss), pj}
export function boss(P) {
  const f = P.face ?? 1, alt = !!P.alt;
  const suit = alt ? '#f4f1ea' : P.pj ? '#9ad0f5' : PAL.suit, suitS = alt ? '#d7d1c4' : P.pj ? '#6fb0dd' : PAL.suitS;
  push(); translate(P.x + (P.jit || 0), P.y + (P.bob || 0)); scale((P.s ?? 1) * f, (P.s ?? 1) * (P.sq ?? 1));
  const legL = P.legL || [0, 0], legR = P.legR || [0, 0];
  for (const [sx, lg] of [[-1, legL], [1, legR]]) {
    const hip = [sx * 42, -120], ank = [sx * 46 + lg[0], -24 + lg[1]];
    shape(noodle(hip, ank, sx * -4, 50, 42), { fill: suit, lw: 7, shade: () => fillOnly(rect(sx > 0 ? 50 : -200, -200, 150, 220), suitS, { boil: .3 }) });
    shape(spline([[ank[0] - 30, ank[1] + 24], [ank[0] - 24, ank[1] - 2], [ank[0] + 14, ank[1] - 4], [ank[0] + 50, ank[1] + 10], [ank[0] + 46, ank[1] + 26]]), { fill: P.pj ? '#ff9ecb' : PAL.shoe, lw: 7 });
  }
  push(); rotate(P.lean ?? 0);
  const shB = [-92, -318], shF = [88, -318];
  const armB = P.armL || { h: [-26, 150], bend: -16 }, armF = P.armR || { h: [26, 150], bend: 16 };
  const drawArm = (sh, arm, hold) => {
    const hp = [sh[0] + arm.h[0], sh[1] + arm.h[1]];
    shape(noodle(sh, hp, arm.bend ?? 0, 50, 42), { fill: suit, lw: 7 });
    const ang = Math.atan2(hp[1] - sh[1], hp[0] - sh[0]);
    shape(ell(hp[0] - Math.cos(ang) * 6, hp[1] - Math.sin(ang) * 6, 20, 20, 16), { fill: PAL.shirt, lw: 5 });
    if (hold === 'remote') { mitt(hp[0], hp[1], ang, 22, PAL.pig, { fist: true }); remote(hp[0] + 6, hp[1] - 30, -.15 + (arm.ra || 0), { press: P.press || 0, broken: P.broken || 0, s: .9 }); return; }
    if (hold === 'rose') { mitt(hp[0], hp[1], ang, 22, PAL.pig, { fist: true }); rose(hp[0] + 4, hp[1] - 10, -.2); return; }
    if (hold === 'note') { mitt(hp[0], hp[1], ang, 22, PAL.pig, { fist: true }); push(); translate(hp[0] + 10, hp[1] - 60); rotate(-.12); shape(rr(-50, -50, 100, 90, 6), { fill: '#fff27a', lw: 6 }); text(P.noteText || 'ชอบนะ', 0, -4, { font: '700 30px Mitr', fill: INK }); pop(); return; }
    if (hold === 'flower') { mitt(hp[0], hp[1], ang, 22, PAL.pig, { fist: true }); return; }
    mitt(hp[0], hp[1], ang, 22, PAL.pig, { fist: arm.fist });
  };
  drawArm(shB, armB, P.holdL);
  // jacket: round belly
  const body = spline([[0, -352], [80, -340], [118, -270], [124, -180], [104, -112], [0, -100], [-104, -112], [-124, -180], [-118, -270], [-80, -340]]);
  shape(body, {
    fill: suit, lw: 7, shade: () => {
      fillOnly(spline([[60, -360], [140, -300], [150, -120], [90, -90], [96, -200]]), suitS, { boil: .4 });
      fillOnly([[-38, -356], [38, -356], [0, -244]], PAL.shirt, { boil: .4 });          // shirt V
      fillOnly(spline([[-9, -340], [9, -340], [14, -270], [0, -248], [-14, -270]]), PAL.tie, { boil: .4 });
    }
  });
  stroke([[-38, -352], [-8, -250], [-10, -112]], 5); stroke([[38, -352], [8, -250]], 5);   // lapels + front edge
  for (const by of [-210, -160]) { dot(-26, by, 7, alt ? '#c9b98a' : PAL.gold); }
  // gold chain + B medallion (mirror Boss: a silver one)
  if (!P.pj) {
    stroke(quad([-62, -346], [0, -250], [62, -346], 12), 7, { line: alt ? '#cfd6df' : PAL.gold });
    shape(ell(0, -246, 24, 24, 20), { fill: alt ? '#cfd6df' : PAL.gold, lw: 5, shade: () => fillOnly(ell(10, -240, 14, 16, 12), alt ? '#a3adb9' : PAL.goldS, { boil: .3 }) });
    text('B', 0, -244, { font: '700 28px Mitr', fill: INK });
  }
  // head
  push(); translate(8, -462); rotate(P.headTilt ?? 0);
  bossHead(P);
  pop();
  drawArm(shF, armF, P.holdR);
  pop();
  if (P.sweat != null) { const u = P.sweat % 1; sweat(150, -560 + u * 40, 1.2); }
  pop();
}
function bossHead(P) {
  const alt = !!P.alt;
  // ears (pointy, flopping a little)
  for (const sx of [-1, 1]) {
    const e = sx < 0 ? [[-70, -86], [-118, -150], [-104, -70]] : [[48, -96], [92, -158], [96, -78]];
    shape(spline(e.map(([x, y]) => [x, y + (P.earFlop || 0) * 10])), { fill: PAL.pig, lw: 7, shade: () => fillOnly(ell(sx < 0 ? -96 : 80, -104, 12, 24, 12), PAL.ear, { boil: .3 }) });
  }
  const HD = spline([[0, -118], [80, -104], [128, -40], [126, 40], [86, 100], [0, 116], [-86, 100], [-126, 40], [-126, -40], [-80, -104]]);
  shape(HD, {
    fill: PAL.pig, lw: 7, shade: () => {
      fillOnly(spline([[-150, 30], [-60, 90], [40, 120], [-40, 140], [-150, 140]]), PAL.pigS, { boil: .4 });
      if (P.blush) for (const bx of [-70, 96]) fillOnly(ell(bx, 36, 26, 14, 16), '#ff6f91', { boil: .3, alpha: .7 * P.blush });
    }
  });
  const look = P.look || [0, 0];
  const gl = P.glasses ?? (alt ? 'off' : 'on');
  // eyes (visible when the glasses are up or off)
  if (gl !== 'on') {
    const lid = P.blink ? 1 : clamp(P.lid ?? .1, 0, 1);
    eye(-20, -30, 34, 38, { lid: P.closed ? 0 : lid, look, closed: P.closed, pupil: 4.5, heart: P.heart || 0 });
    eye(54, -32, 28, 34, { lid: P.closed ? 0 : lid, look, closed: P.closed, pupil: 4, heart: P.heart || 0 });
  }
  // brows: above the eyes, or above the glasses
  const br = P.brow ?? 0, by = gl === 'on' ? -82 : -84;
  for (const [x0, x1] of [[-52, -2], [30, 76]]) {
    const inner = x0 < 0 ? x1 : x0, outer = x0 < 0 ? x0 : x1;
    stroke([[outer, by + br * 6], [inner, by - br * 10 + (br < 0 ? 0 : 0)]], 8);
  }
  if (gl === 'on' || gl === 'up') {
    const gy = gl === 'up' ? -96 : -30;
    push(); if (gl === 'up') { translate(0, 0); rotate(-.06); }
    const lensA = rr(-62, gy - 26, 74, 50, 16), lensB = rr(26, gy - 26, 62, 48, 16);
    stroke([[12, gy - 8], [26, gy - 8]], 8, { line: alt ? '#cfd6df' : PAL.gold });
    for (const L of [lensA, lensB]) shape(L, { fill: PAL.glass, lw: 7, shade: () => fillOnly([[-80, gy - 40], [-40, gy - 40], [-80, gy + 10]], PAL.glassHi, { boil: .3 }) });
    shape(rr(-40, gy - 22, 22, 10, 5), { fill: '#ffffff', stroke: false, boil: .3, alpha: .6 });
    shape(rr(40, gy - 22, 18, 9, 4), { fill: '#ffffff', stroke: false, boil: .3, alpha: .6 });
    pop();
  }
  // snout
  shape(ell(40, 34, 50, 36, 30), { fill: PAL.snout, lw: 7, shade: () => fillOnly(ell(60, 46, 34, 22, 20), PAL.pigS, { boil: .3 }) });
  for (const nx of [24, 58]) shape(ell(nx, 34, 8, 13, 12), { fill: '#8a2a46', lw: 4 });
  const m = P.mouth || {};
  mouth(36, 86, 70, { o: m.o || 0, w: m.w ?? 1, sm: m.sm ?? .25, skew: m.skew || 0, lw: 6 });
}
function rose(x, y, a) {
  push(); translate(x, y); rotate(a);
  stroke([[0, 0], [0, -80]], 7, { line: '#2f8a3a' });
  shape(spline([[0, -50], [26, -64], [10, -46]]), { fill: '#3aa04a', lw: 5 });
  shape(spline([[-26, -96], [-20, -124], [0, -132], [22, -124], [26, -96], [0, -80]]), { fill: '#e5383b', lw: 6, shade: () => fillOnly(spline([[0, -126], [14, -110], [0, -96], [-10, -112]]), '#b5232a', { boil: .3 }) });
  pop();
}

// —— บิต: a floating CRT-TV robot; its screen is its face (and Bit's fact terminal) ——
// P: {x,y,s,face,bob,tilt, mood:'ok'|'worry'|'happy'|'shock'|'blink'|'flat', o (talking), armR/armL:{h,bend}, screenText, jet, look}
export function bit(P, t = 0) {
  const f = P.face ?? 1;
  push(); translate(P.x + (P.jit || 0), P.y + (P.bob ?? Math.sin(t * 3.1) * 8)); scale((P.s ?? 1) * f, P.s ?? 1); rotate(P.tilt || 0);
  // jet flame (12 fps flicker)
  const fl = 1 + .25 * hash(Math.floor(t * 12) * 1.3), jet = P.jet ?? 1;
  if (jet > 0) { shape(spline([[-22, -6], [22, -6], [10, 34 * fl * jet], [0, 54 * fl * jet], [-10, 34 * fl * jet]]), { fill: PAL.jet1, lw: 5, shade: () => fillOnly(spline([[-10, -6], [10, -6], [0, 30 * fl * jet]]), PAL.jet2, { boil: .3 }) }); }
  shape(rr(-30, -30, 60, 28, 6), { fill: PAL.metal, lw: 6 });
  const armB = P.armL || { h: [-40, 40], bend: -20 }, armF = P.armR || { h: [40, 40], bend: 20 };
  const arm = (sh, a) => { const hp = [sh[0] + a.h[0], sh[1] + a.h[1]]; shape(noodle(sh, hp, a.bend ?? 0, 16, 14), { fill: PAL.metal, lw: 5 });
    push(); translate(hp[0], hp[1]); rotate(Math.atan2(a.h[1], a.h[0]) - Math.PI / 2); shape(spline([[-14, -4], [-18, 16], [-6, 22], [-4, 8], [4, 8], [6, 22], [18, 16], [14, -4]]), { fill: PAL.metalS, lw: 5 }); pop(); };
  arm([-96, -110], armB);
  // the TV
  shape(rr(-112, -206, 224, 182, 26), { fill: PAL.bot, lw: 7, shade: () => { fillOnly(rect(60, -220, 80, 210), PAL.botS, { boil: .3 }); for (let i = 0; i < 4; i++) stroke([[70, -70 - i * 14], [96, -70 - i * 14]], 3, { line: '#a99c74' }); } });
  for (const [kx, ky] of [[84, -170], [84, -134]]) shape(ell(kx, ky, 11, 11, 14), { fill: PAL.metalS, lw: 4 });
  const scr = rr(-94, -188, 158, 146, 22);
  shape(scr, { fill: P.screenCol || PAL.screen, lw: 6, shade: () => { botFace(P, t); if (!P.screenText) fillOnly(rr(-80, -180, 40, 14, 7), 'rgba(255,255,255,.22)', { boil: .2 }); } });
  // antenna
  stroke(spline([[-30, -206], [-40, -250], [-20, -276], [-36, -304]], false), 6);
  dot(-36, -304, 10, '#ff4a3a');
  arm([96, -110], armF);
  if (P.sweat != null) sweat(124, -230 + (P.sweat % 1) * 30, 1);
  pop();
}
function botFace(P, t) {
  if (P.screenText) return;   // fact mode: the text is drawn by the shot
  const mood = P.blink ? 'blink' : P.mood || 'ok', cx = -15, cy = -128, lk = P.look || [0, 0], dx = lk[0] * 10, dy = lk[1] * 6;
  const px = (x, y, w, h) => fillOnly(rr(x, y, w, h, 4), PAL.pix, { boil: .15 });
  if (mood === 'blink') { px(cx - 46 + dx, cy - 6, 30, 8); px(cx + 16 + dx, cy - 6, 30, 8); }
  else if (mood === 'happy') { for (const ex of [-34, 30]) { stroke([[cx + ex - 14 + dx, cy + 2], [cx + ex + dx, cy - 14], [cx + ex + 14 + dx, cy + 2]], 9, { line: PAL.pix, boil: .2 }); } }
  else if (mood === 'shock') { for (const ex of [-34, 30]) shape(ell(cx + ex + dx, cy - 8, 20, 24, 16), { fill: null, line: PAL.pix, lw: 8, boil: .2 }); }
  else if (mood === 'heart') { for (const ex of [-34, 30]) heartShape(cx + ex + dx, cy - 8, 16, PAL.pix, 0); }
  else {
    const h = mood === 'flat' ? 10 : 30;
    px(cx - 48 + dx, cy - h / 2 - 8 + dy, 26, h); px(cx + 20 + dx, cy - h / 2 - 8 + dy, 26, h);
    if (mood === 'worry') { stroke([[cx - 52, cy - 40], [cx - 22, cy - 50]], 6, { line: PAL.pix, boil: .2 }); stroke([[cx + 50, cy - 40], [cx + 20, cy - 50]], 6, { line: PAL.pix, boil: .2 }); }
  }
  // pixel mouth: a bar that opens with the voice
  const o = P.o || 0;
  if (mood === 'shock') fillOnly(rr(cx - 12, cy + 26, 24, 22 + o * 10, 8), PAL.pix, { boil: .15 });
  else if (o > .08) fillOnly(rr(cx - 26, cy + 30 - o * 8, 52, 8 + o * 18, 5), PAL.pix, { boil: .15 });
  else if (mood === 'happy') stroke(quad([cx - 24, cy + 30], [cx, cy + 46], [cx + 24, cy + 30], 8), 6, { line: PAL.pix, boil: .2 });
  else fillOnly(rr(cx - 22, cy + 34, 44, 7, 3), PAL.pix, { boil: .15 });
}

// —— มิว: the tabby next door, round teal glasses, mustard cardigan ——
export function miw(P, t = 0) {
  const f = P.face ?? 1;
  push(); translate(P.x, P.y + (P.bob || 0)); scale((P.s ?? 1) * f, (P.s ?? 1) * (P.sq ?? 1));
  // tail
  const tw = Math.sin(t * 2.2) * 14;
  shape(noodle([-60, -130], [-150 + tw, -300], 70, 30, 22), { fill: PAL.cat, lw: 7, shade: () => { for (let k = 0; k < 4; k++) fillOnly(rect(-200, -290 + k * 40, 160, 12), PAL.stripe, { boil: .3 }); } });
  // legs
  for (const sx of [-1, 1]) { const hip = [sx * 28, -100], ank = [sx * 30, -20]; shape(noodle(hip, ank, 0, 30, 28), { fill: PAL.cat, lw: 6 });
    shape(spline([[sx * 30 - 24, 4], [sx * 30 - 20, -18], [sx * 30 + 12, -20], [sx * 30 + 34, -6], [sx * 30 + 30, 6]]), { fill: '#8b3f2a', lw: 6 }); }
  // skirt
  shape(spline([[-60, -200], [60, -200], [92, -92], [0, -80], [-92, -92]]), { fill: PAL.skirt, lw: 7, shade: () => fillOnly(spline([[30, -210], [100, -100], [40, -70], [20, -150]]), PAL.skirtS, { boil: .3 }) });
  push(); rotate(P.lean ?? 0);
  const armB = P.armL || { h: [-20, 110], bend: -14 }, armF = P.armR || { h: [20, 110], bend: 14 };
  const arm = (sh, a) => { const hp = [sh[0] + a.h[0], sh[1] + a.h[1]]; shape(noodle(sh, hp, a.bend ?? 0, 34, 30), { fill: PAL.cardi, lw: 6 });
    mitt(hp[0], hp[1], Math.atan2(hp[1] - sh[1], hp[0] - sh[0]), 16, PAL.cream, { fist: a.fist }); if (a.hold === 'flower') flowerPot(hp[0] + 8, hp[1] - 6, .55, t); if (a.hold === 'note') { push(); translate(hp[0] + 6, hp[1] - 56); rotate(-.08); shape(rr(-50, -50, 100, 90, 6), { fill: '#fff27a', lw: 6 }); text(P.noteText || 'ชอบนะ', 0, -4, { font: '700 30px Mitr', fill: '#c4302b' }); pop(); } };
  arm([-62, -300], armB);
  // cardigan + top
  shape(spline([[0, -330], [62, -312], [80, -240], [76, -170], [0, -160], [-76, -170], [-80, -240], [-62, -312]]), {
    fill: PAL.cardi, lw: 7, shade: () => { fillOnly([[-24, -334], [24, -334], [16, -170], [-16, -170]], PAL.top, { boil: .3 }); fillOnly(spline([[40, -330], [96, -250], [90, -160], [50, -160]]), PAL.cardiS, { boil: .3 }); }
  });
  for (const by of [-280, -240, -200]) dot(28, by, 5, '#8b5a14');
  push(); translate(4, -414); rotate(P.headTilt ?? 0);
  miwHead(P, t);
  pop();
  arm([60, -300], armF);
  pop();
  if (P.hearts) for (let i = 0; i < 3; i++) { const u = (t * .7 + i / 3) % 1; heartShape(-60 + i * 60, -560 - u * 120, 16 * (1 - u * .4), '#ff4f6d', 5); }
  pop();
}
function miwHead(P, t) {
  for (const sx of [-1, 1]) shape(spline([[sx * 40, -70], [sx * 86, -128], [sx * 96, -40]]), { fill: PAL.cat, lw: 7, shade: () => fillOnly(spline([[sx * 56, -66], [sx * 82, -108], [sx * 86, -52]]), '#f7a6b8', { boil: .3 }) });
  shape(spline([[0, -94], [70, -80], [104, -20], [96, 44], [56, 84], [0, 94], [-56, 84], [-96, 44], [-104, -20], [-70, -80]]), {
    fill: PAL.cat, lw: 7, shade: () => {
      for (const [x, y, a] of [[-14, -84, .1], [14, -84, -.1], [0, -78, 0]]) fillOnly(rr(x - 6, y, 12, 26, 6), PAL.stripe, { boil: .3 });
      for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) fillOnly(rr(sx * 82 - 20, -10 + k * 18, 40, 8, 4), PAL.stripe, { boil: .3 });
      fillOnly(spline([[-56, 30], [0, 10], [56, 30], [40, 84], [0, 96], [-40, 84]]), PAL.cream, { boil: .3 });
      if (P.blush) for (const bx of [-58, 58]) fillOnly(ell(bx, 34, 20, 11, 14), '#ff6f91', { boil: .3, alpha: .75 * P.blush });
    }
  });
  // fringe curl
  stroke(spline([[-6, -94], [-18, -116], [4, -126], [14, -110], [2, -104]], false), 6);
  const look = P.look || [0, 0], lid = P.blink ? 1 : (P.lid ?? .05);
  for (const ex of [-36, 36]) eye(ex, -14, 25, 28, { lid: P.closed ? 0 : lid, look, closed: P.closed, pupil: 4.2, skin: PAL.cat, lw: 5, heart: P.heart || 0 });
  for (const ex of [-36, 36]) shape(ell(ex, -14, 34, 34, 28), { fill: null, line: PAL.rim, lw: 8 });
  stroke([[-2, -16], [2, -16]], 8, { line: PAL.rim });
  const br = P.brow ?? 0;
  stroke([[-58, -58 + br * 4], [-20, -62 - br * 8]], 6); stroke([[58, -58 + br * 4], [20, -62 - br * 8]], 6);
  shape([[-9, 30], [9, 30], [0, 40]], { fill: PAL.nose, lw: 4 });
  for (const sx of [-1, 1]) for (const k of [0, 1]) stroke([[sx * 46, 40 + k * 12], [sx * 96, 32 + k * 20]], 3);
  const m = P.mouth || {};
  if ((m.o || 0) < .07 && !(m.sm < 0)) { stroke(quad([-16, 46], [-8, 56], [0, 46], 8), 5); stroke(quad([0, 46], [8, 56], [16, 46], 8), 5); }
  else mouth(0, 52, 44, { o: m.o || 0, w: m.w ?? 1, sm: m.sm ?? .4, lw: 5, teeth: false });
}
// a creature-flower in a pot (EP1), with teeth when bite > 0
export function flowerPot(x, y, s, t, { bite = 0, look = [0, 0], eyes = 1 } = {}) {
  push(); translate(x, y); scale(s);
  shape([[-50, -70], [50, -70], [38, 0], [-38, 0]], { fill: '#c9643a', lw: 6, shade: () => fillOnly(rect(10, -80, 50, 90), '#a64e2a', { boil: .3 }) });
  shape(rr(-58, -88, 116, 22, 6), { fill: '#d97a4a', lw: 6 });
  stroke(spline([[0, -88], [-10, -150], [8, -210]], false), 9, { line: '#2f8a3a' });
  shape(spline([[0, -130], [-50, -150], [-20, -120]]), { fill: '#3aa04a', lw: 5 });
  const sw = Math.sin(t * 2.5) * 6;
  push(); translate(8 + sw, -250);
  for (let k = 0; k < 7; k++) { const a = k / 7 * TAU + t * .4; push(); rotate(a); shape(spline([[0, -24], [26, -66], [0, -92], [-26, -66]]), { fill: k % 2 ? '#ff5a4e' : '#ffa23a', lw: 6 }); pop(); }
  shape(ell(0, 0, 44, 44, 30), { fill: '#ffd23c', lw: 6 });
  if (eyes) for (const ex of [-16, 16]) eye(ex, -10, 10, 12, { look, pupil: 3, skin: '#ffd23c', lw: 4 });
  if (bite > 0) { const o = bite; shape([[-26, 10], [26, 10], [20, 10 + 30 * o], [-20, 10 + 30 * o]], { fill: PAL.mouthIn, lw: 5, shade: () => { for (let k = 0; k < 4; k++) fillOnly([[-24 + k * 13, 10], [-12 + k * 13, 10], [-18 + k * 13, 24]], '#fff', { boil: .2 }); } }); }
  else stroke(quad([-12, 14], [0, 22], [12, 14], 8), 4);
  pop();
  pop();
}
