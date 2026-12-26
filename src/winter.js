// Winter mode: snowball blasters, snow piles, little throwable snowmen, falling snow and the snowy colours of the neighbourhood.
import { T, V, M, glass, add, group, ball, caps, cyl, cone, tor, rbox, lathe, tube } from './kit.js';
const snow = () => M('#f7fbff', .8), ice = () => glass('#c4ecff', .5), coal = () => M('#1d2230', .5), carrot = () => M('#ff8a1f', .5);
// Same four slots as the summer blasters, but every shot is separate snowballs. rate = shots a second, n = balls a shot, shots = shots in a full tank.
export const ICE = {
  ducky: { speed: 11.5, rate: 4.6, n: 1, spread: .008, r: .075, pow: .8, shots: 30 },
  pump: { speed: 15, rate: 8.5, n: 1, spread: .022, r: .056, pow: .48, shots: 54 },
  shower: { speed: 10.5, rate: 2.5, n: 5, fan: .085, spread: .012, r: .06, pow: .42, shots: 20 },
  whale: { speed: 12.5, rate: 1.5, n: 1, spread: .004, r: .17, pow: 2.8, shots: 14, slow: .88, puff: 1.7 } };
export const SNOW_BLASTERS = {
  // Penguin Popper: a wind-up penguin that pops one ball at a time
  ducky() { const root = new T.Group(), n = M('#2b3a67', .35), w = snow(), o = M('#ffa62b', .35);
    add(root, ball(.105), n, [0, .03, -.01], [0, 0, 0], [.9, .92, 1.25]); add(root, ball(.09), w, [0, .0, .035], [0, 0, 0], [.82, .8, 1.18]); add(root, ball(.086), n, [0, .145, .06]); add(root, ball(.07), w, [0, .135, .085], [0, 0, 0], [.95, .85, .9]);
    add(root, cyl(.036, .046, .09), o, [0, .13, .175], [Math.PI / 2, 0, 0]); add(root, tor(.037, .011), '#fff', [0, .13, .22]);
    for (const s of [-1, 1]) { add(root, ball(.014, 14), coal(), [s * .042, .175, .138]); add(root, ball(.062), n, [s * .096, .03, -.02], [0, 0, s * .35], [.3, 1, .75]); }
    add(root, tor(.075, .02), M('#ff4d6a', .7), [0, .083, .045], [Math.PI / 2 - .25, 0, 0]); add(root, caps(.03, .07), o, [0, -.085, -.01]); add(root, cyl(.03, .03, .05), M('#ff4d6a', .4), [0, .06, -.15], [Math.PI / 2, 0, 0]);
    return { root, grip: [0, -.09, -.01], front: [-.02, -.06, .1], muzzle: [0, .13, .25] }; },
  // Snowball Slinger: a clear hopper of balls feeds a quick barrel
  pump() { const root = new T.Group(), b = M('#1e88c9', .35), r = M('#ff4d6a', .35), y = M('#ffd23f', .35);
    add(root, caps(.055, .3), b, [0, 0, .06], [Math.PI / 2, 0, 0]); add(root, lathe([[.035, 0], [.05, .03], [.115, .11], [.125, .15], [.12, .155]]), M('#8fd4f2', .3, { side: 2 }), [0, .045, -.03]);
    for (const [x, z, h] of [[0, 0, .19], [.06, .02, .175], [-.055, .03, .18], [.01, -.06, .178], [.0, .065, .176], [.005, .0, .135]]) add(root, ball(.045, 14), snow(), [x, h, z - .03]);
    add(root, cyl(.05, .05, .12), r, [0, -.055, .2], [Math.PI / 2, 0, 0]); for (const z of [.16, .2, .24]) add(root, tor(.05, .01), y, [0, -.055, z]);
    add(root, cyl(.052, .045, .1), y, [0, 0, .3], [Math.PI / 2, 0, 0]); add(root, tor(.05, .014), '#fff', [0, 0, .35]); add(root, caps(.032, .08), r, [0, -.095, -.06], [.25, 0, 0]); add(root, ball(.062), b, [0, -.005, -.17], [0, 0, 0], [.85, 1.1, 1]);
    return { root, grip: [0, -.1, -.06], front: [0, -.07, .2], muzzle: [0, 0, .37] }; },
  // Flurry Fan: five little pipes side by side
  shower() { const root = new T.Group(), p = M('#8a4fe0', .32), m = M('#4fd1c5', .35);
    add(root, caps(.045, .2), p, [0, 0, .0], [Math.PI / 2, 0, 0]); add(root, ball(.088), ice(), [0, .1, -.04]); add(root, ball(.072), snow(), [0, .09, -.04], [0, 0, 0], [1, .85, 1]); add(root, cyl(.032, .032, .04), m, [0, .19, -.04]);
    add(root, rbox(.26, .07, .09, .03), p, [0, 0, .15]); for (let i = -2; i <= 2; i++) { const g = group(root, [i * .05, 0, .17], [0, i * .16, 0]); add(g, cyl(.026, .024, .15), i % 2 ? '#fff' : m, [0, 0, .06], [Math.PI / 2, 0, 0]); add(g, tor(.026, .009), p, [0, 0, .135]); }
    add(root, caps(.032, .08), m, [0, -.085, -.07], [.25, 0, 0]); add(root, caps(.028, .05), m, [0, -.065, .1]);
    return { root, grip: [0, -.09, -.07], front: [0, -.08, .1], muzzle: [0, 0, .33] }; },
  // Polar Bear Roller: one giant snowball at a time
  whale() { const root = new T.Group(), w = M('#fdf7ec', .7), c = M('#57b7ea', .35), k = coal();
    add(root, ball(.155, 36), w, [0, .05, -.02], [0, 0, 0], [.98, .92, 1.35]); add(root, ball(.135, 36), w, [0, .1, .12]); for (const s of [-1, 1]) { add(root, ball(.045), w, [s * .095, .215, .09]); add(root, ball(.026, 14), M('#ffb3c1', .6), [s * .097, .217, .122]); add(root, ball(.017, 14), k, [s * .06, .165, .232]); add(root, ball(.06), w, [s * .13, -.05, .07], [0, 0, 0], [.8, .7, 1.2]); }
    add(root, cyl(.098, .085, .12), c, [0, .055, .27], [Math.PI / 2, 0, 0]); add(root, tor(.098, .02), '#fff', [0, .055, .33]); add(root, ball(.08), snow(), [0, .055, .31]); add(root, ball(.026, 16), k, [0, .165, .262], [0, 0, 0], [1.3, .9, .8]);
    add(root, tor(.128, .026), M('#ff4d6a', .7), [0, .06, .05], [.12, 0, 0]); add(root, caps(.034, .07), c, [0, -.12, -.05]); add(root, caps(.03, .05), c, [0, -.12, .15]);
    return { root, grip: [0, -.13, -.05], front: [0, -.13, .15], muzzle: [0, .055, .42] }; },
};
export function snowball(r = .1) { const g = new T.Group(); add(g, new T.IcosahedronGeometry(r, 2), snow()); for (let i = 0; i < 6; i++) { const a = i * 2.4, y = 1 - i / 2.5, q = Math.sqrt(Math.max(0, 1 - y * y)); add(g, ball(r * .34, 8), snow(), [Math.cos(a) * q * r * .78, y * r * .78, Math.sin(a) * q * r * .78]); } return g; }
// s = height in metres, origin at the middle so it tumbles nicely; hat and scarf colour vary
export function snowman(s = .34, col = '#ff4d6a') { const g = new T.Group(), k = group(g, [0, -s * .46, 0]); k.scale.setScalar(s); const w = snow(), c = M(col, .7), h = M('#2b3a67', .6);
  add(k, ball(.29, 26), w, [0, .25, 0], [0, 0, 0], [1, .9, 1]); add(k, ball(.215, 26), w, [0, .62, 0]); add(k, tor(.15, .055), c, [0, .46, 0], [Math.PI / 2, 0, 0]); add(k, caps(.045, .1), c, [.12, .36, .2], [-.3, 0, .2]);
  add(k, cone(.05, .2, 12), carrot(), [0, .61, .29], [Math.PI / 2, 0, 0]); for (const q of [-1, 1]) { add(k, ball(.033, 10), coal(), [q * .08, .69, .185]); add(k, cyl(.016, .022, .26, 6), M('#7a4a2e', .9), [q * .33, .38, .02], [0, 0, q * -1.05]); } for (const y of [.2, .32]) add(k, ball(.028, 10), coal(), [0, y, .27]);
  add(k, cyl(.2, .2, .035, 18), h, [0, .8, 0], [0, 0, .08]); add(k, cyl(.125, .14, .19, 18), h, [0, .9, 0], [0, 0, .08]); add(k, cyl(.146, .146, .045, 18), c, [0, .835, 0], [0, 0, .08]); return g; }
