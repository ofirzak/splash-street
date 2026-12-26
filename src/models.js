// Models made in Blender (or any program that exports .glb). They are listed in game/models/models.json; game/models/README.md explains the list.
// Each one is redrawn with the game's own material, so it gets the same ink lines, hatching and winter snow as the rest of the street.
import { T, V, M, toon } from './kit.js';
export const SWAPS = ['car', 'tree', 'lamp', 'hydrant', 'snowpile', 'ducky', 'pump', 'shower', 'whale'];
const DIR = 'models/', store = []; // [{ spec, root, size }]
const known = new Map(); // glTF material -> game material
function paint(m, uv) {
  const k = m.uuid + !!(uv && m.map); if (known.has(k)) return known.get(k);
  const clear = m.transparent && m.opacity < .98, glow = m.emissive && m.emissive.r + m.emissive.g + m.emissive.b > .05, extra = { ...(clear ? { transparent: true, opacity: m.opacity, depthWrite: false } : {}), ...(glow ? { emissive: '#' + m.emissive.getHexString(), emissiveIntensity: Math.min(1, m.emissiveIntensity ?? 1) * .6 } : {}) }, rough = m.roughness ?? .7;
  const o = uv && m.map ? toon({ map: m.map, color: m.color, side: 2, roughness: rough, ...extra }) : M('#' + (m.color ?? new T.Color('#ccc')).getHexString(), rough, extra); known.set(k, o); return o;
}
// Turn a loaded scene into plain meshes standing on the ground at the origin, in metres.
export function tidy(scene, height) {
  scene.updateMatrixWorld(true); const root = new T.Group(), p = V(0, 0, 0), box = new T.Box3();
  scene.traverse(m => { if (!m.isMesh) return; const src = m.geometry, n = src.attributes.position.count, g = new T.BufferGeometry(), P = new Float32Array(n * 3), moved = m.isSkinnedMesh || src.morphAttributes.position?.length;
    for (let i = 0; i < n; i++) { m.getVertexPosition(i, p).applyMatrix4(m.matrixWorld).toArray(P, i * 3); box.expandByPoint(p); } g.setAttribute('position', new T.BufferAttribute(P, 3)); if (src.index) g.setIndex(Array.from(src.index.array)); const uv = src.attributes.uv; if (uv) g.setAttribute('uv', uv); if (src.attributes.color) g.setAttribute('tint', src.attributes.color);
    if (src.attributes.normal && !moved) { const N = new Float32Array(n * 3), q = new T.Matrix3().getNormalMatrix(m.matrixWorld); for (let i = 0; i < n; i++) p.fromBufferAttribute(src.attributes.normal, i).applyMatrix3(q).normalize().toArray(N, i * 3); g.setAttribute('normal', new T.BufferAttribute(N, 3)); } else g.computeVertexNormals();
    const o = new T.Mesh(g, paint(m.material, uv)); o.castShadow = !o.material.transparent; o.receiveShadow = true; root.add(o); });
  if (box.isEmpty()) throw new Error('the file has no meshes'); const c = box.getCenter(V(0, 0, 0)), s = box.getSize(V(0, 0, 0)), k = height ? height / s.y : 1;
  for (const o of root.children) o.geometry.translate(-c.x, -box.min.y, -c.z).scale(k, k, k); return { root, size: s.multiplyScalar(k) };
}
const copy = (e) => { const g = new T.Group(); for (const m of e.root.children) { const o = new T.Mesh(m.geometry.clone(), m.material); o.castShadow = m.castShadow; o.receiveShadow = true; g.add(o); } return g; };
const fits = (e, winter) => !e.spec.season || e.spec.season === (winter ? 'winter' : 'summer');
// A copy of the model that stands in for one of the game's own things, or null. fit = [axis, metres] of the thing it replaces.
export function swap(kind, winter, fit) { const e = store.find(e => e.spec.replace === kind && fits(e, winter)); if (!e) return null; const g = copy(e), k = e.spec.height || !fit ? 1 : fit[1] / e.size[fit[0]]; if (k !== 1) g.children.forEach(m => m.geometry.scale(k, k, k)); return g; }
// A hand-held launcher keeps its grip and its muzzle; only its looks change.
export function toy(kind, own, winter) { const t = own[kind](); if (!store.some(e => e.spec.replace === kind && fits(e, winter))) return t; const b = new T.Box3().setFromObject(t.root), c = b.getCenter(V(0, 0, 0)), g = swap(kind, winter, ['z', b.max.z - b.min.z]), n = new T.Box3().setFromObject(g).getCenter(V(0, 0, 0)); g.children.forEach(m => m.geometry.translate(c.x - n.x, c.y - n.y, c.z - n.z)); return { ...t, root: g }; }
// Everything that has a place of its own in the street: [{ group, x, z, turn, half: [w, d], h, solid }]
export const placed = (winter) => store.filter(e => e.spec.at && fits(e, winter)).flatMap(e => e.spec.at.map(([x, z, deg = 0]) => ({ group: copy(e), x, z, turn: deg * Math.PI / 180, half: [e.size.x / 2, e.size.z / 2], h: e.size.y, solid: e.spec.solid !== false })));
// Read the list and every file in it. A file that cannot be read is skipped with a message in the console: the game always starts.
export async function loadModels(dir = DIR) {
  store.length = 0; let list; try { const r = await fetch(dir + 'models.json'); if (!r.ok) return []; list = (await r.json()).models ?? []; } catch (e) { console.warn('models.json could not be read:', e.message); return []; }
  if (!list.length) return []; const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
  const got = await Promise.all(list.map(async spec => { try {
    if (spec.replace && !SWAPS.includes(spec.replace)) throw new Error(`"replace" must be one of ${SWAPS.join(', ')}`); if (!spec.replace && !spec.at) throw new Error('needs "at" or "replace"');
    const r = await fetch(dir + spec.file); if (!r.ok) throw new Error('file not found'); const data = spec.file.endsWith('.json') ? Uint8Array.from(atob((await r.json()).glb), c => c.charCodeAt(0)).buffer : await r.arrayBuffer(), loader = new GLTFLoader(); // `npm run build` packs .glb as .json, because some hosts refuse .glb files
    // Pictures inside the file must load as <img>: some pages that host the game refuse the other way. The loader picks when parse() starts.
    const keep = globalThis.createImageBitmap; let done; try { globalThis.createImageBitmap = undefined; done = loader.parseAsync(data, dir); } finally { globalThis.createImageBitmap = keep; }
    return { spec, ...tidy((await done).scene, spec.height) }; } catch (e) { console.warn(`Model ${spec.file} was skipped: ${e.message}`); return null; } }));
  store.push(...got.filter(Boolean)); return store;
}
