/* ---------- 17. Building it for real: cheap blocks, monsters, villagers ---------- */
const DVNOW=()=>VERSIONS[ver].dv, num1=n=>n.toLocaleString('en'), many=(n,one,more)=>`${num1(n)} ${n===1?one:more||one+'s'}`, num=k=>k.split(',').map(Number);
function settle(){if(lastRun.part){flush();regen(true);dirtySq.clear();freshSq.clear()}} // the whole town worked out in one go
var darkMesh=null;
function hideDark(){if(!darkMesh)return;scene.remove(darkMesh);darkMesh.geometry.dispose();darkMesh.material.dispose();darkMesh.dispose();darkMesh=null;dirty=true}
const darkNow=()=>darkSpots(G,town,lightMap(G),homeGround(G,town),DVNOW());
function showDark(){
  hideDark();const l=darkNow();if(!l.length)return 0;const m=new THREE.InstancedMesh(new THREE.BoxGeometry(.8,.9,.8),new THREE.MeshBasicMaterial({color:'#ff3b1f',transparent:true,opacity:.62,depthWrite:false}),l.length),M=new THREE.Matrix4();
  l.forEach((j,i)=>m.setMatrixAt(i,M.makeTranslation(j%DX-P+.5-HALF,Math.floor(j/LAYER)-YB+.5,Math.floor(j%LAYER/DX)-P+.5-HALF)));m.frustumCulled=false;m.renderOrder=5;scene.add(m);darkMesh=m;dirty=true;return l.length;
}
function light(on){ // puts lanterns where monsters could appear, or takes them away again
  mark();town.lights=new Map();regen(true);let r=null;if(on)r=lightUp(G,town,DVNOW());quiet=true;rebuild(true);quiet=false;return r;
}
const hardOnes=()=>{const m=new Map();for(const t of G.tc)for(const i of t){const v=G.vox[i];if(!v)continue;const n=REG[v].name;if(CHEAPER[n])for(const[a,q]of inHand(v))m.set(a,(m.get(a)||0)+q)}return[...m].sort((a,b)=>b[1]-a[1])};
let lastLight='';
function survive(){
  settle();$('v-cheap').checked=!!town.cheap;$('v-lamps').checked=!!town.selflit;const h=town.cheap?[]:hardOnes(),empty=!G.byKey.size&&!town.items.length;
  $('v-hard').textContent=town.cheap?'Rare blocks are swapped for ones you can make early on.':h.length?`Now used: ${h.slice(0,4).map(([n,k])=>`${num1(k)} ${nice(n).toLowerCase()}`).join(', ')}${h.length>4?` and ${h.length-4} more kinds`:''}.`:'No rare blocks in this town.';
  const d=darkNow().length,safe=DVNOW()>=2860;$('v-dark').textContent=empty?'Nothing is built yet.':d?`${many(d,'dark spot')} where monsters could appear.`:'Every spot is lit. Monsters that need the dark can’t appear here.';
  $('v-rule').textContent=(lastLight?lastLight+' ':'')+(safe?'From 1.18 on, monsters need complete darkness.':'Before 1.18, monsters appear in dim light too, so it takes many more lanterns.');
  $('v-show').disabled=!d;$('v-light').disabled=!d;$('v-unlight').hidden=!town.lights.size;
  const c=census(G,town);$('v-pop').textContent=empty?'Nobody could live here yet.':c.beds?`Beds for ${many(c.beds,'villager')}, and ${many(c.jobs,'job')}.`:'No bed that a villager can walk to.';
  $('v-jobs').textContent=[...c.kinds].sort((a,b)=>b[1]-a[1]).map(([n,k])=>`${n} ${k}`).join(', ');
  $('v-tip').textContent=[!empty&&!c.bells?'There is no bell yet. Add a Village bell from Decor, so that the villagers have a place to meet.':'',c.far?`${many(c.far,'bed')} more upstairs, for players: villagers don’t use ladders.`:''].filter(Boolean).join(' ');
}
const openSurvive=()=>{lastLight='';survive();if(!$('survdlg').open)$('survdlg').showModal()};
$('survival').onclick=openSurvive;$('v-close').onclick=()=>$('survdlg').close();
const doing=(say,fn)=>{$('v-dark').textContent=say;$('survdlg').inert=true;setTimeout(()=>{try{fn()}finally{$('survdlg').inert=false;survive()}},window.__quiet?0:40)};
$('v-cheap').onchange=e=>{const on=e.target.checked;mark();town.cheap=on;doing('One moment…',()=>{quiet=true;rebuild(true);quiet=false})};
$('v-lamps').onchange=e=>{const on=e.target.checked;mark();town.selflit=on;doing('One moment…',()=>{quiet=true;rebuild(true);quiet=false})};
$('v-light').onclick=()=>doing('Placing lanterns…',()=>{const r=light(true);lastLight=`Added ${many(r.lamps,'lantern')}.`});
$('v-unlight').onclick=()=>doing('Taking lanterns away…',()=>{light(false);lastLight='Lanterns taken away.'});
$('v-show').onclick=()=>{$('survdlg').close();const n=showDark();notice(`${many(n,'dark spot')} in red. Cutaway shows the ones indoors.`)};
$('v-plan').onclick=()=>{$('survdlg').close();only=null;openPlan()};$('toplan').onclick=()=>{$('dlg').close();openPlan()};

