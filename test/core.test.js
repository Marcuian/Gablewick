// Builds towns without a screen and checks what comes out. Run with: npm test
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path'),vm=require('vm'),zlib=require('zlib');
const src=fs.readFileSync(path.join(__dirname,'..','ui','core.js'),'utf8');
const sandbox={console,TextEncoder,TextDecoder,Blob,Response,CompressionStream,DecompressionStream,Uint8Array,DataView,atob,btoa};
vm.createContext(sandbox);
vm.runInContext(src+'\n;globalThis.T={SIZES,HMAX,digRace,millSpot,dockSpot,crossing,levelMountain,raisePeak,raiseRidge,CRAGS,RIVERS,carveRiver,digLake,dryOut,P,YB,LAYOUTS,WILDS,formOf,goodForm,turnForm,gradeRoad,roundabout,zebra,wildOf,streetName,goodSign,isRoad,DIRN,DV,SHELVES,SHELF,ROOMKINDS,newKey,goodKey,goodRoom,turnKey,turnRoom,roomPieces,roomText,magicOf,packFiles,packAir,update,kindOf,JOBS,JOBKEYS,WORK,signOf,wallLine,WS,WALLH,generate,newTown,STYLES,VERSIONS,REG,THEMES,crop,toSchem,toLitematic,toSchematic,legacy,B,inVersion,city,PLACES,lightUp,lightMap,homeGround,darkSpots,census,hollowOut,shopping,inHand,addOwn,ownDef,ownCode,readCode,partsOf,canCopy,OWNLIST,readSchematic,landOf,landMaps,landSave,landOpen,cropLand,update,shiftTown,get BUF(){return BUF}}',sandbox);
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
  const t=T.newTown();let id=1;const c=T.city(t,{R:dice(4),add:i=>{i.id=id++;t.items.push(i)}});['mine','hold','elven','sky','lair','burrows','cove','sunken','ski'].forEach((k,i)=>{const x=10+(i%3)*150,z=10+(i/3|0)*155;c.district([x,z,x+130,z+140],k,8+i%2)});
  assert.ok([...t.rock.values()].some(v=>v>0)&&[...t.rock.values()].some(v=>v<0));
  for(const s of T.STYLES.keys())if(s&&T.STYLES[s].t>7)for(const n of[5,8]){const x=2+n*2,z=60+s-60;t.cells.set('s0:'+x+',0,'+z,s)}
  for(const v of T.VERSIONS){const g=T.generate(t,{...opt,dv:v.dv}),ids=new Set();for(const l of g.tc)for(const i of l)ids.add(g.vox[i]);for(const i of ids){if(!i)continue;const n=T.REG[i].name;assert.equal(T.inVersion(i,v.dv),i,n+' is too new for '+v.n);const l=T.legacy(i);assert.ok(l&&l[0]>=0&&l[1]>=0&&l[1]<16,'no 1.12 id for '+n)}}
});
test('everything can be had and placed in survival',()=>{
  const never=/^(light|barrier|bedrock|spawner|trial_spawner|vault|jigsaw|reinforced_deepslate|budding_amethyst|end_portal_frame|petrified_oak_slab|frosted_ice|player_head)$|command_block|structure_|infested_|_spawn_egg/;
  for(const[k,th]of[['town',5],['large',5],['hold',8],['mine',8],['camp',0],['village',8],['elven',9],['monastery',0],['cove',4],['sunken',4],['funfair',1],['railway',0],['vineyard',4],['ruins',0],['caravan',3],['ski',6],['town',10],['town',11],['farm',10],['farm',0],['village',11]]){const t=T.newTown();let id=1;T.city(t,{R:dice(6),add:i=>{i.id=id++;t.items.push(i)}}).place(k,[th],'river');const g=T.generate(t,opt),LY=g.DX*g.DZ;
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
  for(const[k,th]of[['village',0],['village',6],['town',4],['monastery',0]]){const t=place(k,th),c=T.census(T.generate(t,opt),t);assert.ok(c.beds>=3&&c.jobs>=c.beds&&c.kinds.size>4&&c.bells>0,k+' '+th+': '+JSON.stringify({beds:c.beds,jobs:c.jobs,kinds:c.kinds.size,bells:c.bells}))}
});
test('cheap materials leave no rare block',()=>{
  const rare=/basalt|blackstone|end_stone|wart_block|netherrack|soul_(lantern|campfire)|quartz|purpur|prismarine|nether_brick|blackstone|crimson|warped|sea_lantern|glowstone|shroomlight|froglight|end_rod|gold_block|iron_block|amethyst|_ore$/;
  for(const[k,th]of[['town',1],['town',5],['town',10],['town',11],['village',10],['hold',8],['town',4],['town',7],['elven',9]])for(const v of T.VERSIONS){const g=T.generate(place(k,th),{...opt,cheap:true,dv:v.dv}),n=new Set();for(const l of g.tc)for(const i of l)if(g.vox[i])n.add(T.REG[g.vox[i]].name);const bad=[...n].filter(x=>rare.test(x));assert.deepEqual(bad,[],k+' '+th+' '+v.n)}
});
const ENDS={north_south:['n','s'],east_west:['e','w'],north_east:['n','e'],north_west:['n','w'],south_east:['s','e'],south_west:['s','w']},D={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]},back={n:'s',s:'n',e:'w',w:'e'};
test('the roller coaster is one closed track that a cart can follow',()=>{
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

test('stairs lead from floor to floor, and can be walked',()=>{
  for(const[k,th]of[['town',0],['town',5],['village',6],['hold',8],['castle',3],['town',1]]){const t=place(k,th),g=T.generate(t,opt),c=T.census(g,t),LY=g.DX*g.DZ,ix=(x,y,z)=>x+3+g.DX*(z+3)+LY*(y+5);let n=0,none=0;
    for(const l of g.groups){if(l[0].S<7||!l.some(q=>q.up===q.c))continue;const q=l.find(q=>g.flights.has(q.key));if(!q){none++;continue}n++;const f=g.flights.get(q.key);if(c.seen[ix(q.X+f.entry[0],q.Y+1,q.Z+f.entry[1])])assert.ok(c.seen[ix(q.X+f.exit[0],q.Y+q.H+1,q.Z+f.exit[1])],k+' '+th+': the stairs in '+q.key+' lead nowhere')}
    assert.ok(n>(k==='village'?1:4)&&none<=Math.max(2,n*.12),k+' '+th+': '+n+' stairs, '+none+' floors without')}
});
test('own styles can be made from every shape, shared and used in every version',()=>{
  const made=[];T.STYLES.forEach((s,i)=>{if(i>=100||!T.canCopy(s))return;const ch={};T.partsOf(s).forEach(([p,,l],n)=>ch[p]=T.OWNLIST[l][(i*7+n*5)%T.OWNLIST[l].length]);const d=T.ownDef(i,'Mine; <b>'+i,ch);assert.equal(d.name,'Mine b '+i);assert.deepEqual({...d.parts},ch);const back=T.readCode(T.ownCode(d));assert.equal(T.ownCode(back),T.ownCode(d));made.push(T.addOwn(d))});
  assert.ok(made.length>50&&made.every(i=>i>=100));assert.equal(T.readCode('hello'),null);assert.equal(T.addOwn(T.STYLES[made[0]].mine),made[0]);
  const t=T.newTown();made.forEach((c,i)=>{for(let y=0;y<2;y++)t.cells.set(`s1:${2+(i%11)*3},${y},${2+Math.floor(i/11)*4}`,c)});for(const v of T.VERSIONS){const g=T.generate(t,{...opt,dv:v.dv}),ids=new Set();let doors=0;for(const l of g.tc)for(const i of l){ids.add(g.vox[i]);if(T.REG[g.vox[i]].kind==='door')doors++}assert.ok(doors>=made.length*2);for(const i of ids)if(i){assert.equal(T.inVersion(i,v.dv),i);assert.ok(!T.REG[i].p.axis||/_log$|_stem$|_froglight$|quartz_pillar|purpur_pillar|basalt|bone_block|hay_block/.test(T.REG[i].name),'no such block: '+T.REG[i].key);const l=T.legacy(i);assert.ok(l&&l[0]>=0&&l[1]>=0&&l[1]<16,T.REG[i].name)}}
  for(const i of made)delete T.STYLES[i];
});
test('a town can be built on land from a schematic, and only the changes are written',async()=>{
  const src=T.newTown();for(let x=100;x<220;x++)for(let z=100;z<200;z++){const h=Math.round(6+5*Math.sin(x/15)*Math.cos(z/19));if(h)src.height.set(x+','+z,h)}for(let z=100;z<200;z++)for(let x=150;x<158;x++){src.paths.set(x+','+z,4);src.height.set(x+','+z,3)}
  const c0=T.crop(T.generate(src,opt),true);c0.min=[1000,60,-500];c0.org=[1010,64,-480];let first=null;
  for(const f of['toSchem','toLitematic','toSchematic']){const s=await T.readSchematic(await T[f](c0,'land')),W=T.landOf(s);assert.deepEqual([W.w,W.l],[c0.w,c0.l]);first??=W;if(f!=='toLitematic'){assert.deepEqual([...s.min],[1000,60,-500]);assert.deepEqual([...s.origin],[1010,64,-480])}for(let i=0;i<W.h.length;i++)assert.ok(W.h[i]===first.h[i]&&W.k[i]===first.k[i],f+' reads other land')}
  const W=T.landOpen(JSON.parse(JSON.stringify(T.landSave(first))));assert.deepEqual([...W.h],[...first.h]);assert.deepEqual([...W.t],[...first.t]);
  const t=T.newTown(),m=T.landMaps(W);t.world=W;t.height=new Map(m.height);t.paths=new Map(m.paths);assert.equal(T.crop(T.generate(t,opt),true),null,'untouched land is written');
  let id=1;const x0=W.x+60,z0=W.z+10;T.city(t,{R:dice(4),add:i=>{i.id=id++;t.items.push(i)}}).district([x0,z0,x0+50,z0+70],'village',0);assert.ok(t.cells.size>3);const g=T.generate(t,opt),c=T.crop(g,true);assert.ok(c.count>500&&c.w<90&&c.l<110);assert.deepEqual([...c.min],[W.at[0]+c.x-3-W.x,W.at[1]+c.y-5,W.at[2]+c.z-3-W.z]);
  await assert.rejects(T.readSchematic(new Uint8Array([1,2,3])));
});
test('a cart can follow every railway, over hills and rivers',()=>{
  const lines=[];for(let k=0;k<14;k++){const R=dice(k+20),t=T.newTown();for(let x=60;x<200;x++)for(let z=60;z<200;z++){const h=Math.round(6+k*.7*Math.sin(x/(9+k))*Math.cos(z/(8+R()*0))+3*Math.sin(x/3.1));if(h>0)t.height.set(x+','+z,h)}if(k&1)for(let z=60;z<200;z++)for(let x=120;x<129;x++){t.paths.set(x+','+z,4);t.height.set(x+','+z,2)}t.items.push({t:'deco',k:'rails',g:1,x:70,y:0,z:80,s:0,r:0,th:0,id:1,pts:[[70,80],[170,80],[170,150],[100,150]].slice(0,2+k%3)});lines.push(t)}lines.push(place('railway',0,'river'),place('railway',6));
  for(const t of lines){const g=T.generate(t,opt),LY=g.DX*g.DZ,line=t.items.find(i=>i.k==='rails'),rails=new Map();for(const l of g.tc)for(const i of l){const b=T.REG[g.vox[i]];if(b.kind!=='rail')continue;rails.set(i,b.p.shape);assert.ok(g.vox[i-LY]);if(b.name==='powered_rail')assert.equal(T.REG[g.vox[i-LY]].name,'redstone_block')}
    const ends=i=>{const sh=rails.get(i);if(sh.startsWith('asc')){const u=sh[10];return[[u,1],[back[u],0]]}return ENDS[sh].map(e=>[e,0])},next=(i,[e,up])=>{const b=i+D[e][0]+g.DX*D[e][1]+up*LY;for(const j of up?[b]:[b,b-LY])if(rails.has(j)){const q=ends(j).find(([f,h])=>f===back[e]&&(up?h===0:j===b?h===0:h===1));if(q)return[j,q]}return null};
    const p=line.pts[0],k0=p[0]+3+g.DX*(p[1]+3),start=[...rails.keys()].find(i=>i%LY===k0);assert.ok(start,'no rail at the start');let i=start,out=ends(i).find(e=>next(i,e)),n=1;while(out){const m=next(i,out);if(!m)break;i=m[0];out=ends(i).find(e=>e[0]!==m[1][0]);n++}const L=line.pts.slice(1).reduce((s,q,k)=>s+Math.abs(q[0]-line.pts[k][0])+Math.abs(q[1]-line.pts[k][1]),1);assert.equal(n,L,'the line breaks off after '+n+' of '+L)}
});

// ---- a small redstone simulator, written from the rules of the game and not from the generator
function simulate(g,on){ // on: how the levers stand. Returns the power of every dust and which pistons are driven
  const LY=g.DX*g.DZ,V={north:-g.DX,south:g.DX,east:1,west:-1,up:LY,down:-LY},back={north:'south',south:'north',east:'west',west:'east',up:'down',down:'up'},at=i=>T.REG[g.vox[i]],solid=i=>at(i).kind==='cube'&&!/glass|_leaves$|ice$/.test(at(i).name),dust=[],levers=[],pistons=[],strong=new Set(),weak=new Set(),pow=new Map();
  for(const l of g.tc)for(const i of l){const b=at(i);if(b.name==='redstone_wire')dust.push(i);if(b.name==='lever')levers.push(i);if(b.name==='sticky_piston')pistons.push(i)}
  if(on)for(const i of levers){const b=at(i),to=b.p.face==='floor'?i-LY:i+V[back[b.p.facing]];assert.ok(solid(to),'the lever hangs on nothing');strong.add(to)}
  const wires=new Set(dust),flat=['north','south','east','west'],links=i=>{const l=[];for(const d of flat){const j=i+V[d];if(wires.has(j))l.push([d,j]);if(!solid(j)&&wires.has(j-LY))l.push([d,j-LY]);if(!solid(i+LY)&&wires.has(j+LY))l.push([d,j+LY])}return l};
  for(const i of dust){assert.ok(solid(i-LY),'dust on nothing');if(Object.values(V).some(v=>strong.has(i+v)))pow.set(i,15);else if(on&&Object.values(V).some(v=>levers.includes(i+v)))pow.set(i,15)}
  const q=[...pow.keys()];for(const i of q){const v=pow.get(i);for(const[,j]of links(i))if(v>1&&(pow.get(j)||0)<v-1){pow.set(j,v-1);q.push(j)}}
  const points=i=>{const l=links(i).map(e=>e[0]);if(!l.length)return flat;const s=new Set(l);if(s.size===1)s.add(back[l[0]]);return[...s]};
  const driven=new Set();for(const i of dust)if(pow.get(i)>0){weak.add(i-LY);driven.add(i-LY);for(const d of points(i)){driven.add(i+V[d]);if(solid(i+V[d]))weak.add(i+V[d])}}
  const works=i=>flat.concat('up','down').some(d=>d!==at(i).p.facing&&(strong.has(i+V[d])||weak.has(i+V[d])&&solid(i+V[d])))||driven.has(i);
  return{pistons,levers,dust,pow,run:new Map(pistons.map(i=>[i,works(i)])),V,at,LY};
}
test('the drawbridge and the hidden door obey their levers',()=>{
  for(const[k,n]of[['leverbridge',[6,8,12]],['library',[2,2,2]]])for(const s of[0,1,2])for(const r of[0,1,2,3])for(const ground of[0,4]){const t=T.newTown();if(ground)for(let x=80;x<130;x++)for(let z=80;z<130;z++)t.height.set(x+','+z,ground);t.items.push({t:'deco',k,s,r,g:1,x:105,y:0,z:105,th:0,id:1});const g=T.generate(t,opt),A=simulate(g,true),O=simulate(g,false),name=k+' '+s+' turned '+r;
    assert.equal(A.levers.length,1,name);assert.equal(A.pistons.length,n[s],name+' has '+A.pistons.length+' pistons');for(const i of A.dust)assert.equal(+A.at(i).p.power,A.pow.get(i)||0,name+': dust shows the wrong strength');
    for(const i of A.pistons){assert.ok(A.run.get(i),name+': a piston gets no power');assert.ok(!O.run.get(i),name+': a piston stays powered');const f=A.at(i).p.facing,h=A.at(i+A.V[f]),b=A.at(i+2*A.V[f]);assert.equal(A.at(i).p.extended,'true');assert.equal(h.name,'piston_head');assert.equal(h.p.facing,f);assert.equal(b.kind,'cube',name+': nothing to move')}}
});
test('lamps on posts get a sensor above them, and lifts hold their water',()=>{
  const t=place('town',4);t.selflit=true;const g=T.generate(t,opt),LY=g.DX*g.DZ;let n=0;for(const l of g.tc)for(const i of l)if(T.REG[g.vox[i]].name==='redstone_lamp'){const u=T.REG[g.vox[i+LY]];assert.equal(u.name,'daylight_detector');assert.equal(u.p.inverted,'true');for(let y=2;i+y*LY<g.vox.length;y++)assert.ok(!g.vox[i+y*LY]);n++}assert.ok(n>3,n+' lamps');
  for(const floors of[2,4,6])for(const d of[0,1,2,3]){const t=T.newTown();for(let y=0;y<floors;y++)t.cells.set('s1:20,'+y+',20',1);const q=T.generate(t,opt).byKey.get('s1:20,'+(floors-1)+',20'),[x,z]=[[q.X+3,q.Z-1],[q.X+7,q.Z+3],[q.X+3,q.Z+7],[q.X-1,q.Z+3]][d];t.items.push({t:'stairs',v:12,Y:q.Y,x,z,side:d,s:1,doors:[{k:q.key,d}],id:1});const g=T.generate(t,opt);let col=[];for(const l of g.tc)for(const i of l)if(T.REG[g.vox[i]].name==='bubble_column')col.push(i);col.sort((a,b)=>a-b);
    assert.equal(T.REG[g.vox[col[0]-LY]].name,'soul_sand');assert.equal(col.length,q.Y+1,'the lift stops short');let door=0;col.forEach((i,n)=>{assert.equal(i,col[0]+n*LY);for(const e of[1,-1,g.DX,-g.DX]){const b=T.REG[g.vox[i+e]];assert.ok(g.vox[i+e]&&!['plant','carpet','ladder'].includes(b.kind),'water runs out of the lift through '+b.name);if(b.kind==='door')door++}});assert.equal(door,2);assert.ok(!g.vox[col[col.length-1]+LY]&&!g.vox[col[col.length-1]+2*LY])}
});
test('every season keeps to blocks that stand, in every version',()=>{
  for(const[k,th,w]of[['village',0,'river'],['town',2,'none'],['ski',6,'none'],['farm',0,'none'],['elven',9,'none']])for(const season of['spring','autumn','winter']){const t=place(k,th,w);t.season=season;for(const v of k==='village'?T.VERSIONS:[T.VERSIONS[0]]){const g=T.generate(t,{...opt,dv:v.dv,season}),LY=g.DX*g.DZ,c={};for(const l of g.tc)for(const i of l){const id=g.vox[i];if(!id)continue;const b=T.REG[id];c[b.name]=(c[b.name]||0)+1;assert.equal(T.inVersion(id,v.dv),id,b.name+' is too new for '+v.n);const le=T.legacy(id);assert.ok(le&&le[0]>=0&&le[1]>=0&&le[1]<16,b.name);
      if(b.name==='snow'||b.name==='leaf_litter'){const u=T.REG[g.vox[i-LY]];assert.ok(g.vox[i-LY]&&(u.kind==='cube'||u.p.type==='top'||u.p.half==='top'),b.name+' lies on '+u.name);if(b.name==='snow')assert.ok(u.name!=='packed_ice')}if(b.kind==='plant')assert.equal(T.REG[g.vox[i-LY]].name,'grass_block')}
      if(season==='winter')assert.ok(c.snow>200&&!c.poppy&&!c.wheat,k);if(season==='autumn'&&th!==6&&k!=='elven'){assert.ok((c.orange_wool||0)+(c.yellow_wool||0)+(c.red_wool||0)>30,k+' in autumn');if(v.dv>=4325)assert.ok(c.leaf_litter>30)}if(season==='spring'&&k==='village'&&v.dv>=3463)assert.ok(c.cherry_leaves>30)}}
});
test('two worlds that meet bring out their secrets',()=>{
  const by=t=>T.STYLES.findIndex(s=>s&&s.t===t&&!s.castle),W=(x0,z0,x1,z1,t)=>{for(let x=x0;x<x1;x++)for(let z=z0;z<z1;z++)t.paths.set(x+','+z,4)},on=(name,cells,extra)=>{const t=T.newTown();for(const[x,y,z,c]of cells)t.cells.set(`s1:${x},${y},${z}`,c===8.5?8:by(c));extra?.(t);const g=T.generate(t,opt);assert.ok(g.finds.has(name),name+' did not appear: '+[...g.finds]);return g};
  on('Gate under the castle',[[20,0,20,8.5],[20,1,20,8.5],[21,0,20,8]]);on('World tree',[[20,0,20,8],[20,1,20,9]]);on('Hot spring',[[20,0,20,2],[20,0,22,6]]);on('Spice market',[[20,0,20,0],[22,0,20,3]]);on('Time gate',[[20,0,20,7],[21,0,20,5]]);on('Observatory',[[20,0,20,3],[20,1,20,1]]);on('Elven bridge',[[20,0,20,9],[24,0,20,9]],t=>W(150,130,165,160,t));
  const plus=[];for(const y of[0,1])for(const[x,z]of[[20,20],[21,20],[19,20],[20,21],[20,19]])plus.push([x,y,z,8.5]);
  for(const[name,cells,extra]of[['Smuggler’s cellar',[[20,0,20,4]],t=>W(150,130,165,160,t)],['Alchemist’s cellar',[[20,0,20,0],[21,0,20,9]]],['Tomb of the lost king',plus],['Robot workshop',[[20,0,20,5],[21,0,20,1]]]]){const g=on(name,cells,extra),LY=g.DX*g.DZ;let hatch=0;for(const l of g.tc)for(const i of l){const b=T.REG[g.vox[i]];if(b.kind!=='trapdoor'||Math.floor(i/LY)!==5)continue;let n=0;while(T.REG[g.vox[i-(n+1)*LY]].name==='ladder')n++;if(n===4)hatch++}assert.equal(hatch,1,name+' has no way in')}
});

// ---- shops, walls and ruins
const ring=[[200,200],[262,200],[262,262],[200,262]];
const walled=(th,s,more={})=>{const t=T.newTown();for(let x=190;x<275;x++)for(let z=229;z<234;z++)t.paths.set(x+','+z,2);t.items.push({t:'wall',s,th,pts:ring,c:1,x:200,z:200,id:1,...more});return t};
const reach=(g,from)=>{ // where somebody on foot can get to, ladders included
  const LY=g.DX*g.DZ,go=v=>!v||['door','ladder','carpet','plant','button','sign','vine','rail'].includes(T.REG[v].kind),lad=i=>T.REG[g.vox[i]].kind==='ladder',firm=i=>!!g.vox[i]&&!go(g.vox[i]),flat=i=>{const y=Math.floor(i/LY)-5;return y===0&&!g.vox[i-LY]},ok=i=>go(g.vox[i])&&go(g.vox[i+LY])&&(firm(i-LY)||lad(i)||lad(i-LY)||flat(i)),seen=new Set([from]),q=[from];
  for(let n=0;n<q.length&&n<4e5;n++){const i=q[n];for(const d of[1,-1,g.DX,-g.DX])for(const u of[1,0,-1,-2,-3]){const j=i+d+u*LY;if(u===1&&!go(g.vox[i+2*LY]))continue;if(ok(j)&&!seen.has(j)){seen.add(j);q.push(j)}if(!go(g.vox[j])&&u<1)break}for(const u of[LY,-LY])if((lad(i)||lad(i+u))&&ok(i+u)&&!seen.has(i+u)){seen.add(i+u);q.push(i+u)}}return seen};
test('a town wall has a gate where the road goes, and a way up',()=>{
  for(let th=0;th<12;th++)for(const s of[0,1,2]){const g=T.generate(walled(th,s),opt),LY=g.DX*g.DZ,at=(x,y,z)=>x+3+g.DX*(z+3+g.DZ*(y+5)),seen=reach(g,at(192,0,231)),n=T.THEMES[th]+' '+s;
    assert.ok(seen.has(at(230,0,231)),n+': the gate is shut');let on=0,all=0;for(const c of T.wallLine(walled(th,s).items[0]).cols.values())if(c.D<.5){all++;for(const y of[0,1])if(seen.has(at(c.x,T.WALLH[s]+y,c.z))){on++;break}}
    assert.ok(on>all*.6,`${n}: only ${on} of ${all} of the walk can be reached`);assert.ok(g.finds.has('Gate in the wall'))}
  const shut=walled(0,1);shut.paths.clear();assert.ok(!T.generate(shut,opt).finds.has('Gate in the wall'));shut.items[0].gate=20;assert.ok(T.generate(shut,opt).finds.has('Gate in the wall'));
});
const shopRow=(s,c,age=0)=>{const t=T.newTown();T.JOBKEYS.forEach((j,n)=>{for(const[a,y]of[[0,0],[0,1],[1,0]]){const k=`s${s}:${2+(n%6)*4+a},${y},${2+4*(n/6|0)}`;t.cells.set(k,c);t.jobs.set(k,j);if(age)t.age.set(k,age)}});return t};
const shopOf=e=>'s:'+(Math.floor((e.x-2)/4))+','+Math.floor((e.z-2)/4), jobAt=n=>'s:'+(n%6)+','+(n/6|0);
test('every shop has a sign, and work for its villager',()=>{
  T.STYLES.forEach((q,c)=>{if(!q||q.castle)return;for(const s of c%3?[1]:[0,1,2]){const g=T.generate(shopRow(s,c),opt),signs=new Set(),work=new Set();for(const i of g.touched){const b=T.REG[g.vox[i]],e=g.ents[g.own[i]];if(!e?.cell||e.y)continue;if(b.kind==='sign')signs.add(shopOf(e));if(T.WORK[b.name])work.add(shopOf(e)+T.WORK[b.name])}
    T.JOBKEYS.forEach((j,n)=>{assert.ok(signs.has(jobAt(n)),`${q.name} ${s}: no sign at the ${j}`);assert.ok(work.has(jobAt(n)+T.JOBS[j].who),`${q.name} ${s}: no work at the ${j}`)})}});
  for(const j of T.JOBKEYS)for(const n of T.JOBS[j].signs)for(const l of n.split('|'))assert.ok(l.length<16&&n.split('|').length<4,'too long for a sign: '+l);
});
test('the words on the signs are written in every format',async()=>{
  const g=T.generate(shopRow(1,1),opt),c=T.crop(g,true);assert.ok(c.signs.length>=12);for(const s of c.signs)assert.equal(T.REG[c.data[s.x+c.w*(s.z+c.l*s.y)]].kind,'sign');
  for(const f of[T.toSchem(c,'x'),T.toLitematic(c,'x'),T.toSchematic(c)]){const raw=zlib.gunzipSync(await f).toString('latin1');assert.ok(raw.includes('minecraft:sign'));for(const s of c.signs)assert.ok(raw.includes(s.t[0]))}
});
test('ruins stand on their own: nothing hangs in the air',()=>{
  for(const[k,th]of[['village',0],['town',5],['town',2],['town',7]]){const t=place(k,th);for(const q of t.cells.keys())t.age.set(q,3);t.items=t.items.filter(i=>!['mushroom','glowtree'].includes(i.k));for(const i of t.items)i.age=3;
    const g=T.generate(t,opt),LY=g.DX*g.DZ,S=new Set(),q=[];for(const l of g.tc)for(const i of l)if(g.vox[i])S.add(i);const n=S.size;for(const i of S){const k2=i%LY;if(Math.floor(i/LY)-5<=g.ht(k2%g.DX-3,Math.floor(k2/g.DX)-3)){S.delete(i);q.push(i)}}
    for(let a=0;a<q.length;a++)for(const d of[1,-1,g.DX,-g.DX,LY,-LY])if(S.delete(q[a]+d))q.push(q[a]+d);for(const i of[...S])if(g.ents[g.own[i]]?.ground)S.delete(i);assert.ok(S.size<4,`${k} ${th}: ${S.size} of ${n} blocks float: ${[...S].slice(0,6).map(i=>T.REG[g.vox[i]].name+' '+(g.ents[g.own[i]]?.item?.k||g.ents[g.own[i]]?.key))}`)}
});
test('old towns and walls use blocks that every version knows, and that can be had',()=>{
  for(const v of T.VERSIONS)for(const cheap of[false,true]){const ids=new Set();for(const th of[0,2,5,7,8,9,10,11]){const t=walled(th,1,{age:1+th%3});for(const[n,c]of[...T.STYLES.keys()].filter(c=>T.STYLES[c]?.t===th).entries())for(const y of[0,1]){const k=`s1:${30+n%3*2},${y},${30+(n/3|0)*2}`;t.cells.set(k,c);t.age.set(k,1+n%3);t.jobs.set(k,T.JOBKEYS[(n+th)%12])}const g=T.generate(t,{...opt,dv:v.dv,cheap});for(const l of g.tc)for(const i of l)if(g.vox[i])ids.add(g.vox[i])}
    for(const i of ids){const n=T.REG[i].name;assert.equal(T.inVersion(i,v.dv),i,n+' is too new for '+v.n);const l=T.legacy(i);assert.ok(l&&l[0]>=0&&l[1]>=0&&l[1]<16,'no 1.12 id for '+n)}}
});

// ---- farms
const piece=(k,s,r,th=0,ground=0)=>{const t=T.newTown();if(ground)for(let x=80;x<130;x++)for(let z=80;z<130;z++)t.height.set(x+','+z,ground);t.items.push({t:'deco',k,s,r,g:1,x:105,y:0,z:105,th,id:1});return T.generate(t,opt)};
const around=g=>{const LY=g.DX*g.DZ,V={north:-g.DX,south:g.DX,east:1,west:-1,up:LY,down:-LY},all=n=>{const l=[];for(const c of g.tc)for(const i of c)if(T.REG[g.vox[i]].name===n)l.push(i);return l};return{V,all,at:i=>T.REG[g.vox[i]],flat:['north','south','east','west'],LY}};
const toChest=(A,i)=>{for(let n=0;n<20;n++){const b=A.at(i);if(b.name==='chest')return true;if(b.name!=='hopper')return false;i+=A.V[b.p.facing]}return false};
test('the cane farm cuts, carries and stores by itself',()=>{
  for(const s of[0,1,2])for(const r of[0,1,2,3])for(const th of[0,1,5,10,11])for(const ground of[0,4]){const g=piece('canefarm',s,r,th,ground),A=around(g),name=`size ${s} turned ${r} theme ${th}`,{V,at,flat}=A,solid=i=>at(i).kind==='cube'&&!/glass|observer/.test(at(i).name),opp={north:'south',south:'north',east:'west',west:'east'};
    const cane=A.all('sugar_cane').filter(i=>at(i-A.LY).name==='sand'),n=[4,7,14][s];assert.equal(cane.length,n,name);const wires=new Set(A.all('redstone_wire'));
    for(const i of cane){const soil=i-A.LY;assert.ok(solid(soil-A.LY),name+': the sand would fall');const w=flat.filter(d=>at(soil+V[d]).name==='water');assert.equal(w.length,1,name+': the cane has no water');for(const u of[1,2])assert.equal(g.vox[i+u*A.LY],0,name+': no room to grow');
      const back=opp[w[0]],pis=i+A.LY+V[back],obs=i+2*A.LY+V[back];assert.equal(at(pis).name,'piston',name);assert.equal(at(pis).p.facing,w[0],name+': the piston looks the wrong way');assert.equal(at(obs).name,'observer',name);assert.equal(at(obs).p.facing,w[0],name+': the observer looks the wrong way');
      const dust=obs+V[back];assert.ok(wires.has(dust),name+': no dust behind the observer');assert.ok(solid(dust-A.LY),name+': dust on nothing');assert.equal(dust-A.LY,pis+V[back],name+': the dust does not reach the piston');
      let j=soil+V[w[0]];const seen=new Set();while(at(j-A.LY).name!=='hopper'){assert.equal(at(j).name,'water',name);assert.ok(!seen.has(j));seen.add(j);assert.ok(solid(j-A.LY),name+': the water runs away');const lv=+at(j).p.level,q=flat.map(d=>j+V[d]).find(k=>at(k).name==='water'&&+at(k).p.level===lv+1);assert.ok(q&&lv<7,name+': the water stops');j=q}assert.ok(toChest(A,j-A.LY),name+': the hopper leads nowhere')}
    for(const i of A.all('water'))for(const d of flat)assert.ok(g.vox[i+V[d]],name+': water runs out');const src=A.all('water').filter(i=>at(i).p.level==='0');assert.equal(src.length,1,name)}
});
test('eggs and metal end up in the chest',()=>{
  for(const s of[0,1,2])for(const r of[0,1,2,3]){let g=piece('coop',s,r),A=around(g),hop=A.all('hopper');assert.equal(hop.length,[3,5,7][s]);for(const i of hop){assert.ok(toChest(A,i),'coop '+s+' '+r);assert.equal(g.vox[i+A.LY],0);assert.equal(g.vox[i+2*A.LY],0,'no room for a hen')}for(const c of A.all('chest'))assert.ok(A.at(c+A.LY).kind!=='cube','the chest cannot open');
    for(const i of hop)for(const d of A.flat){const j=i+A.LY+A.V[d];assert.ok(g.vox[j]||hop.includes(j-A.LY),'a hen can walk out')}
    g=piece('smelter',s,r);A=around(g);const f=A.all('furnace');assert.equal(f.length,[2,3,5][s]);for(const i of f){assert.equal(A.at(i+A.LY).p.facing,'down');assert.equal(A.at(i+2*A.LY).name,'barrel');assert.ok(toChest(A,i-A.LY),'smelter '+s+' '+r);const fuel=A.flat.find(d=>A.at(i+A.V[d]).name==='hopper');assert.ok(fuel&&i+A.V[fuel]+A.V[A.at(i+A.V[fuel]).p.facing]===i);assert.equal(A.at(i+A.V[fuel]+A.LY).name,'barrel')}for(const c of A.all('chest'))assert.ok(A.at(c+A.LY).kind!=='cube','the chest cannot open')}
});
test('every field has water within reach, and lava stays where it is',()=>{
  for(const seed of[1,2,3,4]){const g=T.generate(place('farm',0,'none',seed),opt),A=around(g),dry=A.all('farmland').filter(i=>A.at(i).p.moisture==='0').length;assert.equal(dry,0,'seed '+seed+': '+dry+' dry')}
  assert.ok(around(T.generate(place('farm',10),opt)).all('nether_wart').length>50);
  for(const[k,th]of[['lavapool',10],['firekeep',10]])for(const s of[0,1,2])for(const r of[0,1]){const g=piece(k,s,r,th),A=around(g),l=A.all('lava');assert.ok(l.length,k);for(const i of l)for(const d of[...A.flat,'down']){const j=i+A.V[d];assert.ok(g.vox[j],k+' '+s+': lava runs '+d);assert.ok(!/planks|_log|_wool|carpet|leaves|fence|bookshelf/.test(A.at(j).name)||/nether|crimson/.test(A.at(j).name),k+': '+A.at(j).name+' would burn')}}
});

test('a roof under a building of another size is drawn in every style',()=>{
  T.STYLES.forEach((q,c)=>{if(!q)return;const t=T.newTown();for(const y of[0,1])t.cells.set('s2:10,'+y+',10',c);t.lats.up={s:0,ox:92,oy:12,oz:92};t.cells.set('up:0,0,0',c);const g=T.generate(t,opt);assert.ok(g.byKey.get('s2:10,1,10').flat||q.dome,q.name)});
});
test('every block on the shelves exists in every version, and can be read back',()=>{
  for(const n of T.SHELF){for(const o of[{},{d:1,top:true,axis:'x'},{d:3,wall:true}]){const k=T.newKey(n,o);assert.ok(T.goodKey(k),k);let q=k;for(let i=0;i<4;i++)q=T.turnKey(q);assert.equal(q.split(/[[,\]]/).sort().join(),k.split(/[[,\]]/).sort().join())}
    const id=T.B(n,Object.fromEntries((T.newKey(n).match(/\w+=\w+/g)||[]).map(e=>e.split('='))));for(const v of T.VERSIONS){const l=T.legacy(T.inVersion(id,v.dv));if(v.dv<2000)assert.ok(l&&l[0]>=0&&l[1]>=0&&l[1]<16,n+' has no 1.12 id')}}
  for(const k of['command_block','stone[facing=north]','spruce_stairs','spruce_stairs[facing=side,half=top]','chest[facing=north,type=single]{Items:[]}',7,null])assert.ok(!T.goodKey(k),String(k));
});
test('a block set by hand stays when the town round it changes',()=>{
  const t=town([[10,10,2,1],[14,10,1,1]]),at=(g,k)=>T.REG[g.get(...k.split(',').map(Number))].name;t.edits.set('73,2,70','gold_block');t.edits.set('72,2,69','iron_block');t.edits.set('90,0,90','spruce_fence');t.edits.set('74,6,70','air');
  let g=T.update(t,opt,null);const all=()=>{assert.equal(at(g,'73,2,70'),'gold_block');assert.equal(at(g,'72,2,69'),'iron_block');assert.equal(at(g,'90,0,90'),'spruce_fence');assert.equal(at(g,'74,6,70'),'air')};all();
  t.cells.set('s1:11,0,10',1);g=T.update(t,opt,g);all();t.cells.set('s1:10,0,11',9);g=T.update(t,opt,g);all();t.edits.delete('73,2,70');g=T.update(t,opt,g);assert.notEqual(at(g,'73,2,70'),'gold_block');
  const one=T.crop(g,false,new Set([g.byKey.get('s1:10,0,10').o]));assert.ok([...one.data].some(v=>T.REG[v].name==='iron_block'),'a block on a wall belongs to the house');
});
test('rooms can be given a purpose, and furnished by hand',()=>{
  for(const st of T.THEMES.keys())for(const k of Object.keys(T.ROOMKINDS)){const c=styleOf(st),t=town([[10,10,2,c],[12,10,1,c]]);for(const q of t.cells.keys())t.rooms.set(q,k);const g=T.generate(t,opt);
    for(const q of g.byKey.values()){if(k==='empty')assert.equal(q.furn.length,0);else if(k!=='enchanting')assert.ok(q.furn.length>0,T.THEMES[st]+' '+k+' is bare');
      const p=T.roomPieces(q),text=T.roomText(k,p);assert.ok(T.goodRoom(text),text);t.rooms.set(q.key,text)}
    const before=new Map([...g.byKey.values()].map(q=>[q.key,JSON.stringify(T.roomPieces(q).map(e=>JSON.stringify(e)).sort())]));const h=T.generate(t,opt);for(const q of h.byKey.values())assert.equal(JSON.stringify(T.roomPieces(q).map(e=>JSON.stringify(e)).sort()),before.get(q.key),T.THEMES[st]+' '+k+' changed when it was read back')}
  const t=town([[10,10,1,1]]);t.rooms.set('s1:10,0,10','enchanting');const q=T.generate(t,opt).byKey.get('s1:10,0,10');assert.ok(T.magicOf(T.roomPieces(q))>=15,'level 30 in a medium house');
  let r=T.roomText('bedroom',[[1,2,[[0,0,1,'red_bed[facing=north,part=head]'],[0,1,1,'red_bed[facing=north,part=foot]']]]]),w=r;for(let i=0;i<4;i++)w=T.turnRoom(w,7);assert.equal(w,r);
  for(const s of['','kitchen|x','cellar','|[[1,1,[]]]','|[[1,1,[[0,0,1,"tnt"]]]]','|[[99,1,[[0,0,1,"chest"]]]]'])assert.ok(!T.goodRoom(s),s);
});
test('a datapack builds the town exactly, square by square, and stops',()=>{
  const t=makeCity([0],3);t.jobs.set([...t.cells.keys()][0],'bakery');t.edits.set('100,40,100','gold_block');
  for(const v of T.VERSIONS.filter(v=>v.dv>2000)){const g=T.generate(t,{...opt,dv:v.dv}),c=T.crop(g,true),p=T.packFiles(c,g,"Tom's Töwn",v.dv);assert.equal(p.slug,'tom_s_town');
    const meta=JSON.parse(p.files.get('pack.mcmeta')).pack;assert.ok(v.dv>=4554?meta.min_format&&meta.pack_format===undefined:meta.pack_format>0);const dir=`data/tom_s_town/${v.dv>=3953?'function':'functions'}/`;assert.ok(p.files.has(dir+'load.mcfunction')&&p.files.has(`data/minecraft/tags/${v.dv>=3953?'function':'functions'}/load.json`));
    const world=new Map();for(let i=1;i<=p.steps;i++)for(const l of p.files.get(dir+'step/'+i+'.mcfunction').split('\n')){const m=/^(setblock|fill) (.*)$/.exec(l);if(!m)continue;const a=m[2].split(' '),n=m[1]==='fill'?2:1,num=a.slice(0,n*3).map(q=>+(q.slice(1)||0)),b=a.slice(n*3).join(' ').replace(/ strict$/,'').replace(/\{.*$/,''),e=n===2?num.slice(3):num;assert.equal(/ strict$/.test(l),v.dv>=4325);assert.ok((e[0]-num[0]+1)*(e[1]-num[1]+1)*(e[2]-num[2]+1)<=32768);for(let x=num[0];x<=e[0];x++)for(let y=num[1];y<=e[1];y++)for(let z=num[2];z<=e[2];z++)world.set(x+','+y+','+z,b)}
    let n=0;for(let i=0;i<c.data.length;i++){if(!c.data[i])continue;n++;const k=(i%c.w+2)+','+(Math.floor(i/(c.w*c.l))+c.dy)+','+(Math.floor(i/c.w)%c.l+2);if(world.get(k)!==T.REG[c.data[i]].key.slice(10))assert.fail(v.n+' '+k+' '+world.get(k)+' '+T.REG[c.data[i]].key);world.delete(k)}assert.ok(n>1000);for(const b of world.values())assert.equal(b,'air')}
});
// a small model of redstone: what is powered, with the switches and full hoppers given
function redstone(g,{reads=()=>0,lever=null}={}){
  const K=(x,y,z)=>x+','+y+','+z,at=new Map();for(const i of g.touched){if(!g.vox[i])continue;const b=T.REG[g.vox[i]];at.set(K(i%g.DX-3,Math.floor(i/(g.DX*g.DZ))-5,Math.floor(i/g.DX)%g.DZ-3),b)}
  const D6=[[0,1,0],[0,-1,0],...T.DV.map(([a,b])=>[a,0,b])],P=k=>k.split(',').map(Number),solid=k=>{const b=at.get(k);return!!b&&b.kind==='cube'&&!/glass|leaves|redstone_block/.test(b.name)},dirOf=b=>T.DV[T.DIRN.indexOf(b.p.facing)],list=n=>[...at].filter(([,b])=>b.name===n);
  let dust=new Map(),strong=new Map(),weak=new Set(),out=new Map(),torch=new Map(list('redstone_wall_torch').map(([k])=>[k,true])),rep=new Map(list('repeater').map(([k])=>[k,0]));
  const levers=list('lever').map(([k,b])=>[k,lever===null?b.p.powered==='true':lever,b]);
  const settle=()=>{strong=new Map();out=new Map();const give=(k,v)=>{if(solid(k))strong.set(k,Math.max(strong.get(k)||0,v))};
    for(const[k,on,b]of levers)if(on){const[x,y,z]=P(k);if(b.p.face==='floor')give(K(x,y-1,z),15);else{const[a,c]=dirOf(b);give(K(x-a,y,z-c),15)}}
    for(const[k,on]of torch)if(on){const[x,y,z]=P(k);give(K(x,y+1,z),15)}
    for(const n of['repeater','comparator'])for(const[k,b]of list(n)){const[x,y,z]=P(k),[a,c]=dirOf(b),v=n==='repeater'?(rep.get(k)?15:0):reads(K(x+a,y,z+c));if(v){const t=K(x-a,y,z-c);out.set(t,Math.max(out.get(t)||0,v));give(t,v)}}
    dust=new Map(list('redstone_wire').map(([k])=>[k,0]));const src=k=>{const[x,y,z]=P(k);let v=out.get(k)||0;for(const[a,b,c]of D6){const n=K(x+a,y+b,z+c);v=Math.max(v,strong.get(n)||0);if(torch.get(n))v=15;if(levers.some(l=>l[0]===n&&l[1]))v=15}return v};
    const q=[];for(const k of dust.keys()){const v=src(k);if(v){dust.set(k,v);q.push(k)}}
    while(q.length){const k=q.shift(),v=dust.get(k),[x,y,z]=P(k);if(v<2)continue;for(const[a,c]of T.DV)for(const n of[K(x+a,y,z+c),!solid(K(x+a,y,z+c))&&K(x+a,y-1,z+c),!solid(K(x,y+1,z))&&K(x+a,y+1,z+c)])if(n&&dust.has(n)&&dust.get(n)<v-1){dust.set(n,v-1);q.push(n)}}
    weak=new Set();for(const[k,v]of dust)if(v){const[x,y,z]=P(k),b=at.get(k);if(solid(K(x,y-1,z)))weak.add(K(x,y-1,z));T.DV.forEach(([a,c],d)=>{if(b.p[T.DIRN[d]]!=='none'&&solid(K(x+a,y,z+c)))weak.add(K(x+a,y,z+c))})}};
  const hot=k=>strong.has(k)||weak.has(k),fed=(k,skip)=>{const[x,y,z]=P(k);if(out.get(k))return true;return D6.some(([a,b,c])=>{const n=K(x+a,y+b,z+c);if(n===skip)return false;if(hot(n)||torch.get(n)||levers.some(l=>l[0]===n&&l[1]))return true;const d=T.DV.findIndex(([p,q])=>p===-a&&q===-c);return b===0&&dust.get(n)>0&&at.get(n).p[T.DIRN[d]]!=='none'})};
  for(let n=0;n<12;n++){settle();let same=true;for(const[k]of rep){const b=at.get(k),[x,y,z]=P(k),[a,c]=dirOf(b),r=K(x+a,y,z+c),v=hot(r)||dust.get(r)>0||!!out.get(r)?1:0;if(v!==rep.get(k)){rep.set(k,v);same=false}}
    for(const[k]of torch){const b=at.get(k),[x,y,z]=P(k),[a,c]=dirOf(b),v=!hot(K(x-a,y,z-c));if(v!==torch.get(k)){torch.set(k,v);same=false}}if(same)break}
  return{at,fed,list,dust,torch,K,P};
}
const machine=(k,s,r=0)=>{const t=T.newTown();t.items.push({t:'deco',k,g:1,x:240,y:0,z:240,s,r,th:0,id:1});return T.generate(t,opt)};
test('the item sorter opens one hopper at a time, and only when an item has come in',()=>{
  for(let s=0;s<3;s++)for(let r=0;r<4;r++){const g=machine('sorter',s,r);let m=redstone(g,{reads:()=>1});const locks=m.list('hopper').filter(([,b])=>b.p.enabled==='false').map(e=>e[0]);assert.equal(locks.length,[4,6,9][s]);for(const k of locks)assert.ok(m.fed(k),'a hopper is open while nothing came in');
    const filters=locks.map(k=>{const[x,y,z]=m.P(k);return m.K(x,y+1,z)});for(const f of filters)assert.equal(m.at.get(f).name,'hopper');
    m.list('comparator').forEach(([k,b])=>{const[x,y,z]=m.P(k),[a,c]=T.DV[T.DIRN.indexOf(b.p.facing)];assert.ok(filters.includes(m.K(x+a,y,z+c)),'a comparator reads its filter')});
    filters.forEach((f,i)=>{const n=redstone(g,{reads:k=>k===f?2:1});locks.forEach((k,j)=>assert.equal(n.fed(k),i!==j,`size ${s}, filter ${i}, hopper ${j}`))})}
});
test('levers move every piston of the hidden stairs, the drawbridge and the library',()=>{
  for(const k of['hiddenstairs','leverbridge','library'])for(let s=0;s<3;s++)for(const r of[0,1,2,3]){const g=machine(k,s,r);const on=redstone(g,{lever:true}),off=redstone(g,{lever:false}),l=on.list('sticky_piston');assert.ok(l.length>1);for(const[p,b]of l){assert.equal(b.p.extended,'true');assert.ok(on.fed(p),k+' piston at rest without power');assert.ok(!off.fed(p),k+' piston keeps its power')}
    for(const[q,b]of on.list('redstone_wire'))assert.equal(+b.p.power,on.dust.get(q),k+' dust shows the wrong strength')}
});
test('hidden stairs lead down to the room once the floor is open',()=>{
  for(let s=0;s<3;s++){const g=machine('hiddenstairs',s),m=redstone(g,{lever:false}),at=m.at,solid=(x,y,z)=>{const b=at.get(m.K(x,y,z));return!!b&&!['carpet','lever','wire','door','plant','pot'].includes(b.kind)};const lev=m.P(m.list('lever')[0][0]);
    for(const[k,b]of m.list('sticky_piston')){const[x,y,z]=m.P(k),[a,c]=T.DV[T.DIRN.indexOf(b.p.facing)];at.set(m.K(x+a,y,z+c),at.get(m.K(x+2*a,y,z+2*c)));at.delete(m.K(x+2*a,y,z+2*c))}
    const chest=m.P(m.list('chest')[0][0]),q=[lev],seen=new Set([lev.join()]);let ok=false;for(let n=0;n<q.length;n++){const[x,y,z]=q[n];if(Math.abs(x-chest[0])+Math.abs(z-chest[2])<2&&y===chest[1])ok=true;for(const[a,c]of T.DV)for(const d of[0,-1,1]){const X=x+a,Y=y+d,Z=z+c,k=[X,Y,Z].join();if(seen.has(k)||solid(X,Y,Z)||solid(X,Y+1,Z)||!(solid(X,Y-1,Z)||Y===0&&!at.has(m.K(X,Y-1,Z)))||d===1&&solid(x,y+2,z)||d===-1&&solid(X,Y+2,Z)||Math.abs(X-240)>14||Math.abs(Z-240)>18)continue;seen.add(k);q.push([X,Y,Z])}}assert.ok(ok,'size '+s)}
});
test('a cart can follow the cart tower from the ground to the landing',()=>{
  const ends={north_south:[0,2],east_west:[1,3],south_east:[2,1],south_west:[2,3],north_west:[0,3],north_east:[0,1]};
  for(let s=0;s<3;s++)for(let r=0;r<4;r++){const m=redstone(machine('carttower',s,r)),R=new Map([...m.list('rail'),...m.list('powered_rail')]),go=k=>{const[x,y,z]=m.P(k),b=R.get(k),up=b.p.shape.startsWith('ascending')?T.DIRN.indexOf(b.p.shape.slice(10)):-1,e=up<0?ends[b.p.shape]:[up,(up+2)&3];return e.map(d=>{const Y=y+(d===up?1:0),X=x+T.DV[d][0],Z=z+T.DV[d][1];return[m.K(X,Y,Z),m.K(X,Y-1,Z)].find(n=>R.has(n))}).filter(Boolean)};
    const low=[...R.keys()].filter(k=>go(k).length===1).sort((a,b)=>m.P(a)[1]-m.P(b)[1]);assert.equal(low.length,2,'two open ends');const seen=new Set([low[0]]),q=[low[0]];for(const k of q)for(const n of go(k))if(!seen.has(n)&&go(n).includes(k)){seen.add(n);q.push(n)}assert.equal(seen.size,R.size,`size ${s} turn ${r}`);assert.equal(m.P(low[1])[1],[10,20,30][s]);
    for(const[k]of m.list('powered_rail')){const[x,y,z]=m.P(k);assert.equal(m.at.get(m.K(x,y-1,z)).name,'redstone_block')}for(const k of R.keys()){const[x,y,z]=m.P(k),b=m.at.get(m.K(x,y-1,z));assert.ok(b&&b.kind==='cube','a rail without a bed')}}
});
test('the wheat farm washes all its wheat into the chest',()=>{
  for(let s=0;s<3;s++)for(const r of[0,3]){const m=redstone(machine('wheatfarm',s,r)),at=m.at,dry=new Set(m.list('wheat').map(e=>e[0])),flow=new Map(),q=[];for(const[k,b]of m.list('dispenser')){const[x,y,z]=m.P(k),[a,c]=T.DV[T.DIRN.indexOf(b.p.facing)];q.push([m.K(x+a,y,z+c),8])}
    while(q.length){const[k,v]=q.shift();if((flow.get(k)||0)>=v)continue;const b=at.get(k);if(b&&b.kind!=='crop')continue;flow.set(k,v);dry.delete(k);const[x,y,z]=m.P(k);if(v>1)for(const[a,c]of T.DV)q.push([m.K(x+a,y,z+c),v-1])}assert.equal(dry.size,0,'wheat stays dry');for(const k of flow.keys()){const[x,y,z]=m.P(k);assert.ok(Math.abs(x-240)<11&&Math.abs(z-240)<11,'water runs out')}assert.equal(flow.size,30*(s+1));
    for(const[k]of m.list('hopper')){const[x,y,z]=m.P(k);assert.ok(flow.has(m.K(x,y+1,z)),'no water over a hopper')}
    for(let[k,b]of m.list('hopper')){let n=0;while(b&&b.name==='hopper'&&n++<20){const[x,y,z]=m.P(k),[a,c]=T.DV[T.DIRN.indexOf(b.p.facing)];k=m.K(x+a,y,z+c);b=at.get(k)}assert.equal(b&&b.name,'chest')}
    for(const[k]of m.list('farmland')){const[x,y,z]=m.P(k);let wet=false;for(let a=-4;a<5;a++)for(let c=-4;c<5;c++)if(at.get(m.K(x+a,y,z+c))?.name==='water')wet=true;assert.ok(wet,'dry field')}}
});
test('natural land keeps clear of houses and streets, in every version',()=>{
  for(let k=1;k<T.WILDS.length;k++){const t=makeCity([0],k+2);t.land={k,x:240,z:240,r:120};const v=T.VERSIONS[k%T.VERSIONS.length],g=T.generate(t,{...opt,dv:v.dv}),bare=T.generate({...t,land:null},{...opt,dv:v.dv}).byKey.size;assert.equal(g.byKey.size,bare);
    for(const i of g.touched){const id=g.vox[i];if(id&&v.dv<2000){const l=T.legacy(id);assert.ok(l&&l[0]>=0&&l[1]>=0&&l[1]<16,T.REG[id].name)}}for(const[p,w]of t.paths)if(T.isRoad(w)){const[x,z]=p.split(',').map(Number),h=g.ht(x,z);for(const y of[h,h+1]){const n=T.REG[g.get(x,y,z)].name;assert.ok(!(/cactus|snow$|vine/.test(n)||/_log$/.test(n)&&g.own[g.ix(x,y,z)]<900&&g.ents[g.own[g.ix(x,y,z)]].ground),T.WILDS[k]+' puts '+n+' on a street')}}}
});
test('shapes chosen by hand build in every style, and turn with the house',()=>{
  for(const st of T.THEMES.keys())for(const f of['r','h','f','ax','az','b1 w2 c0','r c3','p'])for(const S of[0,1,2]){const c=styleOf(st),t=T.newTown();for(let y=0;y<3;y++){const k=`s${S}:20,${y},20`;t.cells.set(k,c);t.forms.set(k,f)}const g=T.generate(t,opt),q=g.byKey.get(`s${S}:20,2,20`);let doors=0;for(const i of g.touched)if(T.REG[g.vox[i]].kind==='door')doors++;assert.ok(doors>1,T.THEMES[st]+' '+f);
      if(f==='r'){assert.equal(g.get(q.X,q.Y+1,q.Z),0,'the corner is still there');let lad=0;for(let y=0;y<q.Y+q.H;y++)for(let i=0;i<q.S;i++)for(let k=0;k<q.S;k++)if(T.REG[g.get(q.X+i,y,q.Z+k)].kind==='ladder')lad++;assert.ok(lad>=q.H*2-1,T.THEMES[st]+' round tower has no way up')}}
  assert.ok(T.goodForm('r h b2 w1 c3'));for(const s of['','x','b4','r  h','c9'])assert.ok(!T.goodForm(s));let f='ax b1 w2 c0';for(let i=0;i<4;i++)f=T.turnForm(f);assert.equal(f,'ax b1 w2 c0');assert.equal(T.turnForm('ax b3 c0'),'az b0 c1');
});
test('a street eases over hills and tunnels through high ones',()=>{
  const t=T.newTown();for(let x=150;x<330;x++)for(let z=180;z<300;z++){const h=Math.round(Math.max(0,34-Math.hypot(x-240,z-240)*.9));if(h)t.height.set(x+','+z,h)}const dug=T.gradeRoad(t,[170,240,310,240],2);assert.ok(dug>50);let id=1;T.city(t,{R:dice(1),add:i=>{i.id=id++;t.items.push(i)}}).street(170,240,310,240,2,0);const g=T.generate(t,opt);
  for(let x=172;x<308;x++){assert.ok(Math.abs(g.ht(x,240)-g.ht(x+1,240))<2);for(const y of[1,2])assert.equal(T.REG[g.get(x,g.ht(x,240)+y,240)].kind,'air','the way is blocked at '+x)}
  assert.equal(T.roundabout(t,200,200,1,0),'');assert.equal(typeof T.roundabout(t,3,3,1,0),'string');assert.ok(T.goodSign(T.streetName(5,5)));assert.ok(!T.goodSign(['a line that is far too long']));
});
test('no two new towns are alike, and every layout hangs together',()=>{
  const plan=(kind,seed,layout,water='river')=>{const t=T.newTown();let id=1;const c=T.city(t,{R:dice(seed),add:i=>{i.id=id++;t.items.push(i)}});c.place(kind,[seed%12],water,layout);return[t,c.layout]};
  const roads=t=>new Set([...t.paths].filter(e=>T.isRoad(e[1])).map(e=>{const[x,z]=e[0].split(',');return(x>>3)+','+(z>>3)}));
  for(const kind of['town','city','village']){const seen=[],names=new Set();for(let n=1;n<13;n++){const[t,l]=plan(kind,n*3);names.add(l);const r=kind==='village'?new Set([...t.paths].filter(e=>e[1]%100<4).map(e=>e[0].split(',').map(v=>v>>3).join())):roads(t);for(const o of seen){let same=0;for(const k of r)if(o.has(k))same++;assert.ok(same/(r.size+o.size-same)<.72,kind+' '+n+' looks like an earlier one')}seen.push(r)}if(kind!=='village')assert.ok(names.size>3,kind+' always has the same layout')}
  for(const l of Object.keys(T.LAYOUTS))for(const[kind,least]of[['town',55],['large',150],['city',450]])for(const w of['none','river','coast','island']){const[t,got]=plan(kind,l.length*7+w.length,l,w);assert.equal(got,l);assert.ok(t.cells.size>least,`${l} ${kind} ${w}: only ${t.cells.size} rooms`);
    // every street can be reached from every other, over the bridges too
    const walk=new Set([...t.paths].filter(e=>T.isRoad(e[1])||e[1]%100===12).map(e=>e[0]));for(const i of t.items)if(i.t==='bridge')for(let n=-1;n<=i.n;n++)for(let u=-i.hw;u<=i.hw;u++)walk.add((i.x+(i.d===1?n:u))+','+(i.z+(i.d===2?n:u)));
    const q=[[...t.paths].find(e=>T.isRoad(e[1]))[0]],been=new Set(q);for(const k of q){const[x,z]=k.split(',').map(Number);for(const[a,b]of T.DV){const n=(x+a)+','+(z+b);if(walk.has(n)&&!been.has(n)){been.add(n);q.push(n)}}}assert.ok(been.size>walk.size*.9,`${l} ${kind} ${w}: only ${Math.round(been.size/walk.size*100)}% of the streets are joined`)}
});


test('every new town and village has a bell',()=>{for(const kind of['town','village','large'])for(let n=1;n<25;n++){const t=T.newTown();let id=1;T.city(t,{R:dice(n*5),add:i=>{i.id=id++;t.items.push(i)}}).place(kind,[n%12],['none','river','coast','island'][n%4]);assert.ok(t.items.some(i=>i.k==='bellpost'),kind+' '+n)}});
test('the finishing touches stand in every style: a post on the wall, no lantern on leaves, doors kept clear',()=>{
  T.STYLES.forEach((s,c)=>{if(!s||s.mine)return;for(const size of[0,1,2]){const t=T.newTown();for(const[x,z,n]of[[20,20,3],[21,20,2],[21,21,1]])for(let y=0;y<n;y++)t.cells.set(`s${size}:${x},${y},${z}`,c);const g=T.generate(t,opt),LY=g.DX*g.DZ;
    for(const i of g.touched){const b=T.REG[g.vox[i]];if(!b||!g.vox[i])continue;if(b.kind==='lantern'&&b.p.hanging==='false'){const u=T.REG[g.vox[i-LY]].name;assert.ok(u!=='air'&&!u.endsWith('_leaves'),s.name+' lantern on '+u)}
      if(b.kind==='door'&&b.p.half==='lower'){const f=['north','south','east','west'].indexOf(b.p.facing),o=[g.DX,-g.DX,-1,1][f];const e=T.REG[g.vox[i+o+LY]];assert.ok(!g.vox[i+o+LY]||e.kind!=='cube',s.name+' door blocked by '+e.name)}}}});
});
test('wings, floors that stick out and passages work in every theme and size',()=>{
  for(const f of['j0','j0 j1','g0','g1','tx','tz'])for(const S of[0,1,2])for(const th of T.THEMES.keys()){
    const c=styleOf(th),t=T.newTown(),K=(x,y,z)=>`s${S}:${x},${y},${z}`,n=20,name=T.THEMES[th]+' '+f+' '+S;for(const[x,z,h]of[[n,n,3],[n+1,n,2],[n,n+1,2]])for(let y=0;y<h;y++)t.cells.set(K(x,y,z),c);
    const k=f[0]==='j'?[K(n+1,1,n)]:f[0]==='g'?[K(n+1,0,n),K(n,0,n)]:[K(n+1,0,n),K(n,0,n+1)];for(const q of k)t.forms.set(q,f);const g=T.generate(t,opt),done=k.map(q=>g.byKey.get(q)).filter(q=>q.pass||q.built&&q.built.size);assert.ok(done.length,name+' was not built');
    let doors=0,up=0;for(const i of g.touched){const b=T.REG[g.vox[i]];if(b.kind==='door')doors++;if(b.kind==='ladder')up++}assert.ok(doors,name+' has no door');assert.ok(up||g.flights.size,name+' has no way up');
    if(f[0]==='t')for(const q of done)for(let e=0;e<q.S;e++)for(let r=0;r<2;r++){const d=f==='tx'?1:2,[x,z]=g.at(q,d,q.M,-e),b=T.REG[g.get(x,q.Y+r,z)];assert.ok(b.name==='air',name+' blocked by '+b.name)}
    if(f[0]==='g')for(const q of done){const d=+f[1];for(const e of[0,1])for(const r of[1,2]){const[x,z]=g.at(q,d,q.M,e),b=T.REG[g.get(x,q.Y+r,z)];assert.ok(b.name==='air'||r===2&&b.kind==='lantern',name+': no way into the wing, '+b.name)}}
  }
});
test('plain houses have less on them than normal ones, and rich ones more',()=>{
  const n=d=>{let k=0;for(const th of[0,2,6])for(let i=0;i<4;i++){const t=T.newTown();for(const[x,z,h]of[[20,20,3],[21,20,2],[21,21,1]])for(let y=0;y<h;y++){const key=`s1:${x+i*5},${y},${z}`;t.cells.set(key,styleOf(th));if(d)t.forms.set(key,d)}k+=T.generate(t,opt).touched.length}return k};
  const a=n('dp'),b=n(''),c=n('dr');assert.ok(a<b&&b<c,[a,b,c].join(' '));let s='j0 g1 tx dr';for(let i=0;i<4;i++)s=T.turnForm(s);assert.equal(s,'j0 g1 tx dr');assert.ok(!T.goodForm('j4')&&!T.goodForm('dq'));
});
test('rivers run downhill, never leak over their banks, and leave houses alone, in every look',()=>{
  for(let v=1;v<T.RIVERS.length;v++){const t=T.newTown();for(let x=150;x<330;x++)for(let z=150;z<330;z++){const h=Math.round(22*Math.exp(-((x-200)**2+(z-240)**2)/1400));if(h)t.height.set(x+','+z,h)}
    for(let y=0;y<2;y++)t.cells.set(`s1:36,${y},36`,1);const solid=(x,z)=>x>250&&x<261&&z>250&&z<261,r=T.carveRiver(t,[[200,240],[230,250],[262,248],[300,250]],4,v,solid),l=T.digLake(t,300,290,13,v,solid);assert.ok(r.n>300&&l.n>100&&r.falls>1,T.RIVERS[v].n);
    const g=T.generate(t,opt),LY=g.DX*g.DZ;let water=0;for(const i of g.touched){if(T.REG[g.vox[i]]?.name!=='water')continue;water++;const x=i%g.DX-T.P,z=Math.floor(i/g.DX)%g.DZ-T.P,y=Math.floor(i/LY)-T.YB;for(const[a,b]of T.DV)assert.ok(g.get(x+a,y,z+b)||g.wet(x+a,z+b)||y<0,T.RIVERS[v].n+' leaks at '+[x,y,z])}assert.ok(water>400);
    assert.ok(g.byKey.get('s1:36,0,36'));assert.ok(T.dryOut(t,300,290)>50)}
});
test('curved roofs, corner towers, gardens, attics and fires in every style',()=>{
  let loft=0,fire=0,yard=0,tower=0;T.STYLES.forEach((s,c)=>{if(!s||s.mine)return;for(const f of['sc u0 y0','sk u1 y3','u0 y0 y3'])for(const S of[0,1,2]){const t=T.newTown();for(const[x,z,h]of[[20,20,2],[21,20,2],[21,21,1]])for(let y=0;y<h;y++){const k=`s${S}:${x},${y},${z}`;t.cells.set(k,c);t.forms.set(k,f)}const g=T.generate(t,opt),LY=g.DX*g.DZ;
    for(const q of g.byKey.values()){loft+=!!q.loft;fire+=!!q.fire;yard+=!!q.yards;tower+=q.towers||0}
    for(const i of g.touched){const b=T.REG[g.vox[i]];if(b.kind==='ladder'){const d={north:2,south:0,east:3,west:1}[b.p.facing],o=[-g.DX,1,g.DX,-1][d];assert.ok(g.vox[i+o],s.name+' '+f+' ladder without a wall')}if(b.kind==='lantern'){const u=T.REG[g.vox[i+(b.p.hanging==='true'?LY:-LY)]].name;assert.ok(u!=='air'&&!u.endsWith('_leaves'),s.name+' '+f+' loose lantern at '+u)}}}});
  assert.ok(loft>50&&fire>50&&yard>200&&tower>100,[loft,fire,yard,tower].join());
});
test('mountains of every look rise where they are drawn, spare houses and roads, and nothing on them is loose',()=>{
  for(let v=1;v<T.CRAGS.length;v++){const C=T.CRAGS[v],t=T.newTown();for(let x=140;x<320;x++)for(let u=-3;u<4;u++)t.paths.set(x+','+(232+u),11);for(let y=0;y<2;y++)t.cells.set(`s1:30,${y},29`,1);const solid=(x,z)=>x>207&&x<219&&z>201&&z<212;
    const r=T.raiseRidge(t,[[165,200],[215,207],[262,196]],19,30,v,solid),p=T.raisePeak(t,200,285,19,30,v,solid);assert.ok(r.n>1200&&p.n>500,C.n+' '+r.n+' '+p.n);assert.ok(r.most>8&&r.most<=T.HMAX);assert.equal(!!p.lava,!!C.crater);
    for(const[k,h]of t.height)if(h){const[x,z]=k.split(',').map(Number);assert.ok(t.paths.get(k)!==11,C.n+' lifted a road');assert.ok(!solid(x,z),C.n+' lifted a house')}
    const g=T.generate(t,opt),LY=g.DX*g.DZ;assert.ok(g.byKey.get('s1:30,0,29'));let falls=0;for(const i of g.touched){const b=T.REG[g.vox[i]],y=Math.floor(i/LY)-T.YB;if(!g.vox[i])continue;const u=T.REG[g.vox[i-LY]];
      if(/^(sand|red_sand|gravel)$/.test(b.name)&&y>0){const x=i%g.DX-T.P,z=Math.floor(i/g.DX)%g.DZ-T.P;if(u.name==='air'&&y>=g.ht(x,z))falls++}
      if(b.name==='cactus'){assert.ok(/sand|cactus/.test(u.name),C.n+' cactus on '+u.name);for(const o of[1,-1,g.DX,-g.DX])assert.ok(!g.vox[i+o]||T.REG[g.vox[i+o]].kind==='air','cactus touches '+T.REG[g.vox[i+o]].name)}
      if(b.name==='fern')assert.ok(/grass_block|moss|dirt|podzol/.test(u.name),'fern on '+u.name);if(b.name==='lava'){for(const o of[1,-1,g.DX,-g.DX])assert.ok(g.vox[i+o],C.n+' lava can run out')}}
    assert.equal(falls,0);const n=t.banks.size;let k=[...t.banks.keys()].find(q=>+q.split(',')[1]>265).split(',').map(Number);assert.ok(T.levelMountain(t,...k)>300);assert.ok(t.banks.size<n)}
});
test('bridges, mills and docks find their own place beside a river',()=>{
  let mills=0,docks=0,spans=0;for(const w of[2,4,7])for(const line of[[[190,250],[225,242],[262,252],[305,236]],[[250,190],[242,225],[256,262],[240,305]],[[190,190],[230,232],[262,250],[310,300]]])for(const S of[0,1,2]){const t=T.newTown();T.carveRiver(t,line,w,1+(S+w)%5);const[mx,mz]=line[1],wet=(a,b)=>t.paths.get(a+','+b)===4,free=()=>true;
    const c=T.crossing(wet,()=>0,()=>true,mx,mz);assert.ok(c.length,'no way across');const[,a,b]=c[0];assert.ok(!wet(...a)&&!wet(...b));assert.ok(c[0][4]<w*2+16,'long way across: '+c[0][4]);spans++;
    const d=T.dockSpot(t,mx,mz,S,free);if(d){docks++;const r=d.decks[0];let n=0;for(let x=r.x0;x<=r.x1;x++)for(let z=r.z0;z<=r.z1;z++)n+=wet(x,z);assert.ok(n>=9)}
    const s=T.SIZES[S].S,m=T.millSpot(t,mx,mz,s,free,1);assert.ok(m,'no place for a mill '+w+' '+S);T.digRace(t,m,s);const at=m.at(-m.M,0),e=m.at(s-1-m.M,1-s),X=Math.min(at[0],e[0]),Z=Math.min(at[1],e[1]);t.lats.q={s:S,ox:X,oy:m.L,oz:Z};for(let y=0;y<2;y++)t.cells.set(`q:0,${y},0`,1+S*3);t.forms.set('q:0,0,0','m'+m.d);
    const g=T.generate(t,opt),q=g.byKey.get('q:0,0,0');assert.ok(q&&q.wheel,'no wheel '+w+' '+S);mills++;let door=0;for(const i of g.touched)if(T.REG[g.vox[i]].kind==='door')door++;assert.ok(door,'mill without a door')}
  assert.ok(mills===27&&spans===27&&docks>15,docks+' docks');assert.equal(T.turnForm('m1'),'m2');
});
