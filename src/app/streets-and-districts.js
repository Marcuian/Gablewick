/* ---------- 16. Streets, districts and cities ---------- */
const DIST={kind:'town'}, roadAt=(x,z)=>isRoad(town.paths.get(x+','+z)), groundOf=h=>h&&(h.ground?{x:h.x,z:h.z}:{x:Math.max(0,Math.min(WS-1,Math.floor(h.h[0]))),z:Math.max(0,Math.min(WS-1,Math.floor(h.h[2])))});
const planner=()=>city(town,{add:i=>{i.id=nid++;town.items.push(i)},solid:(x,z)=>{const y=G.ht(x,z);return!!(G.cellAt(x,y,z)||G.cellAt(x,y+1,z)||G.cellAt(x,y+3,z))}});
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
  const p=groundOf(a),q=groundOf(b||a);if(!p||!q)return null;let x0=Math.min(p.x,q.x),x1=Math.max(p.x,q.x),z0=Math.min(p.z,q.z),z1=Math.max(p.z,q.z);if(x1-x0<12&&z1-z0<12){x0=p.x-24;x1=p.x+24;z0=p.z-24;z1=p.z+24}
  x0=Math.max(4,x0);z0=Math.max(4,z0);x1=Math.min(WS-5,x1);z1=Math.min(WS-5,z1);
  const e=[edgeOf(0,x0,z0,z1),edgeOf(1,z0,x0,x1),edgeOf(0,x1,z0,z1),edgeOf(1,z1,x0,x1)];return{e,box:[e[0].c,0,e[1].c,e[2].c-e[0].c+1,DIST.kind==='high'?40:12,e[3].c-e[1].c+1],why:Math.min(e[2].c-e[0].c,e[3].c-e[1].c)<26?'Drag out a bigger area, at least 26 blocks each way.':Math.max(e[2].c-e[0].c,e[3].c-e[1].c)>240?'That is too much at once. Try up to 240 blocks each way.':''};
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
    act(s){mark();const c=planner(),n=town.items.length;s.forEach(l=>c.street(...l,size+1,theme));clearGreen(c,n);rebuild();plop(true)}},
  district:{plan:districtPlan,show(d){showBox(d.box,d.why?'#ff6a4d':'#ffffff')},
    act(d){if(d.why){notice(d.why);return}mark();const before=town.cells.size;busy('Building…',()=>{
      const c=planner(),[L,N,Rr,F]=d.e,w=size+1,n=town.items.length,keys=new Set(town.cells.keys()),lay=(e,...l)=>{if(!e.full){c.street(...l,e.w||w,theme);e.w=e.w||w}};
      lay(N,L.c,N.c,Rr.c,N.c);lay(F,L.c,F.c,Rr.c,F.c);lay(L,L.c,N.c,L.c,F.c);lay(Rr,Rr.c,N.c,Rr.c,F.c);
      const g=e=>e.w+WALKW[Math.min(2,e.w-1)]+1;c.district([L.c+g(L),N.c+g(N),Rr.c-g(Rr),F.c-g(F)],DIST.kind,theme,Math.max(1,Math.min(2,w)));clearGreen(c,n);rebuild();
      pop(...[...town.cells.keys()].filter(k=>!keys.has(k)).slice(0,400));plop(true);const m=town.cells.size-before;if(!justFound)notice(m>0?`${m} rooms built. Drag next to this district to go on from its streets.`:'Done. Drag next to it to go on.')})}},
};
function newCity(){
  const pickSize=+(document.querySelector('#csize [aria-checked=true]')?.dataset.v||1),mixed=$('cmix').checked;
  const c=planner();c.whole({size:pickSize,themes:mixed?THEMES.map((_,i)=>i):[theme],river:$('criver').checked});Object.assign(view,{t:.7,p:.62,d:[300,430,560][pickSize],x:0,y:6,z:0});
}
document.querySelectorAll('#csize button').forEach(b=>b.onclick=()=>document.querySelectorAll('#csize button').forEach(o=>o.setAttribute('aria-checked',o===b)));
