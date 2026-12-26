/* ---------- 25. More life: animals in the pens, cats in the streets, boats, mine carts and birds. Only to look at, never exported ---------- */
const LIFE=1800,zoo={list:[],t:0,m:new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial({color:'#fff'}),LIFE)};zoo.m.frustumCulled=false;zoo.m.castShadow=true;zoo.m.visible=false;scene.add(zoo.m);
// each animal is a handful of boxes: [width, height, depth, x, y, z, colour, what it does]; it looks along +z. Colour numbers point into its coat
const BEASTS={
  cow:{sp:.5,coat:[['#4a3526','#e8e2d8'],['#1d1b1a','#ece8e0'],['#8a5a34','#d9c3a0']],box:[[.8,.7,1.3,0,.95,0,0],[.5,.32,.5,0,1.02,-.25,1],[.5,.5,.42,0,1.3,.8,0],[.34,.2,.1,0,1.15,1.03,1],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b],i)=>[.24,.62,.24,a*.26,.31,b*.45,i&1?0:1,'leg',i])]},
  pig:{sp:.6,coat:[['#e8a09a','#d98680']],box:[[.62,.5,.95,0,.56,0,0],[.5,.48,.45,0,.68,.62,0],[.24,.18,.1,0,.6,.88,1],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b],i)=>[.2,.34,.2,a*.18,.17,b*.3,1,'leg',i])]},
  sheep:{sp:.5,coat:[['#f0ece2','#c9ad94'],['#f0ece2','#c9ad94'],['#3a3634','#8a745f'],['#b9b2a6','#c9ad94']],box:[[.8,.72,1.15,0,.86,0,0],[.44,.46,.5,0,1.14,.74,1],[.5,.3,.3,0,1.36,.62,0],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b],i)=>[.2,.52,.2,a*.24,.26,b*.36,1,'leg',i])]},
  hen:{sp:.9,coat:[['#f4f0e6','#e0a030'],['#a8643a','#e0a030']],box:[[.36,.36,.5,0,.44,0,0],[.24,.36,.2,0,.72,.26,0],[.14,.1,.12,0,.76,.4,1],[.08,.14,.06,0,.62,.37,'#c0302a'],[.08,.26,.08,-.09,.13,0,1,'leg',0],[.08,.26,.08,.09,.13,0,1,'leg',1]]},
  cat:{sp:1.3,coat:[['#d8863a','#f2dcc0'],['#2a2826','#2a2826'],['#8a8a88','#e8e6e2'],['#e8e2d4','#b08a5a']],box:[[.26,.26,.62,0,.38,0,0],[.28,.26,.24,0,.52,.4,0],[.12,.08,.06,0,.47,.53,1],[.07,.4,.07,0,.6,-.34,0],[.07,.1,.06,-.09,.69,.4,0],[.07,.1,.06,.09,.69,.4,0],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b],i)=>[.08,.28,.08,a*.08,.14,b*.22,1,'leg',i])]},
  boat:{sp:1.1,coat:[['#7d5a36','#a03a2c'],['#5a3c22','#3f6b8a'],['#b08a5a','#3f7a4a']],box:[[1.1,.16,2,0,.06,0,0],[.14,.42,2,-.55,.26,0,0],[.14,.42,2,.55,.26,0,0],[1.1,.42,.14,0,.26,1,0],[1.1,.42,.14,0,.26,-1,0],[.42,.6,.32,0,.6,-.25,1],[.34,.4,.34,0,1.08,-.25,'#c99873'],[.1,.1,1.5,-.75,.55,-.1,0,'oar',0],[.1,.1,1.5,.75,.55,-.1,0,'oar',1]]},
  cart:{sp:5,coat:[['#6d7073','#3a3a3c'],['#6d7073','#c99a3a'],['#6d7073','#3a3a3c']],box:[[.9,.12,1.1,0,.24,0,0],[.12,.5,1.1,-.42,.48,0,0],[.12,.5,1.1,.42,.48,0,0],[.9,.5,.12,0,.48,.5,0],[.9,.5,.12,0,.48,-.5,0],[.7,.26,.86,0,.5,0,1]]},
  bird:{sp:5,coat:[['#f4f4f0','#3a3f46'],['#3a3d42','#3a3d42']],box:[[.24,.2,.6,0,0,0,0],[.12,.1,.16,0,.02,.36,'#e0a030'],[.8,.06,.3,-.48,.05,0,0,'wing',-1],[.8,.06,.3,.48,.05,0,0,'wing',1],[.2,.05,.24,0,.02,-.4,1]]}};
