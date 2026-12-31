
/* ---------- 9. Editing ---------- */
const WORLDS=[],worldNo=W=>{if(!W)return-1;let i=WORLDS.indexOf(W);if(i<0)i=WORLDS.push(W)-1;return i};
const snap=()=>JSON.stringify({world:worldNo(town.world),lats:town.lats,cells:[...town.cells],paths:town.world?landDiff(town.paths,landMaps(town.world).paths):[...town.paths],lines:[...town.lines],height:town.world?landDiff(town.height,landMaps(town.world).height):[...town.height],rock:[...town.rock],sea:[...town.sea],lights:[...town.lights],jobs:[...town.jobs],age:[...town.age],rooms:[...town.rooms],edits:[...town.edits],forms:[...town.forms],wild:[...town.wild],banks:[...town.banks],land:town.land,cheap:!!town.cheap,season:town.season||'',selflit:!!town.selflit,items:town.items,nid});
function load(j){const s=typeof j==='string'?JSON.parse(j):j;town={lats:{...newTown().lats,...s.lats},cells:new Map(s.cells),world:WORLDS[s.world]||null,paths:landJoin(WORLDS[s.world]?landMaps(WORLDS[s.world]).paths:[],s.paths),lines:new Map(s.lines),height:landJoin(WORLDS[s.world]?landMaps(WORLDS[s.world]).height:[],s.height||[]),rock:new Map(s.rock||[]),sea:new Map(s.sea||[]),lights:new Map(s.lights||[]),jobs:new Map(s.jobs||[]),age:new Map(s.age||[]),rooms:new Map(s.rooms||[]),edits:new Map(s.edits||[]),forms:new Map(s.forms||[]),wild:new Map(s.wild||[]),banks:new Map(s.banks||[]),land:s.land||null,cheap:!!s.cheap,season:s.season||'',selflit:!!s.selflit,items:s.items||[]};nid=s.nid||1}
const mark=()=>{undo.push(snap());let n=0;for(let i=undo.length-1;i>=0;i--){n+=undo[i].length;if(n>6e7||undo.length-i>120){undo.splice(0,i+1);break}};redo=[]};
function step(a,b){if(!a.length)return;b.push(snap());load(a.pop());quiet=true;rebuild();quiet=false}
function pop(...ks){ // makes new pieces spring up
  if(still)return;const b=[1e9,1e9,1e9,-1e9,-1e9];popN=popN%250+1;popOf.clear();for(const k of ks){const o=G.ids.get(k);if(o===undefined)continue;popOf.set(o,popN);const e=entBox(k);if(e){b[0]=Math.min(b[0],e[0]);b[1]=Math.min(b[1],e[1]);b[2]=Math.min(b[2],e[2]);b[3]=Math.max(b[3],e[0]+e[3]);b[4]=Math.max(b[4],e[2]+e[5])}}
  if(b[0]<1e9)pops={n:popN,t:performance.now(),c:new THREE.Vector3((b[0]+b[3])/2-HALF,b[1],(b[2]+b[4])/2-HALF)};
}
let ac;function plop(up){if(!sound)return;try{ac=ac||new AudioContext();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),f=up?300+Math.random()*160:170;o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(up?f*2.1:f*.5,t+.09);g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.17)}catch{}}
const HINT={ridge:'Drag to draw a mountain range, click for one mountain. Houses, streets and water keep their place. Right-click takes a mountain away.',river:'Drag to draw a river. It flows down with the land and makes waterfalls. Click for a lake. Bridges, mills and docks find their own place at the water. Right-click water to fill it in.',nature:'Drag to paint natural land, with its own ground, trees and plants. It keeps clear of houses and streets. Right-click clears it.',shape:'Click a house to change its shape. Balconies, bay windows and chimneys go where you click.',redstone:'Click the ground to place a machine that works in the game. The water lift goes on an upper wall.',block:'Click to place one block, right-click to take one away. It stays that way when you build nearby.',room:'Click a house to look into the room, choose what it is for and move the furniture.',shop:'Click a house to open a shop in it, with a sign, furniture and work for a villager.',wall:'Drag to build a town wall. Where a path crosses it, a gate opens. Click a wall to change its theme, size or age.',terrain:'Drag to shape the land. Land and Island make ground in the middle of water.',deck:'Drag out a deck on land or water, or click a wall. Decks that meet join up. Click a deck again to restyle it.',canopy:'Click a wall for an awning, or drag one out. Canopies that touch become one roof.',build:'Click to add a room. Some arrangements bring out surprises.',stairs:'Click a wall upstairs, a castle roof or a raised deck. Click again to turn it, or drag to send it in any direction.',bridge:'Click water for the shortest way across, click an upper wall to reach the building opposite, or drag between any two points. Click a bridge to change it.',path:'Drag across the ground to draw.',street:'Drag to lay a street. It eases over hills, tunnels through high ones and bridges water. The dial sets the width.',district:'Drag out an area to fill it, or click to drop one at its usual size. Areas with streets join on to the streets beside them.',decor:'Click to place. Press R to turn it.',landmark:'Click the ground to place a whole building. R turns it, and the dial sets its size.',copy:'Click a building to pick it up, then click the ground to place copies. A building can also be shared as a code.',paint:'Click a room to change its style and its age. Bridges, walls and other pieces take the age.',erase:'Click anything to remove it. Drag over paths to rub them out.'};
let noteT;const notice=t=>{$('hint').textContent=t;clearTimeout(noteT);noteT=setTimeout(()=>$('hint').textContent=HINT[tool],4200)};
function addItem(t){if(t.old)town.items=town.items.filter(i=>i!==t.old);const it={...t.item,id:nid++};if(it.th===undefined)it.th=theme;if(age&&!GREENKINDS.has(it.k))it.age=age;else if(!t.old)delete it.age;if(MARKLOOK[it.k]){if(det)it.dt=det;else if(!t.old)delete it.dt}town.items.push(it);return'i'+it.id}
function place(t){if(!t)return;if(t.why){notice(t.why);return}mark();const k=addItem(t);rebuild();if(!alive(k)){load(undo.pop());rebuild();notice('That does not fit there.');return}pop(k);plop(true);if(t.say&&!justFound)notice(t.say)}
function addRoom(t){if(!t||!t.ok){if(t)notice('No room there.');return}mark();if(t.lat)town.lats[t.l]=t.lat;const k=t.l+':'+t.x+','+t.y+','+t.z;town.cells.set(k,paint);settleRooms([k]);rebuild();pop(k);plop(true)}
const isLine=()=>tool==='path'&&variant.path>=5&&variant.path<8;
function brush(x,z,del){ // paints or rubs out ground around one column
  const w=del?size+1:isLine()?0:size;let c=false;
  for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++){if(w&&Math.hypot(i,j)>w+.4)continue;const a=x+i,b=z+j,k=a+','+b;if(a<0||b<0||a>=WS||b>=WS)continue;
    if(del){if(wildOf(town,a,b)){town.wild.delete(k);if(wildOf(town,a,b))town.wild.set(k,0);c=true}c=town.banks.get(k)<100&&town.banks.delete(k)||c;c=town.paths.delete(k)||c;c=town.lines.delete(k)||c}else if(isLine()){const v=variant.path+16*(size+(variant.path===5?1:0))+256*theme;if(town.lines.get(k)!==v){town.lines.set(k,v);c=true}}else{const v=variant.path===4||variant.path===8?variant.path:theme*100+variant.path;if(town.paths.get(k)!==v){town.paths.set(k,v);c=true}}}
  return c;
}
let stroke=null;
const eachIn=(x,z,r,fn)=>{for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const d=Math.hypot(i,j);if(d<=r+.3&&onMap(x+i,z+j))fn(x+i,z+j,d)}};
const TR=()=>variant.terrain>4?[2,4,7][size]:[4,7,11][size];
const topAt=(k,h)=>{const v=town.rock.get(k)||0;return v>0?Math.floor(v/100):h}; // the surface you see: over a cave that is the top of the rock
function shape(x,z){ // one touch of the terrain brush; a stroke never stacks up on itself
  const v=variant.terrain,r=v>7?[3,5,8][size]*(v===9?1.6:1)|0:TR(),b=stroke.base,at=(x,z)=>b.get(x+','+z)||0,put=(k,h)=>{h=Math.max(0,Math.min(HMAX,Math.round(h)));const c=town.rock.get(k)||0;
    if(c>0){const lo=c%100;if(Math.floor(c/100)!==h){if(h>lo)town.rock.set(k,lo+100*h);else town.rock.delete(k);stroke.changed=true}return}if(c<0&&h<=-c+1){town.rock.delete(k);h=0}
    if((town.height.get(k)||0)!==h){h?town.height.set(k,h):town.height.delete(k);stroke.changed=true}};
  if(stroke.level===undefined)stroke.level=v===8&&stroke.side!==undefined?stroke.side:at(x,z);
  if(v===8||v===9){eachIn(x,z,r,(X,Z,d)=>{const k=X+','+Z,t=1-(d/(r+.4))**2;if(t<=0)return;
    if(v===8){const f=stroke.level,h=topAt(k,town.height.get(k)||0),old=town.rock.get(k)||0;if(old<0||h<=f+1)return;const lo=Math.max(old>0?old%100:0,f+Math.max(3,Math.round([5,8,13][size]*Math.sqrt(t))));
      if(old>0&&(town.height.get(k)||0)<f)return;const o2=h>=lo+2;f?town.height.set(k,f):town.height.delete(k);o2?town.rock.set(k,lo+100*h):town.rock.delete(k);if(town.paths.get(k)===4)town.paths.delete(k);town.lines.delete(k);stroke.changed=true}
    else{if((town.height.get(k)||0)&&!(town.rock.get(k)<0)||town.paths.has(k)||G.cellAt(X,0,Z)||G.cellAt(X,3,Z))return;const L=[24,32,40][size],lo=L-1-Math.round(Math.sqrt(t)*r*.8*(.75+rnd(X>>1,2,Z>>1,75)*.5)),top=L+Math.round(t*[1,2,3][size]),was=town.rock.get(k)||0;const l2=was?Math.min(-was,lo):lo;town.height.set(k,Math.max(was?town.height.get(k):0,top));town.rock.set(k,-Math.max(2,l2));stroke.changed=true}});return}
  eachIn(x,z,r,(X,Z,d)=>{const k=X+','+Z,h=at(X,Z),e=.5+.5*Math.cos(Math.PI*Math.min(1,d/(r+.5)));
    if(v===0||v===1){const o=Math.max(stroke.off.get(k)||0,[2.4,3.6,5.6][size]*e);stroke.off.set(k,o);if(!v&&o>=.5&&town.paths.get(k)===4)town.paths.delete(k);put(k,h+(v?-o:o))}
    else if(v===2)put(k,stroke.level);
    else if(v===3){let t=0,n=0;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(onMap(X+i,Z+j)){t+=at(X+i,Z+j);n++}put(k,t/n)}
    else if(v===4){if(d<r-.8+rnd(X>>1,3,Z>>1,70)*1.6){put(k,Math.max(h,stroke.level+[4,5,6][size]));if(town.paths.get(k)===4)town.paths.delete(k)}}
    else if(v===6){if(d<r-.4+rnd(X>>1,5,Z>>1,72)*1.4&&town.paths.get(k)===4){town.paths.delete(k);stroke.changed=true;put(k,stroke.level)}}
    else if(v===7){const w=r+[2,3,4][size],n=d+rnd(X>>1,6,Z>>1,73)*1.6;if(n<r+.8){if(town.paths.get(k)===4||town.paths.get(k)===8)town.paths.delete(k);if(n>r-1)town.paths.set(k,8);const o=Math.max(stroke.off.get(k)||0,[2,3,5][size]*Math.max(0,.5+.5*Math.cos(Math.PI*Math.min(1,d/(r-.5)))));stroke.off.set(k,o);stroke.changed=true;put(k,Math.max(town.height.get(k)||0,stroke.level+o))}}
    else if(d<r-.4+rnd(X>>1,4,Z>>1,71)*1.2){put(k,stroke.level);town.lines.delete(k);if(town.paths.get(k)!==4){town.paths.set(k,4);stroke.changed=true}}});
}
function drawTo(hit,del){
  if(!hit)return;const x=hit.ground?hit.x:Math.max(0,Math.min(WS-1,Math.floor(hit.h[0]))),z=hit.ground?hit.z:Math.max(0,Math.min(WS-1,Math.floor(hit.h[2])));let c=false,[a,b]=stroke.last||[x,z];
  if(tool==='terrain'&&!del){if(!stroke.base){stroke.base=new Map(town.height);for(const[k,q]of town.rock)if(q>0)stroke.base.set(k,Math.floor(q/100));if(hit.h[1]<G.ht(x,z)||(town.rock.get(x+','+z)||0)>0||hit.ax!==1)stroke.side=Math.max(0,hit.ax!==1&&hit.ax!==undefined?Math.floor(hit.h[1]):G.ht(x,z));stroke.off=new Map()}const n=Math.max(1,Math.ceil(Math.hypot(x-a,z-b)/2));for(let i=stroke.last?1:n;i<=n;i++)shape(Math.round(a+(x-a)*i/n),Math.round(b+(z-b)*i/n));stroke.last=[x,z];if(stroke.changed)stale=true;return}
  if(tool==='nature'){const keep=variant.nature;if(del)variant.nature=0;const n=Math.max(1,Math.ceil(Math.hypot(x-a,z-b)/3));for(let i=stroke.last?1:n;i<=n;i++)c=sow(Math.round(a+(x-a)*i/n),Math.round(b+(z-b)*i/n))||c;variant.nature=keep;stroke.last=[x,z];if(c){stroke.changed=true;stale=true}return}
  c=brush(a,b,del)||c;while(a!==x||b!==z){if(Math.abs(x-a)>=Math.abs(z-b))a+=Math.sign(x-a);else b+=Math.sign(z-b);c=brush(a,b,del)||c}
  stroke.last=[x,z];if(c){stroke.changed=true;stale=true}
}
function erase(hit){
  if(handSet(hit)){blockAct(hit,'remove');return true}
  if(!hit||hit.ground)return false;mark();const e=hit.ent;dropEdits(G.ids.get(e.cell?e.key:'i'+e.item.id)??e.o);if(e.cell)town.cells.delete(e.key);else town.items=town.items.filter(i=>i!==e.item);rebuild();plop(false);return true;
}
const TWO={stairs:stairTarget,bridge:bridgeTarget,deck:deckTarget,canopy:canopyTarget}; // tools that take a click or a drag
function showLine(l,c){trail.visible=!!l;if(!l)return;ghost.visible=face.visible=false;trail.geometry.dispose();trail.geometry=new THREE.BufferGeometry().setFromPoints(l.map(p=>new THREE.Vector3(p[0]-HALF,p[1],p[2]-HALF)));trail.material.color.set(c)}
function showBox(b,c){trail.visible=false;ghost.visible=face.visible=!!b;dirty=true;if(!b)return;for(const m of[ghost,face]){m.position.set(b[0]+b[3]/2-HALF,b[1]+b[4]/2,b[2]+b[5]/2-HALF);m.scale.set(b[3]+.1,b[4]+.1,b[5]+.1)}ghost.material.color.set(c);face.material.color.set(c)}
function hover(e){
  const h=e&&pick(e);tell(h);if(!h)return showBox(null);const cellBox=q=>[q.X,q.Y,q.Z,q.S,q.H,q.S];
  if(tool==='build'){const t=roomTarget(h);return showBox(t?.box,t?.ok?'#ffffff':'#ff6a4d')}
  if(TWO[tool]){const own=h.ent?.item?.t===tool;if(!stroke&&own&&entBox(h.ent.key))return showBox(entBox(h.ent.key),'#ffd27a');
    const t=stroke?TWO[tool](stroke.from,h):(tool!=='bridge'&&tool!=='stairs')||!h.ground||tool==='bridge'&&G.wet(h.x,h.z)?TWO[tool](h):null;showBox(t?.box||(h.ground?[h.x,G.standAt(h.x,h.z),h.z,1,1,1]:null),t?.why?'#ff6a4d':'#ffffff');if(t?.line)showLine(t.line,'#ffffff');return}
  if(tool==='wall'){const p=AREA.wall.plan(stroke?stroke.from:h,stroke&&moved>=6?h:null);return p?AREA.wall.show(p):showBox(null)}
  if(tool==='river'&&!stroke&&isNaN(variant.river)){const t=waterside(h);showBox(t?.box||null,t?.why?'#ff6a4d':'#ffffff');if(t?.line)showLine(t.line,'#ffffff');return}
  if(AREA[tool]){const p=AREA[tool].plan(stroke?stroke.from:h,stroke?h:null);if(p&&(stroke||tool==='district'))AREA[tool].show(p);else{const g=groundOf(h);showBox([g.x-size-1,G.ht(g.x,g.z),g.z-size-1,2*size+3,.3,2*size+3],'#ffffff')}return}
  if(tool==='terrain'){const r=TR(),x=Math.floor(h.h[0]),z=Math.floor(h.h[2]);return showBox([x-r,G.ht(x,z),z-r,2*r+1,.4,2*r+1],'#ffffff')}
  if(tool==='block'){const t=blockPlan(h);return showBox(t?[...t.box,1,1,1]:null,t?.why?'#ff6a4d':variant.block==='remove'?'#ff6a4d':'#ffffff')}
  if(tool==='nature'){const r=NATR[size],x=Math.floor(h.h[0]),z=Math.floor(h.h[2]);return showBox([x-r,G.ht(x,z),z-r,2*r+1,.4,2*r+1],variant.nature?'#8fd26a':'#ff6a4d')}
  if(tool==='redstone'){const t=redTarget(h);return showBox(t?.box,t?.ok?'#ffffff':'#ff6a4d')}
  if(tool==='copy')return showBox(...copyBox(h));
  if(tool==='landmark'){const t=markTarget(h);return showBox(t?.box,t?.ok?'#ffffff':'#ff6a4d')}
  if(tool==='decor'){const t=decorTarget(h);return showBox(t?.box,'#ffffff')}
  if(tool==='path'||(tool==='erase'&&h.ground)){const w=tool==='erase'?size+1:isLine()?0:size,x=Math.floor(h.h[0]),z=Math.floor(h.h[2]);return showBox([x-w,G.ht(x,z),z-w,2*w+1,.3,2*w+1],tool==='erase'?'#ff6a4d':'#ffffff')}
  if(tool==='shop'&&h.ent?.cell){const l=houseRooms(h.ent),lo=k=>Math.min(...l.map(r=>r[k])),hi=(k,s)=>Math.max(...l.map(r=>r[k]+r[s]));return showBox([lo('X'),lo('Y'),lo('Z'),hi('X','S')-lo('X'),hi('Y','H')-lo('Y'),hi('Z','S')-lo('Z')],'#ffd27a')}
  if(h.ent?.cell)return showBox(cellBox(h.ent),tool==='erase'?'#ff6a4d':'#ffffff');
  showBox(tool==='erase'&&h.p?[...h.p,1,1,1]:null,'#ff6a4d');
}
function tell(h){ // names the block under the pointer
  const at=!h?null:h.p||tool==='block'&&h.b||[h.x,Math.max(-1,G.ht(h.x,h.z)-1),h.z];let id=at?G.get(...at):0;if(h?.ground&&h.h[1]>G.ht(h.x,h.z)+.02){const y=Math.floor(h.h[1]-.01);id=G.get(h.x,y,h.z)||id}
  const sign=id&&REG[id].kind==='sign'&&signOf(h.ent);$('blk').textContent=sign?'“'+sign.join(' ').trim()+'”':at?nice(id?REG[id].name:'grass_block'):'';$('blk').hidden=!at;
}
function act(e,del){
  if(choosing){const h=pick(e);if(!h?.ent?.cell){notice('Click a building.');return}only=oneBuilding(h.ent);choosing=false;notice(HINT[tool]||'');openExport();return}
  const h=pick(e);if(!h)return;
  if(tool==='block'){blockAct(h,del?'remove':variant.block);if(e.pointerType!=='touch')hover(e);return}
  if(tool==='ridge'&&del){const x=Math.floor(h.h[0]),z=Math.floor(h.h[2]);if(!(town.banks.get(x+','+z)>100)){notice('Right-click a mountain to take it away.');return}mark();levelMountain(town,x,z);rebuild();plop(false);return}
  if(tool==='river'&&del){const x=Math.floor(h.h[0]),z=Math.floor(h.h[2]);if(!(town.banks.get(x+','+z)<100)){notice('Right-click the water of a river or lake to fill it in.');return}mark();dryOut(town,x,z);rebuild();plop(false);return}
  if(tool==='nature'){if(!del)return;stroke={};const s=snap();drawTo(h,true);if(stroke.changed){undo.push(s);redo=[];plop(false)}stroke=null;return}
  if(del||tool==='erase'){if(!erase(h)&&h.ground){stroke={};const s=snap();drawTo(h,true);if(stroke.changed){undo.push(s);redo=[];plop(false)}stroke=null}}
  else if(h.over&&['build','decor','landmark','copy'].includes(tool))notice('There is a cave under here. Slide Cutaway down to build inside it.');
  else if(tool==='build')addRoom(roomTarget(h));
  else if(tool==='copy')copyAct(h);
  else if(tool==='landmark')markAct(h);
  else if(tool==='decor')place(decorTarget(h));
  else if(tool==='paint')paintOn(h);
  else if(tool==='shape')shapeAct(h);
  else if(tool==='redstone')redAct(h);
  else if(tool==='room'){if(h.ent?.cell)openRoom(h.ent);else notice('Click a house.')}
  else if(tool==='shop'){if(h.ent?.cell)openShop(h.ent);else notice('Click a house.')}
  if(e.pointerType!=='touch')hover(e);
}
const pts=new Map();let moved=0,pinch=null;
const pan=(dx,dy)=>{const k=view.d/innerHeight*.62,c=Math.cos(view.t),s=Math.sin(view.t);view.x-=(dx*c+dy*s)*k;view.z-=(-dx*s+dy*c)*k};
const draws=()=>!!AREA[tool]||tool==='path'||tool==='nature'||tool==='terrain'||tool==='erase'||!!TWO[tool];
cv.addEventListener('pointerdown',e=>{
  cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button});pinch=null;
  if(pts.size>1){if(stroke?.changed&&stroke.before){load(stroke.before);stale=true}stroke=null;moved=99;return}
  moved=0;stroke=null;
  if(e.button===0&&!e.shiftKey&&draws()){const h=pick(e);if(tool==='erase'&&!h?.ground)return;if(!h)return;stroke={from:h,before:snap()};if(tool==='path'||tool==='terrain'||tool==='nature')drawTo(h)}
});
cv.addEventListener('pointermove',e=>{
  const p=pts.get(e.pointerId);if(!p){if(e.pointerType!=='touch')hover(e);return}
  const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
  if(pts.size===2){const[a,b]=[...pts.values()],n={d:Math.hypot(a.x-b.x,a.y-b.y),a:Math.atan2(b.y-a.y,b.x-a.x),m:[(a.x+b.x)/2,(a.y+b.y)/2]};if(pinch){view.d*=pinch.d/n.d;let k=n.a-pinch.a;if(k>3)k-=2*Math.PI;if(k<-3)k+=2*Math.PI;view.t+=k;pan(n.m[0]-pinch.m[0],n.m[1]-pinch.m[1])}pinch=n;aim();return}
  if(stroke){if(TWO[tool]||AREA[tool])hover(e);else{drawTo(pick(e),tool==='erase');if(moved>6)hover(e)}return}
  if(moved<6)return;ghost.visible=face.visible=false;if(p.b===1||e.shiftKey)pan(dx,dy);else{view.t-=dx*.006;view.p+=dy*.005}aim();
});
const end=e=>{
  const p=pts.get(e.pointerId);if(!p)return;pts.delete(e.pointerId);pinch=null;const up=e.type==='pointerup';
  if(stroke&&!pts.size){const s=stroke;
    if(AREA[tool]){stroke=null;showBox(null);if(up){const p=AREA[tool].plan(s.from,moved<6?null:pick(e));if(p)AREA[tool].act(p);else notice(tool==='wall'?'Drag along the ground to build a wall.':'Drag further to lay a street.')}}
    else if(TWO[tool]){stroke=null;if(up){const t=TWO[tool](s.from,moved<6?null:pick(e));if(t&&!t.item&&!t.why)t.why='That does not fit there.';place(t);strip();ui()}if(e.pointerType!=='touch')hover(e)}
    else{if(up&&moved<6&&tool!=='terrain'&&tool!=='nature')drawTo(pick(e),tool==='erase');stroke=null;if(s.changed){undo.push(s.before);redo=[];plop(tool!=='erase')}}
    return}
  if(up&&moved<6&&!pts.size&&p.b!==1)act(e,p.b===2);else if(!pts.size)store();
};
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerleave',()=>{showBox(null);tell(null)});cv.addEventListener('wheel',e=>{e.preventDefault();view.d*=Math.exp(e.deltaY*(e.deltaMode?.03:.001));aim()},{passive:false});
const KEYT={y:'ridge',h:'river',n:'nature',a:'shape',q:'redstone',x:'block',m:'room',w:'wall',j:'shop',i:'district',u:'street',t:'terrain',b:'build',s:'stairs',g:'bridge',k:'deck',o:'canopy',p:'path',d:'decor',c:'paint',v:'copy',l:'landmark',e:'erase'};
const setTool=t=>{tool=t;stroke=null;showBox(null);grid.visible=t==='build';clearTimeout(noteT);$('hint').textContent=HINT[t];strip();ui()};
addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')||e.target.matches('input,select'))return;const k=e.key.toLowerCase(),cmd=e.ctrlKey||e.metaKey;
  if(cmd&&k==='z'){e.preventDefault();e.shiftKey?step(redo,undo):step(undo,redo)}else if(cmd&&k==='y'){e.preventDefault();step(redo,undo)}else if(cmd)return;
  else if(k>='1'&&k<='9'){const b=$('strip').querySelectorAll('[role=radio]')[k-1];if(b)b.click()}
  else if(k==='r'&&tool==='copy')turnClip();
  else if(k==='f')startWalk();
  else if(k==='r'){turn=(turn+1)&3;notice('Turned to face '+['south','west','north','east'][turn]+'.')}
  else if(k==='['||k===']')setSize(Math.max(0,Math.min(2,size+(k===']'?1:-1))));
  else if(KEYT[k])setTool(KEYT[k]);
  else if(k.startsWith('arrow')&&e.target===cv){if(k==='arrowleft')view.t-=.12;if(k==='arrowright')view.t+=.12;if(k==='arrowup')view.p+=.08;if(k==='arrowdown')view.p-=.08;aim()}
});

