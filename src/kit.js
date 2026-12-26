// Shared helpers: materials, primitives, text textures, two-bone IK.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { T };
// Q.k scales mesh detail, Q.tex scales big canvases. The game lowers both; the design board keeps 1.
export const Q = { k: 1, tex: 1 };
const seg = (s, r) => Math.max(6, Math.round(s * Q.k * (Q.k < 1 && r < .09 ? .7 : 1)));
export const V = (x, y, z) => new T.Vector3(x, y, z);
// ---- rough cel look: brushy terminator, pencil hatching, paint grain, cel highlight ----
export const uHatch = { value: 1 };
// one small tiling noise texture (R 32, G 64, B 128 cells, A white) drives brush, hatch and ink wobble
export const uNoise = { value: (() => {
  const N = 256, d = new Uint8Array(N * N * 4), oct = (n, s) => { let q = s; const g = Float32Array.from({ length: n * n }, () => (q = (q * 16807) % 2147483647) / 2147483647), f = t => t * t * (3 - 2 * t); return (x, y) => { const X = x / N * n, Y = y / N * n, a = X | 0, b = Y | 0, u = f(X - a), v = f(Y - b), G = (i, j) => g[(j % n) * n + i % n]; return (G(a, b) * (1 - u) + G(a + 1, b) * u) * (1 - v) + (G(a, b + 1) * (1 - u) + G(a + 1, b + 1) * u) * v; }; };
  const o = [oct(32, 11), oct(64, 23), oct(128, 37), oct(256, 53)]; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) for (let c = 0; c < 4; c++) d[(y * N + x) * 4 + c] = o[c](x, y) * 255;
  const t = new T.DataTexture(d, N, N); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t; })() };
