/* ---------- 30. Natural land ---------- */
const NATR=[4,8,14];
function sow(x,z){ // one touch of the nature brush
  const r=NATR[size],v=variant.nature;let c=false;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const X=x+a,Z=z+b,d=Math.hypot(a,b);if(!onMap(X,Z)||d>r+.3-rnd(X>>1,8,Z>>1,630)*Math.min(3,r*.3))continue;if(wildOf(town,X,Z)===v)continue;const k=X+','+Z;town.wild.delete(k);if(wildOf(town,X,Z)!==v)town.wild.set(k,v);c=true}return c;
}
$('cland').innerHTML=['None',...WILDS.slice(1)].map((n,i)=>`<button type="button" role="radio" aria-checked="${!i}" data-v="${i}">${n}</button>`).join('');
$('cland').onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const o of $('cland').children)o.setAttribute('aria-checked',o===b)};
const landRound=r=>{const k=+picked('cland');town.land=k?{k,x:HALF,z:HALF,r:Math.min(HALF-6,r)}:null};
/* ---------- 31. Shapes ---------- */
function setForm(rooms,fn){for(const q of rooms){const f=copyForm(formOf(town.forms.get(q.key)));fn(f,q);const s=formText(f);if(s)town.forms.set(q.key,s);else town.forms.delete(q.key)}}
function shapeAct(h){
  const q0=h?.ent;if(!q0?.cell){notice('Click a house.');return}const v=variant.shape,up=(q,n=1)=>{const r=G.byKey.get(`${q.l}:${q.x},${q.y+n},${q.z}`);return r&&r.c===q.c?r:null};let top=q0;while(up(top))top=up(top);
  const tops=houseRooms(top).filter(r=>r.y===top.y&&r.up<=0),flatStyle=top.m.castle||top.m.flat,face=faceOf(q0,h.h);let l=tops,fn,check=null,say='';
  if(v==='round'){l=[];let b=q0;while(up(b,-1))b=up(b,-1);for(;b;b=up(b))l.push(b);if(!l.some(q=>[0,1,2,3].some(n=>!G.nb(q,n&1?1:3)&&!G.nb(q,n&2?2:0)))){notice('A round tower needs at least one free corner.');return}const on=!q0.f.round;fn=f=>{f.round=on};say=on?'Round. Click again for square corners.':'Square again.'}
  else if(v==='hip'||v==='turn'||v==='terrace'){
    if(top.up!==0){notice('Something stands on this roof.');return}if(v!=='terrace'&&(flatStyle||top.m.look==='japanese')){notice(flatStyle?'This style has a flat roof. Try another style, or a chimney.':'Japanese roofs are hipped already.');return}if(v==='terrace'&&flatStyle){notice('This roof is flat already.');return}
    if(v==='turn'){if(top.f.roof==='h'||top.f.roof==='f'){notice('Only a gabled roof can turn.');return}const r=tops.filter(q=>q.ridge);if(!r.length){notice('This roof runs along the house. Only the roof of a square house can turn.');return}l=r;const to=(top.ridge||r[0].ridge)==='x'?'z':'x';fn=f=>{f.roof=to}}
    else{const c=v==='hip'?'h':'f',on=top.f.roof!==c;fn=f=>{f.roof=on?c:''};say=on?(c==='h'?'Hipped roof. It follows the corner of an L-shaped house.':'A roof terrace. Click again for the old roof.'):'The old roof is back.'}}
  else if(v==='curved'||v==='halfhip'){
    if(top.up!==0){notice('Something stands on this roof.');return}if(flatStyle||top.m.look==='japanese'){notice(flatStyle?'This style has a flat roof. Try another style.':'Japanese roofs are curved already.');return}if(top.f.round||top.f.roof==='h'||top.f.roof==='f'){notice('Only a gabled roof can do that.');return}
    const c=v==='curved'?'c':'k',on=top.f.s!==c;if(on&&v==='halfhip'&&top.m.steep&&top.S){notice('This roof is too steep for that. Try a curved roof, or another style.');return}if(on&&v==='curved'&&top.m.steep){notice('This roof is steep already.');return}fn=f=>{f.s=on?c:''};say=on?(c==='c'?'A curved roof: gentle at the edge, steep at the top.':'The ends of the roof lean back now.'):'The old roof is back.'}
  else if(v==='turret'){
    if(top.up!==0){notice('A corner tower goes on the top floor. Something stands on this one.');return}if(top.f.round){notice('This is a round tower already.');return}const n=(h.h[0]>top.X+top.S/2?1:0)+(h.h[2]>top.Z+top.S/2?2:0),on=!top.f.u.has(n),k0=top.key;l=[top];fn=f=>{on?f.u.add(n):f.u.delete(n)};if(on){say='A small tower on the corner nearest to your click.';const was=top.towers||0;check=()=>(G.byKey.get(k0).towers||0)>was}else say='The corner is plain again.'}
  else if(v==='garden'){
    let b=q0;while(up(b,-1))b=up(b,-1);if(face>3){notice('Click the wall where the garden should be.');return}if(!b.g||G.nb(b,face)!==0){notice('A garden needs open ground beside the wall.');return}const row=[b];for(const s of face&1?[[0,1],[0,-1]]:[[1,0],[-1,0]])for(let n=1;n<12;n++){const r=G.byKey.get(`${b.l}:${b.x+s[0]*n},${b.y},${b.z+s[1]*n}`);if(!r||r.c!==b.c||!r.g||G.nb(r,face)!==0)break;row.push(r)}
    l=row;const on=!b.f.y.has(face);fn=f=>{on?f.y.add(face):f.y.delete(face)};if(on){const k0=b.key;say='A garden for this house. Every one is a bit different.';check=()=>{const q=G.byKey.get(k0);return!!(q.yards&&q.yards.has(face))}}else say='The garden is gone.'}
  else if(v==='wheel'){
    let b=q0;while(up(b,-1))b=up(b,-1);if(face>3){notice('Click a wall that stands beside water.');return}if(!b.g||G.nb(b,face)!==0){notice('A mill wheel needs a free wall on the ground floor.');return}l=[b];const on=!b.f.m.has(face);fn=f=>{on?f.m.add(face):f.m.delete(face)};if(on){const k0=b.key;say='The wheel hangs in the water.';check=()=>!!G.byKey.get(k0).wheel}else say='The wheel is gone.'}
  else if(v==='balcony'||v==='bay'){
    if(face>3){notice('Click a wall.');return}if(v==='balcony'&&q0.g){notice('A balcony needs an upper floor.');return}if(G.nb(q0,face)!==0){notice('Something is built against this wall.');return}l=[q0];const s=v==='balcony'?'b':'w',o=s==='b'?'w':'b',on=!q0.f[s].has(face);fn=f=>{f[o].delete(face);on?f[s].add(face):f[s].delete(face)};
    if(on)check=()=>{const q=G.byKey.get(q0.key),[x,z]=G.at(q,face,q.M,s==='b'?2:1);return!!G.get(x,q.Y+(s==='b'?0:2),z)};}
  else if(v==='chimney'){if(top.up!==0){notice('Something stands on this roof.');return}const n=(h.h[0]>top.X+top.S/2?1:0)+(h.h[2]>top.Z+top.S/2?2:0),on=!top.f.c.has(n);l=[top];fn=f=>{on?f.c.add(n):f.c.delete(n);if(!on&&!f.c.size)f.p=true}}
  else if(v==='jetty'){
    if(face>3){notice('Click a wall of an upper floor.');return}if(q0.g){notice('Only an upper floor can stick out. Click one of those.');return}if(q0.f.round){notice('A round tower keeps its wall.');return}if(G.nb(q0,face)!==0){notice('Something is built against this wall.');return}
    const row=[q0];for(const s of face&1?[[0,1],[0,-1]]:[[1,0],[-1,0]])for(let n=1;n<40;n++){const r=G.byKey.get(`${q0.l}:${q0.x+s[0]*n},${q0.y},${q0.z+s[1]*n}`);if(!r||r.c!==q0.c||G.nb(r,face)!==0)break;row.push(r)}l=[];for(const r of row)for(let e=r;e&&G.nb(e,face)===0;e=up(e))l.push(e);
    const on=!q0.f.j.has(face);fn=f=>{on?f.j.add(face):f.j.delete(face);if(on){f.b.delete(face);f.w.delete(face)}};if(on){say='This floor sticks out now, and so do the floors above it.';check=()=>{const q=G.byKey.get(q0.key);return!!(q.built&&q.built.has(face))}}else say='The wall is flat again.'}
  else if(v==='wing'){
    let b=q0;while(up(b,-1))b=up(b,-1);if(face>3){notice('Click a wall.');return}if(!b.g||G.nb(b,face)!==0){notice('A wing needs a free wall on the ground.');return}l=[b];const on=!b.f.g.has(face);fn=f=>{on?f.g.add(face):f.g.delete(face);if(on)f.w.delete(face)};
    const D=5;if(on)for(let a=0;a<b.S;a++)for(let k=1;k<D;k++){const[x,z]=G.at(b,face,a,k);for(let y=b.Y+1;y<b.Y+3;y++){const e=G.ents[G.own[(y+YB)*LAYER+(z+P)*DX+x+P]];if(G.get(x,y,z)&&e&&e.item&&['stairs','bridge','deck','canopy','wall'].includes(e.item.t)){notice('Something stands in the way there.');return}}}
    if(on){const k0=b.key;say='A side wing, open to the room behind it.';check=()=>{const q=G.byKey.get(k0);return!!(q.built&&q.built.has(face))}}else say='The wing is gone.'}
  else if(v==='passage'){
    let b=q0;while(up(b,-1))b=up(b,-1);if(!b.g){notice('A passage runs through the ground floor.');return}if(face>3){notice('Click the wall where the passage should start.');return}const ax=face&1?'x':'z',on=b.f.t!==ax,[dx,dz]=face&1?[1,0]:[0,1];l=[b];
    for(const s of[1,-1])for(let n=1;n<40;n++){const r=G.byKey.get(`${b.l}:${b.x+dx*n*s},${b.y},${b.z+dz*n*s}`);if(!r||r.c!==b.c||!r.g)break;l.push(r)}
    fn=f=>{f.t=on?ax:''};if(on){const k0=b.key;say='A passage right through the house. A path or a street can run through it.';check=()=>G.byKey.get(k0).pass}else say='The passage is closed.'}
  else{const all=houseRooms(q0),had=all.some(r=>{const f=copyForm(formOf(town.forms.get(r.key)));f.d='';const s=formText(f);return s&&s!=='p'}),bare=!had&&all.some(r=>formOf(town.forms.get(r.key)).p);l=all;fn=(f,q)=>{const d0=f.d;Object.assign(f,copyForm(PLAINFORM));f.d=d0;f.p=!bare&&q.up<=0};say=bare?'The house decides on its chimneys itself again.':'Plain, and without chimneys.'}
  mark();setForm(l,fn);rebuild();if(check&&!check()){load(undo.pop());rebuild();notice(v==='wheel'?'A mill wheel needs water right beside this wall, along most of it, and no door there. The River tool can place a whole mill.':v==='turret'?'A corner tower does not fit there. It needs a corner with free air on both sides, away from a door.':v==='garden'?'A garden needs open, level ground beside the wall, without streets.':v==='jetty'?'This floor can not stick out here. It needs free air in front and a floor below.':v==='wing'?'A wing does not fit there. It needs 4 blocks of open ground without a door, a path or a tree.':v==='passage'?'A passage needs open, level ground at both ends, and another room with a way up to the floors above.':v==='bay'?'A bay window does not fit there. It needs a wall without a door and some room in front.':'A balcony does not fit there.');return}pop(...l.slice(0,60).map(r=>r.key));plop(true);if(say)notice(say);
}
/* ---------- 32. Streets: roundabouts, crossings and signs ---------- */
const solidNow=(x,z)=>{const y=G.ht(x,z);return!!(G.cellAt(x,y,z)||G.cellAt(x,y+1,z)||G.cellAt(x,y+3,z))};
const oldStreet=AREA.street;
AREA.street={
  plan(a,b){return variant.street<2||variant.street===5?oldStreet.plan(a,b):{spot:groundOf(a),ent:a.ent}},
  show(s){if(!s.spot)return oldStreet.show(s);const{x,z}=s.spot,r=variant.street===2?RING[size][1]+2:1;showBox([x-r,G.ht(x,z),z-r,2*r+1,variant.street===4?3:.4,2*r+1],'#ffffff')},
  act(s){
    if(!s.spot){if(variant.street===1){oldStreet.act(s);return}mark();let dug=0;if(variant.street===0)for(const l of s)dug+=gradeRoad(town,l,size+1,solidNow);const c=planner(),n=town.items.length;s.forEach(l=>c.street(...l,size+1,theme));clearGreen(c,n);rebuild();plop(true);if(dug&&!justFound)notice('The street runs through the hill in a tunnel. Slide Cutaway down to see it.');return}
    const{x,z}=s.spot;if(variant.street===4){signAct(s.spot,s.ent);return}
    mark();const why=variant.street===2?roundabout(town,x,z,size,theme,{solid:solidNow,add:i=>{i.id=nid++;town.items.push(i)}}):zebra(town,x,z,theme);if(why){load(undo.pop());notice(why);return}rebuild();plop(true)}};