export function bigSnowman(col) { const g = new T.Group(), m = snowman(1.35, col); m.position.y = .62; g.add(m); return g; }
export function snowPile() { const g = new T.Group(), w = snow(), b = M('#dcebfa', .8); for (const [x, y, z, r] of [[0, .1, 0, .66], [.46, .05, .12, .42], [-.44, .05, .16, .44], [.1, .05, .46, .42], [-.08, .06, -.44, .44], [.02, .42, -.02, .42]]) add(g, new T.IcosahedronGeometry(r, 2), y > .3 || x ? w : b, [x, y, z], [x * 3, z * 5, 0], [1, .82, 1]);
  for (const [x, y, z] of [[.5, .12, .5], [-.62, .1, .42], [.05, .1, .84], [.2, .78, .05]]) add(g, ball(.13, 12), w, [x, y, z]); // ready-made balls lie around it
  const s = group(g, [.24, .74, -.12], [.32, .4, -.3]); add(s, cyl(.028, .028, .72), M('#b9773f', .8), [0, .3, 0]); add(s, rbox(.25, .05, .05, .02), M('#ff4d6a', .4), [0, .67, 0]); add(s, rbox(.26, .3, .04, .02), M('#ff4d6a', .4), [0, -.12, 0]);
  const f = group(g, [-.3, .3, -.2], [0, 0, .1]); add(f, cyl(.02, .02, 1.25), '#1e88c9', [0, .55, 0]); const t = new T.Shape(); t.moveTo(0, 0); t.lineTo(.42, -.14); t.lineTo(0, -.3); add(f, new T.ExtrudeGeometry(t, { depth: .015, bevelEnabled: false }), M('#1e88c9', .6), [0, 1.16, 0]); return g; }
