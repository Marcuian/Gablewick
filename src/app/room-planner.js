/* ---------- 28. The room planner ---------- */
let rp=null; // the room that is open
const stairKey=(w,f)=>newKey(w+'_stairs',{d:f}), withLook=l=>({wood:'spruce',fence:'spruce_fence',rug:'red',bed:'red',top:'dark_oak_slab',stone:'bricks',box:'barrel',plant:'potted_poppy',...l});
// furniture as seen from above with its back to the north: [x, z, height, block]
const CATALOGUE=[
  ['bed','Bed',l=>[[0,0,1,`${l.bed}_bed[facing=north,part=head]`],[0,1,1,`${l.bed}_bed[facing=north,part=foot]`]]],
  ['double','Double bed',l=>[0,1].flatMap(x=>[[x,0,1,`${l.bed}_bed[facing=north,part=head]`],[x,1,1,`${l.bed}_bed[facing=north,part=foot]`]])],
  ['chair','Chair',l=>[[0,0,1,stairKey(l.wood,0)]]],['sofa','Sofa',l=>[[0,0,1,stairKey(l.wood,0)],[1,0,1,stairKey(l.wood,0)]]],
  ['table','Table',l=>[[0,0,1,newKey(l.fence)],[0,0,2,l.rug+'_carpet']]],['long','Long table',l=>[0,1].flatMap(x=>[[x,0,1,newKey(l.fence)],[x,0,2,l.rug+'_carpet']])],
  ['counter','Counter',l=>[[0,0,1,newKey(l.top,{top:true})]]],['desk','Desk',l=>[[0,0,1,newKey(l.top,{top:true})],[1,0,1,newKey(l.top,{top:true})],[1,0,2,'lantern[hanging=false]']]],
  ['shelf','Bookshelf',()=>[[0,0,1,'bookshelf'],[0,0,2,'bookshelf']]],['lowshelf','Low bookshelf',()=>[[0,0,1,'bookshelf']]],
  ['chest','Chest',()=>[[0,0,1,newKey('chest',{d:2})]]],['ender','Ender chest',()=>[[0,0,1,newKey('ender_chest',{d:2})]]],['barrel','Barrel',()=>[[0,0,1,newKey('barrel')]]],['barrels','Two barrels',()=>[[0,0,1,newKey('barrel')],[0,0,2,newKey('barrel')]]],
  ['furnace','Furnace',()=>[[0,0,1,newKey('furnace',{d:2})]]],['smoker','Smoker',()=>[[0,0,1,newKey('smoker',{d:2})]]],['blast','Blast furnace',()=>[[0,0,1,newKey('blast_furnace',{d:2})]]],['craft','Crafting table',()=>[[0,0,1,'crafting_table']]],
  ['smith','Smithing table',()=>[[0,0,1,'smithing_table']]],['anvil','Anvil',()=>[[0,0,1,newKey('anvil',{d:1})]]],['grind','Grindstone',()=>[[0,0,1,newKey('grindstone',{d:2})]]],['cut','Stonecutter',()=>[[0,0,1,newKey('stonecutter',{d:2})]]],
  ['loom','Loom',()=>[[0,0,1,newKey('loom',{d:2})]]],['map','Cartography table',()=>[[0,0,1,'cartography_table']]],['fletch','Fletching table',()=>[[0,0,1,'fletching_table']]],['lectern','Lectern',()=>[[0,0,1,newKey('lectern',{d:2})]]],
  ['brew','Brewing stand',()=>[[0,0,1,newKey('brewing_stand')]],1],['enchant','Enchanting table',()=>[[0,0,1,'enchanting_table']]],['cauldron','Cauldron',()=>[[0,0,1,'cauldron']]],['compost','Composter',()=>[[0,0,1,newKey('composter')]]],
  ['jukebox','Jukebox',()=>[[0,0,1,'jukebox']]],['fire','Campfire',()=>[[0,0,1,newKey('campfire',{d:2})]]],['hay','Hay bale',()=>[[0,0,1,newKey('hay_block')]]],
  ['lamp','Lantern',()=>[[0,0,1,'lantern[hanging=false]']],1],['plant','Plant',l=>[[0,0,1,l.plant]],1],['rug','Carpet',l=>[[0,0,1,l.rug+'_carpet']]],['bigrug','Big carpet',l=>[0,1,2,3].map(i=>[i&1,i>>1,1,l.rug+'_carpet'])]];
