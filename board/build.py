import json,os,datetime
B=dict(key='87b636bbc546d176edff1533f4f91d60',quiz='aeecc99fc53abe3f0c7e46df174d4d4f',spell='be4a48f77cc5a51450a5f1e4377e0058',map='9d43c4acb7c9db4849f243c06b104bf4',z1='2bc384bae038a5dc0749ab14a7d607b1',z2='7b3aff0f48449aa467d1b33359157798',z3='c513391898b85a4e94cb2d69e867db43',z4='6285d11b57e52e9b7b4757b9dfd3da58',z5='b45ed1230fc021ea7d2db899ab8a3b27',
noa_front='acd26c0ff296492f2cf84f93bdbab9d2',noa_side='ed54faae175cdb0df82b54cf524b2f8f',noa_back='1dbbead3839c036aea1418be697dde17',noa_run='e3314cb8d377bc9f6a03f9f71f4064c7',adam_front='9aed8d66e876380117b60f99dfbcdfc7',adam_side='d2abedd8fb7e1f4d0d8d5e9f7c89f299',adam_back='767734968133ec8633d0dfd912e9beee',adam_run='febc1eb18cd7efbb66df3282c7bae6c9',cat='19da0b3e9220dd21eb0f2b8d3e604dc8',
r_dash='02e3bf29475af07f712a59565c78fe48',r_shield='53447183663564315cc61cd1604b247b',r_lob='333ad2e70b7edb06dae0ecd5d5a1eec5',r_scout='d3b788a0156a77cfc73e92973d14f058',r_captain='84b96ce4405183eb6b73c3bf2906786d',r_soaked='079ea1ba4bd5a9e90d26c1d1d82b87fb',g_ducky='103b5bd68c251a5cc1fc221100e784ac',g_pump='a7b3497f19465e76cc1fba939519cf49',g_shower='f2bc3040a50bb4c4424b85ab44bfa8fc',g_whale='98c6c685f613bf42aa2d734b65c90e48',p_balloon='bb5933290fcaacfc677b73d4053e6abb',p_jumbo='fb2f98f3133e1ae1293768b7cfd54ff9',p_sprinkler='af13af07503e438cc85ba1acf8dcf1ce',p_bottle='c64ada9393b6405e58e1067b8b729449',p_hydrant='8743bdb4a5455c68c1ea5ad3754ce8a6',t_ball='03cb653cdc6c672f0f9f672d04321f96',t_duck='570246c0dbba589b3d06e8c2663b2cdf',t_kite='43ea001a42fdf10a65073ec6468ae525',
cu_noa_base='931d3585c0e44bfce49902390985b0ff',cu_noa_hair='a7b2d91f51270c80087e6ab0f01bd615',cu_noa_vest='46d4c5a0a457a07a0a4b5521f4db2b61',cu_noa_overalls='57c20e1bc921b0225c01aa89ed03b9af',cu_noa_boots='929bedbac7f6371b2ef066b62469d417',cu_adam_base='0f574f642f7cfb95d443527a67c473db',cu_adam_hair='555af71cd65da2fa4f9bf6c8f2646e3f',cu_adam_vest='7033812c33bffdf4c786fbda547253c0',cu_adam_overalls='4c04eab7c8e46ef3c09f2d91a2f8eb47',cu_adam_boots='042a040050b8579955f20235d85d7db3')
INK='#1d1733';T="font-family: 'Titan One', 'Rubik', sans-serif; font-weight: 400; line-height: 1.05"
def img(n,st,alt): return f'<img src="/_blob/{B[n]}" alt="{alt}" style="{st}">'
def h1(t,c=INK,s=60): return f'<h1 style="margin: 0; {T}; font-size: {s}px; color: {c}">{t}</h1>'
def h2(t,c=INK,s=30,x=''): return f'<h2 style="margin: 0; {T}; font-size: {s}px; color: {c}; {x}">{t}</h2>'
def p(t,s=20,c=INK,x=''): return f'<p style="margin: 0; font-size: {s}px; line-height: 1.4; color: {c}; {x}">{t}</p>'
BD=f'border: 4px solid {INK}; border-radius: 22px 18px 24px 16px'
def page(name,title,w,h,bg,body,script='',tw='{}'):
    pv=json.dumps({"$preview":{"width":w,"height":h}})
    s=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&amp;family=Titan+One&amp;display=swap" rel="stylesheet">
