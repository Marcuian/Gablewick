/* ---------- 7. Scene ---------- */
const $=i=>document.getElementById(i), cv=$('view'), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true}), scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(32,1,1,2500);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const sun=new THREE.DirectionalLight('#fff',2), hemi=new THREE.HemisphereLight('#fff','#777',1.4);scene.add(sun,sun.target,hemi);
sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0006;sun.shadow.normalBias=.35;
const tex=new THREE.DataArrayTexture(new Uint8Array(TILES.length*1024),16,16,TILES.length);TILES.forEach((t,i)=>tex.image.data.set(t,i*1024));
tex.magFilter=THREE.NearestFilter;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.colorSpace=THREE.SRGBColorSpace;tex.needsUpdate=true;
const glow={value:0},mat=new THREE.MeshLambertMaterial({vertexColors:true}),glassMat=new THREE.MeshLambertMaterial({vertexColors:true,transparent:true,depthWrite:false}),glassDepth=new THREE.MeshBasicMaterial({colorWrite:false,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2}); // only the nearest sheet of glass is drawn
mat.onBeforeCompile=glassMat.onBeforeCompile=s=>{
  s.uniforms.tiles={value:tex};s.uniforms.glow=glow;
  s.vertexShader='attribute vec4 tl;varying vec4 vT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvT=tl;');
  s.fragmentShader='precision highp sampler2DArray;uniform sampler2DArray tiles;uniform float glow;varying vec4 vT;\n'+s.fragmentShader
    .replace('#include <map_fragment>','vec4 tc=texture(tiles,vec3(vT.xy,floor(vT.z+.5)));if(tc.a<.2)discard;diffuseColor*=tc;diffuseColor.a=mix(diffuseColor.a,.93,clamp(vT.w*glow*.7,0.,1.));')
    .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vT.w>1.99?(vT.w-2.)*glow*tc.rgb:vT.w*glow*vec3(1.,.55,.16)*(.35+tc.r);');
};
const GLOWS={glass_pane:1,lantern:1.6,campfire:1.6,sea_lantern:2.8,end_rod:2.8,glowstone:2.8,shroomlight:2.9,pearlescent_froglight:3,verdant_froglight:3,ochre_froglight:3,white_stained_glass_pane:1}, HALF=WS/2; // 2 and up: lit in the block's own colour
for(const h of HUES)GLOWS[h+'_stained_glass']=GLOWS[h+'_stained_glass_pane']=h==='black'?0:h==='light_blue'?2.35:2.9;GLOWS.white_stained_glass_pane=1;for(const h of HUES)if(GLOWS[h+'_stained_glass_pane']>2)GLOWS[h+'_stained_glass_pane']=2.5;GLOWS.gray_stained_glass_pane=GLOWS.black_stained_glass_pane=.55;
const clearId=[],seeThrough=id=>clearId[id]??(clearId[id]=/(^|_stained_)glass(_pane)?$/.test(REG[id].name));
const gc=document.createElement('canvas');gc.width=gc.height=128;
{const x=gc.getContext('2d');for(let i=0;i<64;i++)for(let j=0;j<64;j++){const v=rnd(i,1,j)*14;x.fillStyle=`rgb(${120+v},${163+v},${82+v*.6})`;x.fillRect(i*2,j*2,2,2)}}
const gt=new THREE.CanvasTexture(gc);gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.colorSpace=THREE.SRGBColorSpace;gt.magFilter=THREE.NearestFilter;gt.anisotropy=4;gt.repeat.set(4096/64,4096/64);
const lawn=new THREE.Mesh(new THREE.PlaneGeometry(4096,4096).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map:gt}));lawn.position.y=-.06;lawn.receiveShadow=true;scene.add(lawn);
const grid=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#e9f3c2',transparent:true,opacity:.22}));scene.add(grid);
const ghost=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1,1,1)),new THREE.LineBasicMaterial({color:'#fff'}));ghost.visible=false;scene.add(ghost);
const face=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.16,depthWrite:false}));face.visible=false;scene.add(face);