// `bake: true` reads colour, gloss and glow per vertex, so a whole house or limb is a single draw call
// `snow: true` whitens everything that faces the sky (only for geometry baked in world space)
export function toon({ roughness = .7, emissiveIntensity, emissive, metalness, bake, snow, ...o } = {}) {
  const m = new T.MeshToonMaterial({ ...o, ...(bake ? { vertexColors: true, side: 2 } : {}), ...(emissive ? { emissive, emissiveIntensity } : {}) }), gloss = roughness < .42, clear = !!o.transparent;
  m.userData = { gloss: gloss ? 1 : 0, glow: emissive ? (emissiveIntensity ?? 1) : 0 };
  m.onBeforeCompile = (s) => {
    s.uniforms.uHatch = uHatch; s.uniforms.uNoise = uNoise;
    s.vertexShader = s.vertexShader.replace('void main() {', (bake ? 'attribute vec2 aux;varying vec2 vAux;' : '') + (snow ? 'varying float vUp;' : '') + 'varying vec3 vObj;varying float vDist;void main() {' + (bake ? 'vAux=aux;' : '') + (snow ? 'vUp=normal.y;' : ''))
      .replace('#include <project_vertex>', '#include <project_vertex>\nvObj=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));vDist=-mvPosition.z;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nlayout(location=1) out highp vec4 gInk;varying vec3 vObj;varying float vDist;uniform float uHatch;uniform sampler2D uNoise;vec4 gA,gB;float gF;' + (bake ? 'varying vec2 vAux;' : '') + (snow ? 'varying float vUp;' : ''))
      .replace('#include <gradientmap_pars_fragment>', `vec3 getGradientIrradiance(vec3 normal, vec3 L){
        float d=dot(normal,L)+(gA.r-.5)*.17+(gB.g-.5)*.22*gF; float v=smoothstep(.10,.13,d);
        vec2 q=gl_FragCoord.xy/uHatch; vec4 k=texture2D(uNoise,q*.0011); float ln=abs(fract((q.x+q.y*.8+k.r*7.)/8.)-.5)*2.;
        float hat=smoothstep(.40,.62,ln+(k.b-.5)*.5), band=smoothstep(-.34,-.1,d); return vec3(mix(mix(.12,.12+.3*hat,band*gF),1.,v)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        { vec2 q=vObj.xy+vObj.z*vec2(.73,.61); gF=clamp(1.6-vDist*.055,0.,1.); gA=texture2D(uNoise,q*.2); gB=texture2D(uNoise,q*vec2(.75,.16)+.37);
          diffuseColor.rgb*=1.+(texture2D(uNoise,q*.05).r-.5)*.17+((gB.g-.5)*.15+(gA.b-.5)*.1)*gF;${snow ? '\nfloat up=gl_FrontFacing?vUp:-vUp; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.94,1.)*(1.+(gA.r-.5)*.08),smoothstep(.44,.56,up+(texture2D(uNoise,q*.13).r-.5)*.42)*smoothstep(.1,.2,vObj.y));' : ''} }`)
      .replace('#include <opaque_fragment>', `${bake ? 'outgoingLight+=diffuseColor.rgb*vAux.y;' : ''}
        #if NUM_DIR_LIGHTS > 0
        { vec3 hv=normalize(directionalLights[0].direction+normalize(vViewPosition)); float sp=dot(normalize(normal),hv)+(gA.g-.5)*.018; outgoingLight+=vec3(.62*${bake ? 'vAux.x' : gloss ? '1.' : '0.'})*smoothstep(.972,.976,sp); }
        #endif\n#include <opaque_fragment>\ngInk=${clear ? 'vec4(0.)' : 'vec4(normalize(normal),vDist)'};`);
  };
  m.customProgramCacheKey = () => 'toon' + (bake ? 'b' : gloss) + clear + (snow ? 's' : ''); return m;
}
const cache = new Map();
export function M(color, rough = 0.62, extra = {}) {
  const k = color + '|' + rough + JSON.stringify(extra);
  if (!cache.has(k)) cache.set(k, toon({ color, roughness: rough, ...extra }));
  return cache.get(k);
}
export const glass = (color, opacity = 0.45) => M(color, 0.08, { transparent: true, opacity, depthWrite: false });
export function add(parent, geo, mat, p = [0, 0, 0], r = [0, 0, 0], s = 1, flat = 0) { // flat = ground decal: no ink, no shadow
  const m = new T.Mesh(geo, typeof mat === 'string' ? M(mat) : mat);
  m.position.set(...p); m.rotation.set(...r);
  Array.isArray(s) ? m.scale.set(...s) : m.scale.setScalar(s);
  m.castShadow = !m.material.transparent && !flat; if (flat) m.userData.noInk = true; m.receiveShadow = true;
  parent.add(m); return m;
}
export const group = (parent, p = [0, 0, 0], r = [0, 0, 0]) => {
  const g = new T.Group(); g.position.set(...p); g.rotation.set(...r); parent?.add(g); return g;
};
export const ball = (r, s = 28) => new T.SphereGeometry(r, seg(s, r), Math.max(5, Math.round(seg(s, r) * .7)));
export const caps = (r, l) => new T.CapsuleGeometry(r, l, Q.k < 1 ? 4 : 8, seg(20, r));
export const cyl = (a, b, h, s = 28, open = false) => new T.CylinderGeometry(a, b, h, s < 9 ? s : seg(s, Math.max(a, b)), 1, open);
export const cone = (r, h, s = 24) => new T.ConeGeometry(r, h, s < 9 ? s : seg(s, r));
export const tor = (R, r, arc = Math.PI * 2) => new T.TorusGeometry(R, r, Math.max(6, Math.round(14 * Q.k)), Math.max(12, Math.round(40 * Q.k)), arc);
export const rbox = (x, y, z, r = 0.04) => Q.k < .7 && Math.min(x, y, z) < .16 ? new T.BoxGeometry(x, y, z) : new RoundedBoxGeometry(x, y, z, Q.k < .7 ? 1 : Q.k < 1 ? 2 : 3, Math.min(r, x / 2.01, y / 2.01, z / 2.01));
export const lathe = (pts, s = 40) => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), Math.max(10, Math.round(s * Q.k)));
export const tube = (pts, r, n = 40) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V(...p))), Math.max(5, Math.round(n * Q.k)), r, Math.max(6, Math.round(12 * Q.k)));
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'), k = w >= 1024 ? Q.tex : 1; c.width = w * k; c.height = h * k;
  const x = c.getContext('2d'); x.scale(k, k); draw(x, w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
}
const tcache = new Map();
export const texMat = (t, rough = 0.7, extra = {}) => { const k = t.uuid + rough + JSON.stringify(extra); if (!tcache.has(k)) tcache.set(k, toon({ map: t, roughness: rough, ...extra })); return tcache.get(k); };
export const textTex = (str, { w = 256, h = 256, fg = '#17324d', bg = null, font = 'Andika', size = 0.8, weight = 700 } = {}) =>
  canvasTex(w, h, (c) => {
    if (bg) { c.fillStyle = bg; c.fillRect(0, 0, w, h); }
    let px = h * size; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    const set = () => (c.font = `${weight} ${px}px ${font}, Fredoka, Rubik, sans-serif`);
    set(); while (c.measureText(str).width > w * 0.9) { px *= 0.94; set(); }
    const m = c.measureText(str);
    c.fillStyle = fg;
    c.fillText(str, w / 2, h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  });
const scache = new Map();
export const stripes = (a, b, n = 8, vertical = false) => { const k = [a, b, n, vertical].join(); if (!scache.has(k)) scache.set(k, makeStripes(a, b, n, vertical)); return scache.get(k); };
const makeStripes = (a, b, n, vertical) => canvasTex(256, 256, (c, w, h) => {
  c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b;
  for (let i = 0; i < n; i += 2) vertical ? c.fillRect(i * w / n, 0, w / n, h) : c.fillRect(0, i * h / n, w, h / n);
});
// tapered, curved, flattened lock of manga hair
export function lockGeo(pts, w, flat = .62, up = 0, seg = 16, rad = 12) {
  const c = new T.CatmullRomCurve3(pts.map(p => V(...p))), pos = [], idx = []; let prev = c.getTangent(0);
  const n = new T.Vector3(...pts[0]).normalize(); n.addScaledVector(prev, -n.dot(prev)).normalize();
  for (let i = 0; i <= seg; i++) { const t = i / seg, p = c.getPoint(t), k = c.getTangent(t); n.applyQuaternion(new T.Quaternion().setFromUnitVectors(prev, k)); prev = k; const b = k.clone().cross(n), r = w * Math.max(.0, (.72 + .55 * Math.sin(Math.min(1, t * 2.1) * Math.PI / 2 )) * (1 - t ** 1.45)) * .8; for (let j = 0; j < rad; j++) { const a = j / rad * Math.PI * 2, x = Math.cos(a) * r, y = Math.sin(a) * r * flat; pos.push(p.x + b.x * x + n.x * y, p.y + b.y * x + n.y * y, p.z + b.z * x + n.z * y); } if (i) for (let j = 0; j < rad; j++) { const q = (i - 1) * rad, a = q + j, d = q + (j + 1) % rad; idx.push(a, a + rad, d, d, a + rad, d + rad); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const DOWN = V(0, -1, 0);
// limb: {upper, lower, a, b}; target & hint are in the space of upper.parent
export function solveIK(limb, target, hint) {
  const s = limb.upper.position, d = target.clone().sub(s);
  const L = T.MathUtils.clamp(d.length(), 0.05, (limb.a + limb.b) * 0.999), dir = d.normalize();
  const ang = Math.acos(T.MathUtils.clamp((limb.a ** 2 + L * L - limb.b ** 2) / (2 * limb.a * L), -1, 1));
  const side = hint.clone().addScaledVector(dir, -hint.dot(dir)).normalize();
  const e = dir.clone().multiplyScalar(Math.cos(ang)).addScaledVector(side, Math.sin(ang));
  limb.upper.quaternion.setFromUnitVectors(DOWN, e);
  const f = dir.clone().multiplyScalar(L).addScaledVector(e, -limb.a).normalize()
    .applyQuaternion(limb.upper.quaternion.clone().invert());
  limb.lower.quaternion.setFromUnitVectors(DOWN, f);
}
export function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
