/* ---------- 26. A building as a line of text ---------- */
// what hangs on a house and goes along with a copy: awnings, ivy, banners, lanterns, and pieces on its roof
function hangers(l,m){
  const keys=new Map(l.map(r=>[r.key,r])),{S,H}=l[0],x0=Math.min(...l.map(r=>r.X)),y0=Math.min(...l.map(r=>r.Y)),z0=Math.min(...l.map(r=>r.Z)),out=[];
  for(const i of town.items){if(i.pts||out.length>60)continue;
    if(i.t==='canopy'&&i.k&&keys.has(i.k)){const r=keys.get(i.k);out.push({t:'c',c:[r.x-m[0],r.y-m[1],r.z-m[2]],d:i.d,v:i.v,s:i.s,h:i.th||0,a:i.age||0})}
    else if(i.t==='deco'&&!i.g&&Number.isInteger(i.x)){let on;if(i.wall!==undefined){const[a,b]=DV[i.wall];on=G.cellAt(i.x-a,i.y,i.z-b)}else on=G.cellAt(i.x,i.y-1,i.z);const e=on&&G.ents[on];if(e&&keys.has(e.key))out.push({t:'d',k:i.k,p:[i.x-x0,i.y-y0,i.z-z0],w:i.wall??-1,s:i.s,r:i.r||0,h:i.th||0,a:i.age||0})}}
  return out;
}
const turnHangers=(l,d,S)=>l.map(i=>i.t==='c'?{...i,c:[d-1-i.c[2],i.c[1],i.c[0]],d:(i.d+1)&3}:{...i,p:[d*S-1-i.p[2],i.p[1],i.p[0]],r:(i.r+1)&3,w:i.w<0?-1:(i.w+1)&3});
function hang(l,g,t){ // puts them on a copy that has just been placed
  for(const i of l||[]){const it=i.t==='c'?{t:'canopy',k:`${g.l}:${g.x+i.c[0]},${g.y+i.c[1]},${g.z+i.c[2]}`,d:i.d,v:i.v,s:i.s,th:i.h}:{t:'deco',k:i.k,x:t.X+i.p[0],y:t.Y+i.p[1],z:t.Z+i.p[2],s:i.s,r:i.r,th:i.h,...(i.w<0?{}:{wall:i.w})};
    if(i.t==='c'){const b=boxOf(town.lats[g.l],g.x+i.c[0],g.y+i.c[1],g.z+i.c[2]);it.doors=[];it.x=b.X+(i.d===1?b.S:i.d===3?-1:0);it.z=b.Z+(i.d===2?b.S:i.d===0?-1:0)}if(i.a)it.age=i.a;it.id=nid++;town.items.push(it)}
}
const B64=u=>btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),UN64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const squeeze=async(u,S)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
async function clipCode(){ // "Gablewick building; " and then the rooms, trades, ages and own styles, packed small
  const own=[],num=c=>{if(!STYLES[c].mine)return c;let i=own.findIndex(o=>o[0]===c);if(i<0)i=own.push([c,STYLES[c].mine])-1;return-1-i},cells=clip.cells.map(([x,y,z,c,j,a,r,f])=>[x,y,z,num(c),j?JOBKEYS.indexOf(j)+1:0,a||0,r||0,f||0].reduceRight((l,v)=>l.length||v?[v,...l]:l,[]));
  return'GW1.'+B64(await squeeze(new TextEncoder().encode(JSON.stringify([clip.s,cells,own.map(o=>o[1]),clip.items||[],...(clip.edits?.length?[clip.edits]:[])])),new CompressionStream('deflate-raw')));
}
async function readClip(text){ // checks every part, because the text can come from anywhere
  const m=/GW1\.([A-Za-z0-9_-]{8,60000})/.exec(text.replace(/\s+/g,''));if(!m)throw{message:'That is not a building code. It starts with GW1.'};
  const bad={message:'Part of this code is missing. Copy all of it and try again.'};let j;try{const raw=await squeeze(UN64(m[1]),new DecompressionStream('deflate-raw'));if(raw.length>4e5)throw 0;j=JSON.parse(new TextDecoder().decode(raw))}catch{throw bad}
  const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;if(!Array.isArray(j)||!int(j[0],0,2)||!Array.isArray(j[1])||!j[1].length||j[1].length>900)throw bad;
  const own=(Array.isArray(j[2])?j[2].slice(0,20):[]).map(d=>addOwn(d)),cells=[],seen=new Set();if(own.some(Boolean))keepOwn();
  for(const c of j[1]){if(!Array.isArray(c))throw bad;const[x=0,y=0,z=0,k=0,t=0,a=0,r=0,f=0]=c;if(![x,y,z].every(v=>int(v,0,60))||!int(k,-20,9999)||!int(t,0,JOBKEYS.length)||!int(a,0,3))throw bad;const st=k<0?own[-1-k]||1:STYLES[k]&&k<OWN0?k:1,key=x+','+y+','+z;if(seen.has(key))continue;seen.add(key);cells.push([x,y,z,st,t?JOBKEYS[t-1]:'',a,r&&goodRoom(r)?r:'',f&&goodForm(f)?f:''])}
  const known=new Set(ALLDECOR.map(d=>d[0])),items=(Array.isArray(j[3])?j[3].slice(0,60):[]).filter(i=>i&&int(i.s,0,2)&&int(i.h,0,THEMES.length-1)&&int(i.a??0,0,3)&&(i.t==='c'?Array.isArray(i.c)&&seen.has(i.c.join())&&int(i.d,0,3)&&int(i.v,0,6):i.t==='d'&&known.has(i.k)&&Array.isArray(i.p)&&i.p.length===3&&i.p.every(v=>int(v,-3,600))&&int(i.r,0,3)&&int(i.w,-1,3)));
  const edits=(Array.isArray(j[4])?j[4].slice(0,800):[]).filter(e=>Array.isArray(e)&&int(e[0],-20,600)&&int(e[1],-20,100)&&int(e[2],-20,600)&&goodKey(e[3]));
  return{s:j[0],cells,items,edits};
}
function shareBox(paste,ready){$('sharecode').value='';$('sharemsg').textContent='';$('sharetitle').textContent=paste?'Paste a building':'Share this building';$('sharesay').textContent=paste?'Paste the code of a building here. Then click the ground to place it.':'Send this code to a friend, or keep it. It holds the rooms, furniture, shops, age, awnings, blocks set by hand and your own styles.';$('sharecopy').hidden=paste;$('shareplace').hidden=!paste;$('sharedlg').showModal();
  if(paste)$('sharecode').focus();else(ready?Promise.resolve(ready):clipCode()).then(c=>{$('sharecode').value=c;$('sharecode').select()}).catch(()=>$('sharemsg').textContent='This building could not be packed.')}
$('sharecopy').onclick=async()=>{$('sharecode').select();try{await navigator.clipboard.writeText($('sharecode').value);$('sharemsg').textContent='Copied.'}catch{$('sharemsg').textContent='Press Ctrl+C to copy the code.'}};
$('shareplace').onclick=async()=>{try{clip=await readClip($('sharecode').value);setSize(clip.s);measure();$('sharedlg').close();setTool('copy');notice('Click the ground to place it. R turns it.')}catch(e){$('sharemsg').textContent=e.message||'That code could not be read.'}};
$('shareclose').onclick=()=>$('sharedlg').close();