const trail=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#fff',depthTest:false}));trail.visible=false;trail.renderOrder=9;scene.add(trail);
let theme=0,ver=0,town=newTown(),size=1,paint=1,tool='build',G=null,undo=[],redo=[],night=false,sound=true,cutY=1e9,turn=0,nid=1;
let variant={terrain:0,stairs:0,bridge:0,path:1,deck:0,canopy:0,decor:'tree',landmark:'chapel'};
let walker=null,deep=false,clip=null,quiet=false,lastFinds=new Set(),justFound=false;const found=new Set();
let meshes=new Map(),hashes=new Map(),lists=new Map(),pops=[],dirty=true,span=70;
let view={t:.72,p:.5,d:200,x:-10,y:9,z:-6}; // turn, pitch, distance, target
const col=new THREE.Color();

const nice=n=>n.replace(/_/g,' ').replace(/^./,c=>c.toUpperCase());
const TUBE=/^(purple|cyan|lime|orange|magenta|yellow|red|light_blue)_concrete$/; // light tubes of the cyberpunk theme
const sameGlass=(b,id,ax)=>{if(!id||!seeThrough(id))return false;const n=REG[id];return n.kind===b.kind&&(b.kind==='cube'||ax!==1||['north','east','south','west'].every(k=>b.p[k]!=='true'||n.p[k]==='true'))};
function meshEnt(o,ids){
  const ent=G.ents[o], {vox}=G, q=ent.cell?ent:null, i0=ids[0], tubes=(ent.m?ent.m.t:ent.item?.th)===5;
  const gnd=ent.ground||ent.lines, ox=gnd?HALF:q?q.X+q.S/2:i0%DX-P+.5, oz=gnd?HALF:q?q.Z+q.S/2:Math.floor(i0/DX)%DZ-P+.5, oy=gnd?0:q?q.Y:Math.max(0,Math.floor(i0/(DX*DZ))-YB), hidden=q&&q.Y>=cutY;
  const buf=()=>({pos:[],nor:[],tl:[],clr:[],ind:[]}),solidB=buf(),glassB=buf();const g=(x,y,z)=>y>=cutY?0:G.get(x,y,z),op=(x,y,z)=>{const n=g(x,y,z);return isOp(n)&&!seeThrough(n)?1:0};
  if(!hidden)for(const i of ids){
    const id=vox[i],b=REG[id],x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/(DX*DZ))-YB;if(y>=cutY)continue;
    if(!deep&&y<-1||!deep&&(y===-1&&b.name!=='water'&&b.kind==='cube'&&op(x,0,z)))continue; // under the meadow: exported, never seen
    const clr0=seeThrough(id),{pos,nor,tl,clr,ind}=clr0?glassB:solidB,full=b.kind==='cube',gl=(tubes&&TUBE.test(b.name)?3.3:GLOWS[b.name]||0)*(b.kind!=='pane'||rnd(ox|0,oy,oz|0,12)<.8?1:.12);
    if(full&&op(x+1,y,z)&&op(x-1,y,z)&&op(x,y+1,z)&&op(x,y,z+1)&&op(x,y,z-1)&&op(x,y-1,z))continue;
    for(const q of boxes(id))for(let ax=0;ax<3;ax++)for(const s of[0,1]){
      const e=q[ax+s*3],dn=[0,0,0];dn[ax]=s?1:-1;
      if(e===(s?16:0)){if(y===-YB+1&&ax===1&&!s)continue;if(op(x+dn[0],y+dn[1],z+dn[2])||(clr0&&sameGlass(b,g(x+dn[0],y+dn[1],z+dn[2]),ax)))continue}
      const u=(ax+1)%3,v=(ax+2)%3,n=pos.length/3,ti=q[6]??tileFor(b,ax),rot=b.p.axis&&'xyz'.indexOf(b.p.axis)!==ax&&(ax===1?b.p.axis==='x':b.p.axis!=='y');
      const ao=[];
      for(const[a,c]of[[0,0],[1,0],[1,1],[0,1]]){
        const k=[0,0,0];k[ax]=e;k[u]=q[u+a*3];k[v]=q[v+c*3];
        pos.push(x+k[0]/16-ox,y+k[1]/16-oy,z+k[2]/16-oz);nor.push(dn[0],dn[1],dn[2]);
        let uu=(ax===0?k[2]:k[0])/16,vv=(ax===1?k[2]:16-k[1])/16;if(rot)[uu,vv]=[vv,uu];
        tl.push(uu,vv,ti,gl);
        let w=1;if(full){const f=[x+dn[0],y+dn[1],z+dn[2]],p=[...f],r=[...f],t=[...f];p[u]+=a?1:-1;r[v]+=c?1:-1;t[u]+=a?1:-1;t[v]+=c?1:-1;const A=op(...p),C=op(...r),D=op(...t);w=1-.17*(A&&C?3:A+C+D)}
        ao.push(w);clr.push(w,w,w);
      }
      const fl=ao[0]+ao[2]>ao[1]+ao[3]?[0,1,2,0,2,3]:[1,2,3,1,3,0];if(!s)fl.reverse();for(const j of fl)ind.push(n+j);
    }
  }
  let m=meshes.get(ent.key);
  if(m){m.geometry.dispose();m.children[0].geometry.dispose()}else{m=new THREE.Mesh(undefined,mat);m.castShadow=m.receiveShadow=true;const c=new THREE.Mesh(undefined,glassMat);c.receiveShadow=true;c.renderOrder=2;const c2=new THREE.Mesh(undefined,glassDepth);c2.renderOrder=1;m.add(c,c2);scene.add(m);meshes.set(ent.key,m)}
  const make=({pos,nor,tl,clr,ind})=>{const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));ge.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));ge.setAttribute('tl',new THREE.Float32BufferAttribute(tl,4));ge.setAttribute('color',new THREE.Float32BufferAttribute(clr,3));ge.setIndex(ind);return ge};
  m.geometry=make(solidB);m.children[0].geometry=m.children[1].geometry=make(glassB);m.children[0].visible=m.children[1].visible=glassB.ind.length>0;m.position.set(ox-HALF,oy,oz-HALF);m.visible=solidB.ind.length+glassB.ind.length>0;
}
function regen(){G=generate(town,{inside:$('o-inside').checked,furn:$('o-furn').checked,dv:VERSIONS[ver].dv})}
function rebuild(all){
  regen();
  const got=all||quiet?[]:[...G.finds].filter(f=>!lastFinds.has(f));lastFinds=new Set(G.finds);justFound=got.length>0;
  if(got.length){const fresh=got.filter(f=>ALLDISC.includes(f)&&!found.has(f));for(const f of fresh)found.add(f);if(fresh.length)try{localStorage.setItem('gablewick-found',JSON.stringify([...found]))}catch{}
    notice('Found: '+(fresh[0]||got[0])+'!'+(fresh.length?` ${found.size} of ${ALLDISC.length} discovered.`:''));setTimeout(()=>plop(true),130)}
  const now=new Map();let r=40,cx=0;
  for(const i of G.touched)if(G.vox[i]){const o=G.own[i];let l=now.get(o);if(!l)now.set(o,l=[]);l.push(i);if(!G.ents[o].ground||i>=DX*DZ*YB){const x=Math.abs(i%DX-P-HALF),z=Math.abs(Math.floor(i/DX)%DZ-P-HALF);if(x>cx)cx=x;if(z>cx)cx=z}}
  // things that no longer have any blocks (their house is gone) are dropped
  const dead=new Set(G.ents.filter((e,o)=>e.item&&!now.has(o)).map(e=>e.item));if(dead.size)town.items=town.items.filter(i=>!dead.has(i));
  const hs=new Map(),byKey=new Map(),chg=new Set(),need=new Set();
  for(const[o,l]of now){const k=G.ents[o].key;let h=l.length;for(const i of l)h=Math.imul(h^i,16777619)^G.vox[i];hs.set(k,h);byKey.set(k,l);if(all||hashes.get(k)!==h){chg.add(k);need.add(o)}}
  for(const k of hashes.keys())if(!hs.has(k)){chg.add(k);const m=meshes.get(k);if(m){scene.remove(m);m.geometry.dispose();m.children[0].geometry.dispose();meshes.delete(k)}}
  if(!all)for(const k of chg)for(const l of[lists.get(k),byKey.get(k)])if(l)for(const i of l)for(const j of[i+1,i-1,i+DX,i-DX,i+DX*DZ,i-DX*DZ]){const o=G.own[j];if(o>=0)need.add(o)}
  for(const o of need)if(now.has(o))meshEnt(o,now.get(o));
  hashes=hs;lists=byKey;
  const s=Math.max(r,cx+14);if(Math.abs(s-span)>4){span=s;shade()}
  R.shadowMap.needsUpdate=true;dirty=true;store();ui();
}
function shade(){const s=sun.shadow.camera,r=span*1.25;s.left=s.bottom=-r;s.right=s.top=r;s.near=10;s.far=r*5;s.updateProjectionMatrix();sun.position.set(...(night?[-.5,.9,.55]:[.62,.85,.5])).multiplyScalar(span*2.6)}
function fitGrid(){
  const {S}=SIZES[size],n=Math.floor(WS/S),e=n*S-HALF,v=[];for(let i=0;i<=n;i++)v.push(i*S-HALF,0,-HALF,i*S-HALF,0,e,-HALF,0,i*S-HALF,e,0,i*S-HALF);
  grid.geometry.dispose();grid.geometry=new THREE.BufferGeometry();grid.geometry.setAttribute('position',new THREE.Float32BufferAttribute(v,3));dirty=true;
}
function mood(){
  const a=night?{sky:'#1b2444',sun:'#8ea6ff',si:.75,h:'#4a5a96',g:'#222a3a',hi:1.05,gl:1.3}:{sky:'#bfdfe2',sun:'#ffe9c4',si:2.7,h:'#d6ecff',g:'#8b9a62',hi:1.5,gl:0};
  col.set(a.sky);scene.background=col.clone();scene.fog=new THREE.Fog(a.sky,330,800);sun.color.set(a.sun);sun.intensity=a.si;hemi.color.set(a.h);hemi.groundColor.set(a.g);hemi.intensity=a.hi;glow.value=a.gl;
  shade();document.body.classList.toggle('night',night);document.body.style.background=a.sky;$('night').setAttribute('aria-pressed',night);R.shadowMap.needsUpdate=true;dirty=true;
}
function aim(){const v=view;v.p=Math.max(.06,Math.min(1.5,v.p));v.d=Math.max(20,Math.min(560,v.d));v.x=Math.max(-HALF,Math.min(HALF,v.x));v.z=Math.max(-HALF,Math.min(HALF,v.z));v.y=Math.max(0,Math.min(80,v.y));
  if(walker)return;cam.position.set(v.x+v.d*Math.cos(v.p)*Math.sin(v.t),v.y+v.d*Math.sin(v.p),v.z+v.d*Math.cos(v.p)*Math.cos(v.t));cam.lookAt(v.x,v.y,v.z);dirty=true}