const grazing=(e,x,z)=>{const y=e.y0;if(Math.abs(G.ht(x,z)-y)>0||G.wet(x,z))return-1;const i=x+P+DX*(z+P)+LAYER*(y+YB),a=G.vox[i],b=G.vox[i+LAYER];return a&&!walkable(a)||b||REG[a].name.endsWith('fence_gate')||x<=e.b[0]||x>=e.b[2]||z<=e.b[1]||z>=e.b[3]?-1:y};
const afloat=(x,z)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(!G.wet(x+a,z+b)||G.ht(x+a,z+b)!==G.ht(x,z)||G.get(x+a,G.ht(x,z),z+b)&&REG[G.get(x+a,G.ht(x,z),z+b)].kind!=='lily_pad'||G.get(x+a,G.ht(x,z)+1,z+b))return-1;const v=G.get(x,G.ht(x,z)-1,z);return v&&REG[v].name==='water'?G.ht(x,z)-.1:-1};
function railRun(it){ // where the carts of one line go: the cells of the track, in order, with their heights
  const o=G.ids.get('i'+it.id);if(o===undefined)return null;const l=blocksOf('i'+it.id).filter(i=>REG[G.vox[i]].kind==='rail'),at=new Map(l.map(i=>[(i%DX-P)+','+(Math.floor(i/DX)%DZ-P),Math.floor(i/LAYER)-YB]));if(at.size<10)return null;
  const ends=k=>{const[x,z]=num(k);return DV.map(([a,b])=>(x+a)+','+(z+b)).filter(n=>at.has(n)&&Math.abs(at.get(n)-at.get(k))<2)};let first=[...at.keys()].find(k=>ends(k).length===1);const loop=!first;first=first||at.keys().next().value;
  const seen=new Set([first]),run=[first];for(let k=first;;){const n=ends(k).find(n=>!seen.has(n));if(!n)break;seen.add(n);run.push(n);k=n}return run.length<10?null:{loop,run:run.map(k=>{const[x,z]=num(k);return[x,at.get(k),z]})};
}
function gatherLife(){
  const before=new Map(zoo.list.map(f=>[f.id,f])),count={};zoo.list=[];if(!G)return;const add=(k,e)=>{const id=k+'|'+(e.b||e.tid||'')+'|'+(count[k+(e.b||e.tid||'')]=(count[k+(e.b||e.tid||'')]||0)+1),was=before.get(id);if(was&&(e.walk==='pen'||e.walk==='street'||e.walk==='boat')&&(e.walk==='pen'?grazing(e,was.x,was.z):e.walk==='boat'?afloat(was.x,was.z):footing(was.x,was.z))>-1){Object.assign(was,{b:e.b,y0:e.y0});zoo.list.push(was);return}if(was&&e.walk==='rail')e.s=Math.min(was.s,e.track.run.length-2);zoo.list.push({id,k,x:0,z:0,px:0,pz:0,y:0,d:0,u:1,wait:Math.random()*2,a:Math.random()*6,n:zoo.list.length,coat:BEASTS[k].coat[(zoo.list.length*7+3)%BEASTS[k].coat.length],...e})};
  for(const it of town.items){ // pens and coops
    if(it.k==='pen'&&zoo.list.length<90){const A=[4,6,9][it.s],C0=[3,4,6][it.s],[w,d]=it.r&1?[C0,A]:[A,C0],b=[it.x-w,it.z-d,it.x+w,it.z+d],y0=G.standAt(it.x,it.z),kind=['cow','sheep','pig','hen'][Math.floor(rnd(it.x,1,it.z,600)*4)],l=[];if((it.age||0)>2)continue;for(let x=b[0]+1;x<b[2];x++)for(let z=b[1]+1;z<b[3];z++)if(grazing({b,y0},x,z)>=0)l.push([x,z]);
      const n=Math.min([3,5,9][it.s],l.length>>2);for(let i=0;i<n;i++){const[x,z]=l[Math.floor((i+.5)/n*l.length)];add(kind,{x,z,px:x,pz:z,y:y0,b,y0,walk:'pen'})}}
    if(it.k==='coop')for(let i=0;i<=it.s;i++){const w=[1,2,3][it.s],[a,b]=it.r===0?[1,0]:it.r===1?[0,1]:it.r===2?[-1,0]:[0,-1],e=(i-it.s/2)*1.7;add('hen',{x:it.x+a*e,z:it.z+b*e,px:it.x+a*e,pz:it.z+b*e,y:G.standAt(it.x,it.z)*0+(blocksOf('i'+it.id).reduce((m,i)=>REG[G.vox[i]].kind==='hopper'?Math.max(m,Math.floor(i/LAYER)-YB+1):m,0)),walk:'sit'})}
  }
  let lines=0;for(const it of town.items)if((it.k==='rails'||it.k==='coaster')&&lines<8){const r=railRun(it);if(!r)continue;lines++;const n=it.k==='coaster'?3:r.run.length>90?2:1;for(let i=0;i<n;i++)add('cart',{tid:it.id,track:r,s:(it.k==='coaster'?i*1.3:i*r.run.length/2)+1,back:1,walk:'rail',fast:it.k==='coaster'?1.5:1})}
  // boats, where the water is wide enough
  const sea=[];for(const[k,t]of town.paths)if(t===4){const[x,z]=num(k);if((x*5+z*11)%47===0&&afloat(x,z)>-1&&afloat(x+2,z)>-1&&afloat(x,z+2)>-1&&afloat(x-2,z-2)>-1)sea.push([x,z])}
  for(let i=0,n=Math.min(6,Math.ceil(sea.length/14));i<n&&sea.length>2;i++){const[x,z]=sea[Math.floor((i+.5)/n*sea.length)];add('boat',{x,z,px:x,pz:z,y:afloat(x,z),walk:'boat'})}
  if(town.cells.size>5){ // cats, and birds overhead
    const l=[];for(const k of town.paths.keys()){const[x,z]=num(k);if((x*3+z*17)%61===0&&footing(x,z)>=0)l.push([x,z])}for(let i=0,n=Math.min(5,l.length>>1);i<n;i++){const[x,z]=l[Math.floor((i+.3)/n*l.length)];add('cat',{x,z,px:x,pz:z,y:G.ht(x,z),walk:'street'})}
    let x=0,z=0,n=0,top=0;for(const q of G.byKey.values()){x+=q.X;z+=q.Z;n++;top=Math.max(top,q.Y+q.H)}const R=Math.min(70,14+Math.sqrt(n)*3);for(let i=0;i<7;i++)add('bird',{cx:x/n+rnd(i,1,3,601)*8,cz:z/n+rnd(i,2,3,601)*8,R:R*(.5+rnd(i,3,3,601)*.7),h:top+9+rnd(i,4,3,601)*9,ph:i*.22+(i>3?3:0),walk:'sky',coat:BEASTS.bird.coat[i>3?1:0]});
  }
}
const ZM=new THREE.Matrix4(),ZR=new THREE.Matrix4(),ZT=new THREE.Matrix4(),ZS=new THREE.Vector3(),ZC=new THREE.Color(),ZE=new THREE.Euler();
function wildlife(t){
  const out=motion&&!!G&&zoo.list.length>0;zoo.m.visible=out;if(!out)return;const dt=Math.min(.1,Math.max(0,t-zoo.t)),dark=hour<5.6||hour>20.4;zoo.t=t;let n=0;
  for(const f of zoo.list){
    const K=BEASTS[f.k];let x,y,z,tilt=0,go=0;
    if(f.walk==='sky'){if(dark)continue;const a=f.ph+t*K.sp/f.R;x=f.cx+Math.cos(a)*f.R;z=f.cz+Math.sin(a)*f.R;y=f.h+Math.sin(t*.5+f.ph*3)*1.5;f.a=-a;}
    else if(f.walk==='rail'){const r=f.track.run,N=r.length,q0=r[Math.max(0,Math.min(N-1,Math.floor(f.s)))];if(f.wait>0&&!f.track.loop)f.wait-=dt;else f.s+=dt*K.sp*f.fast*f.back;if(f.track.loop)f.s=(f.s+N)%N;else if(f.s>N-1.01||f.s<0){f.s=Math.max(0,Math.min(N-1.01,f.s));f.back=-f.back;f.wait=3}
      const i=Math.floor(f.s),e=f.s-i,p0=r[i],p1=r[(i+1)%N]||p0;x=p0[0]+(p1[0]-p0[0])*e;z=p0[2]+(p1[2]-p0[2])*e;const gone=G.get(...p0);if(!gone||REG[gone].kind!=='rail')continue;const h=k=>{const v=G.get(...k);return k[1]+(v&&REG[v].p.shape?.startsWith('asc')?.5:0)};y=h(p0)+(h(p1)-h(p0))*e+.02;if(p0!==p1)f.a+=Math.atan2(Math.sin(Math.atan2(p1[0]-p0[0],p1[2]-p0[2])-f.a),Math.cos(Math.atan2(p1[0]-p0[0],p1[2]-p0[2])-f.a))*Math.min(1,dt*12);tilt=-Math.atan2(h(p1)-h(p0),1)}
    else if(f.walk==='sit'){x=f.x;z=f.z;y=f.y;f.a+=Math.sin(t*.7+f.n)*dt*.8;go=0}
    else{
      const step=f.walk==='pen'?(X,Z)=>grazing(f,X,Z):f.walk==='boat'?afloat:footing;
      if(f.wait>0)f.wait-=dt;else{f.u+=dt*K.sp;if(f.u>=1){f.px=f.x;f.pz=f.z;f.u=0;const ok=e=>{const[a,b]=DV[e],y=step(f.x+a,f.z+b);return y>=0||f.walk==='boat'&&y>-1&&y!==-1?Math.abs(y-f.y)<1.6&&!zoo.list.some(o=>o!==f&&o.walk===f.walk&&Math.abs(o.x-f.x-a)+Math.abs(o.z-f.z-b)<(f.walk==='boat'?4:1)):false},r=Math.random(),l=r<.12?[(f.d+1)&3,f.d,(f.d+3)&3,(f.d+2)&3]:r<.24?[(f.d+3)&3,f.d,(f.d+1)&3,(f.d+2)&3]:[f.d,(f.d+1)&3,(f.d+3)&3,(f.d+2)&3],e=l.find(ok);
          if(e===undefined||f.walk!=='boat'&&(Math.random()<.3||dark&&f.walk==='pen')){f.u=1;f.wait=1+Math.random()*(dark?9:4)}else{f.d=e;f.x+=DV[e][0];f.z+=DV[e][1]}}}
      const u=Math.min(1,f.u),y1=step(f.x,f.z);x=f.px+(f.x-f.px)*u;z=f.pz+(f.z-f.pz)*u;if(y1>-1)f.y+=(y1-f.y)*Math.min(1,dt*12);y=f.y+(f.walk==='boat'?Math.sin(t*1.4+f.n)*.04:0);const want=Math.atan2(DV[f.d][0],DV[f.d][1]);f.a+=Math.atan2(Math.sin(want-f.a),Math.cos(want-f.a))*Math.min(1,dt*(f.walk==='boat'?1.6:6));go=f.wait>0||f.u>=1?0:1;
    }
    if(y>=cutY||n+K.box.length>LIFE)continue;ZR.makeRotationFromEuler(ZE.set(tilt,f.a,0,'YXZ'));ZT.makeTranslation(x+.5-HALF,y,z+.5-HALF).multiply(ZR);
    for(const[w,h,d,bx,by,bz,c,does,i]of K.box){let rx=0,rz=0,oy=0;if(does==='leg')rx=go*Math.sin(t*9*K.sp**.5+(i===0||i===3?0:3.14))*.5;else if(does==='wing')rz=i*Math.sin(t*7+f.ph*9)*.5;else if(does==='oar')rx=go*Math.sin(t*2.4)*.35;
      if(rx||rz){ZM.makeRotationFromEuler(ZE.set(rx,0,rz,'YXZ'));ZM.setPosition(bx,by+oy,bz)}else ZM.makeTranslation(bx,by,bz);ZM.scale(ZS.set(w,h,d));ZM.premultiply(ZT);zoo.m.setMatrixAt(n,ZM);zoo.m.setColorAt(n,ZC.set(typeof c==='string'?c:f.coat[c]));n++}
  }
  zoo.m.count=n;zoo.m.instanceMatrix.needsUpdate=true;if(zoo.m.instanceColor)zoo.m.instanceColor.needsUpdate=true;
}
