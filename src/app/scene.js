/* ---------- 7. Scene ---------- */
const $=i=>document.getElementById(i), cv=$('view'), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true}), scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(32,1,1,3600);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const sun=new THREE.DirectionalLight('#fff',2), hemi=new THREE.HemisphereLight('#fff','#777',1.4);scene.add(sun,sun.target,hemi);
sun.castShadow=true;sun.shadow.mapSize.set(6000,6000);sun.shadow.bias=-.0006;sun.shadow.normalBias=.35;
const tex=new THREE.DataArrayTexture(new Uint8Array(TILES.length*1024),16,16,TILES.length);TILES.forEach((t,i)=>tex.image.data.set(t,i*1024));
tex.magFilter=THREE.NearestFilter;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.colorSpace=THREE.SRGBColorSpace;tex.needsUpdate=true;
const glow={value:0},mat=new THREE.MeshLambertMaterial(),glassMat=new THREE.MeshLambertMaterial({transparent:true,depthWrite:false}),glassDepth=new THREE.MeshBasicMaterial({colorWrite:false,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2}); // only the nearest sheet of glass is drawn
mat.onBeforeCompile=glassMat.onBeforeCompile=s=>{
  s.uniforms.tiles={value:tex};s.uniforms.glow=glow;s.uniforms.clock=clock;s.uniforms.popId=popU.id;s.uniforms.popC=popU.c;s.uniforms.popE=popU.e;
  s.vertexShader='attribute vec4 tl,ex;uniform float popId,popE;uniform vec3 popC;varying vec4 vT;varying vec3 vW;varying float vA;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvT=vec4(tl.xy/64.,tl.z,tl.w/100.);vA=ex.x/255.;if(popId>.5&&abs(ex.y-popId)<.5){float f=modelMatrix[0][0];vec3 o=modelMatrix[3].xyz,w=transformed*f+o;w=popC+(w-popC)*vec3(2.-popE,popE,2.-popE);transformed=(w-o)/f;}vW=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader='precision highp sampler2DArray;uniform sampler2DArray tiles;uniform float glow,clock;varying vec4 vT;varying vec3 vW;varying float vA;\n'+s.fragmentShader
    .replace('#include <map_fragment>','vec4 tc=texture(tiles,vec3(vT.xy,floor(vT.z+.5)));if(tc.a<.2)discard;diffuseColor*=tc;diffuseColor.rgb*=vA;if(abs(vT.z-'+TI.water+'.)<.5){vec2 q=floor(vW.xz*8.)/8.;float w=sin(q.x*.9+clock*1.1)*sin(q.y*.7-clock*.8)+.6*sin(q.x*2.3-q.y*1.7+clock*1.6);diffuseColor.rgb*=1.+.09*w;diffuseColor.rgb+=.10*step(1.18,w);diffuseColor.a=.66;}diffuseColor.a=mix(diffuseColor.a,.93,clamp(vT.w*glow*.7,0.,1.));')
    .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vT.w>1.99?(vT.w-2.)*glow*tc.rgb:vT.w*glow*vec3(1.,.55,.16)*(.35+tc.r);');
};
const GLOWS={redstone_lamp:2.6,jack_o_lantern:2.6,lava:3,magma_block:2.4,verdant_froglight:3,glass_pane:1,lantern:1.6,campfire:1.6,soul_lantern:1.8,soul_ember:2.2,sea_lantern:2.8,end_rod:2.8,glowstone:2.8,shroomlight:2.9,pearlescent_froglight:3,verdant_froglight:3,ochre_froglight:3,white_stained_glass_pane:1}, HALF=WS/2; // 2 and up: lit in the block's own colour
for(const h of HUES)GLOWS[h+'_stained_glass']=GLOWS[h+'_stained_glass_pane']=h==='black'?0:h==='light_blue'?2.35:2.9;GLOWS.white_stained_glass_pane=1;for(const h of HUES)if(GLOWS[h+'_stained_glass_pane']>2)GLOWS[h+'_stained_glass_pane']=2.5;GLOWS.gray_stained_glass_pane=GLOWS.black_stained_glass_pane=.55;
const clearId=[],seeThrough=id=>clearId[id]??(clearId[id]=/(^|_stained_)glass(_pane)?$|^water$|^bubble_column$/.test(REG[id].name));
const gc=document.createElement('canvas');gc.width=gc.height=128;
{const x=gc.getContext('2d');for(let i=0;i<64;i++)for(let j=0;j<64;j++){const v=rnd(i,1,j)*14;x.fillStyle=`rgb(${120+v},${163+v},${82+v*.6})`;x.fillRect(i*2,j*2,2,2)}}
const gt=new THREE.CanvasTexture(gc);gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.colorSpace=THREE.SRGBColorSpace;gt.magFilter=THREE.NearestFilter;gt.anisotropy=4;gt.repeat.set(6000/64,6000/64);
const lawn=new THREE.Mesh(new THREE.PlaneGeometry(6000,6000).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map:gt}));lawn.position.y=-.06;lawn.receiveShadow=true;scene.add(lawn);
const lawns={},LAWN={spring:[128,172,84,16],summer:[120,163,82,14],autumn:[150,152,78,18],winter:[240,245,246,7]};
function lawnLook(){const q=town.season||'summer';if(!lawns[q]){const [r,g,b,a]=LAWN[q],c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');for(let i=0;i<64;i++)for(let j=0;j<64;j++){const v=rnd(i,1,j)*a;x.fillStyle=`rgb(${r+v},${g+v},${b+v*.6})`;x.fillRect(i*2,j*2,2,2)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.NearestFilter;t.anisotropy=4;t.repeat.copy(gt.repeat);lawns[q]=t}
  if(lawn.material.map!==lawns[q]){for(const n of['grass_block','grass_side']){const k=TI[n],d=tex.image.data,[r,g,b]=LAWN[q],[r0,g0,b0]=LAWN.summer,src=TILES[k];for(let i=0;i<1024;i+=4){const green=src[i+1]>src[i]+8,at=k*1024+i;d[at]=green?Math.min(255,src[i]*r/r0):src[i];d[at+1]=green?Math.min(255,src[i+1]*g/g0):src[i+1];d[at+2]=green?Math.min(255,src[i+2]*b/b0):src[i+2]}}tex.needsUpdate=true;lawn.material.map=lawns[q];lawn.material.needsUpdate=true;grid.material.color.set(q==='winter'?'#8fa3ad':'#e9f3c2');flakes.visible=q==='winter'}}
const FLAKES=900,flakes=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({color:'#ffffff',size:2.4,sizeAttenuation:false,transparent:true,opacity:.85,depthWrite:false}));{const a=new Float32Array(FLAKES*3);for(let i=0;i<FLAKES;i++){a[i*3]=rnd(i,1,2,510);a[i*3+1]=rnd(i,2,2,510);a[i*3+2]=rnd(i,3,2,510)}flakes.userData.a=a;flakes.geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(FLAKES*3),3));flakes.frustumCulled=false;flakes.visible=false;scene.add(flakes)}
function snowfall(t){ // only while Motion is on; never exported
  if(!flakes.visible)return;const a=flakes.userData.a,p=flakes.geometry.attributes.position,R=Math.max(40,Math.min(160,view.d)),wrap=v=>v-Math.floor(v);for(let i=0;i<FLAKES;i++){const f=.05+a[i*3]*.04;p.setXYZ(i,view.x+(wrap(a[i*3]+Math.sin(t*.3+i)*.01)-.5)*R*1.6,wrap(a[i*3+1]-t*f)*R*.7,view.z+(wrap(a[i*3+2]+t*.006)-.5)*R*1.6)}p.needsUpdate=true}