function fit(){const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h;cam.fov=walker?(w<h?85:70):w<h?48:32;cam.updateProjectionMatrix();dirty=true}
let stale=false;
function frame(t){
  if(stale){stale=false;rebuild()}
  if(walker)walkFrame(t);
  if(pops.length){pops=pops.filter(p=>{const k=(t-p.t)/320,m=meshes.get(p.k);if(!m)return false;if(k>=1){m.scale.set(1,1,1);return false}const e=1+Math.sin(k*Math.PI*2.2)*(1-k)*.16;m.scale.set(2-e,e,2-e);return true});R.shadowMap.needsUpdate=true;dirty=true}
  if(dirty){dirty=false;R.render(scene,cam)}requestAnimationFrame(frame);
}

/* ---------- 8. Where does the pointer land? ---------- */
const ray=new THREE.Raycaster(),mp=new THREE.Vector2();
function pick(e){
  const b=cv.getBoundingClientRect();mp.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(mp,cam);
  const o=ray.ray.origin,d=ray.ray.direction,lo=[-P,-1,-P],hi=[WS+P,DY-1,WS+P],O=[o.x+HALF,o.y,o.z+HALF],D=[d.x,d.y,d.z];let t0=0,t1=1e9;
  for(let i=0;i<3;i++){const a=(lo[i]-O[i])/D[i],b=(hi[i]-O[i])/D[i];t0=Math.max(t0,Math.min(a,b));t1=Math.min(t1,Math.max(a,b))}
  if(t0>t1)return null;t0+=1e-4;
  const p=O.map((v,i)=>Math.floor(v+D[i]*t0)),st=D.map(v=>v>0?1:-1),dt=D.map(v=>Math.abs(1/v)),tm=D.map((v,i)=>((v>0?p[i]+1:p[i])-O[i])/v);let t=t0,ax=1;
  for(let n=0;n<1200&&t<=t1;n++){
    const h=O.map((v,i)=>v+D[i]*t);
    if(p[1]<0){const x=Math.floor(h[0]),z=Math.floor(h[2]);return x<0||z<0||x>=WS||z>=WS?null:{ground:true,h,x,z}}
    if(p[1]<cutY&&REG[G.get(...p)].kind!=='air'){const ent=G.ents[G.own[G.ix(...p)]];if(!(ent.cell&&ent.Y>=cutY)){if(!ent.cell&&!ent.item)return p[0]<0||p[2]<0||p[0]>=WS||p[2]>=WS?null:{ground:true,h,x:p[0],z:p[2]};return{ent,h,p:[...p],ax,sgn:-st[ax]}}}
    const i=tm[0]<tm[1]?(tm[0]<tm[2]?0:2):tm[1]<tm[2]?1:2;p[i]+=st[i];t=tm[i];tm[i]+=dt[i];ax=i;
  }
  return null;
}
// which face of a room was meant: 0-3 a side, 4 the top, 5 the underside
function faceOf(q,h){if(h[1]>=q.Y+q.H-.01)return 4;if(h[1]<q.Y-.01)return 5;const u=h[0]-(q.X+q.S/2),v=h[2]-(q.Z+q.S/2);return Math.abs(u)>Math.abs(v)?(u>0?1:3):(v>0?2:0)}
const roomFree=(X,Y,Z,s)=>{const {S,H}=SIZES[s];if(X<0||Y<0||Z<0||X+S>WS||Z+S>WS||Y+H>TOP)return false;for(let y=0;y<H;y++)for(let z=0;z<S;z++)for(let x=0;x<S;x++)if(G.cellAt(X+x,Y+y,Z+z))return false;return true};
function gridFor(s,X,Y,Z){ // reuse a grid that lines up, otherwise start a new one here
  const {S,H}=SIZES[s];
  for(const l in town.lats){const L=town.lats[l];if(L.s===s&&(X-L.ox)%S===0&&(Y-L.oy)%H===0&&(Z-L.oz)%S===0)return{l,x:(X-L.ox)/S,y:(Y-L.oy)/H,z:(Z-L.oz)/S,X,Y,Z,s}}
  return{l:`g${s}_${X}_${Y}_${Z}`,lat:{s,ox:X,oy:Y,oz:Z},x:0,y:0,z:0,X,Y,Z,s};
}
const near=(v,o)=>o.reduce((a,b)=>Math.abs(b-v)<Math.abs(a-v)?b:a);
function roomTarget(hit){
  const {S,H}=SIZES[size]; let t;
  if(!hit||(hit.ent?.item&&hit.ent.item.t!=='deck'))return null;
  if(hit.ground){
    let l='s'+size,best=S*1.7,nq=null;
    for(const q of G.ents)if(q.cell&&q.S===S&&q.g){const d=Math.hypot(q.X+S/2-hit.h[0],q.Z+S/2-hit.h[2]);if(d<best){best=d;l=q.l;nq=q}}
    const L=town.lats[l];let X=L.ox+Math.floor((hit.x+.5-L.ox)/S)*S,Z=L.oz+Math.floor((hit.z+.5-L.oz)/S)*S;
    // floor level: sits into a slope, stands two blocks clear of water, or matches the neighbour
    const level=()=>{const hs=[];let w=0;for(let a=0;a<S;a++)for(let b=0;b<S;b++){hs.push(G.ht(X+a,Z+b));w+=G.wet(X+a,Z+b)}hs.sort((a,b)=>a-b);const y=hs[Math.floor(hs.length*.75)]+(w>S*S*.4?2:0);return nq&&nq.g&&Math.abs(nq.Y-y)<=2?nq.Y:y};
    let Y=level();
    if(!roomFree(X,Y,Z,size)){ // slide until it sits flush against whatever is in the way
      X=Math.round(hit.h[0]-S/2);Z=Math.round(hit.h[2]-S/2);
      for(let k=0;k<6;k++){let q=null;for(let y=0;y<H&&!q;y+=2)for(let z=0;z<S&&!q;z++)for(let x=0;x<S;x++){const o=G.cellAt(X+x,Y+y,Z+z);if(o){q=G.ents[o];break}}if(!q)break;
        const m=[[q.X-S-X,0],[q.X+q.S-X,0],[0,q.Z-S-Z],[0,q.Z+q.S-Z]].sort((a,b)=>Math.abs(a[0]+a[1])-Math.abs(b[0]+b[1]))[0];X+=m[0];Z+=m[1]}
      nq=null;Y=level();
    }
    t=gridFor(size,X,Y,Z);
  }else if(hit.ent.item){ // a room on a deck, floor level with the boards
    const k=hit.ent.item,Y=k.y;let X=Math.round(hit.h[0]-S/2),Z=Math.round(hit.h[2]-S/2),best=S;
    for(const q of G.ents)if(q.cell&&q.S===S&&(Y-q.Y)%H===0){const a=q.X+Math.round((X-q.X)/S)*S,b=q.Z+Math.round((Z-q.Z)/S)*S,d=Math.hypot(a-X,b-Z);if(Math.hypot(q.X-X,q.Z-Z)<S*1.6&&d<best&&roomFree(a,Y,b,size)){best=d;X=a;Z=b}}
    t=gridFor(size,X,Y,Z);
  }else{
    const q=hit.ent,f=faceOf(q,hit.h);
    if(q.S===S)t={l:q.l,x:q.x+(f<4?DV[f][0]:0),y:q.y+(f===4?1:f===5?-1:0),z:q.z+(f<4?DV[f][1]:0),s:size};
    else{ // another scale: line up with an edge or the middle of the face, whichever is closest
      const slot=(a,h)=>near(h-S/2,[a,a+(q.S-S)/2,a+q.S-S]);let X=slot(q.X,hit.h[0]),Z=slot(q.Z,hit.h[2]),Y=q.Y;
      if(f===4)Y=q.Y+q.H;else if(f===5)Y=q.Y-H;else if(f===0)Z=q.Z-S;else if(f===2)Z=q.Z+q.S;else if(f===1)X=q.X+q.S;else X=q.X-S;
      t=gridFor(size,X,Y,Z);
    }
  }
  const L=town.lats[t.l]||t.lat,b=boxOf(L,t.x,t.y,t.z);t.ok=roomFree(b.X,b.Y,b.Z,size);t.box=[b.X,b.Y,b.Z,S,H,S];return t;
}
//@@TARGETS
const WALLY={ivy:1,banner:1,lantern:1};
//@@DECOR
