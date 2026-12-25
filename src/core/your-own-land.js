/* ---------- Building on your own land: reads a schematic of a piece of the world ---------- */
async function gunzip(u8){if(u8[0]!==0x1f||u8[1]!==0x8b)return u8;return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}
function readNbt(u8){
  const v=new DataView(u8.buffer,u8.byteOffset,u8.byteLength),td=new TextDecoder();let p=0;const str=()=>{const n=v.getUint16(p);p+=2;const s=td.decode(u8.subarray(p,p+n));p+=n;return s};
  const size=()=>{const n=v.getInt32(p);p+=4;if(n<0||n>u8.length)throw Error('broken');return n};
  const val=(t,deep)=>{if(deep>64)throw Error('broken');let r;switch(t){case 1:return v.getInt8(p++);case 2:r=v.getInt16(p);p+=2;return r;case 3:r=v.getInt32(p);p+=4;return r;case 4:p+=8;return{at:p-8};case 5:p+=4;return 0;case 6:p+=8;return 0;
    case 7:{const n=size();r=u8.subarray(p,p+n);p+=n;return r}case 8:return str();case 9:{const e=u8[p++],n=size();r=[];for(let i=0;i<n;i++)r.push(e?val(e,deep+1):0);return r}
    case 10:{r={};for(;;){const e=u8[p++];if(!e)return r;const k=str();r[k]=val(e,deep+1)}}case 11:{const n=size();r=new Int32Array(n);for(let i=0;i<n;i++,p+=4)r[i]=v.getInt32(p);return r}case 12:{const n=size();r=new Uint32Array(n*2);for(let i=0;i<n;i++,p+=8){r[i*2]=v.getUint32(p+4);r[i*2+1]=v.getUint32(p)}return r}}throw Error('broken')};
  if(u8[p++]!==10)throw Error('broken');str();return val(10,0);
}
const bare=s=>String(s).replace(/^minecraft:/,'').replace(/\[.*/,'');
const OLDID={1:'stone',2:'grass_block',3:'dirt',4:'cobblestone',7:'bedrock',8:'water',9:'water',10:'lava',11:'lava',12:'sand',13:'gravel',14:'gold_ore',15:'iron_ore',16:'coal_ore',24:'sandstone',48:'mossy_cobblestone',49:'obsidian',56:'diamond_ore',73:'redstone_ore',78:'snow',79:'ice',80:'snow_block',82:'clay',87:'netherrack',88:'soul_sand',97:'stone',110:'mycelium',121:'end_stone',129:'emerald_ore',159:'terracotta',172:'terracotta',174:'packed_ice',179:'red_sandstone',208:'dirt_path',60:'farmland',0:'air'};
async function readSchematic(bytes){ // {w,h,l, ids, names} and, when the file says so, where it was cut from
  let n=readNbt(await gunzip(bytes));if(n.Schematic&&n.Schematic.Width!==undefined)n=n.Schematic;const cells=(w,h,l)=>{if(!(w>0&&h>0&&l>0)||w*h*l>1.6e8)throw Error('big');return w*h*l};
  if(n.Regions){ // Litematica: one box or more, blocks packed into long numbers
    const rs=Object.values(n.Regions).map(r=>{const P0=r.Position,S=r.Size,f=a=>S[a]<0?P0[a]+S[a]+1:P0[a];return{r,x:f('x'),y:f('y'),z:f('z'),w:Math.abs(S.x),h:Math.abs(S.y),l:Math.abs(S.z)}});if(!rs.length)throw Error('broken');
    const lo=k=>Math.min(...rs.map(r=>r[k])),hi=(k,s)=>Math.max(...rs.map(r=>r[k]+r[s])),X=lo('x'),Y=lo('y'),Z=lo('z'),w=hi('x','w')-X,h=hi('y','h')-Y,l=hi('z','l')-Z,ids=new Uint16Array(cells(w,h,l)),names=['air'];
    for(const q of rs){const pal=q.r.BlockStatePalette.map(e=>{const k=bare(e.Name),wet=e.Properties&&e.Properties.waterlogged==='true';names.push(wet?'water':k);return names.length-1}),bits=Math.max(2,32-Math.clz32(pal.length-1)),d=q.r.BlockStates,mask=2**bits-1,N=q.w*q.h*q.l;if(d.length*32<N*bits)throw Error('broken');
      for(let i=0,b=0;i<N;i++,b+=bits){const j=b>>>5,s=b&31;let v=d[j]>>>s;if(s+bits>32)v|=d[j+1]<<(32-s);v=(v&mask)>>>0;const x=i%q.w,z=Math.floor(i/q.w)%q.l,y=Math.floor(i/(q.w*q.l));ids[(q.x-X+x)+w*((q.z-Z+z)+l*(q.y-Y+y))]=pal[v]||0}}
    return{w,h,l,ids,names,min:null,origin:null};
  }
  const u=k=>n[k]&65535,w=u('Width'),h=u('Height'),l=u('Length');const N=cells(w,h,l),ids=new Uint16Array(N),M=n.Metadata||{},O=n.Offset?[...n.Offset]:null;
  if(n.Materials!==undefined||n.Blocks instanceof Uint8Array){ // the old numbered format
    const names=[],B8=n.Blocks,more=n.AddBlocks;if(!B8||B8.length<N)throw Error('broken');for(let i=0;i<4096;i++)names[i]=OLDID[i]||((i===17||i===162)?'oak_log':(i===18||i===161)?'oak_leaves':[6,31,32,37,38,39,40,59,83,106,175].includes(i)?'fern':'planks');for(let i=0;i<N;i++)ids[i]=B8[i]|(more?((i&1?more[i>>1]>>4:more[i>>1])&15)<<8:0);
    const min=n.WEOriginX!==undefined?[n.WEOriginX,n.WEOriginY,n.WEOriginZ]:null;return{w,h,l,ids,names,min,origin:min&&n.WEOffsetX!==undefined?min.map((v,i)=>v-n['WEOffset'+'XYZ'[i]]):min};
  }
  const v3=n.Blocks&&n.Blocks.Palette,pal=v3?n.Blocks.Palette:n.Palette,data=v3?n.Blocks.Data:n.BlockData;if(!pal||!data)throw Error('broken');const names=['air'],map=[];for(const k in pal){names.push(/waterlogged=true/.test(k)?'water':bare(k));map[pal[k]]=names.length-1}
  let i=0,p=0;while(p<data.length&&i<N){let v=0,s=0,b;do{b=data[p++];v|=(b&127)<<s;s+=7}while(b&128&&s<35);ids[i++]=map[v]||0}if(i<N)throw Error('broken');
  if(v3){const o=M.WorldEdit&&M.WorldEdit.Origin;return{w,h,l,ids,names,min:o&&O?O.map((v,i)=>v+o[i]):null,origin:o?[...o]:null}}
  const we=M.WEOffsetX!==undefined?['X','Y','Z'].map(a=>M['WEOffset'+a]):null;return{w,h,l,ids,names,min:O,origin:O&&we?O.map((v,i)=>v-we[i]):O};
}
// which blocks are the land itself, and what they look like here
const LANDLOOK=n=>{
  if(n==='water'||/^(seagrass|tall_seagrass|kelp|kelp_plant|bubble_column)$/.test(n))return'water';if(n==='lava')return'lava';
  if(/^(grass_block|moss_block|pale_moss_block)$/.test(n))return'grass_block';if(/^(dirt|coarse_dirt|gravel|sand|clay|andesite|stone|cobblestone|mossy_cobblestone|sandstone|red_sandstone|terracotta|calcite|snow_block|magma_block)$/.test(n))return n;
  if(/^(podzol|mycelium|dirt_path|rooted_dirt|farmland|soul_soil|mud|muddy_mangrove_roots)$/.test(n))return'coarse_dirt';if(n==='red_sand')return'red_sandstone';if(/_terracotta$/.test(n)&&!/glazed/.test(n))return n;if(/^(powder_snow)$/.test(n))return'snow_block';if(/^(ice|packed_ice|blue_ice|frosted_ice)$/.test(n))return'light_blue_concrete';
  if(/^(granite|diorite|tuff|dripstone_block|bedrock|smooth_basalt|end_stone|.*_ore|infested_stone)$/.test(n))return n==='diorite'?'polished_diorite':n==='granite'?'terracotta':n==='end_stone'?'sandstone':'stone';if(/^(deepslate|basalt|blackstone|obsidian|cobbled_deepslate|netherrack|crimson_nylium|warped_nylium|soul_sand|magma)$/.test(n))return'andesite';return null};
const RLE={pack(a){const o=[];for(let i=0;i<a.length;){let n=1;while(n<255&&a[i+n]===a[i])n++;o.push(n,a[i]);i+=n}let s='';for(let i=0;i<o.length;i+=8192)s+=String.fromCharCode(...o.slice(i,i+8192));return btoa(s)},open(s,n){const b=atob(s),a=new Uint8Array(n);let k=0;for(let i=0;i+1<b.length&&k<n;i+=2){a.fill(b.charCodeAt(i+1),k,k+b.charCodeAt(i));k+=b.charCodeAt(i)}if(k<n)throw Error('broken');return a}};
function landOf(s){ // height, kind and top block of every column
  const w=Math.min(WS,s.w),l=Math.min(WS,s.l),cx=(s.w-w)>>1,cz=(s.l-l)>>1,A=s.w*s.l,look=s.names.map(LANDLOOK),snow=s.names.map(n=>n==='snow'),Y=new Int16Array(w*l).fill(-1),k=new Uint8Array(w*l),t=new Uint8Array(w*l),pal=[],other=new Set();let lo=1e9,hi=-1,found=0,trees=0;
  for(let z=0;z<l;z++)for(let x=0;x<w;x++){const i=x+w*z;let sn=false,blocked=0;for(let y=s.h-1;y>=0;y--){const id=s.ids[x+cx+s.w*(z+cz)+A*y],q=look[id];if(snow[id]){sn=true;continue}if(!q){if(id&&s.names[id]!=='air'&&!/^(cave_air|void_air|.*(grass|fern|flower|tulip|bush|sapling|vine|mushroom|leaf_litter|petals|poppy|dandelion|daisy|allium|bluet|orchid|cornflower|lily.*|sugar_cane|roots))$/.test(s.names[id]))blocked=1;continue}
      Y[i]=y;k[i]=q==='water'?4:q==='lava'?18:0;const n=sn&&!k[i]?'snow_block':k[i]?'stone':q;let j=pal.indexOf(n);if(j<0){j=pal.length;pal.push(n)}t[i]=j;lo=Math.min(lo,y);hi=Math.max(hi,y);found++;break}trees+=blocked}
  if(!found)throw Error('noland');const base=Math.max(lo,hi-HMAX),h=new Uint8Array(w*l);let low=0;for(let i=0;i<h.length;i++){h[i]=Math.max(0,Y[i]-base);if(Y[i]>=0&&Y[i]<base)low++;if(Y[i]<0){let j=pal.indexOf('grass_block');if(j<0){j=pal.length;pal.push('grass_block')}t[i]=j}}
  return{w,l,x:(WS-w)>>1,z:(WS-l)>>1,at:s.min?[s.min[0]+cx,s.min[1]+base+1,s.min[2]+cz]:null,org:s.origin||null,pal,h,k,t,cut:s.w>w||s.l>l,low,trees};
}
const landSave=W=>({w:W.w,l:W.l,x:W.x,z:W.z,at:W.at,org:W.org,pal:W.pal,h:RLE.pack(W.h),k:RLE.pack(W.k),t:RLE.pack(W.t)});
function landOpen(o){const int=Number.isInteger,three=a=>a===null||Array.isArray(a)&&a.length===3&&a.every(int);if(!o||!int(o.w)||!int(o.l)||!int(o.x)||!int(o.z)||o.w<1||o.l<1||o.x<0||o.z<0||o.x+o.w>WS||o.z+o.l>WS||!three(o.at)||!three(o.org)||!Array.isArray(o.pal)||o.pal.length>200)throw Error('broken');
  const n=o.w*o.l,W={w:o.w,l:o.l,x:o.x,z:o.z,at:o.at,org:o.org,pal:o.pal.map(p=>LANDLOOK(String(p))||'stone'),h:RLE.open(o.h,n),k:RLE.open(o.k,n),t:RLE.open(o.t,n)};for(let i=0;i<n;i++){if(W.h[i]>HMAX)W.h[i]=HMAX;if(W.k[i]!==4&&W.k[i]!==18)W.k[i]=0;if(W.t[i]>=W.pal.length)W.t[i]=0}return W}
const landIx=(W,x,z)=>{x-=W.x;z-=W.z;return x<0||z<0||x>=W.w||z>=W.l?-1:x+W.w*z};
const landMaps=W=>W.maps||(W.maps=(()=>{const height=new Map(),paths=new Map();for(let z=0;z<W.l;z++)for(let x=0;x<W.w;x++){const i=x+W.w*z,k=(x+W.x)+','+(z+W.z);if(W.h[i])height.set(k,W.h[i]);if(W.k[i])paths.set(k,W.k[i])}return{height,paths}})());
// a town on such land only remembers what differs from it
const landDiff=(now,was)=>{const o=[];for(const[k,v]of now)if(was.get(k)!==v)o.push([k,v]);for(const k of was.keys())if(!now.has(k))o.push([k,null]);return o};
const landJoin=(was,list)=>{const m=new Map(was);for(const[k,v]of list)if(v===null)m.delete(k);else m.set(k,v);return m};