/* ---------- 18. The build plan: one layer at a time, seen from above ---------- */
const plan={c:null,y:0,s:16,ox:0,oy:0,pick:null,list:'layer',done:new Set(),sums:[],land:true,hollow:true}, pc=$('plancv'), px=pc.getContext('2d'), flatC=new Map();
const FLATTOP=new Set(['plant','crop','kelp','lantern','lantern_x','sugar_cane','bamboo']), icons=[], tints=[], tileCv=[];
const tileOf=i=>{if(!tileCv[i]){const c=document.createElement('canvas');c.width=c.height=16;const d=c.getContext('2d'),m=d.createImageData(16,16);m.data.set(TILES[i]);d.putImageData(m,0,0);tileCv[i]=c}return tileCv[i]};
function icon(id){ // what the block looks like from straight above, with marks for what cannot be seen from there
  if(icons[id])return icons[id];const c=document.createElement('canvas');c.width=c.height=32;const d=c.getContext('2d'),b=REG[id],p=b.p;d.imageSmoothingEnabled=false;
  if(FLATTOP.has(b.kind)){if(b.name==='kelp_plant'||b.kind==='kelp'){d.fillStyle='#3f76b8';d.fillRect(0,0,32,32)}const q=boxes(id)[0];d.drawImage(tileOf(q?.[6]??tileFor(b,2)),0,0,32,32)}
  else for(const q of[...boxes(id)].sort((a,b)=>a[4]-b[4])){const[x0,,z0,x1,y1,z1]=q,X=Math.floor(x0),Z=Math.floor(z0),w=Math.max(1,Math.ceil(x1)-X),l=Math.max(1,Math.ceil(z1)-Z);d.drawImage(tileOf(q[6]??tileFor(b,1)),X%16,Z%16,Math.min(w,16-X%16),Math.min(l,16-Z%16),X*2,Z*2,w*2,l*2);const k=(16-Math.min(16,y1))/16*.5;if(k>0&&b.kind!=='carpet'){d.fillStyle=`rgba(0,0,0,${k})`;d.fillRect(X*2,Z*2,w*2,l*2)}}
  const mark=(f)=>{d.beginPath();f();d.lineWidth=5;d.strokeStyle='#0009';d.stroke();d.lineWidth=2.4;d.strokeStyle='#fff';d.stroke()};d.lineJoin=d.lineCap='round';
  if(b.kind==='stairs'&&p.half==='top'||b.kind==='slab'&&p.type==='top')mark(()=>{d.moveTo(10,12);d.lineTo(16,20);d.lineTo(22,12)}); // hangs under the ceiling
  else if(p.facing&&DIRN.includes(p.facing)&&!['stairs','door','ladder','button','rod'].includes(b.kind)){const a=DV[DIRN.indexOf(p.facing)],[u,v]=a;mark(()=>{d.moveTo(16-u*7,16-v*7);d.lineTo(16+u*8,16+v*8);d.moveTo(16+u*2-v*6,16+v*2+u*6);d.lineTo(16+u*8,16+v*8);d.lineTo(16+u*2+v*6,16+v*2-u*6)})}
  else if(p.axis==='x')mark(()=>{d.moveTo(5,16);d.lineTo(27,16)});else if(p.axis==='z')mark(()=>{d.moveTo(16,5);d.lineTo(16,27)});
  const m=d.getImageData(0,0,32,32).data;let r=0,g=0,l=0,n=0;for(let i=0;i<m.length;i+=4)if(m[i+3]>60){r+=m[i];g+=m[i+1];l+=m[i+2];n++}tints[id]=n?[r/n,g/n,l/n]:[90,90,90];return icons[id]=c;
}
function sayBlock(id){
  const b=REG[id],p=b.p,o=[];if(b.kind==='stairs'){o.push('high side '+p.facing);if(p.half==='top')o.push('upside down');if(p.shape&&p.shape!=='straight')o.push(p.shape.startsWith('inner')?'inner corner':'outer corner')}
  else if(b.kind==='slab')o.push({top:'upper half',bottom:'lower half',double:'double'}[p.type]);else if(p.axis)o.push({x:'lying east to west',y:'upright',z:'lying north to south'}[p.axis]);else if(p.facing&&b.kind!=='rail')o.push('facing '+p.facing);
  if(b.kind==='door'||b.kind==='plant'&&p.half)o.push(p.half==='upper'?'upper part':'lower part');if(b.kind==='bed')o.push(p.part==='head'?'pillow end':'foot end');if(b.kind==='trapdoor')o.push(p.half==='top'?'at the top':'at the bottom',p.open==='true'?'open':'shut');
  if(b.kind==='rail'&&p.shape)o.push(p.shape.startsWith('asc')?'climbing '+p.shape.slice(10):{north_south:'north to south',east_west:'east to west'}[p.shape]||'bend '+p.shape.replace('_',' to '));if(p.hanging==='true')o.push('hanging');
  return nice(b.name)+(o.filter(Boolean).length?' ('+o.filter(Boolean).join(', ')+')':'');
}
const itemPic=n=>{const id=ICONOF[n]??(ICONOF[n]=REG.findIndex((b,i)=>i&&inHand(i).some(([a])=>a===n)&&b.p.half!=='top'&&b.p.type!=='top'&&(b.p.axis??'y')==='y'));return id>0?icon(id):null},ICONOF={};
const A0=()=>plan.c.w*plan.c.l, relOf=y=>y+plan.c.y-YB, where=y=>{const r=relOf(y);return r<0?(r===-1?'Dig down 1 block':`Dig down ${-r} blocks`):r===0?'First layer on the ground':`${r+1} blocks up`};
function layerHash(y){const A=A0(),d=plan.c.data;let h=2166136261;for(let i=y*A;i<y*A+A;i++)h=Math.imul(h^(d[i]?hashOf(d[i]):0),16777619);return h>>>0}
const nameHash=[],hashOf=id=>nameHash[id]??(nameHash[id]=[...REG[id].key].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619),7)|1);
const planKey=()=>'gablewick-plan-'+fname()+(only?'-one':'');
function loadTicks(){plan.hash=[];plan.done=new Set();for(let y=0;y<plan.c.h;y++)plan.hash[y]=layerHash(y);try{const s=JSON.parse(localStorage.getItem(planKey())||'{}');for(let y=0;y<plan.c.h;y++)if(s[relOf(y)]===plan.hash[y])plan.done.add(y)}catch{}}
function saveTicks(){const o={};for(const y of plan.done)o[relOf(y)]=plan.hash[y];try{localStorage.setItem(planKey(),JSON.stringify(o))}catch{}}
function openPlan(){ // works from the same blocks as the export
  settle();if(!makePlan()){notice('Build something first, then plan it.');return}
  $('planland').disabled=!!only;$('plandlg').showModal();fitPlan();showPlan();$('planrange').focus();
}
function makePlan(){
  const c=crop(G,plan.land,only);if(!c)return false;if(plan.hollow&&!only)hollowOut(c,G);plan.c=c;plan.pick=null;flatC.clear();plan.counts=[];const A=A0();
  for(let y=0;y<c.h;y++){let n=0;for(let i=y*A;i<y*A+A;i++)if(c.data[i])n++;plan.counts[y]=n}
  loadTicks();plan.y=0;for(let y=0;y<c.h;y++)if(!plan.done.has(y)&&plan.counts[y]){plan.y=y;break}
  $('planrange').max=c.h;$('planrange').min=1;return true;
}
function fitPlan(){const r=pc.getBoundingClientRect();plan.s=Math.min(40,(r.width-44)/plan.c.w,(r.height-44)/plan.c.l);plan.ox=(r.width-plan.c.w*plan.s)/2;plan.oy=(r.height-plan.c.l*plan.s)/2}
const matches=()=>{const n=plan.pick;if(!n)return null;const m=[];return id=>m[id]??(m[id]=inHand(id).some(([a])=>a===n)||n.endsWith('_door')&&REG[id].name===n||n.endsWith('_bed')&&REG[id].name===n)};
function flatOf(y){ // one dot for each block, for looking from far off
  const k=y+'|'+(plan.pick||'');if(flatC.has(k))return flatC.get(k);const {w,l,data}=plan.c,c=document.createElement('canvas');c.width=w;c.height=l;const d=c.getContext('2d'),m=d.createImageData(w,l),A=w*l,hit=matches();
  for(let i=0;i<A;i++){const v=data[y*A+i];if(!v)continue;icon(v);const t=tints[v],f=hit&&!hit(v);m.data.set([t[0],t[1],t[2],f?40:255],i*4)}d.putImageData(m,0,0);if(flatC.size>24)flatC.delete(flatC.keys().next().value);flatC.set(k,c);return c;
}
function paintLayer(d,y,s,ox,oy,W,H,ghost=true){
  const {w,l,data}=plan.c,A=w*l,hit=matches();d.imageSmoothingEnabled=false;d.fillStyle='#e9dcc3';d.fillRect(ox,oy,w*s,l*s);
  if(s<7){if(ghost&&y>0){d.globalAlpha=.3;d.drawImage(flatOf(y-1),ox,oy,w*s,l*s);d.globalAlpha=1}d.drawImage(flatOf(y),ox,oy,w*s,l*s)}
  else{const x0=Math.max(0,Math.floor(-ox/s)),x1=Math.min(w-1,Math.floor((W-ox)/s)),z0=Math.max(0,Math.floor(-oy/s)),z1=Math.min(l-1,Math.floor((H-oy)/s));
    for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){let v=data[y*A+z*w+x],a=1;if(v){if(hit&&!hit(v))a=.18}else if(ghost&&y>0&&(v=data[(y-1)*A+z*w+x]))a=.2;if(!v)continue;d.globalAlpha=a;const X=Math.floor(ox+x*s),Z=Math.floor(oy+z*s);d.drawImage(icon(v),X,Z,Math.floor(ox+x*s+s)-X,Math.floor(oy+z*s+s)-Z)}
    d.globalAlpha=1;d.beginPath();for(let x=x0;x<=x1+1;x++){const X=Math.round(ox+x*s)+.5;d.moveTo(X,Math.max(0,oy));d.lineTo(X,Math.min(H,oy+l*s))}for(let z=z0;z<=z1+1;z++){const Z=Math.round(oy+z*s)+.5;d.moveTo(Math.max(0,ox),Z);d.lineTo(Math.min(W,ox+w*s),Z)}d.lineWidth=1;d.strokeStyle='#2c1b1226';d.stroke()}
  const step=s>=26?1:s>=10?5:s>=3?10:s>=1.4?25:50;d.beginPath();for(let x=0;x<=w;x+=10){const X=Math.round(ox+x*s)+.5;d.moveTo(X,oy);d.lineTo(X,oy+l*s)}for(let z=0;z<=l;z+=10){const Z=Math.round(oy+z*s)+.5;d.moveTo(ox,Z);d.lineTo(ox+w*s,Z)}d.strokeStyle='#2c1b1266';d.stroke();
  d.fillStyle='#fbeedb';d.font='600 13px "Alegreya Sans",sans-serif';const ty=Math.max(15,oy-6),tx=Math.max(24,ox-5);
  const tag=(t,x,y)=>{d.lineWidth=4;d.strokeStyle='#2c1b12';d.lineJoin='round';d.strokeText(t,x,y);d.fillText(t,x,y)};
  d.textAlign='center';for(let x=0;x<w;x++)if((x+1)%step===0||x===0){const X=ox+(x+.5)*s;if(X>26&&X<W-4&&(x||step>1||s>14))tag(x+1,X,ty)}d.textAlign='right';for(let z=0;z<l;z++)if((z+1)%step===0||z===0){const Z=oy+(z+.5)*s+4;if(Z>30&&Z<H-2)tag(z+1,tx,Z)}
}
let planDue=false;function drawPlan(){if(planDue)return;planDue=true;requestAnimationFrame(()=>{planDue=false;if(!plan.c||!$('plandlg').open)return;const r=pc.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1),W=Math.round(r.width*q),H=Math.round(r.height*q);if(pc.width!==W||pc.height!==H){pc.width=W;pc.height=H}px.setTransform(q,0,0,q,0,0);px.clearRect(0,0,r.width,r.height);paintLayer(px,plan.y,plan.s,plan.ox,plan.oy,r.width,r.height);
  if(plan.at){const[x,z]=plan.at;px.lineWidth=2;px.strokeStyle='#d2492e';px.strokeRect(plan.ox+x*plan.s,plan.oy+z*plan.s,plan.s,plan.s)}})}
