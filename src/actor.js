// Turns a modelled kid into something that runs, aims, throws and laughs. All poses blend, so nothing ever snaps.
import { T, V, Q, solveIK } from './kit.js';
import { bakeRig } from './bake.js';
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const angle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const turn = (a, b, k, dt) => a + angle(b - a) * (1 - Math.exp(-k * dt));
const HL = V(-.5, -.55, -.7), HR = V(.5, -.55, -.7), OL = V(-1, -.4, -.1), OR = V(1, -.4, -.1), FW = V(0, 0, 1), a = V(), q = new T.Quaternion(), e = new T.Euler();
export class Actor {
  constructor(kid, skip = []) { this.k = kid; this.root = kid.root; bakeRig(kid.root, [kid.root, ...kid.joints], { skip: [kid.face, ...skip] }); this.root.rotation.order = 'YXZ';
    this.pos = this.root.position; this.vel = V(); this.yaw = 0; this.phase = Math.random() * 6; this.run = 0; this.rel = 0; this.pose = 'idle'; this.poseT = 0; this.pitch = 0; this.air = 0; this.sit = 0; this.kick = 0; this.t = Math.random() * 9; this.scale = 1;
    this.L = V(-.33, .02, .06); this.Rr = V(.33, .02, .06); this.hl = HL.clone(); this.hr = HR.clone(); this.lean = 0; this.roll = 0; this.tilt = 0; this.gunAt = V(.07, .13, .27); this.ghost = new T.Object3D(); this.ghost.rotation.order = 'YXZ'; }
  hold(gun) { if (this.gun) this.gun.root.removeFromParent(); this.gun = gun; if (gun) { this.k.body.add(gun.root); gun.root.scale.setScalar(1.25); gun.root.rotation.order = 'YXZ'; } }
  set(pose, time = 0) { this.pose = pose; this.poseT = time; }
  muzzle(out) { if (this.fp) { this.gun.root.updateWorldMatrix(true, false); return out.set(...this.gun.muzzle).applyMatrix4(this.gun.root.matrixWorld); } this.root.updateWorldMatrix(true, false); this.k.body.updateMatrixWorld(); return out.set(...this.gun.muzzle).applyMatrix4(this.gun.root.matrixWorld); }
  animate(dt) {
    const k = this.k, sp = Math.hypot(this.vel.x, this.vel.z), S = this.scale, b = k.body; this.t += dt; if (this.poseT > 0 && (this.poseT -= dt) <= 0) this.pose = 'idle';
    this.run = damp(this.run, Math.min(1.15, sp / 5 / S), 12, dt); this.phase += sp * dt * 2.75 / S; if (sp > .3) this.rel = turn(this.rel, Math.atan2(this.vel.x, this.vel.z) - this.yaw, 14, dt);
    const r = this.run, i = 1 - Math.min(1, r * 1.6), sit = this.sit = damp(this.sit, this.pose === 'soaked' || this.pose === 'ride' ? 1 : 0, 9, dt), br = Math.sin(this.t * 2.4), sn = Math.sin(this.rel), cs = Math.cos(this.rel), air = this.air;
    b.position.y = k.H + Math.abs(Math.cos(this.phase)) * .05 * r + br * .006 * i - sit * .2 + air * .02; this.lean = damp(this.lean, (this.gun && this.pose !== 'soaked' ? .04 : .13) * r * cs - sit * .14 + (this.pose === 'duck' ? .35 : 0), 9, dt); this.roll = damp(this.roll, -.07 * r * sn, 9, dt); b.rotation.set(this.lean, Math.sin(this.phase) * .1 * r * (this.gun ? .3 : 1), this.roll);
    for (let s = 0; s < 2; s++) { const p = this.phase + s * Math.PI, m = s ? 1 : -1, z = Math.sin(p) * .21 * r, up = Math.max(0, Math.cos(p)) * .17 * r * (1 - air), L = k.legs[s]; // foot target in body space; it swings along the direction of travel
      a.set(m * .115 + z * sn * .8, .118 + up + air * (s ? .1 : .03) - (b.position.y - k.H) + sit * .02 - k.H, z * cs + sit * .33 + (s ? .05 : -.05) * i * (this.gun ? 2 : .6) - air * (s ? .12 : -.08)); solveIK(L, a, FW); q.copy(L.upper.quaternion).multiply(L.lower.quaternion).invert(); L.foot.quaternion.copy(q).multiply(new T.Quaternion().setFromEuler(e.set(Math.sin(p) * -.5 * r + up * 2.2 - sit * .9 + air * .5, m * .2, 0))); }
    const f = 1 - Math.exp(-(this.pose === 'throw' ? 26 : 15) * dt), go = (o, x, y, z) => o.lerp(a.set(x, y, z), f), sw = Math.sin(this.phase); let hl = HL, hr = HR;
    if (this.pose === 'throw') { const u = this.poseT; u > .22 ? (go(this.L, -.3, .26, .28), go(this.Rr, .42, .5, -.12)) : (go(this.L, -.34, .05, .02), go(this.Rr, .2, .3, .42)); hl = OL; hr = OR; }
    else if (this.pose === 'cheer') { go(this.L, -.42, .46 + br * .04, .06); go(this.Rr, .42, .46 - br * .04, .06); hl = OL; hr = OR; b.position.y += Math.abs(Math.sin(this.t * 7)) * .09; }
    else if (this.pose === 'soaked') { const w = Math.sin(this.t * 13) * .03; go(this.L, -.4, .16 + w, .16); go(this.Rr, .4, .16 - w, .16); hl = OL; hr = OR; }
    else if (this.pose === 'duck') { go(this.L, -.16, .5, .26); go(this.Rr, .16, .5, .26); hl = OL; hr = OR; }
    else if (this.shield) { go(this.L, -.3, .02 + sw * .05 * r, .14); go(this.Rr, this.guard ? .2 : .42, this.guard ? .16 : .06, this.guard ? .3 : .12); }
    else if (this.gun) { this.kick = damp(this.kick, 0, 18, dt); const g = this.gun, w = this.fp ? this.ghost : g.root; if (this.fp) w.scale.copy(g.root.scale); this.gunAt.lerp(a.set(.09, .14 + br * .005 + Math.abs(Math.cos(this.phase)) * .012 * r, .27 - this.kick * .05), f); w.position.copy(this.gunAt); w.rotation.set(-this.pitch - this.lean + this.kick * .04, -.06, 0); w.updateMatrix(); this.L.lerp(a.set(...g.front).applyMatrix4(w.matrix), 1 - Math.exp(-40 * dt)); this.Rr.lerp(a.set(...g.grip).applyMatrix4(w.matrix), 1 - Math.exp(-40 * dt)); }
    else { go(this.L, -.3 - .03 * i, .03 + .13 * r + sw * .06 * r, .05 - sw * .26 * r); go(this.Rr, .3 + .03 * i, .03 + .13 * r - sw * .06 * r, .05 + sw * .26 * r); }
    if (this.gun && !this.fp) this.gun.root.visible = this.pose !== 'throw' && this.pose !== 'cheer' && this.pose !== 'soaked';
    else if (this.gun) this.ghost.visible = this.pose !== 'throw' && this.pose !== 'cheer' && this.pose !== 'soaked';
    this.hl.lerp(hl, f); this.hr.lerp(hr, f); solveIK(k.arms[0], this.L, this.hl); solveIK(k.arms[1], this.Rr, this.hr);
    this.tilt = damp(this.tilt, this.pose === 'soaked' ? Math.sin(this.t * 9) * .12 : 0, 10, dt); k.head.rotation.set(-this.lean * .9 - (this.gun ? this.pitch * .45 : 0) + br * .012, damp(k.head.rotation.y, this.look || 0, 8, dt), this.tilt - this.roll);
    this.root.rotation.y = this.yaw; this.root.scale.setScalar(S);
  }
}
