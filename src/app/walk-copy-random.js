/* ---------- 11. Discoveries ---------- */
const DISC=[
 ['Between buildings',[['Town gate','Two single towers in line, three or more floors, up to three spaces apart'],['Three-tower crossing','Three single towers in an L, three or more floors'],['Four-tower crossing','Four single towers in a square, three or more floors'],['Skywalk','Two buildings of four or more floors, one or two spaces apart'],['Corner balcony','Two houses that touch only at a corner, two or more floors'],['Cable car','Two single towers in line, 4 to 11 spaces apart'],['Arcade','Two rows of three or more houses, one space apart'],['Secret tunnel','Two small houses of one style in line, 3 or 4 spaces apart'],['Joined house','Two sizes side by side in one style'],['Shared doorway','Two sizes side by side in different styles'],['Linked floors','A room of another size on top of a house'],['Washing line','Upper floors facing across a lane. Medieval, Seaside'],['Shaded lane','Upper floors facing across a lane. Desert'],['Lights over the lane','Upper floors facing across a lane. Modern, Japanese, Cyberpunk, Nordic, Steampunk'],['Gateway','A room bridging over a path'],['Water gate','A room bridging high over water']]],
 ['Tall towers',[['Clock tower','A single tower of five floors. Medieval, Seaside'],['Beacon tower','A single tower of five floors. Castle'],['Helipad','A single tower of five floors. Modern'],['Golden pagoda','A single tower of five floors. Japanese'],['Minaret','A single tower of five floors. Desert'],['Neon halo','A single tower of five floors. Cyberpunk'],['Northern lights','A single tower of five floors. Nordic'],['Clockwork tower','A single tower of five floors. Steampunk'],['Rune beacon','A single tower of five floors. Dwarven'],['Star lantern','A single tower of five floors. Elven'],['Soul beacon','A single tower of five floors. Nether'],['Void spire','A single tower of five floors. End'],['Hot-air balloon','A single tower of eight floors. Medieval, Seaside'],['A dragon','A single tower of eight floors. Castle'],['Flying longship','A single tower of eight floors. Nordic'],['Airship','A single tower of eight floors. Steampunk'],['Hammer of the deep','A single tower of eight floors. Dwarven'],['Phoenix','A single tower of eight floors. Elven'],['Burning isle','A single tower of eight floors. Nether'],['Comet','A single tower of eight floors. End'],['Tower crane','A single tower of eight floors. Modern'],['Sky lanterns','A single tower of eight floors. Japanese'],['Flying carpet','A single tower of eight floors. Desert'],['Sky traffic','A single tower of eight floors. Cyberpunk']]],
 ['On a hill',[['Windmill','A tower on a hilltop. Medieval, Desert, Seaside, Nordic, Steampunk'],['Wind turbine','A tower on a hilltop. Modern'],['Hilltop shrine','A tower on a hilltop. Japanese'],['Neon turbine','A tower on a hilltop. Cyberpunk'],['Hillside burrow','A single house dug into a hill'],['Under the mountain','A house in a cave with a high roof'],['House in the clouds','A house on a sky island']]],
 ['On its own',[['Cottage garden','A small house far from the rest. All but Modern, Cyberpunk, Nether and End'],['Wart garden','A small house far from the rest. Nether'],['Stone garden','A small house far from the rest. End'],['Old graveyard','A small castle far from the rest'],['Private pool','A small house far from the rest. Modern'],['Solar farm','A small house far from the rest. Cyberpunk'],['Tree house','One room alone, high in the air. All but Modern and Cyberpunk'],['Tower on a stem','One room alone, high in the air. Modern, Cyberpunk']]],
 ['On the water',[['Lake house','A house with water all round'],['Lighthouse','A tower of three or four floors with water all round'],['Water mill','A house beside the water, now and then. Medieval, Seaside, Nordic']]],
 ['Shapes and courtyards',[['Grand entrance','Four or more rooms in a straight row'],['Cupola','A room with rooms on all four sides'],['Glass atrium','A 3 by 3 block with a flat roof'],['Corner turrets','A 2 by 2 block, four or more floors'],['Forecourt','Rooms on three sides of an empty space'],['Courtyard','Rooms closing in one empty space'],['Great courtyard','Rooms closing in several empty spaces']]],
 ['Inside',[['Great hall','A ground-floor room with rooms on all four sides'],['Throne room','A ground-floor castle room with rooms on all four sides'],['Treasure hoard','An upper room with rooms on all four sides and one above']]],
 ['Where two worlds meet',[['Gate under the castle','A Dwarven ground floor against a castle wall'],['World tree','An Elven room on top of a Dwarven one, with nothing above'],['Elven bridge','Two Elven houses in line, 2 to 5 spaces apart, with water between'],['Hot spring','A Japanese and a Nordic house, one space apart'],['Spice market','A Medieval and a Desert house, one space apart'],['Door to the Nether','A Medieval and a Nether house, one space apart'],['Eye of two worlds','An End room on top of a Nether one, with nothing above'],['Time gate','A Steampunk and a Cyberpunk roof side by side at the same height'],['Observatory','A Modern room on top of a Desert one, with nothing above']]],
 ['Streets and walls',[['Market quarter','Five different trades close together. Open them with Shops'],['Gate in the wall','A path that goes through a town wall'],['Walled town','A closed wall round twelve or more houses']]],
 ['Hidden rooms',[['Smuggler’s cellar','A Seaside house on its own, close to the water. Medium or Large'],['Alchemist’s cellar','A Medieval house against an Elven one. Medium or Large'],['Tomb of the lost king','A castle room with rooms on all four sides and one above. Medium or Large'],['Robot workshop','A Cyberpunk house against a Modern one. Medium or Large']]],
 ['Working machines',[['Working drawbridge','In Decorate. Pull the lever, and the road slides into the walls'],['Secret library','In Decorate. A lever by the shelves opens the way to a hidden room'],['Sugar cane farm','In Landmarks. It cuts the cane by itself and fills a chest'],['Egg coop','In Landmarks. Put hens in from the roof, and collect the eggs'],['Furnace house','In Landmarks. Ore in at the top, metal out at the side'],['Water lift','In Stairs. Step into the bubbles and rise to the top']]]];