function planList(){
  const c=plan.c,A=A0();let rows;if(plan.list==='layer')rows=shopping(c.data,plan.y*A,plan.y*A+A);else{const m=new Map();for(let y=0;y<c.h;y++){if(plan.list==='left'&&plan.done.has(y))continue;for(const[n,k]of plan.sums[y]??(plan.sums[y]=shopping(c.data,y*A,y*A+A)))m.set(n,(m.get(n)||0)+k)}rows=[...m].sort((a,b)=>b[1]-a[1])}
  const ul=$('planitems');ul.replaceChildren(...rows.map(([n,k])=>{const li=document.createElement('li'),b=document.createElement('button'),pic=itemPic(n),i=document.createElement('canvas'),t=document.createElement('span'),e=document.createElement('b'),sm=document.createElement('small');i.width=i.height=32;if(pic)i.getContext('2d').drawImage(pic,0,0);t.textContent=nice(n);sm.textContent=stacks(k);if(sm.textContent)t.append(sm);e.textContent=num1(k);b.append(i,t,e);b.setAttribute('aria-pressed',plan.pick===n);b.title='Show where it goes';b.onclick=()=>{plan.pick=plan.pick===n?null:n;flatC.clear();for(const o of ul.querySelectorAll('button'))o.setAttribute('aria-pressed',o===b&&!!plan.pick);drawPlan()};li.append(b);return li}));
  if(!rows.length)ul.innerHTML=`<li class="none">${plan.list==='left'?'All done. Nothing left to gather.':'This layer is empty.'}</li>`;
}
function showPlan(){
  const c=plan.c,y=plan.y;$('planrange').value=y+1;$('planrange').setAttribute('aria-valuetext',`Layer ${y+1} of ${c.h}`);$('planno').textContent=`Layer ${y+1} of ${c.h}`;$('planwhere').textContent=`${where(y)}. ${many(plan.counts[y],'block')}.`;
  $('plandown').disabled=y<=0;$('planup').disabled=y>=c.h-1;const on=plan.done.has(y);$('plandone').textContent=on?'Done. Undo tick':'Layer done, next';$('plandone').setAttribute('aria-pressed',on);
  let a=0,t=0;plan.counts.forEach((n,i)=>{t+=n;if(plan.done.has(i))a+=n});$('planbar').value=t?a/t:0;$('planprog').textContent=`${num1(a)} of ${num1(t)} blocks placed${c.saved&&plan.hollow?`. ${num1(c.saved)} buried ones left out`:''}.`;
  $('planland').checked=plan.land;$('planhollow').checked=plan.hollow;$('planhollow').disabled=!plan.land||!!only;for(const b of $('plantabs').children)b.setAttribute('aria-checked',b.dataset.v===plan.list);
  planList();drawPlan();
}
const goLayer=y=>{plan.y=Math.max(0,Math.min(plan.c.h-1,y));plan.at=null;$('planat').textContent='';showPlan()};
$('planrange').oninput=e=>goLayer(e.target.value-1);$('plandown').onclick=()=>goLayer(plan.y-1);$('planup').onclick=()=>goLayer(plan.y+1);$('planclose').onclick=()=>$('plandlg').close();
$('plandone').onclick=()=>{const y=plan.y;if(plan.done.has(y))plan.done.delete(y);else plan.done.add(y);saveTicks();if(plan.done.has(y)&&y<plan.c.h-1)goLayer(y+1);else showPlan()};
$('plantabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;plan.list=b.dataset.v;showPlan()};
$('planland').onchange=$('planhollow').onchange=()=>{const old=relOf(plan.y);plan.land=$('planland').checked;plan.hollow=$('planhollow').checked;plan.sums=[];if(!makePlan()){plan.land=true;makePlan()}plan.y=Math.max(0,Math.min(plan.c.h-1,old-plan.c.y+YB));fitPlan();showPlan()};
$('plandlg').addEventListener('close',()=>{plan.c=null;plan.sums=[];plan.at=null;flatC.clear();dirty=true});
$('plandlg').addEventListener('keydown',e=>{if(e.target.matches('input[type=range]'))return;if(e.key==='PageUp'||e.key==='ArrowUp'){e.preventDefault();goLayer(plan.y+1)}else if(e.key==='PageDown'||e.key==='ArrowDown'){e.preventDefault();goLayer(plan.y-1)}});
{ // moving about on the plan
  const pts=new Map(),zoom=(f,x,y)=>{const s=Math.max(.6,Math.min(64,plan.s*f)),k=s/plan.s;plan.ox=x-(x-plan.ox)*k;plan.oy=y-(y-plan.oy)*k;plan.s=s;drawPlan()},at=e=>{const r=pc.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  const point=([x,y])=>{const X=Math.floor((x-plan.ox)/plan.s),Z=Math.floor((y-plan.oy)/plan.s),c=plan.c;if(!c||X<0||Z<0||X>=c.w||Z>=c.l){plan.at=null;$('planat').textContent='';drawPlan();return}plan.at=[X,Z];const A=A0(),v=c.data[plan.y*A+Z*c.w+X],u=!v&&plan.y>0&&c.data[(plan.y-1)*A+Z*c.w+X];$('planat').textContent=`Column ${X+1}, row ${Z+1}: `+(v?sayBlock(v):u?'nothing here. Below it: '+sayBlock(u):'nothing here');drawPlan()};
  pc.onpointerdown=e=>{pc.setPointerCapture(e.pointerId);pts.set(e.pointerId,at(e));point(at(e))};
  pc.onpointermove=e=>{const p=at(e),o=pts.get(e.pointerId);if(!o){point(p);return}if(pts.size===1){plan.ox+=p[0]-o[0];plan.oy+=p[1]-o[1]}else{const q=[...pts].find(([i])=>i!==e.pointerId)[1],d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])||1;zoom(d(p,q)/d(o,q),(p[0]+q[0])/2,(p[1]+q[1])/2)}pts.set(e.pointerId,p);drawPlan()};
  pc.onpointerup=pc.onpointercancel=e=>pts.delete(e.pointerId);pc.onpointerleave=()=>{if(!pts.size){plan.at=null;drawPlan()}};
  pc.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0015),...at(e))},{passive:false});$('planin').onclick=()=>{const r=pc.getBoundingClientRect();zoom(1.5,r.width/2,r.height/2)};$('planout').onclick=()=>{const r=pc.getBoundingClientRect();zoom(1/1.5,r.width/2,r.height/2)};$('planfit').onclick=()=>{fitPlan();drawPlan()};
  new ResizeObserver(()=>drawPlan()).observe(pc);
}
async function planFiles(tell=()=>{}){ // every layer as a picture, and the shopping lists as a table
  const c=plan.c,A=A0(),keep=plan.pick,s=Math.max(3,Math.min(24,Math.floor(3000/Math.max(c.w,c.l)))),m=40,cv=document.createElement('canvas'),d=cv.getContext('2d'),out=[],pad=String(c.h).length,csv=['Layer,Where,Block,Count,Full stacks,Left over'];cv.width=Math.max(420,c.w*s+m+14);cv.height=c.l*s+m*2+14;plan.pick=null;flatC.clear();
  for(let y=0;y<c.h;y++){if(!plan.counts[y])continue;tell(`Drawing layer ${y+1} of ${c.h}…`);d.setTransform(1,0,0,1,0,0);d.fillStyle='#2c1b12';d.fillRect(0,0,cv.width,cv.height);paintLayer(d,y,s,m,m*2,cv.width,cv.height);d.textAlign='left';d.fillStyle='#fbeedb';d.font='700 20px "Alegreya Sans",sans-serif';d.fillText(`Layer ${y+1} of ${c.h}. ${where(y)}. North is up.`,m,34);
    const b=await new Promise(r=>cv.toBlob(r,'image/png'));if(!b)throw{message:'Could not draw the plan.'};out.push({name:`layer_${String(y+1).padStart(pad,'0')}.png`,data:new Uint8Array(await b.arrayBuffer())});for(const[n,k]of shopping(c.data,y*A,y*A+A))csv.push([y+1,where(y),nice(n),k,Math.floor(k/64),k%64].join(','))}
  for(const[n,k]of shopping(c.data))csv.push(['All','',nice(n),k,Math.floor(k/64),k%64].join(','));plan.pick=keep;flatC.clear();out.push({name:'shopping_list.csv',data:new TextEncoder().encode(csv.join('\r\n')+'\r\n')});return out;
}
$('plansave').onclick=async()=>{const b=$('plansave');b.disabled=true;try{const z=zip(await planFiles(t=>$('planat').textContent=t));$('planat').textContent='Saving…';await deliver(fname()+'_plan.zip',app?await z.arrayBuffer():z);$('planat').textContent='Plan saved.'}catch(e){$('planat').textContent=e.code==='declined'?'Save cancelled.':e.message||'Could not save the plan.'}b.disabled=false};

