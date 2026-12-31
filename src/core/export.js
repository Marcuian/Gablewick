/* ---------- 4. File formats ---------- */
class W{ // big-endian NBT writer
  constructor(){this.b=new Uint8Array(1<<16);this.v=new DataView(this.b.buffer);this.n=0}
  room(k){if(this.n+k>this.b.length){const b=new Uint8Array(Math.max(this.b.length*2,this.n+k));b.set(this.b);this.b=b;this.v=new DataView(b.buffer)}}
  u1(x){this.room(1);this.b[this.n++]=x}
  s2(x){this.room(2);this.v.setInt16(this.n,x);this.n+=2}
  i4(x){this.room(4);this.v.setInt32(this.n,x);this.n+=4}
  l8(x){this.i4(Math.floor(x/4294967296));this.i4(x>>>0===x?x|0:(x%4294967296)|0)}
  str(s){const e=new TextEncoder().encode(s);this.s2(e.length);this.raw(e)}
  raw(a){this.room(a.length);this.b.set(a,this.n);this.n+=a.length}
  val([t,x]){
    if(t===1)this.u1(x);else if(t===2)this.s2(x);else if(t===3)this.i4(x);else if(t===4)this.l8(x);
    else if(t===7){this.i4(x.length);this.raw(x)}else if(t===8)this.str(x);
    else if(t===9){this.u1(x.length?x[0][0]:10);this.i4(x.length);x.forEach(e=>this.val(e))}
    else if(t===10){for(const k in x){this.u1(x[k][0]);this.str(k);this.val(x[k])}this.u1(0)}
    else if(t===11){this.i4(x.length);x.forEach(e=>this.i4(e))}
    else if(t===12){this.i4(x.length/8);this.raw(x)}
  }
}
const Sh=x=>[2,x<<16>>16],In=x=>[3,x],Lo=x=>[4,x],BA=x=>[7,x],Str=x=>[8,x],Li=x=>[9,x],Co=x=>[10,x],IA=x=>[11,x],LA=x=>[12,x];
async function gz(name,root){const w=new W();w.u1(10);w.str(name);w.val(Co(root));return new Uint8Array(await new Response(new Blob([w.b.subarray(0,w.n)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer())}
function crop(g,ground,only){ // only: the numbers of the things to keep, when one building is wanted
  if(g.world&&ground&&!only)return cropLand(g);let a=[1e9,1e9,1e9],b=[-1,-1,-1],count=0;const {vox}=g;
  for(const t of g.tc)for(const i of t){if(!vox[i])continue;const x=i%DX,z=Math.floor(i/DX)%DZ,y=Math.floor(i/(DX*DZ));if(only?!only.has(g.own[i]):!ground&&g.ents[g.own[i]].ground)continue;count++;a=[Math.min(a[0],x),Math.min(a[1],y),Math.min(a[2],z)];b=[Math.max(b[0],x),Math.max(b[1],y),Math.max(b[2],z)]}
  if(!count)return null;
  const w=b[0]-a[0]+1,h=b[1]-a[1]+1,l=b[2]-a[2]+1,data=new Uint16Array(w*h*l);let n=0;
  for(let y=0;y<h;y++)for(let z=0;z<l;z++)for(let x=0;x<w;x++){const i=x+a[0]+DX*(z+a[2]+DZ*(y+a[1]));data[n++]=only&&!only.has(g.own[i])?0:vox[i]}
  return withSigns({w,h,l,data,count,dy:a[1]-YB,x:a[0],y:a[1],z:a[2]},g);
}
// what is written on the signs, with where they stand in the box
function withSigns(c,g){c.signs=[];const {w,l,data}=c;for(let i=0;i<data.length;i++)if(data[i]&&REG[data[i]].kind==='sign'){const x=i%w,z=Math.floor(i/w)%l,y=Math.floor(i/(w*l)),t=signOf(g.ents[g.own[x+c.x+DX*(z+c.z+DZ*(y+c.y))]]);if(t)c.signs.push({x,y,z,t})}return c}
function signData(t,old){ // the text the way the chosen version keeps it
  const l=[...['','','',''].map((_,i)=>t.length>2?t[i]||'':t[i-1]||'')],json=s=>JSON.stringify({text:s});if(old||DATAV<3463)return Object.fromEntries(l.map((s,i)=>['Text'+(i+1),Str(json(s))]));
  const face=m=>Co({messages:Li(m.map(s=>Str(DATAV>=4325?s:json(s)))),color:Str('black'),has_glowing_text:[1,0]});return{front_text:face(l),back_text:face(['','','','']),is_waxed:[1,0]};
}
// earth that nobody will ever see: leaves a shell round hills and caves, so that nobody has to place their insides
const EARTH=/^(stone|dirt|coarse_dirt|gravel|sand|sandstone|red_sandstone|clay|andesite|snow_block|terracotta|cobblestone|mossy_cobblestone|deepslate|cobbled_deepslate|grass_block|end_stone)$/;
function hollowOut(c,g){
  const {w,h,l,data}=c,A=w*l,full=[],hard=v=>full[v]??(full[v]=!!v&&REG[v].kind==='cube'&&!/glass|_leaves$/.test(REG[v].name)),falls=v=>/^(sand|red_sand|gravel)$/.test(REG[v].name),earth=[],out=[];
  for(let y=0;y<h-1;y++)for(let z=1;z<l-1;z++)for(let x=1;x<w-1;x++){const i=x+w*(z+l*y),v=data[i];if(!v||!(earth[v]??(earth[v]=EARTH.test(REG[v].name))))continue;const e=g.ents[g.own[x+c.x+DX*(z+c.z+DZ*(y+c.y))]];if(!e||!e.ground)continue;
    if(hard(data[i+1])&&hard(data[i-1])&&hard(data[i+w])&&hard(data[i-w])&&hard(data[i+A])&&!falls(data[i+A])&&(y===0||hard(data[i-A])))out.push(i)}
  for(const i of out)data[i]=0;c.count-=out.length;c.saved=out.length;return c;
}
// what has to be in the chest for a block: one bed for its two halves, two slabs for a double one
const handL=[],inHand=id=>handL[id]??(handL[id]=(b=>{const n=b.name,p=b.p;
  if(b.kind==='door'&&p.half==='upper'||b.kind==='bed'&&p.part==='foot'||b.kind==='plant'&&p.half==='upper')return[];
  if(b.kind==='slab'&&p.type==='double')return[[n,2]];if(n==='water'&&+p.level>0)return[];if(n==='water'||n==='lava')return[[n+'_bucket',1]];if(n==='seagrass')return[['seagrass',1]];if(n==='kelp_plant')return[['kelp',1]];if(n==='piston_head')return[];if(n==='bubble_column')return[['water_bucket',1]];if(n==='redstone_wire')return[['redstone',1]];if(n==='redstone_wall_torch')return[['redstone_torch',1]];if(b.kind==='sign')return[[n.replace('wall_',''),1]];
  if(b.kind==='pot'&&n!=='flower_pot')return[['flower_pot',1],[n.slice(7),1]];if(n==='farmland')return[['dirt',1]];if(n==='wheat')return[['wheat_seeds',1]];if(n==='potatoes')return[['potato',1]];if(n==='carrots')return[['carrot',1]];
  return[[n,1]]})(REG[id]));
const shopping=(data,from=0,to=data.length)=>{const by=[],m=new Map();for(let i=from;i<to;i++)if(data[i])by[data[i]]=(by[data[i]]||0)+1;by.forEach((k,v)=>{for(const[n,q]of inHand(v))m.set(n,(m.get(n)||0)+q*k)});return[...m].sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1))};
let DATAV=5141; // data version of the chosen Minecraft version
const LITEV=()=>DATAV>=3837?7:DATAV>=2860?6:5;
function paletteOf(data){const map=new Map([[0,0]]),pal=[0],ids=new Uint16Array(data.length);data.forEach((v,i)=>{let k=map.get(v);if(k===undefined){k=pal.length;map.set(v,k);pal.push(v)}ids[i]=k});return{pal,ids}}
function cropLand(g){ // on the player's own land only what changed is written, so the world round it stays as it is
  const {vox,own,town,world:W}=g,LY=LAYER,K=[],D=[];let a=[1e9,1e9,1e9],b=[-1,-1,-1];const seen=new Map(),grow3=i=>{const x=i%DX,z=Math.floor(i/DX)%DZ,y=Math.floor(i/LY);if(x<a[0])a[0]=x;if(y<a[1])a[1]=y;if(z<a[2])a[2]=z;if(x>b[0])b[0]=x;if(y>b[1])b[1]=y;if(z>b[2])b[2]=z};
  const from=k=>{ // lowest layer that counts in a column of land: 999 when nothing there was touched
    let v=seen.get(k);if(v===undefined){const x=k%DX-P,z=Math.floor(k/DX)-P,n=landIx(W,x,z);if(n<0)v=-99;else{const h=g.ht(x,z),p=(town.paths.get(x+','+z)||0),t=p%100;v=h===W.h[n]&&p===W.k[n]&&!town.rock.has(x+','+z)&&!town.sea.has(x+','+z)&&!wildOf(town,x,z)&&!town.banks.has(x+','+z)?999:Math.min(h,W.h[n])-(t===4||t===18?5:1)}seen.set(k,v)}return v};
  for(const l of g.tc)for(const i of l){if(!vox[i])continue;if(g.ents[own[i]].ground&&Math.floor(i/LY)-YB<from(i%LY)&&!((town.wild.size||town.banks.size||town.land)&&Math.floor(i/LY)-YB>=g.ht(i%DX-P,Math.floor(i/DX)%DZ-P)))continue;K.push(i);grow3(i)}
  for(let z=0;z<W.l;z++)for(let x=0;x<W.w;x++){const h0=W.h[x+W.w*z],h=g.ht(x+W.x,z+W.z);let i=x+W.x+P+DX*(z+W.z+P)+YB*LY;for(let y=0;y<h0;y++,i+=LY)if(!vox[i]&&(own[i]!==NONE||y>=h)){D.push(i);grow3(i)}}
  if(town.edits)for(const[k,v]of town.edits)if(v==='air'){const[x,y,z]=k.split(',').map(Number),i=ix(x,y,z);if(y<0&&landIx(W,x,z)>=0&&!vox[i]){D.push(i);grow3(i)}}
  if(!K.length&&!D.length)return null;const w=b[0]-a[0]+1,h=b[1]-a[1]+1,l=b[2]-a[2]+1,data=new Uint16Array(w*h*l),at=i=>i%DX-a[0]+w*(Math.floor(i/DX)%DZ-a[2]+l*(Math.floor(i/LY)-a[1]));for(const i of K)data[at(i)]=vox[i];
  return withSigns({w,h,l,data,count:K.length,dy:a[1]-YB,x:a[0],y:a[1],z:a[2],digs:D.map(at),min:W.at&&[W.at[0]+a[0]-P-W.x,W.at[1]+a[1]-YB,W.at[2]+a[2]-P-W.z],org:W.org},g);
}
// earth that is in the way is written as slime blocks, because pasting without air leaves it standing
const withDigs=c=>{if(!c.digs||!c.digs.length)return c;const data=c.data.slice(),s=B('slime_block');for(const i of c.digs)data[i]=s;return{...c,data}};
const spot0=c=>{const m=c.min||[0,0,0],o=c.min&&c.org?m.map((v,i)=>v-c.org[i]):[2,c.dy,2];return{m,o}};
function toSchem(c,name){
  c=withDigs(c);const {m:at0,o:off}=spot0(c);
  const {pal,ids}=paletteOf(c.data),buf=new Uint8Array(ids.length*2+8);let m=0;for(let v of ids){while(v>127){buf[m++]=v&127|128;v>>=7}buf[m++]=v}const out=buf.subarray(0,m);
  const p={};pal.forEach((id,i)=>p[REG[id].key]=In(i));
  return gz('Schematic',{Version:In(2),DataVersion:In(DATAV),Metadata:Co({Name:Str(name),WEOffsetX:In(off[0]),WEOffsetY:In(off[1]),WEOffsetZ:In(off[2])}),Width:Sh(c.w),Height:Sh(c.h),Length:Sh(c.l),Offset:IA(at0),PaletteMax:In(pal.length),Palette:Co(p),BlockData:BA(out),BlockEntities:Li((c.signs||[]).map(s=>Co({Id:Str('minecraft:sign'),Pos:IA([s.x,s.y,s.z]),...signData(s.t)}))),Entities:Li([])});
}
function toLitematic(c,name){
  const {pal,ids}=paletteOf(c.data),bits=Math.max(2,Math.ceil(Math.log2(pal.length))),longs=Math.ceil(ids.length*bits/64),le=new Uint8Array(longs*8);
  let o=0;for(const v of ids)for(let b=0;b<bits;b++,o++)if(v>>b&1)le[o>>3]|=1<<(o&7);
  for(let i=0;i<le.length;i+=8)le.subarray(i,i+8).reverse();
  const xyz=(x,y,z)=>Co({x:In(x),y:In(y),z:In(z)}),now=Date.now();
  return gz('',{MinecraftDataVersion:In(DATAV),Version:In(LITEV()),SubVersion:In(1),Metadata:Co({Name:Str(name),Author:Str('Gablewick'),Description:Str('Built with Gablewick'),RegionCount:In(1),TotalVolume:In(c.data.length),TotalBlocks:In(c.count),TimeCreated:Lo(now),TimeModified:Lo(now),EnclosingSize:xyz(c.w,c.h,c.l)}),
    Regions:Co({[name]:Co({Position:xyz(0,0,0),Size:xyz(c.w,c.h,c.l),BlockStatePalette:Li(pal.map(id=>{const b=REG[id],q={Name:Str('minecraft:'+b.name)},ks=Object.keys(b.p);if(ks.length)q.Properties=Co(Object.fromEntries(ks.map(k=>[k,Str(b.p[k])])));return Co(q)})),BlockStates:LA(le),Entities:Li([]),TileEntities:Li((c.signs||[]).map(s=>Co({id:Str('minecraft:sign'),x:In(s.x),y:In(s.y),z:In(s.z),...signData(s.t)}))),PendingBlockTicks:Li([]),PendingFluidTicks:Li([])})})});
}
function toSchematic(c){
  c=withDigs(c);const {m:at0,o:off}=spot0(c);
  const b=new Uint8Array(c.data.length),d=new Uint8Array(c.data.length),L=[];c.data.forEach((v,i)=>{const q=L[v]||(L[v]=legacy(v));b[i]=q[0];d[i]=q[1]});
  return gz('Schematic',{Width:Sh(c.w),Height:Sh(c.h),Length:Sh(c.l),Materials:Str('Alpha'),Blocks:BA(b),Data:BA(d),Entities:Li([]),TileEntities:Li((c.signs||[]).map(s=>Co({id:Str('minecraft:sign'),x:In(s.x),y:In(s.y),z:In(s.z),...signData(s.t,true)}))),WEOffsetX:In(off[0]),WEOffsetY:In(off[1]),WEOffsetZ:In(off[2]),WEOriginX:In(at0[0]),WEOriginY:In(at0[1]),WEOriginZ:In(at0[2])});
}
function zip(files){ // schematics are compressed already; small: the same data made smaller
  const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^n>>>1:n>>>1;return n>>>0}),crc=a=>{let c=-1;for(const x of a)c=T[(c^x)&255]^c>>>8;return~c>>>0};
  const parts=[],cen=[];let off=0,cl=0;
  for(const f of files){
    const n=new TextEncoder().encode(f.name),c=crc(f.data),body=f.small||f.data,mk=(sig,len,o)=>{const h=new Uint8Array(len+n.length),v=new DataView(h.buffer);v.setUint32(0,sig,true);let p=4;if(o>=0){v.setUint16(p,20,true);p+=2}v.setUint16(p,20,true);v.setUint16(p+2,2048,true);v.setUint16(p+4,f.small?8:0,true);v.setUint16(p+8,33,true);v.setUint32(p+10,c,true);v.setUint32(p+14,body.length,true);v.setUint32(p+18,f.data.length,true);v.setUint16(p+22,n.length,true);if(o>=0)v.setUint32(42,o,true);h.set(n,len);return h};
    const h=mk(0x04034b50,30,-1),e=mk(0x02014b50,46,off);parts.push(h,body);cen.push(e);cl+=e.length;off+=h.length+body.length;
  }
  const e=new Uint8Array(22),v=new DataView(e.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,cl,true);v.setUint32(16,off,true);
  return new Blob([...parts,...cen,e]);
}