const STORY={'Door to the Nether':'Somebody left it open. It has been warm on that side of the street ever since.','Eye of two worlds':'It looks down at the fire and up at the dark, and never blinks.','Smuggler’s cellar':'Every barrel says fish. None of them smells of it.','Alchemist’s cellar':'She borrowed one page from the elves. That was forty years ago.','Tomb of the lost king':'They crowned his brother the same week, and nobody asked where he was.','Robot workshop':'It has been waiting for its maker to come back. The lamp is still warm.','Secret library':'The missing book is the lever.','World tree':'The dwarves dug down to find its roots, and stayed.','Time gate':'Step through at noon and arrive last Tuesday.','Hot spring':'Two old rivals met here once. They still share the towels.','Gate under the castle':'The king taxed the mountain. The mountain sent a door.'};
const ALLDISC=DISC.flatMap(g=>g[1].map(d=>d[0]));
function readFound(){try{const a=JSON.parse(localStorage.getItem('gablewick-found'));if(Array.isArray(a))for(const f of a)if(ALLDISC.includes(f))found.add(f)}catch{}}
function drawBook(){
  $('bookn').textContent=`${found.size} of ${ALLDISC.length} found`;
  $('book').innerHTML=DISC.map(([g,l])=>`<h3>${g}</h3><ul>${l.map(([n,h])=>`<li class="${found.has(n)?'got':''}"><b>${n}</b><span>${h}</span>${found.has(n)&&STORY[n]?`<span><i>${STORY[n]}</i></span>`:''}</li>`).join('')}</ul>`).join('');
}
$('finds').onclick=()=>{drawBook();$('bookdlg').showModal()};$('bookclose').onclick=()=>$('bookdlg').close();

