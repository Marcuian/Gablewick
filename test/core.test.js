// Builds towns without a screen and checks what comes out. Run with: npm test
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path'),vm=require('vm'),zlib=require('zlib');
const src=fs.readFileSync(path.join(__dirname,'..','ui','core.js'),'utf8');
const sandbox={console,TextEncoder,Blob,Response,CompressionStream,Uint8Array,DataView};
vm.createContext(sandbox);
vm.runInContext(src+'\n;globalThis.T={generate,newTown,STYLES,VERSIONS,REG,THEMES,crop,toSchem,toLitematic,toSchematic,legacy,inVersion}',sandbox);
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
test('all three schematic formats are written',async()=>{
  const c=T.crop(T.generate(town([[10,10,2,1]]),opt),true);
  for(const[f,word]of[['toSchem','BlockData'],['toLitematic','BlockStatePalette'],['toSchematic','Blocks']]){
    const raw=zlib.gunzipSync(Buffer.from(await T[f](c,'test')));assert.equal(raw[0],10,f+' is not NBT');assert.ok(raw.includes(word)||raw.includes('Data'),f+' has no blocks')}
});
test('one building can be exported by itself',()=>{
  const g=T.generate(town([[5,5,2,1],[15,15,1,1]]),opt),all=T.crop(g,true),q=g.byKey.get('s1:5,0,5'),up=g.byKey.get('s1:5,1,5'),one=T.crop(g,true,new Set([q.o,up.o]));
  assert.ok(one.count>200&&one.count<all.count&&one.w<all.w);
});