let signId=0;
function signAct(p,ent){
  if(ent?.item?.k==='roadsign'){const i=town.items.find(i=>i.id===ent.item.id);if(!i)return;signId=i.id;[0,1,2].forEach(n=>$('sign'+n).value=i.text?.[n]||'');$('signdlg').showModal();return}
  const{x,z}=p;if(roadAt(x,z)){notice('Put the sign beside the street, on the pavement.');return}if(G.wet(x,z)||solidNow(x,z)){notice('A sign needs open ground.');return}
  let r=0;for(let n=1;n<9&&!r;n++){if(roadAt(x+n,z)||roadAt(x-n,z)){r=2;break}if(roadAt(x,z+n)||roadAt(x,z-n))break}const[a,b]=streetName(x,z);place({item:{t:'deco',k:'roadsign',s:0,r:r?1:0,g:1,x,y:G.standAt(x,z),z,text:['',a,b]},say:`${a} ${b}. Click the sign to give it another name.`});
}
$('signok').onclick=()=>{const i=town.items.find(i=>i.id===signId);$('signdlg').close();if(!i)return;mark();i.text=[0,1,2].map(n=>$('sign'+n).value.trim().slice(0,15));rebuild();plop(true)};$('signno').onclick=()=>$('signdlg').close();

/* ---------- 33. Rivers and lakes ---------- */
const solidWide=(x,z)=>{for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])if(solidNow(x+a,z+b))return true;return false};
const RIVW=[2,4,7],LAKER=[7,13,22];
AREA.river={
  plan(a,b){return isNaN(variant.river)?groundOf(a)&&{side:a}:AREA.river.trace(a,b)},
  trace(a,b){const g=groundOf(a);if(!g)return null;if(!b)return{at:g};const q=groundOf(b);if(!q)return stroke?.pts?.length>1?{pts:stroke.pts}:null;if(stroke){const l=stroke.pts||(stroke.pts=[[g.x,g.z]]),e=l.at(-1);if(Math.hypot(q.x-e[0],q.z-e[1])>=3)l.push([q.x,q.z]);return{pts:l}}const l=AREA.river.last||[[g.x,g.z]];return{pts:[...l,[q.x,q.z]]}},
  show(p){if(!p.pts)return;AREA.river.last=p.pts;showLine(p.pts.map(([x,z])=>[x+.5,G.ht(x,z)+1.2,z+.5]),'#59b6ff')},
  act(p){
    if(p.side){waterAct(p.side);return}
    const look=variant.river,l=p.pts;if(l&&l.length>1&&Math.hypot(l[0][0]-l.at(-1)[0],l[0][1]-l.at(-1)[1])<6&&l.length<4){notice('Drag further for a river, or just click for a lake.');return}
    const solid=solidWide;mark();const r=l?carveRiver(town,l,RIVW[size],look,solid):digLake(town,p.at.x,p.at.z,LAKER[size],look,solid);AREA.river.last=null;
    if(!r.n){load(undo.pop());notice(r.why||'There is no room for water here.');return}rebuild();plop(true);if(!justFound)notice(r.roads?'The water cut through a road. Drag the Bridge tool across it to join it again.':r.falls?'The river falls with the land. Raise a hill first for bigger waterfalls.':l?'River made. Draw another one from its end to go on.':'Lake made.');
  }};

