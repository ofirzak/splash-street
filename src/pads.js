// Game controllers. Reads whatever the browser reports and turns it into the few things the game asks for.
// Chrome joins a left and a right Joy-Con into one controller ("Joy-Con L+R"). A Joy-Con on its own is reported as held sideways: one stick, four buttons, SL and SR.
const DEAD = .17, curve = (v, d) => { const k = (Math.min(1, d) - DEAD) / (1 - DEAD); return d < DEAD ? 0 : v / d * k; };
const stick = (x = 0, y = 0) => { const d = Math.hypot(x, y); return [curve(x, d), curve(y, d)]; };
const HITS = {
  two: { jump: 0, jump2: 1, view: 3, kind: 4, gun: 5, throw: 6, map: 8, menu: 9 },
  one: { jump: 0, jump2: 1, kind: 2, gun: 3, throw: 4, map: 8, menu: 9, view: 10 } };
const FIRE = { two: [7], one: [5, 6, 7] };

// A Joy-Con can arrive without a name; then its product number tells: 2006 left, 2007 right, 200e a pair.
const num = (g) => /57e\D{1,12}(2006|2007|200e)/i.exec(g.id)?.[1].toLowerCase();
export const label = (g) => ({ 2006: 'Joy-Con (L)', 2007: 'Joy-Con (R)', '200e': 'Joy-Con L+R' })[num(g)] || g.id.replace(/\s*\((standard gamepad|vendor:).*$/i, '').trim() || g.id;
const lone = (g) => g.axes.length < 4 || /^200[67]$/.test(num(g)) || (/joy-?con/i.test(g.id) && !/l\s*\+\s*r|l\/r/i.test(g.id) && /\((l|r)\)|2006|2007/i.test(g.id));
const pair = (g) => !lone(g) && /joy-?con|200e/i.test(g.id);
// Take a joined pair apart again: two Joy-Cons, each held sideways by its own player. Chrome lists SL and SR of both sides after the usual buttons;
// where they are missing, L and R throw instead.
const OFF = { pressed: false, value: 0 }, SIDES = [
  { id: 'Joy-Con (L)', from: [14, 13, 12, 15, 18, 19, 6, 6, 4, 8, 10], turn: (a) => [a[1], -a[0]] },
  { id: 'Joy-Con (R)', from: [1, 3, 0, 2, 20, 21, 7, 7, 5, 9, 11], turn: (a) => [-a[3], a[2]] }];
const halves = (g) => SIDES.map((s, i) => { const from = [...s.from]; if (g.buttons.length < 22) { from[4] = from[8]; from[5] = from[8] = -1; } return { id: s.id + ' 057e', index: `${g.index}${'LR'[i]}`, connected: true, axes: s.turn(g.axes), buttons: from.map(n => g.buttons[n] || OFF) }; });

// The other way round: some browsers list the two Joy-Cons separately. For one player they are put together into one controller.
const side = (g) => !lone(g) ? '' : num(g) === '2006' || /\(l\)/i.test(g.id) ? 'L' : num(g) === '2007' || /\(r\)/i.test(g.id) ? 'R' : '';
const join = (l, r) => { const b = Array(22).fill(OFF); [l, r].forEach((g, i) => SIDES[i].from.forEach((n, j) => { const v = g.buttons[j]; if (v && (b[n] === OFF || v.pressed)) b[n] = v; })); return { id: 'Joy-Con L+R 057e', index: 'LR', connected: true, buttons: b, axes: [-l.axes[1], l.axes[0], r.axes[1], -r.axes[0]] }; };
// What the player chose on the set-up screen. Each entry says where the browser reports it: p = which controller, b = button, or a = axis with its direction s and rest value r.
export const STEPS = ['fire', 'throw', 'jump', 'up', 'right', 'lookRight', 'lookUp'];
const SPOT = { fire: 7, throw: 6 }, TWO = { 0: 0, 1: 1, 2: 4, 3: 5, 4: 6, 5: 7, 6: 7, 7: 7, 8: 8, 9: 9, 10: 3 };
// Some sticks arrive as a "hat": one axis whose value names one of eight directions, and lies outside -1..1 at rest.
const idle = (v) => Math.abs(v) > 1.01, eighth = (v) => Math.round((v + 1) * 3.5);
// A Joy-Con in its basic Bluetooth mode: L or R is button 14, ZL or ZR is 15, a pressed stick 10 or 11, and the stick is a hat on axis 9. Bring it to the usual order.
const basic = (g) => { if (!/^200[67]$/.test(num(g)) || g.axes.length < 10 || g.buttons.length < 16) return g; const B = g.buttons, v = g.axes[9], a = eighth(v) * Math.PI / 4, off = idle(v); return { id: g.id, index: g.index, connected: true, axes: off ? [0, 0] : [Math.sin(a), -Math.cos(a)], buttons: [B[0], B[1], B[2], B[3], B[4], B[5], B[15], B[15], B[14], B[8].pressed ? B[8] : B[9], B[10].pressed ? B[10] : B[11], OFF, OFF, OFF, OFF, OFF, OFF] }; };
function chosen(raw, base, map) {
  let b = Array(22).fill(OFF); if (lone(base)) base.buttons.forEach((v, i) => { if (TWO[i] !== undefined && (b[TWO[i]] === OFF || v.pressed)) b[TWO[i]] = v; }); else b = base.buttons.slice();
  const at = (k) => { const m = map[k], g = raw[m?.p]; if (!g) return; if (m.a === undefined) return g.buttons[m.b]; const on = (g.axes[m.a] - m.r) * m.s > .5; return { pressed: on, value: on ? 1 : 0 }; }, // a trigger can arrive as an axis
    mine = ['fire', 'throw', 'jump'].map(at).filter(Boolean); b = b.map(v => mine.includes(v) ? OFF : v);
  for (const k in SPOT) if (map[k]) b[SPOT[k]] = at(k) || OFF; if (map.jump) b[/nintendo|joy-?con|pro controller|57e\b/i.test(base.id) ? 1 : 0] = at('jump') || OFF;
  const ax = (k) => { const m = map[k], v = m && raw[m.p]?.axes[m.a]; if (m?.h !== undefined) return v === undefined || idle(v) ? 0 : Math.cos((eighth(v) - m.h) * Math.PI / 4); return m && v !== undefined ? Math.max(-1, Math.min(1, (v - m.r) * m.s)) : 0; };
  // a step that was skipped keeps what the controller does by itself
  const own = (k, i, s = 1) => map[k] ? ax(k) * s : base.axes[i] || 0, two = !lone(base);
  return { id: base.id, index: base.index, connected: true, buttons: b, two: true, steer: !map.lookRight && !(two && Math.hypot(base.axes[2] || 0, base.axes[3] || 0) > DEAD), axes: [own('right', 0), own('up', 1, -1), map.lookRight || two ? own('lookRight', 2) : 0, map.lookUp || two ? own('lookUp', 3, -1) : 0] };
}

export class Pads {
  constructor() { this.was = new Map(); this.list = []; this.halve = this.pair = false; this.raw = []; this.maps = {}; this.learn = null; }
  get sig() { return this.raw.map(g => g.id).join('|'); }
  get only() { return this.raw.length === 1 ? side(this.raw[0]) : ''; } // just one half of a pair is there
  // Set-up: call again and again with the step's name. Returns where the browser reports what was pressed, once it has been let go.
  listen(k) {
    const L = this.learn, stickStep = !['fire', 'throw', 'jump'].includes(k); if (!L || L.k !== k || L.n !== this.raw.length) { this.learn = { k, hat: this.raw.map(g => [...g.axes].map(idle)), n: this.raw.length, got: null, was: this.raw.map(g => g.buttons.map(b => b.pressed || b.value > .35)), rest: this.raw.map(g => [...g.axes]) }; return null; }
    this.raw.forEach((g, p) => { g.axes.forEach((v, a) => { if (L.hat[p][a]) { if (!stickStep) return; if (!L.got && !idle(v)) L.got = { p, a, h: eighth(v) }; return; } const d = v - L.rest[p][a]; if (!L.got && Math.abs(v) <= 1.01 && Math.abs(d) > .6) L.got = { p, a, s: Math.sign(d), r: L.rest[p][a] }; }); if (!stickStep) g.buttons.forEach((b, i) => { const on = b.pressed || b.value > .35; if (on && !L.was[p][i] && !L.got) L.got = { p, b: i }; if (!on) L.was[p][i] = false; }); });
    const m = L.got; if (!m) return null; const g = this.raw[m.p], held = m.b !== undefined ? g.buttons[m.b].pressed || g.buttons[m.b].value > .35 : m.h !== undefined ? !idle(g.axes[m.a]) : Math.abs(g.axes[m.a] - m.r) > .3; if (held) return null; this.learn = null; return m;
  }
 // halve: two people are playing, so one joined pair becomes two controllers
  // One entry for each connected controller. `hit` holds the buttons that went down since the last call.
  read() {
    let raw = []; try { raw = [...(navigator.getGamepads?.() || [])]; } catch { /* this page may not use controllers */ }
    raw = raw.filter(g => g && g.connected && g.buttons.length >= 8 && g.axes.length >= 2); this.raw = raw; raw = raw.map(basic); const s = raw.map(side), apart = raw.length === 2 && s.includes('L') && s.includes('R'), map = this.maps[this.sig]; this.pair = apart || (raw.length === 1 && pair(raw[0]));
    if (this.halve) { if (this.pair && !apart) raw = halves(raw[0]); } else { if (apart) raw = [join(raw[s.indexOf('L')], raw[s.indexOf('R')])]; if (map && raw.length) raw = [chosen(this.raw, raw[0], map)]; }
    this.list = raw.map(g => {
      const nin = /nintendo|joy-?con|pro controller|57e\b/i.test(g.id), one = !g.two && lone(g), type = one ? 'one' : 'two';
      const on = g.buttons.map(b => b.pressed || b.value > .35), was = this.was.get(g.index) || on, H = HITS[type], hit = {}; this.was.set(g.index, on);
      for (const k in H) hit[k] = !!on[H[k]] && !was[H[k]];
      const [x, y] = stick(g.axes[0], g.axes[1]), [rx, ry] = one ? [0, 0] : stick(g.axes[2], g.axes[3]), yes = nin ? 1 : 0;
      return { index: g.index, type, nin, steer: !!g.steer, ax: one ? 0 : (on[15] ? 1 : 0) - (on[14] ? 1 : 0), ay: one ? 0 : (on[12] ? 1 : 0) - (on[13] ? 1 : 0), name: g.id.replace(/\s*\(?(standard gamepad|vendor:|057e).*$/i, ''), down: on.flatMap((v, i) => v ? [i] : []), x, y, rx, ry, fire: FIRE[type].some(i => on[i]), hit, yes: (on[yes] && !was[yes]) || (one && on[0] && !was[0]), no: !one && on[1 - yes] && !was[1 - yes],
        dx: (on[15] ? 1 : 0) - (on[14] ? 1 : 0) || (Math.abs(x) > .5 ? Math.sign(x) : 0), dy: (on[13] ? 1 : 0) - (on[12] ? 1 : 0) || (Math.abs(y) > .5 ? Math.sign(y) : 0), used: on.some(Boolean) || Math.hypot(x, y, rx, ry) > .05 }; });
    return this.list;
  }
}
// Moving around a menu: the nearest button in the direction that was pushed.
export function step(root, dx, dy) {
  const all = [...root.querySelectorAll('button')].filter(b => b.offsetParent), cur = all.includes(document.activeElement) ? document.activeElement : null; if (!cur) return focus(root);
  const c = cur.getBoundingClientRect(), mx = c.left + c.width / 2, my = c.top + c.height / 2; let best = null, bs = 1e9;
  for (const b of all) { if (b === cur) continue; const r = b.getBoundingClientRect(), x = r.left + r.width / 2 - mx, y = r.top + r.height / 2 - my, along = x * dx + y * dy; if (along < 6 || (dy && (dy > 0 ? r.top < c.bottom - 8 : r.bottom > c.top + 8)) || (dx && (dx > 0 ? r.left < c.right - 8 : r.right > c.left + 8))) continue; const off = dx ? Math.abs(y) : Math.max(0, Math.max(r.left - c.right, c.left - r.right)) * 1.5 + Math.abs(x) * .3, s = along + off * 2.5; if (s < bs) { bs = s; best = b; } }
  if (best) { best.focus({ focusVisible: true }); best.scrollIntoView({ block: 'nearest' }); }
}
export function focus(root) { (root.querySelector('.big') || root.querySelector('button'))?.focus({ focusVisible: true }); }