/* ---------- 10. Controls, saving, export ---------- */
const PICKS={ridge:CRAGS.slice(1).map((r,i)=>[i+1,r.n]),river:[...RIVERS.slice(1).map((r,i)=>[i+1,r.n]),['bridge','Bridge across'],['mill','Water mill'],['dock','Fishing dock']],nature:[...WILDS.slice(1).map((n,i)=>[i+1,n]),[0,'Clear']],shape:[['round','Round tower'],['hip','Hipped roof'],['turn','Turn the roof'],['terrace','Roof terrace'],['balcony','Balcony'],['bay','Bay window'],['curved','Curved roof'],['halfhip','Half-hipped roof'],['turret','Corner tower'],['chimney','Chimney'],['garden','Garden'],['wheel','Mill wheel'],['jetty','Upper floor out'],['wing','Side wing'],['passage','Passage'],['plain','Plain']],redstone:[['sorter','Item sorter'],['canefarm','Sugar cane farm'],['wheatfarm','Wheat farm'],['coop','Egg coop'],['smelter','Furnace house'],['hiddenstairs','Hidden stairs'],['library','Secret library'],['leverbridge','Working drawbridge'],['carttower','Cart tower'],['lift','Water lift']],block:[['add','Add'],['change','Swap'],['remove','Take away'],['take','Pick up from the town']],shop:[...JOBKEYS.map(k=>[k,JOBS[k].n]),['home','Home']],wall:[[3,'Round the houses'],[1,'Square'],[2,'Circle'],[0,'Straight']],street:[[0,'Road'],[5,'Road over the hills'],[2,'Roundabout'],[3,'Crossing'],[4,'Street sign'],[1,'Railway']],district:DISTRICT,terrain:[[0,'Raise'],[1,'Lower'],[2,'Flatten'],[3,'Smooth'],[4,'Cliff'],[5,'Water'],[6,'Land'],[7,'Island'],[8,'Cave'],[9,'Sky island']],stairs:[[0,'Stone'],[1,'Timber'],[2,'Covered'],[3,'Zigzag'],[4,'Turret'],[5,'Grand'],[6,'Spiral'],[7,'Corner'],[8,'Angled'],[9,'Curved'],[10,'Double'],[11,'Ladder']],bridge:[[0,'Stone arches'],[1,'Timber'],[2,'Covered'],[3,'Rope'],[4,'Drawbridge'],[5,'Fortified'],[6,'Plank walk'],[7,'Garden'],[8,'Market'],[9,'Ruined']],
  deck:[[0,'Timber'],[1,'Railed'],[2,'Stone quay'],[3,'Pontoon'],[4,'Round'],[5,'Garden terrace'],[6,'Fishing dock']],canopy:[[0,'Red cloth'],[1,'Blue cloth'],[2,'Shingle'],[3,'Pergola'],[4,'Green cloth'],[5,'Thatch'],[6,'Lantern strings']],path:[[1,'Gravel'],[2,'Cobble'],[3,'Dirt'],[9,'Paving'],[10,'Boardwalk'],[8,'Sand'],[4,'Stream'],[5,'Hedge'],[6,'Fence'],[7,'Low wall']],
  decor:[]};
