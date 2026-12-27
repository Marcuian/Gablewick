/* ---------- Building it for real: cheaper blocks, light against mobs, homes for villagers ---------- */
// what stands in for blocks that take a trip to the Nether, the End or an ocean monument, or a great deal of luck
const CHEAPER=(()=>{const m={},put=(a,b)=>m[a]=b,set=(a,b,full)=>{put(a+'_stairs',b+'_stairs');put(a+'_slab',b+'_slab');if(full)put(full[0],full[1])};
  set('quartz','polished_diorite',['quartz_block','polished_diorite']);set('smooth_quartz','polished_diorite',['smooth_quartz','polished_diorite']);put('quartz_pillar','stripped_birch_log');put('calcite','white_terracotta');
  set('purpur','cherry',['purpur_block','cherry_planks']);set('prismarine_brick','mossy_cobblestone',['prismarine_bricks','mossy_cobblestone']);set('dark_prismarine','mossy_cobblestone',['dark_prismarine','mossy_cobblestone']);set('waxed_oxidized_cut_copper','mossy_cobblestone',['waxed_oxidized_cut_copper','mossy_cobblestone']);
  set('nether_brick','deepslate_tile',['nether_bricks','deepslate_tiles']);set('red_nether_brick','brick',['red_nether_bricks','bricks']);set('polished_blackstone_brick','deepslate_tile',['polished_blackstone_bricks','deepslate_tiles']);put('polished_blackstone_brick_wall','deepslate_tile_wall');
  for(const p of['planks','stairs','slab','fence','door','trapdoor']){put('crimson_'+p,'mangrove_'+p);put('warped_'+p,'birch_'+p)}put('crimson_stem','mangrove_log');put('warped_stem','birch_log');
  for(const l of['sea_lantern','glowstone','shroomlight','pearlescent_froglight','verdant_froglight','ochre_froglight'])put(l,'jack_o_lantern');put('end_rod','iron_bars');
  put('gold_block','yellow_terracotta');put('iron_block','light_gray_terracotta');put('iron_trapdoor','spruce_trapdoor');for(const o of['gold','iron','coal','emerald','diamond','redstone'])put(o+'_ore','stone');
  put('amethyst_block','purple_terracotta');put('magma_block','orange_terracotta');put('red_mushroom_block','red_wool');put('brown_mushroom_block','brown_wool');put('mushroom_stem','white_wool');put('bone_block','stripped_birch_log');put('daylight_detector','spruce_slab');put('brewing_stand','cauldron');put('anvil','smithing_table');put('soul_lantern','lantern');put('soul_campfire','campfire');put('blackstone','cobblestone');put('basalt','dark_oak_log');put('polished_basalt','dark_oak_log');put('smooth_basalt','cobblestone');put('netherrack','red_terracotta');put('nether_wart_block','red_wool');put('warped_wart_block','cyan_wool');put('quartz_bricks','polished_diorite');put('nether_brick_fence','dark_oak_fence');put('purpur_pillar','stripped_birch_log');put('end_stone','sandstone');set('end_stone_brick','sandstone',['end_stone_bricks','cut_sandstone']);put('end_stone_brick_wall','sandstone_wall');put('crimson_fence_gate','mangrove_fence_gate');put('warped_fence_gate','birch_fence_gate');put('cracked_polished_blackstone_bricks','cracked_deepslate_tiles');put('cracked_nether_bricks','cracked_deepslate_tiles');put('moss_block','grass_block');put('waxed_exposed_cut_copper','waxed_cut_copper');return m})();
const cheapL=[],cheaper=id=>cheapL[id]??(cheapL[id]=(()=>{const b=REG[id],n=CHEAPER[b.name];if(!n)return id;const p={};for(const k of KEEP[propKind(n)]||[])if(b.p[k]!==undefined)p[k]=b.p[k];
  if(propKind(n)==='log'&&!p.axis)p.axis='y';if(n==='jack_o_lantern')p.facing='south';if(n.endsWith('_slab')&&!p.type)p.type='bottom';return B(n,p)})());