const spin=(l,n)=>{for(let i=0;i<(n&3);i++)l=l.map(([a,b,r,k])=>[-b,a,r,turnKey(k)]);return l};
function readRoom(){ // what stands in the room apart from its furniture, and the furniture as pieces
  const q=rp.q=G.byKey.get(rp.key),spec=roomSpec(town.rooms.get(rp.key));rp.kind=spec?.k||'';rp.stuck=new Set(q.stuck);rp.look=withLook(q.look);
  const furn=new Set();for(let n=0;n<q.furn.length;n+=4)furn.add(q.furn[n]+','+q.furn[n+1]+','+q.furn[n+2]);rp.solid=new Map();
  for(let i=0;i<q.S;i++)for(let k=0;k<q.S;k++)for(let r=1;r<q.H-1;r++){const id=G.get(q.X+i,q.Y+r,q.Z+k);if(id&&!furn.has(i+','+r+','+k))rp.solid.set(i+','+r+','+k,id)}
  rp.pieces=spec?.plan?JSON.parse(JSON.stringify(spec.plan)):roomPieces(q);rp.sel=null;rp.changed=false;
}
const cellsOf=(p,i=p[0],k=p[1])=>[...new Set(p[2].map(([a,b])=>(i+a)+','+(k+b)))];
const pieceAt=(i,k)=>rp.pieces.find(p=>cellsOf(p).includes(i+','+k));
function whyNot(p,i,k){ // why a piece cannot stand here
  const q=rp.q;for(const[a,b,r]of p[2]){const x=i+a,z=k+b;if(x<1||z<1||x>q.S-2||z>q.S-2)return'That does not fit between the walls.';if(rp.stuck.has(x+','+z))return'Keep the way to the doors and stairs free.';if(rp.solid.has(x+','+r+','+z))return'Something is in the way there.';if(!G.get(q.X+x,q.Y,q.Z+z))return'There is no floor there.';if(r>q.H-2)return'The room is not high enough.'}
  const mine=cellsOf(p,i,k);for(const o of rp.pieces)if(o!==p&&cellsOf(o).some(c=>mine.includes(c)))return'There is something there already.';return'';
}
const CARRY=/(_planks|_wool|bookshelf|crafting_table|smithing_table|cartography_table|fletching_table|_carpet|barrel|hay_block|quartz|concrete|bricks|loom|furnace|smoker|jukebox|_slab|copper|iron_block)$/;
function putPiece(p,i,k,small){ // small things may stand on top of others
  const under=small&&p[2].length===1&&pieceAt(i,k);if(under&&under!==p){const c=under[2].filter(([a,b])=>under[0]+a===i&&under[1]+b===k).sort((a,b)=>b[2]-a[2])[0],o=openKey(c[3]);if(c[2]+1<rp.q.H-1&&CARRY.test(o.n)&&!(o.p.type==='bottom')&&!rp.solid.has(i+','+(c[2]+1)+','+k)){under[2].push([i-under[0],k-under[1],c[2]+1,p[2][0][3]]);rp.pieces=rp.pieces.filter(e=>e!==p);rp.sel=under;rp.changed=true;return''}}
  const w=whyNot(p,i,k);if(w)return w;p[0]=i;p[1]=k;if(!rp.pieces.includes(p))rp.pieces.push(p);rp.sel=p;rp.changed=true;return'';
}
function topView(d,u,list,k0=1){ // draws blocks from above: [x, z, height, block number]
  const f=[];for(const[x,z,r,id]of list)for(const b of boxes(id))f.push([x,z,r+b[4]/16,b,id]);f.sort((a,b)=>a[2]-b[2]);
  for(const[x,z,t,b,id]of f){const i=b[6]??tileFor(REG[id],1),w=b[3]-b[0],h=b[5]-b[2];d.drawImage(tileOf(i),b[0]&15,b[2]&15,Math.max(1,Math.min(16-(b[0]&15),w)),Math.max(1,Math.min(16-(b[2]&15),h)),(x+b[0]/16)*u,(z+b[2]/16)*u,w/16*u,h/16*u);const s=Math.max(0,.5-(t-1)*.32)*k0;if(s>.02){d.fillStyle=`rgba(20,12,8,${s.toFixed(2)})`;d.fillRect((x+b[0]/16)*u,(z+b[2]/16)*u,w/16*u,h/16*u)}}
}
function drawRoom(){
  const q=rp.q,c=$('roomcv'),u=Math.floor(504/q.S),d=c.getContext('2d');c.width=c.height=u*q.S;d.imageSmoothingEnabled=false;d.fillStyle='#20130b';d.fillRect(0,0,c.width,c.height);rp.u=u;
  for(let i=0;i<q.S;i++)for(let k=0;k<q.S;k++){const id=G.get(q.X+i,q.Y,q.Z+k);if(id)topView(d,u,[[i,k,0,id]],.55)}
  const inner=(i,k)=>i>0&&k>0&&i<q.S-1&&k<q.S-1;for(const s of rp.stuck){const[i,k]=s.split(',').map(Number);if(!inner(i,k))continue;d.fillStyle='rgba(255,235,205,.28)';d.fillRect(i*u+3,k*u+3,u-6,u-6)}
  topView(d,u,[...rp.solid].map(([k,id])=>{const[i,r,z]=k.split(',').map(Number);return[i,z,r,id]}).filter(e=>e[2]<3||inner(e[0],e[1])&&REG[e[3]].kind!=='lantern'));
  for(const p of rp.pieces){const dx=p===rp.sel&&rp.drag?rp.drag.i-p[0]:0,dz=p===rp.sel&&rp.drag?rp.drag.k-p[1]:0;topView(d,u,p[2].map(([a,b,r,k])=>[p[0]+dx+a,p[1]+dz+b,r,keyId(k)]))}
  if(rp.sel){d.lineWidth=4;d.strokeStyle='#ffd27a';for(const e of cellsOf(rp.sel,rp.drag?.i,rp.drag?.k)){const[i,k]=e.split(',').map(Number);d.strokeRect(i*u+2,k*u+2,u-4,u-4)}}
  if(rp.add&&rp.over){const w=whyNot([0,0,rp.add.l],...rp.over),small=rp.add.small&&pieceAt(...rp.over);d.lineWidth=4;d.strokeStyle=w&&!small?'#ff6a4d':'#ffffff';for(const e of cellsOf([0,0,rp.add.l],...rp.over)){const[i,k]=e.split(',').map(Number);d.strokeRect(i*u+2,k*u+2,u-4,u-4)}}
  $('roomturn').disabled=!rp.sel&&!rp.add;$('roomdel').disabled=!rp.sel;
  const m=magicOf(rp.pieces);$('roommagic').hidden=m<0;if(m>=0)$('roommagic').textContent=m>=15?'The enchanting table reaches level 30.':`${m} of the 15 bookshelves that an enchanting table needs for level 30. They stand two blocks away, with nothing in between.`;
}
function saveRoom(){if(!rp.changed)return;const plan=rp.pieces.map(p=>[p[0],p[1],p[2]]);town.rooms.set(rp.key,roomText(rp.kind,plan));rp.changed=false;rp.dirty=true;rebuild()}
function showRoom(){
  const q=rp.q,by=(a,b,c)=>q.l+':'+(q.x+a)+','+(q.y+b)+','+(q.z+c);$('roomkinds').innerHTML=[['','Automatic'],...Object.entries(ROOMKINDS).map(([k,v])=>[k,v.n])].map(([k,n])=>`<button type="button" role="radio" aria-checked="${k===rp.kind}" data-v="${k}">${n}</button>`).join('');
  $('roomnav').querySelectorAll('button').forEach(b=>{const k=by(...b.dataset.to.split(',').map(Number)),r=G.byKey.get(k);b.disabled=!r||r.c!==q.c});
  let n=0;while(town.cells.get(by(0,-n-1,0))===q.c)n++;$('roomtitle').textContent=n?`Floor ${n+1}`:'Ground floor';
  $('roomitems').replaceChildren(...CATALOGUE.map(([k,name,f,small])=>{const b=document.createElement('button'),c=document.createElement('canvas'),s=document.createElement('span'),l=f(rp.look),w=Math.max(...l.map(e=>e[0]))+1,h=Math.max(...l.map(e=>e[1]))+1,m=Math.max(w,h),d=c.getContext('2d');c.width=c.height=64;d.imageSmoothingEnabled=false;topView(d,64/m,l.map(([a,z,r,q])=>[a+(m-w)/2,z+(m-h)/2,r,keyId(q)]));
    b.type='button';b.dataset.k=k;s.textContent=name;b.append(c,s);b.setAttribute('aria-pressed',rp.add?.k===k);b.onclick=()=>{rp.add=rp.add?.k===k?null:{k,small,l:f(rp.look)};rp.sel=null;rp.over=null;showRoom();roomSay(rp.add?`Click in the room to put it down. Turn it with R.`:'')};return b}));drawRoom();
}
const roomSay=t=>{$('roommsg').textContent=t||'Drag furniture to move it. Pale squares stay free, for doors and stairs.'};
function openRoom(q){
  if(!q?.furn&&!$('o-furn').checked){$('o-furn').checked=true;rebuild(true);q=G.byKey.get(q.key)}if(!q?.furn)return;
  rp={key:q.key,before:snap(),dirty:false,add:null};readRoom();showRoom();roomSay();$('roomdlg').showModal();
}
function closeRoom(keep){
  if(!rp)return;if(keep)saveRoom();if(rp.dirty){if(keep){undo.push(rp.before);redo=[];plop(true);store()}else{load(rp.before);quiet=true;rebuild();quiet=false}}const k=rp.key,was=rp.dirty;rp=null;$('roomdlg').close();if(keep&&was)pop(k);ui();
}
$('roomok').onclick=()=>closeRoom(true);$('roomno').onclick=()=>closeRoom(false);$('roomdlg').addEventListener('cancel',e=>{e.preventDefault();closeRoom(false)});
$('roomkinds').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;if(v)town.rooms.set(rp.key,v);else town.rooms.delete(rp.key);rp.dirty=true;rp.changed=false;rebuild();rp.add=null;readRoom();showRoom();roomSay(v==='enchanting'&&rp.q.S<7?'This room is too small for level 30. A medium or large one has space for the shelves.':'')};
$('roomnav').onclick=e=>{const b=e.target.closest('button');if(!b)return;saveRoom();const q=rp.q,[x,y,z]=b.dataset.to.split(',').map(Number);rp.key=q.l+':'+(q.x+x)+','+(q.y+y)+','+(q.z+z);rp.add=null;readRoom();showRoom();roomSay()};
function turnPiece(){
  if(rp.add){rp.add.l=spin(rp.add.l,1);drawRoom();return}const p=rp.sel;if(!p)return;const old=p[2];for(let n=1;n<4;n++){p[2]=spin(old,n);for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])if(!whyNot(p,p[0]+a,p[1]+b)){p[0]+=a;p[1]+=b;rp.changed=true;drawRoom();return}}p[2]=old;roomSay('There is no room to turn it here.');
}
$('roomturn').onclick=turnPiece;$('roomdel').onclick=()=>{if(!rp.sel)return;rp.pieces=rp.pieces.filter(p=>p!==rp.sel);rp.sel=null;rp.changed=true;drawRoom();roomSay()};
$('roomdlg').addEventListener('keydown',e=>{if(!rp)return;const k=e.key.toLowerCase(),step={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[k];if(k==='r')turnPiece();else if(k==='delete'||k==='backspace')$('roomdel').click();else if(step&&rp.sel&&document.activeElement===$('roomcv')){e.preventDefault();const w=putPiece(rp.sel,rp.sel[0]+step[0],rp.sel[1]+step[1]);if(w)roomSay(w);drawRoom()}});
{const c=$('roomcv'),cell=e=>{const b=c.getBoundingClientRect(),n=rp.q.S;return[Math.floor((e.clientX-b.left)/b.width*n),Math.floor((e.clientY-b.top)/b.height*n)]};
 c.onpointerdown=e=>{if(!rp)return;const[i,k]=cell(e),p=pieceAt(i,k);
   if(rp.add){const w=putPiece([i,k,rp.add.l.map(b=>[...b])],i,k,rp.add.small);roomSay(w);if(!w){rp.sel=null;plop(true)}drawRoom();return}
   if(p){rp.sel=p;c.setPointerCapture(e.pointerId);rp.drag={i:p[0],k:p[1],di:i-p[0],dk:k-p[1]}}else if(rp.sel){const w=putPiece(rp.sel,i,k,true);roomSay(w);if(!w)plop(true);else if(w.startsWith('That does not fit'))rp.sel=null}drawRoom()};
 c.onpointermove=e=>{if(!rp)return;const[i,k]=cell(e);if(rp.drag){rp.drag.i=i-rp.drag.di;rp.drag.k=k-rp.drag.dk;drawRoom()}else if(rp.add&&e.pointerType!=='touch'){rp.over=[i,k];drawRoom()}};
 c.onpointerup=()=>{if(!rp?.drag)return;const g=rp.drag,p=rp.sel;rp.drag=null;if(g.i!==p[0]||g.k!==p[1]){const small=p[2].length===1&&/^(lantern|potted_|brewing)/.test(p[2][0][3]),w=putPiece(p,g.i,g.k,small);roomSay(w);if(!w)plop(true)}drawRoom()};c.onpointercancel=()=>{if(rp){rp.drag=null;drawRoom()}};c.onpointerleave=()=>{if(rp&&!rp.drag){rp.over=null;drawRoom()}}}