const DECOR={all:[['tree','Tree'],['pine','Pine'],['lamp','Lamp post'],['lantern','Lantern'],['ivy','Ivy'],['banner','Banner'],['garden','Flower bed'],['fountain','Fountain'],['bench','Bench'],['boat','Boat'],['rocks','Rocks'],['bellpost','Village bell']],
  0:[['well','Well'],['stall','Market stall'],['cart','Hay cart'],['crates','Crates'],['vines','Vines'],['winepress','Wine press'],['fire','Campfire'],['haystack','Haystack'],['woodpile','Woodpile'],['statue','Statue'],['gate','Garden gate'],['scarecrow','Scarecrow'],['graves','Graves'],['ruin','Ruins']],
  1:[['pool','Pool'],['sunbed','Sunbeds'],['streetlight','Street light'],['car','Car'],['sculpture','Sculpture'],['hedge','Planter'],['balloon','Hot-air balloon']],
  2:[['torii','Torii gate'],['toro','Stone lantern'],['koi','Koi pond'],['zen','Zen garden'],['bamboo','Bamboo'],['bonsai','Bonsai'],['gate','Garden gate'],['well','Well']],
  3:[['palm','Palm'],['cactus','Cactus'],['tent','Tent'],['oasis','Oasis'],['rug','Rug seller'],['camel','Camels'],['obelisk','Obelisk'],['well','Well'],['stall','Market stall'],['fire','Campfire']],
  4:[['palm','Palm'],['umbrella','Beach umbrella'],['lighthouse','Lighthouse'],['icecream','Ice cream cart'],['surf','Surfboards'],['stall','Market stall'],['crates','Crates'],['cannon','Cannon'],['treasure','Treasure'],['ruin','Ruins']],
  6:[['runestone','Runestone'],['firepit','Fire pit'],['longship','Longship'],['dryrack','Drying rack'],['snowman','Snowman'],['sled','Sled'],['rink','Ice rink'],['woodpile','Woodpile'],['well','Well']],
  7:[['gears','Gears'],['boiler','Boiler'],['steamlamp','Steam lamp'],['pipes','Pipes'],['engine','Steam engine'],['clockpost','Street clock'],['crane','Crane'],['tesla','Tesla coil'],['crates','Crates'],['statue','Statue']],
  5:[['neonsign','Neon sign'],['hologram','Hologram'],['vending','Vending machines'],['hovercar','Hover car'],['noodles','Noodle bar'],['pylon','Pylon'],['streetlight','Street light']],
  8:[['dwarf','Stone dwarf'],['pillar','Great pillar'],['anvil','Smithy'],['brazier','Brazier'],['minecart','Mine carts'],['crystal','Crystals'],['kegs','Ale kegs'],['bones','Dragon bones']],
  10:[['netherportal','Nether portal'],['soulfire','Soul fire'],['lavapool','Lava pool'],['fungus','Giant fungus'],['basaltcol','Basalt columns'],['wartbed','Wart bed'],['bones','Old bones'],['pillar','Great pillar'],['brazier','Brazier']],
  11:[['endlamp','Rod lamp'],['voidtree','Violet tree'],['endrocks','End stones'],['crystal','Crystals'],['obelisk','Obelisk'],['sculpture','Sculpture']],
  9:[['moonwell','Moonwell'],['mushroom','Giant mushroom'],['glowtree','Glowing willow'],['leafarch','Leaf arch'],['crystal','Crystals'],['bones','Dragon bones']]};
