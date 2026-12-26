// Game controllers. Reads whatever the browser reports and turns it into the few things the game asks for.
// Chrome joins a left and a right Joy-Con into one controller ("Joy-Con L+R"). A Joy-Con on its own is reported as held sideways: one stick, four buttons, SL and SR.
const DEAD = .17, curve = (v, d) => { const k = (Math.min(1, d) - DEAD) / (1 - DEAD); return d < DEAD ? 0 : v / d * k; };
const stick = (x = 0, y = 0) => { const d = Math.hypot(x, y); return [curve(x, d), curve(y, d)]; };
const HITS = {
  two: { jump: 0, jump2: 1, view: 3, kind: 4, gun: 5, throw: 6, map: 8, menu: 9 },
  one: { jump: 0, jump2: 1, kind: 2, gun: 3, throw: 4, map: 8, menu: 9, view: 10 } };
const FIRE = { two: [7], one: [5, 6, 7] };

export class Pads {
  constructor() { this.was = new Map(); this.list = []; }
  // One entry for each connected controller. `hit` holds the buttons that went down since the last call.
  read() {
    let raw = []; try { raw = [...(navigator.getGamepads?.() || [])]; } catch { /* this page may not use controllers */ }
    this.list = raw.filter(g => g && g.connected && g.buttons.length >= 8 && g.axes.length >= 2).map(g => {
      const nin = /nintendo|joy-?con|pro controller|057e/i.test(g.id), one = g.axes.length < 4 || (/joy-?con/i.test(g.id) && !/l\s*\+\s*r|l\/r/i.test(g.id) && /\((l|r)\)|2006|2007/i.test(g.id)), type = one ? 'one' : 'two';
      const on = g.buttons.map(b => b.pressed || b.value > .35), was = this.was.get(g.index) || on, H = HITS[type], hit = {}; this.was.set(g.index, on);
      for (const k in H) hit[k] = !!on[H[k]] && !was[H[k]];
      const [x, y] = stick(g.axes[0], g.axes[1]), [rx, ry] = one ? [0, 0] : stick(g.axes[2], g.axes[3]), yes = nin ? 1 : 0;
      return { index: g.index, type, nin, x, y, rx, ry, fire: FIRE[type].some(i => on[i]), hit, yes: (on[yes] && !was[yes]) || (one && on[0] && !was[0]), no: !one && on[1 - yes] && !was[1 - yes],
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
