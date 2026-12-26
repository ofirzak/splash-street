// node board/shoot.js [scale] [name...]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const root=path.join(__dirname,'..');
const mt={'.js':'text/javascript','.html':'text/html','.woff2':'font/woff2'};
const s=http.createServer((q,r)=>{const f=path.join(root,path.normalize(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'application/octet-stream'});r.end(b)})}).listen(0,async()=>{
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1800,height:1300}});p.on('console',m=>/error/i.test(m.type())&&console.log(m.text()));p.on('pageerror',e=>console.log('ERR',e.stack));
await p.goto(`http://localhost:${s.address().port}/board/shot.html`);await p.waitForFunction('window.ready',null,{timeout:60000});
const k=+process.argv[2]||1,names=process.argv.slice(3).length?process.argv.slice(3):await p.evaluate('names');
for(const n of names){const t=Date.now();await p.evaluate(([n,k])=>shoot(n,k),[n,k]);const d=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/png'));fs.writeFileSync(path.join(fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true})||path.join(__dirname,'shots'),n+'.png'),Buffer.from(d.split(',')[1],'base64'));console.log(n,Date.now()-t,'ms')}
await b.close();s.close()});
