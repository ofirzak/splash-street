import { T, V, M, toon, lockGeo, glass, add, group, ball, caps, cyl, cone, tor, rbox, lathe, tube, canvasTex, texMat, textTex, stripes, solveIK, rng } from './kit.js';
// Look: stocky platform-hero body (big head, gloves, boots) + manga face and hair.
const R = 0.33;
const jaw = (g) => { const a = g.attributes.position; for (let i = 0; i < a.count; i++) { let x = a.getX(i), y = a.getY(i), z = a.getZ(i); const d = Math.max(0, -y / R - .12); x *= 1 - d * d * .52; if (z > 0) z *= 1 - d * d * .16; if (y < 0) y *= 1 - .06 * (1 - Math.abs(x) / R); a.setXYZ(i, x * 1.04, y * .95, z * .96); } g.computeVertexNormals(); return g; };
export function faceTex(f) {
  return canvasTex(1024, 1024, (c) => {
    const { eye = ['#5a2a12', '#e08a3a'], brow = '#2a1712', mood = 'happy', freckles, lash, cheek = 'rgba(240,84,84,.42)', sharp = 0, fang = true } = f, INK = '#1d1733';
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (const s of [-1, 1]) {
      const x = 512 + s * 196, y = 505; c.save(); c.translate(x, 520); c.scale(s * 1.3, 1.24); c.translate(0, -520); // draw each eye mirrored: +x is outward
      c.strokeStyle = cheek; c.lineWidth = 13; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(50 + i * 26, 644); c.lineTo(34 + i * 26, 680); c.stroke(); }
      const by = { wow: 268, focus: 352, soaked: 330, happy: 306 }[mood], inn = { focus: 46, wow: -4, soaked: -24, happy: 4 }[mood];
      c.fillStyle = brow; c.beginPath(); c.moveTo(-88, by + inn); c.quadraticCurveTo(4, by - 46, 118, by + 12 - inn * .5); c.quadraticCurveTo(20, by - 4, -80, by + inn + 36); c.closePath(); c.fill();
      if (mood === 'soaked') { c.strokeStyle = INK; c.lineWidth = 30; c.beginPath(); c.moveTo(-74, y - 60); c.lineTo(62, y + 2); c.lineTo(-74, y + 58); c.stroke(); c.restore(); continue; }
      const top = mood === 'focus' ? y - 78 : y - 142, bot = y + 126, w = 88;
      const p = new Path2D(); p.moveTo(-w + 8, top + 78); p.bezierCurveTo(-w + 26, top + 4, w - 36, top - 22, w, top + 62 + sharp * 14); p.bezierCurveTo(w + 14, y + 40, w - 14, bot, 8, bot); p.bezierCurveTo(-w + 6, bot, -w - 8, y + 34, -w + 8, top + 78); p.closePath();
      c.fillStyle = '#fffefa'; c.fill(p); c.save(); c.clip(p);
      c.fillStyle = 'rgba(120,110,190,.35)'; c.fillRect(-120, top - 30, 240, 76);
      const ix = -8, iy = y + 8, rx = mood === 'wow' ? 48 : 64, ry = mood === 'wow' ? 80 : 108, g = c.createLinearGradient(0, iy - ry, 0, iy + ry); g.addColorStop(0, INK); g.addColorStop(.42, eye[0]); g.addColorStop(1, eye[1]);
      c.fillStyle = g; c.beginPath(); c.ellipse(ix, iy, rx, ry, 0, 0, 7); c.fill(); c.lineWidth = 11; c.strokeStyle = INK; c.stroke();
      c.fillStyle = INK; c.beginPath(); c.ellipse(ix, iy - 8, rx * .42, ry * .46, 0, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ix - s * 24, iy - ry * .5, 27, 36, s * .35, 0, 7); c.fill(); c.beginPath(); c.ellipse(ix + s * 26, iy + ry * .5, 13, 18, 0, 0, 7); c.fill(); c.restore();
      c.strokeStyle = INK; c.fillStyle = INK; c.beginPath(); c.moveTo(-w - 2, top + 92); c.bezierCurveTo(-w + 20, top - 14, w - 40, top - 44, w + 34, top + 46 + sharp * 10); c.lineTo(w + 6, top + 74); c.bezierCurveTo(w - 40, top + 12, -w + 50, top + 22, -w - 2, top + 92); c.fill();
      if (lash) for (const [a, b, d, e] of [[w - 4, top + 32, w + 58, top - 2], [w - 34, top + 4, w + 14, top - 50]]) { c.lineWidth = 17; c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(a + 26, b - 6, d, e); c.stroke(); }
      c.lineWidth = 10; c.beginPath(); c.moveTo(-20, bot + 3); c.quadraticCurveTo(40, bot + 4, 66, bot - 34); c.stroke(); c.restore();
    }
    if (freckles) { c.fillStyle = 'rgba(150,70,40,.7)'; for (const [a, b] of [[-118, 700], [-88, 722], [-142, 730], [118, 700], [88, 722], [142, 730]]) { c.beginPath(); c.arc(512 + a, b, 9, 0, 7); c.fill(); } }
    c.strokeStyle = INK;
    if (mood === 'focus') { c.lineWidth = 17; c.beginPath(); c.translate(0,26);c.moveTo(430, 748); c.quadraticCurveTo(530, 806, 624, 716); c.stroke(); c.beginPath(); c.moveTo(612, 700); c.lineTo(640, 722); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(556, 762); c.lineTo(592, 742); c.lineTo(584, 788); c.closePath(); c.fill(); c.lineWidth = 9; c.stroke(); }
    else { const w = { wow: 60, soaked: 150, happy: 128 }[mood], h = { wow: 84, soaked: 136, happy: 116 }[mood], y = 742, m = new Path2D();
      if (mood === 'wow') m.ellipse(512, y + 46, w, h * .72, 0, 0, 7); else { m.moveTo(512 - w, y + 4); m.quadraticCurveTo(512, y + 30, 512 + w, y - 10); m.bezierCurveTo(512 + w * .8, y + h * 1.25, 512 - w * .75, y + h * 1.25, 512 - w, y + 4); } m.closePath();
      c.fillStyle = '#8c1f3b'; c.fill(m); c.save(); c.clip(m); c.fillStyle = '#ff7d86'; c.beginPath(); c.ellipse(520, y + h * 1.02, w * .62, h * .42, 0, 0, 7); c.fill();
      if (mood !== 'wow') { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(512 - w, y - 20); c.lineTo(512 + w, y - 20); c.lineTo(512 + w, y + 22); c.lineTo(512 - w, y + 34); c.fill(); if (fang) { c.beginPath(); c.moveTo(512 + w * .3, y + 20); c.lineTo(512 + w * .64, y + 20); c.lineTo(512 + w * .46, y + 62); c.fill(); } }
      c.restore(); c.lineWidth = 15; c.stroke(m); if (mood !== 'wow') { c.beginPath(); c.moveTo(512 + w - 6, y - 24); c.lineTo(512 + w + 14, y + 6); c.stroke(); } }
  });
}
// hair: a list of big locks. a = azimuth (0 = front, + = her left), e = elevation, dir = tip offset
function hair(head, style, color, o) {
  const m = M(color, .5), sh = add(head, jaw(new T.SphereGeometry(R * 1.05, 40, 30, 0, 7, 0, 1.75)), toon({ color, roughness: .5, side: 2 }), [0, .012, -.02], [-.42, 0, 0]);
  const at = (a, e, r = 1) => [Math.sin(a) * Math.cos(e) * R * r, Math.sin(e) * R * r * .97, Math.cos(a) * Math.cos(e) * R * r];
  const lock = (a, e, d, w, bend = .35) => { const b = at(a, e, .93), n = at(a, e, 1), q = [0, 1, 2].map(i => b[i] + n[i] * bend + d[i] * .45); return add(head, lockGeo([b, q, [b[0] + d[0], b[1] + d[1], b[2] + d[2]]], w), m); };
  const fringe = (dy = -.13, n = 5, sweep = .06, w = .085) => { for (let i = 0; i < n; i++) { const a = (i / (n - 1) - .5) * 1.75; lock(a, .92 - Math.abs(a) * .16, [Math.sin(a) * .14 + sweep, dy - .05 * (i % 2) - Math.abs(a) * .05, Math.cos(a) * .15], w, .3); } };
  const sides = (len, w = .075) => { for (const s of [-1, 1]) { lock(s * 1.32, .35, [s * .055, -len, .04], w, .22); lock(s * 1.7, .3, [s * .06, -len * .9, -.02], w * 1.1, .22); } };
  const nape = (len = .2) => { for (let i = 0; i < 7; i++) { const a = Math.PI + (i - 3) * .42; lock(a, .0, [Math.sin(a) * .1, -len - (i % 2) * .05, Math.cos(a) * .11], .09, .25); } };
  if (style === 'spiky') {
    for (const [a, e, d, w] of [[.6, 1.2, [.28, .4, -.12], .19], [-.4, 1.3, [-.05, .46, -.1], .2], [-1.2, .95, [-.3, .34, .02], .19], [1.4, .75, [.46, .2, -.02], .19], [2.3, 1.0, [.24, .4, -.26], .2], [-2.3, 1.0, [-.2, .38, -.3], .2], [Math.PI, .75, [.03, .26, -.48], .2], [-1.75, .5, [-.44, .12, -.12], .18], [1.85, .38, [.46, .02, -.16], .18], [2.6, .3, [.26, .02, -.42], .19], [-2.6, .3, [-.24, .04, -.42], .19], [Math.PI, .15, [0, -.08, -.42], .18], [1.8, .0, [.26, -.2, -.12], .13], [-1.8, .0, [-.26, -.2, -.12], .13], [2.5, -.1, [.18, -.2, -.24], .15], [-2.5, -.1, [-.18, -.2, -.24], .15]]) lock(a, e, d, w, .22);
    fringe(-.15, 5, .13, .1); nape(.16); sides(.19, .06);
  } else if (style === 'puffs') {
    fringe(-.1, 5, -.09, .1); sides(.18, .055); nape(.06); for (let i = 0; i < 9; i++) { const a = Math.PI + (i - 4) * .38; lock(a, .55, [Math.sin(a) * .1, -.2, Math.cos(a) * .12], .13, .25); }
    for (const s of [-1, 1]) { const g = group(head, [s * .33, .27, -.09]); add(g, ball(.155), m); for (let i = 0; i < 15; i++) { const y = 1 - 2 * (i + .5) / 15, a = i * 2.4 + 1, q = Math.sqrt(1 - y * y), n = V(Math.cos(a) * q, y, Math.sin(a) * q), tan = V(-n.z, .5, n.x).normalize(), b = n.clone().multiplyScalar(.1), p1 = n.clone().multiplyScalar(.24).addScaledVector(tan, .04), p2 = n.clone().multiplyScalar(.25).addScaledVector(tan, .17); add(g, lockGeo([b.toArray(), p1.toArray(), p2.toArray()], .088, .85), m); } add(head, tor(.085, .032), o.tie, [s * .235, .205, -.065], [Math.PI / 2 - .2, s * -.9, 0]); }
  } else if (style === 'pony') {
    fringe(-.15, 5, .07, .085); sides(.32, .06); nape(.03); add(head, tor(.06, .03), o.tie, [0, .24, -.3], [1.0, 0, 0]); for (const [x, y, z, w] of [[0, .02, -.36, .13], [.17, -.1, -.3, .11], [-.17, -.1, -.3, .11], [.08, -.3, -.26, .12], [-.08, -.34, -.24, .12]]) add(head, lockGeo([[0, .25, -.3], [x * .6, .36 + y * .2, -.3 + z * .55], [x, .2 + y, -.3 + z]], w), m);
  } else if (style === 'bob') { for (let i = 0; i < 7; i++) { const a = (i - 3) * .3; lock(a, .95, [Math.sin(a) * .13, -.2, Math.cos(a) * .16], .075, .3); } for (const s of [-1, 1]) for (let i = 0; i < 4; i++) lock(s * (1.25 + i * .4), .35, [s * (.09 - i * .02), -.42 + i * .02, .05 - i * .04], .11, .25); nape(.27); }
  else if (style === 'afro') { sh.scale.setScalar(1.12); for (let i = 0; i < 70; i++) { const y = 1 - 2 * (i + .5) / 70, a = i * 2.4, q = Math.sqrt(1 - y * y), x = Math.cos(a) * q, z = Math.sin(a) * q; if (y < (z > .1 ? .52 : -.3)) continue; add(head, ball(.12, 18), m, [x * R * 1.16, y * R * 1.16 + .03, z * R * 1.1]); } }
  else if (style === 'mane') { for (let i = 0; i < 11; i++) { const a = -2.6 + i * .52, up = Math.cos(a); lock(a, .75, [Math.sin(a) * .42, .26 + (i % 2) * .12, up * .14 - .14], .19, .32); } fringe(.02, 4, -.05, .1); for (let i = 0; i < 6; i++) { const a = Math.PI + (i - 2.5) * .5; lock(a, .15, [Math.sin(a) * .36, -.1, Math.cos(a) * .36], .17, .3); } }
  else { for (let i = 0; i < 6; i++) lock((i - 2.5) * .4, 1.0, [.2, .02 + (i % 2) * .1, .17], .13, .35); lock(2.8, 1.3, [.1, .2, -.05], .08, .3); sides(.13, .06); nape(.08); }
}
const ltc = new Map(); const labelTex = (s, o) => { if (!ltc.has(s)) ltc.set(s, textTex(s, o)); return ltc.get(s); };
export function makeKid(o) {
  const root = new T.Group(), k = { root }, H = .37, skin = M(o.skin, .6), body = k.body = group(root, [0, H, 0]), ov = M(o.shorts, .8);
  const top = o.stripe ? texMat(stripes(o.top, o.stripe, 8)) : M(o.top, .75), Z = .9;
  add(body, lathe([[0, -.09], [.12, -.085], [.19, -.03], [.205, .05], [.2, .13], [.18, .22], [.15, .29], [.09, .335], [0, .35]]), top, [0, 0, 0], [0, 0, 0], [1, 1, Z]);
  add(body, lathe([[0, -.1], [.13, -.095], [.2, -.035], [.214, .04], [.21, .085], [.2, .09]]), ov, [0, 0, 0], [0, 0, 0], [1, 1, Z]);
  add(body, cyl(.07, .08, .1), skin, [0, .35, 0]);
  if (o.bib) {
    add(body, new T.CylinderGeometry(.187, .215, .19, 24, 1, true, -.72, 1.44), toon({ color: o.shorts, roughness: .8, side: 2 }), [0, .16, 0], [0, 0, 0], [1, 1, Z]);
    for (const s of [-1, 1]) { add(body, tube([[s * .1, .235, .148], [s * .115, .315, .09], [s * .105, .34, 0], [s * .08, .28, -.125], [s * .03, .08, -.185]], .026), ov); add(body, ball(.03, 14), M(o.button || '#ffd43b', .3), [s * .1, .228, .163], [0, 0, 0], [1, 1, .5]); }
    add(body, rbox(.13, .085, .025, .012), M(o.pocket || o.shorts, .8), [0, .145, .186], [-.14, 0, 0]);
  }
  if (o.vest) {
    const v = toon({ color: '#fffdf6', roughness: .8, side: 2 }), b = o.big ? 1.0 : 1;
    add(body, lathe([[.232, -.02], [.232, .06], [.222, .15], [.2, .24], [.165, .305], [.1, .335]]), v, [0, 0, 0], [0, 0, 0], [b, 1, Z + .02]);
    add(body, tor(.232, .018), M(o.vest, .6), [0, -.018, 0], [Math.PI / 2, 0, 0], [b, Z + .02, 1]); for (const s of [-1, 1]) add(body, tor(.078, .02), M(o.vest, .6), [s * .188, .238, 0], [0, s * 1.3, 0], [.95, 1.1, 1]); add(body, tor(.1, .02), M(o.vest, .6), [0, .328, 0], [Math.PI / 2 + .1, 0, 0]);
    k.setLabel = (str) => { if (k.label === str) return; k.label = str; (k.labels || []).forEach(l => { body.remove(l); l.geometry.dispose(); }); const t = labelTex(str, { w: 360, h: 256, size: 1.0, fg: '#1d1733' });
      k.labels = [0, Math.PI].map(a => add(body, new T.CylinderGeometry(.211, .24, .26, 28, 1, true, a - .88, 1.76), texMat(t, .8, { transparent: true }), [0, .125, 0], [0, 0, 0], [1, 1, Z + .025])); };
    if (o.label) k.setLabel(o.label);
  }
  if (o.action) { // open utility vest: pouches, water vial, spare balloon. Never carries letters.
    const gap = .5, A = Math.PI * 2 - gap * 2, trim = M(o.trim, .7), pouch = M(o.pouch, .75);
    add(body, new T.LatheGeometry([[.243, .0], [.24, .07], [.228, .16], [.205, .245], [.165, .31], [.105, .345]].map(([a, b]) => new T.Vector2(a, b)), 40, gap, A), toon({ color: o.action, roughness: .7, side: 2 }), [0, 0, 0], [0, 0, 0], [1, 1, Z + .02]);
    const arc = (y, rad, t, c) => { const g = tor(rad, t, A); g.rotateX(Math.PI / 2); g.rotateY(-Math.PI / 2 + gap + Math.PI); g.scale(1, 1, Z + .02); add(body, g, c, [0, y, 0]); }; arc(.0, .243, .02, trim); arc(.135, .234, .014, M('#f4fbff', .5));
    for (const s of [-1, 1]) {
      const at = (a, y, rad) => group(body, [Math.sin(a) * rad * s, y, Math.cos(a) * rad * (Z + .02)], [0, a * s, 0]);
      add(body, tube([[s * .118, .0, .197], [s * .112, .16, .183], [s * .098, .26, .16], [s * .078, .34, .085]], .02), trim);
      const p = at(.95, .062, .255); add(p, rbox(.125, .115, .07, .024), pouch); add(p, rbox(.137, .052, .08, .02), trim, [0, .044, .002]); add(p, ball(.015, 12), M('#fff', .3), [0, .034, .044]);
      const q = at(.86, .2, .232); if (s > 0) { add(q, caps(.027, .06), M('#1aa3e8', .12), [0, .02, .014]); add(q, cyl(.022, .022, .03), M('#fff', .4), [0, .075, .014]); } else add(q, ball(.042), M(o.spare, .2), [0, .026, .02], [0, 0, 0], [1, 1.12, 1]); add(q, rbox(.085, .04, .07, .014), pouch, [0, -.012, .012]);
      add(body, ball(.09), trim, [s * .178, .285, 0], [0, 0, s * -.55], [1.05, .5, 1.05]);
    }
    add(body, tor(.108, .032), trim, [0, .33, -.006], [Math.PI / 2 + .22, 0, 0], [1.1, 1, 1]);
  }
  const limb = (x, y, a, b, mu, ml, ru, rl) => { const upper = group(body, [x, y, 0]), lower = group(upper, [0, -a, 0]); add(upper, caps(ru, a), mu, [0, -a / 2, 0]); add(lower, caps(rl, b), ml, [0, -b / 2, 0]); return { upper, lower, a, b }; };
  k.arms = [-1, 1].map(s => { const l = limb(s * .195, .262, .155, .15, skin, skin, .052, .048), gl = M(o.gloves || o.skin, .7);
    add(l.upper, cyl(.068, .085, .13), top, [0, -.045, 0]); add(l.upper, ball(.069), top);
    const h = l.hand = group(l.lower, [0, -.2, 0]); if (o.gloves) add(h, tor(.056, .024), M(o.gloveTrim || o.gloves, .7), [0, .06, 0], [Math.PI / 2, 0, 0]); add(h, ball(.085), gl, [0, 0, 0], [0, 0, 0], [1.02, 1, .86]); for (let i = -1; i < 2; i++) add(h, ball(.039, 16), gl, [i * .044, -.052, .026], [0, 0, 0], [.95, 1.15, 1.1]); add(h, ball(.037, 16), gl, [-s * .066, .012, .048], [0, 0, s * .5], [.9, 1.3, 1]); return l; });
  k.legs = [-1, 1].map(s => { const l = limb(s * .1, -.03, .13, .13, ov, o.boots ? ov : skin, .095, o.boots ? .085 : .06); if (!o.boots) add(l.upper, cyl(.1, .115, .11), ov, [0, -.075, 0]); else add(l.lower, tor(.085, .024), M(o.cuff || o.shorts, .8), [0, -.055, 0], [Math.PI / 2, 0, 0]);
    const f = l.foot = group(l.lower, [0, -.13, 0]), b = M(o.boots || o.shoes, .4), d = M(o.bootTrim || '#ffffff', .6);
    if (o.boots) { add(f, cyl(.098, .088, .09), b, [0, .025, 0]); add(f, tor(.095, .026), d, [0, .066, 0], [Math.PI / 2, 0, 0]); add(f, rbox(.17, .04, .1, .015), d, [0, .0, .045], [-.5, 0, 0]); } else add(f, cyl(.066, .064, .09), '#ffffff', [0, .03, 0]);
    add(f, ball(.112), b, [0, -.045, .062], [0, 0, 0], [1, .72, 1.5]); add(f, new T.SphereGeometry(.116, 24, 14, 0, 7, 0, 1.55), o.boots ? d : M('#fff', .6), [0, -.062, .128], [.25, 0, 0], [.96, .66, .98]); add(f, rbox(.23, .05, .345, .025), o.boots ? '#3a3358' : '#ffffff', [0, -.093, .06]); return l; });
  const head = k.head = group(body, [0, .33 + R * .9, .02]);
  add(head, jaw(ball(R, 56)), skin); for (const s of [-1, 1]) add(head, ball(.07, 18), skin, [s * R * 1.03, -.035, -.01], [0, 0, 0], [.5, 1.1, .85]);
  add(head, ball(.036, 16), skin, [0, -.07, R * .95], [0, 0, 0], [1.05, .8, .85]);
  const fm = toon({ transparent: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -2 }), fg = jaw(new T.SphereGeometry(R, 48, 48, Math.PI / 2 - .94, 1.88, Math.PI / 2 - .78, 1.62)); add(head, fg, fm, [0, 0, .004], [0, 0, 0], 1.006).castShadow = false;
  const moods = {}; k.setMood = mood => { if (k.mood === mood) return; k.mood = mood; const had = !!fm.map; fm.map = moods[mood] ??= faceTex({ ...o.face, mood }); if (!had) fm.needsUpdate = true; }; k.setMood(o.mood || 'happy');
  hair(head, o.hair, o.hairColor, o);
  if (o.band) add(head, tor(R * 1.09, .035), M(o.band, .7), [0, .15, .0], [Math.PI / 2 - .18, 0, 0], [1, 1, 1]);
  if (o.goggles) { // wide wrap-around lab goggles; k.goggles(true) pulls them down over the eyes
    const g = k.gog = group(head), rad = R * 1.1, W = .84, Hh = .105, path = [], bend = (u, v, q = rad) => V(Math.sin(u) * q, v, Math.cos(u) * q);
    for (let i = 0; i < 48; i++) { const t = i / 48 * Math.PI * 2, c = Math.cos(t), q = Math.sin(t), e = .5, u = Math.sign(c) * Math.abs(c) ** e * W, v = Math.sign(q) * Math.abs(q) ** e * Hh; path.push(bend(u, v + (v < 0 ? .045 * Math.exp(-((u / .17) ** 2)) : 0))); }
    const fr = M(o.goggles, .4); add(g, new T.TubeGeometry(new T.CatmullRomCurve3(path, true), 120, .026, 12, true), fr);
    const lens = new T.PlaneGeometry(2, 2, 30, 8), a = lens.attributes.position; for (let i = 0; i < a.count; i++) { const p = bend(a.getX(i) * W * .97, a.getY(i) * Hh * .95, rad * 1.012); a.setXYZ(i, p.x, p.y, p.z); } lens.computeVertexNormals(); k.lens = add(g, lens, M('#9fe8ff', .7, { transparent: true, opacity: .42, depthWrite: false, side: 2 }));
    for (const [u, w] of [[-.5, .07], [-.3, .03]]) { const q = new T.PlaneGeometry(1, 1, 4, 4), b = q.attributes.position; for (let i = 0; i < b.count; i++) { const y = b.getY(i), p = bend(u + b.getX(i) * w * 2 + y * .16, y * Hh * 1.4, rad * 1.02); b.setXYZ(i, p.x, p.y, p.z); } add(g, q, M('#fff', .7, { transparent: true, opacity: .8, depthWrite: false, side: 2 })); }
    add(g, new T.CylinderGeometry(rad, rad, .07, 48, 1, true, W, Math.PI * 2 - W * 2), toon({ color: o.strap, side: 2 })); for (const s of [-1, 1]) add(g, rbox(.045, .11, .07, .018), fr, bend(s * (W + .06), 0).toArray(), [0, s * W, 0]);
    k.goggles = (down) => { g.rotation.x = down ? 0 : -.66; g.position.set(0, down ? -.005 : .05, down ? .012 : .0); g.scale.setScalar(down ? 1.04 : 1.16); }; k.goggles(o.gogglesDown);
  }
  if (o.glasses) for (const s of [-1, 1]) { add(head, tor(.112, .018), M(o.glasses, .4), [s * .118, .0, R * .97], [0, s * .32, 0]); add(head, tube([[s * .225, .01, .265], [s * .32, .01, .12], [s * .345, 0, 0]], .015), M(o.glasses, .4)); }
  if (o.snorkel) { add(head, tube([[.25, -.17, .27], [.38, -.12, .18], [.41, .1, .06], [.42, .42, -.02]], .034), M('#ffc91f', .4)); add(head, tor(.034, .017), '#ff4d3d', [.42, .43, -.02], [Math.PI / 2, 0, 0]); }
  if (o.tank) { const g = group(body, [0, .17, -.31]); add(g, caps(.105, .14), M('#9fe8ff', .3, { transparent: true, opacity: .5, depthWrite: false })); add(g, caps(.085, .1), M('#1e9be0', .15), [0, -.02, 0]); add(g, cyl(.048, .055, .06), M(o.tank, .4), [0, .19, 0]); for (const y of [.055, -.065]) add(g, tor(.107, .02), M(o.tank, .4), [0, y, 0], [Math.PI / 2, 0, 0]); }
  if (o.ring) add(group(body, [0, -.06, 0], [.06, 0, 0]), tor(.3, .1), texMat(stripes('#ff5d4d', '#fff', 8, true), .25), [0, 0, 0], [Math.PI / 2, 0, 0]);
  k.hands = (l, r, hl = V(-.6, -.6, -.5), hr = V(.6, -.6, -.5)) => { solveIK(k.arms[0], V(...l), hl); solveIK(k.arms[1], V(...r), hr); };
  k.feet = (l, r) => { [l, r].forEach((t, i) => { const L = k.legs[i]; solveIK(L, V(t[0], t[1] - H + .118, t[2]), V(0, 0, 1)); const q = L.upper.quaternion.clone().multiply(L.lower.quaternion).invert(); L.foot.quaternion.copy(q).multiply(new T.Quaternion().setFromEuler(new T.Euler(t[3] || 0, t[4] || 0, 0))); }); };
  k.hold = (g, p = [.07, .13, .27], rot = [0, 0, 0]) => { k.gun = g; body.add(g.root); g.root.position.set(...p); g.root.rotation.set(...rot); g.root.scale.setScalar(1.25); g.root.updateMatrix(); const at = q => V(...q).applyMatrix4(g.root.matrix).toArray(); k.hands(at(g.front), at(g.grip)); };
  k.joints = [body, head, ...k.arms.flatMap(l => [l.upper, l.lower]), ...k.legs.flatMap(l => [l.upper, l.lower, l.foot]), ...(k.gog ? [k.gog] : [])]; k.H = H; k.face = fm;
  k.hands([-.33, .02, .06], [.33, .02, .06]); k.feet([-.12, 0, 0, 0, -.2], [.12, 0, 0, 0, .2]);
  return k;
}
export const HEROES = {
  noa: { skin: '#c07c4e', hair: 'puffs', hairColor: '#7a3c8c', tie: '#ffc91f', top: '#fff6e2', stripe: '#ff8fb8', shorts: '#12a59c', pocket: '#4ccdc0', cuff: '#4ccdc0', bib: true, boots: '#ffc91f', bootTrim: '#ff8a1f', action: '#ff5a6e', trim: '#8f1f55', pouch: '#ffc91f', spare: '#8ddb3c', goggles: '#ffc91f', strap: '#8f1f55', tank: '#ff5a6e', gloves: '#fff6e2', gloveTrim: '#ff5a6e', face: { eye: ['#6b2a12', '#ff9a3a'], brow: '#3a1a3e', lash: true } },
  adam: { skin: '#f6c79c', hair: 'spiky', hairColor: '#e0452f', top: '#fff6e2', stripe: '#7fd35a', shorts: '#ff8a1f', pocket: '#ffb04a', cuff: '#ffb04a', bib: true, button: '#fff6e2', boots: '#7a3fd0', bootTrim: '#4b2391', action: '#33407a', trim: '#1f2650', pouch: '#8ddb3c', spare: '#ff5fa2', goggles: '#8ddb3c', strap: '#1f2650', tank: '#8ddb3c', gloves: '#fff6e2', gloveTrim: '#7a3fd0', face: { eye: ['#0f5a4a', '#5fe08a'], brow: '#8f2a1a', freckles: true, sharp: 1 } },
};
export const RIVALS = {
  dash: { skin: '#efb487', hair: 'pony', hairColor: '#ff5fa2', tie: '#ffc91f', top: '#5b3fa8', shorts: '#5b3fa8', shoes: '#ff5fa2', vest: '#ff5fa2', face: { eye: ['#7a1550', '#ff8ac0'], brow: '#b32d6c', lash: true, sharp: 1 } },
  shield: { skin: '#8f5636', hair: 'afro', hairColor: '#2c1a2b', band: '#ff8a1f', top: '#ff8a1f', shorts: '#2a5fa0', shoes: '#ff8a1f', vest: '#ff8a1f', face: { eye: ['#4a2210', '#d98a3a'], brow: '#2c1a2b' } },
  lob: { skin: '#fbd6b0', hair: 'short', hairColor: '#f4c13a', glasses: '#7a3fd0', top: '#7a3fd0', shorts: '#4a5a86', shoes: '#7a3fd0', vest: '#7a3fd0', face: { eye: ['#1c4f9e', '#6fc3ff'], brow: '#b98618', freckles: true, fang: false } },
  scout: { skin: '#dba06c', hair: 'bob', hairColor: '#1f6b4a', top: '#2fae5a', shorts: '#8a5a2a', shoes: '#2fae5a', vest: '#2fae5a', face: { eye: ['#4a2a10', '#e0b03a'], brow: '#174f37', lash: true } },
  captain: { skin: '#d0895a', hair: 'mane', hairColor: '#f3e3b8', snorkel: true, top: '#12a5d8', stripe: '#ffffff', shorts: '#23306a', shoes: '#ffc91f', vest: '#ff5d4d', ring: true, face: { eye: ['#5a1a10', '#ffb03a'], brow: '#a98a4a', sharp: 1 } },
};
export function makeCat() {
  const root = new T.Group(), o = M('#f59a3c', .75), w = M('#fff6e8', .8), d = M('#d4711f', .75), k = { root };
  add(root, ball(.16), o, [0, .15, -.03], [0, 0, 0], [.95, 1.12, 1.0]); add(root, ball(.115), w, [0, .17, .062], [0, 0, 0], [.85, 1.2, .72]);
  add(root, ball(.1), o, [0, .26, .01]);
  for (const s of [-1, 1]) { add(root, ball(.08), o, [s * .115, .085, .02], [0, 0, 0], [.75, 1, 1.35]); add(root, ball(.045), w, [s * .1, .03, .12], [0, 0, 0], [1, .75, 1.35]); add(root, caps(.034, .15), o, [s * .05, .11, .115]); add(root, ball(.043), w, [s * .05, .03, .135], [0, 0, 0], [1, .75, 1.2]); }
  const h = k.head = group(root, [0, .41, .05]);
  add(h, ball(.165, 40), o, [0, 0, 0], [0, 0, 0], [1.12, .95, .95]); add(h, ball(.07), w, [0, -.055, .115], [0, 0, 0], [1.25, .82, .8]);
  for (const s of [-1, 1]) { const e = group(h, [s * .108, .135, -.005], [.05, 0, -s * .32]); add(e, cone(.068, .13, 20), o, [0, 0, 0], [0, 0, 0], [1, 1, .6]); add(e, cone(.042, .085, 20), '#ff9c94', [0, -.012, .026], [0, 0, 0], [1, 1, .45]);
    add(h, ball(.055, 24), M('#fffefa', .8), [s * .082, .015, .122], [0, s * .42, 0], [.86, 1.22, .5]); add(h, ball(.0475, 24), M('#1fae7a', .8), [s * .078, .01, .1375], [0, s * .42, 0], [.8, 1.2, .5]); add(h, ball(.034, 20), M('#1d1733', .8), [s * .077, .01, .1505], [0, s * .42, 0], [.75, 1.4, .5]); add(h, ball(.0155, 12), M('#fff', .8, { emissive: '#fff', emissiveIntensity: .7 }), [s * .08 + .014, .042, .165]);
    for (const j of [-1, 1]) add(h, tube([[s * .06, -.045, .165], [s * .15, -.035 + j * .012, .15], [s * .22, -.03 + j * .035, .11]], .0032, 12), '#fffdf6'); }
  add(h, ball(.018, 14), M('#ff7d78', .35), [0, -.028, .178], [0, 0, 0], [1.25, .8, .8]);
  for (const s of [-1, 1]) add(h, tor(.021, .0048, Math.PI), '#6b2420', [s * .021, -.055, .174], [Math.PI, 0, 0]);
  for (const x of [-.05, 0, .05]) add(h, caps(.0115, .055), d, [x, .125, .1 - Math.abs(x) * .25], [-.85, 0, x * -2]);
  for (const s of [-1, 1]) for (const y of [.13, .19]) add(root, caps(.012, .075), d, [s * .143, y, -.05], [Math.PI / 2, 0, 0]);
  add(root, tor(.093, .02), M('#19a7a0', .5), [0, .3, .03], [Math.PI / 2 + .1, 0, 0]); add(root, ball(.031), M('#ffd43b', .22, { metalness: .25 }), [0, .282, .128]);
  add(root, tube([[0, .06, -.16], [.14, .04, -.24], [.27, .1, -.16], [.27, .24, -.12], [.22, .32, -.13]], .036), o); add(root, ball(.043), w, [.22, .325, -.13]);
  return k;
}
// ---- player customisation: four key colours per hero; trims are derived so every mix still matches ----
export const HAIR_COLORS = ['#3d3550', '#7a4a2e', '#f0c040', '#e0452f', '#ff6fae', '#7a3c8c', '#2f7fd0', '#2f9e6a'];
export const CLOTH_COLORS = ['#ff5a6e', '#ff8a1f', '#ffc91f', '#5fb83a', '#12a59c', '#33407a', '#7a3fd0', '#f4efe4'];
const shift = (c, l, h = 0) => { const q = {}, k = new T.Color(c); k.getHSL(q, T.SRGBColorSpace); return '#' + k.setHSL((q.h + h + 1) % 1, q.s, T.MathUtils.clamp(q.l + l, .08, .95), T.SRGBColorSpace).getHexString(T.SRGBColorSpace); };
// Vests may not use the last (cream) colour: white vests always mean "answer".
export function customize(hero, { hair, vest, overalls, boots } = {}) {
  const o = { ...hero, face: { ...hero.face } };
  if (hair) { o.hairColor = hair; o.face.brow = shift(hair, -.16); }
  if (vest) { o.action = vest; o.trim = shift(vest, -.2, -.03); }
  if (overalls) { o.shorts = overalls; o.pocket = o.cuff = shift(overalls, .1); }
  if (boots) { o.boots = boots; o.bootTrim = shift(boots, -.13, -.02); }
  return o;
}