const grid=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#e9f3c2',transparent:true,opacity:.22}));scene.add(grid);
const ghost=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1,1,1)),new THREE.LineBasicMaterial({color:'#fff'}));ghost.visible=false;scene.add(ghost);
const face=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.16,depthWrite:false}));face.visible=false;scene.add(face);

const trail=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#fff',depthTest:false}));trail.visible=false;trail.renderOrder=9;scene.add(trail);
let theme=0,ver=0,town=newTown(),size=1,paint=1,tool='build',G=null,undo=[],redo=[],night=false,hour=12,only=null,choosing=false,sound=true,cutY=1e9,turn=0,nid=1,age=0;
let variant={block:'add',nature:1,river:1,ridge:1,shape:'round',redstone:'sorter',shop:'tavern',wall:3,street:0,district:'town',terrain:0,stairs:0,bridge:0,path:1,deck:0,canopy:0,decor:'tree',landmark:'chapel'};
let walker=null,deep=false,clip=null,quiet=false,lastFinds=new Set(),justFound=false;const found=new Set();
let pops=null,dirty=true,span=70;
let view={t:.72,p:.5,d:200,x:-10,y:9,z:-6}; // turn, pitch, distance, target
const col=new THREE.Color();

const nice=n=>n.replace(/_/g,' ').replace(/^./,c=>c.toUpperCase());
const TUBE=/^(purple|cyan|lime|orange|magenta|yellow|red|light_blue)_concrete$/; // light tubes of the cyberpunk theme
const sameGlass=(b,id,ax)=>{if(!id)return false;if(b.kind==='water'&&REG[id].kind==='kelp')return true;if(!seeThrough(id))return false;const n=REG[id];return n.kind===b.kind&&(b.kind==='water'||b.kind==='cube'||ax!==1||['north','east','south','west'].every(k=>b.p[k]!=='true'||n.p[k]==='true'))};
//@@MESH
function fitGrid(){
  const {S}=SIZES[size],n=Math.floor(WS/S),e=n*S-HALF,v=[];for(let i=0;i<=n;i++)v.push(i*S-HALF,0,-HALF,i*S-HALF,0,e,-HALF,0,i*S-HALF,e,0,i*S-HALF);
  grid.geometry.dispose();grid.geometry=new THREE.BufferGeometry();grid.geometry.setAttribute('position',new THREE.Float32BufferAttribute(v,3));dirty=true;
}
//@@SKY
function aim(){const v=view;v.p=Math.max(.06,Math.min(1.5,v.p));v.d=Math.max(20,Math.min(1150,v.d));v.x=Math.max(-HALF,Math.min(HALF,v.x));v.z=Math.max(-HALF,Math.min(HALF,v.z));v.y=Math.max(0,Math.min(80,v.y));
  if(walker)return;cam.position.set(v.x+v.d*Math.cos(v.p)*Math.sin(v.t),v.y+v.d*Math.sin(v.p),v.z+v.d*Math.cos(v.p)*Math.cos(v.t));cam.lookAt(v.x,v.y,v.z);if(shadeAt)shade();dirty=true}
