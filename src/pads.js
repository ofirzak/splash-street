// Game controllers. Reads whatever the browser reports and turns it into the few things the game asks for.
// Chrome joins a left and a right Joy-Con into one controller ("Joy-Con L+R"). A Joy-Con on its own is reported as held sideways: one stick, four buttons, SL and SR.
const DEAD = .17, curve = (v, d) => { const k = (Math.min(1, d) - DEAD) / (1 - DEAD); return d < DEAD ? 0 : v / d * k; };
const stick = (x = 0, y = 0) => { const d = Math.hypot(x, y); return [curve(x, d), curve(y, d)]; };
const HITS = {
  two: { jump: 0, jump2: 1, view: 3, kind: 4, gun: 5, throw: 6, map: 8, menu: 9 },
  one: { jump: 0, jump2: 1, kind: 2, gun: 3, throw: 4, map: 8, menu: 9, view: 10 } };
const FIRE = { two: [7], one: [5, 6, 7] };

const lone = (g) => g.axes.length < 4 || (/joy-?con/i.test(g.id) && !/l\s*\+\s*r|l\/r/i.test(g.id) && /\((l|r)\)|2006|2007/i.test(g.id));
const pair = (g) => !lone(g) && /joy-?con|200e/i.test(g.id);
// Take a joined pair apart again: two Joy-Cons, each held sideways by its own player. Chrome lists SL and SR of both sides after the usual buttons;
// where they are missing, L and R throw instead.
const OFF = { pressed: false, value: 0 }, SIDES = [
  { id: 'Joy-Con (L)', from: [14, 13, 12, 15, 18, 19, 6, 6, 4, 8, 10], turn: (a) => [a[1], -a[0]] },
  { id: 'Joy-Con (R)', from: [1, 3, 0, 2, 20, 21, 7, 7, 5, 9, 11], turn: (a) => [-a[3], a[2]] }];
const halves = (g) => SIDES.map((s, i) => { const from = [...s.from]; if (g.buttons.length < 22) { from[4] = from[8]; from[5] = from[8] = -1; } return { id: s.id + ' 057e', index: `${g.index}${'LR'[i]}`, connected: true, axes: s.turn(g.axes), buttons: from.map(n => g.buttons[n] || OFF) }; });

export class Pads {
  constructor() { this.was = new Map(); this.list = []; this.halve = this.pair = false; } // halve: two people are playing, so one joined pair becomes two controllers
  // One entry for each connected controller. `hit` holds the buttons that went down since the last call.
  read() {
    let raw = []; try { raw = [...(navigator.getGamepads?.() || [])]; } catch { /* this page may not use controllers */ }
    raw = raw.filter(g => g && g.connected && g.buttons.length >= 8 && g.axes.length >= 2); this.pair = raw.length === 1 && pair(raw[0]); if (this.pair && this.halve) raw = halves(raw[0]);
    this.list = raw.map(g => {
      const nin = /nintendo|joy-?con|pro controller|057e/i.test(g.id), one = lone(g), type = one ? 'one' : 'two';
      const on = g.buttons.map(b => b.pressed || b.value > .35), was = this.was.get(g.index) || on, H = HITS[type], hit = {}; this.was.set(g.index, on);
      for (const k in H) hit[k] = !!on[H[k]] && !was[H[k]];
      const [x, y] = stick(g.axes[0], g.axes[1]), [rx, ry] = one ? [0, 0] : stick(g.axes[2], g.axes[3]), yes = nin ? 1 : 0;
      return { index: g.index, type, nin, name: g.id.replace(/\s*\(?(standard gamepad|vendor:|057e).*$/i, ''), down: on.flatMap((v, i) => v ? [i] : []), x, y, rx, ry, fire: FIRE[type].some(i => on[i]), hit, yes: (on[yes] && !was[yes]) || (one && on[0] && !was[0]), no: !one && on[1 - yes] && !was[1 - yes],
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
