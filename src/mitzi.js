// Mitzi, seen from afar: now and then she dashes across the view, always faster than anyone can run.
import { T, V, M, add, group, ball, caps, tor, tube } from './kit.js';
import { makeCat } from './characters.js';
import { bakeRig } from './bake.js';
import { surface } from './world.js';
import { free, clear } from './physics.js';
import { sfx } from './audio.js';
import { t } from './text.js';
const R = Math.random;
function runner() { const root = new T.Group(), b = group(root, [0, .3, 0]), o = M('#f59a3c', .75), w = M('#fff6e8', .8), d = M('#d4711f', .75), head = makeCat().head; add(b, caps(.125, .3), o, [0, 0, 0], [Math.PI / 2, 0, 0]); add(b, caps(.085, .24), w, [0, -.055, .02], [Math.PI / 2, 0, 0]); for (const z of [-.14, -.03, .08]) add(b, tor(.118, .018, Math.PI), d, [0, .012, z]); head.position.set(0, .15, .3); b.add(head); add(b, tor(.09, .02), M('#19a7a0', .5), [0, .07, .25], [.5, 0, 0]);
  const tail = group(b, [0, .05, -.26]); add(tail, tube([[0, 0, 0], [0, .06, -.14], [0, .2, -.24], [0, .32, -.24]], .032, 12), o); add(tail, ball(.045, 10), w, [0, .34, -.24]);
  const legs = [[-.08, .17], [.08, .17], [-.08, -.17], [.08, -.17]].map(([x, z]) => { const l = group(b, [x, -.05, z]); add(l, caps(.036, .15), o, [0, -.1, 0]); add(l, ball(.044, 10), w, [0, -.2, .02], [0, 0, 0], [1, .75, 1.25]); return l; }); bakeRig(root, [root, b, head, tail, ...legs]); return { root, b, head, tail, legs }; }
export const FASTEST = 11; // the hero runs 7.4 at best
export class Mitzi {
  constructor(g) { this.g = g; this.k = runner(); this.root = this.k.root; this.root.visible = false; this.root.scale.setScalar(1.15); g.scene.add(this.root); this.reset(); }
  reset() { this.run = null; this.wait = 14 + R() * 10; this.seen = 0; if (this.root) this.root.visible = false; }
  // A straight dash in front of a player: it starts and ends out of the picture or behind something, and nothing stands in the way.
  plan(p) { const c = p.cam, half = Math.atan(Math.tan(c.fov * Math.PI / 360) * c.aspect) + .06, h = p.hero.pos, eye = c.position, out = (x, z, y) => { const a = Math.atan2(x - eye.x, z - eye.z) - p.yaw, off = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); return off > half || !clear({ x: eye.x, y: eye.y, z: eye.z }, { x, y: y + .3, z }); };
    for (let n = 0; n < 50; n++) { const a = p.yaw + (R() - .5) * half * 1.1, D = 7 + R() * 13, x = h.x + Math.sin(a) * D, z = h.z + Math.cos(a) * D, dir = p.yaw + (R() < .5 ? 1 : -1) * (Math.PI / 2 + (R() - .5) * 1.5), sx = Math.sin(dir), sz = Math.cos(dir), ok = (u) => { const X = x + sx * u, Z = z + sz * u, s = surface(X, Z); return free(X, Z, .28) && !s[1]; };
      if (!ok(0) || out(x, z, surface(x, z)[0])) continue; const ends = [-1, 1].map(k => { let gone = 0; for (let u = .5; u < 24; u += .5) { if (!ok(u * k)) return gone ? u - .5 : null; const X = x + sx * u * k, Z = z + sz * u * k; if (out(X, Z, surface(X, Z)[0])) { if ((gone += .5) >= 1.5) return u; } else gone = 0; } return null; }); if (ends[0] == null || ends[1] == null || ends[0] + ends[1] < 6) continue;
      let near = 99; for (let u = -ends[0]; u < ends[1]; u += .5) near = Math.min(near, this.g.gap(x + sx * u, z + sz * u)); if (near < 4) continue; return { x: x - sx * ends[0], z: z - sz * ends[0], sx, sz, dir, L: ends[0] + ends[1], s: 0, ph: 0 }; } return null; }
  step(dt) { const g = this.g, k = this.k, r = this.run; if (!r) { if ((this.wait -= dt) > 0 || g.ch?.p.boss) return; const p = g.P[Math.floor(R() * g.P.length)]; const q = this.run = this.plan(p); if (!q) { this.wait = .8; return; } this.root.visible = true; if (g.gap(q.x, q.z) < 40) sfx.meow(); if (this.seen++ < 3) g.ui.toast(t('mitzi'), 1800, true); return; }
    const x = r.x + r.sx * r.s, z = r.z + r.sz * r.s, chased = g.gap(x, z) < 4.5, v = FASTEST + (chased ? 4 : 0); r.s += v * dt; r.ph += v * dt * 2.1; if (r.s >= r.L) { this.root.visible = false; this.run = null; this.wait = 25 + R() * 30; return; }
    const y = surface(x, z)[0], c = Math.sin(r.ph); this.root.position.set(x, y + Math.max(0, c) * .16, z); this.root.rotation.y = r.dir; k.b.rotation.x = -Math.cos(r.ph) * .16; k.head.rotation.x = Math.cos(r.ph) * .14; k.tail.rotation.x = .3 + c * .3; k.legs.forEach((l, i) => { l.rotation.x = i < 2 ? -Math.sin(r.ph + .5 + i * .35) * 1.05 : Math.sin(r.ph + i * .35) * 1.05; }); }
}