function fit(){const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h;cam.fov=walker?(w<h?85:70):w<h?48:32;cam.updateProjectionMatrix();dirty=true}
let stale=false;
function frame(t){
  if(stale){stale=false;rebuild()}
  if(walker){walkFrame(t);shade()}
  {const v=walker?town.rock.get(Math.floor(walker.x)+','+Math.floor(walker.z))||0:0,g=v>0&&walker.y<v%100?Math.max(1.25,glowDay):glowDay;if(Math.abs(g-glow.value)>.01){glow.value+=(g-glow.value)*.12;dirty=true}} // lamps come up when you walk into a cave
  work(window.__quiet?1e9:dirtySq.size>30?60:16);
  if(pops){const k=(t-pops.t)/320;if(k>=1){popU.id.value=0;pops=null}else{popU.id.value=pops.n;popU.c.value.copy(pops.c);popU.e.value=1+Math.sin(k*Math.PI*2.2)*(1-k)*.16}dirty=true}
  live(t);if(dirty){dirty=false;R.render(scene,cam)}requestAnimationFrame(frame);
}

/* ---------- 8. Where does the pointer land? ---------- */
const ray=new THREE.Raycaster(),mp=new THREE.Vector2();
function pick(e){
  const b=cv.getBoundingClientRect();mp.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(mp,cam);
  const o=ray.ray.origin,d=ray.ray.direction,lo=[-P,-1,-P],hi=[WS+P,DY-1,WS+P],O=[o.x+HALF,o.y,o.z+HALF],D=[d.x,d.y,d.z];let t0=0,t1=1e9;
  for(let i=0;i<3;i++){const a=(lo[i]-O[i])/D[i],b=(hi[i]-O[i])/D[i];t0=Math.max(t0,Math.min(a,b));t1=Math.min(t1,Math.max(a,b))}
  if(t0>t1)return null;t0+=1e-4;
  const p=O.map((v,i)=>Math.floor(v+D[i]*t0)),st=D.map(v=>v>0?1:-1),dt=D.map(v=>Math.abs(1/v)),tm=D.map((v,i)=>((v>0?p[i]+1:p[i])-O[i])/v);let t=t0,ax=1;
  for(let n=0;n<2400&&t<=t1;n++){
    const h=O.map((v,i)=>v+D[i]*t);
    if(p[1]<0){const x=Math.floor(h[0]),z=Math.floor(h[2]);return x<0||z<0||x>=WS||z>=WS?null:{ground:true,h,x,z,b:[x,-1,z],ax:1,sgn:1}}
    if(p[1]<cutY&&REG[G.get(...p)].kind!=='air'){const ent=G.ents[G.own[G.ix(...p)]];if(!(ent.cell&&ent.Y>=cutY)){if(!ent.cell&&!ent.item)return p[0]<0||p[2]<0||p[0]>=WS||p[2]>=WS?null:{ground:true,h,x:p[0],z:p[2],ax,b:[...p],sgn:-st[ax],over:p[1]>=2+G.ht(p[0],p[2])};return{ent,h,p:[...p],ax,sgn:-st[ax]}}}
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
