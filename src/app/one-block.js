/* ---------- 27. One block at a time ---------- */
let inHandNow='stone_bricks'; // the block that is placed next
const FACES=['south','west','north','east'], spotKey=b=>b.join(',');
const editBlock=h=>h&&(h.p||h.b);
function blockPlan(h,how=variant.block){ // what a click would do: {at: [[place, block], …]} or why not
  const b=editBlock(h);if(!b)return null;const id=G.get(...b),old=REG[id];
  if(how==='take')return{box:b};
  if(how==='remove'){if(!id)return{box:b,why:'This is the bottom of the map. Dig with Terrain.'};return{box:b,at:[[b,'air'],...half(b,old).map(p=>[p,'air'])]}}
  const n=inHandNow,k=kindOf(n),ax=h.ax??1,sg=h.sgn??1,side=ax!==1,into=how==='change'&&!!(id||b[1]<0),p=into?b:b.map((v,i)=>v+(i===ax?sg:0));
  if(p[0]<0||p[2]<0||p[0]>=WS||p[2]>=WS||p[1]>=TOP+27||p[1]<-YB+1)return{box:p,why:'That is off the map.'};
  const there=REG[G.get(...p)];if(!into&&there.kind!=='air'&&there.kind!=='water')return{box:p,why:'There is something there already.'};
  const top=ax===1?sg<0:h.h[1]-Math.floor(h.h[1])>.5,wallD=side?(ax===0?(sg>0?1:3):(sg>0?2:0)):-1,d=wallD>=0&&['ladder','trapdoor','rod'].includes(k)?wallD:(turn+2)&3;
  let key=newKey(n,{d,wall:wallD>=0,top:k==='lantern'||k==='rod'?ax===1&&sg<0:top,axis:'xyz'[ax]});
  if(into&&old.kind===k&&k!=='cube')key=flatKey(n+(Object.keys(old.p).length?'['+Object.entries(old.p).map(e=>e.join('=')).join(',')+']':''));
  const at=[[p,key]],free=q=>{const o=REG[G.get(...q)].kind;return o==='air'||o==='water'||o===k};
  if(into)for(const q of half(p,old))if(old.kind!==k)at.push([q,'air']);
  if(k==='door'){const o=openKey(key),low=o.p.half!=='upper',q=[p[0],p[1]+(low?1:-1),p[2]];if(!free(q))return{box:p,why:'A door needs two blocks of room.'};at.push([q,low?key.replace('half=lower','half=upper'):key.replace('half=upper','half=lower')])}
  if(k==='bed'){const o=openKey(key),f=DIRN.indexOf(o.p.facing),s=o.p.part==='foot'?1:-1,q=[p[0]+DV[f][0]*s,p[1],p[2]+DV[f][1]*s];if(!free(q))return{box:p,why:'A bed needs two blocks of room.'};at.push([q,s>0?key.replace('part=foot','part=head'):key.replace('part=head','part=foot')])}
  if(/^(sand|gravel)$/.test(n)&&!G.get(p[0],p[1]-1,p[2])&&p[1]>0)return{box:p,why:'It would fall down there.'};
  return{box:p,at};
}
function half(b,o){ // the other half of a door, a bed or a tall plant
  if(o.kind==='door')return[[b[0],b[1]+(o.p.half==='lower'?1:-1),b[2]]].filter(q=>REG[G.get(...q)].kind==='door');
  if(o.kind==='bed'){const f=DIRN.indexOf(o.p.facing),s=o.p.part==='foot'?1:-1;return[[b[0]+DV[f][0]*s,b[1],b[2]+DV[f][1]*s]].filter(q=>REG[G.get(...q)].kind==='bed')}return[];
}
function blockAct(h,how){
  const t=blockPlan(h,how);if(!t)return;if(t.why){notice(t.why);return}
  if(how==='take'||!t.at){const id=G.get(...t.box),n=id?REG[id].name:'grass_block';if(!SHELF.has(n)){notice(`${nice(n)} can’t be placed by hand.`);return}inHandNow=n;variant.block='add';strip();ui();notice(`${nice(n)} is in your hand.`);return}
  if(town.edits.size+t.at.length>EDITMAX){notice('That is as many blocks as can be set by hand in one town.');return}
  mark();const clears=t.at.every(e=>e[1]==='air');
  if(clears){ // a block that was added goes for good; one that belongs to a house leaves a hole
    const had=t.at.filter(e=>town.edits.has(spotKey(e[0])));for(const e of had)town.edits.delete(spotKey(e[0]));if(had.length)rebuild();const left=t.at.filter(e=>G.get(...e[0]));for(const e of left)town.edits.set(spotKey(e[0]),'air');if(left.length||!had.length)rebuild();dropLoose();plop(false);return}
  for(const[p,k]of t.at)town.edits.set(spotKey(p),k);rebuild();
  if(t.at.some(([p,k])=>k!=='air'&&!G.get(...p))){load(undo.pop());rebuild();const k=kindOf(inHandNow);notice(k==='plant'?'Flowers need grass under them.':k==='ladder'?'A ladder needs a full block behind it.':k==='lantern'?'A lantern needs something to hang from or stand on.':'That needs something to hold it.');return}
  plop(true);
}
// what was set by hand on a house goes when the house goes
function dropEdits(o){if(o===undefined)return;for(const k of[...town.edits.keys()]){const[x,y,z]=k.split(',').map(Number);if(G.own[G.ix(x,y,z)]===o)town.edits.delete(k)}}
const dropLoose=()=>{for(const[k,v]of town.edits)if(v!=='air'&&!G.get(...k.split(',').map(Number)))town.edits.delete(k)}; // what fell because its hold was taken away
const handSet=h=>{const b=editBlock(h),v=b&&town.edits.get(spotKey(b));return!!v&&v!=='air'};
const tileCanvas=(n,px=32)=>{const c=document.createElement('canvas');c.width=c.height=16;c.style.width=c.style.height=px+'px';const id=keyId(newKey(n)),f=boxes(id)[0];c.getContext('2d').drawImage(tileOf(f?.[6]??tileFor(REG[id],2)),0,0);return c};
let shelfNow=0;
function drawShelf(){
  const f=$('blkfind').value.trim().toLowerCase(),l=f?SHELVES.flatMap(s=>s[1]).filter((n,i,a)=>nice(n).toLowerCase().includes(f)&&a.indexOf(n)===i):SHELVES[shelfNow][1];
  $('blkshelves').innerHTML=SHELVES.map((s,i)=>`<button role="radio" aria-checked="${!f&&i===shelfNow}" data-i="${i}">${s[0]}</button>`).join('');
  $('blkgrid').replaceChildren(...l.map(n=>{const b=document.createElement('button'),s=document.createElement('span');b.type='button';b.title=nice(n);b.setAttribute('role','radio');b.setAttribute('aria-checked',n===inHandNow);s.textContent=nice(n);b.append(tileCanvas(n),s);b.onclick=()=>{inHandNow=n;$('blkdlg').close();if(variant.block==='remove'||variant.block==='take')variant.block='add';strip();ui();store()};return b}));
  $('blknone').hidden=!!l.length;
}
$('blkshelves').onclick=e=>{const b=e.target.closest('button');if(b){shelfNow=+b.dataset.i;$('blkfind').value='';drawShelf()}};$('blkfind').oninput=drawShelf;$('blkclose').onclick=()=>$('blkdlg').close();
function openShelf(){$('blkfind').value='';shelfNow=Math.max(0,SHELVES.findIndex(s=>s[1].includes(inHandNow)));drawShelf();$('blkdlg').showModal()}
function blockStrip(s){const b=document.createElement('button');b.className='pick inhand';b.id='blkpick';b.append(tileCanvas(inHandNow,28),nice(inHandNow));s.prepend(b)}
