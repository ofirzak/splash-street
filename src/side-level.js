// The hidden places are side-on levels, one metre to a tile. This file holds only their maps and the running and jumping, so it can be checked without drawing anything.
// #  solid ground   =  plank you can jump up through   ?  floating supply basket   A  hanging answer balloon   G  gate
export const TALL = 1.25, HALF = .28, RUN = 6, FAST = 7.4, FALL = 30, HOP = 14.1; // a jump reaches 3.3 tiles
const PER = 4.4; // every moving plank takes this long there and back
const SOLID = new Set('#G');
export const MAPS = {
  // up through the big tree
  tree: { w: 24, h: 36, start: [2.5, 2], door: [21.5, 26], chest: [17.5, 26], draw(f) { f(0, 23, 0, 1, '#'); f(0, 0, 2, 35, '#'); f(23, 23, 2, 35, '#');
      f(6, 9, 3, 3, '='); f(12, 15, 5, 5, '='); f(17, 20, 7, 7, '='); f(10, 14, 9, 9, '='); f(3, 7, 8, 8, '='); f(1, 14, 11, 11, '='); f(16, 19, 13, 13, '='); f(13, 14, 14, 14, '='); f(10, 11, 15, 15, '=');
      f(0, 23, 17, 17, '#'); f(11, 12, 17, 17, 'G'); for (const x of [3, 6, 9]) f(x, x, 15, 15, 'A');
      f(15, 18, 19, 19, '='); f(19, 21, 21, 21, '='); f(13, 16, 23, 23, '='); f(7, 10, 21, 21, '='); f(2, 5, 23, 23, '='); f(14, 22, 25, 25, '#'); f(6, 6, 25, 25, '?'); f(20, 20, 11, 11, '?'); },
    gates: [{ x: 11, y: 17, near: [1, 14, 11, 17], a: [[3, 15], [6, 15], [9, 15]] }], movers: [{ x: 7, y: 26, w: 2, dx: 4, dy: 0 }],
    ducks: [[12, 2, 9, 20], [17, 18, 14, 21]], stars: [[7, 5], [8, 5], [13, 7], [14, 7], [18, 9], [19, 9], [4, 10], [5, 10], [11, 11], [12, 11], [17, 15], [18, 15], [16, 21], [17, 21], [8, 23], [9, 23], [3, 25], [4, 25], [8, 28], [10, 28], [20, 23]] },
  // a kitchen where everything is far too big
  gran: { w: 64, h: 13, start: [2.5, 2], door: [61.5, 2], chest: [57.5, 2], draw(f) { f(0, 63, 0, 1, '#'); f(0, 0, 2, 12, '#'); f(63, 63, 2, 12, '#'); f(14, 16, 0, 1, ' '); f(39, 43, 0, 1, ' ');
      f(8, 8, 5, 5, '?'); f(11, 12, 2, 2, '#'); f(18, 20, 4, 4, '='); f(21, 23, 6, 6, '='); f(17, 19, 8, 8, '='); for (const x of [26, 29, 32]) f(x, x, 5, 5, 'A'); f(35, 35, 2, 12, 'G');
      f(46, 47, 2, 2, '#'); f(48, 49, 2, 3, '#'); f(50, 51, 2, 4, '#'); f(46, 48, 7, 7, '='); f(41, 44, 8, 8, '='); f(54, 54, 5, 5, '?'); },
    gates: [{ x: 35, y: 2, near: [22, 34, 0, 9], a: [[26, 5], [29, 5], [32, 5]] }], movers: [{ x: 39.2, y: 2, w: 2, dx: 2.6, dy: 0 }],
    ducks: [[22, 2, 18, 34], [54, 2, 52.5, 57]], stars: [[5, 2.6], [6, 2.6], [14, 5], [15, 5.6], [16, 5], [19, 6], [22, 8], [17, 10], [18, 10], [19, 10], [37, 2.6], [40, 5], [41, 5.4], [42, 5.4], [43, 5], [42, 10], [43, 10], [44, 10], [47, 9], [51, 6], [55, 2.6]] },
  // the inventor's workshop
  lab: { w: 74, h: 14, start: [2.5, 2], door: [71.5, 2], chest: [67.5, 2], draw(f) { f(0, 73, 0, 1, '#'); f(0, 0, 2, 13, '#'); f(73, 73, 2, 13, '#'); f(11, 18, 0, 1, ' '); f(39, 43, 0, 1, ' '); f(58, 63, 0, 1, ' ');
      f(7, 7, 5, 5, '?'); for (const x of [25, 28, 31]) f(x, x, 5, 5, 'A'); f(35, 35, 2, 13, 'G'); f(21, 22, 4, 4, '='); f(18, 20, 6, 6, '=');
      f(44, 57, 2, 5, '#'); for (const x of [46, 49, 52]) f(x, x, 9, 9, 'A'); f(55, 55, 6, 13, 'G'); f(60, 61, 4, 4, '='); f(65, 65, 5, 5, '?'); },
    gates: [{ x: 35, y: 2, near: [21, 34, 0, 9], a: [[25, 5], [28, 5], [31, 5]] }, { x: 55, y: 6, near: [43, 54, 5, 13], a: [[46, 9], [49, 9], [52, 9]] }], movers: [{ x: 11.4, y: 2, w: 2, dx: 4.8, dy: 0 }, { x: 40, y: 1.4, w: 2.4, dx: 0, dy: 4.8 }],
    ducks: [[29, 2, 20, 34], [50, 6, 45, 54]], stars: [[4, 2.6], [5, 2.6], [12, 4.4], [14, 4.8], [16, 4.4], [18, 8], [19, 8], [20, 8], [22, 6], [37, 2.6], [41, 5], [41, 7], [41, 9], [45, 7], [54, 7], [57, 7], [60, 6.4], [61, 6.4], [59, 4], [63, 4], [65, 2.6]] } };
