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
  mark();setForm(l,fn);rebuild();if(check&&!check()){load(undo.pop());rebuild();notice(v==='turret'?'A corner tower does not fit there. It needs a corner with free air on both sides, away from a door.':v==='garden'?'A garden needs open, level ground beside the wall, without streets.':v==='jetty'?'This floor can not stick out here. It needs free air in front and a floor below.':v==='wing'?'A wing does not fit there. It needs 4 blocks of open ground without a door, a path or a tree.':v==='passage'?'A passage needs open, level ground at both ends, and another room with a way up to the floors above.':v==='bay'?'A bay window does not fit there. It needs a wall without a door and some room in front.':'A balcony does not fit there.');return}pop(...l.slice(0,60).map(r=>r.key));plop(true);if(say)notice(say);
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
const RIVW=[2,4,7],LAKER=[7,13,22];
AREA.river={
  plan(a,b){const g=groundOf(a);if(!g)return null;if(!b)return{at:g};const q=groundOf(b);if(!q)return stroke?.pts?.length>1?{pts:stroke.pts}:null;if(stroke){const l=stroke.pts||(stroke.pts=[[g.x,g.z]]),e=l.at(-1);if(Math.hypot(q.x-e[0],q.z-e[1])>=3)l.push([q.x,q.z]);return{pts:l}}const l=AREA.river.last||[[g.x,g.z]];return{pts:[...l,[q.x,q.z]]}},
  show(p){if(!p.pts)return;AREA.river.last=p.pts;showLine(p.pts.map(([x,z])=>[x+.5,G.ht(x,z)+1.2,z+.5]),'#59b6ff')},
  act(p){
    const look=variant.river,l=p.pts;if(l&&l.length>1&&Math.hypot(l[0][0]-l.at(-1)[0],l[0][1]-l.at(-1)[1])<6&&l.length<4){notice('Drag further for a river, or just click for a lake.');return}
    const solid=(x,z)=>{for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])if(solidNow(x+a,z+b))return true;return false};mark();const r=l?carveRiver(town,l,RIVW[size],look,solid):digLake(town,p.at.x,p.at.z,LAKER[size],look,solid);AREA.river.last=null;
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