/* ---------- 12. Copying a building ---------- */
function houseOf(q){const seen=new Set([q.key]),l=[q];for(let i=0;i<l.length;i++)for(const[a,b,c]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const k=l[i].l+':'+(l[i].x+a)+','+(l[i].y+b)+','+(l[i].z+c),r=G.byKey.get(k);if(r&&!seen.has(k)){seen.add(k);l.push(r)}}return l}
function oneBuilding(q){ // the rooms, and the stairs, bridges, decks and canopies that touch them
  const l=houseOf(q),keep=new Set(l.map(r=>r.o)),near=new Set();
  G.ents.forEach((e,o)=>{if(!e?.item||e.item.t==='deco')return;const eb=itemBox(e.item,town);if(!l.some(r=>hits(eb,[r.X,r.Z,r.X+r.S,r.Z+r.S],2)))return;for(const i of blocksOf(e.key)){const x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/(DX*DZ))-YB;if(l.some(r=>x>=r.X-1&&x<=r.X+r.S&&z>=r.Z-1&&z<=r.Z+r.S&&y>=r.Y-1&&y<=r.Y+r.H+1)){near.add(o);break}}});
  for(const o of near)keep.add(o);return keep;
}
function pickUp(q){const l=houseOf(q),m=['x','y','z'].map(k=>Math.min(...l.map(r=>r[k])));clip={s:SIZES.findIndex(z=>z.S===q.S),cells:l.map(r=>[r.x-m[0],r.y-m[1],r.z-m[2],r.c,town.jobs.get(r.key)||'',town.age.get(r.key)||0,town.rooms.get(r.key)||'',town.forms.get(r.key)||'']),items:hangers(l,m),edits:handSetOn(l)};measure();{const o=oneBuilding(q),c=crop(G,false,o);clip.view=c&&{w:c.w,h:c.h,l:c.l,data:c.data}}plop(true);strip();ui();notice(`Picked up ${l.length===1?'one room':l.length+' rooms'}. Click the ground to place a copy, R turns it.`)}
function measure(){clip.w=1+Math.max(...clip.cells.map(c=>c[0]));clip.h=1+Math.max(...clip.cells.map(c=>c[1]));clip.d=1+Math.max(...clip.cells.map(c=>c[2]))}
function turnClip(){if(!clip)return;clip=turned(clip);measure();plop(true);notice('Turned the copy.')}
function copyTarget(h){
  const {S,H}=SIZES[clip.s],X=Math.round((h.h[0]-clip.w*S/2)/S)*S,Z=Math.round((h.h[2]-clip.d*S/2)/S)*S,hs=[];let w=0;
  for(let a=0;a<clip.w*S;a++)for(let b=0;b<clip.d*S;b++){hs.push(G.ht(X+a,Z+b));w+=G.wet(X+a,Z+b)}hs.sort((a,b)=>a-b);
  const Y=hs[Math.floor(hs.length*.75)]+(w>hs.length*.4?2:0);return{X,Y,Z,ok:clip.cells.every(([x,y,z])=>roomFree(X+x*S,Y+y*H,Z+z*S,clip.s)),box:[X,Y,Z,clip.w*S,clip.h*H,clip.d*S]};
}
function stamp(h){
  const t=copyTarget(h);if(!t.ok){notice('No room there.');return}
  mark();const ks=setDown(clip,t);rebuild();pop(...ks);plop(true);
}
function setDown(c,t){ // puts a copied building into the town
  const g=gridFor(c.s,t.X,t.Y,t.Z);if(g.lat)town.lats[g.l]=g.lat;const ks=c.cells.map(([x,y,z,s,j,a,r,f])=>{const k=g.l+':'+(g.x+x)+','+(g.y+y)+','+(g.z+z);town.cells.set(k,s);for(const[m,v]of[['jobs',j],['age',a],['rooms',r],['forms',f]])if(v)town[m].set(k,v);else town[m].delete(k);return k});
  hang(c.items,g,t);for(const[x,y,z,k]of c.edits||[]){const p=(t.X+x)+','+(t.Y+y)+','+(t.Z+z);if(goodSpot(p)&&town.edits.size<EDITMAX)town.edits.set(p,k)}return ks;
}
function handSetOn(l){ // blocks set by hand on these rooms
  if(!town.edits.size)return[];const own=new Set(l.map(r=>r.o)),lo=k=>Math.min(...l.map(r=>r[k])),X=lo('X'),Y=lo('Y'),Z=lo('Z'),out=[];for(const[k,v]of town.edits){const[x,y,z]=k.split(',').map(Number);if(own.has(G.own[G.ix(x,y,z)])&&out.length<800)out.push([x-X,y-Y,z-Z,v])}return out}
