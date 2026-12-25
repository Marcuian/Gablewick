// Builds towns without a screen and checks what comes out. Run with: npm test
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path'),vm=require('vm'),zlib=require('zlib');
const src=fs.readFileSync(path.join(__dirname,'..','ui','core.js'),'utf8');
const sandbox={console,TextEncoder,Blob,Response,CompressionStream,Uint8Array,DataView};
vm.createContext(sandbox);
vm.runInContext(src+'\n;globalThis.T={generate,newTown,STYLES,VERSIONS,REG,THEMES,crop,toSchem,toLitematic,toSchematic,legacy,inVersion,city,PLACES,update,shiftTown,get BUF(){return BUF}}',sandbox);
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
  const t=T.newTown();let id=1;const c=T.city(t,{R:dice(4),add:i=>{i.id=id++;t.items.push(i)}});['mine','hold','elven','sky','lair','burrows'].forEach((k,i)=>{const x=10+(i%3)*150,z=10+(i/3|0)*170;c.district([x,z,x+130,z+140],k,8+i%2)});
  assert.ok([...t.rock.values()].some(v=>v>0)&&[...t.rock.values()].some(v=>v<0));
  for(const s of T.STYLES.keys())if(s&&T.STYLES[s].t>7)for(const n of[5,8]){const x=2+n*2,z=60+s-60;t.cells.set('s0:'+x+',0,'+z,s)}
  for(const v of T.VERSIONS){const g=T.generate(t,{...opt,dv:v.dv}),ids=new Set();for(const l of g.tc)for(const i of l)ids.add(g.vox[i]);for(const i of ids){if(!i)continue;const n=T.REG[i].name;assert.equal(T.inVersion(i,v.dv),i,n+' is too new for '+v.n);const l=T.legacy(i);assert.ok(l&&l[0]>=0&&l[1]>=0&&l[1]<16,'no 1.12 id for '+n)}}
});
test('rebuilding only the area round an edit gives the same blocks as rebuilding everything',()=>{
  const t=makeCity([0,1,4],9),R=dice(3);let G=T.update(t,opt,null);const light=new Set();T.REG.forEach((b,i)=>{if(b.name==='light')light.add(i)});
  for(let e=0;e<6;e++){const k=[...t.cells.keys()];t.cells.delete(k[Math.floor(R()*k.length)]);const[l,a]=k[Math.floor(R()*k.length)].split(':'),[x,,z]=a.split(',');let y=0;while(t.cells.has(`${l}:${x},${y},${z}`))y++;if(y<7)t.cells.set(`${l}:${x},${y},${z}`,1);G=T.update(t,opt,G)}
  const part=T.BUF.vox.slice();T.generate(t,opt);const all=T.BUF.vox;let bad=0;for(let i=0;i<all.length;i++)if(all[i]!==part[i]&&!light.has(all[i])&&!light.has(part[i]))bad++;assert.equal(bad,0,bad+' blocks differ');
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
