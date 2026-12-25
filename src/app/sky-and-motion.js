// the sky through the day: each row is an hour with its colours and light
const DAY=[ // hour, sky, sun, strength, light from above, light from below, its strength, lamps
 [0,'#1b2444','#8ea6ff',.75,'#4a5a96','#222a3a',1.05,1.3],[4.8,'#1f2a4e','#8ea6ff',.7,'#52629c','#262e40',1.05,1.3],[6,'#d9a79a','#ffbd8c',2.3,'#d3c4dc','#7d7a68',1.5,.45],[7.5,'#c9dbe0','#ffdcae',2.2,'#d2e2f4','#87935f',1.4,.08],
 [10,'#bfdfe2','#ffe9c4',2.7,'#d6ecff','#8b9a62',1.5,0],[15,'#bfdfe2','#ffe9c4',2.7,'#d6ecff','#8b9a62',1.5,0],[17.6,'#f0c391','#ffc07e',2.7,'#e6d3d8','#8c8764',1.5,.12],[19,'#d98a6c','#ffa066',2.5,'#c8a8cc','#6d6670',1.45,.7],[20.2,'#4a4470','#9a8ad8',.8,'#5f619e','#2a2e40',1.05,1.2],[21.5,'#1b2444','#8ea6ff',.75,'#4a5a96','#222a3a',1.05,1.3],[24,'#1b2444','#8ea6ff',.75,'#4a5a96','#222a3a',1.05,1.3]];
