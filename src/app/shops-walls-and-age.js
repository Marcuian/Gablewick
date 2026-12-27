/* ---------- 24. Shops, town walls and the age of the next piece ---------- */
function houseRooms(q){ // the rooms of one house: joined up, and in one style
  const l=[q],seen=new Set([q.key]);for(let i=0;i<l.length;i++)for(const[a,b,c]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const r=G.byKey.get(l[i].l+':'+(l[i].x+a)+','+(l[i].y+b)+','+(l[i].z+c));if(r&&r.c===q.c&&!seen.has(r.key)){seen.add(r.key);l.push(r)}}return l;
}
function openShop(q){
  const l=houseRooms(q),j=variant.shop;if(j==='home'&&!l.some(r=>r.job)){notice('This is a home already.');return}if(j!=='home'&&l.every(r=>r.job===j)){notice(`This is ${/^[aeiou]/i.test(JOBS[j].n)?'an':'a'} ${JOBS[j].n.toLowerCase()} already.`);return}
  mark();for(const r of l)if(j==='home')town.jobs.delete(r.key);else town.jobs.set(r.key,j);rebuild();pop(...l.slice(0,60).map(r=>r.key));plop(true);if(justFound)return;
  if(j==='home'){notice('A home again.');return}const f=l.filter(r=>r.g).sort((a,b)=>a.x-b.x||a.z-b.z)[0]||q,n=signOf({...f,job:j});notice(`${JOBS[j].n} opened: “${n.join(' ')}”.${$('o-furn').checked?` Work for a ${JOBS[j].who.toLowerCase()}.`:''}`);
}
// a new room joins the shop it is built on to, and gets the age that is chosen
function settleRooms(keys){for(const k of keys){{const[l,x,y,z]=parseKey(k),b=l+':'+x+','+(y-1)+','+z;if(town.cells.get(b)===town.cells.get(k)&&formOf(town.forms.get(b)).round){const f=copyForm(formOf(town.forms.get(k)));f.round=true;town.forms.set(k,formText(f))}else if(town.cells.get(b)===town.cells.get(k)&&y>1&&formOf(town.forms.get(b)).j.size){const f=copyForm(formOf(town.forms.get(k)));f.j=new Set(formOf(town.forms.get(b)).j);town.forms.set(k,formText(f))}setDet(k)}if(age)town.age.set(k,age);else town.age.delete(k);if(!town.jobs.has(k)){const[l,x,y,z]=parseKey(k),c=town.cells.get(k);for(const[a,b,d]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const n=l+':'+(x+a)+','+(y+b)+','+(z+d);if(town.jobs.has(n)&&town.cells.get(n)===c){town.jobs.set(k,town.jobs.get(n));break}}}}}
let det=0; // detail of the next piece: 0 normal, 1 plain, 2 rich
const setDet=k=>{const f=copyForm(formOf(town.forms.get(k)));f.d=['','p','r'][det];const s=formText(f);if(s)town.forms.set(k,s);else town.forms.delete(k)};
function ageNew(cells,id0){if(det){for(const k of town.cells.keys())if(!cells.has(k))setDet(k);for(const i of town.items)if(i.id>=id0&&MARKLOOK[i.k])i.dt=det}if(!age)return;for(const k of town.cells.keys())if(!cells.has(k))town.age.set(k,age);for(const i of town.items)if(i.id>=id0&&!GREENKINDS.has(i.k))i.age=age}
const GREENKINDS=new Set(['tree','pine','palm','cactus','bamboo','glowtree','mushroom','rails','boat','rocks','garden']);
const tidyKeys=()=>{for(const m of[town.jobs,town.age,town.rooms,town.forms])for(const k of m.keys())if(!town.cells.has(k))m.delete(k)};
function setAge(a){age=a;document.querySelectorAll('#ages button').forEach((b,i)=>b.setAttribute('aria-checked',i===a));store()}
$('ages').innerHTML=AGES.map((n,i)=>`<button role="radio" aria-checked="${i===age}" data-v="${i}">${n}</button>`).join('');
$('ages').onclick=e=>{const b=e.target.closest('button');if(!b)return;setAge(+b.dataset.v);notice(['The next piece is new.','The next piece is old: worn stone and patched roofs. Paint gives it to a house that is there.','The next piece is overgrown, with moss and vines. Paint gives it to a house that is there.','The next piece is a ruin. Paint turns a house that is there into one.'][age])};
const DETSAY=['The next piece gets the usual detail.','The next piece is plain: clean walls, without posts, porches and pots. Paint gives it to a house that is there.','The next piece is rich: more balconies, plants, shutters, lamps and porches. Paint gives it to a house that is there.'];
$('dets').innerHTML=[1,0,2].map(v=>`<button type="button" role="radio" aria-checked="${!v}" data-v="${v}">${['Normal','Plain','Rich'][v]}</button>`).join('');
$('dets').onclick=e=>{const b=e.target.closest('button');if(!b)return;det=+b.dataset.v;for(const o of $('dets').children)o.setAttribute('aria-checked',o===b);notice(DETSAY[det])};
function paintOn(h){ // colour and age together
  const e=h.ent;if(e?.cell){const same=town.cells.get(e.key)===paint,old=town.age.get(e.key)||0;if(same&&old===age&&formOf(town.forms.get(e.key)).d===['','p','r'][det])return;mark();town.cells.set(e.key,paint);if(age)town.age.set(e.key,age);else town.age.delete(e.key);setDet(e.key);rebuild();plop(true)}
  else if(e?.item&&!GREENKINDS.has(e.item.k)&&((e.item.age||0)!==age||MARKLOOK[e.item.k]&&(e.item.dt||0)!==det)){mark();const i=town.items.find(i=>i.id===e.item.id);if(!i){undo.pop();return}if(age)i.age=age;else delete i.age;if(det&&MARKLOOK[i.k])i.dt=det;else delete i.dt;rebuild();plop(true)}
}
// ---- walls
const WALLMAX=1200;
const ringRound=([x0,z0,x1,z1])=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
const wallThere=h=>h?.ent?.item?.t==='wall'?h.ent.item:null, inMap=(x,m=9)=>Math.max(m,Math.min(WS-1-m,Math.round(x)));
function wallTarget(a,b){
  const p=groundOf(a),q=groundOf(b||a);if(!p||!q)return null;const v=variant.wall;let pts,c=0;
  if(v===3){ // round the houses near the click, however many there are
    const near=[...G.byKey.values()].filter(r=>r.y>=0),got=new Set(),l=[];for(const r of near)if(Math.hypot(r.X+r.M-p.x,r.Z+r.M-p.z)<26){got.add(r);l.push(r)}if(!l.length)return{why:'Click among some houses.'};
    for(let i=0;i<l.length;i++)for(const r of near)if(!got.has(r)&&Math.max(r.X-(l[i].X+l[i].S),l[i].X-(r.X+r.S),r.Z-(l[i].Z+l[i].S),l[i].Z-(r.Z+r.S))<20){got.add(r);l.push(r)}
    const m=9+WALLHW[size];pts=ringRound([inMap(Math.min(...l.map(r=>r.X))-m),inMap(Math.min(...l.map(r=>r.Z))-m),inMap(Math.max(...l.map(r=>r.X+r.S))+m),inMap(Math.max(...l.map(r=>r.Z+r.S))+m)]);c=1;
  }else if(v===0){let[x0,z0,x1,z1]=[p.x,p.z,q.x,q.z];const dx=Math.abs(x1-x0),dz=Math.abs(z1-z0);
    const snapTo=(x,z,f)=>{let g=null;for(const i of town.items)if(i.t==='wall')for(const e of i.pts){const d=Math.hypot(e[0]-x,e[1]-z);if(d<6&&(!g||d<g[0]))g=[d,e]}return g&&g[1]};
    if(dx<dz*.14)x1=x0;else if(dz<dx*.14)z1=z0;const s0=snapTo(x0,z0),s1=snapTo(x1,z1);if(s0){if(x1===x0)x1=s0[0];if(z1===z0)z1=s0[1];[x0,z0]=s0}if(s1)[x1,z1]=s1;
    pts=[[inMap(x0,2),inMap(z0,2)],[inMap(x1,2),inMap(z1,2)]];if(Math.hypot(x1-x0,z1-z0)<12)return{why:'Drag further out, at least 12 blocks.',pts};
  }else{let x0=Math.min(p.x,q.x),x1=Math.max(p.x,q.x),z0=Math.min(p.z,q.z),z1=Math.max(p.z,q.z);if(x1-x0<8&&z1-z0<8){const r=[18,24,30][size];x0=p.x-r;x1=p.x+r;z0=p.z-r;z1=p.z+r}[x0,z0,x1,z1]=[inMap(x0),inMap(z0),inMap(x1),inMap(z1)];const least=[18,26,34][size];c=1;
    if(v===1)pts=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];else{const n=24,cx=(x0+x1)/2,cz=(z0+z1)/2,rx=(x1-x0)/2,rz=(z1-z0)/2;pts=[...Array(n)].map((_,i)=>[Math.round(cx+rx*Math.sin(i/n*2*Math.PI)),Math.round(cz-rz*Math.cos(i/n*2*Math.PI))])}
    if(Math.min(x1-x0,z1-z0)<least)return{why:`Drag out a bigger ring, at least ${least} blocks across.`,pts,c}}
  const it={t:'wall',v,s:size,pts,c,x:pts[0][0],z:pts[0][1],th:theme},L=wallLine(it);if(L.L>WALLMAX)return{why:'That is too long. Build it in parts.',pts,c};
  if(c){let road=false;for(const e of L.cols.values())if(e.D<.71){const t=(town.paths.get(e.x+','+e.z)||0)%100;if(t&&t!==4&&t!==8&&t<20){road=true;break}} // no road goes through: a gate on the side that faces you
    if(!road){let best=null;for(let i=0;i<L.N;i++){const[x,z,g]=L.point(i);if(Math.max(Math.abs(g.u),Math.abs(g.w))<.98||G.wet(x,z)||G.cellAt(x,G.ht(x,z)+1,z)||L.corners.some(k=>Math.min(Math.abs(k.i-i),L.N-Math.abs(k.i-i))<9))continue;const d=-(x*Math.sin(view.t)+z*Math.cos(view.t))+Math.abs((x-(pts[0][0]+pts[2][0])/2)*Math.cos(view.t))*.02+Math.abs(i-L.N/2)*.001;const mid=Math.min(...L.corners.map(k=>Math.min(Math.abs(k.i-i),L.N-Math.abs(k.i-i))),99);const sc=d-Math.min(mid,40)*.6;if(!best||sc<best[0])best=[sc,i]}if(best)it.gate=best[1]}}
  return{item:it,pts,c};
}
const wallShow=t=>{const l=(t.c?[...t.pts,t.pts[0]]:t.pts).flatMap((p,i,a)=>{if(!i)return[];const q=a[i-1],n=Math.max(1,Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/6)),o=[];for(let k=0;k<n;k++){const f=e=>{const x=q[0]+(p[0]-q[0])*e/n,z=q[1]+(p[1]-q[1])*e/n;return[x+.5,G.ht(Math.round(x),Math.round(z))+1.3,z+.5]};o.push(f(k),f(k+1))}return o});showLine(l,t.why?'#ff6a4d':'#ffffff')};
AREA.wall={plan(a,b){const w=!b&&wallThere(a);if(w)return{old:w};const t=wallTarget(a,b);return t||null},
  show(t){if(t.old){const b=entBox('i'+t.old.id);if(b)showBox(b,'#ffd27a')}else if(t.pts)wallShow(t);else showBox(null)},
  act(t){if(t.old){const w=town.items.find(i=>i.id===t.old.id);if(!w)return;if(w.th===theme&&w.s===size&&(w.age||0)===age){notice('Pick another theme, size or age first, then click the wall again.');return}mark();w.th=theme;w.s=size;if(age)w.age=age;else delete w.age;rebuild();pop('i'+w.id);plop(true);return}
    if(t.why){notice(t.why);return}mark();const id=nid++,it={...t.item,id};if(age)it.age=age;town.items.push(it);busy('Building the wall…',()=>{rebuild();if(!alive('i'+id)){load(undo.pop());rebuild();notice('That does not fit there.');return}pop('i'+id);plop(true);if(!justFound)notice('A gate opens wherever a path crosses the wall.')})}};