/* ---------- 34. Surprise house: a different one with every click ---------- */
let dream=null;
function dreamHouse(){
  if(dream&&dream.theme===theme)return dream;const R=Math.random,cand=STYLES.map((s,i)=>[s,i]).filter(e=>e[0]&&!e[0].mine&&e[0].t===theme&&!e[0].castle).map(e=>e[1]),l=new Map([['0,0',1+Math.floor(R()*3)]]),n=2+Math.floor(R()*4);
  for(let t=0;l.size<n&&t<60;t++){const q=[...l.keys()][Math.floor(R()*l.size)].split(',').map(Number),[a,b]=DV[Math.floor(R()*4)],x=q[0]+a,z=q[1]+b;if(l.has(x+','+z))continue;const xs=[...l.keys(),x+','+z].map(k=>k.split(',').map(Number)),w=i=>Math.max(...xs.map(e=>e[i]))-Math.min(...xs.map(e=>e[i]));if(w(0)>2||w(1)>2)continue;l.set(x+','+z,1+Math.floor(R()*R()*3.4))}
  const c=[...l].map(([k,f])=>[...k.split(',').map(Number),f]),x0=Math.min(...c.map(e=>e[0])),z0=Math.min(...c.map(e=>e[1]));return dream={theme,l:c.map(([x,z,f])=>[x-x0,z-z0,f]),c:cand[Math.floor(R()*cand.length)]};
}
function dreamForms(l,X,Y,Z,cells){
  const R=Math.random,m=STYLES[dreamHouse().c],F=new Map(cells.map(([x,z,f])=>[x+','+z,f])),form=(x,y,z,w)=>{const k=`${l}:${X+x},${Y+y},${Z+z}`;if(!town.cells.has(k))return;const f=copyForm(formOf(town.forms.get(k)));w(f);const s=formText(f);if(s)town.forms.set(k,s)},pick=a=>a[Math.floor(R()*a.length)],flat=!!m.flat,rf=flat||m.look==='japanese'?'':pick(['','','c','k','h']),jd=R()<.5?Math.floor(R()*4):-1;
  for(const[x,z,f]of cells)for(let y=0;y<f;y++)form(x,y,z,o=>{o.d='r';if(y===f-1){if(rf==='h')o.roof='h';else if(rf)o.s=rf}if(y&&jd>=0)o.j.add(jd)});
  const tall=[...cells].sort((a,b)=>b[2]-a[2])[0];if(R()<.55)form(tall[0],tall[2]-1,tall[1],o=>o.u.add(Math.floor(R()*4)));else if(tall[2]>2&&R()<.4)for(let y=0;y<tall[2];y++)form(tall[0],y,tall[1],o=>{o.round=true;o.j.clear()});
  const wall=()=>{const c=pick(cells),d=Math.floor(R()*4);return F.has((c[0]+DV[d][0])+','+(c[1]+DV[d][1]))?null:[c,d]};
  for(let n=0;n<14;n++){const w=wall();if(!w)continue;const[[x,z,f],d]=w;if(n<4)form(x,0,z,o=>{if(!o.g.size)o.y.add(d)});else if(n<6)form(x,0,z,o=>{if(!o.y.has(d))o.g.add(d)});else if(f>1&&n<10)form(x,1+Math.floor(R()*(f-1)),z,o=>{if(!o.j.has(d)&&!o.w.has(d))o.b.add(d)});else form(x,Math.floor(R()*f),z,o=>{if(!o.j.has(d)&&!o.b.has(d)&&!o.g.has(d))o.w.add(d)})}
  if(R()<.6)form(tall[0],tall[2]-1,tall[1],o=>o.c.add(Math.floor(R()*4)));
}