function copyAct(h){if(clip)stamp(h);else if(h.ent?.cell)pickUp(h.ent);else notice('Click a building first.')}
function copyBox(h){
  if(clip){const t=copyTarget(h);return[t.box,t.ok?'#ffffff':'#ff6a4d']}
  if(!h.ent?.cell)return[null];const l=houseOf(h.ent),lo=k=>Math.min(...l.map(q=>q[k])),{S,H}=h.ent,hi=(k,e)=>Math.max(...l.map(q=>q[k]))+e;return[[lo('X'),lo('Y'),lo('Z'),hi('X',S)-lo('X'),hi('Y',H)-lo('Y'),hi('Z',S)-lo('Z')],'#ffd27a'];
}

/* ---------- Landmarks ---------- */
function planCells(k){let l=(k==='surprise'?dreamHouse().l:PLANS[k][1]).map(c=>[...c]);for(let n=0;n<turn;n++){const d=Math.max(...l.map(c=>c[1]));l=l.map(([x,z,f])=>[d-z,x,f])}return l}
function markTarget(h,k=variant.landmark){
  if(!h)return null;if(k==='dreamstreet'||k==='dreamfarm')return dreamArea(h,k);
  if(PLANS[k]){const {S,H}=SIZES[size],l=planCells(k),w=Math.max(...l.map(c=>c[0]))+1,d=Math.max(...l.map(c=>c[1]))+1,X=Math.round((h.h[0]-w*S/2)/S)*S,Z=Math.round((h.h[2]-d*S/2)/S)*S,hs=[];let wet=0;
    for(const[x,z]of l)for(let a=0;a<S;a++)for(let b=0;b<S;b++){hs.push(G.ht(X+x*S+a,Z+z*S+b));wet+=G.wet(X+x*S+a,Z+z*S+b)}hs.sort((a,b)=>a-b);const Y=hs[Math.floor(hs.length*.75)]+(wet>hs.length*.4?2:0),f=Math.max(...l.map(c=>c[2]));
    return{l,X,Y,Z,ok:l.every(([x,z,n])=>{for(let y=0;y<n;y++)if(!roomFree(X+x*S,Y+y*H,Z+z*S,size))return false;return true}),box:[X,Y,Z,w*S,f*H,d*S]}}
  const x=Math.floor(h.h[0]),z=Math.floor(h.h[2]),r=REACH[k][size],y=onMap(x,z)?G.standAt(x,z):0;let ok=onMap(x-r,z-r)&&onMap(x+r,z+r);
  for(let a=-r;a<=r&&ok;a++)for(let b=-r;b<=r;b++)if(G.cellAt(x+a,y+1,z+b)){ok=false;break}
  return{item:{t:'deco',k,s:size,r:turn,g:1,x,y,z},ok,box:[x-r,y,z-r,2*r+1,Math.round(r*1.4),2*r+1]};
}
function markAct(h){
  const t=markTarget(h);if(!t)return;if(!t.ok){notice(t.why||'Not enough room there.');return}
  if(t.item){place(t);return}if(t.dream){dreamPlace(t);return}
  mark();const {S,H}=SIZES[size],g=gridFor(size,t.X,t.Y,t.Z),ks=[];if(g.lat)town.lats[g.l]=g.lat;for(const[x,z,n]of t.l)for(let y=0;y<n;y++){const k=`${g.l}:${g.x+x},${g.y+y},${g.z+z}`;town.cells.set(k,variant.landmark==='surprise'?dreamHouse().c:paint);ks.push(k)}settleRooms(ks);if(variant.landmark==='surprise')dreamForms(g.l,g.x,g.y,g.z,t.l);rebuild();pop(...ks);plop(true);if(variant.landmark==='surprise'){dream=null;if(!justFound)notice('Click again for a different house. Undo takes this one away.')}
}

/* ---------- 13. Pictures and the block list ---------- */
const bytes=u=>Uint8Array.from(atob(u.split(',')[1]),c=>c.charCodeAt(0));
async function give(name,data){ // hosted pages may only hand over zip files
  if(hosted)await deliver(name.replace(/\.\w+$/,'.zip'),zip([{name,data}]));else await deliver(name,data);
}
const told=(p,ok)=>p.then(()=>notice(ok)).catch(e=>notice(e.code==='declined'?'Save cancelled.':e.message||'Could not save.'));
$('photo').onclick=()=>{const g=grid.visible;grid.visible=false;showBox(null);R.render(scene,cam);const u=cv.toDataURL('image/png');grid.visible=g;dirty=true;told(give(fname()+'.png',bytes(u)),'Picture saved.')};
$('savelist').onclick=()=>{const c=crop(G,$('o-ground').checked,only);if(!c)return;const rows=tally(c).map(([n,k])=>`${nice(n)},${k},${Math.floor(k/64)},${k%64}`);
  give(fname()+'_blocks.csv',new TextEncoder().encode('Block,Count,Full stacks,Left over\r\n'+rows.join('\r\n')+'\r\n')).then(()=>$('msg').textContent='Block list saved.').catch(e=>$('msg').textContent=e.code==='declined'?'Save cancelled.':e.message||'Could not save.')};