// old versions stand rare blocks in for ones they lack, so look again after the swap
function cheapIn(v,dv){
  let n=inVersion(cheaper(v),dv);if(!CHEAPER[REG[n].name])return n;n=inVersion(cheaper(n),dv);const b=REG[n];if(!CHEAPER[b.name])return n;
  const p={};for(const k of KEEP[b.kind]||[])if(b.p[k]!==undefined)p[k]=b.p[k];return b.kind==='stairs'?B('birch_stairs',p):b.kind==='slab'?B('birch_slab',p):b.kind==='wall'?B('cobblestone_wall'):b.kind==='door'?B('birch_door',p):b.kind==='fence'?B('birch_fence'):b.kind==='gate'?B('birch_fence_gate',p):b.kind==='trapdoor'?B('spruce_trapdoor',p):propKind(b.name)==='log'?B('dark_oak_log',{axis:b.p.axis||'y'}):b.kind==='cube'?B('andesite'):n;
}
// ---- light, worked out the way the game does it
const SHINE={redstone_lamp:15,lava:15,campfire:15,lantern:15,copper_lantern:15,soul_lantern:10,soul_campfire:10,sea_lantern:15,glowstone:15,shroomlight:15,pearlescent_froglight:15,verdant_froglight:15,ochre_froglight:15,jack_o_lantern:15,end_rod:14,torch:14,magma_block:3};
const shineL=[],shine=id=>shineL[id]??(shineL[id]=(b=>b.p.lit==='false'&&b.name!=='redstone_lamp'?0:SHINE[b.name]||0)(REG[id]));
// how much a block takes from the light that passes: 0 stops it. Stairs and slabs count as shut, which errs on the dark side
const dimL=[],dim=id=>dimL[id]??(dimL[id]=(b=>!id?1:b.kind==='water'||b.name.endsWith('_leaves')?2:/glass/.test(b.name)?1:['cube','stairs','slab','farmland','lava'].includes(b.kind)?0:1)(REG[id]));
// can a mob stand on it? can it stand in it?
const floorL=[],goodFloor=id=>floorL[id]??(floorL[id]=(b=>(b.kind==='cube'||b.kind==='pumpkin')&&!/_leaves$|glass|magma/.test(b.name)||b.kind==='slab'&&b.p.type==='top'||b.kind==='stairs'&&b.p.half==='top')(REG[id]));
const roomL=[],emptyFor=id=>roomL[id]??(roomL[id]=!id||['plant','crop','button','sign','vine'].includes(REG[id].kind)||REG[id].name==='snow'||REG[id].name==='leaf_litter');
const bareL=[],bareId=id=>bareL[id]??(bareL[id]=!id||REG[id].name==='snow'||REG[id].name==='leaf_litter'); // nothing there but what a lantern may push aside
const SIX=[1,-1,DX_(),-DX_(),LAYER,-LAYER];function DX_(){return WS+2*P}
function spread(light,vox,q){ // q: cells that have just been lit; every step costs one, water and leaves two
  for(let n=0;n<q.length;n++){const i=q[n],l=light[i];if(l<2)continue;for(const d of SIX){const j=i+d;if(j<0||j>=VOL)continue;const c=dim(vox[j]);if(!c)continue;const v=l-c;if(v>light[j]){light[j]=v;q.push(j)}}}
}
const needLight=dv=>dv>=2860?1:8; // from 1.18 mobs need complete darkness, before that 7 was dark enough
function lightMap(G){
  const light=new Uint8Array(VOL),by=[];for(const l of G.tc)for(const i of l){const s=G.vox[i]&&shine(G.vox[i]);if(s){light[i]=s;(by[s]??=[]).push(i)}}
  for(let s=15;s;s--)if(by[s])spread(light,G.vox,by[s]);return light;
}
// the ground that belongs to the place: everything built, and the grass within a few steps of it
function homeGround(G,town){
  const near=new Uint8Array(LAYER),R=5;for(const l of G.tc)for(const i of l){if(!G.vox[i])continue;const k=i%LAYER;if(near[k]===2)continue;const e=G.ents[G.own[i]];if(e&&!e.ground||town.paths.has((k%DX-P)+','+(Math.floor(k/DX)-P))&&!G.wet(k%DX-P,Math.floor(k/DX)-P))near[k]=2}
  for(const k of town.rock.keys()){const[x,z]=k.split(',').map(Number);if(town.rock.get(k)>0)near[x+P+DX*(z+P)]=2}
  const src=[];for(let k=0;k<LAYER;k++)if(near[k]===2)src.push(k);for(const k of src){const x=k%DX,z=Math.floor(k/DX);if(near[k-1]===2&&near[k+1]===2&&near[k-DX]===2&&near[k+DX]===2)continue;for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++){const X=x+a,Z=z+b;if(X>=P&&Z>=P&&X<WS+P&&Z<WS+P&&!near[X+DX*Z])near[X+DX*Z]=1}}
  return near;
}
function darkSpots(G,town,light,near,dv){ // places where a monster could appear at night
  const {vox}=G,need=needLight(dv),out=[],LY=LAYER,test=j=>{if(emptyFor(vox[j])&&emptyFor(vox[j+LY])&&light[j]<need)out.push(j)};
  for(const l of G.tc)for(const i of l)if(vox[i]&&goodFloor(vox[i])&&near[i%LY]&&i+2*LY<VOL)test(i+LY);
  for(let k=0;k<LY;k++)if(near[k]){const x=k%DX-P,z=Math.floor(k/DX)-P;if(x<0||z<0||x>=WS||z>=WS||G.ht(x,z)||G.wet(x,z))continue;const j=k+YB*LY;if(!vox[j-LY])test(j)}
  return out;
}
function lightUp(G,town,dv){ // chooses where lanterns go until no dark spot is left; writes town.lights
  const {vox}=G,LY=LAYER,need=needLight(dv),light=lightMap(G),near=homeGround(G,town),spots=darkSpots(G,town,light,near,dv),had=spots.length,reach=need>1?5:8,put=new Map(),taken=new Set();
  const solid=i=>{const k=REG[vox[i]].kind;return k==='cube'&&!vox[i]===false&&!/glass|_leaves$/.test(REG[vox[i]].name)},ground=j=>{const k=j%LY;return Math.floor(j/LY)-YB===G.ht(k%DX-P,Math.floor(k/DX)-P)&&!G.wet(k%DX-P,Math.floor(k/DX)-P)},bad=(j)=>{for(const d of[1,-1,DX,-DX])for(const u of[0,LY])if(['door','ladder','trapdoor','bed'].includes(REG[vox[j+d+u]].kind))return true;return false};
  spots.sort((a,b)=>a%LY%DX%5===b%LY%DX%5?a-b:(a%5)-(b%5));
  for(const s of spots){if(light[s]>=need)continue;
    // look round for the best-looking place from which this spot is lit
    const q=[s],seen=new Set(q),dist=new Map([[s,0]]);let best=null;
    for(let n=0;n<q.length&&n<420;n++){const i=q[n],d=dist.get(i),y=Math.floor(i/LY),k=i%LY,x=k%DX-P,z=Math.floor(k/DX)-P;
      if(bareId(vox[i])&&!taken.has(i)&&x>=0&&z>=0&&x<WS&&z<WS){
        const step=!!vox[i-LY]&&(REG[vox[i-LY]].kind==='slab'||REG[vox[i-LY]].kind==='stairs'&&REG[vox[i-LY]].p.half==='top'),onFloor=vox[i-LY]?(solid(i-LY)||step)&&goodFloor(vox[i-LY]):ground(i),t=town.paths.get(x+','+z)%100;let sc=-1,kind='';
        if(vox[i+LY]&&solid(i+LY)&&!vox[i-LY]&&bareId(vox[i-2*LY])){sc=12-(vox[i-3*LY]?0:3);kind='h'}
        else if(onFloor&&!bad(i)){let w=0;for(const e of[1,-1,DX,-DX])if(solid(i+e))w++;let sky=true;for(let r=1;r<7&&sky;r++)if(vox[i+r*LY])sky=false;const road=t===11||t===13||t===14||t===19;
          if(sky&&bareId(vox[i+LY])&&!road&&w<2&&(!vox[i-LY]||['grass_block','dirt','gravel','coarse_dirt'].includes(REG[vox[i-LY]].name)||t>0)){sc=9+(t===12?3:0)+(t>0&&t!==12?-2:0);kind='p'}else{sc=4+w*2-(road?6:0)-(w>2?3:0)-(step?5:0);kind='s'}}
        if(kind){sc+=Math.min(d,reach)*.35;if(!best||sc>best[0])best=[sc,i,kind]}}
      if(d<reach)for(const e of SIX){const j=i+e;if(j<LY||j>=VOL-2*LY||seen.has(j)||!dim(vox[j]))continue;seen.add(j);dist.set(j,d+dim(vox[j]));q.push(j)}}
    if(!best||best[0]<-4)continue;const[,i,kind]=best,at=kind==='p'?i+LY:i,k=i%LY,key=(k%DX-P)+','+(Math.floor(k/DX)-P),v=(Math.floor(i/LY)-YB)+kind;
    put.set(key,(put.has(key)?put.get(key)+' ':'')+v);taken.add(i);taken.add(at);light[at]=15;spread(light,vox,[at]);
  }
  town.lights=put;let left=0;for(const s of spots)if(light[s]<need&&!taken.has(s))left++;return{had,left,lamps:[...put.values()].reduce((n,v)=>n+v.split(' ').length,0)};
}
// ---- who could live here: beds and work that a villager can walk to
const WORK={composter:'Farmer',barrel:'Fisherman',blast_furnace:'Armourer',smoker:'Butcher',cartography_table:'Cartographer',brewing_stand:'Cleric',cauldron:'Leatherworker',lectern:'Librarian',fletching_table:'Fletcher',smithing_table:'Toolsmith',loom:'Shepherd',grindstone:'Weaponsmith',stonecutter:'Mason'};
const walkL=[],walkable=id=>walkL[id]??(walkL[id]=(b=>!id||['carpet','plant','rail','crop','ladder','button','wire','lever','sign','vine'].includes(b.kind)||b.kind==='door'&&b.name!=='iron_door')(REG[id]));
function census(G,town){
  const {vox}=G,LY=LAYER,near=homeGround(G,town),seen=new Uint8Array(VOL),q=[],firm=i=>{const b=REG[vox[i]];return vox[i]&&!walkable(vox[i])&&!['water','lava','fence','wall','pane'].includes(b.kind)},
    level=(k)=>{const x=k%DX-P,z=Math.floor(k/DX)-P;return x>=0&&z>=0&&x<WS&&z<WS&&!G.wet(x,z)?G.ht(x,z)+YB:-1},stand=i=>walkable(vox[i])&&walkable(vox[i+LY])&&(firm(i-LY)||Math.floor(i/LY)===level(i%LY)&&!vox[i-LY]);
  for(let k=0;k<LY;k++)if(near[k]===1){const y=level(k);if(y<1)continue;const i=k+y*LY;if(!G.occ[i]&&stand(i)&&!seen[i]){seen[i]=1;q.push(i)}}
  while(q.length){const i=q.pop();for(const d of[1,-1,DX,-DX])for(let u=1;u>=-3;u--){const j=i+d+u*LY;if(j<LY||j>=VOL-2*LY)break;if(u===1&&!walkable(vox[i+2*LY]))continue;if(stand(j)){if(!seen[j]){seen[j]=1;q.push(j)}break}if(u<=0&&!walkable(vox[j]))break}}
  const by=i=>{for(const d of[1,-1,DX,-DX])if(seen[i+d]||seen[i+d+LY]||seen[i+d-LY])return true;return false},r={beds:0,far:0,jobs:0,kinds:new Map(),bells:0,seen};
  for(const l of G.tc)for(const i of l){const b=REG[vox[i]];if(!vox[i])continue;if(b.kind==='bed'&&b.p.part==='head'){const d=DV[opp(DIRN.indexOf(b.p.facing))];by(i)||by(i+d[0]+DX*d[1])?r.beds++:r.far++}else if(b.name==='bell')r.bells++;else if(WORK[b.name]&&by(i)){r.jobs++;r.kinds.set(WORK[b.name],(r.kinds.get(WORK[b.name])||0)+1)}}
  return r;
}