// a wall round a whole new place
function wallPlace(){
  const l=[...town.cells.keys()].map(k=>roomBox(town,k)).filter(Boolean);if(l.length<4)return;const m=8+WALLHW[1],b=[Math.min(...l.map(r=>r[0]))-m,Math.min(...l.map(r=>r[1]))-m,Math.max(...l.map(r=>r[2]))+m,Math.max(...l.map(r=>r[3]))+m].map(v=>inMap(v));
  town.items=town.items.filter(i=>{if(i.t!=='deco'||i.pts)return true;const r=(REACH[i.k]?.[i.s]||2)+5,e=Math.min(Math.abs(i.x-b[0]),Math.abs(i.x-b[2])),f=Math.min(Math.abs(i.z-b[1]),Math.abs(i.z-b[3])),inX=i.x>b[0]-r&&i.x<b[2]+r,inZ=i.z>b[1]-r&&i.z<b[3]+r;return!(e<r&&inZ||f<r&&inX)});
  const was=[size,variant.wall];const it={t:'wall',v:1,s:1,pts:ringRound(b),c:1,x:b[0],z:b[1],th:theme,id:nid++},L=wallLine(it);let road=false;for(const e of L.cols.values())if(e.D<.71&&isRoad(town.paths.get(e.x+','+e.z)||0)||e.D<.71&&[1,2,3,9].includes((town.paths.get(e.x+','+e.z)||0)%100)){road=true;break}
  if(!road)for(let i=0,b0=1e9;i<L.N;i++){const[x,z]=L.point(i);if(G.wet(x,z)||town.paths.get(x+','+z)===4)continue;const d=Math.abs(x-(b[0]+b[2])/2)+Math.abs(z-b[3]);if(d<b0){b0=d;it.gate=i}}
  town.items.push(it);
}