/* ---------- 35. What stands at the water: a bridge, a mill or a dock that finds its own place ---------- */
const clearSpot=(x,z)=>{if(!onMap(x,z)||solidNow(x,z)||isRoad(town.paths.get(x+','+z)))return false;const k=x+','+z;return!town.sea.has(k)&&!((town.rock.get(k)||0)>0)};
const itemsHere=(x0,z0,x1,z1)=>town.items.some(i=>i.t!=='deco'&&(b=>b[2]-b[0]<200&&b[0]<=x1&&b[2]>=x0&&b[1]<=z1&&b[3]>=z0)(i.x0!==undefined?[i.x0,i.z0,i.x1,i.z1]:i.pts?[Math.min(...i.pts.map(p=>p[0]))-2,Math.min(...i.pts.map(p=>p[1]))-2,Math.max(...i.pts.map(p=>p[0]))+2,Math.max(...i.pts.map(p=>p[1]))+2]:i.t==='bridge'?(([a,b])=>[Math.min(i.x,a)-3,Math.min(i.z,b)-3,Math.max(i.x,a)+3,Math.max(i.z,b)+3])([i.x+DV[i.d][0]*(i.n||1),i.z+DV[i.d][1]*(i.n||1)]):[i.x-3,i.z-3,i.x+3,i.z+3]));
function waterside(h){
  const p=h&&groundOf(h);if(!p)return null;const v=variant.river;if(!nearWater(G.wet,p.x,p.z))return{why:'Click on water, or close to it.',box:[p.x,G.ht(p.x,p.z),p.z,1,1,1]};
  if(v==='bridge')return spanWater({...h,ground:true})||{why:'Click on the water that the bridge should cross.'};
  if(v==='mill'){const S=SIZES[size].S,s=millSpot(town,p.x,p.z,S,clearSpot,1)||millSpot(town,p.x,p.z,S,clearSpot,0);if(!s)return{why:'No room for a mill here. It needs open, fairly level ground beside the water.'};const a=s.at(-s.M,1-S*(1+s.back)),b=s.at(S-1-s.M,0),X=Math.min(a[0],b[0]),Z=Math.min(a[1],b[1]),X1=Math.max(a[0],b[0]),Z1=Math.max(a[1],b[1]);if(itemsHere(X,Z,X1,Z1))return{why:'Something stands in the way there.'};return{mill:s,X,Z,box:[X,s.L,Z,X1-X+1,SIZES[size].H*2,Z1-Z+1]}}
  const s=dockSpot(town,p.x,p.z,size,clearSpot);if(!s)return{why:'The water is too narrow for a dock here.'};const r=s.decks[0];if(itemsHere(r.x0,r.z0,r.x1,r.z1))return{why:'Something stands in the way there.'};return{dock:s,box:[r.x0,s.y,r.z0,r.x1-r.x0+1,1,r.z1-r.z0+1]};
}
const houseStyle=()=>{const s=STYLES[paint];if(s&&s.t===theme&&!s.castle)return paint;const l=STYLES.map((q,i)=>i).filter(i=>STYLES[i]&&!STYLES[i].mine&&STYLES[i].t===theme&&!STYLES[i].castle);return l[Math.floor(Math.random()*l.length)]};
function waterAct(h){
  const t=waterside(h);if(!t)return;if(t.why){notice(t.why);return}if(t.item){place(t);return}mark();
  if(t.dock){const s=t.dock;for(const r of s.decks)town.items.push({t:'deck',v:6,s:size,y:s.y,...r,doors:[],th:theme,id:nid++});rebuild();plop(true);if(!justFound)notice('A dock on the nearest bank.');return}
  const s=t.mill,{S}=SIZES[size],c=houseStyle();digRace(town,s,S);const inside=(x,z)=>x>=t.X-1&&x<=t.X+t.box[3]&&z>=t.Z-1&&z<=t.Z+t.box[5];town.items=town.items.filter(i=>i.t!=='deco'||i.pts||!Number.isInteger(i.x)||!inside(i.x,i.z));
  const g=gridFor(size,t.X,s.L,t.Z);if(g.lat)town.lats[g.l]=g.lat;const ks=[],nx=t.box[3]/S,nz=t.box[5]/S,f=opp(s.d);let main=null;
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const near=nx*nz===1||(s.d===1?i===nx-1:s.d===3?i===0:s.d===2?j===nz-1:j===0);for(let y=0;y<(near?2:1);y++){const k=`${g.l}:${g.x+i},${g.y+y},${g.z+j}`;town.cells.set(k,c);ks.push(k);if(near&&!y)main=k}}
  settleRooms(ks);{const o=copyForm(formOf(town.forms.get(main)));o.m.add(s.d);town.forms.set(main,formText(o))}town.jobs.set(main,'bakery');rebuild();
  if(!G.byKey.get(main)?.wheel){load(undo.pop());rebuild();notice('No room for a mill here. It needs open, fairly level ground beside the water.');return}pop(...ks);plop(true);if(!justFound)notice('A water mill. Paint gives it another style.');
}

