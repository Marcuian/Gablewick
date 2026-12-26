/* ---------- Blocks set by hand, and rooms furnished by hand ---------- */
// everything that can be picked, by shelf. All of it can be collected and placed in survival
const SHELVES=[
  ['Stone',['stone','cobblestone','mossy_cobblestone','stone_bricks','mossy_stone_bricks','cracked_stone_bricks','smooth_stone','andesite','polished_andesite','polished_diorite','calcite','bricks','mud_bricks','deepslate_tiles','cracked_deepslate_tiles','blackstone','polished_blackstone_bricks','smooth_basalt','nether_bricks','red_nether_bricks','netherrack','sandstone','smooth_sandstone','cut_sandstone','red_sandstone','cut_red_sandstone','quartz_block','smooth_quartz','quartz_bricks','purpur_block','prismarine','prismarine_bricks','dark_prismarine','end_stone','end_stone_bricks','obsidian','waxed_cut_copper','waxed_exposed_cut_copper','waxed_oxidized_cut_copper','iron_block','gold_block','amethyst_block']],
  ['Wood',[...OWNWOOD.map(w=>w+'_planks'),...OWNLOG,'bookshelf','hay_block','crafting_table','barrel']],
  ['Colour',[...['wool','concrete','terracotta','stained_glass'].flatMap(k=>HUES.map(h=>h+'_'+k)),'terracotta']],
  ['Stairs',OWNFAMILY.map(f=>f+'_stairs')],
  ['Slabs',OWNFAMILY.map(f=>f+'_slab')],
  ['Fences',['spruce','birch','acacia','dark_oak','jungle','mangrove','cherry','bamboo','crimson','warped','nether_brick'].map(w=>w+'_fence').concat(['cobblestone','mossy_cobblestone','brick','stone_brick','mossy_stone_brick','diorite','sandstone','red_sandstone','deepslate_tile','polished_blackstone_brick','end_stone_brick'].map(w=>w+'_wall'),['iron_bars','spruce_fence_gate','birch_fence_gate','acacia_fence_gate','dark_oak_fence_gate'])],
  ['Doors and windows',[...OWNDOOR.map(w=>w+'_door'),...['spruce','birch','acacia','dark_oak','jungle','cherry','bamboo','warped','crimson','iron'].map(w=>w+'_trapdoor'),'ladder','glass_pane',...HUES.map(h=>h+'_stained_glass_pane')]],
  ['Lights',['lantern','soul_lantern','glowstone','sea_lantern','shroomlight','jack_o_lantern','pearlescent_froglight','verdant_froglight','ochre_froglight','end_rod','campfire','soul_campfire']],
  ['Garden',['grass_block','dirt','coarse_dirt','moss_block','snow_block','packed_ice',...['oak','spruce','birch','jungle','acacia','cherry'].map(w=>w+'_leaves'),...PLANTS,'potted_poppy','potted_dandelion','potted_azure_bluet','potted_allium','potted_oxeye_daisy','potted_cactus','carved_pumpkin','bone_block','red_mushroom_block','brown_mushroom_block']],
  ['Furniture',[...HUES.map(h=>h+'_bed'),...HUES.map(h=>h+'_carpet'),'chest','ender_chest','furnace','smoker','blast_furnace','cauldron','composter','lectern','loom','cartography_table','fletching_table','smithing_table','grindstone','stonecutter','brewing_stand','anvil','enchanting_table','jukebox','lightning_rod']]];
