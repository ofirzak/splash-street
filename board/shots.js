import{T,V,add,group,M,cyl,rbox,ball,texMat,textTex}from'/src/kit.js';import{makeScene}from'/src/stage.js';import{makeKid,makeCat,HEROES,RIVALS,customize,HAIR_COLORS,CLOTH_COLORS}from'/src/characters.js';import*as G from'/src/gear.js';import*as W from'/src/world.js';import*as N from'/src/network.js';import*as I from'/src/winter.js';
const cam=(p,t,f=30)=>{const c=new T.PerspectiveCamera(f,1,.05,900);c.position.set(...p);c.lookAt(...t);return c};
const floor=(s,y=0)=>{const m=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.17,color:'#12304d'}));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;s.add(m)};
const studio=(o={})=>{const s=makeScene({studio:'#fff',area:2.6,...o});s.background=null;floor(s);return s};
const put=(s,k,x=0,z=0,r=0,y=0,sc=1)=>{const o=k.root||k;o.position.set(x,y,z);o.rotation.y=r;o.scale.setScalar(sc);s.add(o);return k};
// poses
const run=(k,ph=1,lean=.14)=>{k.body.rotation.x=lean;k.body.position.y+=.05;const p=ph>0;k.feet(p?[-.1,.07,.2,-.45]:[-.1,.13,-.2,.8],p?[.1,.13,-.2,.8]:[.1,.07,.2,-.45]);if(!k.gun)k.hands(p?[-.36,.1,-.2]:[-.24,.22,.3],p?[.24,.22,.3]:[.36,.1,-.2],V(-.4,-.5,-.8),V(.4,-.5,-.8));k.head.rotation.x=-lean;return k};
const stance=(k)=>{k.body.position.y-=.035;k.feet([-.13,0,.13,0,-.15],[.13,0,-.13,0,.35]);return k};
const throwP=(k,b)=>{k.feet([-.13,0,.18,0,0],[.12,0,-.16,.2,.4]);k.body.rotation.x=-.06;k.body.rotation.y=-.35;k.head.rotation.y=.3;k.hands([-.3,.24,.28],[.45,.45,-.02],V(-1,-.5,0),V(1,-.2,-.3));if(b){k.body.add(b);b.position.set(.5,.62,-.0);b.scale.setScalar(1.25)}return k};
const wave=(k)=>{k.feet([-.09,0,0,0,-.2],[.09,0,.02,0,.25]);k.hands([-.25,.0,.12],[.45,.46,.08],V(-1,0,-.4),V(1,-.4,0));k.head.rotation.z=.07;return k};
const hips=(k)=>{k.feet([-.13,0,0,0,-.25],[.13,0,0,0,.25]);k.hands([-.26,.0,.11],[.26,.0,.11],V(-1,0,-.2),V(1,0,-.2));return k};
const cheer=(k)=>{k.hands([-.44,.48,.06],[.44,.48,.06],V(-1,0,0),V(1,0,0));k.head.rotation.x=-.1;return k};
const one=(k,o={})=>()=>{const s=studio();const c=k(s);return{w:o.w||560,h:o.h||640,scene:s,cam:cam(o.p||[0,1,6.2],o.t||[0,.79,0],o.f||18)}};
const H=HEROES,B=G.BLASTERS;
const rival=(n,l,x={})=>makeKid({...RIVALS[n],label:l,...x});
const world=()=>W.buildWorld();
export const SHOTS={
 noa_front:one(s=>{const k=put(s,hips(makeKid(H.noa)),0,0,0)}),
 noa_side:one(s=>put(s,stance(makeKid({...H.noa,gogglesDown:1,mood:'focus'})),0,0,.55).hold(B.pump(),[.07,.12,.29])),
 noa_back:one(s=>put(s,wave(makeKid(H.noa)),0,0,Math.PI-.45)),
 noa_run:one(s=>{const k=makeKid(H.noa);k.hold(B.whale(),[.1,.1,.34],[-.1,-.25,0]);put(s,run(k,1),0,0,.6)},{w:560}),
 adam_front:one(s=>put(s,wave(makeKid(H.adam)),0,0,0)),
 adam_side:one(s=>put(s,stance(makeKid({...H.adam,gogglesDown:1,mood:'focus'})),0,0,-.5).hold(B.shower(),[.07,.12,.29])),
 adam_back:one(s=>put(s,hips(makeKid(H.adam)),0,0,Math.PI+.5)),
 adam_run:one(s=>put(s,throwP(makeKid({...H.adam,mood:'wow'}),G.balloon('#8ddb3c',.115)),0,0,.25),{w:560}),
 cat:one(s=>put(s,makeCat(),0,0,.25),{w:520,h:520,p:[0,.7,4],t:[0,.3,0],f:10.5}),
 r_dash:one(s=>{const k=run(rival('dash','B'),-1);put(s,k,0,0,.3)}),
 r_shield:one(s=>{const k=stance(rival('shield','42'));k.hands([-.3,.02,.14],[.42,.14,.16]);const b=group(k.body,[.46,.1,.26],[0,.35,0]);add(b,rbox(.42,.86,.06,.2),M('#ffc91f',.35));add(b,rbox(.3,.7,.064,.14),M('#ff8a1f',.35));add(b,rbox(.09,.68,.07,.04),M('#fff',.35));put(s,k,0,0,-.05)}),
 r_lob:one(s=>put(s,throwP(rival('lob','cat'),G.balloon('#ff5fa2',.115)),0,0,.2)),
 r_scout:one(s=>{const k=stance(rival('scout','7'));k.hold(B.ducky(),[.3,.17,.24],[0,-.1,0]);k.hands([-.27,.0,.1],[.3,.06,.24]);put(s,k,0,0,.05)}),
 r_captain:one(s=>{const k=cheer(rival('captain','25',{mood:'wow'}));put(s,k,0,0,0,0,1.12)},{t:[0,.86,0],f:19.5}),
 r_soaked:one(s=>{const k=rival('scout','7',{mood:'soaked'});k.feet([-.12,0,.05,0,-.2],[.12,0,.05,0,.2]);k.hands([-.48,.22,.12],[.48,.22,.12],V(-.5,-1,0),V(.5,-1,0));k.head.rotation.z=.1;put(s,k);const g=new T.Group();let q=9;const rnd=()=>(q=q*16807%2147483647)/2147483647;G.burst(g,[.02,.5,.34],.8,rnd);for(let i=0;i<14;i++)add(g,ball(.014+rnd()*.018,10),M('#46c3f7',.06),[(rnd()-.5)*.8,.2+rnd()*1.2,.18+rnd()*.1]);add(g,cyl(.42,.42,.012,40),M('#6fd0f8',.05),[0,.006,.05],[0,0,0],[1.1,1,.75]);s.add(g)}),
 ...Object.fromEntries(Object.keys(B).map(n=>['g_'+n,()=>{const s=studio({area:.8}),g=B[n]();put(s,g,0,0,1.05,.2);return{w:640,h:440,scene:s,cam:cam([0,.62,2.6],[.05,n=='whale'?.24:n=='ducky'?.23:.22,0],{ducky:9.5,pump:12.5,shower:11.5,whale:15.5}[n])}}])),
 p_balloon:one(s=>{put(s,G.balloon('#ff5fa2',.13),-.13,0,.2,.14);put(s,G.balloon('#ffc91f',.13),.14,.05,.5,.14)},{w:440,h:360,p:[0,.55,3],t:[0,.17,0],f:9.5}),
 p_jumbo:one(s=>put(s,G.balloon('#8a4fe0',.21),0,0,.3,.21),{w:440,h:360,p:[0,.6,3],t:[0,.24,0],f:11}),
 p_sprinkler:one(s=>put(s,G.sprinkler(),0,0,.3),{w:440,h:360,p:[0,.8,3],t:[0,.12,0],f:9}),
 p_bottle:one(s=>put(s,G.bottle(1),0,0,.3),{w:440,h:360,p:[0,.55,3],t:[0,.2,0],f:9.5}),
 p_hydrant:one(s=>put(s,G.hydrant(),0,0,.45),{w:440,h:360,p:[0,1,4],t:[0,.4,0],f:14.5}),
 t_ball:one(s=>put(s,G.letterBall('C'),0,0,.15,.42),{w:440,h:400,p:[0,.7,4.2],t:[0,.42,0],f:13}),
 t_duck:one(s=>put(s,G.letterDuck('A'),0,0,1.05),{w:440,h:400,p:[0,.9,4.6],t:[0,.46,0],f:13.5}),
 t_kite:one(s=>put(s,G.letterKite('T'),0,0,-.25,1.15),{w:440,h:400,p:[0,1,5],t:[0,.85,0],f:19}),
 map(){const s=makeScene({sky:'noon',area:74});s.background=null;s.children.filter(c=>c.geometry?.type=='SphereGeometry').forEach(c=>s.remove(c));s.add(world());
  const rt=(ids,c,o)=>{const m=N.routePts(ids),k=new T.CatmullRomCurve3(m.map(p=>V(p[0],0,p[1])),false,'catmullrom',.15),L=k.getLength();for(let d=2;d<L-1;d+=3.6){const a=k.getPointAt(d/L),t=k.getTangentAt(d/L),x=a.x-t.z*o,z=a.z+t.x*o;const q=add(s,rbox(1.25,.3,2.2,.1),M(c),[x,W.ground(x,z)+.5,z],[0,Math.atan2(t.x,t.z),0]);q.castShadow=false}};
  rt(['H','Ha','Hc','Hb','C1','PS','C2','MK','E1','E2','PE','PW','SE','SW','TE','T'],'#ff2f55',.9);
  rt(['H','G0','G3','G2','C2','PL','M4','PW','N1','B','TN','T'],'#2350d8',-.9);
  rt(['H','W0','W2','M1','M2','M3','TE','T'],'#ffd400',-.9);
  [[-52.3,24],[1,12],[36,24],[24,-24],[-34,-17]].forEach(([x,z],i)=>{const y=i==4?6:0,p=group(s,[x,y,z]);add(p,cyl(.35,.35,9),'#fff',[0,4.5,0]).castShadow=false;const d=group(p,[0,11.5,0],[-.72,0,0]);for(const q of[add(d,cyl(4.6,4.6,1,40),'#fff',[0,0,0],[Math.PI/2,0,0]),add(d,cyl(3.9,3.9,1.1,40),'#1d1733',[0,0,.05],[Math.PI/2,0,0]),add(d,new T.CircleGeometry(3.6,32),texMat(textTex(''+(i+1),{fg:'#fff',bg:'#1d1733',size:1,font:'"Titan One"',weight:400}),.8),[0,0,.65])])q.castShadow=false});
  const c=cam([-5,170,128],[-5,0,0],32);c.near=20;return{w:1760,h:1100,scene:s,cam:c,ink:1}},
 z1(){const s=makeScene({sky:'noon',area:26,focus:[-42,0,26],fog:[60,190]});s.add(world());W.clouds(s);const c=cam([-61.5,2.7,26.3],[-40,2.5,25.6],48);return{w:1200,h:675,scene:s,cam:c}},
 z2(){const s=makeScene({sky:'noon',area:22,focus:[1,0,13],fog:[60,190]});s.add(world());W.clouds(s);return{w:1200,h:675,scene:s,cam:cam([-1,4.2,27],[1.5,1.6,8],46)}},
 z3(){const s=makeScene({sky:'after',area:22,focus:[36,0,24],fog:[60,190]});s.add(world());W.clouds(s);return{w:1200,h:675,scene:s,cam:cam([31.6,3.1,34.2],[37.2,2,20],52)}},
 z4(){const s=makeScene({sky:'gold',area:22,focus:[24,0,-24],fog:[60,200]});s.add(world());W.clouds(s);return{w:1200,h:675,scene:s,cam:cam([18,4.6,-9],[25,1,-26],52)}},
 z5(){const s=makeScene({sky:'dusk',area:26,focus:[-34,5,-22],fog:[60,200]});s.add(world());W.clouds(s);const c=makeCat();put(s,c,-32.7,-21.6,.3,10.98,2.3);return{w:1200,h:675,scene:s,cam:cam([-28.5,8.6,-7],[-33.7,12.2,-24],42)}},
...(()=>{const mz=k=>{k.root.updateMatrixWorld(true);return k.gun.root.localToWorld(V(...k.gun.muzzle)).toArray()};return{
 key(){const s=makeScene({sky:'after',area:15,focus:[0,0,-2],fog:[50,210]});s.add(W.streetSet());W.clouds(s,9,44);
  const n=stance(makeKid(H.noa));n.hold(B.pump(),[.02,.17,.32],[-.1,-.75,0]);n.head.rotation.y=-.12;put(s,n,.95,3.2,.0);
  put(s,throwP(makeKid(H.adam),G.balloon('#ff5fa2',.115)),2.3,2.8,-.4);
  put(s,run(rival('dash','C',{mood:'wow'}),-1),-3.9,-.2,.5);const a=rival('scout','A',{mood:'soaked'});cheer(a);put(s,a,-2.05,-1.5,.25);put(s,throwP(rival('lob','T'),G.balloon('#ffc91f',.11)),-.35,-2.8,.1);
  s.add(G.stream(mz(n),[-1.7,.66,-1.15],{lift:.45,r:.035,splash:1.1}));
  return{w:1920,h:1080,scene:s,cam:cam([.15,1.25,8.4],[.0,1.62,0],36)}},
 quiz(){const s=makeScene({sky:'noon',area:15,focus:[0,0,-2],fog:[50,210]});s.add(W.streetSet());W.clouds(s,9,44);
  const n=stance(makeKid(H.noa));n.hold(B.pump(),[.12,.17,.3],[-.03,-.2,0]);put(s,n,-1.0,2.4,Math.PI);
  put(s,run(rival('dash','54'),1),-4.1,-.6,.3);put(s,cheer(rival('shield','56',{mood:'wow'})),.15,-1.2,0,0,1.05);put(s,throwP(rival('lob','63'),G.balloon('#ff5fa2',.11)),2.5,-.6,-.15);put(s,run(rival('scout','48'),-1),4.7,-1.6,-.4);
  s.add(G.stream(mz(n),[-.28,.78,-.95],{lift:.4,r:.036,splash:.9}));put(s,G.bottle(1.1),-2.5,1.1,.3,.12);
  return{w:1440,h:810,scene:s,cam:cam([.45,2.35,7.4],[.45,1.25,-3],42)}},
 spell(){const s=makeScene({sky:'gold',area:16,focus:[24,0,-18],fog:[60,200]});s.add(world());W.clouds(s);
  const n=stance(makeKid(H.adam));n.hold(B.ducky(),[.12,.2,.33],[-.12,-.35,0]);put(s,n,22.9,-11.4,Math.PI);
  for(const[g,x,z,r,y,k]of[[G.letterDuck('A'),19.9,-15.2,-1.15,.0,1.15],[G.letterBall('T'),25.3,-15.6,-.1,1.35,1.15],[G.letterKite('R'),23.6,-16,.05,3.0,1.35],[G.letterBall('S','#8a4fe0','#8ddb3c','#ff5fa2'),28.4,-15,-.25,.42,1.25],[G.letterKite('P','#8ddb3c'),20.4,-16,.2,2.75,1.2]])put(s,g,x,z,r,y,k);
  s.add(G.stream(mz(n),[25.1,1.15,-15.1],{lift:.4,r:.032,splash:.9}));
  return{w:1440,h:810,scene:s,cam:cam([24.2,2.35,-6.4],[24.2,1.35,-17],42)}},
}})(),
};