/* ---------- 19. People in the streets. They are only for show and are never exported ---------- */
const FOLK=60,ROBES=['#7a4a2c','#8a6a3a','#5b3a8c','#f0eee4','#3f6b3a','#a63a2c','#4a5a6a','#c9a24b'],WALKON=new Set([1,2,3,8,9,10,12,14]);
const folk={list:[],t:0,parts:[['robe',.56,.78,.34,0,.72,0],['head',.42,.5,.42,0,1.36,0,'#c99873'],['nose',.12,.2,.12,0,1.25,.26,'#b5805c'],['arms',.7,.2,.26,0,.98,.18],['left',.2,.36,.22,-.13,.18,0,'#4a3527'],['right',.2,.36,.22,.13,.18,0,'#4a3527']].map(([n,w,h,d,x,y,z,c])=>{const m=new THREE.InstancedMesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c||'#fff'}),FOLK);m.frustumCulled=false;m.castShadow=true;m.visible=false;scene.add(m);return{n,x,y,z,m,own:!c}})};
const footing=(x,z)=>{if(x<0||z<0||x>=WS||z>=WS||!WALKON.has(town.paths.get(x+','+z)%100))return-1;const y=G.ht(x,z),v=G.vox[x+P+DX*(z+P)+LAYER*(y-1+YB)];return v&&REG[v].kind!=='cube'||G.cellAt(x,y,z)||G.cellAt(x,y+1,z)?-1:y};
var folkT=0;function folkSoon(){clearTimeout(folkT);if(motion)folkT=setTimeout(gather,400)}
function gather(){gatherLife(); // some villagers for every place that has houses and streets
  const l=[];if(town.cells.size)for(const k of town.paths.keys()){const[x,z]=num(k);if((x*7+z*13)%29===0&&footing(x,z)>=0)l.push([x,z])}
  const n=Math.min(FOLK,Math.floor(l.length/2),Math.ceil(town.cells.size/3));folk.list=folk.list.filter(f=>footing(f.x,f.z)>=0).slice(0,n);
  for(let i=folk.list.length;i<n;i++){const[x,z]=l[Math.floor((i+.5)/n*l.length)];folk.list.push({x,z,px:x,pz:z,y:G.ht(x,z),d:i&3,u:1,wait:i%5*.4,c:ROBES[i*5%ROBES.length],sp:.9+i%4*.18,a:0})}
  const c=new THREE.Color();for(const p of folk.parts)if(p.own){folk.list.forEach((f,i)=>p.m.setColorAt(i,c.set(f.c)));if(p.m.instanceColor)p.m.instanceColor.needsUpdate=true}
}
const FM4=new THREE.Matrix4(),FR=new THREE.Matrix4(),FO=new THREE.Matrix4();
function people(t){ // called for each picture while Motion is on
  wildlife(t);
  const out=motion&&hour>=6&&hour<=20&&!!G;for(const p of folk.parts)p.m.visible=out&&folk.list.length>0;if(!out)return;const dt=Math.min(.1,Math.max(0,t-folk.t));folk.t=t;let n=0;
  for(const f of folk.list){
    if(f.wait>0)f.wait-=dt;else{f.u+=dt*f.sp;if(f.u>=1){f.px=f.x;f.pz=f.z;f.u=0;const go=e=>{const[a,b]=DV[e],y=footing(f.x+a,f.z+b);return y>=0&&Math.abs(y-G.ht(f.x,f.z))<2&&!folk.list.some(o=>o!==f&&o.x===f.x+a&&o.z===f.z+b)},s=Math.random();let o=[f.d,(f.d+1)&3,(f.d+3)&3];if(s<.08)o=[o[1],o[2],o[0]];else if(s<.16)o=[o[2],o[1],o[0]];const e=o.find(go)??(go((f.d+2)&3)?(f.d+2)&3:-1);if(e<0||s>.985){f.u=1;f.wait=1+Math.random()*3}else{f.d=e;f.x+=DV[e][0];f.z+=DV[e][1]}}}
    const u=Math.min(1,f.u),y0=G.ht(f.px,f.pz),y1=G.ht(f.x,f.z),x=f.px+(f.x-f.px)*u,z=f.pz+(f.z-f.pz)*u,y=y1>y0?(u>.4?y1:y0):u<.6?y0:y1,want=Math.atan2(DV[f.d][0],DV[f.d][1]),turn=Math.atan2(Math.sin(want-f.a),Math.cos(want-f.a));f.a+=turn*Math.min(1,dt*9);f.y+=(y-f.y)*Math.min(1,dt*14);
    const go=f.wait>0||f.u>=1?0:Math.sin(t*7*f.sp+f.d)*.12,hid=f.y>=cutY;FO.makeRotationY(f.a);for(const p of folk.parts){FM4.makeTranslation(p.x,p.y,p.z+(p.n==='left'?go:p.n==='right'?-go:0));if(hid)FM4.makeScale(0,0,0);FR.makeTranslation(x+.5-HALF,f.y,z+.5-HALF).multiply(FO).multiply(FM4);p.m.setMatrixAt(n,FR)}n++}
  for(const p of folk.parts){p.m.count=n;p.m.instanceMatrix.needsUpdate=true}
}
folk.ready=true;