const SHELF=new Set(SHELVES.flatMap(s=>s[1]));
const openKey=k=>{k=k.replace(/^minecraft:/,'');const i=k.indexOf('[');return i<0?{n:k,p:{}}:{n:k.slice(0,i),p:Object.fromEntries(k.slice(i+1,-1).split(',').map(e=>e.split('=')))}};
const shortKey=id=>REG[id].key.slice(10), keyMemo=new Map(), keyId=k=>{let i=keyMemo.get(k);if(i===undefined){const{n,p}=openKey(k);keyMemo.set(k,i=n==='air'?0:B(n,p))}return i};
// how a block stands. d: the way it faces, top: held up from above, axis: along which its grain runs
function stateOf(n,{d=2,top=false,axis='y',wall=false}={}){
  const f=DIRN[d&3],k=kindOf(n);
  switch(k){case'stairs':return{facing:f,half:top?'top':'bottom'};case'slab':return{type:top?'top':'bottom'};case'trapdoor':return{facing:f,half:top?'top':'bottom',open:'false'};
    case'gate':return{facing:f,in_wall:'false',open:'false',powered:'false'};case'door':return{facing:f,half:'lower',hinge:'left',open:'false'};case'bed':return{facing:f,part:'foot'};case'lantern':return{hanging:String(top)};case'ladder':return{facing:f};
    case'campfire':return{facing:f,lit:'true',signal_fire:'false'};case'chest':return n==='chest'?{facing:f,type:'single'}:{facing:f};case'rod':return{facing:wall?f:top?'down':'up'};case'lectern':return{facing:f,has_book:'false',powered:'false'};
    case'stand':return{has_bottle_0:'false',has_bottle_1:'false',has_bottle_2:'false'};case'grindstone':return{face:'floor',facing:f};case'stonecutter':case'anvil':case'pumpkin':return{facing:f};case'composter':return{level:'0'}}
  if(n==='furnace'||n==='smoker'||n==='blast_furnace')return{facing:f,lit:'false'};if(n==='barrel')return{facing:wall?f:'up',open:'false'};if(n==='loom'||n==='jack_o_lantern')return{facing:f};
  if(n==='hay_block'||n==='bone_block'||/_log$|_stem$|_pillar$|basalt$|_froglight$/.test(n)&&n!=='smooth_basalt')return{axis};if(n.endsWith('_leaves'))return{persistent:'true'};return{};
}
const PROPVAL={facing:/^(north|east|south|west|up|down)$/,half:/^(top|bottom|upper|lower)$/,type:/^(top|bottom|double|single)$/,axis:/^[xyz]$/,part:/^(head|foot)$/,hinge:/^(left|right)$/,face:/^(floor|wall|ceiling)$/,level:/^\d$/};
function goodKey(k){ // a block that came out of a file or a code
  if(k==='air')return true;if(typeof k!=='string'||k.length>140||!/^[a-z_0-9]+(\[[a-z_0-9]+=[a-z_0-9]+(,[a-z_0-9]+=[a-z_0-9]+)*\])?$/.test(k))return false;const{n,p}=openKey(k);if(!SHELF.has(n))return false;
  const want=Object.keys(stateOf(n)),got=Object.keys(p);return got.length===want.length&&want.every(w=>w in p&&(PROPVAL[w]||/^(true|false)$/).test(p[w]));
}
// the same block after a quarter turn, n times
function turnKey(k,n=1){const o=openKey(k),p={...o.p};n&=3;if(!n)return k;const d=DIRN.indexOf(p.facing);if(d>=0)p.facing=DIRN[(d+n)&3];if(n&1&&(p.axis==='x'||p.axis==='z'))p.axis=p.axis==='x'?'z':'x';const ks=Object.keys(p).sort();return o.n+(ks.length?'['+ks.map(e=>e+'='+p[e]).join(',')+']':'')}
const flatKey=k=>{ // joins and corners are worked out again wherever a block stands
  const o=openKey(k),want=Object.keys(stateOf(o.n)),p={};for(const w of want)if(o.p[w]!==undefined)p[w]=o.p[w];const s={...stateOf(o.n),...p},ks=Object.keys(s).sort();return o.n+(ks.length?'['+ks.map(e=>e+'='+s[e]).join(',')+']':'')};
const newKey=(n,o)=>{const s=stateOf(n,o),ks=Object.keys(s).sort();return n+(ks.length?'['+ks.map(e=>e+'='+s[e]).join(',')+']':'')};
const EDITMAX=20000, goodSpot=k=>{const m=/^(\d{1,3}),(-?\d{1,3}),(\d{1,3})$/.exec(k);return!!m&&+m[1]<WS&&+m[3]<WS&&+m[2]>=-YB+1&&+m[2]<TOP+28};
/* What a room is for. down: the four corners; trade: whose tools stand in it */
const ROOMKINDS={
  bedroom:{n:'Bedroom',l:['bed','chest','desk','shelf']},living:{n:'Living room',l:['sofa','hearth','shelf','table']},kitchen:{n:'Kitchen',l:['kitchen','table','counter','store']},
  dining:{n:'Dining room',l:['table','counter','table','shelf']},study:{n:'Library',l:['read','shelf','desk','shelf'],w:'library'},enchanting:{n:'Enchanting room',l:[]},brewing:{n:'Brewing room',l:['brew','herbs','brew','shelf'],w:'healer'},
  workshop:{n:'Workshop',l:['anvil','grind','forge','store'],w:'smithy'},storage:{n:'Storage',l:['store','chest','store','chest']},bath:{n:'Bathroom',l:['bath','bath','shelf','chest']},empty:{n:'Empty',l:[]}};