/* ---------- 36. Mountains ---------- */
const RIDGEW=[11,19,31],RIDGEH=[16,30,48];
AREA.ridge={plan(a,b){return AREA.river.trace(a,b)},show(p){if(!p.pts)return;AREA.river.last=p.pts;showLine(p.pts.map(([x,z])=>[x+.5,G.ht(x,z)+1.2,z+.5]),'#d9b98a')},
  act(p){const l=p.pts,v=variant.ridge;if(l&&l.length<4&&Math.hypot(l[0][0]-l.at(-1)[0],l[0][1]-l.at(-1)[1])<6){notice('Drag further for a range, or just click for one mountain.');return}
    mark();const r=l?raiseRidge(town,l,RIDGEW[size],RIDGEH[size],v,solidWide):raisePeak(town,p.at.x,p.at.z,RIDGEW[size],RIDGEH[size],v,solidWide);AREA.river.last=null;if(r.n<20){load(undo.pop());notice(r.why||'There is no room for a mountain here.');return}rebuild();plop(true);if(!justFound)notice(r.lava?'A volcano, with lava in the crater.':l?'A range. Drag the River tool down from the top for a waterfall.':'A mountain. Drag to make a whole range.')}};

/* ---------- 37. A surprise street and a surprise farm: a whole small place with one click ---------- */
function dreamArea(h,k){ // the ground it needs: free, dry and not too steep
  const p=groundOf(h),farm=k==='dreamfarm',s=size,{S}=SIZES[s],road=s+1+WALKW[Math.min(2,s)],a=farm?[50,64,80][s]:[62,78,100][s],u=farm?[46,58,74][s]:2*(road+1+S*3)+3,[w,d]=turn&1?[u,a]:[a,u],X=p.x-(w>>1),Z=p.z-(d>>1),box=[X,G.ht(p.x,p.z),Z,w,s===2?14:10,d];
  if(!onMap(X,Z)||!onMap(X+w,Z+d))return{ok:false,box,why:'That is too close to the edge of the map.'};let n=0,wetN=0,lo=99,hi=0;
  for(let x=X;x<X+w;x+=2)for(let z=Z;z<Z+d;z+=2){n++;const y=G.ht(x,z);if(G.cellAt(x,y,z)||G.cellAt(x,y+2,z))return{ok:false,box,why:'A building is in the way. It needs open ground.'};if(G.wet(x,z))wetN++;else{lo=Math.min(lo,y);hi=Math.max(hi,y)}}
  if(wetN>n*.06)return{ok:false,box,why:'There is too much water here.'};if(hi-lo>4)return{ok:false,box,why:'The ground is too steep here. Pick a flatter spot, or level it with Terrain.'};
  return{ok:true,dream:k,X,Z,w,d,a,u,box};
}
function dreamPlace(t){
  mark();const R=Math.random,c=planner(),n0=town.items.length,s=size,{S}=SIZES[s],keys=new Set(town.cells.keys()),id0=nid,swap=turn&1,at=(a,u)=>swap?[t.X+u,t.Z+a]:[t.X+a,t.Z+u],pick=l=>l[Math.floor(R()*l.length)],ri=(a,b)=>a+Math.floor(R()*(b-a+1)),th=theme;let last=-1,houses=0;
  // one house; its front lies on line u0 and it reaches away from it in direction g (1 or -1). Gives back how wide it is
  const house=(a0,room,u0,g,deep=3)=>{for(let q=0;q<24;q++){dream=null;const m=dreamHouse();if(m.c===last&&q<8)continue;let l=m.l.map(e=>[...e]);if(R()<.5)l=l.map(([x,z,f])=>[z,x,f]);const w=Math.max(...l.map(e=>e[0]))+1,d=Math.max(...l.map(e=>e[1]))+1;if(w*S>room||d>deep||l.filter(e=>e[1]===0).length<Math.min(2,w)&&q<14)continue;
      const [x0,z0]=at(a0,g>0?u0:u0-d*S+1),cells=l.map(([x,z,f])=>{const y=g>0?z:d-1-z;return swap?[y,x,f]:[x,y,f]});let fit=true;for(const[x,z]of cells)for(let i=0;i<S&&fit;i++)for(let j=0;j<S;j++){const k=(x0+x*S+i)+','+(z0+z*S+j);if(c.taken.has(k)||town.paths.get(k)===4||isRoad(town.paths.get(k))){fit=false;break}}if(!fit)continue;
      const old=new Set(Object.keys(town.lats));if(!c.rooms(s,x0,z0,cells.map(e=>[...e,m.c])))return 0;const id=Object.keys(town.lats).find(k=>!old.has(k));if(id)dreamForms(id,0,0,0,cells);last=m.c;houses++;return w*S}return 0};
  if(t.dream==='dreamstreet'){
    const w=s+1,road=w+WALKW[Math.min(2,s)],mid=t.u>>1,kind=pick(['straight','lane','green','lane','straight']),cut=ri(Math.round(t.a*.36),Math.round(t.a*.6)),side=R()<.5?1:-1,line=(a,u,a2,u2,w2)=>c.street(...at(a,u),...at(a2,u2),w2,th);
    line(2,mid,t.a-3,mid,w);if(kind==='lane')line(cut,side>0?mid:2,cut,side>0?t.u-3:mid,1);
    const L=kind==='green'?Math.max(20,S*3):0,ga=L?ri(Math.round(t.a*.2),Math.round(t.a*.8)-L):0;
    if(L){const g0=mid+side*(road+1);for(let i=0;i<L;i++)for(let j=0;j<S*3-1;j++){const[x,z]=at(ga+i,g0+side*j),k=x+','+z;if(!town.paths.has(k))town.paths.set(k,th*100+12);}const cx=ga+(L>>1),cz=g0+side*((S*3-1)>>1);c.thing(th,pick(STAR[th]),...at(cx,cz),Math.min(1,s),0,s?4:3);for(let q=0;q<7;q++)c.thing(th,pick(SQUARE[th]),...at(ri(ga+2,ga+L-3),ri(Math.min(g0,g0+side*(S*3-4))+1,Math.max(g0,g0+side*(S*3-4))-1)),0,ri(0,3),2)}
    for(const g of[1,-1]){const front=mid+g*(road+1+ri(0,1));let a=3+ri(0,3);while(a<t.a-S-3){
        if(kind==='lane'&&g===side&&a>cut-5&&a<cut+4){a=cut+5;continue}if(L&&g===side&&a>=ga-1&&a<ga+L+1){a=ga+L+2;continue}
        let room=t.a-3-a;if(kind==='lane'&&g===side&&a<cut)room=Math.min(room,cut-4-a);if(L&&g===side&&a<ga)room=Math.min(room,ga-1-a);if(room<S){a+=room+1;continue}
        const w2=house(a,room,front,g);if(!w2){a+=S;continue}a+=w2+ri(2,3+(R()<.3?2:0));
        if(R()<.45){const q=ri(5,7);if(a+q<t.a-3)c.thing(th,pick([...YARD[th],...TREES[th]]),...at(a+(q>>1),front+g*ri(3,5)),0,ri(0,3),2);a+=q}}
      for(let q=0;q<9;q++)c.thing(th,pick(TREES[th]),...at(ri(4,t.a-5),mid+g*(road+S*2+ri(1,S))),ri(0,1),0,3)}
  }else{
    const flip=R()<.5,A=a=>flip?t.a-1-a:a,yard=Math.round(t.a*.52),yd=Math.round(t.u*.42),rb=REACH.barn[s],P=(a,u)=>at(A(a),u);
    // the farmhouse and the barn look at one yard
    if(flip)house(t.a-3-S*3,S*3,S*3+1,-1);else house(2,S*3,S*3+1,-1);c.thing(th,'barn',...P(yard+rb-1,rb+2),s,swap?1:0,rb);
    const lane=yard-3,Y=th*100+(th===3?8:3);for(let a=3;a<yard+rb*2-2;a++)for(let u=S*3+2;u<=Math.max(yd,S*3+7);u++){const k=P(a,u)+'',e=Math.min(a-3,yard+rb*2-3-a,u-S*3-2,Math.max(yd,S*3+7)-u);if(!town.paths.has(k)&&!c.taken.has(k)&&(e>1||R()<.45+e*.3))town.paths.set(k,Y)}
    const Y0=Math.max(yd,S*3+7);for(let u=S*3;u<t.u;u++)for(let v=-1;v<2;v++){const k=P(lane+v+Math.round(Math.sin(u/7)*1.4),u)+'';if(!town.paths.has(k)&&!c.taken.has(k))town.paths.set(k,Y)}
    c.thing(th,pick(['well',YARD[th][0]]),...P(lane-5,Y0-3),0,0,2);for(const k of['haystack','cart','woodpile','crates'])for(let q=0;q<9;q++)if(c.thing(th,k,...P(ri(5,yard+rb*2-5),ri(S*3+4,Y0-1)),0,ri(0,3),2))break;
    const L=lane-4,free=[[1,Y0+2,L,t.u-2],[lane+4,Y0+2,t.a-2,t.u-2],[yard+rb*2+2,1,t.a-2,Y0]].filter(b=>b[2]-b[0]>7&&b[3]-b[1]>7),beds=[];
    for(const b of free){const nx=Math.max(1,Math.round((b[2]-b[0])/ri(14,20))),nz=Math.max(1,Math.round((b[3]-b[1])/ri(12,17)));for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)beds.push([b[0]+Math.round((b[2]-b[0]+2)*i/nx),b[1]+Math.round((b[3]-b[1]+2)*j/nz),b[0]+Math.round((b[2]-b[0]+2)*(i+1)/nx)-2,b[1]+Math.round((b[3]-b[1]+2)*(j+1)/nz)-2])}
    for(let i=beds.length-1;i>0;i--){const j=ri(0,i);[beds[i],beds[j]]=[beds[j],beds[i]]}
    const jobs=['pen','orchard','coop',...(R()<.5?['canefarm']:[]),...(R()<.55&&th!==10&&th!==11?['pond']:[]),...(R()<.4?['pen']:[])];if(beds.length<jobs.length+2)jobs.length=Math.max(1,beds.length-2);
    beds.forEach((b,i)=>{const p=P(b[0],b[1]),q=P(b[2],b[3]),x0=Math.min(p[0],q[0]),x1=Math.max(p[0],q[0]),z0=Math.min(p[1],q[1]),z1=Math.max(p[1],q[1]),cx=(x0+x1)>>1,cz=(z0+z1)>>1,half=Math.min(x1-x0,z1-z0)>>1,j=jobs[i];
      if(j==='orchard'){for(let x=x0+3;x<x1-1;x+=6)for(let z=z0+3;z<z1-1;z+=6)c.thing(th,TREES[th][0],x,z,0,0,2);return}
      if(j==='pond'&&half>5){digLake(town,cx,cz,half-2,th===6?6:th===3?4:2,(x,z)=>c.taken.has(x+','+z)||town.paths.has(x+','+z)||x<x0||x>x1||z<z0||z>z1);return}
      if(REACH[j]){const f=[2,1,0].find(v=>REACH[j][v]<=half);if(f!==undefined&&c.thing(th,j,cx,cz,f,ri(0,3),REACH[j][f]))return}
      if(!c.field(x0,z0,x1,z1,th))for(let g=1;g<4;g++)if(c.field(x0+g,z0+g,x1-g,z1-g,th))break});
    c.thing(th,'scarecrow',...P(lane+3,Y0+1),0,0,1);for(let q=0;q<14;q++)c.thing(th,pick(TREES[th]),...at(ri(2,t.a-3),ri(2,t.u-3)),ri(0,1),0,3);
  }
  clearGreen(c,n0);ageNew(keys,id0);dream=null;if(!houses){load(undo.pop());rebuild();notice('Not enough room there.');return}rebuild();pop(...[...town.cells.keys()].filter(k=>!keys.has(k)).slice(0,300));plop(true);if(!justFound)notice((t.dream==='dreamfarm'?'A farm of its own. ':`A street with ${houses} houses. `)+'Click elsewhere for a different one, or Undo.');
}
