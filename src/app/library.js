/* ---------- 29. A library of your own buildings ---------- */
const LIBKEY='gablewick-library', LIBMAX=60;let library=[];
const goodEntry=e=>e&&typeof e.name==='string'&&typeof e.code==='string'&&/^GW1\.[\w-]{8,60000}$/.test(e.code)&&(e.pic===''||typeof e.pic==='string'&&/^data:image\/(webp|png|jpeg);base64,[\w+/=]+$/.test(e.pic)&&e.pic.length<9e4);
try{library=(JSON.parse(localStorage.getItem(LIBKEY))||[]).filter(goodEntry).slice(0,LIBMAX)}catch{}
const keepLibrary=()=>{try{localStorage.setItem(LIBKEY,JSON.stringify(library));return true}catch{return false}};
function voxPicture(v,W=208,H=156){ // a small drawing of a box of blocks, seen from above the south-east corner
  const {w,h,l,data}=v,c=document.createElement('canvas');c.width=W;c.height=H;const d=c.getContext('2d'),im=d.createImageData(W,H),dir=[-.6,-.52,-.61],n=Math.hypot(...dir),D=dir.map(e=>e/n),R0=[-D[2],0,D[0]],rn=Math.hypot(...R0),Rt=R0.map(e=>e/rn),Up=[Rt[1]*D[2]-Rt[2]*D[1],Rt[2]*D[0]-Rt[0]*D[2],Rt[0]*D[1]-Rt[1]*D[0]],dim=[w,h,l],mid=dim.map(e=>e/2),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  let mx=0,my=0;for(let i=0;i<8;i++){const p=[i&1?w:0,i&2?h:0,i&4?l:0].map((e,k)=>e-mid[k]);mx=Math.max(mx,Math.abs(dot(p,Rt)));my=Math.max(my,Math.abs(dot(p,Up)))}const s=Math.max(2*mx/(W-10),2*my/(H-10)),far=w+h+l,st=D.map(e=>e>0?1:-1),dt=D.map(e=>Math.abs(1/e));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=(x-W/2+.5)*s,b=(H/2-y-.5)*s,o=mid.map((m,i)=>m+Rt[i]*a+Up[i]*b-D[i]*far);let t0=0,t1=1e9;for(let i=0;i<3;i++){const p=(0-o[i])/D[i],q=(dim[i]-o[i])/D[i];t0=Math.max(t0,Math.min(p,q));t1=Math.min(t1,Math.max(p,q))}if(t0>=t1)continue;t0+=1e-5;
    const p=o.map((e,i)=>Math.floor(e+D[i]*t0)),tm=D.map((e,i)=>((e>0?p[i]+1:p[i])-o[i])/e);
    for(;p[0]>=0&&p[1]>=0&&p[2]>=0&&p[0]<w&&p[1]<h&&p[2]<l;){const id=data[p[0]+w*(p[2]+l*p[1])];
      if(id){let best=1e9,ax=1,box=null;for(const q of boxes(id)){let u=-1e9,v2=1e9,g=1;for(let i=0;i<3;i++){const e=(p[i]+q[i]/16-o[i])/D[i],f=(p[i]+q[i+3]/16-o[i])/D[i],m=Math.min(e,f);if(m>u){u=m;g=i}v2=Math.min(v2,Math.max(e,f))}if(u<=v2&&u<best&&u>0){best=u;ax=g;box=q}}
        if(box){const f=o.map((e,i)=>e+D[i]*best-p[i]).map(e=>Math.max(0,Math.min(15,Math.floor(e*16)))),t=TILES[box[6]??tileFor(REG[id],ax)],k=(ax===1?f[2]*16+f[0]:ax===0?(15-f[1])*16+f[2]:(15-f[1])*16+f[0])*4;if(t[k+3]>60){const m=[.72,1,.86][ax],j=(y*W+x)*4;for(let e=0;e<3;e++)im.data[j+e]=t[k+e]*m;im.data[j+3]=255;break}}}
      const i=tm[0]<tm[1]?(tm[0]<tm[2]?0:2):tm[1]<tm[2]?1:2;p[i]+=st[i];tm[i]+=dt[i]}}
  d.putImageData(im,0,0);return c.toDataURL('image/webp',.82);
}
function roughView(c){ // for a building that came as a code: its rooms as plain shapes
  const {S,H}=SIZES[c.s],w=c.w*S,h=c.h*H+1,l=c.d*S,data=new Uint16Array(w*h*l),has=new Set(c.cells.map(e=>e.slice(0,3).join()));for(const[x,y,z,s]of c.cells){const wall=keyId(newKey(STYLES[s].wall)),win=keyId('glass_pane'),r=roofPart(STYLES[s]),roof=keyId(newKey(blockOfPart(...r))),top=!has.has([x,y+1,z].join());
    for(let a=0;a<S;a++)for(let b=0;b<S;b++)for(let e=0;e<H+(top?1:0);e++)data[x*S+a+w*(z*S+b+l*(y*H+e))]=e===H?roof:e>1&&e<H-1&&((a&1)^(b&1))&&a!==b?keyId('light_blue_stained_glass'):wall}return{w,h,l,data};
}
const turned=c=>{const S=SIZES[c.s].S,n={...c,items:turnHangers(c.items||[],c.d,S),edits:(c.edits||[]).map(([x,y,z,k])=>[c.d*S-1-z,y,x,turnKey(k)]),cells:c.cells.map(([x,y,z,s,j,a,r,f])=>[c.d-1-z,y,x,s,j,a,r?turnRoom(r,S):'',f?turnForm(f):''])};n.w=c.d;n.d=c.w;return n};
const measured=c=>{const m=i=>1+Math.max(...c.cells.map(e=>e[i]));c.w=m(0);c.h=m(1);c.d=m(2);return c};
function drawLibrary(){
  $('libsave').hidden=!clip;if(clip&&!$('libname').value)$('libname').value=STYLES[clip.cells[0][3]].name+' house';$('libempty').hidden=!!library.length;$('libout').hidden=!library.length;
  $('libgrid').replaceChildren(...library.map(e=>{const card=document.createElement('div'),b=document.createElement('button'),n=document.createElement('input'),r=document.createElement('div'),code=document.createElement('button'),del=document.createElement('button');card.className='libcard';
    b.type='button';b.className='libpic';b.setAttribute('aria-label','Place '+e.name);if(e.pic){const i=new Image();i.src=e.pic;i.alt='';b.append(i)}b.onclick=async()=>{try{clip=await readClip(e.code);setSize(clip.s);measure();$('libdlg').close();setTool('copy');notice(`Click the ground to place “${e.name}”. R turns it.`)}catch{$('libmsg').textContent='This building could not be read.'}};
    n.type='text';n.maxLength=30;n.value=e.name;n.setAttribute('aria-label','Name');n.onchange=()=>{e.name=n.value.trim()||'Building';n.value=e.name;keepLibrary()};
    code.type=del.type='button';code.textContent='Share';del.textContent='Delete';code.onclick=()=>{$('libdlg').close();shareBox(false,e.code)};let sure=0;del.onclick=()=>{if(!sure){sure=1;del.textContent='Sure?';setTimeout(()=>{sure=0;del.textContent='Delete'},2500);return}library=library.filter(q=>q!==e);keepLibrary();drawLibrary()};r.className='librow';r.append(code,del);card.append(b,n,r);return card}));
}
function openLibrary(){$('libmsg').textContent='';$('libname').value='';drawLibrary();$('libdlg').showModal()}
$('libadd').onclick=async()=>{
  if(library.length>=LIBMAX){$('libmsg').textContent=`The library is full at ${LIBMAX} buildings. Delete one first.`;return}
  const now=clip,name=$('libname').value.trim().slice(0,30)||'Building';
  try{const code=await clipCode();if(library.some(e=>e.code===code)){$('libmsg').textContent='That building is in the library already.';return}const e={name,code,pic:voxPicture(now.view||roughView(now))};library.unshift(e);if(!keepLibrary()){library.shift();$('libmsg').textContent='There is no space left. Delete a building first.';return}$('libname').value='';$('libmsg').textContent=`“${e.name}” is in your library.`;drawLibrary()}catch(e){$('libmsg').textContent=e?.message||'This building could not be saved.'}};