/* ---------- 14. A random town ---------- */
function randomTown(){
  const mine=STYLES.map((q,i)=>q&&q.t===theme&&!q.mine?i:0).filter(Boolean),R0=Math.random,pickOf=a=>a[Math.floor(R0()*a.length)],LOT=28,O=HALF-84,N=6;
  const put=(s,X,Z,cells,c)=>{ // cells: x, z, floors
    const {S,H}=SIZES[s],w=Math.max(...cells.map(q=>q[0]))+1,d=Math.max(...cells.map(q=>q[1]))+1;let Y=0;for(let a=0;a<w*S;a++)for(let b=0;b<d*S;b++)Y=Math.max(Y,G.ht(X+a,Z+b));
    const t=gridFor(s,X,Y,Z);if(!cells.every(([x,z,n])=>{for(let y=0;y<n;y++)if(!roomFree(X+x*S,Y+y*H,Z+z*S,s))return false;return true}))return;
    if(t.lat)town.lats[t.l]=t.lat;for(const[x,z,n]of cells)for(let y=0;y<n;y++)town.cells.set(`${t.l}:${t.x+x},${t.y+y},${t.z+z}`,c);
  };
  const deco=(k,x,z,s,r=0)=>{if(G.ht(x,z)===G.ht(x+1,z)&&!town.paths.has(x+','+z)&&!G.cellAt(x,G.ht(x,z)+1,z)&&!DV.some(([a,b])=>G.cellAt(x+a*2,G.ht(x,z)+1,z+b*2)))addItem({item:{t:'deco',k,g:1,x,y:0,z,s,r}})};
  const PLAN={
    house:()=>[1,[[0,0,1+Math.floor(R0()*2)],...(R0()<.6?[[1,0,1]]:[]),...(R0()<.4?[[0,1,1]]:[])]],
    tall:()=>[1,[[0,0,3+Math.floor(R0()*4)]]], terrace:()=>[1,[[0,0,2],[1,0,1+Math.floor(R0()*2)],[2,0,2]]],
    hall:()=>[2,[[0,0,2],[1,0,1],[0,1,1],[1,1,1]]], keep:()=>[0,[[0,0,3],[3,0,3],[0,3,3],[3,3,3],[1,1,2],[2,1,2],[1,2,2],[2,2,2]]], small:()=>[0,[[0,0,1],[1,0,2],[1,1,1]]],
    towers:()=>[1,[[0,0,3],[2,0,3],...(R0()<.6?[[0,2,3]]:[]),...(R0()<.5?[[2,2,3]]:[])]], yard:()=>[1,[[0,0,2],[1,0,1],[2,0,2],[0,1,1],[2,1,1],[0,2,1],[1,2,1],[2,2,1]]], turrets:()=>[1,[[0,0,4],[1,0,4],[0,1,4],[1,1,4]]]};
  const lots=[],busy=new Set();
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const e=Math.hypot(i-(N-1)/2,j-(N-1)/2);if(e>3.2-R0()*.9)continue;const q=R0();lots.push({i,j,e,k:e<1&&q<.6?pickOf(['yard','turrets','keep']):q<.09?'pond':q<.18?'park':q<.25?'hill':q<.33&&e<2.6?'mark':pickOf(['house','house','house','tall','terrace','hall','small','towers','keep'])});busy.add(i+','+j)}
  for(const l of lots){ // land first
    const cx=O+l.i*LOT+14,cz=O+l.j*LOT+14;
    if(l.k==='pond')for(let x=-9;x<10;x++)for(let z=-9;z<10;z++)if(Math.hypot(x,z)+R0()*1.4<9.2)town.paths.set((cx+x)+','+(cz+z),4);
    if(l.k==='hill')for(let x=-13;x<14;x++)for(let z=-13;z<14;z++){const h=Math.round(6*Math.min(1,Math.max(0,(13.4-Math.hypot(x,z))/6.5)));if(h)town.height.set((cx+x)+','+(cz+z),h)}
  }
  for(const l of lots)for(const[a,b]of DV)for(let t=-14;t<=14;t++){ // streets run round every lot, cobbled near the middle
    const w=l.e<1.6;for(let u=-1;u<=1;u++){const x=O+l.i*LOT+14+(a?a*14+u:t),z=O+l.j*LOT+14+(b?b*14+u:t),k=x+','+z;if(onMap(x,z)&&town.paths.get(k)!==4&&!town.height.has(k)&&(w||!town.paths.has(k)))town.paths.set(k,theme*100+(w?2:1))}}
  regen();
  for(const l of lots){
    const X0=O+l.i*LOT,Z0=O+l.j*LOT,cx=X0+14,cz=Z0+14,c=pickOf(mine);
    if(l.k==='hill')put(1,cx-3,cz-3,[[0,0,2+Math.floor(R0()*2)]],c);
    else if(l.k==='pond'){if(R0()<.4)put(0,cx-2,cz-2,[[0,0,1+2*Math.floor(R0()*2)]],c)}
    else if(l.k==='mark'){const k=pickOf(SPECIAL[theme])[0];addItem({item:{t:'deco',k,s:0,r:Math.floor(R0()*4),g:1,x:cx,y:0,z:cz}})}
    else if(PLAN[l.k]){const[s,cells]=PLAN[l.k](),S=SIZES[s].S,w=(Math.max(...cells.map(q=>q[0]))+1)*S,d=(Math.max(...cells.map(q=>q[1]))+1)*S,free=(n)=>Math.max(3,Math.min(25-n,3+Math.floor(R0()*(23-n))));put(s,X0+free(w),Z0+free(d),cells,c)}
  }
  regen();
  const plants=theme===3||theme===4?['palm','palm','rocks']:theme===5?['tree','pylon']:theme===10?['fungus','fungus','basaltcol']:theme===11?['voidtree','endrocks']:theme===6||theme===8?['pine','pine','rocks']:theme===9?['glowtree','mushroom','tree']:['tree','tree','pine','rocks'],bits=DECOR[theme].map(d=>d[0]).filter(k=>!['pool','koi','oasis','zen','surf','lighthouse','longship'].includes(k));
  for(const l of lots){const X0=O+l.i*LOT,Z0=O+l.j*LOT;if(l.k!=='pond'&&l.k!=='hill'&&l.k!=='mark')for(let n=l.k==='park'?7:2;n--;)deco(pickOf(plants),X0+4+Math.floor(R0()*20),Z0+4+Math.floor(R0()*20),Math.floor(R0()*2));if(l.k==='park')deco(pickOf(bits),X0+14,Z0+14,1);else if(R0()<.5&&l.k!=='mark')deco(pickOf(bits),X0+4+Math.floor(R0()*20),Z0+4+Math.floor(R0()*20),0);if(l.e<1.6)deco(theme===7?'steamlamp':theme===10?'soulfire':theme===11?'endlamp':theme===1||theme===5?'streetlight':'lamp',X0+3,Z0+3,0)}
  // trees that ended up on top of each other are thinned out
  const kept=[];town.items=town.items.filter(i=>i.t!=='deco'||NORTH.has(i.k)&&REACH[i.k]||!kept.some(p=>Math.hypot(p[0]-i.x,p[1]-i.z)<5)&&!!kept.push([i.x,i.z]));
  Object.assign(view,{t:.7,p:.55,d:260,x:0,y:6,z:0});
}