export function snowBucket(s = 1) { const g = new T.Group(), c = M('#1e88c9', .4); add(g, cyl(.13, .095, .2, 24), c, [0, .1, 0]); add(g, tor(.13, .014), M('#ffd23f', .4), [0, .2, 0], [Math.PI / 2, 0, 0]); add(g, tor(.13, .01, Math.PI), M('#eef3f7', .4), [0, .2, 0], [.5, 0, 0]); for (const [x, y, z, r] of [[0, .21, 0, .11], [.05, .27, .02, .07], [-.045, .27, .03, .068], [0, .28, -.045, .066], [0, .33, 0, .06]]) add(g, ball(r, 14), snow(), [x, y, z]); g.scale.setScalar(s); return g; }
export function scarf(col) { const g = new T.Group(), a = M(col, .85), b = M('#fffaf0', .85); add(g, tor(.128, .046), a, [0, .335, -.002], [Math.PI / 2 + .12, 0, 0], [1.08, 1, 1]); for (const [y, m] of [[.27, a], [.21, b], [.15, a], [.1, b]]) add(g, rbox(.1, .062, .035, .012), m, [-.09, y, -.235 - (.27 - y) * .12], [.12, 0, .06]); return g; }
export const SCARVES = ['#ff4d6a', '#1e88c9', '#2fae5a', '#ffb71f', '#8a4fe0'];

// ---------------------------------------------------------------- the neighbourhood under snow
// Ground colours are swapped one by one; everything green turns to cold evergreen; the snow on roofs, trees and cars comes from the material.
const SWAP = { '7ecb4f': '#eaf2fb', '6bbb45': '#d9e6f5', '74c44d': '#e6eff9', c98d58: '#a9b8cf', '7d8796': '#93a3b8', efe6d3: '#f4f8fd', f0d7a2: '#bccde2', e2b878: '#c3cfe0', e6cf96: '#dbe6f3', '35b9ea': '#9fd9f2', f7dfa6: '#d5e1ef', ffe9b0: '#f7fbff', f6d5ae: '#c9d6e6', e8b98a: '#b3c4d9', '46c3f7': '#c3ecfb', '1aa3e8': '#c3ecfb' };
const memo = new Map(), hsl = {};
export function chill(c) { const k = c.getHexString(); let o = memo.get(k); if (!o) { o = new T.Color(); if (SWAP[k]) o.set(SWAP[k]); else { o.copy(c).getHSL(hsl); if (hsl.h > .22 && hsl.h < .43 && hsl.s > .15) o.setHSL(.42, hsl.s * .62, hsl.l * .8); } memo.set(k, o); } return c.copy(o); }
export const WINTER_SKIES = [
  { top: '#5fa8e2', low: '#e4f1fb', sun: '#fff4e2', pos: [9, 14, 10] }, { top: '#5fa8e2', low: '#e4f1fb', sun: '#fff4e2', pos: [9, 14, 10] }, { top: '#6f9fe0', low: '#fbe6dc', sun: '#ffe6c4', pos: [14, 12, 8] },
  { top: '#6a83d6', low: '#ffd0b8', sun: '#ffd3a6', pos: [16, 9, 6] }, { top: '#3c3a8c', low: '#e79ab8', sun: '#ffc0b0', pos: [-13, 8, 9] }];
// Snowflakes live in a box that moves with the camera, so a few hundred are enough. The graphics chip moves them.
export function flakes(n = 700) { const p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n * 3; i++) p[i] = Math.random(); for (let i = 0; i < n; i++) s[i] = Math.random(); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('s', new T.BufferAttribute(s, 1));
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, c: { value: V(0, 0, 0) }, h: { value: 800 } }, vertexShader: `attribute float s;uniform float t,h;uniform vec3 c;varying float a;void main(){vec3 b=vec3(30.,15.,30.),q=position*b;q.y-=t*(1.1+s*1.1);q.x+=sin(t*.7+s*40.)*.8+t*.35;q.z+=cos(t*.6+s*70.)*.6;
    q=mod(q-c+b*.5,b)-b*.5;vec4 v=viewMatrix*vec4(q+c,1.);gl_Position=projectionMatrix*v;a=smoothstep(.6,1.8,-v.z)*(1.-smoothstep(10.,15.,-v.z));gl_PointSize=clamp((.035+s*.05)*h/max(.6,-v.z),1.5,h*.03);}`,
    fragmentShader: 'layout(location=1) out highp vec4 gInk;varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gInk=vec4(0.);gl_FragColor=vec4(1.,1.,1.,a*.92*smoothstep(.5,.36,d));}' });
  const o = new T.Points(g, m); o.frustumCulled = false; o.renderOrder = 4; return o; }