// landmarks: ready-made arrangements of rooms (x, z, floors), and special buildings that belong to one theme
const PLANS={surprise:['Surprise house',[[0,0,2]]],cottage:['Cottage',[[0,0,1],[1,0,2]]],rows:['Row houses',[[0,0,2],[1,0,1],[2,0,2],[3,0,1],[4,0,2]]],inn:['Inn',[[0,0,2],[1,0,3],[2,0,2],[0,1,1],[1,1,1]]],church:['Church',[[0,0,4],[1,0,2],[2,0,2],[3,0,2]]],manor:['Manor',[[0,0,2],[1,0,2],[2,0,2],[0,1,1],[2,1,1]]],hall:['Great hall',[[1,0,1],[0,1,1],[1,1,2],[2,1,1],[1,2,1]]],cloister:['Cloister',[[0,0,2],[1,0,1],[2,0,2],[0,1,1],[2,1,1],[0,2,2],[1,2,1],[2,2,2]]],tower:['Tall tower',[[0,0,6]]],gate:['Gatehouse',[[0,0,3],[2,0,3]]],twins:['Twin towers',[[0,0,5],[2,0,5]]],quad:['Four towers',[[0,0,3],[2,0,3],[0,2,3],[2,2,3]]],
  castle:['Castle',[[0,0,4],[1,0,2],[2,0,2],[3,0,4],[0,1,2],[3,1,2],[0,2,2],[3,2,2],[0,3,4],[1,3,2],[2,3,2],[3,3,4]]],palace:['Palace',[[0,0,2],[1,0,1],[2,0,1],[3,0,1],[4,0,2],[0,1,1],[1,1,2],[2,1,3],[3,1,2],[4,1,1],[1,2,1],[2,2,1],[3,2,1]]],steps:['Stepped hall',[...Array(25)].map((_,n)=>{const x=n%5,z=n/5|0;return[x,z,1+Math.min(x,z,4-x,4-z)]})]};