export function makeMap(id) { const m = MAPS[id], g = Array.from({ length: m.h }, () => Array(m.w).fill(' ')); m.draw((x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = c; }); return { id, w: m.w, h: m.h, g, start: m.start, door: m.door, chest: m.chest, gates: m.gates.map(q => ({ ...q, a: q.a.map(p => ({ at: p })) })), movers: m.movers.map(q => ({ ...q })), ducks: m.ducks, stars: m.stars, t: 0 }; }
export const at = (L, x, y) => x < 0 || x >= L.w || y >= L.h ? '#' : y < 0 ? ' ' : L.g[y][x];
export const solid = (L, x, y) => SOLID.has(at(L, x, y));
export const moverAt = (m, t) => { const k = .5 - .5 * Math.cos(t * 2 * Math.PI / PER); return [m.x + m.dx * k, m.y + m.dy * k]; };
// Baskets and answer balloons hang in the air. Water goes up to them from anywhere below, a step or so to either side.
export const inReach = (b, [x, y]) => Math.abs(x + .5 - b.x) < 1.45 && y + .5 > b.y + 1 && y + .5 < b.y + 5;
export const newBody = (x, y) => ({ x, y, vx: 0, vy: 0, on: true, coy: 0, buf: 0, ride: null, drop: 0, safe: [x, y] });
// The gate opens: a plank stays where it was a floor, so nobody falls back through.
export function openGate(L, q) { for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (L.g[y][x] === 'G' && Math.abs(x - q.x) < 3) L.g[y][x] = L.id === 'tree' ? '=' : ' '; q.open = true; }
// One step of running and jumping. L.t is the time after the step. Returns the tile bumped from below, if any.
export function stepBody(L, b, ix, jump, dt, { fast = false, down = false } = {}) {
  let bump = null; b.jumped = false; b.buf = jump ? .13 : Math.max(0, b.buf - dt); b.drop = down ? .18 : Math.max(0, b.drop - dt);
  if (b.ride) { const [x0, y0] = moverAt(b.ride, L.t - dt), [x1, y1] = moverAt(b.ride, L.t); b.x += x1 - x0; b.y += y1 - y0; }
  b.vx += (ix * (fast ? FAST : RUN) - b.vx) * (1 - Math.exp(-(b.on ? 14 : 8) * dt)); if (b.on) b.coy = .1; else b.coy = Math.max(0, b.coy - dt);
  if (b.buf > 0 && b.coy > 0) { b.vy = HOP; b.buf = b.coy = 0; b.on = false; b.ride = null; b.jumped = true; }
  b.vy = Math.max(-17, b.vy - FALL * dt);
  let x = b.x + b.vx * dt; const lo = Math.floor(b.y + .06), hi = Math.floor(b.y + TALL - .02), s = Math.sign(x - b.x) || Math.sign(b.vx); if (s) { const e = Math.floor(x + s * HALF); for (let y = lo; y <= hi; y++) if (solid(L, e, y)) { x = s > 0 ? e - HALF - .001 : e + 1 + HALF + .001; b.vx = 0; break; } } b.x = x;
  const l = Math.floor(b.x - HALF + .02), r = Math.floor(b.x + HALF - .02); let y = b.y + b.vy * dt; const was = b.on; b.on = false; const ride = b.ride; b.ride = null; b.hard = false;
  if (b.vy <= 0) { let top = -9; for (let i = l; i <= r; i++) for (let j = Math.floor(b.y + .3); j >= Math.floor(y) - 1; j--) { const c = at(L, i, j); if (SOLID.has(c) || (c === '=' && b.drop <= 0 && b.y >= j + 1 - .02)) { if (j + 1 > top) { top = j + 1; b.hard = SOLID.has(c); } break; } }
    for (const m of L.movers) { const [mx, my] = moverAt(m, L.t), [, m0] = moverAt(m, L.t - dt); if (b.x > mx - HALF && b.x < mx + m.w + HALF && (m === ride || b.y >= m0 - .08) && y <= my + .02 && my > top) { top = my; b.hard = false; b.ride = m; } }
    if (y <= top + (was ? .03 : 0)) { if (b.vy < -5 && !was) b.landed = true; y = top; b.vy = 0; b.on = true; if (b.hard) b.safe = [b.x, top]; } else b.ride = null; }
  else { const j = Math.floor(y + TALL); let best = 9; for (let i = l; i <= r; i++) if (solid(L, i, j)) { const d = Math.abs(i + .5 - b.x); if (d < best) { best = d; bump = [i, j]; } } if (bump) { y = j - TALL - .001; b.vy = -1; } }
  b.y = y; return bump;
}
