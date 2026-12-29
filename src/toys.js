// Things in the street that answer when you play with them: the slide, the swings and the market stands.
// Nobody needs an extra button: walk into the ladder, a swing or a stand and it happens.
import { T, V, M, ball } from './kit.js';
import { TOYS, SLIDE } from './world.js';
import { bakeRig } from './bake.js';
import { turn, damp, angle } from './actor.js';
import { sfx } from './audio.js';
import { t } from './text.js';
const R = Math.random, LEN = 1.9, CLIMB = 1.15, WALK = .45, m4 = new T.Matrix4(), at = V();
// local = [sideways, forward] seen from the thing itself
const local = (o, p) => { const s = Math.sin(o.r), c = Math.cos(o.r), dx = p.x - o.x, dz = p.z - o.z; return [dx * c - dz * s, dx * s + dz * c]; }, world = (o, u, v) => [o.x + u * Math.cos(o.r) + v * Math.sin(o.r), o.z - u * Math.sin(o.r) + v * Math.cos(o.r)];
const curve = new T.CatmullRomCurve3(SLIDE.map(q => V(0, ...q)));
export class Toys {
  constructor(g) { this.g = g; this.root = new T.Group(); this.list = [...TOYS]; g.scene.add(this.root);
    for (const o of this.list) { if (o.kind === 'swing') for (const s of o.seats) { bakeRig(s.h); this.root.add(s.f); }
      if (o.kind === 'stall') { o.shake = 0; for (const c of o.crates) { c.m = new T.InstancedMesh(ball(.105, 12), M(c.col, .4), 20); c.m.castShadow = c.m.receiveShadow = true; c.m.applyMatrix4(c.at); c.f = Array.from({ length: 20 }, (_, i) => { const a = i % 5, b = i / 5 | 0; return { x: -.33 + a * .165, y: .15 + ((a + b) % 2) * .03, z: -.28 + b * .18, h: 0, v: 0, s: 0, d: 0 }; }); this.root.add(c.m); this.lay(c); c.m.computeBoundingSphere(); c.m.boundingSphere.radius += 1; } } } }
  lay(c) { c.f.forEach((f, i) => c.m.setMatrixAt(i, m4.makeTranslation(f.x + f.s, f.y + f.h, f.z + f.d))); c.m.instanceMatrix.needsUpdate = true; }
  dispose() { this.g.scene.remove(this.root); this.root.traverse(m => { m.geometry?.dispose(); if (m.isInstancedMesh) m.dispose(); }); }
  rattle(o, k = 1) { if (o.shake > .55) return; o.shake = 1; for (const c of o.crates) for (const f of c.f) { f.v = (.7 + R() * 1.7) * k; } sfx.crunch(); }
  // A splash or a balloon close to a stand shakes it too.
  near(p, r) { for (const o of this.list) if (o.kind === 'stall' && Math.hypot(o.x - p.x, o.z - p.z) < r) this.rattle(o, 1.1); }
  step(dt) { for (const o of this.list) {
    if (o.kind === 'stall' && o.shake > 0) { o.shake -= dt; const j = Math.max(0, o.shake) * .025; let moving = o.shake > 0; for (const c of o.crates) { for (const f of c.f) { f.v -= 9 * dt; f.h += f.v * dt; if (f.h < 0) { f.h = 0; f.v = f.v < -.5 ? f.v * -.4 : 0; } if (f.h > 0) moving = true; f.s = (R() - .5) * j; f.d = (R() - .5) * j; } this.lay(c); } o.shake = moving ? Math.max(o.shake, .001) : 0; }
    if (o.kind === 'swing') for (const s of o.seats) { const top = s.rider ? .95 : .06; s.w += (-9.8 / LEN * Math.sin(s.a) + (s.rider ? Math.sign(s.w || 1) * 1.5 : 0)) * dt; s.w *= Math.exp(-(s.rider ? .12 : .35) * dt); s.a += s.w * dt; if (s.rider && Math.abs(s.a) > top) { s.a = Math.sign(s.a) * top; s.w *= -.2; } s.h.rotation.x = s.a; } } }
  // ---------------------------------------------------------------- called for the player being worked on (g.me)
  // Has the hero just walked into something? wx, wz: the way the player is pushing. pushed: how hard a solid pushed back.
  touch(wx, wz, pushed) { const g = this.g, p = g.me, h = g.hero.pos, want = Math.hypot(wx, wz); if (want < 1.5) return; p.rideT = p.rideT || 0;
    for (const o of this.list) { if (Math.abs(o.x - h.x) > 4 || Math.abs(o.z - h.z) > 4) continue; const [u, v] = local(o, h), f = (wx * Math.sin(o.r) + wz * Math.cos(o.r)) / want;
      if (o.kind === 'stall') { if (pushed > 1.2 && Math.abs(u) < 2 && Math.abs(v) < 1.05) { if (g.time - (o.last ?? -9) > .5) this.rattle(o, Math.min(1.5, .6 + want / 7)); o.last = g.time; } continue; }
      if (g.time < p.rideT || h.y > .7) continue;
      if (o.kind === 'slide' && Math.abs(u) < .5 && v > -1.65 && v < -.95 && f > .5) { g.ride = { o, t: 0, from: [u, v] }; sfx.step(); return; }
      if (o.kind === 'swing') for (const s of o.seats) if (!s.rider && Math.abs(u - s.o) < .42 && Math.abs(v + LEN * Math.sin(s.a)) < .5) { g.ride = { o, s, t: 0, way: f >= 0 ? 1 : -1, hold: 0, free: false }; s.rider = p; s.w = -g.ride.way * 1.1; sfx.jump(); g.ui.toast(t('swingTip'), 2600); return; } } }
  off(jump) { const g = this.g, h = g.hero, q = g.ride; if (!q) return; g.ride = null; g.me.rideT = g.time + 1.4; if (h.pose === 'ride') h.set('idle'); if (q.s) { q.s.rider = null; const v = -q.s.w * LEN * Math.cos(q.s.a), a = q.o.r; h.vel.set(Math.sin(a) * v, 0, Math.cos(a) * v); if (Math.abs(v) < 1.5) { h.vel.x += Math.sin(a) * q.way * 2.4; h.vel.z += Math.cos(a) * q.way * 2.4; } h.vy = jump ? 4.2 : 1.5; h.air = .3; if (jump) sfx.jump(); } }
  ride(dt) { const g = this.g, q = g.ride, h = g.hero, o = q.o, i = g.inp; q.t += dt; h.air = damp(h.air, 0, 16, dt); h.vy = 0; let face = o.r;
    if (o.kind === 'slide') { const back = q.t - CLIMB - WALK;
      if (q.t < CLIMB) { const k = q.t / CLIMB, u = q.from[0] * Math.max(0, 1 - k * 4), v = k < .85 ? q.from[1] + (-1.2 - q.from[1]) * Math.min(1, k * 5) + k * .22 : -1 + (k - .85) / .15 * .45; [h.pos.x, h.pos.z] = world(o, u, v); h.pos.y = Math.min(1.87, 1.87 * k / .9); h.vel.set(Math.sin(o.r) * 2.2, 0, Math.cos(o.r) * 2.2); if (Math.floor(q.t / .24) !== Math.floor((q.t - dt) / .24)) sfx.step(); }
      else if (back < 0) { const k = (q.t - CLIMB) / WALK; [h.pos.x, h.pos.z] = world(o, 0, -.55 + k * 1.1); h.pos.y = 1.87; h.vel.set(Math.sin(o.r) * 2.4, 0, Math.cos(o.r) * 2.4); }
      else { if (!q.whee) { q.whee = true; q.s1 = 0; q.v = .9; g.hero.k.setMood('wow'); g.moodT = 1.2; sfx.throw(); } q.v = Math.min(5, q.v + 4.5 * dt); q.s1 += q.v * dt / 3.35; if (q.s1 >= 1) { [h.pos.x, h.pos.z] = world(o, 0, 3.65); h.pos.y = .2; h.vel.set(Math.sin(o.r) * 4.5, 0, Math.cos(o.r) * 4.5); h.vy = 1.2; h.air = .3; this.off(); return; } curve.getPointAt(q.s1, at); [h.pos.x, h.pos.z] = world(o, 0, at.z + .1); h.pos.y = Math.max(0, at.y - .2); h.vel.set(0, 0, 0); this.sit(h); } }
    else { const s = q.s, v = -LEN * Math.sin(s.a); [h.pos.x, h.pos.z] = world(o, s.o, v); h.pos.y = 2.6 - LEN * Math.cos(s.a) - .22; h.vel.set(0, 0, 0); this.sit(h); if (q.way < 0) face += Math.PI;
      const push = Math.hypot(i.x, i.y) > .4; if (!push) { q.free = true; q.hold = 0; } else q.hold += dt; if (q.free ? q.hold > .35 : q.hold > 5) { this.off(); return; } } // a fresh step gets off; holding on from the walk in does not, for a while
    h.yaw = turn(h.yaw, g.lastAim > 0 ? Math.atan2(g.aimP.x - h.pos.x, g.aimP.z - h.pos.z) : face, 14, dt); h.look = Math.max(-.8, Math.min(.8, angle(g.yaw - h.yaw))) * .6; h.pitch = damp(h.pitch, 0, 10, dt); }
  sit(h) { if (h.pose === 'idle' || h.pose === 'cheer') h.set('ride'); }
}