$('libclose').onclick=()=>$('libdlg').close();
$('libout').onclick=()=>deliver('gablewick_library.json',JSON.stringify({gablewickLibrary:1,list:library})).then(()=>$('libmsg').textContent='Library saved to a file. Open brings it back, also in another copy of Gablewick.').catch(e=>$('libmsg').textContent=e.code==='declined'?'Save cancelled.':e.message||'Could not save.');
function readLibrary(j){ // a library file: what is new in it is added
  const l=(Array.isArray(j.list)?j.list:[]).filter(goodEntry),had=new Set(library.map(e=>e.code));let n=0;for(const e of l)if(!had.has(e.code)&&library.length<LIBMAX){library.push({name:e.name.slice(0,30),code:e.code,pic:e.pic});n++}keepLibrary();openLibrary();$('libmsg').textContent=n?`${n===1?'One building was':n+' buildings were'} added to your library.`:'There was nothing new in that file.'}
// new maps can use the library: some of their houses make way for buildings from it
let libClips=[];
async function readyLibrary(){libClips=[];if(!$('clib').checked||!library.length)return;for(const e of library)try{libClips.push(measured(await readClip(e.code)))}catch{}}
function useLibrary(){
  if(!libClips.length)return 0;const tied=JSON.stringify(town.items),seen=new Set(),houses=[];
  for(const k of town.cells.keys()){if(seen.has(k))continue;seen.add(k);const l=[k];for(let i=0;i<l.length;i++){const[a,x,y,z]=parseKey(l[i]);for(const[p,q,r]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const n=a+':'+(x+p)+','+(y+q)+','+(z+r);if(town.cells.has(n)&&!seen.has(n)){seen.add(n);l.push(n)}}}
    if(l.some(k=>tied.includes('"'+k)))continue;const b=l.map(k=>roomBox(town,k)),lat=town.lats[parseKey(k)[0]],Y=lat.oy+Math.min(...l.map(k=>parseKey(k)[2]))*SIZES[lat.s].H,box=[Math.min(...b.map(e=>e[0])),Math.min(...b.map(e=>e[1])),Math.max(...b.map(e=>e[2]))+1,Math.max(...b.map(e=>e[3]))+1];houses.push({l,box,Y,w:box[2]-box[0],d:box[3]-box[1],full:l.length*SIZES[lat.s].S**2})}
  houses.sort(()=>Math.random()-.5);const goal=Math.max(1,Math.ceil(houses.length*.35));let used=0;const forms=libClips.map(c=>{const o=[c];for(let i=0;i<3;i++)o.push(turned(o[i]));return o}),count=forms.map(()=>0);
  for(const h of houses){if(used>=goal)break;const fit=forms.map((o,i)=>({i,o:o.filter(c=>{const S=SIZES[c.s].S;return c.w*S<=h.w&&c.d*S<=h.d&&h.Y+c.h*SIZES[c.s].H<TOP-8})})).filter(e=>e.o.length).sort((a,b)=>count[a.i]-count[b.i]||SIZES[b.o[0].s].S*b.o[0].cells.length-SIZES[a.o[0].s].S*a.o[0].cells.length)[0];if(!fit)continue;
    for(const k of h.l){town.cells.delete(k);town.jobs.delete(k);town.age.delete(k);town.forms.delete(k)}const c=fit.o[Math.floor(Math.random()*fit.o.length)],S=SIZES[c.s].S;setDown(c,{X:h.box[0]+(h.w-c.w*S>>1),Y:h.Y,Z:h.box[1]+(h.d-c.d*S>>1)});count[fit.i]++;used++}
  return used;
}
