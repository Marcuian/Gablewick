/* ---------- 16. Streets, districts and cities ---------- */
const DIST={kind:'town'}, roadAt=(x,z)=>isRoad(town.paths.get(x+','+z)), groundOf=h=>h&&(h.ground?{x:h.x,z:h.z}:{x:Math.max(0,Math.min(WS-1,Math.floor(h.h[0]))),z:Math.max(0,Math.min(WS-1,Math.floor(h.h[2])))});
const planner=()=>city(town,{mine:$('cmine').checked,add:i=>{i.id=nid++;town.items.push(i)},solid:(x,z)=>{const y=G.ht(x,z);return!!(G.cellAt(x,y,z)||G.cellAt(x,y+1,z)||G.cellAt(x,y+3,z))}});
function streetPlan(a,b){ // along the longer way first, then round the corner
  const p=groundOf(a),q=groundOf(b||a);if(!p||!q)return null;const dx=Math.abs(q.x-p.x),dz=Math.abs(q.z-p.z),near=(ax,v,lo,hi)=>{for(const e of[0,1,-1,2,-2,3,-3,4,-4]){let n=0,t=0;for(let i=lo;i<=hi;i+=2){t++;if(ax?roadAt(i,v+e):roadAt(v+e,i))n++}if(t>3&&n>t*.8)return v+e}return v};
  if(dx<5&&dz<5)return null;if(dz<5)return[[p.x,p.z,q.x,p.z]];if(dx<5)return[[p.x,p.z,p.x,q.z]];return dx>=dz?[[p.x,p.z,q.x,p.z],[q.x,p.z,q.x,q.z]]:[[p.x,p.z,p.x,q.z],[p.x,q.z,q.x,q.z]];
}
// the edge of a district lies on a street that is already there, when one runs close by
function edgeOf(ax,v,lo,hi){ // ax 0: x is fixed
  let best=null;for(let e=-10;e<=10;e++){let n=0,t=0;for(let i=lo;i<=hi;i+=2){t++;if(ax?roadAt(i,v+e):roadAt(v+e,i))n++}if(n>t*.55)(best??=[]).push([v+e,n/t])}
  if(!best)return{c:v,w:0};const m=best.map(b=>b[0]),l=m[0];let r=l;while(m.includes(r+1))r++;return{c:(l+r)>>1,w:Math.max(1,(r-l)>>1),full:best[0][1]>.97};
}
function districtPlan(a,b){
  const p=groundOf(a),q=groundOf(b||a);if(!p||!q)return null;const open=OPEN.has(DIST.kind);let x0=Math.min(p.x,q.x),x1=Math.max(p.x,q.x),z0=Math.min(p.z,q.z),z1=Math.max(p.z,q.z);if(x1-x0<12&&z1-z0<12){const r=open?PLACES[DIST.kind][1]>>1:24;x0=p.x-r;x1=p.x+r;z0=p.z-r;z1=p.z+r}
  x0=Math.max(4,x0);z0=Math.max(4,z0);x1=Math.min(WS-5,x1);z1=Math.min(WS-5,z1);
  if(open){const n=Math.min(x1-x0,z1-z0),m={village:44,farm:44,castle:36,harbour:40,camp:26,mine:64,hold:104,elven:60,sky:64,lair:88,burrows:44,monastery:64,cove:76,sunken:84,funfair:72,railway:110,vineyard:60,ruins:62,caravan:60,ski:80}[DIST.kind];return{open:[x0,z0,x1,z1],box:[x0,0,z0,x1-x0+1,12,z1-z0+1],why:n<m?`Drag out a bigger area, at least ${m} blocks each way.`:Math.max(x1-x0,z1-z0)>240?'That is too much at once. Try up to 240 blocks each way.':''}}
  const e=[edgeOf(0,x0,z0,z1),edgeOf(1,z0,x0,x1),edgeOf(0,x1,z0,z1),edgeOf(1,z1,x0,x1)];return{e,box:[e[0].c,0,e[1].c,e[2].c-e[0].c+1,DIST.kind==='high'?40:12,e[3].c-e[1].c+1],why:Math.min(e[2].c-e[0].c,e[3].c-e[1].c)<26?'Drag out a bigger area, at least 26 blocks each way.':Math.max(e[2].c-e[0].c,e[3].c-e[1].c)>240?'That is too much at once. Try up to 240 blocks each way.':''};
}
function layRails(s){ // a railway that a cart can follow, over hills and water
  const pts=[[s[0][0],s[0][1]],...s.map(l=>[l[2],l[3]])],len=pts.slice(1).reduce((n,p,i)=>n+Math.abs(p[0]-pts[i][0])+Math.abs(p[1]-pts[i][1]),0);if(len<8){notice('Drag further out for a railway.');return}if(len>400){notice('That is too long. Lay it in two parts.');return}
  for(let i=0;i+1<pts.length;i++){let[x,z]=pts[i];const[a,b]=pts[i+1];for(;;){const y=G.ht(x,z);if(G.cellAt(x,y,z)||G.cellAt(x,y+1,z)||G.cellAt(x,y+2,z)){notice('A building is in the way.');return}if(x===a&&z===b)break;if(x!==a)x+=Math.sign(a-x);else z+=Math.sign(b-z)}}
  mark();const id=nid++;town.items.push({t:'deco',k:'rails',g:1,x:pts[0][0],y:0,z:pts[0][1],s:0,r:0,th:theme,pts,id});rebuild();pop('i'+id);plop(true);notice('Railway laid. Add stations from Landmarks, Medieval.');
}
function clearGreen(c,n0){ // plants and lamps that stood where a street or a house is now
  const fresh=new Set(town.items.slice(n0));town.items=town.items.filter(i=>i.t!=='deco'||fresh.has(i)||!c.taken.has(i.x+','+i.z)&&!roadAt(i.x,i.z));
}
let wait=0;
function busy(say,fn){ // long work: say so first, so that the message is on screen while it runs
  if(window.__quiet){fn();return}clearTimeout(wait);$('load').textContent=say;$('load').hidden=false;dirty=true;wait=setTimeout(()=>{try{fn()}finally{$('load').hidden=true}},60);
}
const AREA={
  street:{plan:streetPlan,show(s){const l=s.flatMap(([a,b,c,d])=>[[a+.5,G.ht(a,b)+1.2,b+.5],[c+.5,G.ht(c,d)+1.2,d+.5]]);showLine(l,'#ffffff')},
    act(s){if(variant.street===1){layRails(s);return}mark();const c=planner(),n=town.items.length;s.forEach(l=>c.street(...l,size+1,theme));clearGreen(c,n);rebuild();plop(true)}},
  district:{plan:districtPlan,show(d){showBox(d.box,d.why?'#ff6a4d':'#ffffff')},
    act(d){if(d.why){notice(d.why);return}if(d.open&&LEGEND.has(DIST.kind)){const o=d.open;for(const q of G.byKey.values())if(q.X+q.S>o[0]&&q.X<=o[2]&&q.Z+q.S>o[1]&&q.Z<=o[3]){notice('This one shapes the land, so it needs open ground without houses.');return}}mark();const before=town.cells.size,id0=nid;busy('Building…',()=>{
      const c=planner(),n=town.items.length,keys=new Set(town.cells.keys());if(d.open)c.district(d.open,DIST.kind,theme);else{const[L,N,Rr,F]=d.e,w=size+1,lay=(e,...l)=>{if(!e.full){c.street(...l,e.w||w,theme);e.w=e.w||w}};
      lay(N,L.c,N.c,Rr.c,N.c);lay(F,L.c,F.c,Rr.c,F.c);lay(L,L.c,N.c,L.c,F.c);lay(Rr,Rr.c,N.c,Rr.c,F.c);
      const g=e=>e.w+WALKW[Math.min(2,e.w-1)]+1;c.district([L.c+g(L),N.c+g(N),Rr.c-g(Rr),F.c-g(F)],DIST.kind,theme,Math.max(1,Math.min(2,w)))}clearGreen(c,n);ageNew(keys,id0);rebuild();
      pop(...[...town.cells.keys()].filter(k=>!keys.has(k)).slice(0,400));plop(true);const m=town.cells.size-before;if(!justFound)notice(CAVES.has(DIST.kind)?'Slide Cutaway down, or walk in, to see the inside.':m>0?`${m} rooms built.${d.open?'':' Drag next to this area to go on from its streets.'}`:'Done.')})}},
};
const CAVES=new Set(['mine','hold','lair','cove']);
const picked=id=>document.querySelector('#'+id+' [aria-checked=true]').dataset.v;
let lastLayout='',lastSaid='';
const nextLayout=()=>{const v=picked('clay');if(v)return v;const l=Object.keys(LAYOUTS).filter(k=>k!==lastLayout);return l[Math.floor(Math.random()*l.length)]}; // never the same one twice in a row
function newPlace(){
  const kind=picked('cplace'),many=!OPEN.has(kind);const c=planner();c.place(kind,$('cmix').checked&&many?THEMES.map((_,i)=>i).sort((a,b)=>(a===theme?-1:b===theme?1:0)):[theme],picked('cwater'),nextLayout());if(many){lastLayout=c.layout;lastSaid=LAYOUTS[c.layout]}else lastSaid='';
  Object.assign(view,{t:.7,p:.6,d:Math.max(120,PLACES[kind][1]*1.28),x:0,y:6,z:0});
}
$('cplace').innerHTML=Object.entries(PLACES).map(([k,v])=>`<button type="button" role="radio" aria-checked="${k==='town'}" data-v="${k}">${v[0]}</button>`).join('');
$('clay').innerHTML=[['','Surprise me'],...Object.entries(LAYOUTS)].map(([k,n])=>`<button type="button" role="radio" aria-checked="${!k}" data-v="${k}">${n}</button>`).join('');
const placeText=()=>{const k=picked('cplace');$('cminebox').hidden=!STYLES.some((s,i)=>i>=OWN0&&s);$('csay').textContent=`${OPEN.has(k)?'About':'Up to'} ${PLACES[k][1]} by ${PLACES[k][1]} blocks.`;{const w=!OPEN.has(k)||['village','farm','harbour','camp','vineyard','caravan','ski'].includes(k);$('cwall').disabled=!w;$('cwall').closest('label').style.opacity=w?1:.45}$('claybox').hidden=OPEN.has(k);$('cmix').disabled=OPEN.has(k);$('cmix').closest('label').style.opacity=OPEN.has(k)?.45:1;$('scity').textContent='Build a '+PLACES[k][0].toLowerCase()};
$('setup').addEventListener('toggle',()=>{placeText();$('clibbox').hidden=!library.length});for(const id of['cplace','cwater','clay'])$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const o of $(id).children)o.setAttribute('aria-checked',o===b);placeText()};placeText();