<style>
body{{margin:0}}
a{{color:#2350d8}}a:hover{{color:#1d1733}}
</style>
</helmet>
<div style="position: relative; width: {w}px; height: {h}px; box-sizing: border-box; overflow: hidden; background: {bg}; color: {INK}; font-family: 'Andika', 'Rubik', sans-serif">
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{pv}'>
{script or "class Component extends DCLogic { renderVals() { return {}; } }"}
</script>
</body>
</html>
'''
    open(f'project/{name}.dc.html','w').write(s); BOARDS[name+'.dc.html']=(title,w,h)
BOARDS={}
# 1 cover
page('Main','Splash Street, key art',1600,900,'#38a9ee',
 img('key','position: absolute; inset: 0; width: 1600px; height: 900px; object-fit: cover','Noa sprays a rival while Adam winds up a water balloon, with the tree house on the hill behind them')+
 f'<h1 style="position: absolute; left: 56px; top: 40px; margin: 0; {T}; font-size: 132px; line-height: .92; color: #ffd400; -webkit-text-stroke: 18px {INK}; paint-order: stroke fill">Splash<br>Street</h1>'
 f'<p style="position: absolute; left: 56px; bottom: 48px; margin: 0; width: 640px; box-sizing: border-box; padding: 18px 26px; background: #ffffff; {BD}; font-size: 25px; line-height: 1.35">Mitzi the cat is lost. Cross the neighbourhood, win the water fight, answer the questions and bring her home.</p>')
# 2 story
beats=[('Mitzi runs off','A garden sprinkler scares her. She bolts over the fence, and her bell rolls away in pieces.'),('The street is mid water fight','The neighbours will help, but only if you beat them at their own game: hit the right answer.'),('Four places, four bell pieces','Visit them in any order, by any route. Each piece makes her meow louder and shows which way she is.'),('The tree house at sunset','Beat Captain Cannonball, climb the ladder, ring the bell. Mitzi jumps into your arms.')]
page('Story','The story',1600,560,'#ff8a1f',
 img('cat','position: absolute; left: 30px; top: 40px; width: 500px','Mitzi, an orange tabby with green eyes, a teal collar and a gold bell')+
 f'<div style="position: absolute; left: 540px; top: 44px; width: 1010px; display: flex; flex-direction: column; gap: 26px">{h1("Bring Mitzi home")}<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px">'+''.join(f'<div style="background: #fff; {BD}; padding: 18px 22px; display: flex; flex-direction: column; gap: 8px">{h2(a,s=25)}{p(b,19)}</div>' for a,b in beats)+'</div></div>')
# 3 heroes
def hero(n,name,bg,tag,txt,notes):
    return f'<div style="position: absolute; left: {0 if n=="noa" else 800}px; top: 0; width: 800px; height: 1160px; background: {bg}">'+\
    f'<div style="position: absolute; left: 48px; top: 40px; width: 700px; display: flex; flex-direction: column; gap: 8px">{h1(name,s=76)}{p("<strong>"+tag+"</strong> "+txt,21)}</div>'+\
    img(n+'_front','position: absolute; left: -20px; top: 205px; width: 500px',f'{name}, front view')+img(n+'_run','position: absolute; left: 375px; top: 205px; width: 440px',f'{name} in action')+\
    img(n+'_side','position: absolute; left: 20px; top: 735px; width: 340px',f'{name} aiming with goggles down')+img(n+'_back','position: absolute; left: 290px; top: 735px; width: 340px',f'{name}, back view')+\
    f'<div style="position: absolute; left: 600px; top: 760px; width: 172px; display: flex; flex-direction: column; gap: 12px">'+''.join(f'<div>{h2(a,s=19)}{p(b,16)}</div>' for a,b in notes)+'</div></div>'
page('Heroes','The two heroes',1600,1160,'#ffc91f',
 hero('noa','Noa','#ffd23f','Fearless planner.','Runs straight in, and always has a spare balloon. Both heroes play exactly the same; the choice is only about who you want to be.',[('Lab goggles','Up when exploring, down when aiming.'),('Action vest','Pouches for bottles and balloons.'),('Overalls','Teal, rolled into the boots.'),('Boots','Big soles, big splashes.')])+
 hero('adam','Adam','#5cc4f5','Cheerful inventor.','Built his own shower-head blaster and has a plan for everything, most of which involve more water. Same speed, same tank, same skills as Noa.',[('Lab goggles','Lime frame, seen from afar.'),('Action vest','Navy, with a water vial on top.'),('Back tank','Shows how much water is left.'),('Boots','Purple, always a bit muddy.')]))
# 4 customise
def layers(h):
    o=img(f'cu_{h}_base','position: absolute; left: 0; top: 0; width: 735px; height: 840px',f'{h.title()} in the chosen colours')
    for k in('overalls','boots','vest','hair'): o+=f'<img src="/_blob/{B[f"cu_{h}_{k}"]}" alt="" style="position: absolute; top: 0; left: {{{{ {k}X }}}}; width: 5880px; max-width: none; height: 840px">'
    return o
btn=f"min-height: 56px; padding: 0 26px; font: 400 23px 'Titan One', sans-serif; color: {INK}; {BD}; cursor: pointer"
page('Customise','Choose your colours',1600,900,'#8fe0c4',
 f'<div style="position: absolute; left: 40px; top: 40px; width: 735px; height: 820px; overflow: hidden; background: #fff3a8; {BD}; box-sizing: border-box"><sc-if value="{{{{ isNoa }}}}" hint-placeholder-val="{{{{ true }}}}"><div style="position: absolute; inset: 0">{layers("noa")}</div></sc-if><sc-if value="{{{{ isAdam }}}}" hint-placeholder-val="{{{{ false }}}}"><div style="position: absolute; inset: 0">{layers("adam")}</div></sc-if></div>'
 f'<div style="position: absolute; left: 830px; top: 40px; width: 720px; display: flex; flex-direction: column; gap: 20px">{h1("Make them yours")}{p("Players recolour hair, vest, overalls and boots on either hero. Trims and laces adjust by themselves, so every mix still matches. Try it here.",20)}'
 f'<div style="display: flex; gap: 14px"><button onClick="{{{{ pickNoa }}}}" aria-pressed="{{{{ isNoa }}}}" style="{btn}; background: {{{{ noaBg }}}}">Noa</button><button onClick="{{{{ pickAdam }}}}" aria-pressed="{{{{ isAdam }}}}" style="{btn}; background: {{{{ adamBg }}}}">Adam</button></div>'
 '<sc-for list="{{ rows }}" as="row" hint-placeholder-count="4"><div style="display: flex; flex-direction: column; gap: 15px"><h2 style="margin: 0; '+T+'; font-size: 24px">{{ row.label }}</h2><div style="display: flex; gap: 14px"><sc-for list="{{ row.colors }}" as="c" hint-placeholder-count="8"><button onClick="{{ c.pick }}" aria-label="{{ c.name }}" aria-pressed="{{ c.on }}" style="width: 62px; height: 56px; padding: 0; cursor: pointer; border: 4px solid '+INK+'; border-radius: 18px 14px 20px 13px; background: {{ c.hex }}; box-shadow: {{ c.ring }}"></button></sc-for></div></div></sc-for>'
 f'<div style="display: flex; gap: 14px; padding-top: 6px"><button onClick="{{{{ surprise }}}}" style="{btn}; background: #ff8fb8">Surprise me</button><button onClick="{{{{ reset }}}}" style="{btn}; background: #fff">Start over</button></div></div>',
'''const HAIR = [['Midnight', '#3d3550'], ['Brown', '#7a4a2e'], ['Blonde', '#f0c040'], ['Red', '#e0452f'], ['Pink', '#ff6fae'], ['Purple', '#7a3c8c'], ['Blue', '#2f7fd0'], ['Green', '#2f9e6a']];
const CLOTH = [['Coral', '#ff5a6e'], ['Orange', '#ff8a1f'], ['Yellow', '#ffc91f'], ['Green', '#5fb83a'], ['Teal', '#12a59c'], ['Navy', '#33407a'], ['Purple', '#7a3fd0'], ['Cream', '#f4efe4']];
const START = { noa: { hair: 5, vest: 0, overalls: 4, boots: 2 }, adam: { hair: 3, vest: 5, overalls: 1, boots: 6 } };
const PARTS = [['hair', 'Hair'], ['vest', 'Vest'], ['overalls', 'Overalls'], ['boots', 'Boots']];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { hero: 'noa', noa: { ...START.noa }, adam: { ...START.adam } }; }
  renderVals() {
    const h = this.state.hero, look = this.state[h], set = (v) => this.setState({ [h]: v }), out = {
      isNoa: h === 'noa', isAdam: h === 'adam', noaBg: h === 'noa' ? '#ffd400' : '#ffffff', adamBg: h === 'adam' ? '#ffd400' : '#ffffff',
      pickNoa: () => this.setState({ hero: 'noa' }), pickAdam: () => this.setState({ hero: 'adam' }), reset: () => set({ ...START[h] }),
      surprise: () => set(Object.fromEntries(PARTS.map(([k]) => [k, Math.floor(Math.random() * (k === 'vest' ? 7 : 8))]))),
      rows: PARTS.map(([k, label]) => ({ label, colors: (k === 'hair' ? HAIR : k === 'vest' ? CLOTH.slice(0, 7) : CLOTH).map(([name, hex], i) => ({ name: label + ': ' + name, hex, on: look[k] === i, ring: look[k] === i ? '0 0 0 5px #ffffff, 0 0 0 9px #1d1733' : 'none', pick: () => set({ ...look, [k]: i }) })) })),
    };
    for (const [k] of PARTS) out[k + 'X'] = (-735 * look[k]) + 'px';
    return out;
  }
}''')
# 5 rivals
rv=[('r_dash','Zoomer','Sprints between cover. Fast, but one splash soaks her.','#ffb3d3'),('r_shield','Blocker','Hides behind a boogie board. Lob a balloon over it.','#ffc98a'),('r_lob','Lobber','Throws balloons in a high arc. Watch for the shadow.','#cdb6f5'),('r_scout','Sneak','Pops out from hedges and side alleys.','#a9e6b4')]
page('Rivals','The neighbours',1600,960,'#38a9ee',
 f'<div style="position: absolute; left: 50px; top: 40px; width: 1500px; display: flex; flex-direction: column; gap: 8px">{h1("The neighbours")}{p("Nobody gets hurt: a soaked kid laughs, shakes off and sits out. White vests carry the answers, front and back, so heroes never wear white vests.",22)}</div>'
 '<div style="position: absolute; left: 50px; top: 190px; width: 1500px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px">'+''.join(f'<div style="background: {c}; {BD}; height: 400px; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; padding: 6px 18px 0"><div style="width: 330px; height: 285px; flex: none; overflow: hidden; position: relative">{img(k,"position: absolute; left: 15px; top: -48px; width: 300px",n)}</div><div style="align-self: stretch">{h2(n,s=28)}{p(t,18)}</div></div>' for k,n,t,c in rv)+'</div>'
 f'<div style="position: absolute; left: 50px; top: 614px; width: 930px; height: 310px; box-sizing: border-box; background: #ffd23f; {BD}; overflow: hidden">{img("r_captain","position: absolute; left: 0px; top: -10px; height: 330px","Captain Cannonball")}<div style="position: absolute; left: 310px; top: 36px; width: 580px; display: flex; flex-direction: column; gap: 10px">{h2("Captain Cannonball",s=42)}{p("The big kid guarding the tree house. Three rounds, three question types. After each right answer the swim ring loses air; when it is flat, the Captain gives up and helps you up the ladder.",20)}</div></div>'
 f'<div style="position: absolute; left: 1000px; top: 614px; width: 550px; height: 310px; box-sizing: border-box; background: #ffffff; {BD}; overflow: hidden">{img("r_soaked","position: absolute; left: -10px; top: 2px; height: 300px","A soaked rival laughing")}<div style="position: absolute; left: 262px; top: 40px; width: 260px; display: flex; flex-direction: column; gap: 10px">{h2("Soaked",s=32)}{p("Right answer: big splash and a star. Wrong answer: they duck, giggle and splash you back.",19)}</div></div>')
# 6 gear
def bars(v): return ''.join(f'<div style="display: grid; grid-template-columns: 74px minmax(0, 1fr); gap: 10px; align-items: center; font-size: 17px"><span>{a}</span><div style="height: 14px; background: #fff; border: 3px solid {INK}; border-radius: 9px; overflow: hidden"><div style="width: {b*20}%; height: 100%; background: #1a8fd6"></div></div></div>' for a,b in zip(('Tank','Reach','Spread'),v))
gs=[('g_ducky','Ducky Squirt','You start with it. Forgiving and easy to aim.',(3,2,1),'#5cc4f5'),('g_pump','Pump Splasher','Hold to pump, let go for a long shot.',(3,5,1),'#8fe0c4'),('g_shower','Shower Fan','Wide spray. Bad for picking one answer.',(3,1,5),'#ffd23f'),('g_whale','Big Whale','One huge wave, then it needs a refill.',(5,4,4),'#ff9d8f')]
th=[('p_balloon','Balloon','Goes over shields.'),('p_jumbo','Jumbo','Soaks a whole group.'),('p_sprinkler','Sprinkler','Set down, guards a path.')]
rf=[('p_bottle','Water bottle','Refills a third of the tank.'),('p_hydrant','Hydrant','Full refill. Takes 3 seconds.')]
tg=[('t_ball','Beach ball','Bounces.'),('t_duck','Roller duck','Rolls in lines.'),('t_kite','Kite','Drifts up high.')]
def mini(t,items,bg,x,w): return f'<div style="position: absolute; left: {x}px; top: 640px; width: {w}px; height: 320px; box-sizing: border-box; background: {bg}; {BD}; padding: 20px 14px">{h2(t,s=28,x="padding-left: 10px")}<div style="display: flex; gap: 6px; padding-top: 6px">'+''.join(f'<div style="flex: 1 1 0; min-width: 0; text-align: center">{img(k,"width: 100%; height: 125px; object-fit: contain",n)}{h2(n,s=20)}{p(d,17)}</div>' for k,n,d in items)+'</div></div>'
page('Gear','Water gear',1600,1000,'#ff5a7a',
 f'<div style="position: absolute; left: 50px; top: 36px; width: 1500px; display: flex; flex-direction: column; gap: 6px">{h1("Water gear")}{p("Every blaster is an obvious bath toy: animals, pumps and shower heads. No triggers or barrels that look real.",22)}</div>'
 '<div style="position: absolute; left: 50px; top: 170px; width: 1500px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px">'+''.join(f'<div style="background: {c}; {BD}; height: 446px; box-sizing: border-box; padding: 10px 20px; display: flex; flex-direction: column; gap: 7px">{img(k,"width: 100%; height: 210px; object-fit: contain",n)}{h2(n,s=28)}{p(d,18)}{bars(v)}</div>' for k,n,d,v,c in gs)+'</div>'
 +mini('Throw',th,'#cdb6f5',50,570)+mini('Refill',rf,'#fff',640,390)+mini('Letter targets',tg,'#ffe28a',1050,500))
# 7 map
rt=[('#ff2f55','Main streets','Wide and easy to follow. Most water bottles, calm rivals.'),('#2350d8','Garden lane','Back gardens, the playground, then the wooden bridge.'),('#ffd400','Quick way','Shortest of the three, with sneaks in the hedges and few refills.')]
pl=['Home street','Playground','Market','Pool','Tree house']
page('Map','Neighbourhood map',1600,1180,'#5cc4f5',
 f'<div style="position: absolute; left: 50px; top: 36px; width: 1500px; display: flex; flex-direction: column; gap: 6px">{h1("Many ways to Mitzi")}{p("Players choose their own way. Between any two of the five places there are at least three routes that never share a street. The coloured lines are three examples from home to the tree house.",22)}</div>'
 +img('map','position: absolute; left: 50px; top: 178px; width: 1500px','Map of the neighbourhood with streets, garden lanes, a creek with a bridge and stepping stones, five numbered places and three routes')+
 f'<div style="position: absolute; left: 50px; top: 912px; width: 1500px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px">'+''.join(f'<div style="background: #fff; {BD}; padding: 18px 20px; display: flex; flex-direction: column; gap: 10px"><div style="height: 16px; border: 3px solid {INK}; border-radius: 9px; background: {c}"></div>{h2(n,s=26)}{p(d,19)}</div>' for c,n,d in rt)+
 f'<div style="background: {INK}; border-radius: 22px 18px 24px 16px; padding: 18px 22px; display: flex; flex-direction: column; gap: 4px">'+''.join(f'<div style="display: flex; gap: 12px; font-size: 20px; line-height: 1.55; color: #fff"><strong style="{T}; line-height: 1.55; color: #ffd400">{i+1}</strong><span>{n}</span></div>' for i,n in enumerate(pl))+'</div></div>')
# 8 places
zs=[('z1','Home street','Midday. Learn to move, aim and refill.',0,0,960,540),('z2','Playground','Midday. Climb and slide to get above rivals.',960,0,640,360),('z3','Market','Afternoon. Tight stalls, counting and money questions.',960,360,640,360),('z4','Pool','Golden hour. Moving letters, spelling, endless refills.',960,720,640,360),('z5','Tree house','Sunset. Captain Cannonball, then Mitzi.',0,540,960,540)]
page('Places','The five places',1600,1080,INK,''.join(f'<div style="position: absolute; left: {x}px; top: {y}px; width: {w}px; height: {h}px; overflow: hidden; box-sizing: border-box; border: 4px solid {INK}">{img(k,"width: 100%; height: 100%; object-fit: cover; display: block",n)}<div style="position: absolute; left: 16px; bottom: 16px; max-width: {w-60}px; box-sizing: border-box; background: #fff; {BD}; padding: 10px 18px">{h2(n,s=34 if w>700 else 26)}{p(d,19 if w>700 else 17)}</div></div>' for k,n,d,x,y,w,h in zs))
# HUD
drop=lambda s,c='#1a8fd6':f'<svg aria-hidden="true" width="{s}" height="{s}" viewBox="0 0 24 24"><path d="M12 2C8 8 5 11 5 15a7 7 0 0 0 14 0c0-4-3-7-7-13z" fill="{c}" stroke="{INK}" stroke-width="2"/></svg>'
star=lambda s:f'<svg aria-hidden="true" width="{s}" height="{s}" viewBox="0 0 24 24"><path d="M12 2l3 7 7 .6-5.400 4.700 1.700 7.200L12 17.600 5.700 21.500l1.700-7.200L2 9.600 9 9z" fill="#ffd400" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/></svg>'
def hud(top,tank,label,shots,balloons,stars,ax,ay,hint):
    return f'<div style="position: absolute; left: 50%; top: 24px; transform: translateX(-50%); background: #fff; border: 5px solid {INK}; border-radius: 28px 22px 30px 20px; padding: 14px 34px; display: flex; align-items: center; gap: 24px; white-space: nowrap">{top}</div>'\
    f'<div style="position: absolute; left: 24px; top: 24px; width: 250px; box-sizing: border-box; background: #fff; {BD}; padding: 10px 14px"><div style="font-size: 17px; font-weight: 700">Dryness</div><div style="display: flex; gap: 4px; padding-top: 4px">{drop(34,"#ffd400")*4}{drop(34,"#ffffff")}</div></div>'\
    f'<div style="position: absolute; right: 24px; top: 24px; background: #fff; {BD}; padding: 8px 18px; display: flex; align-items: center; gap: 10px; {T}; font-size: 34px">{star(38)}{stars}</div>'\
    f'<div style="position: absolute; right: 24px; bottom: 24px; width: 330px; box-sizing: border-box; background: #fff; {BD}; padding: 12px 18px; display: flex; flex-direction: column; gap: 8px"><div style="display: flex; justify-content: space-between; font-size: 18px; font-weight: 700"><span>{label}</span><span>{shots}</span></div><div style="height: 26px; border: 4px solid {INK}; border-radius: 14px; overflow: hidden; background: #dff4ff"><div style="width: {tank}%; height: 100%; background: #1a8fd6"></div></div><div style="font-size: 17px">{balloons}</div></div>'\
    f'<div style="position: absolute; left: 24px; bottom: 24px; background: {INK}; color: #fff; border-radius: 16px 20px 14px 18px; padding: 10px 18px; font-size: 18px">{hint}</div>'\
    f'<svg aria-hidden="true" width="84" height="84" viewBox="0 0 84 84" style="position: absolute; left: {ax-42}px; top: {ay-42}px"><circle cx="42" cy="42" r="28" fill="none" stroke="{INK}" stroke-width="9"/><circle cx="42" cy="42" r="28" fill="none" stroke="#fff" stroke-width="4"/></svg>'
page('PlayQuiz','In play: hit the answer',1440,810,'#38a9ee',img('quiz','position: absolute; inset: 0; width: 1440px; height: 810px','Noa sprays the rival whose vest says 56')+hud(f'<h1 style="margin: 0; {T}; font-size: 62px">7 × 8 = ?</h1>',55,'Pump Splasher','11 / 20','Balloons: 3','12',683,515,'Bell piece this way: past the big tree'))
slot=lambda c,on:f'<span style="display: inline-flex; align-items: center; justify-content: center; width: 68px; height: 74px; box-sizing: border-box; border: 4px solid {INK}; border-radius: 14px 12px 16px 11px; background: {"#ffd400" if on else "#eef3f7"}; font-size: 48px; font-weight: 700; line-height: 1">{c}</span>'
tap=f'<svg role="img" aria-label="Picture of a dripping tap" width="92" height="80" viewBox="0 0 92 80"><g stroke="{INK}" stroke-width="4" stroke-linejoin="round"><path d="M4 26h34v-8h-10V8h34v10H52v8h10c14 0 22 8 22 22v6H64v-4c0-4-2-6-6-6H4z" fill="#b9c8d6"/><path d="M74 60c-4 6-6 8-6 11a6 6 0 0 0 12 0c0-3-2-5-6-11z" fill="#1a8fd6" stroke-width="3"/></g></svg>'
page('PlaySpell','In play: spell the word',1440,810,'#ffb35c',img('spell','position: absolute; inset: 0; width: 1440px; height: 810px','Adam sprays the beach ball with the letter T by the pool')+hud(f'<h1 style="margin: 0; {T}; font-size: 38px">Spell it</h1>{tap}<div style="display: flex; gap: 10px">{slot("T",1)}{slot("",0)}{slot("",0)}</div>',35,'Ducky Squirt','7 / 20','Balloons: 1','23',845,417,'Next letter: listen, then aim'))
# 11 rules
df=[('Puddle','#8fe0c4',['3 answers on screen','Rivals walk and miss a lot','Strong aim help','Wrong answer: try again, no loss']),('Stream','#5cc4f5',['4 answers on screen','Rivals run and use cover','Light aim help','Wrong answer: they splash back']),('Waterfall','#cdb6f5',['5 answers, all close to right','Rivals team up and dodge','No aim help','Wrong answer: splash and lost water'])]
qt=[('Hit the answer','7 × 8 = ? Soak the vest with 56.'),('Spell the word','See a tap, soak T, A, P in order.'),('Put in order','Soak 12, 27, 35 from small to big.'),('Yes or no','A whale is a fish. Soak yes or no.'),('Match a language','Hear “dog”, soak the right word.'),('Your own list','A parent or teacher types questions in.')]
sw=[(INK,'Ink'),('#ff2f55','Signal'),('#ffd400','Sun'),('#1a8fd6','Water'),('#5cc4f5','Sky'),('#8fe0c4','Mint'),('#ff8a1f','Mitzi')]
page('Rules','Levels, questions and style',1600,860,'#ffffff',
 f'<div style="position: absolute; left: 50px; top: 40px; width: 1500px; display: flex; flex-direction: column; gap: 22px">{h1("How hard, and what they learn")}<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px">'+''.join(f'<div style="background: {c}; {BD}; padding: 20px 24px; display: flex; flex-direction: column; gap: 10px">{h2(n,s=36)}<div style="display: flex; flex-direction: column; gap: 6px">'+''.join(f'<div style="display: flex; gap: 10px; font-size: 20px; line-height: 1.35">{drop(22,"#fff")}<span>{x}</span></div>' for x in l)+'</div></div>' for n,c,l in df)+
 '</div>'+p('Action level and question level are set separately, so a strong reader can still play gently, and the other way round.',21)+
 '<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px 20px">'+''.join(f'<div style="background: #fff3a8; {BD}; padding: 14px 20px">{h2(a,s=24)}{p(b,19)}</div>' for a,b in qt)+
 f'</div><div style="display: grid; grid-template-columns: 1.1fr 1fr 1fr; gap: 20px; padding-top: 8px"><div style="display: flex; flex-direction: column; gap: 12px">{h2("Colours",s=28)}<div style="display: flex; gap: 8px">'+''.join(f'<div style="flex: 1 1 0; text-align: center; font-size: 15px"><div style="height: 72px; border: 4px solid {INK}; border-radius: 16px 12px 18px 11px; background: {c}"></div>{n}</div>' for c,n in sw)+
 f'</div></div><div style="display: flex; flex-direction: column; gap: 8px">{h2("Lettering",s=28)}<div style="font-size: 44px; font-weight: 700; line-height: 1.1">a g l I 1 6 9</div>{p("Andika on vests and questions: made for new readers, no look-alike letters. Titan One for titles.",18)}</div><div style="display: flex; flex-direction: column; gap: 8px">{h2("Drawing style",s=28)}{p("Chunky platform-hero bodies, manga eyes and hair. Wobbly ink lines, pencil hatching in the shadows, dry-brush colour. Nothing glossy.",18)}</div></div></div>')
pos={'Main':(0,0),'Story':(0,1020),'Heroes':(0,1700),'Customise':(0,2980),'Rivals':(1680,0),'Gear':(1680,1080),'Map':(1680,2200),'Places':(1680,3500),'PlayQuiz':(3360,0),'PlaySpell':(3360,930),'Rules':(3360,1860)}
bd={}
for k,(x,y) in pos.items():
    t,w,h=BOARDS[k+'.dc.html']; bd[k+'.dc.html']={'x':x,'y':y,'w':w,'h':h,'title':t,**({'is_interactive':True} if k=='Customise' else {})}
json.dump({'v':3,'createdOnFiles':{'v':1,'at':datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')},'title':'Splash Street design board','launch':{'view':'canvas'},'pages':[],'boards':bd,'order':list(bd),'notes':{},'designSystems':[]},open('project/canvas.json','w'),indent=1)
# local preview copies (swap uploads for local files and stand in for the runtime)
os.makedirs('/tmp/pv',exist_ok=True); inv={v:k for k,v in B.items()}
for k in pos:
    s=open(f'project/{k}.dc.html').read()
    for v,n in inv.items(): s=s.replace('/_blob/'+v,f'file:///home/user/splash-street/board/web/{n}.webp')
    s=s.replace('<script src="./support.js"></script>',"<style>@font-face{font-family:'Titan One';src:url(file:///home/user/splash-street/node_modules/@fontsource/titan-one/files/titan-one-latin-400-normal.woff2)}@font-face{font-family:Andika;font-weight:400;src:url(file:///home/user/splash-street/node_modules/@fontsource/andika/files/andika-latin-400-normal.woff2)}@font-face{font-family:Andika;font-weight:700;src:url(file:///home/user/splash-street/node_modules/@fontsource/andika/files/andika-latin-700-normal.woff2)}</style>").replace('href="https://fonts','data-x="https://fonts')
    open(f'/tmp/pv/{k}.html','w').write(s)
