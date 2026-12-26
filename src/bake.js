// Merge many small meshes into few: solid colours become vertex colours, textured parts merge per texture.
import { T, toon } from './kit.js';
export const BAKED = toon({ bake: true });
let SNOWED = null; const snowy = new Map(); // the world's materials in winter: the same ones, with snow lying on top
const withSnow = (m) => { if (!snowy.has(m)) snowy.set(m, toon({ map: m.map, side: m.side, roughness: .8, snow: true })); return snowy.get(m); };
const solid = (m) => m.isMeshToonMaterial && !m.map && !m.transparent;
export function merge(meshes, inv, uv, tint) {
  let nv = 0, ni = 0; for (const m of meshes) { const g = m.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = uv ? null : new Float32Array(nv * 3), A = uv ? null : new Float32Array(nv * 2), U = uv ? new Float32Array(nv * 2) : null, I = new Uint32Array(ni);
  let v = 0, i = 0; const mat = new T.Matrix4(), nm = new T.Matrix3(), p = new T.Vector3(), c = new T.Color();
  for (const m of meshes) { const g = m.geometry, a = g.attributes, n = a.position.count; mat.multiplyMatrices(inv, m.matrixWorld); nm.getNormalMatrix(mat); c.copy(m.material.color); tint?.(c); const d = m.material.userData;
    for (let k = 0; k < n; k++) { p.fromBufferAttribute(a.position, k).applyMatrix4(mat).toArray(P, (v + k) * 3); p.fromBufferAttribute(a.normal, k).applyMatrix3(nm).normalize().toArray(N, (v + k) * 3);
      if (uv) { U[(v + k) * 2] = a.uv.getX(k); U[(v + k) * 2 + 1] = a.uv.getY(k); } else { if (a.tint) { C[(v + k) * 3] = c.r * a.tint.getX(k); C[(v + k) * 3 + 1] = c.g * a.tint.getY(k); C[(v + k) * 3 + 2] = c.b * a.tint.getZ(k); } else c.toArray(C, (v + k) * 3); A[(v + k) * 2] = d.gloss; A[(v + k) * 2 + 1] = d.glow; } }
    if (g.index) for (let k = 0; k < g.index.count; k++) I[i++] = g.index.getX(k) + v; else for (let k = 0; k < n; k++) I[i++] = k + v; v += n; }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.BufferAttribute(P, 3)); o.setAttribute('normal', new T.BufferAttribute(N, 3));
  if (uv) o.setAttribute('uv', new T.BufferAttribute(U, 2)); else { o.setAttribute('color', new T.BufferAttribute(C, 3)); o.setAttribute('aux', new T.BufferAttribute(A, 2)); }
  o.setIndex(new T.BufferAttribute(I, 1)); o.computeBoundingSphere(); return o;
}
const put = (parent, geo, mat, cast) => { const m = new T.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };
// Bake each rigid joint of a figure (or a single prop) in place. skip = meshes that must stay separate.
export function bakeRig(root, joints = [root], { skip = [], opaque = false } = {}) {
  root.updateMatrixWorld(true); const J = new Set(joints);
  for (const j of joints) { const take = [], rec = (o) => { for (const c of o.children) { if (J.has(c)) continue; if (c.isMesh && !skip.includes(c.material) && !skip.includes(c)) take.push(c); rec(c); } }; if (j.isMesh) continue; rec(j);
    const by = new Map(); for (const m of take) { const key = solid(m.material) || (opaque && !m.material.map) ? BAKED : m.material; if (!by.has(key)) by.set(key, []); by.get(key).push(m); }
    const inv = j.matrixWorld.clone().invert(); for (const [mat, l] of by) { if (mat !== BAKED && l.length < 2) continue; const g = merge(l, inv, mat !== BAKED), tr = mat.transparent; l.forEach(m => { m.removeFromParent(); m.geometry.dispose(); }); put(j, g, mat, !tr); } }
  return root;
}
// Bake the static world into square chunks so off-screen parts are skipped.
export function bakeWorld(w, size = 28, tint = null) { const solidMat = tint ? SNOWED ??= toon({ bake: true, snow: true }) : BAKED;
  w.updateMatrixWorld(true); const by = new Map(), out = new T.Group(), I = new T.Matrix4(), b = new T.Box3(), c = new T.Vector3();
  w.traverse(m => { if (!m.isMesh) return; b.setFromObject(m).getCenter(c); const big = b.max.x - b.min.x > 60, flat = !m.castShadow, mat = solid(m.material) ? solidMat : tint && m.material.isMeshToonMaterial && m.material.map && !m.material.transparent && !m.userData.ice ? withSnow(m.material) : m.material, k = (big ? 'big' : Math.floor(c.x / size) + ',' + Math.floor(c.z / size)) + '|' + flat + '|' + mat.uuid; if (!by.has(k)) by.set(k, { mat, flat, l: [] }); by.get(k).l.push(m); });
  for (const { mat, flat, l } of by.values()) { const m = put(out, merge(l, I, mat !== solidMat, tint), mat, !flat); m.matrixAutoUpdate = false; } return out;
}
export const stats = (o) => { let tris = 0, draws = 0; o.traverse(m => { if (m.isMesh) { draws++; tris += (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3; } }); return { draws, tris: Math.round(tris) }; };
