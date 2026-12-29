// Collisions against circles and turned boxes, kept in a coarse grid so each query looks at only a few solids.
import { COL, surface } from './world.js';
const G = 8, grid = new Map(), key = (x, z) => Math.floor(x / G) * 1000 + Math.floor(z / G);
export function indexSolids() { grid.clear(); for (const c of COL) { c.c = Math.cos(c.a || 0); c.s = Math.sin(c.a || 0); const r = (c.r ?? Math.hypot(c.hw, c.hd)) + 1.2; for (let x = Math.floor((c.x - r) / G); x <= Math.floor((c.x + r) / G); x++) for (let z = Math.floor((c.z - r) / G); z <= Math.floor((c.z + r) / G); z++) { const k = x * 1000 + z; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(c); } } }
const NONE = [], cell = (x, z) => grid.get(key(x, z)) || NONE;
export const BOUNDS = [-85, 75, -53, 53];
const STEP = .28; // how high a foot may be lifted onto something that can be stood on
// The height under somebody's feet: the ground, the top of a car when they are up there, or the climbing frame.
export function floorAt(x, z, y) { let g = surface(x, z)[0]; for (const c of cell(x, z)) { if (!c.top && !c.dome) continue; const dx = x - c.x, dz = z - c.z, s = surface(c.x, c.z)[0]; if (c.dome) { const d = Math.hypot(dx, dz) / c.r; if (d < 1) g = Math.max(g, s + c.h * Math.sqrt(1 - d * d)); continue; } if (Math.abs(dx * c.c - dz * c.s) < c.hw + .12 && Math.abs(dx * c.s + dz * c.c) < c.hd + .12 && s + c.h <= y + STEP) g = Math.max(g, s + c.h); } return g; }
export function pushOut(p, r, climber) { // slide a round body out of everything it touches; a climber may stand on cars and climb the frame
  let hit = false; for (let k = 0; k < 2; k++) for (const c of cell(p.x, p.z)) { if (p.y - surface(c.x, c.z)[0] > c.h - (climber && c.top ? STEP : 0) || climber && c.dome) continue; const dx = p.x - c.x, dz = p.z - c.z;
    if (c.r !== undefined) { const d = Math.hypot(dx, dz), m = c.r + r; if (d < m) { hit = true; const q = d > 1e-4 ? (m - d) / d : 0; p.x += dx * q || (d > 1e-4 ? 0 : m); p.z += dz * q; } continue; }
    const u = dx * c.c - dz * c.s, v = dx * c.s + dz * c.c, cu = Math.max(-c.hw, Math.min(c.hw, u)), cv = Math.max(-c.hd, Math.min(c.hd, v)); let ou = u - cu, ov = v - cv, d = Math.hypot(ou, ov); if (d >= r) continue; hit = true;
    if (d > 1e-4) { const q = (r - d) / d; ou *= q; ov *= q; } else { const eu = c.hw - Math.abs(u), ev = c.hd - Math.abs(v); if (eu < ev) { ou = Math.sign(u || 1) * (eu + r); ov = 0; } else { ou = 0; ov = Math.sign(v || 1) * (ev + r); } }
    p.x += ou * c.c + ov * c.s; p.z += -ou * c.s + ov * c.c; }
  p.x = Math.max(BOUNDS[0], Math.min(BOUNDS[1], p.x)); p.z = Math.max(BOUNDS[2], Math.min(BOUNDS[3], p.z)); return hit; }
export function solidAt(x, y, z, r = 0) { for (const c of cell(x, z)) { if (y > c.h + (c.h < 3 ? surface(c.x, c.z)[0] : 0)) continue; const dx = x - c.x, dz = z - c.z; if (c.r !== undefined) { if (dx * dx + dz * dz < (c.r + r) ** 2) return true; continue; } if (Math.abs(dx * c.c - dz * c.s) < c.hw + r && Math.abs(dx * c.s + dz * c.c) < c.hd + r) return true; } return false; }
export const free = (x, z, r = .4) => !solidAt(x, .3, z, r) && x > BOUNDS[0] + 1 && x < BOUNDS[1] - 1 && z > BOUNDS[2] + 1 && z < BOUNDS[3] - 1;
export const clear = (a, b, step = .45) => { const d = Math.hypot(b.x - a.x, b.z - a.z), n = Math.ceil(d / step); for (let i = 1; i < n; i++) { const k = i / n; if (solidAt(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.z + (b.z - a.z) * k)) return false; } return true; };