const SPECIAL={0:[['chapel','Chapel'],['barn','Barn'],['abbey','Abbey'],['garth','Garden walk'],['station','Railway station'],['arena','Old theatre']],1:[['greenhouse','Greenhouse'],['coaster','Roller coaster'],['carousel','Carousel'],['circus','Circus tent'],['droptower','Drop tower'],['parkgate','Park gate'],['ferris','Ferris wheel']],2:[['teahouse','Tea house']],3:[['pyramid','Pyramid']],4:[['ferris','Ferris wheel'],['lighthouse','Lighthouse'],['galleon','Galleon'],['wreck','Shipwreck'],['skullrock','Skull rock'],['temple','Old temple']],5:[['reactor','Reactor']],6:[['stave','Stave church']],7:[['clockhall','Clock hall'],['factory','Factory'],['airdock','Airship dock']],8:[['minehead','Mine head'],['greatforge','Great forge'],['greatgate','Great gate'],['dragon','Sleeping dragon']],9:[['greattree','Great tree'],['wizard','Wizard tower'],['portal','Portal'],['dragon','Sleeping dragon']],10:[['firekeep','Fire keep'],['greatgate','Great gate'],['dragon','Sleeping dragon']],11:[['endspire','End spire'],['portal','Portal']]};
const FARMMARKS=[['pen','Animal pen']];
const ALLMARKS=['dreamstreet','dreamfarm',...Object.keys(PLANS),...Object.values(SPECIAL).flat().map(d=>d[0]),...FARMMARKS.map(d=>d[0])].map(k=>[k]);
const ALLDECOR=[...DECOR.all,...THEMES.flatMap((_,i)=>DECOR[i])];
const setTheme=t=>{theme=t;PICKS.decor=[...DECOR[t],...DECOR.all];PICKS.landmark=[['surprise',PLANS.surprise[0]],['dreamstreet','Surprise street'],['dreamfarm','Surprise farm'],...SPECIAL[t],...FARMMARKS,...Object.entries(PLANS).filter(e=>e[0]!=='surprise').map(([k,v])=>[k,v[0]])];if(!PICKS.landmark.some(p=>p[0]===variant.landmark))variant.landmark=PICKS.landmark[3][0];if(!PICKS.decor.some(p=>p[0]===variant.decor))variant.decor=PICKS.decor[0][0];if(STYLES[paint].t!==t)paint=STYLES.findIndex(q=>q&&q.t===t)};
setTheme(0);
$('themes').innerHTML=THEMES.map((n,i)=>`<button role="radio" data-t="${i}">${n}</button>`).join('');
$('themes').onclick=e=>{const b=e.target.closest('button');if(!b)return;setTheme(+b.dataset.t);strip();ui();store()};
const verOptions=()=>VERSIONS.map((v,i)=>new Option(v.n,i));
function setVersion(i){ver=i;DATAV=Math.max(2586,VERSIONS[i].dv);$('ver').value=i;const old=VERSIONS[i].dv<2000;{const d=VERSIONS[i].dv<2586;$('f-datapack').disabled=d;$('f-datapack').closest('label').style.opacity=d?.45:1}for(const f of['schem','litematic']){$('f-'+f).disabled=old;$('f-'+f).closest('label').style.opacity=old?.45:1;$('f-'+f).nextElementSibling.nextElementSibling.textContent=(f==='schem'?'WorldEdit and FAWE':'Litematica')+(old?', not made for 1.12':', Minecraft '+VERSIONS[i].n.split(' ')[0]+' or newer')}if(old)$('f-schematic').checked=true}
$('ver').replaceChildren(...verOptions());$('sver').replaceChildren(...verOptions());
$('ver').onchange=()=>{setVersion(+$('ver').value);rebuild(true);notice('Using only blocks from Minecraft '+VERSIONS[ver].n.split(' ')[0]+'.')};
function strip(){
  $('themes').hidden=tool==='terrain'||tool==='nature'||tool==='river'||tool==='ridge'||tool==='shape'||tool==='block'||tool==='room'||tool==='erase'||tool==='copy'||tool==='shop';
  const s=$('strip'),sw=()=>STYLES.map((q,i)=>q&&q.t===theme?`<button class="sw" role="radio" data-p="${i}" title="${q.name}" aria-label="${q.name}"><i style="background:${q.css[0]}"></i><i style="background:${q.css[1]}"></i></button>`:'').join('')+(tool==='build'?'<button class="pick" id="surprise">Surprise me</button>':'')+`<button class="pick" id="ownstyle">${STYLES[paint]?.mine?'Change style':'New style'}</button>`;
  if(PICKS[tool]){s.innerHTML=PICKS[tool].map(([v,n])=>`<button class="pick" role="radio" data-v="${v}">${tool==='path'&&v===3&&theme===6?'Snow':tool==='path'&&v===3&&theme===10?'Netherrack':tool==='path'&&v===3&&theme===11?'End stone':n}</button>`).join('')+(tool==='landmark'?'<button class="pick turn" id="turn">Turn</button><span class="cut"></span>'+sw():tool==='decor'||tool==='block'||tool==='redstone'?'<button class="pick turn" id="turn">Turn</button>':'');if(tool==='redstone')redStrip(s);if(tool==='block')blockStrip(s)}
  else if(tool==='copy')s.innerHTML=clip?'<button class="pick" id="another">Pick another building</button><button class="pick turn" id="turn">Turn</button><button class="pick" id="libbtn">Library</button><button class="pick" id="sharebtn">Share as a code</button>':'<button class="pick" id="libbtn">Library</button><button class="pick" id="pastebtn">Paste a building code</button>';
  else s.innerHTML=tool==='erase'||tool==='street'||tool==='room'?'':sw();
  s.classList.toggle('many',tool==='landmark'||tool==='redstone'||tool==='nature'||tool==='river'||tool==='ridge');s.hidden=tool==='erase'||tool==='room';
}
$('strip').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='ownstyle'){openStyle();return}if(b.id==='surprise'){variant.landmark='surprise';dream=null;setTool('landmark');notice('Click the ground. Every house is a different one. A whole street or farm is there too.');return}if(b.id==='blkpick'){openShelf();return}if(b.id==='libbtn'){openLibrary();return}if(b.id==='nightlamps'){nightLampsNow();return}if(b.id==='sharebtn'||b.id==='pastebtn'){shareBox(b.id==='pastebtn');return}if(b.id==='another'){clip=null;strip();notice(HINT.copy)}else if(b.id==='turn'&&tool==='copy')turnClip();else if(b.id==='turn'){turn=(turn+1)&3;notice('Turned to face '+['south','west','north','east'][turn]+'.')}else if(b.dataset.p)paint=+b.dataset.p;else if(tool==='district')variant.district=DIST.kind=b.dataset.v;else variant[tool]=tool==='decor'||tool==='landmark'||tool==='shop'||tool==='block'||tool==='shape'||tool==='redstone'||tool==='river'&&isNaN(b.dataset.v)?b.dataset.v:+b.dataset.v;ui()};
document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>setTool(b.dataset.tool));
function ui(){
  $('strip').querySelectorAll('[role=radio]').forEach(b=>b.setAttribute('aria-checked',b.dataset.p?+b.dataset.p===paint:b.dataset.v===String(variant[tool])));
  document.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tool===tool));
  document.querySelectorAll('#themes button').forEach(b=>b.setAttribute('aria-checked',+b.dataset.t===theme));
  $('undo').disabled=!undo.length;$('redo').disabled=!redo.length;
  const {S,H}=SIZES[size];$('dims').textContent=tool==='ridge'?'Up to '+RIDGEH[size]+' high':tool==='river'?(isNaN(variant.river)?'Click water':'River '+(2*RIVW[size]+1)+' wide'):tool==='nature'?2*NATR[size]+1+' across':tool==='shape'?'Click a house':tool==='redstone'?(variant.redstone==='lift'?'Lift':'Next machine'):tool==='street'&&variant.street===2?2*RING[size][1]+5+' across':tool==='street'&&variant.street>2&&variant.street<5?'Click':tool==='block'?'One block':tool==='room'?'Click a house':tool==='shop'?'Click a house':tool==='wall'?[3,5,5][size]+' thick, '+[5,7,10][size]+' high':tool==='stairs'?(variant.stairs===6?[5,7,9][size]+' across':variant.stairs===4?'Stair tower':variant.stairs===11?'Ladder':variant.stairs===12?'Lift':[2,3,4][size]+' wide'):tool==='bridge'?([5,8].includes(variant.bridge)?[5,7,9]:variant.bridge===3?[3,3,5]:[3,5,7])[size]+' wide':tool==='terrain'?2*TR()+1+' across':tool==='deck'?[5,7,9][size]+' wide, or drag':tool==='canopy'?[3,4,5][size]+' high':tool==='erase'?'Rubs '+[3,5,7][size]+' wide':tool==='district'&&OPEN.has(DIST.kind)?'Drag out an area':tool==='street'||tool==='district'?'Streets '+[3,5,7][size]+' wide':tool==='path'?(isLine()?(variant.path===6?'Fence':[1,2,3][size]+' high'):[1,3,5][size]+' wide'):tool==='copy'?(clip?clip.cells.length+(clip.cells.length>1?' rooms':' room'):'Pick a building'):tool==='landmark'?'Next building':tool==='decor'?'Next decoration':`${S} × ${S}, ${H} high`;
  $('knob').style.transform=`rotate(${[-128,0,128][size]}deg)`;document.querySelectorAll('#dial [role=radio]').forEach((e,i)=>e.setAttribute('aria-checked',i===size));
}
const state=()=>({v:3,...JSON.parse(snap()),mine:usedOwn(),next:age,hand:inHandNow,world:town.world?town.world.saved||(town.world.saved=landSave(town.world)):undefined,size,paint,theme,ver:VERSIONS[ver].dv,variant,night,hour,motion,sound,view:{...view},name:$('nm').value});
let storeT;const store=()=>{clearTimeout(storeT);storeT=setTimeout(()=>{try{localStorage.setItem('gablewick',JSON.stringify(state()))}catch{}},250)};
function restore(s){
  let own;if(!s||!Array.isArray(s.cells))return false;const int=Number.isInteger,t=newTown();let top=1;
  if(s.v===2||s.v===3){
    for(const l in s.lats||{}){const L=s.lats[l];if(/^[a-z0-9_-]+$/i.test(l)&&L&&[0,1,2].includes(L.s)&&int(L.ox)&&int(L.oy)&&int(L.oz))t.lats[l]={s:L.s,ox:L.ox,oy:L.oy,oz:L.oz}}
    own=new Map();for(const e of Array.isArray(s.mine)?s.mine.slice(0,OWNMAX):[])if(Array.isArray(e)&&e[1]&&typeof e[1]==='object'){const i=addOwn(e[1]);if(i)own.set(e[0],i)}if(own.size)keepOwn();
    for(const e of s.cells){if(!Array.isArray(e)||typeof e[0]!=='string')continue;if(e[1]>=OWN0)e[1]=own.get(e[1])||(s.mine?1:e[1]);const[l,x,y,z]=parseKey(e[0]);if(!t.lats[l]||!int(x)||!int(y)||!int(z)||!STYLES[e[1]])continue;const b=boxOf(t.lats[l],x,y,z);if(b.X>=0&&b.Y>=0&&b.Z>=0&&b.X+b.S<=WS&&b.Z+b.S<=WS&&b.Y+b.H<=TOP)t.cells.set(e[0],e[1])}
    if(s.world&&typeof s.world==='object')try{const W=landOpen(s.world),m=landMaps(W);t.world=W;t.height=new Map(m.height);t.paths=new Map(m.paths);for(const e of s.height||[])if(e[1]===null)t.height.delete(e[0]);for(const e of s.paths||[])if(e[1]===null)t.paths.delete(e[0])}catch{return false}
    for(const k of['paths','lines'])for(const e of s[k]||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&int(e[1])&&e[1]>0&&(k==='paths'?e[1]<THEMES.length*100&&e[1]%100<21:e[1]>>8<THEMES.length))t[k].set(e[0],e[1]);
    for(const e of s.height||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&int(e[1])&&e[1]>0&&e[1]<=HMAX)t.height.set(e[0],e[1]);
    for(const e of s.sea||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&int(e[1])&&e[1]>0&&e[1]%100<=TOP-8&&e[1]<1e4)t.sea.set(e[0],e[1]);
    for(const e of s.jobs||[])if(Array.isArray(e)&&t.cells.has(e[0])&&JOBS[e[1]])t.jobs.set(e[0],e[1]);for(const e of s.age||[])if(Array.isArray(e)&&t.cells.has(e[0])&&[1,2,3].includes(e[1]))t.age.set(e[0],e[1]);
    for(const e of s.rooms||[])if(Array.isArray(e)&&t.cells.has(e[0])&&goodRoom(e[1]))t.rooms.set(e[0],e[1]);for(const e of(s.edits||[]).slice(0,EDITMAX))if(Array.isArray(e)&&goodSpot(e[0])&&goodKey(e[1]))t.edits.set(e[0],e[1]);
    for(const e of s.forms||[])if(Array.isArray(e)&&t.cells.has(e[0])&&goodForm(e[1]))t.forms.set(e[0],e[1]);for(const e of s.wild||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&int(e[1])&&e[1]>=0&&e[1]<WILDS.length)t.wild.set(e[0],e[1]);for(const e of s.banks||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&int(e[1])&&e[1]>0&&(e[1]<RIVERS.length||e[1]>100&&e[1]<100+CRAGS.length))t.banks.set(e[0],e[1]);{const L=s.land;if(L&&int(L.k)&&L.k>0&&L.k<WILDS.length&&int(L.x)&&int(L.z)&&int(L.r)&&L.r>0&&L.r<WS)t.land={k:L.k,x:L.x,z:L.z,r:L.r}}
    t.cheap=s.cheap===true;t.selflit=s.selflit===true;t.season=['spring','autumn','winter'].includes(s.season)?s.season:'';for(const e of s.lights||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&/^-?\d+[hsp]( -?\d+[hsp])*$/.test(e[1]))t.lights.set(e[0],e[1]);
    for(const e of s.rock||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&int(e[1])&&e[1]>-HMAX&&(e[1]<0||e[1]%100>1&&e[1]/100<=HMAX+1))t.rock.set(e[0],e[1]);
    for(const i of s.items||[])if(i&&['stairs','bridge','deco','deck','canopy','wall'].includes(i.t)&&(i.t!=='wall'||Array.isArray(i.pts)&&[0,1,2].includes(i.s)&&WALLS[i.th])&&(i.age===undefined||[1,2,3].includes(i.age))&&(i.dt===undefined||[1,2].includes(i.dt))&&(i.text===undefined||goodSign(i.text))&&(int(i.x)&&int(i.z)&&(!i.pts||Array.isArray(i.pts)&&i.pts.length>1&&i.pts.length<30&&i.pts.every(p=>Array.isArray(p)&&int(p[0])&&int(p[1])&&p[0]>-9&&p[0]<WS+9&&p[1]>-9&&p[1]<WS+9))||int(i.x0)&&int(i.z0)&&int(i.x1)&&int(i.z1)&&i.x1-i.x0<61&&i.z1-i.z0<61)&&int(i.id)&&(i.n??1)<160&&(i.Y??0)<TOP){t.items.push(i);top=Math.max(top,i.id+1)}
    if(s.v===2)shiftTown(t,HALF-96); // from when the map was smaller
  }else{ // a town from the first version: one scale for everything, on a 16 by 16 grid
    const z=[0,1,2].includes(s.size)?s.size:1,off=Math.floor((WS/SIZES[z].S-16)/2);
    for(let i=0;i+1<s.cells.length;i+=2){const k=s.cells[i],v=s.cells[i+1];if(int(k)&&k>=0&&k<3072&&STYLES[v])t.cells.set(`s${z}:${k%16+off},${Math.floor(k/256)},${Math.floor(k/16)%16+off}`,v)}
  }
  town=t;nid=top;if([0,1,2].includes(s.size))size=s.size;if(THEMES[s.theme])theme=s.theme;{const p=s.paint>=OWN0?own?.get(s.paint):s.paint;if(STYLES[p])paint=p}{const i=VERSIONS.findIndex(v=>v.dv===s.ver);setVersion(i<0?0:i)}if(s.hour>=0&&s.hour<=24)hour=+s.hour;else if('night'in s)hour=s.night?22:12;if('motion'in s&&!still&&!window.__quiet){motion=!!s.motion;$('motion').setAttribute('aria-pressed',motion)}if('sound'in s)sound=!!s.sound;if(typeof s.name==='string')$('nm').value=s.name.slice(0,40);
  setAge([1,2,3].includes(s.next)?s.next:0);if(SHELF.has(s.hand))inHandNow=s.hand;if(s.view)for(const k in view)if(Number.isFinite(s.view[k]))view[k]=s.view[k];
  if(s.variant)for(const k in variant)if((k==='decor'?ALLDECOR:k==='landmark'?ALLMARKS:PICKS[k]).some(p=>p[0]===s.variant[k]))variant[k]=s.variant[k];DIST.kind=variant.district;setTheme(theme);return true;
}
function setSize(s){size=s;fitGrid();showBox(null);ui();store()}
document.querySelectorAll('#dial [role=radio]').forEach(g=>{g.onclick=()=>setSize(+g.dataset.s);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSize(+g.dataset.s)}}});
$('knob').onclick=()=>setSize((size+1)%3);
$('cut').oninput=e=>{const v=+e.target.value;cutY=v>=50?1e9:v;$('cutv').textContent=v>=50?'Off':v+' high';rebuild(true)};
$('undo').onclick=()=>step(undo,redo);$('redo').onclick=()=>step(redo,undo);
$('more').onclick=()=>$('more').setAttribute('aria-expanded',document.querySelector('aside').classList.toggle('open'));
let setupTheme=0;
function openSetup(first){setupTheme=theme;$('sver').value=ver;$('setup').dataset.first=first?1:'';$('scancel').hidden=!!first;drawSetup();$('setup').showModal()}
const drawSetup=()=>{$('sthemes').innerHTML=THEMES.map((n,i)=>`<button type="button" role="radio" aria-checked="${i===setupTheme}" data-t="${i}">${n}</button>`).join('')};
$('sthemes').onclick=e=>{const b=e.target.closest('button');if(b){setupTheme=+b.dataset.t;drawSetup()}};$('scancel').onclick=()=>$('setup').close();
const begin=example=>{setVersion(+$('sver').value);setTheme(setupTheme);if($('setup').dataset.first){undo=[];redo=[]}else if(town.cells.size||town.items.length||town.paths.size||town.height.size||town.rock.size||town.wild.size||town.land||town.world)mark();town=newTown();if(example==='city')landRound(PLACES[picked('cplace')][1]/2+58);else if(!example)landRound(120);regen();if(example==='random')randomTown();else if(example==='city'){newPlace();if($('clib').checked)useLibrary();if($('cwall').checked&&!OPEN.has(picked('cplace'))||$('cwall').checked&&['village','farm','harbour','camp','vineyard','caravan','ski'].includes(picked('cplace')))wallPlace();ageNew(new Set(),0)}else if(example)sample();$('setup').close();tool='build';refresh();notice(example==='city'&&CAVES.has(picked('cplace'))?'Slide Cutaway down, or walk in, to see the inside.':undo.length?'New map. Undo brings the old one back.':HINT[tool])};
$('sempty').onclick=()=>begin(false);$('sexample').onclick=()=>begin(true);$('srandom').onclick=()=>begin('random');$('scity').onclick=async()=>{await readyLibrary();$('setup').close();busy('Building…',()=>begin('city'))};
$('clear').onclick=()=>openSetup(false);
$('night').onclick=()=>{hour=night?12:22;mood();store()};$('hour').oninput=e=>{hour=+e.target.value;mood();store()};
$('motion').onclick=()=>{motion=!motion;folkSoon();people(clock.value);$('motion').setAttribute('aria-pressed',motion);store();dirty=true};$('motion').setAttribute('aria-pressed',motion);$('sound').onclick=()=>{sound=!sound;$('sound').setAttribute('aria-pressed',sound);store()};
const app=window.gablewickApp||null, hosted=!app&&!!window.claude?.use, dl=hosted?window.claude.use('downloads').catch(()=>null):null;
async function deliver(name,data){
  if(app){const r=await app.saveAs(name,typeof data==='string'?data:new Uint8Array(data));if(!r)throw{code:'declined'};return r}
  if(hosted){const d=await dl;if(!d)throw{message:'Downloads are not available in this view. Open the page while signed in to Claude.'};await d.save({filename:name,data});return}
  const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);
}
const fname=()=>$('nm').value.trim().toLowerCase().replace(/[^\p{L}\d_-]+/gu,'_').replace(/^_+|_+$/g,'')||'my_town';
$('save').onclick=()=>deliver(fname()+'.json',JSON.stringify(state())).then(()=>notice('Town saved.')).catch(e=>notice(e.code==='declined'?'Save cancelled.':e.message||'Could not save.'));
$('open').onclick=()=>$('file').click();
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(/\.(schem|schematic|litematic)$/i.test(f.name)){readLand(f);return}try{const j=JSON.parse(await f.text());if(j&&j.gablewickLibrary){readLibrary(j);return}const before=snap();if(!restore(j))throw 0;undo.push(before);redo=[];refresh();notice('Town opened.')}catch{notice('That file is not a saved Gablewick town.')}};
const FM=['schem','litematic','schematic','datapack'], wanted=f=>$('f-'+f).checked&&!$('f-'+f).disabled;
const swatch=n=>{let id=REG.findIndex(b=>b.name===n);if(id<1)id=REG.findIndex((b,i)=>i&&inHand(i).some(([a])=>a===n));if(id<1)return'#7a6a55';const bx=boxes(id),t=TILES[bx[0]?.[6]??tileFor(REG[id],0)];let r=0,g=0,b=0;for(let i=0;i<1024;i+=4){r+=t[i];g+=t[i+1];b+=t[i+2]}return`rgb(${r>>8},${g>>8},${b>>8})`};
const tally=c=>c?shopping(c.data):[];
const stacks=k=>k<64?'':[Math.floor(k/64)+(k<128?' stack':' stacks'),k%64||''].filter(Boolean).join(' + ');
function blockList(c){ // what the town is made of, counted the way a chest is
  $('blocks').innerHTML=tally(c).map(([n,k])=>`<li><i style="background:${swatch(n)}"></i><span>${nice(n)}<small>${stacks(k)}</small></span><b>${k.toLocaleString('en')}</b></li>`).join('');
}
function sum(){const c=crop(G,$('o-ground').checked,only);$('sum').textContent=c?`${only?'One building. ':town.world?'Only what you built or changed. ':''}${c.w} × ${c.l} blocks, ${c.h} high. ${c.count.toLocaleString('en')} blocks in all.`:'The meadow is empty.';blockList(c);const n=FM.filter(wanted).length;$('go').disabled=!c||!n;$('go').textContent=app?'Export':hosted?'Download zip':n>1?`Download ${n} files`:'Download'}
$('openExport').onclick=()=>{only=null;openExport()};
function openExport(){landText();if(lastRun.part){flush();regen(true);dirtySq.clear();freshSq.clear()}$('msg').textContent='';$('what').value=only?'one':'all';$('o-ground').disabled=!!only;sum();if(app)targets();$('dlg').showModal()}
$('what').onchange=e=>{if(e.target.value==='one'){choosing=true;$('dlg').close();notice('Click the building you want to export. Esc goes back.')}else{only=null;$('o-ground').disabled=false;sum()}};
$('close').onclick=()=>$('dlg').close();
$('o-furn').onchange=$('o-inside').onchange=()=>{rebuild(true);sum()};for(const f of FM)$('f-'+f).onchange=()=>{sum();if(f==='datapack')worldList()};$('o-ground').onchange=sum;$('nm').onchange=store;
const packSay=fs=>{const p=fs.find(f=>f.pack)?.pack;if(!p)return'';const s=packSeconds(p);return` In the world, type /function ${p.slug}:start. It builds in about ${s<90?Math.max(5,Math.round(s/5)*5)+' seconds':Math.round(s/60)+' minutes'}.`};
async function worldList(){const on=app&&app.worlds&&wanted('datapack');$('worldbox').hidden=!on;if(!on)return;const v=$('inst').value,l=v&&v!=='?'?await app.worlds(v):[],was=$('world').value;$('world').replaceChildren(...l.map(w=>new Option(w.name,w.id)),new Option(l.length?'Only save the file':'No worlds found, only save the file',''));if(l.some(w=>w.id===was))$('world').value=was}
async function files(){const c=crop(G,$('o-ground').checked,only),n=fname(),mk={schem:toSchem,litematic:toLitematic,schematic:toSchematic},o=[];if(wanted('datapack')){const p=await toDatapack(c,G,$('nm').value.trim()||'My town',VERSIONS[ver].dv);o.push({name:p.slug+'_datapack.zip',data:p.data,pack:p})}for(const f of FM)if(mk[f]&&wanted(f))o.push({name:n+'.'+f,data:await mk[f](c,n)});return o}
// desktop app only: write straight into a Minecraft installation or a folder of your choice
async function targets(pickIt){const t=await app.targets(),s=$('inst');s.replaceChildren(...t.list.map(x=>new Option(x.name,x.path)),new Option('Choose a folder…','?'));worldList();s.value=pickIt||(t.list.some(x=>x.path===t.last)?t.last:t.list[0]?.path??'?')}
if(app){$('appbox').hidden=false;$('inst').onchange=async()=>{if($('inst').value==='?'){const p=await app.chooseFolder();await targets(p||undefined)}worldList()}}
$('go').onclick=async()=>{
  $('go').disabled=true;$('msg').textContent='Packing blocks…';
  try{const fs=await files();
    if(app){let to=$('inst').value;if(to==='?'){to=await app.chooseFolder();if(!to)throw{code:'declined'};await targets(to)}const r=await app.exportTo(to,fs.map(f=>({name:f.name,data:f.data})),$('world').value);if(r.error)throw{message:r.error};$('msg').textContent='Saved to '+r.folders.join(' and ')+'.'+packSay(fs)}
    else{if(hosted)await(fs.length===1&&fs[0].pack?deliver(fs[0].name,new Blob([fs[0].data])):deliver(fname()+'.zip',zip(fs)));else for(const f of fs){await deliver(f.name,f.data);await new Promise(r=>setTimeout(r,250))}$('msg').textContent=(hosted&&!(fs.length===1&&fs[0].pack)?'Saved. Unzip it and put each file in its folder.':'Saved.')+packSay(fs)}}
  catch(e){$('msg').textContent=e.code==='declined'?'Export cancelled.':e.code==='rate_limited'?'Another download is still open. Try again in a moment.':e.message||'The export failed.'}
  $('go').disabled=false;
};
function refresh(){fitGrid();mood();aim();$('sound').setAttribute('aria-pressed',sound);rebuild(true);setTool(tool)}
function sample(){ // a small harbour under a castle hill
  const mine=STYLES.map((q,i)=>q&&q.t===theme&&!q.mine?i:0).filter(Boolean), keepV={...variant};
  const at=(s,X,Y,Z,c0,n)=>{const c=theme?mine[c0===8?mine.length-1:(c0-1)%mine.length]:c0,t=gridFor(s,X,Y,Z);if(t.lat)town.lats[t.l]=t.lat;for(let y=t.y;y<t.y+n;y++)town.cells.set(`${t.l}:${t.x},${y},${t.z}`,c);return t.l+':'+t.x+','+t.y+','+t.z};
  const up=(k,n)=>{const[l,x,y,z]=parseKey(k);return G.byKey.get(`${l}:${x},${y+n},${z}`)}, item=t=>{if(t?.item){addItem(t);regen()}};
  // land and water
  for(let x=70;x<150;x++)for(let z=26;z<84;z++){const d=Math.hypot((x-111)/1.45,z-53)+rnd(x>>2,1,z>>2,80)*1.6,h=d<17?7:d<27?Math.round(7*(27-d)/10):0;if(h>0)town.height.set(x+','+z,h)}
  const pond=(cx,cz,rx,rz)=>{for(let x=cx-rx;x<=cx+rx;x++)for(let z=cz-rz;z<=cz+rz;z++)if(Math.hypot((x-cx)/rx,(z-cz)/rz)<.93+rnd(x>>1,2,z>>1,81)*.12){town.paths.set(x+','+z,4);town.height.delete(x+','+z)}};
  pond(74,122,34,15);pond(52,112,16,14);
  const line=(p,t,w)=>{for(let i=0;i+1<p.length;i++){let[x,z]=p[i];const[a,b]=p[i+1];for(;;){for(let u=-w;u<=w;u++)for(let v=-w;v<=w;v++)if(Math.hypot(u,v)<=w+.4&&!(town.paths.get((x+u)+','+(z+v))===4&&t!==4))town.paths.set((x+u)+','+(z+v),t===4?4:theme*100+t);if(x===a&&z===b)break;if(Math.abs(a-x)>=Math.abs(b-z))x+=Math.sign(a-x);else z+=Math.sign(b-z)}}};
  line([[106,122],[122,118],[136,124],[152,118]],4,3);line([[84,106],[84,94],[88,86],[92,76],[99,66]],2,1);line([[84,95],[62,92]],1,1);line([[84,95],[112,98],[120,106]],1,1);line([[120,132],[120,142]],1,1);
  // castle on the hill
  const keep=at(2,103,7,44,8,4);at(2,94,7,44,8,2);at(0,105,31,46,2,2);const W=at(1,125,7,47,8,3);
  // town
  const A=at(1,63,0,76,1,2);at(1,63,0,83,1,2);at(1,70,0,83,1,2);at(0,58,0,77,5,1);
  const B1=at(1,94,0,84,3,2);at(1,101,0,84,3,2);at(0,108,0,85,6,2);
  const M=at(1,92,0,101,7,2);at(1,99,0,101,7,1);const S=at(0,55,2,110,4,2);at(0,50,2,110,4,1);const F=at(1,114,0,142,5,1);
  regen();size=1;
  {const q=up(W,1);variant.bridge=5;size=0;item(bridgeFrom(attach(q,3,[0,0,0])))}
  variant.stairs=5;size=0;{const q=up(keep,0);item(stairTarget({ent:up(keep,1),h:[q.X+4,q.Y+8,q.Z+q.S],ax:2,sgn:1}))}
  variant.stairs=2;{const q=up(B1,1);item(stairTarget({ent:q,h:[q.X,q.Y+2,q.Z+3]}))}
  variant.stairs=4;{const q=up(A,1);item(stairTarget({ent:q,h:[q.X+3,q.Y+2,q.Z]}))}
  size=1;variant.deck=0;item(deckTarget({ground:true,x:66,z:100,h:[66,0,100]},{ground:true,x:78,z:110,h:[78,0,110]}));
  variant.deck=2;item(deckTarget({ground:true,x:84,z:109,h:[84,0,109]},{ground:true,x:102,z:115,h:[102,0,115]}));
  variant.deck=1;{const q=G.byKey.get(S);item(deckTarget({ent:q,h:[q.X+3,3,q.Z+5]}))}
  variant.canopy=0;item(canopyTarget({ground:true,x:68,z:102,h:[68,1,102]},{ground:true,x:74,z:106,h:[74,1,106]}));
  variant.canopy=1;{const q=G.byKey.get(M);item(canopyTarget({ent:q,h:[q.X+3,q.Y+2,q.Z+q.S]}))}
  {const w=(cx,cz,r,h)=>{for(let x=cx-r-2;x<=cx+r+2;x++)for(let z=cz-r-2;z<=cz+r+2;z++){const d=Math.hypot(x-cx,z-cz)+rnd(x>>1,6,z>>1,82)*1.2,k=x+','+z;if(d<r+1.2){town.paths.delete(k);if(d>r-.8)town.paths.set(k,8);const y=Math.round(h*Math.max(0,1-d/r));if(y)town.height.set(k,y)}}};w(62,126,7,3);regen();
    variant.bridge=7;size=0;item(bridgeTarget({ground:true,x:67,z:123,h:[67,0,123]},{ground:true,x:84,z:140,h:[84,0,140]}))}
  variant.canopy=3;{const q=G.byKey.get(F);item(canopyTarget({ent:q,h:[q.X+3,q.Y+2,q.Z]}))}
  variant.bridge=4;size=1;item(bridgeTarget({ground:true,x:120,z:110,h:[120,0,110]},{ground:true,x:120,z:130,h:[120,0,130]}));
  variant.bridge=3;size=0;{const d=town.items.find(i=>i.t==='deck'&&i.v===1);item(bridgeItem(d.x1+1,d.z0+2,1,Math.max(4,66-d.x1-1),d.y,0,{doors:[],needs:[d.id]},0,0))}
  let swap=0;const deco=(k0,x,z,s,r=0)=>{const own=DECOR[theme],k=theme&&!DECOR.all.some(d=>d[0]===k0)?own[swap++%own.length][0]:k0;addItem({item:{t:'deco',k,g:1,x,y:0,z,s,r}})};
  deco('tree',48,86,2);deco('tree',56,68,1);deco('pine',136,70,2);deco('pine',142,62,1);deco('pine',131,78,1);deco('pine',84,34,2);deco('pine',78,40,1);deco('tree',128,100,1);deco('well',79,90,0);deco('stall',105,95,1);deco('lamp',87,98,1,2);deco('lamp',81,104,1);deco('cart',72,97,0);deco('garden',57,86,0);deco('rocks',44,120,1);deco('rocks',98,132,2);deco('boat',84,124,2,1);deco('pine',62,126,0);deco('gate',84,144,1);deco('haystack',98,144,1);deco('statue',88,80,0);deco('lamp',118,108,1);deco('fire',104,136,1);
  size=1;variant=keepV;shiftTown(town,HALF-96);
}
//@@EXTRAS
function start(d){
  readFound();  let s=d&&Array.isArray(d.cells)?d:null;if(!s)try{s=JSON.parse(localStorage.getItem('gablewick')||localStorage.getItem('hamlet'))}catch{}
  const t=document.documentElement.dataset.theme;hour=(t?t==='dark':app?false:matchMedia('(prefers-color-scheme:dark)').matches)?22:12;
  const fresh=!restore(s);if(fresh){setVersion(0);regen();sample()}
  fit();refresh();$('load').hidden=true;requestAnimationFrame(frame);if(fresh&&!window.__quiet)openSetup(true);
}
addEventListener('resize',fit);
window.gablewick={dream(th,x,z,k='surprise'){setTheme(th);variant.landmark=k;dream=null;markAct({h:[x,0,z]})},shapeAct,sow,gradeRoad,redTarget,redAct,signAct,blockPlan,blockAct,openRoom,closeRoom,useLibrary,measured,voxPicture,packFiles,get rp(){return rp},get library(){return library},set library(l){library=l},hand(n){inHandNow=n},hangers,clipCode,readClip,setClip(c){clip=c;measure()},zoo,gather,people,tileOfId:id=>tileFor(REG[id],1),groups,flush,regen,update,scene,AREA,planner,DIST,newPlace,markAct,markTarget,startWalk,stopWalk,walkStep,randomTown,copyAct,turnClip,found,ALLDISC,get walker(){return walker},get clip(){return clip},held,setTheme(t){setTheme(t);strip();ui()},setVersion(i){setVersion(i);rebuild(true)},sample(){town=newTown();regen();sample();refresh()},setPaint(p){paint=p},files,state,restore,refresh,get G(){return G},get town(){return town},view,aim,setSize,setTool,pick,roomTarget,stairTarget,bridgeTarget,bridgeFrom,deckTarget,canopyTarget,restyle,checkTrack,anchor,attach,decorTarget,addRoom,place,rebuild,set(k,v){variant[k]=v},cam,cv};
window.claude?.hot?.snapshot(()=>state());
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data);
}
