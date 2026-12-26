import { T, V, uHatch, uNoise } from './kit.js';
export const SKIES = {
  noon: { top: '#38a9ee', low: '#c9f0ff', sun: '#fff3d6', pos: [9, 16, 10], i: 3.0, hemi: 1.0, ground: '#a9c98a' },
  after: { top: '#3f9fe6', low: '#ffe9c2', sun: '#ffe2ab', pos: [14, 13, 8], i: 3.1, hemi: .95, ground: '#c9b98a' },
  gold: { top: '#5c8fdc', low: '#ffd79a', sun: '#ffcf8a', pos: [16, 9, 6], i: 3.2, hemi: .85, ground: '#c9a27a' },
  dusk: { top: '#5a4fb0', low: '#ffa27a', sun: '#ffb27a', pos: [-13, 7, 9], i: 2.9, hemi: .95, ground: '#a77a8a' },
};
export function setup(renderer) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.toneMapping = T.NoToneMapping; }
// One geometry pass writes colour + (normal, distance); a screen pass turns the second into uneven ink lines and adds paper grain.
export function inkRenderer(r) {
  const rt = new T.WebGLRenderTarget(4, 4, { count: 2, type: T.HalfFloatType }); rt.textures[1].minFilter = rt.textures[1].magFilter = T.NearestFilter;
  const u = { c: { value: rt.textures[0] }, n: { value: rt.textures[1] }, uNoise, px: { value: new T.Vector2() }, w: { value: 1 }, wet: { value: 0 } };
  const q = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: u, transparent: true, blending: T.NoBlending, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `
    varying vec2 v;uniform sampler2D c,n,uNoise;uniform vec2 px;uniform float w,wet;
    void main(){ vec2 P=v/px/w; vec4 a1=texture2D(uNoise,P*.00156),a2=texture2D(uNoise,P*.0066+.31);
      vec2 o=v; if(wet>0.){ vec4 d=texture2D(uNoise,P*.0016+.5); o+=(d.rg-.5)*wet*.05*smoothstep(.55,.75,d.r); }
      vec2 p=o+((a1.rg-.5)*3.2+(a2.rg-.5)*1.3)*w*px; vec4 g=texture2D(n,p); float zc=texture2D(n,o).w, zo=g.w>0.?g.w:900.;
      float th=w*(zc>0.?mix(1.,.42,smoothstep(6.,34.,zc)):1.)*mix(.7,2.5,smoothstep(.25,.75,a1.b*.4+texture2D(uNoise,P*.0009+.7).r*.6)), e=0.;
      // 1/distance is linear across any flat surface, so comparing opposite samples ignores slanted ground and finds only true edges
      for(int i=0;i<4;i++){ float a=float(i)*.7854; vec2 d=vec2(cos(a),sin(a))*th*px; vec4 s=texture2D(n,p+d),q=texture2D(n,p-d); float zs=s.w>0.?s.w:900., zq=q.w>0.?q.w:900.;
        e=max(e,smoothstep(.009,.018,1.-(zo/zs+zo/zq)*.5)); if(g.w>0.){ float nr=smoothstep(50.,16.,zo)*.9; if(s.w>0.) e=max(e,smoothstep(.62,.95,1.-dot(g.xyz,s.xyz))*nr*step(abs(zs-zo)/zo,.05)); if(q.w>0.) e=max(e,smoothstep(.62,.95,1.-dot(g.xyz,q.xyz))*nr*step(abs(zq-zo)/zo,.05)); } }
      e*=mix(.72,1.,smoothstep(.25,.5,texture2D(uNoise,P*.02).r)); vec4 a=texture2D(c,o); vec3 rgb=a.a>0.?a.rgb/max(a.a,.001):vec3(0.);
      rgb=pow(clamp(rgb,0.,1.),vec3(1./2.2)); rgb*=1.+(a2.b-.5)*.06+(texture2D(uNoise,P*.0052).a-.5)*.075; e*=zc>0.?mix(1.,.35,smoothstep(14.,60.,zc)):1.;
      float al=max(a.a,e); gl_FragColor=vec4(mix(rgb,vec3(.115,.09,.2),e)*al,al); }` }));
  const qs = new T.Scene(); q.frustumCulled = false; qs.add(q); const qc = new T.Camera(), sz = new T.Vector2();
  const draw = (scene, cam, k = 1, i = 0, n = 1) => { /* view i of n, side by side */ r.getSize(sz); const vw = sz.x / n, vh = sz.y; r.getDrawingBufferSize(sz); sz.x = Math.ceil(sz.x / n); if (rt.width !== sz.x || rt.height !== sz.y) rt.setSize(sz.x, sz.y); u.px.value.set(1 / sz.x, 1 / sz.y); u.w.value = k; uHatch.value = k;
    r.setRenderTarget(rt); r.setClearColor(0, 0); r.clear(); r.render(scene, cam); r.setRenderTarget(null); r.setViewport(i * vw, 0, vw, vh); r.setScissor(i * vw, 0, vw, vh); r.setScissorTest(n > 1); r.render(qs, qc); r.setScissorTest(false); };
  draw.uniforms = u; draw.target = rt; return draw;
}
export function makeScene({ sky = 'noon', studio = null, area = 6, focus = [0, 0, 0], fog = null, shadow = 4096 } = {}) {
  const s = new T.Scene(), k = SKIES[sky];
  if (studio) s.background = new T.Color(studio);
  else { const m = new T.Mesh(new T.SphereGeometry(400, 32, 24), new T.ShaderMaterial({ side: 1, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color(k.top) }, b: { value: new T.Color(k.low) } }, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'layout(location=1) out highp vec4 gInk;uniform vec3 a,b;varying vec3 p;void main(){gInk=vec4(0.);gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.5,p.y)),1.);}' })); m.userData.noInk = true; s.add(m); if (fog) s.fog = new T.Fog(k.low, ...fog); }
  s.add(new T.HemisphereLight('#ffffff', studio ? '#c9b6ee' : k.shade || '#b7a6e6', studio ? 2.15 : k.hemi * 2.0));
  const L = new T.DirectionalLight(studio ? '#fff6e6' : k.sun, studio ? 2.5 : k.i * .86), d = V(...(studio ? [6, 8, 6] : k.pos)).normalize().multiplyScalar(area * 3);
  L.position.set(...focus).add(d); L.target.position.set(...focus); L.castShadow = true; L.shadow.mapSize.setScalar(shadow); Object.assign(L.shadow.camera, { left: -area, right: area, top: area, bottom: -area, near: .1, far: area * 7 }); L.shadow.normalBias = area * .0035; L.shadow.radius = 1.5; s.add(L, L.target); s.userData = { sun: L, hemi: s.children.find(o => o.isHemisphereLight), sky: s.children.find(o => o.material?.uniforms?.a) }; return s;
}