/* ---------- 15. Walking around ---------- */
const PASS=new Set(['air','water','door','trapdoor','ladder','plant','button','crop','carpet','sugar_cane','lily_pad','wire','lever']), held=new Set();
const kindIn=(x,y,z)=>REG[G.get(Math.floor(x),Math.floor(y),Math.floor(z))].kind;
function bump(x,y,z){ // does a body standing here touch anything solid?
  const r=.3,h=1.75;if(x<r||z<r||x>WS-r||z>WS-r)return true;
  for(let a=Math.floor(x-r);a<=Math.floor(x+r);a++)for(let c=Math.floor(z-r);c<=Math.floor(z+r);c++)for(let b=Math.floor(y);b<=Math.floor(y+h);b++){
    if(b<0&&(b<-YB||G.own[G.ix(a,b,c)]===NONE))return true; // the meadow itself
    const id=G.get(a,b,c);if(!id||PASS.has(REG[id].kind))continue;
    for(const q of boxes(id))if(x+r>a+q[0]/16&&x-r<a+q[3]/16&&y+h>b+q[1]/16&&y<b+q[4]/16-1e-4&&z+r>c+q[2]/16&&z-r<c+q[5]/16)return true;
  }
  return false;
}
function startWalk(){
  const tx=view.x+HALF,tz=view.z+HALF;let best=null;
  for(let r=0;!best&&r<70;r+=2)for(let a=0;a<6.28&&!best;a+=.35){ // in a city, begin in the middle of a street, looking along it
    const x=Math.floor(tx+Math.cos(a)*r),z=Math.floor(tz+Math.sin(a)*r);if(!onMap(x,z)||!isRoad(town.paths.get(x+','+z)))continue;const y=G.ht(x,z);if(bump(x+.5,y,z+.5)||G.get(x,y+4,z))continue;
    const run=DV.map(([p,q])=>{let n=1;while(n<60&&isRoad(town.paths.get((x+p*n)+','+(z+q*n)))&&!G.get(x+p*n,y+1,z+q*n))n++;return n}),d=run.indexOf(Math.max(...run));if(run[d]>12)best={x:x+.5,y,z:z+.5,yaw:Math.atan2(-DV[d][0],-DV[d][1])}}
  if(!best)for(const s of G.tc)for(const i of s){const b=REG[G.vox[i]];if(b.kind!=='door'||b.p.half!=='lower')continue;const x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/(DX*DZ))-YB,f=DIRN.indexOf(b.p.facing),px=x+.5-DV[f][0]*4,pz=z+.5-DV[f][1]*4,g=G.standAt(Math.floor(px),Math.floor(pz));
    if(Math.abs(g-y)>2||G.wet(Math.floor(px),Math.floor(pz))||bump(px,g,pz))continue;const d=Math.hypot(px-tx,pz-tz);if(!best||d<best.d)best={d,x:px,y:g,z:pz,yaw:Math.atan2(-DV[f][0],-DV[f][1])}}
  for(let r=0;!best&&r<90;r++)for(let a=0;a<6.28;a+=.4){const x=Math.floor(tx+Math.cos(a)*r)+.5,z=Math.floor(tz+Math.sin(a)*r)+.5;if(!onMap(x|0,z|0)||G.wet(x|0,z|0))continue;const y=G.standAt(x|0,z|0);if(!bump(x,y,z)){best={x,y,z,yaw:view.t};break}}
  if(!best){notice('There is nowhere to stand.');return}
  walker={...best,pitch:0,vy:0,on:true,t:0};held.clear();showBox(null);tell(null);grid.visible=false;deep=['Secret tunnel','Smuggler’s cellar','Alchemist’s cellar','Tomb of the lost king','Robot workshop'].some(n=>G.finds.has(n))||[...G.byKey.values()].some(q=>q.cellar);if(cutY<1e9){$('cut').value=50;$('cut').oninput({target:$('cut')})}else if(deep)rebuild(true);
  document.body.classList.add('walking');$('walkpad').hidden=false;$('walkpad').focus();cam.near=.05;cam.far=1600;cam.fov=innerWidth<innerHeight?85:70;cam.updateProjectionMatrix();dirty=true;
}
function stopWalk(){
  if(!walker)return;view.x=walker.x-HALF;view.z=walker.z-HALF;view.y=Math.max(4,walker.y+3);view.d=Math.min(view.d,120);walker=null;held.clear();document.exitPointerLock?.();
  document.body.classList.remove('walking');$('walkpad').hidden=true;cam.near=1;cam.far=3600;grid.visible=tool==='build';fit();aim();if(deep){deep=false;rebuild(true)}cv.focus();
}
function walkStep(dt){
  const w=walker,f=(held.has('w')?1:0)-(held.has('s')?1:0),s=(held.has('d')?1:0)-(held.has('a')?1:0),n=Math.hypot(f,s)||1;
  const wet=kindIn(w.x,w.y+.5,w.z)==='water',lad=[.05,.6].some(e=>kindIn(w.x,w.y+e,w.z)==='ladder'),v=(held.has('shift')?7:4.4)*(wet?.55:lad?.6:1)*dt/n,sn=Math.sin(w.yaw),cs=Math.cos(w.yaw);
  const go=(dx,dz)=>{if(!dx&&!dz)return;if(!bump(w.x+dx,w.y,w.z+dz)){w.x+=dx;w.z+=dz;return}if((w.on||lad||wet)&&!bump(w.x,w.y+.6,w.z)&&!bump(w.x+dx,w.y+.6,w.z+dz)){w.x+=dx;w.z+=dz;let u=.6;while(u>0&&!bump(w.x,w.y+u-1/16,w.z))u-=1/16;w.y+=u}};
  go((-sn*f+cs*s)*v,0);go(0,(-cs*f-sn*s)*v);
  if(lad)w.vy=held.has(' ')||f>0&&w.pitch>-.6?3:f>0||f<0?-3:0;
  else if([.1,.9].some(e=>REG[G.get(Math.floor(w.x),Math.floor(w.y+e),Math.floor(w.z))].name==='bubble_column'))w.vy=6;
  else if(wet)w.vy=held.has(' ')?3:Math.max(-1.6,w.vy-10*dt);
  else{if(held.has(' ')&&w.on)w.vy=8.4;w.vy=Math.max(-40,w.vy-26*dt)}
  let dy=w.vy*dt;w.on=false;while(Math.abs(dy)>1e-6){const q=Math.max(-.2,Math.min(.2,dy));if(bump(w.x,w.y+q,w.z)){if(q<0){let k=0;while(k>q&&!bump(w.x,w.y-1/64,w.z)&&k>-.3){w.y-=1/64;k-=1/64}w.on=true}w.vy=0;break}w.y+=q;dy-=q}
  if(w.y<-YB-2)w.y=G.standAt(Math.floor(w.x),Math.floor(w.z));
}
function walkFrame(t){
  const w=walker,dt=Math.min(.1,(t-(w.t||t))/1000);w.t=t;for(let r=dt;r>0;r-=.025)walkStep(Math.min(r,.025));
  w.eye=w.eye===undefined||Math.abs(w.eye-w.y)>1.5?w.y:w.eye+(w.y-w.eye)*Math.min(1,dt*14);
  cam.position.set(w.x-HALF,w.eye+1.6,w.z-HALF);cam.rotation.set(w.pitch,w.yaw,0,'YXZ');dirty=true;
}
addEventListener('keydown',e=>{if(e.key==='Escape'&&choosing){e.preventDefault();choosing=false;only=null;notice(HINT[tool]||'');setTimeout(openExport)}});
const ARROW={arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};
addEventListener('keydown',e=>{if(!walker)return;const k=e.key.toLowerCase();if(k==='escape'){e.preventDefault();stopWalk()}else if(!e.ctrlKey&&!e.metaKey){e.preventDefault();held.add(ARROW[k]||k)}e.stopImmediatePropagation()},true);
addEventListener('keyup',e=>{const k=e.key.toLowerCase();held.delete(ARROW[k]||k)},true);addEventListener('blur',()=>held.clear());
{const pad=$('walkpad');let last=null;const look=(dx,dy)=>{walker.yaw-=dx*.0032;walker.pitch=Math.max(-1.5,Math.min(1.5,walker.pitch-dy*.0032))};
 pad.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;last={id:e.pointerId,x:e.clientX,y:e.clientY};if(e.pointerType==='mouse'){try{pad.requestPointerLock?.()?.catch?.(()=>{})}catch{}}else pad.setPointerCapture(e.pointerId)});
 pad.addEventListener('pointermove',e=>{if(!walker)return;if(document.pointerLockElement===pad)look(e.movementX,e.movementY);else if(last&&last.id===e.pointerId){look((e.clientX-last.x)*1.6,(e.clientY-last.y)*1.6);last.x=e.clientX;last.y=e.clientY}});
 for(const n of['pointerup','pointercancel'])pad.addEventListener(n,()=>last=null);
 pad.querySelectorAll('[data-hold]').forEach(b=>{b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);held.add(b.dataset.hold)});for(const n of['pointerup','pointercancel'])b.addEventListener(n,()=>held.delete(b.dataset.hold))});
 $('walkexit').onclick=stopWalk;$('walk').onclick=startWalk;}