const cA=new THREE.Color(),cB=new THREE.Color(),mixC=(a,b,k)=>cA.set(a).lerp(cB.set(b),k).clone();
function sunAt(){ // low in the east at six, high at noon, low in the west by evening; the moon has its own place
  if(hour<5.4||hour>19.8)return[-.5,.9,.55]; const k=(hour-5.4)/14.4,a=Math.PI*k;return[Math.cos(a)*.95,.22+Math.sin(a)*.8,.5];
}
let shadeAt=null,glowDay=0;
function shade(){ // the sharp shadows follow the view, in steps, so a whole city need not share one picture
  const r=walker?90:Math.min(span*1.25,Math.max(60,view.d*.62+30)),q=r/5,x=r>=span*1.2?0:Math.round((walker?walker.x-HALF:view.x)/q)*q,z=r>=span*1.2?0:Math.round((walker?walker.z-HALF:view.z)/q)*q,d=sunAt();
  if(shadeAt&&Math.abs(shadeAt[0]-r)<r*.18&&shadeAt[1]===x&&shadeAt[2]===z&&shadeAt[3]===hour)return;shadeAt=[r,x,z,hour];
  const s=sun.shadow.camera,D=r*2+140;s.left=s.bottom=-r;s.right=s.top=r;s.near=5;s.far=D*2;s.updateProjectionMatrix();sun.target.position.set(x,0,z);sun.target.updateMatrixWorld();sun.position.set(...d).normalize().multiplyScalar(D).add(sun.target.position);sun.shadow.normalBias=Math.max(.15,r/260);R.shadowMap.needsUpdate=true;dirty=true;
}
function mood(){
  let i=1;while(DAY[i][0]<hour)i++;const a=DAY[i-1],b=DAY[i],k=(hour-a[0])/(b[0]-a[0]||1),L=n=>a[n]+(b[n]-a[n])*k,sky=mixC(a[1],b[1],k);night=hour<5.6||hour>=19.6;
  scene.background=sky;scene.fog=new THREE.Fog(sky,700,2400);sun.color.copy(mixC(a[2],b[2],k));sun.intensity=L(3);hemi.color.copy(mixC(a[4],b[4],k));hemi.groundColor.copy(mixC(a[5],b[5],k));hemi.intensity=L(6);glow.value=glowDay=L(7);
  cloudMat.color.copy(sky).lerp(cB.set(night?'#2c3764':'#ffffff'),night?.6:.8);stars.material.opacity=Math.max(0,Math.min(1,(glow.value-.7)*1.8));stars.visible=stars.material.opacity>0;puffMat.color.set(night?'#6d7390':'#e9e6e0');
  const d=sunAt(),q=new THREE.Vector3(...d).normalize();disc.userData.d=q;disc.material.color.set(night?'#e6ecff':'#fff3c9');disc.scale.setScalar(night?170:220);
  shade();document.body.classList.toggle('night',night);document.body.style.background='#'+sky.getHexString();$('night').setAttribute('aria-pressed',night);$('hour').value=hour;$('hourv').textContent=String(Math.floor(hour)).padStart(2,'0')+':'+(hour%1?'30':'00');R.shadowMap.needsUpdate=true;dirty=true;
}
// stars, a square sun and moon, and blocky clouds; clouds only show when you are down among the houses
const stars=(()=>{const v=[];for(let i=0;i<700;i++){const a=rnd(i,1,3)*6.283,h=.05+rnd(i,2,3)*.95,r=Math.sqrt(1-h*h);v.push(Math.cos(a)*r*2400,h*2400,Math.sin(a)*r*2400)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));const p=new THREE.Points(g,new THREE.PointsMaterial({color:'#dfe6ff',size:2.2,sizeAttenuation:false,transparent:true,fog:false,depthWrite:false}));p.frustumCulled=false;p.renderOrder=-3;scene.add(p);return p})();
const disc=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({fog:false,depthWrite:false,transparent:true}));disc.renderOrder=-2;disc.frustumCulled=false;scene.add(disc);
const cloudMat=new THREE.MeshBasicMaterial({transparent:true,opacity:.75,fog:false,depthWrite:false}),clouds=new THREE.Group();
for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),cloudMat);m.scale.set(36+rnd(i,1,9)*70,7,22+rnd(i,2,9)*46);m.position.set((rnd(i,3,9)-.5)*1100,150+rnd(i,4,9)*22,(rnd(i,5,9)-.5)*1100);clouds.add(m)}scene.add(clouds);
// smoke: little cubes that rise, drift and shrink above every open fire
const clock={value:0},PUFF=7,puffMat=new THREE.MeshLambertMaterial({transparent:true,opacity:.55,depthWrite:false});
puffMat.onBeforeCompile=s=>{s.uniforms.clock=clock;s.vertexShader='uniform float clock;attribute vec4 rise;\n'+s.vertexShader.replace('#include <begin_vertex>','float k=fract(clock*.085+rise.x);float grow=(.25+k*1.1)*smoothstep(0.,.12,k)*(1.-smoothstep(.65,1.,k));vec3 transformed=position*grow*rise.z+vec3(sin(k*5.+rise.x*20.)*.35+k*k*2.6,k*rise.y,cos(k*4.+rise.x*31.)*.35+k*.8);')};
let puffs=null;
const FIRE=[],isFire=id=>FIRE[id]??(FIRE[id]=REG[id].kind==='campfire');
function smokeAt(sq){
  for(const c of sq||G.tc.keys()){smokes[c]=null;for(const i of G.tc[c]){if(!isFire(G.vox[i]))continue;const x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/(DX*DZ))-YB;let open=true;for(let r=1;r<9&&open;r++)if(isOp(G.get(x,y+r,z)))open=false;if(open)(smokes[c]??=[]).push([x,y,z,REG[G.vox[i]].p.signal_fire==='true'?17:9])}}
  if(puffs){scene.remove(puffs);puffs.geometry.dispose();puffs.dispose();puffs=null}
  let src=smokes.flatMap(l=>l||[]).filter(e=>e[1]<cutY);if(src.length>260)src=src.map(e=>[Math.hypot(e[0]-HALF-view.x,e[2]-HALF-view.z),e]).sort((a,b)=>a[0]-b[0]).map(e=>e[1]);
  src.length=Math.min(src.length,260);if(!src.length)return;
  const g=new THREE.BoxGeometry(1,1,1),r=new Float32Array(src.length*PUFF*4),m=new THREE.Matrix4();puffs=new THREE.InstancedMesh(g,puffMat,src.length*PUFF);
  src.forEach(([x,y,z,h],n)=>{for(let k=0;k<PUFF;k++){const i=n*PUFF+k;puffs.setMatrixAt(i,m.makeTranslation(x+.5-HALF,y+.8,z+.5-HALF));r.set([k/PUFF+rnd(x,y,z,k)*.1,h,h>9?1.25:.85,0],i*4)}});
  g.setAttribute('rise',new THREE.InstancedBufferAttribute(r,4));puffs.frustumCulled=false;puffs.renderOrder=3;scene.add(puffs);
}
let motion=!still&&!window.__quiet,lastDraw=0;
function live(t){ // keeps the picture moving, at most thirty times a second
  if(motion&&!document.hidden&&t-lastDraw>32){clock.value=t/1000;people(t/1000);snowfall(t/1000);clouds.position.x=(t/1000*1.3)%300-150;dirty=true}
  if(!dirty)return;lastDraw=t;stars.position.copy(cam.position);disc.position.copy(disc.userData.d).multiplyScalar(2200).add(cam.position);disc.lookAt(cam.position);clouds.visible=cam.position.y<105;
}
