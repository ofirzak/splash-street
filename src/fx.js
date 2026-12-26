// Water. Every drop is simulated on its own but drawn in one batch.
import { T, V, M, toon, add, ball, cyl, group, texMat, canvasTex, lathe } from './kit.js';
import { surface } from './world.js';
import { solidAt } from './physics.js';
export const GRAV = 9, m4 = new T.Matrix4(), UP = V(0, 1, 0), ONE = V(1, 1, 1), qa = new T.Quaternion(), va = V(), vb = V(), ZERO = new T.Matrix4().makeScale(0, 0, 0);
const inst = (scene, geo, mat, n) => { const m = new T.InstancedMesh(geo, mat, n); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.frustumCulled = false; for (let i = 0; i < n; i++) m.setMatrixAt(i, ZERO); scene.add(m); return m; };
export class Water {
  constructor(scene, hit) { this.hit = hit; const w = toon({ color: '#4cc6f8', roughness: .1, transparent: true, opacity: .88, emissive: '#1a8fd6', emissiveIntensity: .32 }), lite = toon({ color: '#dff6ff', roughness: .1, emissive: '#9be4ff', emissiveIntensity: .35 });
    this.N = 460; this.P = 420; this.D = 90; this.drops = Array.from({ length: this.N }, () => ({ on: false, p: V(), v: V() })); this.parts = Array.from({ length: this.P }, () => ({ on: false, p: V(), v: V() })); this.decs = Array.from({ length: this.D }, () => ({ t: 0, p: V() })); this.dn = this.pn = this.cn = 0;
    this.md = inst(scene, new T.CapsuleGeometry(.5, 1, 3, 7), w, this.N); this.mp = inst(scene, new T.IcosahedronGeometry(1, 1), lite, this.P); this.mc = inst(scene, new T.CircleGeometry(1, 18).rotateX(-Math.PI / 2), toon({ color: '#1d3a63', transparent: true, opacity: .26, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), this.D); this.mc.renderOrder = 1; }
  drop(p, v, r, power, own, len, age = 0) { const d = this.drops[this.dn = (this.dn + 1) % this.N]; d.on = true; d.p.copy(p); d.v.copy(v); d.r = r; d.pow = power; d.own = own; d.len = len; d.t = 0; if (age) { d.p.addScaledVector(v, age); d.v.y -= GRAV * age; } return d; }
  burst(p, n = 10, s = 1, up = 1) { for (let i = 0; i < n; i++) { const o = this.parts[this.pn = (this.pn + 1) % this.P]; o.on = true; o.p.copy(p); const a = Math.random() * 6.283, k = (.4 + Math.random()) * 1.9 * s; o.v.set(Math.cos(a) * k, (1.2 + Math.random() * 2.2) * up * Math.sqrt(s), Math.sin(a) * k); o.r = (.018 + Math.random() * .03) * Math.sqrt(s); o.t = .45 + Math.random() * .4; } }
  wet(p, r) { const c = this.decs[this.cn = (this.cn + 1) % this.D], [y, w] = surface(p.x, p.z); if (w) return; c.t = 5; c.p.set(p.x, y + .045, p.z); c.r = r; }
  update(dt) {
    let i = 0; for (const d of this.drops) { if (d.on) { d.t += dt; d.v.y -= GRAV * dt; d.p.addScaledVector(d.v, dt); const s = surface(d.p.x, d.p.z)[0]; let end = this.hit(d);
        if (!end && d.p.y < s + .02) { end = true; d.p.y = s + .03; if (Math.random() < .3) this.wet(d.p, .16 + Math.random() * .22); } if (!end && d.t > .02 && solidAt(d.p.x, d.p.y, d.p.z)) end = true; if (end || d.t > 2.4) { d.on = false; if (end && Math.random() < .5) this.burst(d.p, 2, .55); }
        const L = d.v.length(), w = d.r * Math.min(1.9, .75 + d.t * 1.6); qa.setFromUnitVectors(UP, va.copy(d.v).divideScalar(L || 1)); this.md.setMatrixAt(i, d.on ? m4.compose(d.p, qa, vb.set(w * 2, Math.max(w * 1.4, d.len * .62), w * 2)) : ZERO); } else if (d.was) this.md.setMatrixAt(i, ZERO); d.was = d.on; i++; } this.md.instanceMatrix.needsUpdate = true;
    i = 0; for (const o of this.parts) { if (o.on) { o.t -= dt; o.v.y -= GRAV * 1.1 * dt; o.p.addScaledVector(o.v, dt); if (o.t <= 0) o.on = false; this.mp.setMatrixAt(i, o.on ? m4.makeScale(...[0, 0, 0].fill(o.r * Math.min(1, o.t * 5))).setPosition(o.p) : ZERO); } i++; } this.mp.instanceMatrix.needsUpdate = true;
    i = 0; for (const c of this.decs) { if (c.t > 0) { c.t -= dt; const k = c.r * Math.min(1, c.t * .7) * Math.min(1, (5 - c.t) * 9); this.mc.setMatrixAt(i, c.t > 0 ? m4.makeScale(k, 1, k * .8).setPosition(c.p) : ZERO); } i++; } this.mc.instanceMatrix.needsUpdate = true;
  }
}
// low arc that lands on the target; past full reach it simply shoots as far as it can
export function arc(from, to, speed, out, hi = false) { const dx = to.x - from.x, dz = to.z - from.z, d = Math.hypot(dx, dz) || .001, y = to.y - from.y, v2 = speed * speed, q = v2 * v2 - GRAV * (GRAV * d * d + 2 * y * v2), t = q > 0 ? Math.atan((v2 + (hi ? 1 : -1) * Math.sqrt(q)) / (GRAV * d)) : Math.min(.75, Math.atan2(y, d) + .3); out.set(dx / d * Math.cos(t), Math.sin(t), dz / d * Math.cos(t)); return q > 0; }
// a white card that floats over a rival so the answer stays readable from far away
export function flat(mat, ink = 'vec4(0.)') { mat.onBeforeCompile = (s) => { s.fragmentShader = 'layout(location=1) out highp vec4 gInk;\n' + s.fragmentShader.replace(/}\s*$/, 'gInk=' + ink + ';}'); }; mat.customProgramCacheKey = () => 'flat' + ink; return mat; }
const cards = new Map();
export function card(text) { if (cards.has(text)) return cards.get(text); const font = (p) => `700 ${p}px Andika, Fredoka, Rubik, sans-serif`, c = document.createElement('canvas'), x = c.getContext('2d'); x.font = font(84); const w = Math.max(118, x.measureText(text).width + 56); c.width = w; c.height = 150; x.font = font(84);
  x.lineJoin = 'round'; x.fillStyle = '#fffdf6'; x.strokeStyle = '#1d1733'; x.lineWidth = 9; x.beginPath(); x.roundRect(6, 6, w - 12, 112, 26); x.fill(); x.stroke(); x.beginPath(); x.moveTo(w / 2 - 17, 116); x.lineTo(w / 2, 142); x.lineTo(w / 2 + 17, 116); x.fill(); x.stroke(); x.fillRect(w / 2 - 15, 106, 30, 11); x.fillStyle = '#1d1733'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, 66);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.userData = { ar: w / 150 }; if (cards.size > 160) { const k = cards.keys().next().value; cards.get(k).dispose(); cards.delete(k); } cards.set(text, t); return t; }
