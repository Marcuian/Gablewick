// Builds towns without a screen and checks what comes out. Run with: npm test
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path'),vm=require('vm'),zlib=require('zlib');
const src=fs.readFileSync(path.join(__dirname,'..','ui','core.js'),'utf8');
const sandbox={console,TextEncoder,Blob,Response,CompressionStream,Uint8Array,DataView};
vm.createContext(sandbox);
vm.runInContext(src+'\n;globalThis.T={generate,newTown,STYLES,VERSIONS,REG,THEMES,crop,toSchem,toLitematic,toSchematic,legacy,inVersion,city,PLACES,lightUp,lightMap,homeGround,darkSpots,census,hollowOut,shopping,inHand,update,shiftTown,get BUF(){return BUF}}',sandbox);
const T=sandbox.T, opt={inside:true,furn:true,dv:T.VERSIONS[0].dv};
const town=cells=>{const t=T.newTown();for(const[x,z,floors,style]of cells)for(let y=0;y<floors;y++)t.cells.set(`s1:${x},${y},${z}`,style);return t};
const styleOf=t=>T.STYLES.findIndex(s=>s&&s.t===t);

test('every style builds, with a way in',()=>{
  T.STYLES.forEach((s,i)=>{if(!s)return;const g=T.generate(town([[10,10,2,i],[11,10,1,i]]),opt);let doors=0;for(const v of g.touched)if(T.REG[g.vox[v]].kind==='door')doors++;assert.ok(doors>1,s.name+' has no door')});
});
test('arrangements bring out their designs',()=>{
  T.THEMES.forEach((name,t)=>{const c=styleOf(t);
    const finds=l=>T.generate(town(l),opt).finds,has=(l,f)=>assert.ok(finds(l).has(f),`${name}: ${f}`);
    has([[5,5,3,c],[7,5,3,c]],'Town gate');has([[5,5,3,c],[7,5,3,c],[5,7,3,c]],'Three-tower crossing');has([[5,5,3,c],[7,5,3,c],[5,7,3,c],[7,7,3,c]],'Four-tower crossing');
    has([[5,5,4,c],[7,5,4,c]],'Skywalk');has([[5,5,2,c],[6,6,2,c]],'Corner balcony');has([[3,5,3,c],[10,5,3,c]],'Cable car');has([[3,5,1,c],[7,5,1,c]],'Secret tunnel')});
});
test('every landmark is drawn',()=>{
  for(const k of ['barn','chapel','greenhouse','teahouse','pyramid','ferris','reactor','stave','factory','airdock','clockhall'])for(let s=0;s<3;s++){const t=T.newTown();t.items.push({t:'deco',k,s,r:s,g:1,x:96,y:0,z:96,th:0,id:1});const c=T.crop(T.generate(t,opt),true);assert.ok(c&&c.count>100,k+' is empty')}
});
test('older versions only get blocks they know',()=>{
  const c=styleOf(5);for(const v of T.VERSIONS){const g=T.generate(town([[5,5,5,c],[8,5,2,c]]),{...opt,dv:v.dv});
    for(const i of g.touched){const id=g.vox[i];if(!id)continue;assert.equal(T.inVersion(id,v.dv),id,T.REG[id].name+' is too new for '+v.n);const l=T.legacy(id);assert.ok(l&&l[0]>=0&&l[1]>=0&&l[1]<16,'no 1.12 id for '+T.REG[id].name)}}
});
const dice=n=>()=>{n=Math.imul(n^n>>>15,1|n)+0x6D2B79F5|0;let t=Math.imul(n^n>>>7,61|n);return((t^t>>>14)>>>0)/4294967296};
const makeCity=(themes,seed,size=0)=>{const t=T.newTown();let id=1;T.city(t,{R:dice(seed),add:i=>{i.id=id++;t.items.push(i)}}).place(size?'city':'large',themes,'river');return t};
test('a city can be planned in every theme, with streets that meet',()=>{
  T.THEMES.forEach((name,th)=>{const t=makeCity([th],th+1),k=[...t.paths.values()].map(v=>v%100);assert.ok(t.cells.size>150,name+' has only '+t.cells.size+' rooms');for(const v of[4,11,12,14])assert.ok(k.includes(v),name+' lacks path type '+v);assert.ok(t.items.some(i=>i.t==='bridge'),name+' has no bridge')});
});
test('every kind of place can be built, by water and on dry land',()=>{
  for(const k of Object.keys(T.PLACES).filter(k=>k!=='metropolis'))for(const w of['none','river','coast','island']){const t=T.newTown();let id=1;T.city(t,{R:dice(5),add:i=>{i.id=id++;t.items.push(i)}}).place(k,[4],w);assert.ok(t.items.length>10,k+' by '+w+' is nearly empty');if(k!=='camp'&&k!=='lair')assert.ok(t.cells.size>=4,k+' by '+w+' has no rooms');if(k!=='city'&&k!=='large'){const g=T.generate(t,opt);assert.ok(g.dead.length<t.items.length/4,k+' by '+w+' lost '+g.dead.length+' of '+t.items.length)}}
});
test('mines, caves and sky islands use known blocks in every version',()=>{
  const t=T.newTown();let id=1;const c=T.city(t,{R:dice(4),add:i=>{i.id=id++;t.items.push(i)}});['mine','hold','elven','sky','lair','burrows','cove','sunken'].forEach((k,i)=>{const x=10+(i%3)*150,z=10+(i/3|0)*155;c.district([x,z,x+130,z+140],k,8+i%2)});
  assert.ok([...t.rock.values()].some(v=>v>0)&&[...t.rock.values()].some(v=>v<0));
  for(const s of T.STYLES.keys())if(s&&T.STYLES[s].t>7)for(const n of[5,8]){const x=2+n*2,z=60+s-60;t.cells.set('s0:'+x+',0,'+z,s)}
  for(const v of T.VERSIONS){const g=T.generate(t,{...opt,dv:v.dv}),ids=new Set();for(const l of g.tc)for(const i of l)ids.add(g.vox[i]);for(const i of ids){if(!i)continue;const n=T.REG[i].name;assert.equal(T.inVersion(i,v.dv),i,n+' is too new for '+v.n);const l=T.legacy(i);assert.ok(l&&l[0]>=0&&l[1]>=0&&l[1]<16,'no 1.12 id for '+n)}}
});
test('everything can be had and placed in survival',()=>{
  const never=/^(light|barrier|bedrock|spawner|trial_spawner|vault|jigsaw|reinforced_deepslate|budding_amethyst|end_portal_frame|petrified_oak_slab|frosted_ice|player_head)$|command_block|structure_|infested_|_spawn_egg/;
  for(const[k,th]of[['town',5],['large',5],['hold',8],['mine',8],['camp',0],['village',8],['elven',9],['monastery',0],['cove',4],['sunken',4],['funfair',1]]){const t=T.newTown();let id=1;T.city(t,{R:dice(6),add:i=>{i.id=id++;t.items.push(i)}}).place(k,[th],'river');const g=T.generate(t,opt),LY=g.DX*g.DZ;
    for(const l of g.tc)for(const i of l){const b=T.REG[g.vox[i]];if(!g.vox[i])continue;assert.ok(!never.test(b.name),b.name+' in '+k);if(b.kind==='carpet'||b.kind==='rail'){const u=g.vox[i-LY];assert.ok(u&&!['lava','water','air'].includes(T.REG[u].kind),b.name+' in '+k+' has nothing below')}}}
  assert.ok(!T.REG.some(b=>never.test(b.name)));
});
const place=(k,th,w='none',seed=5)=>{const t=T.newTown();let id=1;T.city(t,{R:dice(seed),add:i=>{i.id=id++;t.items.push(i)}}).place(k,[th],w);return t};
test('water stays where it is, and coral stays wet',()=>{
  for(const[k,th]of[['sunken',4],['cove',4],['harbour',4],['castle',0]]){const g=T.generate(place(k,th),opt),LY=g.DX*g.DZ,wet=v=>v&&['water','kelp'].includes(T.REG[v].kind);
    for(const l of g.tc)for(const i of l){const v=g.vox[i];if(!v)continue;if(wet(v))for(const d of[1,-1,g.DX,-g.DX,-LY])if(Math.floor((i+d)/LY)>=5)assert.ok(g.vox[i+d],k+': water would run out');if(T.REG[v].name.endsWith('coral_block'))assert.ok([1,-1,g.DX,-g.DX,LY,-LY].some(d=>wet(g.vox[i+d])),'dry coral')}}
});
test('lanterns leave no dark spot, in new and old versions',()=>{
  for(const[k,th]of[['village',0],['cove',4],['hold',8]])for(const dv of[T.VERSIONS[0].dv,2586]){const t=place(k,th),o={...opt,dv};let g=T.generate(t,o);const r=T.lightUp(g,t,dv);assert.ok(r.had>100&&r.lamps>20);g=T.generate(t,o);assert.equal(T.darkSpots(g,t,T.lightMap(g),T.homeGround(g,t),dv).length,0,k+' for '+dv)}
});
test('villagers find beds and work',()=>{
  for(const[k,th]of[['village',0],['village',6],['town',4],['monastery',0]]){const t=place(k,th),c=T.census(T.generate(t,opt),t);assert.ok(c.beds>=3&&c.jobs>=c.beds&&c.kinds.size>4&&c.bells>0,k+' '+th+': '+JSON.stringify(c))}
});
test('cheap materials leave no rare block',()=>{
  const rare=/quartz|purpur|prismarine|nether_brick|blackstone|crimson|warped|sea_lantern|glowstone|shroomlight|froglight|end_rod|gold_block|iron_block|amethyst|_ore$/;
  for(const[k,th]of[['town',1],['town',5],['hold',8],['town',4],['town',7],['elven',9]])for(const v of T.VERSIONS){const g=T.generate(place(k,th),{...opt,cheap:true,dv:v.dv}),n=new Set();for(const l of g.tc)for(const i of l)if(g.vox[i])n.add(T.REG[g.vox[i]].name);const bad=[...n].filter(x=>rare.test(x));assert.deepEqual(bad,[],k+' '+th+' '+v.n)}
});
test('the roller coaster is one closed track that a cart can follow',()=>{
  const ENDS={north_south:['n','s'],east_west:['e','w'],north_east:['n','e'],north_west:['n','w'],south_east:['s','e'],south_west:['s','w']},D={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]},back={n:'s',s:'n',e:'w',w:'e'};
  for(const s of[0,1,2])for(const r of[0,1,2,3]){const t=T.newTown();t.items.push({t:'deco',k:'coaster',s,r,g:1,x:60,y:0,z:60,th:1,id:1});const g=T.generate(t,opt),LY=g.DX*g.DZ,rails=new Map();for(const l of g.tc)for(const i of l){const b=T.REG[g.vox[i]];if(b.kind==='rail'){rails.set(i,b.p.shape);if(b.name==='powered_rail')assert.ok(b.p.powered==='true'&&T.REG[g.vox[i-LY]].name==='redstone_block')}}
    assert.ok(rails.size>40);const ends=i=>{const sh=rails.get(i);if(sh.startsWith('asc')){const u=sh[10];return[[u,1],[back[u],0]]}return ENDS[sh].map(e=>[e,0])};
    const next=(i,[e,up])=>{const b=i+D[e][0]+g.DX*D[e][1]+up*LY;for(const j of up?[b]:[b,b-LY])if(rails.has(j)){const q=ends(j).find(([f,h])=>f===back[e]&&(up?h===0:j===b?h===0:h===1));if(q)return[j,q]}return null};
    const start=rails.keys().next().value;let i=start,out=ends(i)[0],n=0;do{const m=next(i,out);assert.ok(m,'size '+s+' turned '+r+': the track breaks after '+n);i=m[0];out=ends(i).find(e=>e!==m[1]&&e[0]!==m[1][0]);n++}while(i!==start&&n<999);assert.equal(n,rails.size)}
});
test('shopping lists count items, and hills can be left hollow',()=>{
  const t=place('cove',4),g=T.generate(t,opt),a=T.crop(g,true),n=a.count,b=T.hollowOut(T.crop(g,true),g),m=new Map(T.shopping(b.data));assert.ok(b.saved>n*.3&&b.count===n-b.saved);let feet=0;const W=b.w*b.l;
  b.data.forEach((v,i)=>{const q=T.REG[v];if(q.kind==='bed'&&q.p.part==='head')feet++;if(/^(sand|gravel|red_sand)$/.test(q.name)&&i>=W&&a.data[i-W])assert.ok(b.data[i-W],'sand over a gap')});assert.equal([...m].filter(([k])=>k.endsWith('_bed')).reduce((s,[,k])=>s+k,0),feet);
  for(let i=0;i<b.data.length;i++)if(a.data[i]&&!b.data[i])for(const d of[1,-1,b.w,-b.w,W,-W])if(i+d>=0)assert.ok(a.data[i+d],'a gap that can be seen')
});
test('rebuilding only the area round an edit gives the same blocks as rebuilding everything',()=>{
  const t=makeCity([0,1,4],9),R=dice(3);let G=T.update(t,opt,null);
  for(let e=0;e<6;e++){const k=[...t.cells.keys()];t.cells.delete(k[Math.floor(R()*k.length)]);const[l,a]=k[Math.floor(R()*k.length)].split(':'),[x,,z]=a.split(',');let y=0;while(t.cells.has(`${l}:${x},${y},${z}`))y++;if(y<7)t.cells.set(`${l}:${x},${y},${z}`,1);G=T.update(t,opt,G)}
  const part=T.BUF.vox.slice();T.generate(t,opt);const all=T.BUF.vox;let bad=0;for(let i=0;i<all.length;i++)if(all[i]!==part[i])bad++;assert.equal(bad,0,bad+' blocks differ');
});
test('towns saved on the smaller map keep their shape when they are moved',()=>{
  const t=town([[10,10,2,1],[11,10,1,1]]);t.items.push({t:'canopy',v:0,k:'s1:10,0,10',d:2,s:1,x:70,z:77,th:0,id:1});const a=T.crop(T.generate(t,opt),true);T.shiftTown(t,144);const g=T.generate(t,opt),b=T.crop(g,true);assert.deepEqual([a.w,a.h,a.l],[b.w,b.h,b.l]);assert.equal(g.dead.length,0);assert.ok(t.items[0].k.startsWith('t1:'));
});
test('all three schematic formats are written',async()=>{
  const c=T.crop(T.generate(town([[10,10,2,1]]),opt),true);
  for(const[f,word]of[['toSchem','BlockData'],['toLitematic','BlockStatePalette'],['toSchematic','Blocks']]){
    const raw=zlib.gunzipSync(Buffer.from(await T[f](c,'test')));assert.equal(raw[0],10,f+' is not NBT');assert.ok(raw.includes(word)||raw.includes('Data'),f+' has no blocks')}
});
test('one building can be exported by itself',()=>{
  const g=T.generate(town([[5,5,2,1],[15,15,1,1]]),opt),all=T.crop(g,true),q=g.byKey.get('s1:5,0,5'),up=g.byKey.get('s1:5,1,5'),one=T.crop(g,true,new Set([q.o,up.o]));
  assert.ok(one.count>200&&one.count<all.count&&one.w<all.w);
});
test('the app updates itself, and puts the old version back when something goes wrong',async()=>{
  const os=require('os'),U=require('../updater.js'),root=path.join(__dirname,'..'),list=JSON.parse(fs.readFileSync(path.join(root,'update.json'),'utf8')),sha=U.hash;
  assert.equal(list.version,JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8')).version);assert.ok(list.notes.length,'CHANGES.md says nothing about this version');U.readList(JSON.stringify(list));
  assert.ok(U.newer('2.10.0','2.9.9')&&!U.newer('2.4.0','2.4.0')&&!U.newer('2.3.9','2.4.0'));for(const f of['../x.js','ui/../main.js','ui/a/b.js','package.json','C:/x.js','ui\\\\x.js'])assert.ok(!U.goodPath(f),f);
  const make=()=>{const d=fs.mkdtempSync(path.join(os.tmpdir(),'gw-'));fs.mkdirSync(path.join(d,'ui'));for(const[f,t]of[['main.js','old main'],['updater.js','same'],['ui/index.html','old page'],['package.json','{ "name": "x", "version": "1.0.0" }']])fs.writeFileSync(path.join(d,f),t);return d},read=(d,f)=>fs.readFileSync(path.join(d,f),'utf8');
  const next={'main.js':'new main','updater.js':'same','ui/index.html':'new page','ui/extra.js':'added'},json=JSON.stringify({version:'1.1.0',shell:45,notes:['Better'],files:Object.fromEntries(Object.entries(next).map(([f,t])=>[f,sha(Buffer.from(t))]))});
  const web=(over={})=>{const all={'main/update.json':json,'v1.1.0/update.json':json,...Object.fromEntries(Object.entries(next).map(([f,t])=>['v1.1.0/'+f,t])),...over},asked=[];return{asked,fetch:async u=>{u=u.replace('test:/','');asked.push(u);return all[u]==null?new Response('',{status:404}):new Response(all[u])}}},on=(d,w,shell=45)=>U({dir:d,fetch:w.fetch,shell,source:'test:/'});
  let d=make(),w=web(),u=on(d,w);assert.equal((await u.check()).next,'1.1.0');await u.apply();assert.deepEqual([read(d,'main.js'),read(d,'ui/index.html'),read(d,'ui/extra.js'),u.version()],['new main','new page','added','1.1.0']);assert.ok(!w.asked.includes('v1.1.0/updater.js'),'fetched a file that had not changed');
  u.starting();u.started();assert.deepEqual(fs.readdirSync(d).filter(f=>f.startsWith('.')),[]);assert.equal((await u.check()).next,undefined);
  d=make();u=on(d,web());await u.check();await u.apply();assert.deepEqual([u.starting(),u.starting(),u.starting()],[false,false,true]);assert.deepEqual([read(d,'main.js'),u.version(),fs.existsSync(path.join(d,'ui/extra.js'))],['old main','1.0.0',false]);
  d=make();u=on(d,web({'v1.1.0/ui/index.html':'new pa'}));await u.check();await assert.rejects(u.apply(),/whole/);assert.deepEqual([read(d,'main.js'),u.version()],['old main','1.0.0']);
  assert.equal((await on(make(),web({'v1.1.0/update.json':null})).check()).next,undefined);assert.equal((await on(make(),web(),44).check()).fresh,true);
  d=make();fs.mkdirSync(path.join(d,'.git'));assert.equal((await on(d,web()).check()).source,true);
});