// a room is kept as its purpose, and after a bar the pieces that were moved by hand: [x, z, [[dx, dz, height, block], …]]
const roomMemo=new Map(), roomSpec=s=>{if(!s)return null;let r=roomMemo.get(s);if(!r){const i=s.indexOf('|');r={k:i<0?s:s.slice(0,i),plan:i<0?null:JSON.parse(s.slice(i+1))};if(roomMemo.size>3000)roomMemo.clear();roomMemo.set(s,r)}return r};
function goodRoom(s){
  if(typeof s!=='string'||s.length>40000)return false;const i=s.indexOf('|'),k=i<0?s:s.slice(0,i);if(k&&!ROOMKINDS[k])return false;if(i<0)return!!k;
  try{const l=JSON.parse(s.slice(i+1)),int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;return Array.isArray(l)&&l.length<100&&l.every(e=>Array.isArray(e)&&int(e[0],0,8)&&int(e[1],0,8)&&Array.isArray(e[2])&&e[2].length>0&&e[2].length<30&&e[2].every(b=>Array.isArray(b)&&int(b[0],-8,8)&&int(b[1],-8,8)&&int(b[2],1,5)&&b[3]!=='air'&&goodKey(b[3])))}catch{return false}
}
const roomText=(k,plan)=>k+(plan?'|'+JSON.stringify(plan):'');
function turnRoom(s,S){ // the furniture turns with a copied building
  const r=roomSpec(s);if(!r||!r.plan)return s;return roomText(r.k,r.plan.map(([i,k,l])=>[S-1-k,i,l.map(([a,b,y,q])=>[-b,a,y,turnKey(q)])]));
}
// the furniture of a room as pieces that can be moved: every pile is one, and so is a bed
function roomPieces(q){
  const at=new Map();for(let n=0;n<q.furn.length;n+=4){const id=q.furn[n+3];if(id)at.set(q.furn[n]+','+q.furn[n+1]+','+q.furn[n+2],id)}
  const piles=new Map();for(const[k,id]of[...at].sort((a,b)=>+a[0].split(',')[1]-+b[0].split(',')[1])){const[i,r,z]=k.split(',').map(Number),c=i+','+z;if(!piles.has(c))piles.set(c,[]);piles.get(c).push([r,id])}
  const out=[],done=new Set();for(const[c,l]of piles){if(done.has(c))continue;done.add(c);const[i,k]=c.split(',').map(Number),p=[i,k,l.map(([r,id])=>[0,0,r,flatKey(shortKey(id))])];
    for(const[r,id]of l){const b=REG[id];if(b.kind!=='bed')continue;const d=DIRN.indexOf(b.p.facing),s=b.p.part==='foot'?1:-1,a=DV[d][0]*s,e=DV[d][1]*s,o=(i+a)+','+(k+e);if(piles.has(o)&&!done.has(o)){done.add(o);for(const[y,v]of piles.get(o))p[2].push([a,e,y,flatKey(shortKey(v))])}}out.push(p)}
  return out;
}
// how strong an enchanting table in this room is: 15 bookshelves two blocks away, with nothing in between
function magicOf(plan){
  const at=new Map();for(const[i,k,l]of plan)for(const[a,b,r,q]of l)at.set((i+a)+','+r+','+(k+b),openKey(q).n);let best=-1;
  for(const[c,n]of at)if(n==='enchanting_table'){const[x,y,z]=c.split(',').map(Number);let s=0;for(let a=-2;a<3;a++)for(let b=-2;b<3;b++)if(Math.max(Math.abs(a),Math.abs(b))===2)for(let r=0;r<2;r++)if(at.get((x+a)+','+(y+r)+','+(z+b))==='bookshelf'&&!at.has((x+Math.trunc(a/2))+','+(y+r)+','+(z+Math.trunc(b/2))))s++;best=Math.max(best,s)}
  return best;
}
