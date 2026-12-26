/* ---------- Drawing the town, one square of land (24 by 24 blocks) at a time ----------
   Each square is one mesh of outsides, one of glass and, when you are close enough to look in, one of insides.
   Vertices are packed into 24 bytes, and every square shares one list of triangles.                         */
const FINE=32, groups=new Array(CN*CN).fill(null), dirtySq=new Set(), ENC=new Uint8Array(VOL); // ENC marks air that only the people indoors ever see
let quadIx=new THREE.BufferAttribute(new Uint32Array(0),1), inner0=new Set(), smokes=[], popN=0, entCache=new Map();
const popU={id:{value:0},c:{value:new THREE.Vector3()},e:{value:1}}, sqMid=c=>[(c%CN+.5)*CH-HALF,(Math.floor(c/CN)+.5)*CH-HALF];
function quadsFor(n){if(quadIx.count>=n*6)return quadIx;n=Math.max(65536,Math.ceil(n*1.4));const a=new Uint32Array(n*6);for(let i=0;i<n;i++)a.set([i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3],i*6);for(const g of groups)if(g)for(const m of g.list)if(m.geometry.index)m.geometry.setIndex(null);quadIx=new THREE.BufferAttribute(a,1);for(const g of groups)if(g)for(const m of g.list)m.geometry.setIndex(quadIx);return quadIx}
class Buf{ // grows as it fills and is used again for the next square
  constructor(){this.n=0;this.cap=4096;this.p=new Int16Array(this.cap*4);this.t=new Int16Array(this.cap*4);this.k=new Int8Array(this.cap*4);this.x=new Uint8Array(this.cap*4)}
  room(){if(this.n+4<=this.cap)return;this.cap*=2;for(const f of['p','t','k','x']){const a=new this[f].constructor(this.cap*4);a.set(this[f]);this[f]=a}}
}
const BUFS={out:new Buf(),glass:new Buf(),inside:new Buf(),back:new Buf()};
// what a block is for drawing: 1 hides its neighbours, 2 glass, 4 a whole cube, 8 air can pass
const SORT=[],sortOf=id=>SORT[id]??(SORT[id]=(b=>{const o=isOp(id),g=seeThrough(id);return(o&&!g?1:0)|(g?2:0)|(b.kind==='cube'?4:0)|(!id||!o&&!g&&!['door','stairs','slab'].includes(b.kind)?8:0)})(REG[id]));
const STEP=[1,DX*DZ,DX]; // one block along x, y and z
const ROOFY=new Uint8Array(LAYER); // how high the topmost block of each column stands
function closeIn(list){ // finds the air that is shut inside houses and attics: air from which no sky can be reached
  const {vox,occ,tc}=G,LY=LAYER,N6=[LY,-LY,1,-1,DX,-DX],mine=new Set(list),seen=[],q=[];
  if(list.length>200){ENC.fill(0);ROOFY.fill(0)}
  else for(const c of list){const x0=c%CN*CH+P,z0=Math.floor(c/CN)*CH+P;for(let z=z0;z<z0+CH;z++){ROOFY.fill(0,z*DX+x0,z*DX+x0+CH);for(let y=0;y<DY;y++){const i=y*LY+z*DX+x0;ENC.fill(0,i,i+CH)}}}
  for(const c of list)for(const i of tc[c])if(!(sortOf(vox[i])&8)){const k=i%LY,y=Math.floor(i/LY);if(y>ROOFY[k])ROOFY[k]=y}
  for(const c of list)for(const s of tc[c]){if(!occ[s]||ENC[s]||!(sortOf(vox[s])&8))continue;
    let open=false;q.length=0;q.push(s);ENC[s]=1;
    for(let n=0;n<q.length&&!open;n++){const i=q[n];if(Math.floor(i/LY)>ROOFY[i%LY]||n>6000){open=true;break}
      for(const d of N6){const j=i+d;if(j<0||j>=VOL||ENC[j]===1||!(sortOf(vox[j])&8))continue;if(ENC[j]===3||!mine.has(CHUNKS[j%LY])){open=true;break}ENC[j]=1;q.push(j)}}
    if(open)for(const i of q){ENC[i]=3;seen.push(i)}
  }
  for(const i of seen)ENC[i]=0;
  for(const c of list)for(const i of tc[c]){const s=sortOf(vox[i]);if(s&(1|2|4|8))continue;let shut=false,free=false;for(const d of N6){const j=i+d;if(sortOf(vox[j]||0)&8){if(ENC[j]===1)shut=true;else free=true}}if(shut&&!free)ENC[i]=2}
}
const DARK=()=>TI.window_dark??(TI.window_dark=TI.black_concrete??0);
function meshSquare(c,inside){ // inside: build only what is indoors
  const {vox,own,ents}=G,list=G.tc[c],cx=c%CN*CH,cz=Math.floor(c/CN)*CH;for(const k in BUFS)BUFS[k].n=0;
  const {out,glass,inside:inn,back}=BUFS,cap=cutY>=1e9?DY:cutY,LY=DX*DZ,top=(cap+YB)*LY,at=j=>j>=top?0:vox[j]||0,op=j=>j<top&&sortOf(vox[j]||0)&1;let lo=1e9,hi=-1e9;
  const buried=G.world?j=>{if(j<YB*LY||vox[j]||own[j]!==NONE)return false;const n=j%LY;return Math.floor(j/LY)-YB<G.ht(n%DX-P,Math.floor(n/DX)-P)}:null;
  const k=[0,0,0],ao=[1,1,1,1],V=[[0,0],[1,0],[1,1],[0,1]];
  for(const i of list){
    const id=vox[i];if(!id||i>=top)continue;const s=sortOf(id),i2=Math.floor(i/LY),y=i2-YB;
    if((s&4)&&op(i+1)&&op(i-1)&&op(i+LY)&&op(i-LY)&&op(i+DX)&&op(i-DX))continue;
    const b=REG[id],enc=ENC[i];if(inside&&enc===0&&!ENC[i+1]&&!ENC[i-1]&&!ENC[i+LY]&&!ENC[i-LY]&&!ENC[i+DX]&&!ENC[i-DX])continue;
    const x=i%DX-P,z=Math.floor(i/DX)%DZ-P;if(!deep&&(y<-1||y===-1&&b.name!=='water'&&s&4&&op(x+P+DX*(z+P+DZ*YB))))continue; // under the meadow: exported, never seen
    const o=own[i],ent=ents[o];if(ent.cell&&ent.Y>=cutY)continue;
    const clr=s&2,full=s&4,tubes=(ent.m?ent.m.t:ent.item?.th)===5,gl=Math.round(100*(tubes&&TUBE.test(b.name)?3.3:GLOWS[b.name]||0)*(b.kind!=='pane'||rnd(ent.cell?ent.X+ent.M:x>>3,y,ent.cell?ent.Z+ent.M:z>>3,12)<.8?1:.12)),pop=popOf.get(o)||0;
    if(y<lo)lo=y;if(y>hi)hi=y;
    const wetUp=b.kind==='water'&&['water','kelp'].includes(REG[at(i+LY)].kind);
    for(const q of boxes(id))for(let ax=0;ax<3;ax++)for(let sd=0;sd<2;sd++){
      if(wetUp&&ax===1&&sd)continue;
      const e=q[ax+sd*3],edge=e===(sd?16:0),j=i+(sd?STEP[ax]:-STEP[ax]);
      let hid=enc;if(edge){if(y===-YB+1&&ax===1&&!sd)continue;const n=at(j);if(buried&&buried(j))continue;if(op(j)||clr&&sameGlass(b,n,ax))continue;hid=j<top&&ENC[j]||enc===1||enc===2?1:0}
      if(clr&&!enc)hid=0;
      if(!inside&&clr&&edge&&ENC[j]===1)hid=0;
      if(!!hid!==!!inside)continue;
      const B0=inside?inn:clr?glass:out;B0.room();
      const u=(ax+1)%3,v=(ax+2)%3,ti=q[6]??tileFor(b,ax),rot=b.p.axis&&'xyz'.indexOf(b.p.axis)!==ax&&(ax===1?b.p.axis==='x':b.p.axis!=='y');
      if(full){const U=STEP[u],W=STEP[v];for(let n=0;n<4;n++){const a=V[n][0]?U:-U,d=V[n][1]?W:-W,A=op(j+a),C=op(j+d),D=op(j+a+d);ao[n]=A&&C?.49:1-.17*(A+C+D)}}else ao[0]=ao[1]=ao[2]=ao[3]=1;
      const st=ao[0]+ao[2]>ao[1]+ao[3]?0:1;
      for(let m=0;m<4;m++){
        const w=sd?(st+m)&3:(st+4-m)&3,[a,d]=V[w],n=B0.n*4;
        k[ax]=e;k[u]=q[u+a*3];k[v]=q[v+d*3];
        B0.p[n]=(x-cx)*FINE+k[0]*2;B0.p[n+1]=y*FINE+k[1]*2;B0.p[n+2]=(z-cz)*FINE+k[2]*2;B0.k[n]=B0.k[n+1]=B0.k[n+2]=0;B0.k[n+ax]=sd?127:-127;
        let uu=ax===0?k[2]:k[0],vv=ax===1?k[2]:16-k[1];if(rot){const t=uu;uu=vv;vv=t}
        B0.t[n]=uu*4;B0.t[n+1]=vv*4;B0.t[n+2]=ti;B0.t[n+3]=gl;B0.x[n]=ao[w]*255;B0.x[n+1]=pop;B0.n++;
      }
    }
    // a dim room behind every window, for when the real one is not drawn
    if(!inside&&clr)for(let ax=0;ax<3;ax++)for(let sd=0;sd<2;sd++){
      const j=i+(sd?STEP[ax]:-STEP[ax]);if(ENC[j]!==1||j>=top)continue;back.room();const u=(ax+1)%3,v=(ax+2)%3;
      for(let m=0;m<4;m++){const w=sd?3-m:m,n=back.n*4;k[ax]=sd?16:0;k[u]=V[w][0]*16;k[v]=V[w][1]*16;
        back.p[n]=(x-cx)*FINE+k[0]*2;back.p[n+1]=y*FINE+k[1]*2;back.p[n+2]=(z-cz)*FINE+k[2]*2;back.k[n]=back.k[n+1]=back.k[n+2]=0;back.k[n+ax]=sd?-127:127;back.t[n]=V[w][0]*64;back.t[n+1]=V[w][1]*64;back.t[n+2]=DARK();back.t[n+3]=0;back.x[n]=255;back.x[n+1]=pop;back.n++}
    }
  }
  let g=groups[c];
  if(!g){g=groups[c]={list:[],o:new THREE.Group()};const mk=(m,order,sh)=>{const e=new THREE.Mesh(new THREE.BufferGeometry(),m);e.castShadow=!!sh;e.receiveShadow=m!==glassDepth;e.renderOrder=order;e.visible=false;e.frustumCulled=true;g.o.add(e);g.list.push(e);return e};g.out=mk(mat,0,1);g.glass=mk(glassMat,2);g.depth=mk(glassDepth,1);g.back=mk(mat,0);g.inside=mk(mat,0);g.o.position.set(cx-HALF,0,cz-HALF);g.o.scale.setScalar(1/FINE);g.o.updateMatrixWorld(true);scene.add(g.o)}
  const put=(m,B)=>{const old=m.geometry;old.index=null;old.dispose();const ge=new THREE.BufferGeometry(),n=B.n;ge.userData.n=n;if(n){
      ge.setAttribute('position',new THREE.BufferAttribute(B.p.slice(0,n*4),4));ge.setAttribute('normal',new THREE.BufferAttribute(B.k.slice(0,n*4),4,true));ge.setAttribute('tl',new THREE.BufferAttribute(B.t.slice(0,n*4),4));ge.setAttribute('ex',new THREE.BufferAttribute(B.x.slice(0,n*4),4));
      ge.setIndex(quadsFor(n/4));ge.setDrawRange(0,n/4*6);const r=CH/2+4,h=(hi-lo+2)/2;ge.boundingSphere=new THREE.Sphere(new THREE.Vector3(CH/2,lo+h,CH/2).multiplyScalar(FINE),Math.hypot(r,r,h)*FINE)}m.geometry=ge;return n>0};
  if(inside)g.hasIn=put(g.inside,inn);
  else{g.out.visible=put(g.out,out);const v=put(g.glass,glass);if(v){g.depth.geometry=g.glass.geometry}g.glass.visible=g.depth.visible=v;g.hasBack=put(g.back,back);g.fresh=true}
}
const popOf=new Map(); // thing -> number of the wobble it takes part in
function seeInside(){ // indoors is only drawn where you can look in
  const all=walker||cutY<1e9||G.byKey.size<360,lim=walker?70:cutY<1e9?Math.max(150,view.d*1.1):all?1e9:150,p=walker?[walker.x-HALF,walker.z-HALF]:cutY<1e9?[view.x,view.z]:[cam.position.x,cam.position.z],y=all?0:cam.position.y,want=[];
  for(let c=0;c<groups.length;c++){const g=groups[c];if(!g||!g.fresh)continue;const[x,z]=sqMid(c),d=Math.hypot(x-p[0],z-p[1],Math.max(0,y-20)),near=d<lim+(g.seen?14:0);if(near&&g.stale!==false)want.push([d,c]);else{const on=near&&g.hasIn;if(g.inside.visible!==!!on||g.back.visible!==(!near&&g.hasBack)){g.inside.visible=!!on;g.back.visible=!near&&!!g.hasBack;dirty=true}}g.seen=near;
    if(!near&&g.hasIn&&d>lim*2.2){g.inside.geometry.index=null;g.inside.geometry.dispose();g.inside.geometry=new THREE.BufferGeometry();g.hasIn=false;g.stale=true}}
  return want.sort((a,b)=>a[0]-b[0]);
}
function work(ms){ // builds waiting squares, nearest first, for so many milliseconds
  const t0=performance.now();let n=0;
  if(dirtySq.size){const x=walker?walker.x-HALF:view.x,z=walker?walker.z-HALF:view.z,l=[...dirtySq].map(c=>{const[a,b]=sqMid(c);return[Math.hypot(a-x,b-z),c]}).sort((a,b)=>a[0]-b[0]);
    for(const[,c]of l){if(n&&performance.now()-t0>ms)break;dirtySq.delete(c);if(!G.tc[c].length&&!groups[c])continue;meshSquare(c,false);groups[c].stale=true;n++}}
  if(!dirtySq.size||n)for(const[,c]of seeInside()){if(n&&performance.now()-t0>ms)break;if(dirtySq.has(c))continue;const g=groups[c];meshSquare(c,true);g.stale=false;g.inside.visible=g.hasIn;g.back.visible=false;n++}
  if(n){R.shadowMap.needsUpdate=true;dirty=true}return n;
}
const flush=()=>{while(work(1e9));};
const OPTS=()=>({inside:$('o-inside').checked,furn:$('o-furn').checked,cheap:!!town.cheap,season:town.season||'',selflit:!!town.selflit,dv:VERSIONS[ver].dv});
function regen(fully){ // brings the blocks up to date with the plan of the town
  if(fully)G=null;G=update(town,OPTS(),G);entCache.clear();
  if(G.dirty)for(const c of G.dirty){dirtySq.add(c);freshSq.add(c)}else for(let c=0;c<CN*CN;c++){dirtySq.add(c);freshSq.add(c)}
}
const freshSq=new Set(), alive=k=>G.ids.has(k)&&!G.dead.some(i=>'i'+i.id===k);
function blocksOf(k,box){ // every block of one thing
  const o=G.ids.get(k),r=[];if(o===undefined)return r;const e=G.ents[o],b=box||(e.item?itemBox(e.item,town):[e.X-9,e.Z-9,e.X+e.S+9,e.Z+e.S+9]);
  for(let z=Math.max(0,Math.floor(b[1]/CH));z<=Math.min(CN-1,Math.floor(b[3]/CH));z++)for(let x=Math.max(0,Math.floor(b[0]/CH));x<=Math.min(CN-1,Math.floor(b[2]/CH));x++)for(const i of G.tc[x+CN*z])if(G.own[i]===o&&G.vox[i])r.push(i);return r;
}
function entBox(k){let b=entCache.get(k);if(b!==undefined)return b;const l=blocksOf(k);if(!l.length)b=null;else{const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const i of l)[i%DX-P,Math.floor(i/(DX*DZ))-YB,Math.floor(i/DX)%DZ-P].forEach((v,n)=>{lo[n]=Math.min(lo[n],v);hi[n]=Math.max(hi[n],v+1)});b=[...lo,hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2]]}entCache.set(k,b);return b}
function rebuild(all){
  tidyKeys();regen();if(all)for(let c=0;c<CN*CN;c++)if(G.tc[c].length||groups[c])dirtySq.add(c);
  if(!G.dirty)lastFinds=new Set(all||quiet?G.finds:[...G.finds].filter(f=>lastFinds.has(f)));
  const got=all||quiet?[]:[...G.got].filter(f=>!lastFinds.has(f));for(const f of G.got)lastFinds.add(f);justFound=got.length>0;
  if(got.length){const fresh=got.filter(f=>ALLDISC.includes(f)&&!found.has(f));for(const f of fresh)found.add(f);if(fresh.length)try{localStorage.setItem('gablewick-found',JSON.stringify([...found]))}catch{}
    notice('Found: '+(fresh[0]||got[0])+'!'+(fresh.length?` ${found.size} of ${ALLDISC.length} discovered.`:'')+(STORY[fresh[0]||got[0]]?' '+STORY[fresh[0]||got[0]]:''));setTimeout(()=>plop(true),130)}
  // things that no longer have any blocks (their house is gone) are dropped
  if(G.dead.length){const dead=new Set(G.dead.map(i=>i.id));town.items=town.items.filter(i=>!dead.has(i.id));for(const id of dead){SEEN.items.delete(id);const o=G.ids.get('i'+id);if(o!==undefined){G.ents[o]={key:'none'};G.ids.delete('i'+id)}}}
  if(freshSq.size){closeIn([...freshSq]);smokeAt(freshSq);freshSq.clear()}
  let s=0;for(let c=0;c<CN*CN;c++)if(G.tc[c].length){const[x,z]=sqMid(c);s=Math.max(s,Math.abs(x)+CH/2,Math.abs(z)+CH/2)}s=Math.max(40,s)+12;if(Math.abs(s-span)>4){span=s;shade()}
  lawnLook();seasonName();hideDark();folkSoon();dirty=true;store();ui();
}
