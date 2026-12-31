// moves a whole town sideways; its grids go with it, under new names, so that the rooms still line up
function shiftTown(t,d){
  const to={},lats=newTown().lats;for(const l in t.lats){const L=t.lats[l],std=/^s\d$/.test(l),n=std?'t'+L.s:/^t\d$/.test(l)?l:`g${L.s}_${L.ox+d}_${L.oy}_${L.oz+d}`;to[l]=n;lats[n]={s:L.s,ox:L.ox+d,oy:L.oy,oz:L.oz+d}}
  const key=k=>{const i=k.indexOf(':');return(to[k.slice(0,i)]||k.slice(0,i))+k.slice(i)},at=m=>new Map([...m].map(([k,v])=>{const i=k.indexOf(',');return[(+k.slice(0,i)+d)+','+(+k.slice(i+1)+d),v]}));
  t.lats=lats;for(const m of['cells','jobs','age','rooms','forms'])t[m]=new Map([...t[m]].map(([k,v])=>[key(k),v]));for(const m of['paths','lines','height','rock','sea','lights','wild','banks'])t[m]=at(t[m]);
  t.edits=new Map([...t.edits].map(([k,v])=>{const[x,y,z]=k.split(',').map(Number);return[(x+d)+','+y+','+(z+d),v]}));
  t.items=t.items.map(i=>{i=JSON.parse(JSON.stringify(i).replace(/"([a-z][a-z0-9_-]*):(?=-?\d)/gi,(m,l)=>'"'+(to[l]||l)+':'));for(const o of[i,i.src])if(o)for(const k of['x','z','x0','z0','x1','z1'])if(Number.isFinite(o[k]))o[k]+=d;if(i.pts)i.pts=i.pts.map(p=>[p[0]+d,p[1]+d]);return i});
  for(const l of['t0','t1','t2'])if(lats[l]&&![...t.cells.keys()].some(k=>k.startsWith(l+':')))delete lats[l];return t;
}
/* ---------- Building only what changed ----------
   A city has thousands of rooms, so an edit rebuilds a rectangle round itself and leaves the rest alone.
   SEEN remembers the town as it was last built; diffTown() lists what is different now.            */
const SEEN={cells:new Map(),paths:new Map(),lines:new Map(),height:new Map(),rock:new Map(),sea:new Map(),lights:new Map(),jobs:new Map(),age:new Map(),rooms:new Map(),edits:new Map(),forms:new Map(),wild:new Map(),items:new Map(),opt:''};
const grow=(b,x0,z0,x1,z1)=>{if(x0<b[0])b[0]=x0;if(z0<b[1])b[1]=z0;if(x1>b[2])b[2]=x1;if(z1>b[3])b[3]=z1;return b}, noBox=()=>[1e9,1e9,-1e9,-1e9], hits=(a,b,m=0)=>a[0]<=b[2]+m&&a[2]>=b[0]-m&&a[1]<=b[3]+m&&a[3]>=b[1]-m, inBox=(a,b)=>a[0]>=b[0]&&a[1]>=b[1]&&a[2]<=b[2]&&a[3]<=b[3];
const roomBox=(town,k)=>{const[l,x,y,z]=parseKey(k),L=town.lats[l];if(!L)return null;const b=boxOf(L,x,y,z);return[b.X,b.Z,b.X+b.S-1,b.Z+b.S-1]};
function itemBox(it,town){ // a generous outline of anything the player placed
  if(it.pts){const b=noBox();for(const p of it.pts)grow(b,p[0]-7,p[1]-7,p[0]+7,p[1]+7);return b}
  if(it.x0!==undefined)return[it.x0-7,it.z0-7,it.x1+7,it.z1+7];
  if(it.t==='bridge'){const[a,b]=DV[it.d],n=it.n||1;return grow([it.x-8,it.z-8,it.x+8,it.z+8],it.x+a*n-8,it.z+b*n-8,it.x+a*n+8,it.z+b*n+8)}
  if(it.k&&it.t==='canopy'){const b=roomBox(town,it.k);return b?[b[0]-6,b[1]-6,b[2]+6,b[3]+6]:[it.x||0,it.z||0,it.x||0,it.z||0]}
  if(it.t==='stairs'){const r=it.v===4||it.v===11||it.v===12?10:Math.min(60,(it.Y||0)*2+14);return[it.x-r,it.z-r,it.x+r,it.z+r]}
  const r=THEMED.has(it.k)?(REACH[it.k]?.[it.s]||16)+3:9;return[it.x-r,it.z-r,it.x+r,it.z+r];
}
function diffMap(old,now,cb){ // brings old up to date and reports every key that differs
  let same=0;for(const[k,v]of now){const o=old.get(k);if(o===v)same++;else{if(o!==undefined)same++;old.set(k,v);cb(k,v,o)}}
  if(old.size!==now.size)for(const[k,o]of old)if(!now.has(k)){old.delete(k);cb(k,undefined,o)}
}
function remember(town){for(const m of['cells','paths','lines','height','rock','sea','lights','jobs','age','rooms','edits','forms','wild','banks'])SEEN[m]=new Map(town[m]);SEEN.items=new Map(town.items.map(i=>[i.id,{s:JSON.stringify(i),i}]))}
let lastRun={part:false};
function update(town,opt,G){ // builds as little as it can, and says which squares of land changed
  const os=JSON.stringify([opt,town.land]),whole=()=>{remember(town);SEEN.opt=os;const g=generate(town,opt);lastRun={part:false};g.dirty=null;return g};
  if(!G||G.world!==town.world||SEEN.opt!==os||!SEEN.cells.size&&!SEEN.items.size&&!SEEN.paths.size&&!SEEN.height.size||G.ents.length>60000)return whole();
  const E=noBox(),soft=noBox(),gone=[],cells=[],many=()=>{const w=E[2]-E[0],h=E[3]-E[1];return w>0&&w*h>WS*WS*.3},num=k=>{const i=k.indexOf(',');return[+k.slice(0,i),+k.slice(i+1)]};
  diffMap(SEEN.cells,town.cells,(k,v)=>{const b=roomBox(town,k)||(q=>q&&[q.X,q.Z,q.X+q.S-1,q.Z+q.S-1])(G.byKey.get(k));if(v===undefined)gone.push(k);if(b){grow(E,...b);cells.push(k)}});
  for(const m of['jobs','age','rooms','forms'])diffMap(SEEN[m],town[m],k=>{const b=roomBox(town,k);if(b&&town.cells.has(k)){grow(E,...b);cells.push(k)}});
  diffMap(SEEN.height,town.height,(k,v)=>{const[x,z]=num(k);G.HT[x+WS*z]=v||0;grow(E,x-2,z-2,x+2,z+2)});
  diffMap(SEEN.rock,town.rock,k=>{const[x,z]=num(k);grow(E,x-2,z-2,x+2,z+2)});
  diffMap(SEEN.sea,town.sea,k=>{const[x,z]=num(k);grow(E,x-1,z-1,x+1,z+1)});diffMap(SEEN.lights,town.lights,k=>{const[x,z]=num(k);grow(soft,x-1,z-1,x+1,z+1)});
  diffMap(SEEN.paths,town.paths,(k,v,o)=>{const[x,z]=num(k);G.WET[x+WS*z]=v===4?1:0;grow(v===4||o===4||v===18||o===18?E:soft,x-4,z-4,x+4,z+4)});
  diffMap(SEEN.lines,town.lines,k=>{const[x,z]=num(k);grow(soft,x-1,z-1,x+1,z+1)});
  diffMap(SEEN.wild,town.wild,k=>{const[x,z]=num(k);grow(soft,x-6,z-6,x+6,z+6)});
  diffMap(SEEN.banks,town.banks,k=>{const[x,z]=num(k);grow(soft,x-6,z-6,x+6,z+6)});
  diffMap(SEEN.edits,town.edits,k=>{const[x,,z]=k.split(',').map(Number);grow(soft,x-1,z-1,x+1,z+1)});
  // a wall looks a good way along itself for roads, water and slopes
  for(const w of town.items)if(w.t==='wall'){const b=itemBox(w,town);for(const e of[E,soft])if(e[2]>=e[0]&&!e.wide&&hits(b,e)){e.wide=true;grow(e,e[0]-24,e[1]-24,e[2]+24,e[3]+24)}}
  const left=new Set(SEEN.items.keys()),newer=[],where=new Set(cells);
  for(const i of town.items){const s=JSON.stringify(i),o=SEEN.items.get(i.id);left.delete(i.id);if(!o||o.s!==s){if(o)grow(E,...itemBox(o.i,town));grow(E,...itemBox(i,town));SEEN.items.set(i.id,{s,i:JSON.parse(s)});newer.push(i.id)}}
  for(const id of left){grow(E,...itemBox(SEEN.items.get(id).i,town));SEEN.items.delete(id);newer.push(id);const o=G.ids.get('i'+id);if(o!==undefined){G.ents[o]={key:'none'};G.ids.delete('i'+id)}}
  if(E[2]<E[0]&&soft[2]<soft[0]){for(const it of town.items){const o=G.ids.get('i'+it.id);if(o!==undefined)G.ents[o].item=it}G.dirty=new Set();G.got=new Set();G.dead=[];return G}
  if(many()||cells.length>1500)return whole();
  const hard=E[2]>=E[0];
  if(hard){
    // the storey a changed room belongs to decides on doors and roofs together
    const seen=new Set(),q=[];for(const k of cells){const[l,x,y,z]=parseKey(k);for(const[a,b,c]of[[0,0,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]]){const n=l+':'+(x+a)+','+(y+b)+','+(z+c);if(town.cells.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}}
    for(let i=0;i<q.length&&i<4000;i++){const c=town.cells.get(q[i]),[l,x,y,z]=parseKey(q[i]);grow(E,...roomBox(town,q[i]));for(const[a,b]of DV){const n=l+':'+(x+a)+','+y+','+(z+b);if(town.cells.get(n)===c&&!seen.has(n)){seen.add(n);q.push(n)}}}
    // anything that hangs on a changed room, or on a changed piece, goes with it; joined canopies and decks too
    for(let again=true,n=0;again&&n<4;n++){again=false;for(const it of town.items){if(where.has('i'+it.id))continue;const b=itemBox(it,town);
      if((it.doors||[]).some(e=>where.has(e.k))||(it.decks||[]).some(k=>where.has(k))||it.k&&where.has(it.k)||(it.needs||[]).some(i=>newer.includes(i))||(it.t==='canopy'||it.t==='deck')&&hits(b,E)||it.t!=='deco'&&newer.includes(it.id)){where.add('i'+it.id);if(!inBox(b,E)){grow(E,...b);again=true}}}}
    // out in the open a house counts as alone from further away
    let n=0;for(const e of G.byKey.values())if(e.g&&hits([e.X,e.Z,e.X+e.S,e.Z+e.S],E,40)&&++n>14)break;if(n<=14)grow(E,E[0]-16,E[1]-16,E[2]+16,E[3]+16);
  }
  let I=hard?[E[0]-20,E[1]-20,E[2]+20,E[3]+20]:noBox();if(soft[2]>=soft[0])grow(I,soft[0]-4,soft[1]-4,soft[2]+4,soft[3]+4);
  const dirty=new Set(),got=new Set(),dead=new Set();
  for(let pass=0;pass<4;pass++){
    if((I[2]-I[0])*(I[3]-I[1])>WS*WS*.35)return whole();
    const m=hard?18:12,outer=[Math.max(-P,I[0]-m),Math.max(-P,I[1]-m),Math.min(DX-P-1,I[2]+m),Math.min(DZ-P-1,I[3]+m)],zone=[outer[0]-48,outer[1]-48,outer[2]+48,outer[3]+48];
    const was=new Map();for(const[k,b]of G.plan)if(hits(b,outer)){was.set(k,b);G.plan.delete(k)}
    let items=town.items.filter(i=>hits(itemBox(i,town),outer,4));{const set=new Set(items);for(let n=0,more=true;more&&n<4;n++){more=false;for(const i of town.items)if(!set.has(i)&&(i.t==='canopy'||i.t==='deck')&&items.some(j=>j.t===i.t&&hits(itemBox(i,town),itemBox(j,town),-6))){set.add(i);more=true}items=town.items.filter(i=>set.has(i))}}
    generate(town,opt,G,{inner:I,outer,zone,items,gone});
    for(const f of G.got)got.add(f);for(const d of G.dead)dead.add(d);
    for(let z=Math.floor(Math.max(0,I[1]-1)/CH);z<=Math.floor(Math.min(WS-1,I[3]+1)/CH);z++)for(let x=Math.floor(Math.max(0,I[0]-1)/CH);x<=Math.floor(Math.min(WS-1,I[2]+1)/CH);x++)dirty.add(x+CN*z);
    // a link between buildings that came or went further out: take that in as well
    const J=[...I];for(const[k,b]of was)if(!G.plan.has(k))grow(J,b[0]-4,b[1]-4,b[2]+4,b[3]+4);for(const[k,b]of G.plan)if(hits(b,outer)&&!was.has(k))grow(J,b[0]-4,b[1]-4,b[2]+4,b[3]+4);
    lastRun={part:true,inner:I,pass:pass+1};if(inBox(J,I))break;I=J;
  }
  G.dirty=dirty;G.got=got;G.dead=[...dead];return G;
}
// which kinds of block need a second look once everything stands: 1 tidying, 2 joining up with their neighbours
const CAREL=[],CARE=id=>CAREL[id]??(CAREL[id]=(b=>(['door','plant','lantern','ladder','pot','button','sign','vine'].includes(b.kind)||['sugar_cane','bell','lily_pad','moss_carpet'].includes(b.name)?1:0)|(['stairs','fence','pane','wall'].includes(b.kind)?2:0))(REG[id]));
