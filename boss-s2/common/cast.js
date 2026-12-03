// the supporting cast as swappable cards: each state (pose/mood) is pre-cut once, then shown by key
import { A } from './core.js';
export function makeCrit(c, parent, base, states) {
  const g = new c.THREE.Group(); parent.add(g); const m = {};
  for (const [k, o] of Object.entries(states)) { const mesh = c.cutMesh(A.critter({ ...base, ...o })); mesh.visible = false; g.add(mesh); m[k] = mesh; }
  return { g, m, show(k) { for (const kk in m) m[kk].visible = kk === k; } };
}
export const WALK = { w0: { pose: 'walk', ph: 0 }, w1: { pose: 'walk', ph: Math.PI / 2 }, w2: { pose: 'walk', ph: Math.PI }, w3: { pose: 'walk', ph: Math.PI * 1.5 } };
export const walkKey = t => 'w' + (Math.floor(t * 8) % 4);