const DEF={noa:{hair:5,vest:0,overalls:4,boots:2},adam:{hair:3,vest:5,overalls:1,boots:6}};
for(const h of['noa','adam'])for(const p of['hair','vest','overalls','boots'])for(let i=0;i<8;i++)SHOTS[`cu_${h}_${p}_${i}`]=one(s=>{const pick={...DEF[h],[p]:i},c=Object.fromEntries(Object.entries(pick).map(([k,v])=>[k,(k=='hair'?HAIR_COLORS:CLOTH_COLORS)[v]]));put(s,(h=='noa'?hips:wave)(makeKid(customize(H[h],c))),0,0,h=='noa'?.12:-.12)});

// winter toys
const IB=I.SNOW_BLASTERS;
for(const n in IB)SHOTS['w_'+n]=()=>{const s=studio({area:.8});put(s,IB[n](),0,0,1.05,.2);return{w:640,h:440,scene:s,cam:cam([0,.62,2.6],[.05,.23,0],{ducky:11,pump:13,shower:12,whale:15}[n])}};
SHOTS.w_balloon=one(s=>{put(s,I.snowman(.36),-.16,0,.2,.166);put(s,I.snowman(.31,'#1e88c9'),.17,.05,-.3,.143)},{w:440,h:360,p:[0,.55,3],t:[0,.18,0],f:11});
SHOTS.w_jumbo=one(s=>put(s,I.snowman(.5),0,0,.2,.23),{w:440,h:360,p:[0,.6,3],t:[0,.25,0],f:12});
SHOTS.w_sprinkler=one(s=>put(s,G.sprinkler(),0,0,.3),{w:440,h:360,p:[0,.8,3],t:[0,.12,0],f:9});
