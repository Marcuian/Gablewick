/* ---------- 1. Blocks: names, legacy ids, shapes, textures ---------- */
const SIZES=[{S:5,H:4},{S:7,H:5},{S:9,H:6}], P=3;
const DIRN=['north','east','south','west'], DV=[[0,-1],[1,0],[0,1],[-1,0]], opp=d=>(d+2)&3, ccw=d=>(d+3)&3, cw=d=>(d+1)&3;
const REG=[{key:'minecraft:air',name:'air',p:{},kind:'air'}], KEYS={'minecraft:air':0};
const PLANTS=['fern','poppy','dandelion','azure_bluet','allium','oxeye_daisy'];
function kindOf(n){
  if(n==='light')return'air';if(n==='nether_wart')return'crop';if(n.endsWith('_fence_gate'))return'gate';if(n==='hopper')return n;if(n==='piston')return n;if(n==='soul_lantern')return'lantern';if(n==='soul_campfire')return'campfire'; if(n==='farmland')return n; if(n==='wheat'||n==='carrots'||n==='potatoes')return'crop';
  if(n.endsWith('_sign'))return'sign';if(n==='vine'||n==='cobweb'||n==='anvil')return n;if(n==='brewing_stand')return'stand';if(n==='moss_carpet')return'carpet';
  if(n.endsWith('_bed'))return'bed'; if(n==='chest'||n==='cauldron')return n;
  if(n.endsWith('_stairs'))return'stairs'; if(n.endsWith('_slab'))return'slab'; if(n.endsWith('trapdoor'))return'trapdoor';
  if(n.endsWith('_button'))return'button'; if(n.endsWith('_door'))return'door'; if(n.endsWith('_fence'))return'fence'; if(n.endsWith('_wall'))return'wall';
  if(n.endsWith('glass_pane')||n.endsWith('_bars'))return'pane'; if(n.endsWith('_rod'))return'rod'; if(n.endsWith('_carpet'))return'carpet'; if(n==='daylight_detector')return'detector'; if(n==='cactus'||n==='bamboo')return n; if(n==='copper_lantern')return'lantern'; if(n==='rail'||n==='lava')return n;if(n==='powered_rail')return'rail';if(n==='kelp'||n==='kelp_plant'||n==='seagrass')return'kelp';if(n==='ladder'||n==='lantern'||n==='water'||n==='campfire'||n==='lily_pad'||n==='bell'||n==='sugar_cane')return n;
  if(n==='snow'||n==='leaf_litter')return'carpet';if(n==='redstone_wire')return'wire';if(n==='lever')return n;if(n==='sticky_piston'||n==='piston_head')return'piston';if(n==='bubble_column')return'water';if(n==='carved_pumpkin'||n==='jack_o_lantern')return n[0]==='j'?'cube':'pumpkin'; if(['composter','lectern','grindstone','stonecutter'].includes(n))return n; if(n==='flower_pot'||n.startsWith('potted_'))return'pot'; if(PLANTS.includes(n))return'plant'; if(n==='enchanting_table')return'altar';if(n==='repeater'||n==='comparator')return'relay';if(n==='redstone_wall_torch')return'torch';if(n==='ender_chest')return'chest';return'cube';
}
const PLAIN=new Map();
function B(name,p={}){
  const ks=Object.keys(p),n=ks.length;if(!n){const id=PLAIN.get(name);if(id!==undefined)return id}
  if(n>1)ks.sort();let key='minecraft:'+name;for(let i=0;i<n;i++)key+=(i?',':'[')+ks[i]+'='+p[ks[i]];if(n)key+=']';
  let id=KEYS[key]; if(id===undefined){id=KEYS[key]=REG.length;REG.push({key,name,p,kind:kindOf(name)})} if(!n)PLAIN.set(name,id);return id;
}
const globalBlock=B, stairs=(m,f,half='bottom')=>B(m+'_stairs',{facing:DIRN[f],half}), slab=(m,type='bottom')=>B(m+'_slab',{type}), log=(m,axis='y')=>B(m,{axis});
const STID={oak:53,cobblestone:67,brick:108,stone_brick:109,nether_brick:114,spruce:134,dark_oak:164,acacia:163,quartz:156,sandstone:128,red_sandstone:180,birch:135,jungle:136,purpur:203};
const SLABS={acacia:[126,4],oak:[126,0],spruce:[126,1],birch:[126,2],jungle:[126,3],dark_oak:[126,5],cobblestone:[44,3],brick:[44,4],stone_brick:[44,5],nether_brick:[44,6],quartz:[44,7],sandstone:[44,1],red_sandstone:[182,0],purpur:[205,0]};
const HUES=['white','orange','magenta','light_blue','yellow','lime','pink','gray','light_gray','cyan','purple','blue','brown','green','red','black'];
const DYED={concrete:251,terracotta:159,wool:35,carpet:171,stained_glass:95,stained_glass_pane:160};
const FENCEID={nether_brick:113,oak:85,spruce:188,birch:189,jungle:190,dark_oak:191,acacia:192}, DOORID={spruce:193,birch:194,jungle:195,acacia:196,dark_oak:197}, LOGID={oak:[17,0],spruce:[17,1],birch:[17,2],jungle:[17,3],acacia:[162,0],dark_oak:[162,1]};
const CUBES={jukebox:[84,0],nether_wart:[115,3],nether_wart_block:[214,0],netherrack:[87,0],obsidian:[49,0],end_stone:[121,0],end_stone_bricks:[206,0],snow:[78,0],redstone_lamp:[123,0],soul_sand:[88,0],pumpkin:[86,0],packed_ice:[174,0],slime_block:[165,0],redstone_block:[152,0],gold_ore:[14,0],iron_ore:[15,0],coal_ore:[16,0],emerald_ore:[129,0],diamond_ore:[56,0],redstone_ore:[73,0],lava:[11,0],magma_block:[213,0],red_mushroom_block:[100,14],brown_mushroom_block:[99,14],mushroom_stem:[99,10],snow_block:[80,0],ice:[79,0],cauldron:[118,3],bookshelf:[47,0],crafting_table:[58,0],farmland:[60,7],wheat:[59,7],carrots:[141,7],potatoes:[142,7],terracotta:[172,0],sandstone:[24,0],red_sandstone:[179,0],cut_red_sandstone:[179,2],smooth_quartz:[155,0],smooth_sandstone:[24,2],polished_andesite:[1,6],polished_diorite:[1,4],acacia_planks:[5,4],jungle_planks:[5,3],red_nether_bricks:[215,0],prismarine:[168,0],prismarine_bricks:[168,1],dark_prismarine:[168,2],purpur_block:[201,0],sea_lantern:[169,0],glowstone:[89,0],iron_block:[42,0],gold_block:[41,0],daylight_detector:[151,0],cactus:[81,0],birch_leaves:[18,6],jungle_leaves:[18,7],acacia_leaves:[161,4],green_wool:[35,13],birch_planks:[5,2],lime_terracotta:[159,5],orange_terracotta:[159,1],carved_pumpkin:[86,0],dirt:[3,0],stone:[1,0],sand:[12,0],red_sand:[12,1],clay:[82,0],blue_wool:[35,11],lily_pad:[111,0],sugar_cane:[83,0],coarse_dirt:[3,1],campfire:[213,0],white_wool:[35,0],spruce_leaves:[18,5],andesite:[1,5],barrel:[17,1],hay_block:[170,0],fern:[31,2],quartz_block:[155,0],cut_sandstone:[24,2],yellow_terracotta:[159,4],pink_terracotta:[159,6],light_blue_terracotta:[159,3],bricks:[45,0],stone_bricks:[98,0],mossy_stone_bricks:[98,1],cracked_stone_bricks:[98,2],cobblestone:[4,0],mossy_cobblestone:[48,0],spruce_planks:[5,1],dark_oak_planks:[5,5],oak_planks:[5,0],nether_bricks:[112,0],gravel:[13,0],grass_block:[2,0],oak_leaves:[18,4],red_wool:[35,14],
  water:[9,0],glass_pane:[102,0],iron_bars:[101,0],cobblestone_wall:[139,0],spruce_fence:[188,0],dark_oak_fence:[191,0],poppy:[38,0],dandelion:[37,0],azure_bluet:[38,3],allium:[38,2],oxeye_daisy:[38,8],flower_pot:[140,0]};
function legacy(id){ // Minecraft 1.12 numeric id and data value
  id=inVersion(id,1343); const b=REG[id], p=b.p, n=b.name, f=DIRN.indexOf(p.facing), pre=k=>n.slice(0,-k.length-1);
  switch(b.kind){
    case'air':return[0,0];
    case'stairs':return[STID[pre('stairs')],[3,0,2,1][f]+(p.half==='top'?4:0)];
    case'slab':{const s=SLABS[pre('slab')];return[s[0],s[1]+(p.type==='top'?8:0)]}
    case'trapdoor':return[n[0]==='i'?167:96,[0,3,1,2][f]+(p.open==='true'?4:0)+(p.half==='top'?8:0)];
    case'door':return[DOORID[pre('door')],p.half==='upper'?8+(p.hinge==='right'?1:0):[3,0,1,2][f]];
    case'button':return[n[0]==='s'&&n[1]==='t'?77:143,[4,1,3,2][f]];
    case'ladder':return[65,[2,5,3,4][f]];
    case'rod':return[198,{down:0,up:1,north:2,south:3,west:4,east:5}[p.facing]];
    case'lantern':return p.hanging==='true'?[89,0]:[50,5];
    case'pot':return[140,0];
    case'gate':return[{oak:107,spruce:183,birch:184,jungle:185,dark_oak:186,acacia:187}[pre('fence_gate')],[2,3,0,1][f]+(p.open==='true'?4:0)];
    case'hopper':return[154,{down:0,north:2,south:3,west:4,east:5}[p.facing]+(p.enabled==='false'?8:0)];
    case'wire':return[55,+p.power];
    case'sign':return[68,[2,5,3,4][f]];
    case'vine':return[106,(p.south?1:0)+(p.west?2:0)+(p.north?4:0)+(p.east?8:0)];
    case'cobweb':return[30,0];
    case'anvil':return[145,f&1];
    case'stand':return[117,0];
    case'lever':return[69,(p.face==='floor'?(f&1?6:5):[4,1,3,2][f])+(p.powered==='true'?8:0)];
    case'piston':return[n==='piston_head'?34:n==='piston'?33:29,({down:0,up:1,north:2,south:3,west:4,east:5}[p.facing])+(n==='piston_head'||p.extended==='true'?8:0)];
    case'detector':return[p.inverted==='true'?178:151,0];
    case'bed':return[26,[2,3,0,1][f]+(p.part==='head'?8:0)];
    case'altar':return[116,0];case'relay':return[n==='repeater'?93:149,[2,3,0,1][f]];case'torch':return[76,[4,1,3,2][f]];case'chest':return[n==='ender_chest'?130:54,[2,5,3,4][f]];
    case'pumpkin':return[86,[2,3,0,1][f]];
    case'fence':return[FENCEID[pre('fence')],0];
    case'wall':return[139,n[0]==='m'?1:0];
  }
  if(n.endsWith('_log')){const l=LOGID[n.replace('stripped_','').slice(0,-4)];return[l[0],l[1]+{y:0,x:4,z:8}[p.axis]]}
  if(n==='observer')return[218,{down:0,up:1,north:2,south:3,west:4,east:5}[p.facing]];if(n==='purpur_pillar')return[202,{y:0,x:4,z:8}[p.axis]];if(n==='water')return[9,+p.level||0];
  if(n==='jack_o_lantern')return[91,[2,3,0,1][f]];if(n==='rail'||n==='powered_rail')return[n==='rail'?66:27,(n==='rail'?0:8)+{ascending_east:2,ascending_west:3,ascending_north:4,ascending_south:5,north_south:0,east_west:1,south_east:6,south_west:7,north_west:8,north_east:9}[p.shape]];if(n==='bone_block')return[216,{y:0,x:4,z:8}[p.axis]];
  if(n==='dispenser')return[23,{down:0,up:1,north:2,south:3,west:4,east:5}[p.facing]];if(n==='furnace')return[61,[2,5,3,4][f]];
  if(n==='quartz_pillar')return[155,{y:2,x:3,z:4}[p.axis]];
  for(const k in DYED)if(n.endsWith('_'+k)){const h=HUES.indexOf(pre(k));if(h>=0)return[DYED[k],h]}
  return CUBES[n];
}
const cube=id=>REG[id].kind==='cube', opaque=[]; // opaque[id]: hides neighbouring faces
const isOp=id=>opaque[id]??(opaque[id]=cube(id)&&!REG[id].name.endsWith('_leaves'));

/* ---------- 2. House styles ---------- */
const COB=[[.62,'cobblestone'],[.75,'andesite'],[.84,'stone_bricks'],[1,'mossy_cobblestone']], SB=[[.72,'stone_bricks'],[.78,'andesite'],[.88,'cracked_stone_bricks'],[1,'mossy_stone_bricks']];
const STYLES=[null,
 {name:'Limewash',wall:'quartz_block',frame:'dark_oak_log',base:COB,roof:'brick',trim:'dark_oak',css:['#a4553f','#ece6dc']},
 {name:'Straw',wall:'cut_sandstone',frame:'spruce_log',base:COB,roof:'dark_oak',trim:'spruce',css:['#4a2f19','#dccf9f']},
 {name:'Ochre',wall:'yellow_terracotta',frame:'dark_oak_log',base:SB,roof:'spruce',trim:'dark_oak',css:['#7b5836','#c78f32']},
 {name:'Rose',wall:'pink_terracotta',frame:'spruce_log',base:COB,roof:'stone_brick',trim:'spruce',css:['#7d7f80','#b35d5a']},
 {name:'Slate',wall:'light_blue_terracotta',frame:'dark_oak_log',base:SB,roof:'nether_brick',trim:'dark_oak',css:['#472027','#7b7598']},
 {name:'Timber',wall:'spruce_planks',frame:'spruce_log',base:COB,roof:'dark_oak',trim:'stone_brick',css:['#3f2813','#83603b']},
 {name:'Brick',wall:'bricks',frame:'spruce_log',base:SB,roof:'stone_brick',trim:'dark_oak',css:['#77797a','#a0604f']},
 {name:'Castle',wall:'stone_bricks',frame:'stone_bricks',base:SB,roof:'stone_brick',trim:'stone_brick',castle:true,css:['#8c8f8f','#a5a7a6']},
 {name:'Birch',wall:'birch_planks',frame:'spruce_log',base:COB,roof:'spruce',trim:'dark_oak',css:['#7b5836','#cdbd85']},
 {name:'Olive',wall:'lime_terracotta',frame:'dark_oak_log',base:SB,roof:'brick',trim:'spruce',css:['#a4553f','#6f7d3c']},
 {name:'Clay',wall:'orange_terracotta',frame:'spruce_log',base:COB,roof:'nether_brick',trim:'spruce',css:['#472027','#a95a2b']},
 {name:'Cobble',wall:'cobblestone',frame:'spruce_log',base:COB,roof:'spruce',trim:'dark_oak',css:['#7b5836','#8a8a88']}];
// a roof gets a few tiles of a second, similar material so it looks repaired and weathered
const WORN={brick:[['granite',.08]],stone_brick:[['cobblestone',.14],['andesite',.12]],nether_brick:[['dark_oak',.12]],spruce:[['dark_oak',.12]],dark_oak:[['spruce',.1]],deepslate_tile:[['deepslate_brick',.16],['cobbled_deepslate',.12]],mossy_cobblestone:[['cobblestone',.15],['mossy_stone_brick',.15]],waxed_cut_copper:[['waxed_exposed_cut_copper',.16]],waxed_oxidized_cut_copper:[['waxed_weathered_cut_copper',.16]],polished_blackstone_brick:[['deepslate_tile',.18]],red_nether_brick:[['nether_brick',.12]]};
const FULL={brick:'bricks',stone_brick:'stone_bricks',nether_brick:'nether_bricks',spruce:'spruce_planks',dark_oak:'dark_oak_planks'};
function rnd(a,b,c,d=0){let h=Math.imul(a+101,374761393)^Math.imul(b+57,668265263)^Math.imul(c+31,2147483647-90)^Math.imul(d+7,1274126177);h=Math.imul(h^h>>>13,1274126177);h^=h>>>16;h=Math.imul(h,2246822519);return((h^h>>>15)>>>0)/4294967296}

/* ---------- Minecraft versions: which blocks exist, and what stands in for them earlier ---------- */
const VERSIONS=[{n:'26.4.1 (newest)',dv:5141},{n:'1.21.11',dv:4671},{n:'1.21.4',dv:4189},{n:'1.20.4',dv:3700},{n:'1.20.1',dv:3465},{n:'1.19.4',dv:3337},{n:'1.18.2',dv:2975},{n:'1.16.5',dv:2586},{n:'1.12.2',dv:1343}];
const SINCE={}, WOODS=['stairs','slab','fence','door','trapdoor','fence_gate'];
const since=(dv,s)=>s.trim().split(/\s+/).forEach(e=>{const[a,b]=e.split('>');SINCE[a]=[dv,b]}), family=(dv,a,b,parts)=>parts.forEach(p=>SINCE[a+'_'+p]=[dv,b+'_'+p]);
since(2586,`brick_wall>cobblestone_wall mossy_cobblestone_stairs>cobblestone_stairs mossy_cobblestone_slab>cobblestone_slab bell>gold_block smooth_quartz_stairs>quartz_stairs smooth_quartz_slab>quartz_slab smooth_sandstone>cut_sandstone smooth_sandstone_stairs>sandstone_stairs smooth_sandstone_slab>sandstone_slab sandstone_wall>cobblestone_wall
 polished_andesite_stairs>stone_brick_stairs polished_andesite_slab>stone_brick_slab smooth_stone>polished_andesite stone_brick_wall>cobblestone_wall diorite_wall>cobblestone_wall red_nether_brick_stairs>nether_brick_stairs red_nether_brick_slab>nether_brick_slab
 polished_blackstone_bricks>nether_bricks polished_blackstone_brick_stairs>nether_brick_stairs polished_blackstone_brick_slab>nether_brick_slab polished_blackstone_brick_wall>cobblestone_wall
 dark_prismarine_stairs>stone_brick_stairs dark_prismarine_slab>stone_brick_slab prismarine_brick_stairs>stone_brick_stairs prismarine_brick_slab>stone_brick_slab
 crimson_planks>acacia_planks crimson_stem>acacia_log warped_planks>birch_planks warped_trapdoor>spruce_trapdoor shroomlight>glowstone bamboo>jungle_fence birch_trapdoor>spruce_trapdoor acacia_trapdoor>spruce_trapdoor
 red_sandstone_wall>cobblestone_wall stripped_spruce_log>spruce_log stripped_birch_log>birch_log warped_door>birch_door`);
family(2586,'crimson','acacia',WOODS);family(2586,'warped','birch',['stairs','slab','fence','fence_gate']);since(2586,`soul_lantern>lantern soul_campfire>campfire blackstone>nether_bricks basalt>acacia_log polished_basalt>acacia_log quartz_bricks>quartz_block warped_wart_block>cyan_concrete warped_stem>birch_log end_stone_brick_stairs>sandstone_stairs end_stone_brick_slab>sandstone_slab end_stone_brick_wall>cobblestone_wall`);since(2724,`smooth_basalt>blackstone`);
since(4325,`leaf_litter>air`);since(1952,`stone_slab>cobblestone_slab`);since(2586,`granite_stairs>brick_stairs granite_slab>brick_slab andesite_stairs>stone_brick_stairs andesite_slab>stone_brick_slab`);since(2724,`deepslate_brick_stairs>polished_blackstone_brick_stairs deepslate_brick_slab>polished_blackstone_brick_slab cobbled_deepslate_stairs>polished_blackstone_brick_stairs cobbled_deepslate_slab>polished_blackstone_brick_slab`);since(2586,`mossy_stone_brick_stairs>stone_brick_stairs mossy_stone_brick_slab>stone_brick_slab mossy_stone_brick_wall>cobblestone_wall cracked_polished_blackstone_bricks>polished_blackstone_bricks cracked_nether_bricks>nether_bricks birch_wall_sign>spruce_wall_sign dark_oak_wall_sign>spruce_wall_sign acacia_wall_sign>spruce_wall_sign jungle_wall_sign>spruce_wall_sign`);since(2724,`cobbled_deepslate>cobblestone moss_block>grass_block moss_carpet>air cracked_deepslate_tiles>deepslate_tiles waxed_exposed_cut_copper>waxed_cut_copper waxed_exposed_cut_copper_stairs>waxed_cut_copper_stairs waxed_exposed_cut_copper_slab>waxed_cut_copper_slab waxed_weathered_cut_copper>waxed_oxidized_cut_copper waxed_weathered_cut_copper_stairs>waxed_oxidized_cut_copper_stairs waxed_weathered_cut_copper_slab>waxed_oxidized_cut_copper_slab`);since(2586,`bubble_column>water seagrass>water kelp>water kelp_plant>water tube_coral_block>blue_concrete brain_coral_block>pink_concrete bubble_coral_block>purple_concrete fire_coral_block>red_concrete horn_coral_block>yellow_concrete polished_diorite_stairs>quartz_stairs polished_diorite_slab>quartz_slab composter>cauldron lectern>bookshelf grindstone>iron_block stonecutter>crafting_table blast_furnace>furnace smoker>furnace cartography_table>crafting_table fletching_table>crafting_table smithing_table>crafting_table loom>crafting_table`);
since(2724,`calcite>white_concrete deepslate_tiles>polished_blackstone_bricks deepslate_tile_stairs>polished_blackstone_brick_stairs deepslate_tile_slab>polished_blackstone_brick_slab deepslate_tile_wall>polished_blackstone_brick_wall
 waxed_cut_copper>orange_terracotta waxed_cut_copper_stairs>acacia_stairs waxed_cut_copper_slab>acacia_slab waxed_oxidized_cut_copper>cyan_terracotta waxed_oxidized_cut_copper_stairs>dark_prismarine_stairs waxed_oxidized_cut_copper_slab>dark_prismarine_slab lightning_rod>end_rod amethyst_block>purple_concrete`);
since(3105,`pearlescent_froglight>shroomlight verdant_froglight>sea_lantern ochre_froglight>glowstone mud_bricks>brown_terracotta mud_brick_stairs>sandstone_stairs mud_brick_slab>sandstone_slab mud_brick_wall>sandstone_wall mangrove_planks>crimson_planks mangrove_log>crimson_stem`);
family(3105,'mangrove','crimson',WOODS);
since(3463,`cherry_planks>birch_planks cherry_log>birch_log cherry_leaves>pink_wool bamboo_planks>birch_planks`);
family(3463,'cherry','birch',WOODS);family(3463,'bamboo','birch',WOODS);
since(4189,`pale_oak_planks>birch_planks pale_oak_log>birch_log`);family(4189,'pale_oak','birch',WOODS);
since(4554,`copper_bars>iron_bars copper_lantern>lantern`);
const KEEP={stairs:['facing','half','shape'],slab:['type'],trapdoor:['facing','half','open'],door:['facing','half','hinge','open'],log:['axis'],rod:['facing'],lantern:['hanging'],campfire:['facing','lit','signal_fire'],gate:['facing','open','in_wall','powered'],hopper:['facing','enabled'],rail:['shape','powered'],sign:['facing'],vine:['north','east','south','west'],anvil:['facing'],relay:['facing','delay','locked','powered','mode'],torch:['facing','lit']};
const propKind=n=>/_log$|(crimson|warped)_stem$|_froglight$|^quartz_pillar$|^purpur_pillar$|basalt$|^bone_block$/.test(n)&&n!=='smooth_basalt'?'log':kindOf(n);
// the block itself if the chosen version has it, otherwise the closest older one
function inVersion(id,dv){
  let b=REG[id];if(!SINCE[b.name]||SINCE[b.name][0]<=dv)return id;
  let n=b.name;while(SINCE[n]&&SINCE[n][0]>dv)n=SINCE[n][1];
  const keep=KEEP[propKind(n)]||[],p={};for(const k of keep)if(b.p[k]!==undefined)p[k]=b.p[k];
  if(n==='air')return 0;if(n==='furnace')return B(n,{facing:b.p.facing||'south',lit:'false'});if(propKind(n)==='log'&&!p.axis)p.axis='y';if(n==='end_rod'&&!p.facing)p.facing='up';if(n.endsWith('_leaves'))p.persistent='true';return B(n,p);
}
/* ---------- Themes: the look of every tool ---------- */
const THEMES=['Medieval','Modern','Japanese','Desert','Seaside','Cyberpunk','Nordic','Steampunk','Dwarven','Elven','Nether','End'];
const wood=(a,b)=>Object.fromEntries(['planks','stairs','slab','fence','trapdoor'].map(p=>[a+'_'+p,b+'_'+p]));
const rocks=(a,b,c)=>({cobblestone:a,mossy_cobblestone:b||a,andesite:c||a,stone_bricks:a,mossy_stone_bricks:b||a,cracked_stone_bricks:c||a});
const rod=p=>['end_rod',{facing:p.hanging==='true'?'down':'up'}];
const SKINS=[null,
 {...wood('spruce','pale_oak'),...rocks('white_concrete','light_gray_concrete','white_concrete'),dark_oak_planks:'gray_concrete',dark_oak_stairs:'polished_andesite_stairs',dark_oak_slab:'smooth_quartz_slab',stone_brick_stairs:'smooth_quartz_stairs',stone_brick_slab:'smooth_quartz_slab',cobblestone_stairs:'polished_andesite_stairs',cobblestone_wall:'glass_pane',spruce_fence:'iron_bars',dark_oak_fence:'iron_bars',spruce_log:'quartz_pillar',dark_oak_log:'quartz_pillar',lantern:rod,red_wool:'light_blue_concrete',blue_wool:'orange_concrete',green_wool:'lime_concrete',white_wool:'white_concrete',hay_block:'bamboo_planks',barrel:'smooth_quartz',spruce_trapdoor:'iron_trapdoor',gravel:'smooth_stone',coarse_dirt:'gray_concrete',stone:'light_gray_concrete',oak_planks:'pale_oak_planks'},
 {...wood('spruce','mangrove'),spruce_log:'mangrove_log',cobblestone_wall:'stone_brick_wall',cobblestone:'stone_bricks',mossy_cobblestone:'mossy_stone_bricks',dark_oak_slab:'deepslate_tile_slab',dark_oak_stairs:'deepslate_tile_stairs',cobblestone_stairs:'stone_brick_stairs',blue_wool:'light_blue_wool',green_wool:'pink_wool',hay_block:'bamboo_planks',spruce_trapdoor:'cherry_trapdoor'},
 {...wood('spruce','acacia'),...rocks('smooth_sandstone','sandstone','cut_sandstone'),dark_oak_planks:'spruce_planks',dark_oak_stairs:'sandstone_stairs',dark_oak_slab:'smooth_sandstone_slab',dark_oak_fence:'acacia_fence',spruce_log:'stripped_spruce_log',dark_oak_log:'stripped_spruce_log',stone_brick_stairs:'smooth_sandstone_stairs',stone_brick_slab:'smooth_sandstone_slab',cobblestone_stairs:'sandstone_stairs',cobblestone_wall:'sandstone_wall',red_wool:'orange_wool',blue_wool:'cyan_wool',green_wool:'yellow_wool',gravel:'smooth_sandstone',coarse_dirt:'sand',stone:'sandstone'},
 {...wood('spruce','birch'),...rocks('smooth_sandstone','sandstone','quartz_block'),dark_oak_planks:'white_concrete',dark_oak_stairs:'quartz_stairs',dark_oak_slab:'quartz_slab',dark_oak_fence:'birch_fence',spruce_log:'stripped_birch_log',dark_oak_log:'stripped_birch_log',stone_brick_stairs:'quartz_stairs',stone_brick_slab:'quartz_slab',cobblestone_stairs:'sandstone_stairs',cobblestone_wall:'diorite_wall',red_wool:'red_wool',blue_wool:'light_blue_wool',green_wool:'yellow_wool',gravel:'smooth_sandstone',coarse_dirt:'sand',spruce_trapdoor:'warped_trapdoor'},
 {...rocks('deepslate_tiles','cyan_terracotta','polished_blackstone_bricks'),spruce_planks:'gray_concrete',dark_oak_planks:'black_concrete',spruce_stairs:'deepslate_tile_stairs',spruce_slab:'deepslate_tile_slab',dark_oak_stairs:'polished_blackstone_brick_stairs',dark_oak_slab:'polished_blackstone_brick_slab',stone_brick_stairs:'deepslate_tile_stairs',stone_brick_slab:'deepslate_tile_slab',cobblestone_stairs:'polished_blackstone_brick_stairs',cobblestone_wall:'copper_bars',spruce_fence:'iron_bars',dark_oak_fence:'iron_bars',spruce_log:'polished_blackstone_bricks',dark_oak_log:'polished_blackstone_bricks',lantern:p=>[p.hanging==='true'?'pearlescent_froglight':'verdant_froglight',{axis:'y'}],red_wool:'magenta_stained_glass',blue_wool:'cyan_stained_glass',green_wool:'lime_stained_glass',white_wool:'black_concrete',spruce_trapdoor:'iron_trapdoor',gravel:'gray_concrete',coarse_dirt:'black_concrete',stone:'gray_concrete',oak_planks:'gray_concrete'},
 {red_wool:'light_blue_wool',blue_wool:'red_wool',green_wool:'white_wool',oak_planks:'spruce_planks',spruce_stairs:'dark_oak_stairs',cobblestone_stairs:'stone_brick_stairs'},
 {...rocks('bricks','waxed_oxidized_cut_copper','polished_andesite'),spruce_stairs:'waxed_cut_copper_stairs',spruce_slab:'waxed_cut_copper_slab',stone_brick_stairs:'polished_andesite_stairs',stone_brick_slab:'polished_andesite_slab',cobblestone_stairs:'brick_stairs',cobblestone_wall:'brick_wall',dark_oak_fence:'iron_bars',dark_oak_log:'waxed_cut_copper',spruce_log:'stripped_spruce_log',blue_wool:'brown_wool',green_wool:'orange_wool',gravel:'polished_andesite',spruce_trapdoor:'iron_trapdoor'},
 {...wood('spruce','dark_oak'),...rocks('deepslate_tiles','polished_blackstone_bricks','polished_andesite'),stone_brick_stairs:'deepslate_tile_stairs',stone_brick_slab:'deepslate_tile_slab',cobblestone_stairs:'polished_blackstone_brick_stairs',cobblestone_wall:'deepslate_tile_wall',spruce_log:'dark_oak_log',red_wool:'orange_wool',blue_wool:'red_wool',green_wool:'yellow_wool',gravel:'andesite'},
 {...wood('spruce','birch'),...rocks('calcite','white_concrete','smooth_quartz'),dark_oak_planks:'birch_planks',dark_oak_stairs:'prismarine_brick_stairs',dark_oak_slab:'prismarine_brick_slab',dark_oak_fence:'birch_fence',stone_brick_stairs:'smooth_quartz_stairs',stone_brick_slab:'smooth_quartz_slab',cobblestone_stairs:'quartz_stairs',cobblestone_wall:'diorite_wall',spruce_log:'birch_log',dark_oak_log:'birch_log',red_wool:'cyan_wool',blue_wool:'purple_wool',green_wool:'lime_wool',spruce_trapdoor:'birch_trapdoor'},
 {...wood('spruce','crimson'),...rocks('polished_blackstone_bricks','blackstone'),dark_oak_planks:'nether_bricks',dark_oak_stairs:'nether_brick_stairs',dark_oak_slab:'nether_brick_slab',dark_oak_fence:'nether_brick_fence',spruce_log:'crimson_stem',dark_oak_log:'polished_basalt',stone_brick_stairs:'polished_blackstone_brick_stairs',stone_brick_slab:'polished_blackstone_brick_slab',cobblestone_stairs:'nether_brick_stairs',cobblestone_wall:'polished_blackstone_brick_wall',lantern:p=>['soul_lantern',{hanging:p.hanging||'false'}],campfire:p=>['soul_campfire',p],blue_wool:'orange_wool',green_wool:'black_wool',white_wool:'gray_wool',hay_block:'nether_wart_block',gravel:'blackstone',coarse_dirt:'netherrack',stone:'blackstone'},
 {spruce_planks:'purpur_block',spruce_stairs:'purpur_stairs',spruce_slab:'purpur_slab',spruce_fence:'birch_fence',spruce_trapdoor:'birch_trapdoor',...rocks('end_stone_bricks','end_stone'),dark_oak_planks:'purpur_block',dark_oak_stairs:'end_stone_brick_stairs',dark_oak_slab:'end_stone_brick_slab',dark_oak_fence:'birch_fence',spruce_log:'purpur_pillar',dark_oak_log:'purpur_pillar',stone_brick_stairs:'end_stone_brick_stairs',stone_brick_slab:'end_stone_brick_slab',cobblestone_stairs:'end_stone_brick_stairs',cobblestone_wall:'end_stone_brick_wall',lantern:rod,red_wool:'magenta_wool',blue_wool:'purple_wool',green_wool:'pink_wool',gravel:'end_stone',coarse_dirt:'end_stone',stone:'end_stone'}];
const skinMemo=SKINS.map(()=>[]);
function skinned(id,t){
  if(!t)return id;const m=skinMemo[t];if(m[id]!==undefined)return m[id];const b=REG[id],to=SKINS[t][b.name];if(!to)return m[id]=id;
  if(typeof to==='function'){const[n,p]=to(b.p);return m[id]=B(n,p)}
  const p={};for(const k of KEEP[propKind(to)]||[])if(b.p[k]!==undefined)p[k]=b.p[k];if(propKind(to)==='log'&&!p.axis)p.axis='y';return m[id]=B(to,p);
}
Object.assign(FULL,{prismarine_brick:'prismarine_bricks',mossy_cobblestone:'mossy_cobblestone',quartz:'quartz_block',smooth_quartz:'smooth_quartz',polished_andesite:'polished_andesite',sandstone:'sandstone',smooth_sandstone:'smooth_sandstone',red_sandstone:'red_sandstone',mud_brick:'mud_bricks',deepslate_tile:'deepslate_tiles',polished_blackstone_brick:'polished_blackstone_bricks',dark_prismarine:'dark_prismarine',birch:'birch_planks',acacia:'acacia_planks',cherry:'cherry_planks',purpur:'purpur_block',red_nether_brick:'red_nether_bricks',waxed_cut_copper:'waxed_cut_copper',waxed_oxidized_cut_copper:'waxed_oxidized_cut_copper',brick:'bricks'});
const solid=n=>[[1,n]];
STYLES.forEach((s,i)=>{if(s)s.t=0});
const addStyles=(t,look,list)=>list.forEach(s=>STYLES.push({t,look,...s}));
addStyles(1,'modern',[
 {name:'White cube',wall:'white_concrete',accent:'spruce_planks',trim:'smooth_quartz',top:'light_gray_concrete',door:'dark_oak',css:['#e9edef','#8a6640']},
 {name:'Graphite',wall:'gray_concrete',accent:'birch_planks',trim:'polished_andesite',top:'light_gray_concrete',door:'birch',css:['#4a4f54','#cdbd85']},
 {name:'Timber',wall:'spruce_planks',accent:'white_concrete',trim:'smooth_quartz',top:'gray_concrete',door:'dark_oak',css:['#7d5a36','#e9edef']},
 {name:'Villa',wall:'smooth_sandstone',accent:'dark_oak_planks',trim:'smooth_quartz',top:'smooth_sandstone',door:'dark_oak',css:['#e4d9ae','#4b3019']},
 {name:'Glass tower',wall:'light_gray_concrete',accent:'cyan_terracotta',trim:'smooth_quartz',top:'gray_concrete',door:'birch',glazed:true,css:['#9dc9d8','#8e9396']},
 {name:'Brick loft',wall:'bricks',accent:'black_concrete',trim:'polished_andesite',top:'gray_concrete',door:'dark_oak',css:['#a4553f','#1c1d20']}].map(s=>({frame:s.wall,base:solid('gray_concrete'),roof:'quartz',flat:1,floor:'birch_planks',lamp:'sea_lantern',...s})));
addStyles(2,'japanese',[
 {name:'Shoji',wall:'calcite',frame:'dark_oak_log',roof:'deepslate_tile',trim:'dark_oak',door:'spruce',css:['#3c3d42','#eeeae0']},
 {name:'Cherry',wall:'cherry_planks',frame:'cherry_log',roof:'dark_prismarine',trim:'dark_oak',door:'cherry',css:['#33604f','#e5b1ac']},
 {name:'Shrine',wall:'white_concrete',frame:'mangrove_log',roof:'polished_blackstone_brick',trim:'mangrove',door:'mangrove',css:['#2d2830','#a83a32']},
 {name:'Bamboo',wall:'bamboo_planks',frame:'spruce_log',roof:'spruce',trim:'dark_oak',door:'bamboo',css:['#7b5836','#d9be62']},
 {name:'Keep',wall:'quartz_block',frame:'spruce_log',roof:'stone_brick',trim:'spruce',door:'dark_oak',css:['#8d908f','#ece5da']}].map(s=>({base:SB,floor:'birch_planks',...s})));
addStyles(3,'desert',[
 {name:'Sandstone',mix:[[.6,'smooth_sandstone'],[.85,'sandstone'],[1,'cut_sandstone']],wall:'smooth_sandstone',band:'cut_sandstone',trim:'sandstone',dome:'cyan_terracotta',css:['#3f7f86','#dccf9f']},
 {name:'White adobe',mix:solid('white_terracotta'),wall:'white_terracotta',band:'light_blue_terracotta',trim:'smooth_sandstone',dome:'light_blue_concrete',css:['#3b8fc9','#d9bba6']},
 {name:'Clay',mix:[[.8,'terracotta'],[1,'orange_terracotta']],wall:'terracotta',band:'white_terracotta',trim:'sandstone',dome:'orange_terracotta',css:['#a95a2b','#9a5f45']},
 {name:'Mud brick',mix:[[.85,'mud_bricks'],[1,'brown_terracotta']],wall:'mud_bricks',band:'terracotta',trim:'mud_brick',dome:'mud_bricks',css:['#6f5140','#8d6a50']},
 {name:'Red rock',mix:[[.7,'red_sandstone'],[1,'cut_red_sandstone']],wall:'red_sandstone',band:'yellow_terracotta',trim:'red_sandstone',dome:'yellow_terracotta',css:['#c48b2d','#b5622a']},
 {name:'Palace',mix:solid('quartz_block'),wall:'quartz_block',band:'gold_block',trim:'quartz',dome:'gold_block',css:['#f3cf46','#ece5da']}].map(s=>({frame:'stripped_spruce_log',base:s.mix,roof:s.trim,flat:1,floor:'smooth_sandstone',door:'acacia',...s})));
addStyles(4,undefined,[
 {name:'White',wall:'white_concrete',frame:'light_blue_concrete',roof:'brick',css:['#a4553f','#eef1f2']},
 {name:'Lemon',wall:'yellow_concrete',roof:'brick',css:['#a4553f','#f0b323']},
 {name:'Coral',wall:'orange_concrete',roof:'dark_prismarine',css:['#33604f','#e2701c']},
 {name:'Rose pink',wall:'pink_concrete',roof:'stone_brick',css:['#8d908f','#dd8fb0']},
 {name:'Sky',wall:'light_blue_concrete',roof:'brick',css:['#a4553f','#3c95cc']},
 {name:'Teal',wall:'cyan_concrete',roof:'acacia',css:['#a85a34','#1e7d8c']},
 {name:'Mint',wall:'lime_concrete',roof:'red_nether_brick',css:['#5e1418','#6bb02a']},
 {name:'Lilac',wall:'purple_concrete',roof:'purpur',css:['#ab7dab','#6b2ba0']}].map((s,i)=>({frame:'white_concrete',base:[[.7,'smooth_sandstone'],[1,'cut_sandstone']],trim:'quartz',door:['warped','spruce','birch','acacia'][i%4],shutter:['warped','birch','warped','cherry'][i%4],plain:1,floor:'birch_planks',...s})));
addStyles(5,'cyber',[
 {name:'Neon',wall:'black_concrete',panel:'gray_concrete',neon:'magenta',neon2:'cyan',css:['#e43fd0','#16171c']},
 {name:'Chrome',wall:'light_gray_concrete',panel:'cyan_terracotta',neon:'cyan',neon2:'white',css:['#27d5e6','#8e9396']},
 {name:'Violet',wall:'purple_terracotta',panel:'black_concrete',neon:'purple',neon2:'pink',css:['#a53df0','#4d3a49']},
 {name:'Toxic',wall:'deepslate_tiles',panel:'green_terracotta',neon:'lime',neon2:'yellow',css:['#86e02c','#37383c']},
 {name:'Rust',wall:'waxed_cut_copper',panel:'brown_terracotta',neon:'orange',neon2:'red',css:['#ff8a1f','#b8694a']}].map(s=>({frame:'polished_blackstone_bricks',base:solid('polished_blackstone_bricks'),roof:'deepslate_tile',trim:'polished_blackstone_brick',flat:1,floor:'gray_concrete',door:'warped',lamp:'pearlescent_froglight',...s})));
addStyles(6,undefined,[
 {name:'Pine hall',wall:'spruce_planks',roof:'deepslate_tile',css:['#3b3c40','#7d5a36']},
 {name:'Barn red',wall:'red_terracotta',frame:'white_concrete',roof:'dark_oak',trim:'quartz',css:['#4a2f19','#8f3d2f']},
 {name:'Turf roof',wall:'dark_oak_planks',roof:'mossy_cobblestone',css:['#64814a','#4b3019']},
 {name:'Birch lodge',wall:'birch_planks',roof:'spruce',css:['#7b5836','#c8b77a']},
 {name:'Fjord blue',wall:'light_blue_terracotta',frame:'white_concrete',roof:'deepslate_tile',trim:'quartz',css:['#3b3c40','#716d8a']},
 {name:'Frost',wall:'snow_block',roof:'dark_prismarine',css:['#335e4d','#f3f8f8']}].map(s=>({frame:'dark_oak_log',base:COB,trim:'dark_oak',door:'spruce',shutter:'dark_oak',plain:1,steep:1,snow:1,floor:'spruce_planks',...s})));
addStyles(7,'steam',[
 {name:'Foundry',wall:'bricks',metal:'waxed_cut_copper',css:['#c26c4e','#a4553f']},
 {name:'Verdigris',wall:'mud_bricks',metal:'waxed_oxidized_cut_copper',trim:'waxed_oxidized_cut_copper',css:['#4fa183','#8d6b51']},
 {name:'Ironworks',wall:'deepslate_tiles',metal:'waxed_cut_copper',css:['#c26c4e','#3b3c40']},
 {name:'Brass',wall:'brown_terracotta',metal:'gold_block',trim:'smooth_sandstone',css:['#f6d23d','#4d3324']},
 {name:'Walnut',wall:'dark_oak_planks',metal:'waxed_cut_copper',css:['#c26c4e','#4b3019']}].map(s=>({frame:'stripped_spruce_log',base:solid('polished_andesite'),trim:'waxed_cut_copper',flat:1,floor:'spruce_planks',door:'dark_oak',lamp:'shroomlight',alt:s.metal==='waxed_cut_copper'?'waxed_oxidized_cut_copper':'waxed_cut_copper',...s,roof:s.trim||'waxed_cut_copper'})));
addStyles(8,undefined,[
 {name:'Ironhold',wall:'polished_andesite',frame:'polished_blackstone_bricks',css:['#3b3c40','#8c8f8f']},
 {name:'Goldvein',wall:'deepslate_tiles',frame:'gold_block',roof:'polished_blackstone_brick',css:['#f3cf46','#3b3c40']},
 {name:'Ember',wall:'polished_blackstone_bricks',frame:'red_nether_bricks',roof:'red_nether_brick',css:['#5a1015','#36323b']},
 {name:'Runestone',wall:'stone_bricks',frame:'dark_prismarine',roof:'dark_prismarine',css:['#335e4d','#8c8f8f']},
 {name:'Copperdeep',wall:'bricks',frame:'deepslate_tiles',roof:'waxed_cut_copper',css:['#c26c4e','#a4553f']},
 {name:'Bulwark',wall:'stone_bricks',frame:'stone_bricks',base:SB,roof:'stone_brick',trim:'stone_brick',castle:true,css:['#3b3c40','#a5a7a6']}].map(s=>({base:[[.6,'deepslate_tiles'],[.85,'polished_blackstone_bricks'],[1,'polished_andesite']],roof:'deepslate_tile',trim:'polished_blackstone_brick',door:'dark_oak',shutter:'dark_oak',plain:1,floor:'polished_andesite',lamp:'shroomlight',...s})));
addStyles(9,'japanese',[
 {name:'Moonstone',wall:'calcite',roof:'prismarine_brick',css:['#63a99b','#eeeae0']},
 {name:'Leafhall',wall:'birch_planks',frame:'oak_log',roof:'waxed_oxidized_cut_copper',css:['#4fa183','#cdbd85']},
 {name:'Starlight',wall:'white_concrete',roof:'purpur',css:['#ab7dab','#e9edef']},
 {name:'Dawn',wall:'smooth_sandstone',frame:'stripped_birch_log',roof:'smooth_quartz',css:['#ece5da','#e4d9ae']},
 {name:'Twilight',wall:'light_blue_terracotta',roof:'dark_prismarine',css:['#335e4d','#716d8a']}].map(s=>({base:[[.8,'smooth_quartz'],[1,'calcite']],frame:'birch_log',trim:'birch',floor:'birch_planks',door:'birch',...s})));
Object.assign(FULL,{end_stone_brick:'end_stone_bricks'});
addStyles(10,'nether',[
 {name:'Fortress',wall:'nether_bricks',accent:'red_nether_bricks',roof:'red_nether_brick',pane:'nether_brick_fence',css:['#5a1015','#2c161a']},
 {name:'Bastion',wall:'polished_blackstone_bricks',accent:'gold_block',frame:'basalt',roof:'nether_brick',pane:'orange_stained_glass_pane',css:['#2c161a','#f3cf46']},
 {name:'Crimson',wall:'crimson_planks',accent:'nether_wart_block',frame:'crimson_stem',roof:'nether_brick',pane:'red_stained_glass_pane',floor:'crimson_planks',css:['#2c161a','#6a344b']},
 {name:'Warped',wall:'warped_planks',accent:'warped_wart_block',frame:'warped_stem',roof:'dark_prismarine',trim:'warped',door:'warped',pane:'cyan_stained_glass_pane',floor:'warped_planks',css:['#335e4d','#2b6963']},
 {name:'Quartz hall',wall:'quartz_bricks',accent:'nether_bricks',roof:'red_nether_brick',trim:'quartz',pane:'nether_brick_fence',css:['#5a1015','#ebe5dc']},
 {name:'Ember',wall:'red_nether_bricks',accent:'polished_blackstone_bricks',frame:'basalt',roof:'polished_blackstone_brick',pane:'yellow_stained_glass_pane',css:['#36323b','#5a1015']}].map(s=>({frame:'polished_basalt',steep:1,base:[[.55,'blackstone'],[1,'polished_blackstone_bricks']],trim:'nether_brick',door:'crimson',floor:'polished_blackstone_bricks',...s})));
addStyles(11,'end',[
 {name:'Purpur',wall:'purpur_block',band:'end_stone_bricks',css:['#dfe0a4','#ab7dab']},
 {name:'Pale',wall:'end_stone_bricks',band:'purpur_block',css:['#ab7dab','#dfe0a4']},
 {name:'Void',wall:'polished_blackstone_bricks',band:'purpur_block',pane:'purple_stained_glass_pane',css:['#ab7dab','#36323b']},
 {name:'Amethyst',wall:'white_concrete',band:'amethyst_block',frame:'quartz_pillar',trim:'smooth_quartz',pane:'purple_stained_glass_pane',css:['#8f6bd0','#e9edef']},
 {name:'Dusk',wall:'purple_terracotta',band:'end_stone_bricks',css:['#dfe0a4','#764656']}].map(s=>({frame:'purpur_pillar',flat:1,base:[[.6,'end_stone_bricks'],[1,'end_stone']],roof:'purpur',trim:'purpur',door:'birch',floor:'end_stone_bricks',lamp:'pearlescent_froglight',pane:'magenta_stained_glass_pane',...s})));
/* ---------- Your own styles: the shape of one that is there, with other blocks ---------- */
Object.assign(FULL,{mangrove:'mangrove_planks',crimson:'crimson_planks',warped:'warped_planks',pale_oak:'pale_oak_planks',bamboo:'bamboo_planks',polished_diorite:'polished_diorite'});
const OWN0=100, OWNMAX=80; // own styles sit at these numbers in STYLES
const OWNWOOD=['spruce','oak','birch','jungle','acacia','dark_oak','mangrove','cherry','pale_oak','bamboo','crimson','warped'];
const OWNCUBE=[...['terracotta','concrete','wool'].flatMap(k=>HUES.map(h=>h+'_'+k)),'terracotta',...OWNWOOD.map(w=>w+'_planks'),
  'cobblestone','mossy_cobblestone','stone_bricks','mossy_stone_bricks','cracked_stone_bricks','andesite','polished_andesite','polished_diorite','smooth_stone','stone','calcite','deepslate_tiles','polished_blackstone_bricks','bricks','mud_bricks','nether_bricks','red_nether_bricks','sandstone','smooth_sandstone','cut_sandstone','red_sandstone','cut_red_sandstone','quartz_block','smooth_quartz','purpur_block','prismarine_bricks','dark_prismarine','waxed_cut_copper','waxed_oxidized_cut_copper','gold_block','iron_block','amethyst_block','snow_block','hay_block','bookshelf','blackstone','quartz_bricks','netherrack','nether_wart_block','warped_wart_block','end_stone','end_stone_bricks','obsidian'].filter(n=>n!=='hay_block');
const OWNLOG=[...['spruce','oak','birch','jungle','acacia','dark_oak','mangrove','cherry','pale_oak'].map(w=>w+'_log'),'stripped_spruce_log','stripped_birch_log','quartz_pillar','crimson_stem','warped_stem','basalt','polished_basalt','purpur_pillar'];
const OWNFAMILY=['spruce','birch','acacia','dark_oak','mangrove','cherry','pale_oak','bamboo','crimson','warped','stone_brick','mossy_cobblestone','polished_andesite','polished_diorite','deepslate_tile','polished_blackstone_brick','brick','mud_brick','nether_brick','red_nether_brick','sandstone','smooth_sandstone','red_sandstone','quartz','smooth_quartz','purpur','prismarine_brick','dark_prismarine','waxed_cut_copper','waxed_oxidized_cut_copper','end_stone_brick'];
const OWNDOOR=['spruce','birch','acacia','dark_oak','mangrove','cherry','bamboo','warped','crimson'];
const OWNLIST={log:OWNLOG,cube:OWNCUBE,beam:[...OWNLOG,...OWNCUBE],family:OWNFAMILY,door:OWNDOOR,glow:HUES};
// which parts can be changed, by the shape of the house: [part, its name, the list it is picked from]
const OWNPARTS={
  plain:[['wall','Walls','cube'],['frame','Beams','beam'],['roof','Roof','family'],['trim','Edges','family'],['base','Ground floor','cube'],['floor','Floors','cube'],['door','Doors','door']],
  modern:[['wall','Walls','cube'],['accent','Second wall','cube'],['top','Roof','cube'],['trim','Edges','family'],['base','Ground floor','cube'],['floor','Floors','cube'],['door','Doors','door']],
  desert:[['wall','Walls','cube'],['band','Bands','cube'],['dome','Domes','cube'],['trim','Edges','family'],['frame','Beams','log'],['floor','Floors','cube'],['door','Doors','door']],
  end:[['wall','Walls','cube'],['band','Bands','cube'],['frame','Pillars','log'],['trim','Edges','family'],['base','Ground floor','cube'],['floor','Floors','cube'],['door','Doors','door']],
  cyber:[['wall','Walls','cube'],['panel','Panels','cube'],['neon','Neon','glow'],['neon2','Second neon','glow'],['frame','Frame','cube'],['trim','Edges','family'],['floor','Floors','cube'],['door','Doors','door']],
  steam:[['wall','Walls','cube'],['metal','Metal','cube'],['trim','Roof and edges','family'],['frame','Beams','log'],['base','Ground floor','cube'],['floor','Floors','cube'],['door','Doors','door']]};
const partsOf=s=>OWNPARTS[s.look]||OWNPARTS.plain, canCopy=s=>!!s&&!s.castle&&!s.mine;
const partNow=(s,k)=>{let v=k==='base'?s.base[0][1]:k==='floor'?s.floor||'spruce_planks':k==='door'?s.door||'spruce':s[k];return v};
const blockOfPart=(kind,v)=>kind==='family'?FULL[v]:kind==='glow'?v+'_stained_glass':kind==='door'?v+'_door':v;
const cleanName=n=>String(n||'').replace(/[;=<>&"\n\r]/g,' ').replace(/\s+/g,' ').trim().slice(0,24)||'My style';
function ownDef(like,name,change={}){ // everything a style needs to be made again: {name, like, parts}
  const s=STYLES[like];if(!canCopy(s))return null;const parts={};for(const[k,,list]of partsOf(s)){const v=change[k],now=partNow(s,k),l=OWNLIST[list];parts[k]=l.includes(v)?v:l.includes(now)?now:l[0]}return{name:cleanName(name),like,parts};
}
function ownStyle(def){
  const d=def&&ownDef(+def.like,def.name,def.parts||{});if(!d)return null;const s={...STYLES[d.like],name:d.name,mine:d},p=d.parts,same=k=>p[k]===partNow(STYLES[d.like],k);
  for(const k in p)if(k!=='base'||!same('base'))s[k]=k==='base'?[[1,p[k]]]:p[k];
  if(s.look==='modern'){s.frame=s.wall}else if(s.look==='desert'){if(!same('wall'))s.mix=s.base=[[1,p.wall]];s.roof=s.trim}else if(s.look==='steam')s.roof=s.trim;
  if(!same('door')&&s.shutter)s.shutter=['spruce','birch','acacia','dark_oak','mangrove','cherry','warped'].includes(p.door)?p.door:s.shutter;return s;
}
const ownCode=d=>'Gablewick style; name='+d.name+'; like='+d.like+Object.entries(d.parts).map(([k,v])=>'; '+k+'='+v).join('');
function readCode(t){const m={};if(!/^\s*Gablewick style\s*;/i.test(t))return null;for(const e of t.split(';').slice(1)){const i=e.indexOf('=');if(i>0)m[e.slice(0,i).trim()]=e.slice(i+1).trim()}return ownDef(+m.like,m.name,m)}
const ownAt=d=>{const c=ownCode(d);for(let i=OWN0;i<OWN0+OWNMAX;i++)if(STYLES[i]&&ownCode(STYLES[i].mine)===c)return i;return 0};
function addOwn(d,at=0){d=d&&ownDef(+d.like,d.name,d.parts||{});if(!d)return 0;if(!at){at=ownAt(d);if(at)return at;for(at=OWN0;STYLES[at];at++);if(at>=OWN0+OWNMAX)return 0}STYLES[at]=ownStyle(d);return at}
// parts of machines and hidden rooms
const PISTON=(f,out)=>B('sticky_piston',{extended:String(out),facing:f}), HEAD=f=>B('piston_head',{facing:f,short:'false',type:'sticky'});
const CHEST=f=>B('chest',{facing:f,type:'single'}),KEG=B('barrel',{facing:'up',open:'false'}),LOW=B('lantern',{hanging:'false'});
/* ---------- What a house is for ---------- */
// name, villager who works there, his block, what hangs on the bracket outside, corners downstairs and upstairs, names on the sign
const JOBS={
  tavern:{n:'Tavern',who:'Butcher',icon:'barrel',down:['counter','table','hearth','table'],up:['bed','bath','bed','shelf'],signs:['The Golden|Goose','The Sleepy|Fox','The Crooked|Mug','The Red Boar','The Last|Lantern','The Drunken|Carp','The Three|Barrels','The Lost|Pickaxe']},
  bakery:{n:'Bakery',who:'Farmer',icon:'hay_block',down:['oven','counter','sacks','table'],up:['bed','store','bath','desk'],signs:['The Warm|Crust','Flour and Fire','The Daily Loaf','Butter and Rye','Golden Crumb','The Early Oven']},
  smithy:{n:'Smithy',who:'Armourer',icon:'furnace',down:['forge','anvil','rack','grind'],up:['bed','store','rack','desk'],signs:['Hammer and|Tongs','The Hot Anvil','Iron and Son','The Black Forge','Sparks','The Last Nail']},
  library:{n:'Library',who:'Librarian',icon:'bookshelf',down:['shelf','read','shelf','shelf'],up:['shelf','shelf','desk','bed'],signs:['Town Library','The Quiet|Page','Ink and Dust','The Open Book','The Long Shelf','House of Maps|and Tales']},
  shop:{n:'Shop',who:'Fisherman',icon:'barrel',down:['counter','goods','store','goods'],up:['bed','store','bath','desk'],signs:['General Store','Odds and Ends','The Full|Basket','This and That','The Copper|Coin','Everything|but Creepers']},
  butcher:{n:'Butcher',who:'Butcher',icon:'red_wool',down:['smoke','counter','rack','store'],up:['bed','store','bath','table'],signs:['The Good Cut','Hook and|Cleaver','Prime Pork','Smoke and Salt','The Fat Hen']},
  tailor:{n:'Tailor',who:'Shepherd',icon:'white_wool',down:['loom','cloth','table','cloth'],up:['bed','cloth','bath','desk'],signs:['Needle and|Thread','The Fine|Stitch','Wool and|Wonder','The Blue|Button','Warm Coats']},
  bowyer:{n:'Bowyer',who:'Fletcher',icon:'hay_block',down:['bows','target','counter','store'],up:['bed','store','rack','desk'],signs:['The Straight|Arrow','Bow and String','Twang','The Feathered|Shaft','Bullseye']},
  mapmaker:{n:'Mapmaker',who:'Cartographer',icon:'bookshelf',down:['maps','desk','shelf','chest'],up:['bed','shelf','desk','table'],signs:['Here Be|Dragons','The Fourth|Corner','North and Away','The Lost|Compass','Far Lands']},
  mason:{n:'Mason',who:'Mason',icon:'stone_bricks',down:['saw','stones','store','stones'],up:['bed','store','bath','desk'],signs:['Brick by Brick','The Cornerstone','Stone and|Chisel','Solid Work','The Flat Slab']},
  healer:{n:'Healer',who:'Cleric',icon:'red_wool',down:['brew','bed','herbs','shelf'],up:['bed','herbs','bed','bath'],signs:['The Kind Hand','Roots and|Potions','The Green|Bottle','Feel Better','The Mended|Heart']},
  school:{n:'School',who:'Librarian',icon:'bookshelf',down:['read','bench','shelf','bench'],up:['shelf','bench','desk','bed'],signs:['Village School','The Bell Rings|at Eight','Slate and|Chalk','Little Owls','The Old|Schoolhouse']}};
const JOBKEYS=Object.keys(JOBS), SIGNWOOD=['spruce','birch','dark_oak','acacia','birch','dark_oak','spruce','dark_oak','dark_oak','birch','dark_oak','birch'];
const GATEWOOD=['spruce','birch','mangrove','acacia','birch','dark_oak','spruce','dark_oak','dark_oak','birch','crimson','birch'];
// one name for one house: q is any of its rooms
const signOf=q=>{if(q&&q.item)return goodSign(q.item.text)?q.item.text:null;const j=JOBS[q&&q.job];if(!j)return null;return j.signs[Math.floor(rnd(q.l.length*7+q.x,3,q.z,640)*j.signs.length)%j.signs.length].split('|')};

/* ---------- How things grow old ----------
   0 new, 1 old, 2 overgrown, 3 in ruins. For each block: [what it turns into when it wears, what it turns into under moss] */
const AGES=['New','Old','Wild','Ruin'], MOSS='mossy_cobblestone';
const WEAR={stone_bricks:['cracked_stone_bricks','mossy_stone_bricks'],cracked_stone_bricks:[0,'mossy_stone_bricks'],cobblestone:['andesite',MOSS],andesite:['cobblestone',MOSS],polished_andesite:['andesite',MOSS],smooth_stone:['andesite',MOSS],bricks:[0,MOSS],
  quartz_block:['calcite',MOSS],smooth_quartz:['calcite',MOSS],calcite:['polished_diorite',MOSS],polished_diorite:['calcite',MOSS],white_concrete:['calcite',MOSS],light_gray_concrete:['andesite',MOSS],gray_concrete:['cyan_terracotta',MOSS],black_concrete:['gray_concrete',MOSS],
  smooth_sandstone:['sandstone',0],cut_sandstone:['sandstone',0],sandstone:['smooth_sandstone',0],red_sandstone:['cut_red_sandstone',0],mud_bricks:['brown_terracotta',MOSS],
  deepslate_tiles:['cracked_deepslate_tiles',MOSS],polished_blackstone_bricks:['cracked_polished_blackstone_bricks',MOSS],nether_bricks:['cracked_nether_bricks',MOSS],blackstone:['cobblestone',MOSS],quartz_bricks:['quartz_block',MOSS],end_stone_bricks:['end_stone',MOSS],purpur_block:[0,MOSS],red_nether_bricks:['nether_bricks',MOSS],prismarine_bricks:['prismarine',MOSS],dark_prismarine:['prismarine_bricks',MOSS],
  waxed_cut_copper:['waxed_exposed_cut_copper','waxed_weathered_cut_copper'],
  spruce_planks:['dark_oak_planks',0],dark_oak_planks:['spruce_planks',0],birch_planks:['oak_planks',0],oak_planks:['spruce_planks',0],acacia_planks:['spruce_planks',0],mangrove_planks:['spruce_planks',0],cherry_planks:['birch_planks',0],bamboo_planks:['birch_planks',0],pale_oak_planks:['birch_planks',0]};
const WEARFAMILY={stone_brick:[0,'mossy_stone_brick'],cobblestone:[0,'mossy_cobblestone'],waxed_cut_copper:['waxed_exposed_cut_copper','waxed_weathered_cut_copper'],spruce:['dark_oak','mossy_cobblestone'],dark_oak:['spruce','mossy_cobblestone'],birch:['oak','mossy_cobblestone'],
  brick:[0,'mossy_cobblestone'],nether_brick:['dark_oak','mossy_cobblestone'],deepslate_tile:[0,'mossy_cobblestone'],polished_blackstone_brick:[0,'mossy_cobblestone'],polished_andesite:[0,'mossy_cobblestone'],prismarine_brick:[0,'mossy_cobblestone'],dark_prismarine:[0,'mossy_cobblestone'],purpur:[0,'mossy_cobblestone'],end_stone_brick:[0,'mossy_cobblestone'],red_nether_brick:['nether_brick','mossy_cobblestone'],smooth_quartz:[0,'mossy_cobblestone'],quartz:[0,'mossy_cobblestone'],smooth_sandstone:['sandstone',0],sandstone:['smooth_sandstone',0],mud_brick:[0,'mossy_cobblestone']};
const wearL=[], wearOf=id=>wearL[id]??(wearL[id]=(b=>{
  const keep=n=>{if(!n)return 0;const p={};for(const k of KEEP[propKind(n)]||[])if(b.p[k]!==undefined)p[k]=b.p[k];return B(n,p)};
  let w=WEAR[b.name];if(w)return[keep(w[0]),keep(w[1])];const m=/^(.+)_(stairs|slab|wall)$/.exec(b.name);
  if(m){w=WEARFAMILY[m[1]];if(!w)return[0,0];if(m[2]==='wall')return[0,/^(stone_brick|cobblestone)$/.test(m[1])?B('mossy_'+m[1]+'_wall'):0];return[keep(w[0]&&w[0]+'_'+m[2]),keep(w[1]&&w[1]+'_'+m[2])]}
  if(/_concrete$/.test(b.name))return[B(b.name.replace('concrete','terracotta')),B(MOSS)];return[0,0]})(REG[id]));

/* ---------- Town walls: the look of each theme ----------
   base: the lowest rows, m: the wall, band: a stripe below the walk, par: parapet, trim: stairs and slabs, sq: square towers, roof: top of a corner tower */
const WALLS=[
  {base:COB,m:SB,walk:'stone_bricks',par:'stone_bricks',trim:'stone_brick',rail:'cobblestone_wall',floor:'spruce_planks',door:'spruce',sq:1,roof:'pyr',rm:'dark_oak',flag:'red_wool'},
  {base:[[1,'gray_concrete']],m:[[1,'white_concrete']],band:'light_blue_stained_glass',walk:'smooth_stone',par:'smooth_quartz',trim:'smooth_quartz',rail:'iron_bars',floor:'birch_planks',door:'birch',sq:1,plain:1,roof:'flat',lamp:'sea_lantern',flag:'light_blue_concrete'},
  {base:SB,high:3,m:[[1,'calcite']],band:'dark_oak_planks',walk:'spruce_planks',par:'calcite',cap:'deepslate_tile',trim:'dark_oak',rail:'dark_oak_fence',floor:'spruce_planks',door:'mangrove',sq:1,plain:1,roof:'pyr',rm:'deepslate_tile',wide:1,flag:'red_wool'},
  {base:[[1,'cut_sandstone']],m:[[.6,'smooth_sandstone'],[.85,'sandstone'],[1,'cut_sandstone']],band:'orange_terracotta',walk:'smooth_sandstone',par:'smooth_sandstone',trim:'sandstone',rail:'sandstone_wall',floor:'acacia_planks',door:'acacia',roof:'dome',rm:'orange_terracotta',flag:'orange_wool'},
  {base:[[1,'smooth_sandstone']],m:[[1,'white_concrete']],band:'light_blue_concrete',walk:'smooth_sandstone',par:'white_concrete',trim:'quartz',rail:'diorite_wall',floor:'birch_planks',door:'warped',roof:'cone',rm:'bricks',flag:'light_blue_wool'},
  {base:[[1,'polished_blackstone_bricks']],m:[[.8,'gray_concrete'],[1,'deepslate_tiles']],band:'magenta_concrete',walk:'gray_concrete',par:'black_concrete',trim:'polished_blackstone_brick',rail:'iron_bars',floor:'gray_concrete',door:'warped',sq:1,plain:1,roof:'flat',lamp:'pearlescent_froglight',flag:'magenta_stained_glass'},
  {base:COB,m:[[1,'dirt']],logs:'spruce_log',walk:'spruce_planks',par:'spruce_planks',trim:'spruce',rail:'spruce_fence',floor:'spruce_planks',door:'spruce',sq:1,roof:'pyr',rm:'dark_oak',flag:'light_blue_wool'},
  {base:[[1,'polished_andesite']],m:[[1,'bricks']],band:'waxed_oxidized_cut_copper',walk:'polished_andesite',par:'bricks',trim:'polished_andesite',rail:'iron_bars',floor:'spruce_planks',door:'dark_oak',roof:'dome',rm:'waxed_oxidized_cut_copper',flag:'brown_wool'},
  {base:[[1,'polished_blackstone_bricks']],m:[[.8,'deepslate_tiles'],[1,'polished_andesite']],band:'polished_andesite',walk:'polished_andesite',par:'deepslate_tiles',trim:'polished_blackstone_brick',rail:'deepslate_tile_wall',floor:'dark_oak_planks',door:'dark_oak',sq:1,roof:'battle',flag:'orange_wool'},
  {base:[[1,'smooth_quartz']],m:[[1,'calcite']],band:'prismarine_bricks',walk:'smooth_quartz',par:'calcite',trim:'prismarine_brick',rail:'diorite_wall',floor:'birch_planks',door:'birch',roof:'cone',tall:1,rm:'prismarine_bricks',flag:'cyan_wool'},
  {base:[[1,'blackstone']],high:3,m:[[.8,'nether_bricks'],[1,'red_nether_bricks']],band:'polished_blackstone_bricks',walk:'polished_blackstone_bricks',par:'nether_bricks',trim:'nether_brick',rail:'nether_brick_fence',floor:'crimson_planks',door:'crimson',sq:1,roof:'pyr',rm:'red_nether_brick',flag:'orange_wool'},
  {base:[[1,'end_stone']],m:[[1,'end_stone_bricks']],band:'purpur_block',walk:'purpur_block',par:'end_stone_bricks',trim:'purpur',rail:'end_stone_brick_wall',floor:'purpur_block',door:'birch',roof:'cone',tall:1,rm:'purpur_block',flag:'magenta_wool'}];
const WALLHW=[1,2,2], WALLH=[5,7,10], TOWERR=[2,3,4]; // half the thickness, height of the walk, and reach of a tower
/* where a wall runs: every column near its line, t = how far along, d = how far to the side (outwards when it closes a ring) */
function wallLine(it){
  const p=it.pts,seg=[];let L=0,A=0;for(let i=0;i<p.length-(it.c?0:1);i++){const[a,b]=p[i],[c,d]=p[(i+1)%p.length],l=Math.hypot(c-a,d-b);A+=a*d-c*b;if(l<.01)continue;seg.push({a,b,u:(c-a)/l,w:(d-b)/l,l,t:L});L+=l}
  const N=it.c?Math.round(L):Math.floor(L+.01)+1,k=it.c?N/L:1,flip=it.c&&A>0?-1:1,cols=new Map(),R=WALLHW[it.s]+2.4;
  const near=(x,z,all)=>{let best=null;for(let n=0;n<seg.length;n++){const g=seg[n],r=(x-g.a)*g.u+(z-g.b)*g.w;if(!all&&!it.c&&(n===0&&r<-.5||n===seg.length-1&&r>g.l+.5))continue;const t=Math.max(0,Math.min(g.l,r)),dx=x-g.a-g.u*t,dz=z-g.b-g.w*t,d=Math.hypot(dx,dz);if(!best||d<best.D-1e-6)best={x,z,D:d,t:(g.t+t)*k,d:(Math.sign(Math.round((dx*-g.w+dz*g.u)*1e6))||1)*flip*d,g}}
    if(best)best.i=it.c?Math.round(best.t)%N:Math.min(N-1,Math.round(best.t));return best};
  for(const g of seg){const x0=Math.min(g.a,g.a+g.u*g.l),x1=Math.max(g.a,g.a+g.u*g.l),z0=Math.min(g.b,g.b+g.w*g.l),z1=Math.max(g.b,g.b+g.w*g.l);
    for(let x=Math.floor(x0-R);x<=x1+R;x++)for(let z=Math.floor(z0-R);z<=z1+R;z++){if(Math.abs((x-g.a)*-g.w+(z-g.b)*g.u)>R)continue;const key=x+','+z;if(cols.has(key))continue;const n=near(x,z);if(n&&n.D<=R)cols.set(key,n)}}
  const corners=[];p.forEach(([x,z],i)=>{if(!it.c&&(i===0||i===p.length-1)){corners.push({x,z,i:i?N-1:0});return}const e=seg.findIndex(g=>g.a===x&&g.b===z),q=seg[e],r=seg[(e+seg.length-1)%seg.length];if(q&&q.u*r.u+q.w*r.w<.88)corners.push({x,z,i:Math.round(q.t*k)%N})});
  const point=i=>{const t=i/k;let g=seg[seg.length-1];for(const s of seg)if(t<s.t+s.l+1e-6){g=s;break}const e=Math.min(g.l,t-g.t);return[Math.round(g.a+g.u*e),Math.round(g.b+g.w*e),g]};
  return{N,cols,corners,point,near:(x,z)=>near(x,z,true),L};
}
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
/* ---------- Natural land, and shapes that are chosen by hand ---------- */
const WILDS=['','Forest','Birch wood','Flower meadow','Desert','Snowy forest','Swamp','Beach','Jungle','Savanna','Stony hills'];
// town.wild holds what was painted, 0 for ground that was cleared; town.land fills a whole stretch round a new place
function wildOf(town,x,z){const v=town.wild.get(x+','+z);if(v!==undefined)return v;const L=town.land;if(!L)return 0;const a=(x-L.x)/L.r,b=(z-L.z)/L.r,d=Math.hypot(a,b);return d<.86||d<1&&d+rnd(x>>2,3,z>>2,620)*.14<1?L.k:0}
/* The shape of a room, as a few words: r round, h hipped roof, f flat roof, ax az which way the ridge runs,
   b0 to b3 a balcony on that side, w0 to w3 a bay window, c0 to c3 a chimney in that corner, p no chimney of its own,
   j0 to j3 an upper floor that sticks out, g0 to g3 a wing against the ground floor, tx tz a passage right through, u0 to u3 a small tower on a corner, y0 to y3 a garden, m0 to m3 a mill wheel, sc sk a curved or half-hipped roof, dp dr plain or rich detail */
const FORMWORD=/^(r|h|f|ax|az|p|tx|tz|dp|dr|sc|sk|[bwcjguym][0-3])$/, formMemo=new Map(), newForm=()=>({round:false,roof:'',b:new Set(),w:new Set(),c:new Set(),j:new Set(),g:new Set(),u:new Set(),y:new Set(),m:new Set(),t:'',d:'',s:'',p:false}), PLAINFORM=newForm();
function formOf(s){if(!s)return PLAINFORM;let f=formMemo.get(s);if(!f){f=newForm();for(const e of s.split(' ')){if(e==='r')f.round=true;else if(e==='p')f.p=true;else if(e==='h'||e==='f')f.roof=e;else if(e[0]==='a')f.roof=e[1];else if(e[0]==='t')f.t=e[1];else if(e[0]==='d')f.d=e[1];else if(e[0]==='s')f.s=e[1];else f[e[0]].add(+e[1])}formMemo.set(s,f)}return f}
const goodForm=s=>typeof s==='string'&&s.length>0&&s.length<120&&s.split(' ').every(e=>FORMWORD.test(e));
const formText=f=>[f.round?'r':'',f.roof==='x'||f.roof==='z'?'a'+f.roof:f.roof,...['b','w','c','j','g','u','y','m'].flatMap(k=>[...f[k]].sort().map(n=>k+n)),f.t?'t'+f.t:'',f.d?'d'+f.d:'',f.s?'s'+f.s:'',f.p?'p':''].filter(Boolean).join(' ');
const copyForm=f=>({round:f.round,roof:f.roof,b:new Set(f.b),w:new Set(f.w),c:new Set(f.c),j:new Set(f.j),g:new Set(f.g),u:new Set(f.u),y:new Set(f.y),m:new Set(f.m),s:f.s,t:f.t,d:f.d,p:f.p});
function turnForm(s){ // a quarter turn, like the building it belongs to
  if(!s)return s;const f=copyForm(formOf(s)),up=l=>new Set([...l].map(d=>(d+1)&3));f.b=up(f.b);f.w=up(f.w);f.j=up(f.j);f.g=up(f.g);f.y=up(f.y);f.m=up(f.m);f.t=f.t==='x'?'z':f.t==='z'?'x':'';f.roof=f.roof==='x'?'z':f.roof==='z'?'x':f.roof;f.c=new Set([...f.c].map(n=>[1,3,0,2][n]));f.u=new Set([...f.u].map(n=>[1,3,0,2][n]));return formText(f);
}
const ROADSLAB=['cobblestone','polished_andesite','stone_brick','smooth_sandstone','stone_brick','polished_blackstone_brick','cobblestone','brick','polished_andesite','smooth_quartz','polished_blackstone_brick','end_stone_brick'];
// names for streets, put together by where the sign stands
const STREETA=['Baker','Mill','Copper','Lantern','Willow','Market','Bridge','Fox','Anvil','Harbour','Cooper','Rose','Well','Tanner','Church','Candle','Barley','Raven','Orchard','Weaver','Chapel','Garden','Saddle','Kettle'], STREETB=['Street','Lane','Road','Row','Way','Hill','Walk','Gate'];
const streetName=(x,z)=>[STREETA[Math.floor(rnd(x,1,z,621)*STREETA.length)],STREETB[Math.floor(rnd(x,2,z,621)*STREETB.length)]];
const goodSign=t=>Array.isArray(t)&&t.length>0&&t.length<5&&t.every(s=>typeof s==='string'&&s.length<16);
// round rooms, by size: the corner columns that go, the ones that close the wall again, and the edge of a flat roof
const CUT={5:[[0,0]],7:[[0,0],[1,0],[0,1]],9:[[0,0],[1,0],[0,1],[2,0],[0,2],[1,1]]}, FILL={5:[],7:[[1,1]],9:[[2,1],[1,2]]}, RIM={5:[[0,0]],7:[[1,0],[0,1]],9:[[2,0],[1,1],[0,2]]};
// what landmarks are trimmed with: hoods, corner posts, plants along the foot
const MARKLOOK={chapel:['stone_brick','stone_bricks',1,1],barn:['dark_oak','dark_oak_log',1],clockhall:['waxed_cut_copper','polished_andesite',0],factory:['waxed_cut_copper','bricks',0],stave:['dark_oak','dark_oak_log',1],teahouse:['dark_oak','dark_oak_log',1],
    station:['spruce','spruce_log',1],lighthouse:['stone_brick','stone_bricks',1],wizard:['stone_brick','cobblestone',1],abbey:['stone_brick','stone_bricks',1,1],granary:['spruce','spruce_log',1],belfry:['stone_brick','stone_bricks',1],windmill:['spruce','cobblestone',1],watermill:['spruce','cobblestone',1]};
const DETAILS=['Plain','Normal','Rich'];
// ---- looks for rivers and lakes. town.banks "x,z" -> look, for the water itself and for the ground beside it
const RIVERS=[null,
  {n:'Meadow',soil:[[.14,'sand'],[.24,'gravel'],[1,'grass_block']],bed:[[.5,'gravel'],[.8,'sand'],[1,'clay']],rock:['stone','andesite','cobblestone'],r:.3,lily:.05,weed:.13,cane:.16,fl:.17,fern:.12,bush:.12},
  {n:'Forest',soil:[[.3,'coarse_dirt'],[.55,'moss_block'],[1,'grass_block']],bed:[[.4,'gravel'],[.7,'coarse_dirt'],[1,'clay']],rock:['mossy_cobblestone','cobblestone','stone'],r:.45,lily:.08,weed:.16,cane:.06,fl:.05,fern:.3,bush:.34,log:1},
  {n:'Rocky brook',soil:[[.34,'gravel'],[.58,'stone'],[.74,'andesite'],[.84,'cobblestone'],[1,'grass_block']],bed:[[.45,'gravel'],[.7,'stone'],[.88,'cobblestone'],[1,'andesite']],rock:['stone','andesite','cobblestone','mossy_cobblestone'],r:.95,lily:0,weed:.05,cane:0,fl:.03,fern:.1,bush:.08,inRock:.8},
  {n:'Sandy',soil:[[.82,'sand'],[.93,'gravel'],[1,'grass_block']],bed:[[.85,'sand'],[1,'gravel']],rock:['sandstone','smooth_sandstone'],r:.25,lily:0,weed:.1,cane:.4,fl:0,fern:.03,bush:.05,palm:1},
  {n:'Swamp',soil:[[.36,'moss_block'],[.6,'coarse_dirt'],[.72,'clay'],[1,'grass_block']],bed:[[.6,'clay'],[1,'coarse_dirt']],rock:['mossy_cobblestone'],r:.2,lily:.2,weed:.35,cane:.22,fl:.02,fern:.3,bush:.22,log:1},
  {n:'Snowy',soil:[[.5,'snow_block'],[.66,'gravel'],[.8,'stone'],[1,'snow_block']],bed:[[.6,'gravel'],[1,'stone']],rock:['stone','andesite','packed_ice'],r:.5,lily:0,weed:0,cane:0,fl:0,fern:0,bush:.05,leaf:'spruce',ice:.42},
  {n:'Jungle',soil:[[.5,'moss_block'],[.65,'coarse_dirt'],[1,'grass_block']],bed:[[.5,'clay'],[.8,'gravel'],[1,'moss_block']],rock:['mossy_cobblestone','mossy_stone_bricks'],r:.35,lily:.22,weed:.3,cane:.12,fl:.08,fern:.4,bush:.4,leaf:'jungle',bamboo:.12},
  {n:'Japanese garden',soil:[[.42,'moss_block'],[.62,'gravel'],[1,'grass_block']],bed:[[.7,'gravel'],[1,'stone']],rock:['stone','andesite','mossy_cobblestone'],r:.7,lily:.1,weed:.05,cane:0,fl:.08,fern:.12,bush:.2,leaf:'cherry',bamboo:.05,step:1},
  {n:'Coral lagoon',soil:[[.9,'sand'],[1,'gravel']],bed:[[.6,'sand'],[.7,'prismarine'],[.78,'tube_coral_block'],[.86,'brain_coral_block'],[.94,'fire_coral_block'],[1,'horn_coral_block']],rock:['prismarine','sandstone'],r:.3,lily:0,weed:.4,cane:.05,fl:0,fern:.03,bush:.04,palm:1},
  {n:'Canal',wall:['stone_bricks','stone_brick'],bed:[[.7,'stone_bricks'],[1,'andesite']],lamp:'lantern',lily:0,weed:0},
  {n:'Old canal',wall:['mossy_stone_bricks','mossy_stone_brick'],mixed:1,bed:[[.4,'mossy_cobblestone'],[.8,'gravel'],[1,'clay']],lily:.12,weed:.22,fern:.2,bush:.12}];
// ---- looks for mountains. They share town.banks with the rivers: 100 and up is rock
const CRAGS=[null,
  {n:'Alpine',shape:'peak',rock:[[.55,'stone'],[.8,'andesite'],[1,'cobblestone']],top:'grass_block',steep:3,snow:.4,tree:'pine',grow:.5,plant:.1,scree:'gravel'},
  {n:'Rocky cliffs',shape:'cliff',rock:[[.5,'stone'],[.75,'andesite'],[.93,'cobblestone'],[1,'mossy_cobblestone']],top:'grass_block',steep:2,tree:'tree',grow:.28,plant:.12,scree:'gravel'},
  {n:'Green hills',shape:'hill',rock:[[.7,'dirt'],[1,'coarse_dirt']],top:'grass_block',steep:5,tree:'tree',grow:.32,plant:.2,flower:1},
  {n:'Snowy peaks',shape:'peak',rock:[[.6,'stone'],[.85,'andesite'],[1,'packed_ice']],top:'snow_block',steep:3,snow:.12,tree:'pine',grow:.2,plant:0,scree:'snow_block'},
  {n:'Mesa',shape:'mesa',bands:['terracotta','orange_terracotta','terracotta','yellow_terracotta','brown_terracotta','orange_terracotta','red_terracotta','white_terracotta','terracotta','light_gray_terracotta','orange_terracotta'],top:'red_sand',steep:2,plant:0,cactus:.05,scree:'red_sand'},
  {n:'Desert rock',shape:'mesa',bands:['sandstone','sandstone','smooth_sandstone','sandstone','cut_sandstone','sandstone','sandstone','smooth_sandstone'],top:'sand',steep:2,plant:0,cactus:.06,scree:'sand'},
  {n:'Volcano',shape:'peak',rock:[[.45,'blackstone'],[.75,'basalt'],[1,'smooth_basalt']],top:'blackstone',steep:2,plant:0,crater:1,scree:'basalt'},
  {n:'Jungle rocks',shape:'spire',rock:[[.35,'stone'],[.6,'mossy_cobblestone'],[.8,'andesite'],[1,'mossy_stone_bricks']],top:'moss_block',steep:3,tree:'tree',grow:.45,plant:.35,vine:.1,scree:'moss_block'},
  {n:'White cliffs',shape:'cliff',rock:[[.6,'calcite'],[.85,'polished_diorite'],[1,'white_terracotta']],top:'grass_block',steep:2,tree:'tree',grow:.12,plant:.16,flower:1,scree:'gravel'},
  {n:'Dark spires',shape:'spire',rock:[[.55,'deepslate_tiles'],[.8,'cobbled_deepslate'],[1,'blackstone']],top:'coarse_dirt',steep:2,tree:'pine',grow:.14,plant:.04,scree:'gravel'}];
/* ---------- 3. The town and its generator ----------
   town.lats   grids of rooms; each has a size (0 small, 1 medium, 2 large) and an origin in blocks
   town.cells  "grid:x,y,z" -> style number
   town.paths  "x,z" -> path type       town.lines  "x,z" -> type + 16*size (hedge, fence, wall)
   town.height "x,z" -> height of the hill there      water is path type 4
   town.rock   "x,z" -> lo+100*hi: a cave, with rock from lo up to hi over a floor at town.height
                         -lo: a sky island, with rock from lo up to town.height and air below
   town.sea    "x,z" -> level+100*lo: deep water from lo (or the ground) up to level, over whatever stands there
   town.world  the player's own land, read from a schematic: heights, water and top blocks as they were (see export-land)
   town.lights "x,z" -> lanterns against mobs, such as "3h 0p": height, then h hanging, s standing, p on a post
   town.jobs   room -> trade, such as 'bakery'           town.age  room -> 1 old, 2 overgrown, 3 in ruins
   town.items  stairs, bridges and decorations, in block coordinates                              */
const WS=480, TOP=96, YB=5, HMAX=72; // YB: layers kept below the meadow, for lakes and piles
const newTown=()=>({lats:{s0:{s:0,ox:0,oy:0,oz:0},s1:{s:1,ox:0,oy:0,oz:0},s2:{s:2,ox:0,oy:0,oz:0}},cells:new Map(),paths:new Map(),lines:new Map(),height:new Map(),rock:new Map(),sea:new Map(),lights:new Map(),jobs:new Map(),age:new Map(),rooms:new Map(),edits:new Map(),forms:new Map(),wild:new Map(),banks:new Map(),land:null,items:[],world:null,season:'',selflit:false});
const DX=WS+2*P, DZ=DX, DY=YB+TOP+32, VOL=DX*DY*DZ;
const ix=(x,y,z)=>x+P+DX*(z+P+DZ*(y+YB)), inb=(x,y,z)=>x>=-P&&z>=-P&&x<DX-P&&z<DZ-P&&y>=-YB&&y<DY-YB;
const LEAF=n=>B((n||'oak')+'_leaves',{persistent:'true'});
let BUF=null; const NONE=65535, CH=24, CN=WS/CH, chunkOf=(x,z)=>Math.max(0,Math.min(CN-1,Math.floor(x/CH)))+CN*Math.max(0,Math.min(CN-1,Math.floor(z/CH)));
const LAYER=(WS+2*P)*(WS+2*P), CHUNKS=new Uint16Array(LAYER);for(let i=0;i<LAYER;i++)CHUNKS[i]=chunkOf(i%(WS+2*P)-P,Math.floor(i/(WS+2*P))-P); // block column -> square of land
const THEMED=new Set('sorter wheatfarm hiddenstairs carttower pool sunbed streetlight car sculpture hedge torii toro koi zen bamboo bonsai palm cactus tent oasis rug obelisk umbrella lighthouse icecream surf neonsign hologram vending hovercar noodles pylon runestone firepit dryrack snowman sled longship gears boiler steamlamp pipes engine barn chapel greenhouse teahouse pyramid ferris reactor stave factory airdock clockpost crane tesla clockhall anvil dwarf brazier crystal minecart kegs pillar bones minehead greatforge greatgate dragon moonwell mushroom glowtree leafarch greattree wizard portal bellpost abbey garth galleon wreck skullrock cannon treasure ruin temple kelp coral seadome carousel coaster droptower circus parkgate balloon station vines winepress arena camel rink leverbridge library pen coop canefarm smelter netherportal lavapool fungus basaltcol firekeep voidtree endrocks endspire wartbed soulfire endlamp'.split(' '));
const FARMS=new Set(['pen','coop','canefarm','smelter','sorter','wheatfarm','hiddenstairs','carttower']);
const FANTASY=new Set('anvil dwarf brazier crystal minecart kegs pillar bones minehead greatforge greatgate dragon moonwell mushroom glowtree leafarch greattree wizard portal bellpost abbey garth galleon wreck skullrock cannon treasure ruin temple kelp coral seadome carousel coaster droptower circus parkgate balloon station vines winepress arena camel rink leverbridge library netherportal lavapool fungus basaltcol firekeep voidtree endrocks endspire wartbed soulfire endlamp'.split(' '));
const NORTH=new Set('runestone firepit dryrack snowman sled longship gears boiler steamlamp pipes engine barn chapel greenhouse teahouse pyramid ferris reactor stave factory airdock clockpost crane tesla clockhall'.split(' '));
const parseKey=k=>{const i=k.indexOf(':'),a=k.slice(i+1).split(',');return[k.slice(0,i),+a[0],+a[1],+a[2]]};
const boxOf=(L,x,y,z)=>{const {S,H}=SIZES[L.s];return{X:L.ox+x*S,Y:L.oy+y*H,Z:L.oz+z*S,S,H}};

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
function generate(town,opt,prev,area){ // area: only this rectangle is built again, the rest of prev stays
  if(!BUF)BUF={vox:new Uint16Array(VOL),own:new Uint16Array(VOL).fill(NONE),occ:new Uint16Array(VOL),tc:Array.from({length:CN*CN},()=>[])};
  const {vox,own,occ,tc}=BUF, part=!!area, GR=0, touched=[], xz=i=>[i%DX-P,Math.floor(i/DX)%DZ-P];
  // rx: where blocks may be written. ix0: where the new blocks are kept; between the two the old ones come back
  const [rx0,rz0,rx1,rz1]=part?area.outer:[-P,-P,DX-P-1,DZ-P-1], [kx0,kz0,kx1,kz1]=part?area.inner:[-P,-P,DX-P-1,DZ-P-1], ring=[];
  const inR=(x,z)=>x>=rx0&&x<=rx1&&z>=rz0&&z<=rz1, kept=(x,z)=>x>=kx0&&x<=kx1&&z>=kz0&&z<=kz1;
  if(!part)for(const l of tc){for(const i of l){vox[i]=0;own[i]=NONE;occ[i]=0}l.length=0}
  else for(let cz=Math.floor(Math.max(0,rz0)/CH);cz<=Math.min(CN-1,Math.floor(rz1/CH));cz++)for(let cx=Math.floor(Math.max(0,rx0)/CH);cx<=Math.min(CN-1,Math.floor(rx1/CH));cx++){
    const l=tc[cx+CN*cz];let n=0;for(let j=0;j<l.length;j++){const i=l[j],x=i%DX-P,z=Math.floor(i/DX)%DZ-P;if(!inR(x,z)){l[n++]=i;continue}if(!kept(x,z))ring.push(i,vox[i],own[i],occ[i]);vox[i]=0;own[i]=NONE;occ[i]=0}l.length=n}
  const ents=part?prev.ents:[{key:'none'}], ids=part?prev.ids:new Map(), idOf=(key,e)=>{let o=ids.get(key);if(o===undefined){o=ents.length;ids.set(key,o);ents.push(e)}else ents[o]=e;return o};
  if(!part)for(let i=0;i<CN*CN;i++)ents.push({key:'land'+i,ground:true});
  const land=(x,z)=>1+chunkOf(x,z);
  // terrain: height of the ground surface, and which columns are water
  const HT=part?prev.HT:new Int8Array(WS*WS), WET=part?prev.WET:new Uint8Array(WS*WS), num=k=>{const i=k.indexOf(',');return[+k.slice(0,i),+k.slice(i+1)]};
  if(!part){for(const[k,h]of town.height){const[x,z]=num(k);HT[x+WS*z]=h}
    for(const[k,t]of town.paths)if(t===4){const[x,z]=num(k);WET[x+WS*z]=1}}
  const near=(m,r)=>{if(!part)return m;const l=[];for(let z=Math.max(0,rz0-r);z<=Math.min(WS-1,rz1+r);z++)for(let x=Math.max(0,rx0-r);x<=Math.min(WS-1,rx1+r);x++){const k=x+','+z,v=m.get(k);if(v!==undefined)l.push([k,v])}return l};
  const paths=near(town.paths,4), lines=near(town.lines,0), items=part?area.items:town.items;
  const ht=(x,z)=>x<0||z<0||x>=WS||z>=WS?0:HT[x+WS*z], wet=(x,z)=>x<0||z<0||x>=WS||z>=WS?0:WET[x+WS*z];
  let SK=0; // the theme being drawn: swaps every block an item uses
  const skin=th=>{SK=th||0};
  const get=(x,y,z)=>inb(x,y,z)?vox[ix(x,y,z)]:0, kindAt=(x,y,z)=>REG[get(x,y,z)].kind;
  const set=(x,y,z,id,o)=>{if(!inb(x,y,z)||!inR(x,z))return;const i=ix(x,y,z);if(own[i]===NONE)touched.push(i);vox[i]=SK?skinned(id,SK):id;own[i]=o||1+CHUNKS[i%LAYER]};
  const cellAt=(x,y,z)=>inb(x,y,z)?occ[ix(x,y,z)]:0;           // entity number of the room holding this block
  const add=(x,y,z,id,o)=>{if(inb(x,y,z)&&!vox[ix(x,y,z)]&&!cellAt(x,y,z))set(x,y,z,id,o)};
  const over=(x,y,z,id,o)=>{if(y>=-YB&&!cellAt(x,y,z))set(x,y,z,id,o)}; // replaces outdoor details, never rooms
  const mix=(t,x,y,z)=>{let r=rnd(x,y,z,9);if(y-ht(x,z)<3)r=1-(1-r)*(y-ht(x,z)<1?.5:.75);return B(t.find(m=>r<=m[0])[1])};
  const worn=(m,x,y,z)=>{const w=WORN[m];if(!w)return m;const c=rnd(x>>1,y,z>>1,13);let s=0;for(const[n,p]of w){s+=p*1.5;if(c<s)return rnd(x,y,z,14)<.67?n:m}return m}; // patches along the courses, not single specks

  const inWorld=(x,z)=>x>=0&&z>=0&&x<WS&&z<WS;
  // a post or pier: goes down through air and water until it meets something solid
  const aloft=(x,y,z)=>{if(!town.rock.size||y-ht(x,z)<12)return false;for(let i=-4;i<5;i+=2)for(let j=-4;j<5;j+=2)if(town.rock.get((x+i)+','+(z+j))<0)return true;return false}; // off the edge of a sky island
  const down=(x,y,z,fn,o)=>{if(aloft(x,y,z))return;for(;y>=-YB+1;y--){if(cellAt(x,y,z))return;const k=kindAt(x,y,z);if(k!=='air'&&k!=='water'&&k!=='lily_pad'&&k!=='plant')return;if(k==='air'&&y<ht(x,z))return;set(x,y,z,fn(x,y,z),o)}};
  // ---- lay out rooms
  const byKey=part?prev.byKey:new Map(), zone=part?area.zone:null, inZone=(q,m)=>!part||q.X+q.S>zone[0]-m&&q.X<zone[2]+m&&q.Z+q.S>zone[1]-m&&q.Z<zone[3]+m;
  if(part)for(const k of area.gone){const q=byKey.get(k);if(q){byKey.delete(k);ids.delete(k);ents[q.o]={key:'none'}}}
  let rooms=[]; // the rooms being worked on, in the order they were placed
  for(const[k,c]of town.cells){
    const old=byKey.get(k);if(part&&old&&!inZone(old,0))continue;
    const[l,x,y,z]=old?[old.l,old.x,old.y,old.z]:parseKey(k),L=town.lats[l]; if(!L)continue; const b=boxOf(L,x,y,z);
    const q={key:k,l,x,y,z,c,m:STYLES[c],...b,M:b.S>>1,bal:null,pass:false,built:null,o:0,g:false,cell:true,job:town.jobs.get(k)||'',f:formOf(town.forms.get(k))}; {const w=byKey.get(k);if(w&&w.furn){q.furn=w.furn;q.stuck=w.stuck;q.look=w.look}} q.o=idOf(k,q);byKey.set(k,q);rooms.push(q);
    if(!part||b.X+b.S>rx0&&b.X<=rx1&&b.Z+b.S>rz0&&b.Z<=rz1)for(let j=0;j<q.H;j++)for(let k2=0;k2<q.S;k2++)for(let i=0;i<q.S;i++)if(inR(q.X+i,q.Z+k2)&&inb(q.X+i,q.Y+j,q.Z+k2)){const n=ix(q.X+i,q.Y+j,q.Z+k2);occ[n]=q.o;if(own[n]===NONE){touched.push(n);own[n]=q.o}}
  }
  if(part){ // whole storeys, so that a long terrace agrees on its doors
    const has=new Set(rooms.map(q=>q.key)),l=[...rooms];for(const e of l)for(const[a,b]of DV){const k=e.l+':'+(e.x+a)+','+e.y+','+(e.z+b),r=byKey.get(k);if(r&&r.c===e.c&&!has.has(k)){has.add(k);l.push(r)}}
    if(l.length>rooms.length){rooms=[];for(const k of town.cells.keys())if(has.has(k))rooms.push(byKey.get(k))}
  }
  // C: style of a neighbour room on the same grid, 0 for free, -1 where a building of another scale is in the way
  const memo=new Map();
  const C=(l,x,y,z)=>{
    const k=l+':'+x+','+y+','+z,q=byKey.get(k); if(q)return q.c; let v=memo.get(k); if(v!==undefined)return v;
    v=0;const b=boxOf(town.lats[l],x,y,z);
    if(b.Y>=0)out:for(let j=0;j<b.H;j++)for(let n=0;n<b.S;n++)for(let i=0;i<b.S;i++)if(cellAt(b.X+i,b.Y+j,b.Z+n)){v=-1;break out}
    memo.set(k,v);return v;
  };
  const at=(q,d,a,o)=>d===0?[q.X+a,q.Z-o]:d===2?[q.X+a,q.Z+q.S-1+o]:d===3?[q.X-o,q.Z+a]:[q.X+q.S-1+o,q.Z+a];
  const nb=(q,d,dy=0)=>C(q.l,q.x+DV[d][0],q.y+dy,q.z+DV[d][1]);
  for(const q of rooms){q.up=C(q.l,q.x,q.y+1,q.z);q.dome=!!q.m.dome&&!q.f.round&&q.f.roof!=='f'&&q.up===0&&[0,1,2,3].every(d=>nb(q,d)!==q.c)&&(q.y>=2||rnd(q.X,q.Y,q.Z,160)<.5);q.flat=!q.dome&&q.up<=0&&(!!q.m.castle||!!q.m.flat||q.up===-1||q.f.roof==='f');q.cone=q.f.round&&!q.flat&&q.up===0&&[0,1,2,3].every(d=>nb(q,d)!==q.c);q.sd=/^[st]\d$/.test(q.l)?0:(Math.imul(town.lats[q.l].ox*31+town.lats[q.l].oz,7919)+town.lats[q.l].oy)%9973}
  // how each room meets the land: resting on it, dug into it, on a footing, or out over water
  for(const q of rooms){let lo=99,w=0;for(let i=0;i<q.S;i++)for(let k=0;k<q.S;k++){lo=Math.min(lo,ht(q.X+i,q.Z+k));w+=wet(q.X+i,q.Z+k)}q.lo=lo;q.g=!C(q.l,q.x,q.y-1,q.z)&&q.Y-lo<=3;q.wet=w>q.S*q.S*.4}
  for(const q of rooms)if(!q.g&&q.Y-q.lo<=9&&!C(q.l,q.x,q.y-1,q.z)){let hi=0;for(let i=0;i<q.S;i+=2)for(let k=0;k<q.S;k+=2)hi=Math.max(hi,ht(q.X+i,q.Z+k));if(hi>=q.Y)q.g=true} // touches the hill on one side
  // ---- the land itself
  const hot=new Set(); // ground round a crater is burnt black
  if(town.rock.size)for(const[k,t]of near(town.paths,40))if(t%100===18){const[x,z]=num(k);if(ht(x,z)>20&&DV.every(([a,b])=>(town.paths.get((x+a*2)+','+(z+b*2))||0)%100===18))for(let i=-4;i<5;i++)for(let j=-4;j<5;j++)if(i*i+j*j<20)hot.add(((x>>3)+i)+','+((z>>3)+j))}
  if(town.height.size)for(let z=Math.max(0,rz0);z<=Math.min(WS-1,rz1);z++)for(let x=Math.max(0,rx0);x<=Math.min(WS-1,rx1);x++){
    const h=HT[x+WS*z]; if(!h||town.world&&landIx(town.world,x,z)>=0)continue; let low=h;for(const[a,b]of DV)low=Math.min(low,ht(x+a,z+b)); const isle=town.rock.size?-(town.rock.get(x+','+z)||0):0, cliff=h>32&&h-low>2, burnt=hot.size>0&&h>6&&hot.has((x>>3)+','+(z>>3));
    for(let y=isle>0?isle:0;y<h;y++){if(cellAt(x,y,z))continue;if(burnt&&y>=h-3){const e=rnd(x,y,z,54);set(x,y,z,B(e<.025?'magma_block':e<.5?'black_terracotta':e<.8?'gray_terracotta':'cobblestone'),GR);continue}
      if(h>32&&y>=h-2&&(cliff||h>50)){set(x,y,z,B(h>50+rnd(x>>2,1,z>>2,55)*8&&h-low<5?'snow_block':rnd(x,y,z,54)<.7?'stone':'andesite'),GR);continue}const d=h-1-y,q=rnd(x>>1,y,z>>1,50);set(x,y,z,B(d===0?'grass_block':d<3&&h-low<(h>14?2:3)?'dirt':q<.62?'stone':q<.8?'andesite':q<.93?'cobblestone':'mossy_cobblestone'),GR)}
  }
  // the player's own land: only a crust of it is made, as thick as anyone can see
  if(town.world){const W=town.world,tops=W.pal.map(n=>B(n)),unders=W.pal.map(n=>B(/^sand$|sandstone/.test(n)?(n==='red_sandstone'?n:'sandstone'):/^(grass_block|coarse_dirt|dirt|snow_block|clay|gravel)$/.test(n)?'dirt':/terracotta/.test(n)?n:'stone')),ST=B('stone');
    for(let z=Math.max(W.z,rz0,0);z<=Math.min(W.z+W.l-1,WS-1,rz1);z++)for(let x=Math.max(W.x,rx0,0);x<=Math.min(W.x+W.w-1,WS-1,rx1);x++){const n=landIx(W,x,z),h=ht(x,z),same=h===W.h[n]&&!W.k[n];if(!h){if(same&&W.pal[W.t[n]]!=='grass_block'&&!cellAt(x,-1,z))set(x,-1,z,tops[W.t[n]],GR);continue}
      let low=h;for(const[a,b]of DV)low=Math.min(low,ht(x+a,z+b));const from=Math.max(0,Math.min(low-4,W.h[n]-2));for(let y=from;y<h;y++){if(cellAt(x,y,z))continue;const d=h-1-y;set(x,y,z,d===0?(same?tops[W.t[n]]:B('grass_block')):d<4?unders[W.t[n]]:ST,GR)}}}
  // caves: the roof of rock, seams of ore, a few lights and a stone floor
  if(town.rock.size)for(const[k,v]of near(town.rock,1)){if(v<=0)continue;const[x,z]=num(k),lo=v%100,hi=Math.floor(v/100),f=ht(x,z);if(!inWorld(x,z))continue;
    const seam=(x,y,z)=>{const q=rnd(x>>1,y>>1,z>>1,56);return q<.03?['coal_ore','iron_ore','gold_ore','redstone_ore','emerald_ore','diamond_ore'][Math.min(5,Math.floor(Math.pow(q/.03,2.2)*6))]:rnd(x>>1,y,z>>1,50)<.66?'stone':rnd(x,y,z,57)<.6?'andesite':'cobblestone'};
    for(let y=lo;y<hi;y++)if(!cellAt(x,y,z))set(x,y,z,B(y>hi-3&&hot.has((x>>3)+','+(z>>3))?(rnd(x,y,z,54)<.5?'black_terracotta':'gray_terracotta'):y===hi-1?(hi>50?'snow_block':hi>32&&rnd(x,y,z,54)<.5?'stone':'grass_block'):y>hi-4?(hi<=32?'dirt':'stone'):seam(x,y,z)),GR);
    for(const[a,b]of DV){const X=x+a,Z=z+b;if(!inWorld(X,Z)||town.rock.has(X+','+Z))continue;for(let y=f;y<Math.min(lo+1,ht(X,Z)-3);y++)if(!cellAt(X,y,Z))set(X,y,Z,B(seam(X,y,Z)),GR)}
    if(!wet(x,z)&&!cellAt(x,f-1,z))set(x,f-1,z,B(rnd(x>>1,f,z>>1,58)<.6?'stone':rnd(x,f,z,58)<.6?'andesite':'cobblestone'),GR);
    if(lo-f>5&&!cellAt(x,lo-1,z)){const q=rnd(x,3,z,59);if(x%8===3&&z%8===3){set(x,lo-1,z,B('glowstone'),GR);if(lo-f>12)set(x,lo-2,z,B('glowstone'),GR)}else if(q<.035)for(let r=1;r<=1+Math.floor(q*70);r++)add(x,lo-r,z,B('cobblestone_wall'),GR)}}
  const depth=new Uint8Array(WS*WS);
  for(let pass=1;pass<4;pass++)for(const[k,t]of paths)if(t===4){const[x,z]=num(k),i=x+WS*z;if(depth[i]!==pass-1)continue;if(pass===1){depth[i]=1;continue}if(DV.every(([a,b])=>{const n=x+a+WS*(z+b);return x+a>=0&&z+b>=0&&x+a<WS&&z+b<WS&&depth[n]>=pass-1}))depth[i]=pass}
  for(const[k,t]of paths)if(t===4){
    const[x,z]=num(k),h=ht(x,z),d=depth[x+WS*z]; let fall=h; for(const[a,b]of DV)if(wet(x+a,z+b))fall=Math.min(fall,ht(x+a,z+b));
    const bot=Math.min(h-d,fall-1);for(let y=h-1;y>=bot;y--)if(!cellAt(x,y,z))set(x,y,z,B('water'),GR);
    const r=rnd(x,7,z,51),look=town.banks.size?RIVERS[town.banks.get(k)||0]||null:null;if(!cellAt(x,bot-1,z))set(x,bot-1,z,B((town.rock.get(k)||0)<0?'clay':look?look.bed.find(e=>waterRand(x,z,3,9)*.6+r*.4<=e[0])[1]:r<.5?'gravel':r<.8?'sand':'clay'),GR);if(look)continue;
    const own0=town.world&&landIx(town.world,x,z)>=0;if(!own0&&d<3&&!cellAt(x,h,z)&&rnd(x,8,z,52)<.045)add(x,h,z,B('lily_pad'),GR);
    for(const[a,b]of DV){const X=x+a,Z=z+b;if(X<0||Z<0||X>=WS||Z>=WS||wet(X,Z)||town.paths.has(X+','+Z)||town.banks.has(X+','+Z)||cellAt(X,ht(X,Z),Z)||ht(X,Z)!==h||own0||town.rock.size&&h>1&&!get(X,h-2,Z))continue;const e=rnd(X>>1,9,Z>>1,53),f=rnd(X,6,Z,31);
      if(e<.3)set(X,h-1,Z,B(e<.18||f<.13?'sand':'gravel'),GR);else if(f<.24)set(X,h-1,Z,B('grass_block'),GR);else continue;
      if(f<.13&&!get(X,h,Z)){for(let y=0;y<=(f<.07?1:2);y++)add(X,h+y,Z,B('sugar_cane',{age:'0'}),GR)}else if(f<.24&&e>=.3)add(X,h,Z,B('fern'),GR)}
  }
  // ---- decks come before the walls, so houses can open onto them
  const surf=part?prev.surf:new Map(); if(part)for(let z=rz0;z<=rz1;z++)for(let x=rx0;x<=rx1;x++)surf.delete(x+','+z); // walkable height of decks, "x,z" -> y of the block you stand on
  const deckOwner=new Map(), moor=[];
  const decks=items.filter(i=>i.t==='deck'&&!(i.doors||[]).some(e=>!byKey.has(e.k))).sort((a,b)=>a.y-b.y||a.id-b.id); // low ones first, so higher ones can step down onto them
  const deckHas=(t,x,z)=>{if(x<t.x0||x>t.x1||z<t.z0||z>t.z1)return false;if(t.v!==4)return true;return Math.hypot((x-(t.x0+t.x1)/2)/((t.x1-t.x0)/2+.35),(z-(t.z0+t.z1)/2)/((t.z1-t.z0)/2+.35))<=1||DV.some(([a,b])=>cellAt(x+a,t.y+1,z+b))};
  for(const it of items)if(it.t==='deck'){const o=idOf('i'+it.id,{key:'i'+it.id,item:it});deckOwner.set(it,o)}
  for(const it of decks){skin(it.th);buildDeck(it,deckOwner.get(it))}
  linkDecks(); for(const f of moor)f(); skin(0);
  const standAt=(x,z)=>surf.has(x+','+z)?surf.get(x+','+z)+1:ht(x,z); // height of the first free block above what you walk on
  const flatAt=(x,y,z)=>{const o=cellAt(x,y-1,z);return!!o&&ents[o].flat&&ents[o].Y+ents[o].H===y&&!cellAt(x,y,z)};

  // ---- doors: a few per house, plus those that stairs and bridges need
  const flights=new Map(), arrivals=new Map(); // room -> the way in at the bottom, and where people arrive upstairs
  const FLIGHT=[['spruce','spruce_fence'],['smooth_quartz','iron_bars'],['spruce','dark_oak_fence'],['acacia','acacia_fence'],['birch','birch_fence'],['polished_blackstone_brick','iron_bars'],['spruce','spruce_fence'],['dark_oak','iron_bars'],['dark_oak','dark_oak_fence'],['birch','birch_fence'],['crimson','nether_brick_fence'],['purpur','iron_bars']];
  const doors=new Set(), forced=new Map(), groups=[], seen=new Set();
  for(const q of rooms)if(!seen.has(q.key)){const g=[q];seen.add(q.key);for(let i=0;i<g.length;i++)for(let d=0;d<4;d++){const e=g[i],k=e.l+':'+(e.x+DV[d][0])+','+e.y+','+(e.z+DV[d][1]),r=byKey.get(k);if(r&&r.c===q.c&&!seen.has(k)){seen.add(k);g.push(r)}}groups.push(g)}
  planPassages();
  for(const g of groups)if(g.some(q=>q.g)){
    const cand=[];for(const q of g)if(q.g&&!q.pass)for(let d=0;d<4;d++)if(!nb(q,d)&&inWorld(...at(q,d,q.M,3))){
      const p=at(q,d,q.M,1),p2=at(q,d,q.M,2),drop=q.Y-standAt(...p),deck=surf.has(p+''),w=!deck&&(wet(...p)||wet(...p2)); if(drop<0||standAt(...p2)>q.Y+1||drop>7)continue; // buried, or too high up
      cand.push([rnd(q.x+q.sd,d,q.z,3)-(d===2||d===1?.35:0)-(deck&&drop<2?2:0)+drop*.3+(w?6:0)+(q.f.g.has(d)||q.f.m.has(d)?9:0),q.o*4+d,w])}
    cand.sort((a,b)=>a[0]-b[0]);for(let i=0;i<Math.min(cand.length,1+(g.length>>2));i++)if(!i||!cand[i][2])doors.add(cand[i][1]);
  }
  for(const it of items)for(const e of it.doors||[]){const q=byKey.get(e.k);if(!q)continue;const a=Math.max(1,Math.min(q.S-2,e.a??q.M)),[fx,fz]=at(q,e.d,a,1);if(!cellAt(fx,q.Y+1,fz))forced.set(q.o*4+e.d,a)}

  for(const q of rooms){let best=null;for(let d=0;d<4;d++){const p=at(q,d,q.M,1);if(nb(q,d)===0&&surf.get(p+'')===q.Y&&!cellAt(p[0],q.Y+1,p[1])){if(forced.has(q.o*4+d)||doors.has(q.o*4+d)){best=null;break}const r=rnd(q.x+q.sd,d,q.z,93);if(!best||r<best[0])best=[r,d]}}if(best)forced.set(q.o*4+best[1],q.M)}
  // walls that a canopy shelters: they drop their own porch, and cloth ones open a shop counter
  const shelter=new Map();
  for(const it of items)if(it.t==='canopy')for(const q of rooms)for(let d=0;d<4;d++){const p=at(q,d,q.M,1);if(it.k?it.k===q.key&&it.d===d:p[0]>=it.x0&&p[0]<=it.x1&&p[1]>=it.z0&&p[1]<=it.z1&&Math.abs(it.y-q.Y)<=1)shelter.set(q.o*4+d,it.v)}
  const grand=new Map(), finds=new Set(); grandDoors(); const gates=[],gateAt=new Set(),links=[],gateFloor=new Set(),hatch=new Set(); planGates();
  // from here on only what reaches into the area is drawn; roofs still need whole storeys
  const plan=planBoxes(), busy=new Set(), far=!part?()=>false:q=>q.X-22>rx1||q.X+q.S+22<rx0||q.Z-22>rz1||q.Z+q.S+22<rz0;
  let storeys=rooms;if(part){const w=new Set();for(const g of groups)if(g.some(q=>!far(q)))for(const q of g)w.add(q);storeys=rooms.filter(q=>w.has(q));rooms=rooms.filter(q=>!far(q))}
  // ---- rooms
  for(const q of rooms){
    const {x,y,z,c,m,o,X,Y,Z,S,H,g,sd}=q, M0=q.M, l=q.l, above=q.up, stone=!!m.castle||(g&&!!above), stoneMix=m.castle?SB:m.base, R=(a,b,e,f)=>rnd(a+sd,b,e,f);
    if(m.look)themeShell(q);else for(let i=0;i<S;i++)for(let k=0;k<S;k++)set(X+i,Y,Z+k,B(m.castle&&!g?'stone_bricks':m.floor||'spruce_planks'),o);
    if(!m.look)for(let i=0;i<4;i++){
      const dx=i===0||i===3?-1:1, dz=i<2?-1:1, a=C(l,x+dx,y,z)===c, b=C(l,x,y,z+dz)===c, e=C(l,x+dx,y,z+dz)===c;
      if(a&&b&&e)continue;
      const px=X+(dx<0?0:S-1), pz=Z+(dz<0?0:S-1), post=a===b||(a?dx<0:dz<0), ax=a?'x':'z';
      for(let r=0;r<H;r++)set(px,Y+r,pz,stone?mix(stoneMix,px,Y+r,pz):g&&r===0?mix(m.base,px,0,pz):post?beam(m):(r===0||(r===H-1&&!above))?beam(m,ax):g&&r===1?mix(m.base,px,1,pz):B(m.wall),o);
    }
    // a doorway onto a flat roof: every side on a castle's own walls, one side for a turret of another scale
    const onto=[0,1,2,3].filter(d=>!g&&!nb(q,d)&&flatAt(at(q,d,M0,1)[0],Y,at(q,d,M0,1)[1])), foreign=onto.filter(d=>nb(q,d,-1)===-1);
    for(let d=0;d<4;d++){
      const n=nb(q,d); if(n===c)continue;
      const fk=o*4+d, isF=forced.has(fk), M=isF?forced.get(fk):M0, ax=d&1?'z':'x', low=!g?nb(q,d,-1):0, front=onto.includes(d);
      const [wx,wz]=at(q,d,M,1), bury=ht(wx,wz)-Y, shore=g&&!!wet(wx,wz)&&!surf.has(wx+','+wz), base=a=>{const p=at(q,d,a,1);return wet(...p)&&!surf.has(p+'')?null:standAt(...p)-Y}; // where the ground meets this wall
      const deck=isF||(front&&(!foreign.includes(d)||d===foreign[0])), door=deck||doors.has(fk), openAir=!n&&(!low||front)&&bury<3;
      const balcony=openAir&&!low&&!door&&!g&&(q.f.b.has(d)||!q.f.w.has(d)&&!m.castle&&S>5&&R(x,y*3+d,z,14)<(q.f.d==='p'?0:q.f.d==='r'?.5:.17)&&!q.f.j.has(d)&&!nb(q,d,1)&&!surf.has(wx+','+wz)&&m.look!=='japanese');
      if(balcony)(q.bal||(q.bal=new Set())).add(d);
      const v=R(x,y*7+d,z,1), f=opp(d); let win=[],stud=[],shut=false;
      if(openAir&&!door&&!balcony){
        if(m.castle)win=[M];
        else if(stone)win=v<.75?[M]:[];
        else if(m.plain){win=v<.5||S<7?[M]:v<.72?[M-1,M,M+1]:[2,S-3];shut=v<.5||S<7}
        else if(v<.4){win=[M];shut=true;if(S>7)stud=[2,S-3]}
        else if(v<.62)win=S<7?[M]:[M-1,M,M+1];
        else if(v<.88){win=S<7?[M]:[2,S-3];stud=S<7?[]:[M];shut=S<7}
        else stud=S<7?[M]:[2,S-3];
      }else if(!m.castle&&n<=0&&!door&&!balcony&&!m.plain)stud=[M];
      const roofed=shelter.has(fk), kind=shelter.get(fk), onDeck=surf.get(wx+','+wz)===Y, shop=roofed&&[0,1,4,5].includes(kind)&&openAir&&!door&&!balcony&&!m.castle&&(g||onDeck)&&!shore;
      if(m.look){const end=[0,1].map(e=>{const[bx,bz]=at(q,d,e?S:-1,0),w=cellAt(bx,Y,bz);return!w||ents[w].c!==c});themeSide(q,d,{M,n,door,openAir,balcony,bury,shore,base,f,ax,deck,shop,onDeck,roofed,end});continue}
      if(shop){win=S<7?[M]:[M-1,M,M+1];stud=[];shut=false}
      for(let a=1;a<S-1;a++)for(let r=0;r<H;r++){
        const[bx,bz]=at(q,d,a,0), by=Y+r; let id;
        if((door||balcony)&&a===M&&(r===1||r===2))id=B((m.door||'spruce')+'_door',{facing:DIRN[f],half:r===1?'lower':'upper',hinge:'left',open:'false'});
        else if(shop&&win.includes(a)&&r>0&&r<4)id=r===1?B('spruce_planks'):r===2?0:slab(m.trim,'bottom');
        else if(win.includes(a)&&r>=2&&r<=H-2)id=B(m.castle?'iron_bars':'glass_pane');
        else if(stone)id=mix(stoneMix,bx,by,bz);
        else if(bury>r||(g&&r<2))id=mix(m.base,bx,by,bz);
        else if(r===0||(r===H-1&&!above)||(!win.length&&stud.length&&openAir&&r===2))id=beam(m,ax);
        else id=stud.includes(a)?beam(m):B(m.wall);
        set(bx,by,bz,id,o);
      }
      const out=(a,r,id,k=1)=>{const[bx,bz]=at(q,d,a,k);add(bx,Y+r,bz,id,o)};
      const plain=q.f.d==='p',boxed=win.length&&!m.castle&&!plain?R(x,y*5+d,z,2)*(q.f.d==='r'?.62:1):1;if(plain)shut=false;
      if(shut)for(const a of[M-1,M+1])for(let r=2;r<=H-2;r++)out(a,r,B((m.shutter||'spruce')+'_trapdoor',{facing:DIRN[d],half:'bottom',open:'true'}));
      if(shop)for(const a of win){out(a,1,B('barrel',{facing:DIRN[d],open:'false'}));if(a!==M)out(a,2,B(a<M?'potted_poppy':'potted_dandelion'))}
      else if(roofed&&kind===3)for(const a of win){out(a,1,B('grass_block'));out(a,2,B(PLANTS[Math.floor(R(x+a,y,z+d,94)*6)]))}
      else if(boxed<.34&&H>4)for(const a of win){out(a,1,B('grass_block'));out(a,1,B('spruce_trapdoor',{facing:DIRN[d],half:'bottom',open:'true'}),2);out(a,2,B(PLANTS[Math.floor(R(x+a,y,z+d,4)*6)]))}
      else if(boxed<.62)for(const a of win){out(a,1,slab('spruce','top'));out(a,2,B(['potted_poppy','potted_dandelion','potted_allium','potted_azure_bluet'][Math.floor(R(x+a,y,z+d,4)*4)]))}
      else for(const a of win)out(a,1,m.castle?stairs('stone_brick',f,'top'):slab(stone?'stone_brick':m.trim,'top'));
      if(win.length&&(above||m.castle))for(const a of win)out(a,H-1,m.castle?slab('stone_brick'):stairs(stone?'cobblestone':m.trim,f,'top'));
      const button=a=>out(a,2,B('spruce_button',{face:'wall',facing:DIRN[d],powered:'false'}));
      if(balcony){
        for(let a=M-2;a<=M+2;a++)for(const k of[1,2]){out(a,0,slab(m.trim==='stone_brick'?'spruce':m.trim,'top'),k);if(k===2||a===M-2||a===M+2)out(a,1,B('dark_oak_fence'),k)}
        for(const a of[M-2,M+2]){out(a,-1,stairs(m.trim,f,'top'));out(a,2,a<M?LEAF():B('dark_oak_fence'),2)}
        button(M+1);
      }
      if(door&&!deck){
        const porch=!roofed&&!m.castle&&(H>4||above)&&R(x,d,z,15)<.6, mat=m.castle?'stone_brick':m.trim;
        // steps from the door down to whatever is out there: grass, a slope or a deck
        const sm=m.castle?'stone_brick':'cobblestone';
        if(shore){ // nothing but water: a small landing with a ladder
          for(const a of[M-1,M,M+1])for(const k of[1,2]){out(a,0,B('spruce_planks'),k);if(k===2&&a!==M){const[bx,bz]=at(q,d,a,k);down(bx,Y-1,bz,()=>log('spruce_log'),o);out(a,1,B('spruce_fence'),k)}}
          const[bx,bz]=at(q,d,M,3),[lx,lz]=at(q,d,M,2);down(lx,Y-1,lz,()=>log('spruce_log'),o);for(let by=Y;by>=ht(bx,bz);by--)if(isOp(get(lx,by,lz)))add(bx,by,bz,B('ladder',{facing:DIRN[d]}),o);
        }else for(let k=0;k<9;k++){const[bx,bz]=at(q,d,M,1+k);if(Y-k<standAt(bx,bz))break;for(const a of k||Y>standAt(...at(q,d,M,1))?[M-1,M,M+1]:[M]){const[cx,cz]=at(q,d,a,1+k);if(Y-k<standAt(cx,cz))continue;add(cx,Y-k,cz,stairs(sm,f),o);for(let by=Y-k-1;by>=standAt(cx,cz);by--)add(cx,by,cz,mix(COB,cx,by,cz),o)}}
        if(!roofed)for(const a of[M-1,M,M+1]){out(a,3,porch?B(FULL[mat]):stairs(mat,f));if(porch)out(a,3,stairs(mat,f),2)}
        if(porch)for(const a of[M-1,M+1]){out(a,0,B('cobblestone_wall'),2);out(a,1,B('spruce_fence'),2);out(a,2,B('spruce_fence'),2)}
        out(M+1,2,B('lantern',{hanging:'true'}));
        if(!m.castle&&base(M-1)!==null&&base(M-1)>=0)out(M-1,base(M-1),R(x,d,z,16)<.5?B('barrel',{facing:'up',open:'false'}):LEAF());
      }
      if(onDeck&&openAir){ // a deck against the wall is lived in: benches, tubs of flowers, a lamp by the door
        const seat=R(x,d,z,95), tub=a=>{out(a,1,B('barrel',{facing:'up',open:'false'}));out(a,2,B(a&1?'potted_poppy':'potted_azure_bluet'))};
        if(door){for(const a of S>5?[M-2,M+2]:[])if(R(x+a,d,z,96)<.7)out(a,1,LEAF());const[lx,lz]=at(q,d,M+1,1);if(!roofed){out(M+1,3,B('dark_oak_fence'));if(get(lx,Y+3,lz))out(M+1,2,B('lantern',{hanging:'true'}))}}
        else if(!shop){if(seat<.6)for(const a of S>5?[2,3,4]:[1,2,3])out(a,1,stairs('spruce',f));tub(seat<.3?0:S-1)}
      }
      if(openAir){
        const end=[0,1].map(e=>{const[bx,bz]=at(q,d,e?S:-1,0),w=cellAt(bx,Y,bz);return!w||ents[w].c!==c});
        for(const e of[0,1])if(end[e]&&g&&(stone||Y-q.lo>1)){
          const a=e?S-1:0,b=base(a);if(b===null||b>0)continue;
          if(m.castle){const[bx,bz]=at(q,d,a,1);for(let r=b;r<H-1;r++)out(a,r,mix(SB,bx,Y+r,bz));out(a,H-1,stairs('stone_brick',f))}
          else if(stone){for(let r=b;r<=0;r++)out(a,r,B('cobblestone'));for(let r=1;r<H-1;r++)out(a,r,B('cobblestone_wall'))}
          else{for(let r=b;r<0;r++)out(a,r,B('cobblestone'));out(a,0,stairs('cobblestone',f))} // a buttress on the downhill side
        }
        if(!g){
          for(let a=end[0]?-1:0;a<S+(end[1]?1:0);a++)if(!(door&&a===M))out(a,0,slab(m.castle?'stone_brick':m.trim,m.castle&&!front?'top':'bottom'));
          if(!m.castle&&!balcony)for(const a of S<7?[0,S-1]:[0,M0,S-1])out(a,-1,stairs(m.trim,f,'top'));
        }
        if(!stone&&!balcony)for(const a of[0,S-1])if(end[a?1:0])button(a);
        if(g){
          const pr=R(x,d,z,17), sa=R(x,d,z,18)<.5?1:S-2, dn=sa===1?1:-1, bar=B('barrel',{facing:'up',open:'false'});
          const b1=base(sa),b2=base(sa+dn);
          if(!m.castle&&!plain&&!door&&b1!==null&&b1===b2&&b1<=0){
            if(pr<.16){out(sa,b1,bar);out(sa,b1+1,bar);out(sa+dn,b1,bar)}
            else if(pr<.32){for(const i of[0,1])out(sa+dn*i,b1,log('spruce_log',d&1?'x':'z'));out(sa,b1+1,log('spruce_log',d&1?'x':'z'))}
            else if(pr<.44){out(sa,b1,B('hay_block',{axis:'y'}));out(sa+dn,b1,B('hay_block',{axis:ax}))}
          }
          if(!door&&!plain&&R(x,d,z,19)<(Y-q.lo>1?.75:.42)){const c0=1+Math.floor(R(x,d,z,20)*(S-2)),tall=2+Math.floor(R(x,d,z,21)*(above?H+1:H-2));
            for(let a=Math.max(0,c0-1);a<=Math.min(S-1,c0+1);a++){const b=base(a);if(b===null)continue;const t=a===c0?tall:Math.floor(tall*rnd(a,d,c0,22)*.8)+1;for(let r=b;r<t;r++)if(!(win.includes(a)&&r>=2&&r<=H-2))out(a,r,LEAF())}}
          for(let a=end[0]?-1:0;a<S+(end[1]?1:0);a++){if(door&&Math.abs(a-M)<2)continue;const b=base(a);if(b===null||b>0||surf.has(at(q,d,a,1)+''))continue;const v2=R(x*S+a,d,z*S,23),mt=m.castle||m.base===SB?'stone_brick':'cobblestone';out(a,b,v2<.1?LEAF():stairs(mt,f))}
          // on the waterfront: a mill wheel, or mooring posts
          if(shore&&!door&&!balcony&&!q.f.m.has(d)){
            const wr=S>5?3:2;
            if(!m.castle&&R(x,d,z,54)<.34&&!n&&[...Array(2*wr+1)].every((_,i)=>wet(...at(q,d,M-wr+i,1)))){
              finds.add('Water mill');const cy=ht(wx,wz)+wr-2;
              for(let a=-wr;a<=wr;a++)for(let b=-wr;b<=wr;b++){const h=Math.hypot(a,b),[bx,bz]=at(q,d,M+a,1);let id=0;
                if(!a&&!b)id=log('dark_oak_log',d&1?'x':'z');else if(Math.round(h)===wr)id=(a+b)&1?B('spruce_planks'):B('dark_oak_planks');else if(h<wr&&(!a||!b))id=B('spruce_fence');
                if(id)over(bx,cy+b,bz,id,o);else if(h<wr&&cy+b>=ht(bx,bz))over(bx,cy+b,bz,0,o)}
              const[bx,bz]=at(q,d,M,2);add(bx,cy,bz,log('dark_oak_log',d&1?'x':'z'),o);
            }else for(const a of[1,S-2]){const[bx,bz]=at(q,d,a,2);if(wet(bx,bz)&&R(x+a,d,z,55)<.6)down(bx,ht(bx,bz),bz,()=>log('spruce_log'),o)}
          }
        }
      }
    }
  }
  bayWindows();roundRooms();wings();passages();millWheels();
  joinRooms();
  // ---- ladders and lights
  const shaft=q=>q.f.round&&q.S>5?(q.S>>1)-1:1; // where a ladder stands along its wall
  if(opt.inside){
    planFlights();
    for(const g of groups){
      const fl=g.find(q=>flights.has(q.key));if(fl){buildFlight(fl,flights.get(fl.key));if(!g.some(q=>q.flat&&q.up===0))continue}
      const c=g[0].c; let best=null;
      for(const q of g){const roof=q.flat&&q.up===0;if(q.pass||!(q.up===c&&!fl||roof))continue;for(let d=0;d<4&&!best;d++)if(nb(q,d)!==c&&(q.up!==c||nb(q,d,1)!==c)&&(q.f.round?!['door','air'].includes(kindAt(...((p)=>[p[0],q.Y+1,p[1]])(at(q,d,shaft(q),0)))):cube(get(...((p)=>[p[0],q.Y+1,p[1]])(at(q,d,1,0))))))best=[q,d];if(best)break}
      if(best){const[q,d]=best,[bx,bz]=at(q,d,shaft(q),-1),[wx,wz]=at(q,d,shaft(q),0);for(let r=1;r<=q.H;r++){if(q.f.round&&r<q.H&&!isOp(get(wx,q.Y+r,wz)))set(wx,q.Y+r,wz,B(q.m.castle?'stone_bricks':q.m.wall),q.o);set(bx,q.Y+r,bz,B('ladder',{facing:DIRN[opp(d)]}),q.o)}}
    }
    for(const q of rooms){if((q.up||q.flat)&&q.m.lamp)set(q.X+q.M,q.Y+q.H-1,q.Z+q.M,B(q.m.lamp,q.m.lamp.endsWith('_froglight')?{axis:'y'}:{}),q.o);else if(q.up||q.flat)set(q.X+q.M,q.Y+q.H-1,q.Z+q.M,B('lantern',{hanging:'true'}),q.o);else{const e=q.f.round&&q.S>5?3:2;set(q.X+q.S-e,q.Y+1,q.Z+q.S-e,B('lantern',{hanging:'false'}),q.o)}}
  }
  if(opt.inside)joinFloors();
  // ---- roofs, one storey of one style at a time
  const free=(x,z,Y)=>!cellAt(x,Y-1,z)&&!cellAt(x,Y,z), layers=new Map();
  for(const q of storeys)if(q.up<=0){const k=q.l+'|'+q.y+'|'+q.c;if(!layers.has(k))layers.set(k,[]);layers.get(k).push(q)}
  for(const all of [...layers].sort((a,b)=>a[0]<b[0]?-1:1).map(e=>e[1])){
    const {l,y,c,m,S,H,sd}=all[0], M=S>>1, T=all[0].Y+H, L=town.lats[l], R=(a,b,e,f)=>rnd(a+sd,b,e,f), flats=all.filter(q=>q.flat), tops=all.filter(q=>!q.flat&&!q.dome&&!q.cone);for(const q of all)if(q.cone)coneRoof(q);
    for(const q of all)if(q.dome)dome(q);
    if(flats.length&&m.look)themeTop(flats,T);
    else if(flats.length){ // terraces and battlements
      const ring=new Map(), ca=!!m.castle, mat=ca?'stone_brick':m.trim;
      for(const q of flats){
        for(let i=0;i<S;i++)for(let k=0;k<S;k++)if(kindAt(q.X+i,T,q.Z+k)!=='ladder'&&!cellAt(q.X+i,T,q.Z+k))set(q.X+i,T,q.Z+k,B(ca?'stone_bricks':'spruce_planks'),q.o);
        for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){
          if(i>=0&&i<S&&k>=0&&k<S)continue; const bx=q.X+i,bz=q.Z+k; if(!free(bx,bz,T))continue;
          const corner=(i<0||i===S)&&(k<0||k===S), f=k<0?2:k===S?0:i<0?1:3, key=bx+','+bz; if(!corner||!ring.has(key))ring.set(key,[bx,bz,f,q.o]);
        }
        if(ca&&q.up===0&&q.y>=3&&[0,1,2,3].every(d=>!nb(q,d))){for(let r=1;r<=5;r++)add(q.X+M,T+r,q.Z+M,B('spruce_fence'),q.o);for(const a of[1,2,3])for(const r of[4,5])if(a<3||r===5)add(q.X+M+a,T+r,q.Z+M,B('red_wool'),q.o)}
      }
      for(const[bx,bz,f,o]of ring.values()){add(bx,T-1,bz,stairs(mat,f,'top'),o);
        if(ca){add(bx,T,bz,mix(SB,bx,T,bz),o);add(bx,T+1,bz,mix(SB,bx,T+1,bz),o);if((bx+bz)&1)add(bx,T+2,bz,mix(SB,bx,T+2,bz),o)}
        else{add(bx,T,bz,B(FULL[mat]),o);add(bx,T+1,bz,B('dark_oak_fence'),o)}}
    }
    if(!tops.length)continue;
    const hips=m.look==='japanese'?[]:tops.filter(q=>q.f.roof==='h'),tset=new Map(tops.filter(q=>!hips.includes(q)).map(q=>[q.x+','+q.z,q])), mask=(x,z)=>tset.has(x+','+z), rects=[], fx=x=>Math.floor((x-L.ox)/S), fz=z=>Math.floor((z-L.oz)/S);
    const ok=(x0,z0,x1,z1)=>{if(Math.min(x1-x0,z1-z0)>2)return false;for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)if(!mask(x,z))return false;return true};
    for(const q of tset.values())for(let x1=q.x;mask(x1,q.z);x1++)for(let z1=q.z;mask(q.x,z1);z1++){
      if(!ok(q.x,q.z,x1,z1)||ok(q.x-1,q.z,x1,z1)||ok(q.x,q.z-1,x1,z1)||ok(q.x,q.z,x1+1,z1)||ok(q.x,q.z,x1,z1+1))continue;
      rects.push([q.x,q.z,x1,z1]);
    }
    if(m.look==='japanese'){curvedRoof(tops,T,L,rects);continue}
    const hm=new Map(), eaves=new Map(); // roof over the rooms, and what overhangs beside them
    for(const[x0,z0,x1,z1]of rects){
      const X0=L.ox+x0*S,X1=L.ox+x1*S+S-1,Z0=L.oz+z0*S,Z1=L.oz+z1*S+S-1,W=x1-x0,D=z1-z0, one=!W&&!D;
      let under=0;if(one)for(;;under++){const v=C(l,x0,y-1-under,z0);if(v>0)continue;if(v===-1)under+=2;break}
      const sty=tops.find(q=>q.x>=x0&&q.x<=x1&&q.z>=z0&&q.z<=z1&&q.f.s)?.f.s||'',spire=one&&under>=2, steep=m.steep&&!spire&&Math.min(W,D)===0, pick2=W===D&&tops.find(q=>q.x>=x0&&q.x<=x1&&q.z>=z0&&q.z<=z1&&/^[xz]$/.test(q.f.roof)),alongZ=W<D||(W===D&&(pick2?pick2.f.roof==='z':R(x0,y,z0,6)<.5));if(W===D)for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const q=tset.get(x+','+z);if(q)q.ridge=alongZ?'z':'x'}
      for(let bx=X0-1;bx<=X1+1;bx++)for(let bz=Z0-1;bz<=Z1+1;bz++){
        const inside=bx>=X0&&bx<=X1&&bz>=Z0&&bz<=Z1, cx=fx(bx), cz=fz(bz);
        if(!inside&&!mask(cx,cz)&&!free(bx,bz,T))continue;
        const a=bx-X0,r=X1-bx,u=bz-Z0,w=Z1-bz; let t,f,h,rake=false;
        if(spire){t=Math.min(a,r,u,w);f=t===u?2:t===w?0:t===a?1:3;h=t*2;if(a===r&&u===w)f=-1}
        else if(alongZ){t=Math.min(a,r);f=a===r?-1:a<r?1:3;h=t;rake=u<0||w<0}
        else{t=Math.min(u,w);f=u===w?-1:u<w?2:0;h=t;rake=a<0||r<0}
        let sw=false;if(sty&&!spire){const e=alongZ?Math.min(u,w):Math.min(a,r),n=Math.floor((Math.min(W,D)+1)*S/2),c0=Math.ceil(n/2);if(sty==='k'&&t>c0+e){t=h=c0+e;f=alongZ?(u<w?2:0):a<r?1:3;rake=false}else if(sty==='c'&&!steep&&t>c0){h=t*2-c0;sw=true}}
        if(steep&&h>0)h*=2; const crest=spire?M*2:steep?M*2:Math.floor((Math.min(W,D)+1)*S/2), out=!rake?0:alongZ?(u<0?0:2):a<0?3:1;
        const key=bx+','+bz, to=inside?hm:eaves, old=to.get(key);
        if(!old||h>old.h||(h===old.h&&old.rake&&!rake)){const e=tset.get(Math.min(Math.max(cx,x0),x1)+','+Math.min(Math.max(cz,z0),z1));to.set(key,{bx,bz,h,f,rake,spire,steep,crest,out,inside,sw,o:e.o})}
      }
    }
    if(hips.length)hipRoof(hips,T,L,S,hm,eaves,free);
    const H0=(x,z)=>{const k=x+','+z,a=hm.get(k),b=eaves.get(k);return a&&b?(b.h>a.h?b:a):a||b}, H1=(x,z)=>hm.get(x+','+z);
    for(const[k,e]of eaves)if(hm.has(k)&&e.h<=hm.get(k).h+1)eaves.delete(k);
    for(const e of[...hm.values(),...eaves.values()]){
      const {bx,bz,h,f,o}=e, put=(r,id)=>{if(!cellAt(bx,T+r,bz)&&(!get(bx,T+r,bz)||e.inside))set(bx,T+r,bz,id,o)}, white=m.snow&&!e.rake&&(h>=e.crest*.5+rnd(bx,T,bz,196)*e.crest*.35||h<0&&rnd(bx,T,bz,197)<.45), mat=e.rake?m.trim:white?'smooth_quartz':m.roof;
      if(e.spire){
        if(f<0){put(h,B(FULL[mat]));put(h+1,B(FULL[mat]));put(h+2,B('dark_oak_fence'));put(h+3,B('dark_oak_fence'))}
        else{put(h,h<0?stairs(mat,f):B(FULL[mat]));if(h>=0)put(h+1,stairs(m.t===10?mat:worn(mat,bx,T+h,bz),f))}
        continue;
      }
      const wm=e.rake||white?mat:m.t===10?mat:worn(mat,bx,T+h,bz);if(e.steep&&h>=0){put(h,B(white?'snow_block':FULL[mat]));put(h+1,f<0?slab(wm):stairs(wm,f))}else put(h,f<0?(e.rake?B(FULL[mat]):slab(wm)):stairs(wm,f));
      if(e.sw)put(h-1,B(FULL[wm]||FULL[mat]));
      if(f<0&&e.rake&&!e.inside&&e.steep&&m.t===6){const[ox,oz]=DV[e.out],top=T+h+1;if(!cellAt(bx,top,bz)&&!cellAt(bx+ox,top,bz+oz)){set(bx,top,bz,B(FULL[mat]),o);add(bx+ox,top,bz+oz,stairs(mat,opp(e.out),'top'),o);add(bx+ox,top+1,bz+oz,B('dark_oak_fence'),o)}if(h>2)put(h-1,B('lantern',{hanging:'true'}))}
      else if(f<0&&e.rake&&!e.inside){if(!cellAt(bx,T+h+1,bz))put(h+1,B(mat==='stone_brick'?'cobblestone_wall':'dark_oak_fence'));if(h>1&&rnd(bx,T,bz,24)<.5)put(h-1,B('lantern',{hanging:'true'}))}
      if(e.rake&&!e.inside&&!e.steep&&f>=0&&h>0)put(h-1,stairs(mat,opp(f),'top')); // a second board under the edge
      if(!e.inside)continue;
      const cx=fx(bx),cz=fz(bz),i=bx-L.ox-cx*S,k=bz-L.oz-cz*S; let lowest=h;
      if((i===0&&!mask(cx-1,cz))||(i===S-1&&!mask(cx+1,cz))||(k===0&&!mask(cx,cz-1))||(k===S-1&&!mask(cx,cz+1)))lowest=-1;
      else for(const[dx,dz]of DV){const n=H1(bx+dx,bz+dz);if(n)lowest=Math.min(lowest,n.h)}
      for(let r=lowest+1;r<(e.sw?h-1:h);r++)put(r,f<0&&h>=3&&r===1&&lowest<0?B('glass_pane'):f<0&&lowest<0?beam(m):B(m.wall));
    }
    for(const q of tops){
      const peak=()=>{let t=0;for(let i=0;i<S;i++)for(let k=0;k<S;k++)t=Math.max(t,H0(q.X+i,q.Z+k)?.h??0);return t}, cr=R(q.x,y,q.z,5), stack=m.t===10?'polished_blackstone_bricks':m.wall==='bricks'?'cobblestone':'bricks';
      if(H0(q.X+M,q.Z+M)?.spire)continue;q.rise=peak();
      let done=q.f.c.size>0||q.f.p;
      if(!done&&cr<.4&&T-q.lo<26)for(let d=0;d<4&&!done;d++){ // chimney breast up the outside of a gable end
        const e=H0(...at(q,d,M,1)); if(!e||!e.rake)continue; const a=S-2,[bx,bz]=at(q,d,a,1),hi=T+peak()+2;
        let clear=true;let low=q;while(byKey.has(low.l+':'+low.x+','+(low.y-1)+','+low.z))low=byKey.get(low.l+':'+low.x+','+(low.y-1)+','+low.z);
        const grounded=low.g&&low.Y-ht(bx,bz)<=3&&!wet(bx,bz),foot=grounded?ht(bx,bz):low.Y;for(let by=foot;by<=hi;by++)if(cellAt(bx,by,bz))clear=false;for(let v=0;v<=q.y;v++){const w=byKey.get(l+':'+q.x+','+v+','+q.z);if(w&&(doors.has(w.o*4+d)||forced.has(w.o*4+d)||w.pass||w.f.g.has(d)||w.f.m.has(d)||w.f.j.has(d)||w.f.w.has(d)))clear=false}
        if(!clear)continue;
        if(grounded)(q.smoke=q.smoke||[]).push({d,a,low,id:stack});for(let by=foot;by<=hi;by++)set(bx,by,bz,grounded&&by<foot+2?mix(m.base,bx,by,bz):B(stack),q.o);
        if(!grounded){over(bx,foot-1,bz,stairs(stack==='bricks'?'brick':stack==='cobblestone'?stack:'polished_blackstone_brick',opp(d),'top'),q.o)} // an overhanging floor carries its chimney on a bracket
        set(bx,hi+1,bz,B('flower_pot'),q.o);
        if(grounded)for(const i of[-1,1]){const[px,pz]=at(q,d,a+i,1),sf=d&1?(i<0?2:0):(i<0?1:3);for(const by of[foot,foot+1])add(px,by,pz,mix(m.base,px,by,pz),q.o);add(px,foot+2,pz,stairs(stack==='bricks'?'brick':stack==='cobblestone'?stack:'polished_blackstone_brick',sf),q.o)}
        done=true;
      }
      if(!done&&cr<.5){
        const bx=q.X+(R(q.x,y,q.z,8)<.5?1:S-2),bz=q.Z+(R(q.x,y,q.z,7)<.5?1:S-2),e=H0(bx,bz),hi=Math.min(peak()+1,(e?.h??0)+4);let okc=!!e;for(let r=0;r<=hi+1;r++)if(cellAt(bx,T+r,bz))okc=false;
        if(okc){for(let r=e.h;r<=hi;r++)set(bx,T+r,bz,B(stack),q.o);set(bx,T+hi+1,bz,B('flower_pot'),q.o);(q.smoke=q.smoke||[]).push({x:bx,z:bz,y:T+e.h,id:stack});done=true}
      }
      if(done||S<7)continue;
      for(let d=0;d<4;d++){ // dormers
        if(R(q.x,y*5+d,q.z,25)>.62)continue; let fits=!nb(q,d)&&!nb(q,d,1);
        for(let a=M-2;a<=M+2&&fits;a++)for(let t=0;t<3;t++){const e=H0(...at(q,d,a,-t));if(!e||e.h!==t||e.rake||(t<2&&e.f!==opp(d)))fits=false}
        if(!fits)continue;
        const to=(a,t,r,id)=>{const[bx,bz]=at(q,d,a,-t);if(!cellAt(bx,T+r,bz))set(bx,T+r,bz,id,q.o)}, lo=d&1?2:1, hiF=d&1?0:3;
        for(let t=0;t<2;t++){for(const a of[M-1,M+1])for(let r=0;r<2;r++)to(a,t,r,t?B(m.wall):beam(m));for(let r=0;r<2;r++)to(M,t,r,t?0:B('glass_pane'))}
        for(let t=-1;t<3;t++){const mt=t<0?m.trim:m.roof;if(t<1){to(M-2,t,1,stairs(mt,lo));to(M+2,t,1,stairs(mt,hiF))}to(M-1,t,2,stairs(mt,lo));to(M+1,t,2,stairs(mt,hiF));to(M,t,2,B(FULL[mt]));to(M,t,3,slab(mt))}
        to(M,-1,0,slab('spruce','top'));
      }
    }
  }
  jetties();roundTops();handChimneys();turrets();hearths();attics();
  const NEONCLOTH={red_wool:'magenta',blue_wool:'cyan',green_wool:'lime'};
  // ---- supports under rooms that hang in the air
  const hang=(l,x,y,z)=>{const q=byKey.get(l+':'+x+','+y+','+z);return!!q&&!q.g&&!C(l,x,y-1,z)}, walled=(l,x,y,z)=>DV.some(([a,b])=>C(l,x+a,y-1,z+b));
  for(const q of rooms)if(hang(q.l,q.x,q.y,q.z)){
    const {l,x,y,z,m,o,X,Y,Z,S,M}=q, mat=m.castle?'stone_brick':m.trim, full=m.castle?B('stone_bricks'):beam(m);
    if(walled(l,x,y,z)){
      for(let d=0;d<4;d++){
        if(!nb(q,d,-1))continue; const vault=!!nb(q,opp(d),-1);
        for(let a=0;a<S;a++){
          if(!vault&&a!==0&&a!==M&&a!==S-1)continue; const p0=at(q,d,a,0),p1=at(q,d,a,-1), b=at(q,d,a,1); if(!cellAt(b[0],Y-1,b[1]))continue;
          if(S<7&&vault)add(p0[0],Y-1,p0[1],stairs(mat,d,'top'),o);
          else{add(p0[0],Y-1,p0[1],vault?B(FULL[mat]):full,o);add(p1[0],Y-1,p1[1],stairs(mat,d,'top'),o);add(p0[0],Y-2,p0[1],stairs(mat,d,'top'),o)}
        }
      }
    }else{
      if(Y-q.lo>=8&&[0,1,2,3].every(d=>!nb(q,d))&&!q.wet){let open=true;for(let v=y-1;v>=0;v--)if(C(l,x,v,z))open=false;if(open){treehouse(q);continue}}
      const post=(dx,dz)=>hang(l,x+dx,y,z+dz)&&!walled(l,x+dx,y,z+dz);
      for(const i of[0,S-1])for(const k of[0,S-1]){
        if((i&&post(1,0))||(k&&post(0,1)))continue; const bx=X+i,bz=Z+k;
        down(bx,Y-1,bz,(a,by,b)=>m.castle?mix(SB,a,by,b):by===ht(a,b)&&!wet(a,b)?B('cobblestone'):beam(m),o);
        add(bx+(i?-1:1),Y-1,bz,stairs(mat,i?1:3,'top'),o);add(bx,Y-1,bz+(k?-1:1),stairs(mat,k?2:0,'top'),o);
      }
    }
  }
  // ---- ground: foundations, painted paths, garden plots
  for(const q of rooms)if(q.g)for(let i=0;i<q.S;i++)for(let k=0;k<q.S;k++){
    const bx=q.X+i,bz=q.Z+k,e=Math.min(i,k,q.S-1-i,q.S-1-k)===0,h=ht(bx,bz);
    if(wet(bx,bz)){ // over water: stone goes down to the bed, timber stands on piles
      if(q.m.castle||q.Y-h<1){if(e)down(bx,q.Y-1,bz,(a,b,c)=>mix(SB,a,b,c),q.o)}
      else if(e&&(i%(q.S-1)===0||i===q.M)&&(k%(q.S-1)===0||k===q.M)){down(bx,q.Y-1,bz,()=>beam(q.m),q.o);const f=k===0?2:k===q.S-1?0:i===0?1:3;add(bx+DV[f][0],q.Y-1,bz+DV[f][1],stairs(q.m.trim,opp(f),'top'),q.o)}
    }else if(q.Y<=h)set(bx,q.Y-1,bz,B('cobblestone'),GR);
    else{for(let y=q.Y-1;y>=h;y--)if(!cellAt(bx,y,bz))set(bx,y,bz,mix(q.m.base,bx,y,bz),q.o);set(bx,h-1,bz,B('cobblestone'),GR)} // footing down the slope
  }
  const roadBlock=(t,th,r)=>{const R=ROADS[th]||ROADS[0];return t===12?R[2]:t===13||t===14?R[3]:r<.82?R[0]:R[1]};
  function pathAt(x,z){const t=town.paths.get(x+','+z);return t&&t!==4&&(t%100<15)}
  const pathAt0=(x,z)=>{const t=town.paths.get(x+','+z);return t&&t!==4};
  for(const[k,t0]of paths){
    const t=t0%100;if(t===4)continue;if(t===20){const[x,z]=num(k),h=ht(x,z);skin(0);if(inWorld(x,z)&&!cellAt(x,h,z)&&!cellAt(x,h-1,z))set(x,h-1,z,B('snow_block'),GR);continue}if(t>14&&t<18){const[x,z]=num(k),h=ht(x,z);if(!inWorld(x,z)||cellAt(x,h,z)||cellAt(x,h-1,z))continue;skin(0);if(t0>=1000&&t0<1100){set(x,h-1,z,B('soul_sand'),GR);add(x,h,z,B('nether_wart',{age:'3'}),GR);continue}let damp=false;for(let a=-4;a<5&&!damp;a++)for(let b=-4;b<5;b++)if(wet(x+a,z+b)&&(ht(x+a,z+b)===h||ht(x+a,z+b)===h+1)){damp=true;break}set(x,h-1,z,B('farmland',{moisture:damp?'7':'0'}));add(x,h,z,B(['wheat','carrots','potatoes'][t-15],{age:'7'}),GR);continue}const snowy=t===3&&t0>=600&&t0<700;skin(Math.floor(t0/100));const[x,z]=num(k),h=ht(x,z); if(!inWorld(x,z)||cellAt(x,h,z)||cellAt(x,h-1,z))continue; const r=rnd(x,5,z,30);
    if(t===18){skin(0);let low=h;for(const[a,b]of DV)if((town.paths.get((x+a)+','+(z+b))||0)%100===18)low=Math.min(low,ht(x+a,z+b));for(let y=h-1;y>=Math.min(h-1,low-1);y--)set(x,y,z,B('lava'),GR);if(!cellAt(x,Math.min(h-1,low-1)-1,z))set(x,Math.min(h-1,low-1)-1,z,B('magma_block'),GR);continue}
    if(t===19){skin(0);set(x,h-1,z,B(r<.6?'gravel':r<.8?'coarse_dirt':'cobblestone'),GR);const N=[0,1,2,3].map(d=>(town.paths.get((x+DV[d][0])+','+(z+DV[d][1]))||0)%100===19&&ht(x+DV[d][0],z+DV[d][1])===h),n=N.filter(Boolean).length,ns=N[0]||N[2],ew=N[1]||N[3],shape=n===2&&ns&&ew?(N[0]?'north':'south')+'_'+(N[1]?'east':'west'):ew&&!ns?'east_west':'north_south';add(x,h,z,B('rail',{shape}),GR);
      // props hold up the roof of a tunnel
      if((town.rock.get(k)||0)>0&&!(ns&&ew)&&(ew?x:z)%5===0){const[a,b]=ew?[0,1]:[1,0];for(const e of[-1,1])for(let q=0;q<3;q++)add(x+a*e,h+q,z+b*e,q<2?B('dark_oak_fence'):log('dark_oak_log',ew?'z':'x'),GR);add(x,h+2,z,log('dark_oak_log',ew?'z':'x'),GR);if((ew?x:z)%10===0)add(x+a,h+3,z+b,B('lantern',{hanging:'false'}),GR)}continue}
    if(t>10)skin(0);set(x,h-1,z,B(snowy?'snow_block':t===1?(r<.7?'gravel':r<.9?'coarse_dirt':'andesite'):t===2?(r<.6?'cobblestone':r<.75?'andesite':r<.9?'stone_bricks':'mossy_cobblestone'):t===8?(r<.93?'sand':'gravel'):t===9?((x+z)%2?(r<.85?'stone_bricks':'cracked_stone_bricks'):(r<.6?'andesite':'stone')):t===10?((x+z*3)%7===0?'dark_oak_planks':'spruce_planks'):t>10&&t<15?roadBlock(t,Math.floor(t0/100),r):r<.72?'coarse_dirt':r<.9?'gravel':'grass_block'),GR);
    for(let d=0;d<4;d++)if(pathAt(x+DV[d][0],z+DV[d][1])&&ht(x+DV[d][0],z+DV[d][1])===h+1){add(x,h,z,stairs(t===2?'cobblestone':t>10?ROADS[Math.floor(t0/100)][2]==='spruce_planks'?'spruce':'stone_brick':t===1||t===9?'stone_brick':'spruce',d),GR);break} // paths climb slopes as steps, streets in half steps
    if(t>10&&t<15&&kindAt(x,h,z)==='stairs'&&!cellAt(x,h,z)){const b=opp(DIRN.indexOf(REG[get(x,h,z)].p.facing)),X=x+DV[b][0],Z=z+DV[b][1];if(ht(X,Z)===h&&pathAt(X,Z))set(x,h,z,slab(ROADSLAB[Math.floor(t0/100)]||'stone_brick'),GR)}
  }
  skin(0);tunnels();
  surprises();moreSurprises();twoWorlds();
  const LN=idOf('lines',{key:'lines',lines:true});
  for(const[k,v]of lines){
    const[x,z]=num(k),t=v&15,s=(v>>4)&15,y=ht(x,z);skin(v>>8); if(cellAt(x,y,z)||surf.has(k))continue;
    if(t===5){const h=s+(rnd(x,1,z,32)<.12?0:1);for(let r=0;r<Math.max(1,h);r++)over(x,y+r,z,LEAF(),LN)}
    else if(t===6){over(x,y,z,B('spruce_fence'),LN);if(s===2&&(x+z)%3===0)over(x,y+1,z,B('spruce_fence'),LN)}
    else{for(let r=0;r<s;r++)over(x,y+r,z,mix(COB,x,y+r+3,z),LN);over(x,y+s,z,B('cobblestone_wall'),LN)}
  }
  skin(0);
  for(const e of doors){const q=ents[e>>2],d=e&3;if(forced.has(e))continue;for(let k=1;k<=q.M+1;k++)for(const a of[q.M-1,q.M,q.M+1]){const[bx,bz]=at(q,d,a,k),h=ht(bx,bz);if(!wet(bx,bz)&&!pathAt(bx,bz)&&!cellAt(bx,h-1,bz)&&!surf.has(bx+','+bz)&&h<=q.Y&&(k<=q.M||a!==q.M||rnd(bx,0,bz)<.6))set(bx,h-1,bz,B('gravel'),GR)}}

  // ---- things the player placed
  const CLOTH={0:'red_wool',1:'blue_wool',4:'green_wool'}, awnings=new Set();
  const wallSpan=(q,d,D)=>{const c=[];for(let a=0;a<q.S;a++)for(let k=1;k<=D;k++)c.push([...at(q,d,a,k),a,k]);
    for(const e of[0,1]){const t=d&1?(e?2:0):(e?1:3);if(items.some(i=>i.t==='canopy'&&i.k===q.key&&i.d===t))for(let a=1;a<=D;a++)for(let k=1;k<=D;k++)c.push([...at(q,d,e?q.S-1+a:-a,k),e?q.S-1+a:-a,Math.max(a,k)])}return c};
  for(const it of items)if(it.t==='canopy'&&it.k){const q=byKey.get(it.k);if(q)for(const[x,z]of wallSpan(q,it.d,[2,3,4][it.s]))awnings.add(x+','+z+','+(q.Y+3))}
  const RUIN=[[.35,'mossy_stone_bricks'],[.6,'cracked_stone_bricks'],[.8,'stone_bricks'],[1,'mossy_cobblestone']];
  function spot(x,z,r,dx,dz){return r===0?[x+dx,z+dz]:r===1?[x-dz,z+dx]:r===2?[x-dx,z-dz]:[x+dz,z-dx]}
  const canopyOwner=new Map(), roofs=canopyLayout();
  for(const it of items){
    if(it.t==='deck')continue; const o=idOf('i'+it.id,{key:'i'+it.id,item:it});skin(it.th);
    if(it.t==='wall')buildWall(it,o);else if(it.k==='rails')buildRails(it,o);else if(it.k==='skilift')buildLift(it,o);else if(it.pts)buildTrack(it,o);else if(it.t==='canopy'){canopyOwner.set(it,o);roofs.joint.has(it)?buildJoined(it,o):buildCanopy(it,o);seating(it,o)}else if(it.t==='stairs')buildStairs(it,o);else if(it.t==='bridge')buildBridge(it,o);else buildDeco(it,o);
  }
  strings(); skin(0);
  // where stairs or a bridge arrive at a flat roof, its parapet opens
  for(const it of items)for(const key of new Set([it.deck,...(it.decks||[])])){
    const q=key&&byKey.get(key);if(!q)continue;const T=q.Y+q.H;
    for(let d=0;d<4;d++)for(let a=0;a<q.S;a++){const[x,z]=at(q,d,a,0),[X,Z]=at(q,d,a,1),w=inb(X,T,Z)?own[ix(X,T,Z)]:NONE;if(!w||w===NONE||ents[w].item!==it||!get(X,T,Z)||get(X,T+1,Z))continue;for(const y of[T+1,T+2,T+3])if(get(x,y,z)&&!cellAt(x,y,z))set(x,y,z,0,q.o)}
  }
  function buildStairs(it,o){
    if(linked(it))return; if(it.deck&&!byKey.has(it.deck))return;
    if(it.v===6)return buildHelix(it,o);if(it.v===7)return buildCorner(it,o);if(it.v===11)return buildLadder(it,o);if(it.v===12)return waterLift(it,o);
    const {x,z,Y,run,side,v}=it, st=v>=1&&v<=3, [ux,uz]=DV[run], [vx,vz]=DV[side];
    if(v===4)return buildSpiral(it,o);
    if(v===10){for(const e of[run,opp(run)])buildStairs({...it,v:5,plain:1,both:false,nocap:1,run:e,x:it.lx+DV[e][0]*2,z:it.lz+DV[e][1]*2},o);return}
    const mat=st?'spruce':'stone_brick', body=(a,b,c)=>st?B('spruce_planks'):mix(SB,a,b,c), rail=st?'spruce_fence':'cobblestone_wall', P0=(i,j)=>[x+ux*i+vx*j,z+uz*i+vz*j];
    const clear=(bx,by,bz)=>{for(let r=1;r<=3;r++)over(bx,by+r,bz,0,o)};
    const prop=(bx,by,bz)=>down(bx,by,bz,(a,b,c)=>st?log('spruce_log'):mix(SB,a,b,c),o);
    if(v===3){ // zigzag: two lanes with landings, for tall walls
      const w=it.w,J=2*w+1,F=5; let cur=Y,dir=1,go=true;
      const flat=(i0,i1,j0,j1,by,capI)=>{for(let i=Math.min(i0,i1);i<=Math.max(i0,i1);i++)for(let j=j0;j<=j1;j++){const[a,b]=P0(i,j);if(cellAt(a,by,b))continue;over(a,by,b,body(),o);clear(a,by,b);if(j===J||i===capI)over(a,by+1,b,B(rail),o);if((j===J&&(i===i0||i===capI))||(j===j0&&i===capI))prop(a,by-1,b)}};
      flat(-3,-1,0,w,Y,-3);{const[a,b]=P0(-1,w),[c,d]=P0(-2,w);over(a,Y+1,b,B(rail),o);over(c,Y+1,d,B(rail),o);const[e,f]=P0(-3,w);prop(e,Y-1,f)}
      for(let f=0;f<24&&go;f++){
        const j0=dir>0?0:w+1;
        for(let s=0;s<F;s++){
          const i=dir>0?s:F-1-s,[cx,cz]=P0(i,j0); if(cur<standAt(cx,cz)){go=false;break}
          for(let j=j0;j<j0+w;j++){const[a,b]=P0(i,j);over(a,cur,b,stairs(mat,dir>0?opp(run):run),o);clear(a,cur,b);if(cur>standAt(a,b))add(a,cur-1,b,stairs(mat,dir>0?run:opp(run),'top'),o)}
          for(const j of dir>0?[w]:[w,J]){const[a,b]=P0(i,j);over(a,cur,b,body(),o);over(a,cur+1,b,B(rail),o);if(j===J&&s%4===0)prop(a,cur-1,b)}
          cur--;
        }
        if(!go)break; const[lx,lz]=P0(dir>0?F:-1,w); if(cur<standAt(lx,lz)){go=false;break}
        if(dir>0)flat(F,F+w-1+(w<2?1:0),0,J,cur,F+w-1+(w<2?1:0));else flat(-1,-w-(w<2?1:0),0,J,cur,-w-(w<2?1:0));
        dir=-dir;
      }
      return;
    }
    // straight flights
    const total=Y-standAt(...P0(0,it.both?0:it.j0)), rest=v===5&&total>=5?total>>1:-1; let cur=Y,steps=0;
    const col=(i,by,kind)=>{
      for(let j=it.j0;j<=it.j1;j++){
        const[bx,bz]=P0(i,j),edge=j===it.j1||(it.both&&j===it.j0); if(cellAt(bx,by,bz))continue;
        over(bx,by,bz,kind||edge?body(bx,by,bz):stairs(mat,opp(run)),o); clear(bx,by,bz);
        const cap=i===-it.land&&!it.both&&!it.nocap;
        if(edge||cap){const post=v===5&&edge&&((i+30)%3===0);over(bx,by+1,bz,post?mix(SB,bx,by+5,bz):B(rail),o);if(post)over(bx,by+2,bz,(i+30)%6===0?B('lantern',{hanging:'false'}):B('cobblestone_wall'),o)}
        if(!st&&(v===5||by-standAt(bx,bz)<9))down(bx,by-1,bz,(a,b,c)=>mix(SB,a,b,c),o);
        else{if(!kind&&by>standAt(bx,bz)&&!edge)add(bx,by-1,bz,stairs(mat,run,'top'),o);if((i+30)%4===0&&(st?edge:true))prop(bx,by-1,bz)}
        if(v===2){ // a tiled roof that follows the slope
          if(edge&&(i+30)%3===0){over(bx,by+2,bz,B('dark_oak_fence'),o);over(bx,by+3,bz,B('dark_oak_fence'),o)}
          if(!cellAt(bx,by+4,bz))over(bx,by+4,bz,kind?slab('dark_oak'):stairs(worn('dark_oak',bx,by,bz),opp(run)),o);
        }
      }
      if(v===2)for(const j of it.both?[it.j0-1,it.j1+1]:[it.j1+1]){const[a,b]=P0(i,j);if(!cellAt(a,by+4,b))add(a,by+4,b,kind?slab('spruce'):stairs('spruce',opp(run)),o)}
    };
    for(let i=-it.land;i<0;i++)col(i,Y,1);
    for(let i=0;i<90;i++){
      const[cx,cz]=P0(i,it.both?0:it.j0),g=standAt(cx,cz);
      if(cur<g){if(wet(cx,cz)&&!surf.has(cx+','+cz)&&cur===g-1)col(i,cur,0); // the last step dips into the water
        for(let j=it.j0;j<=it.j1;j++){const[a,b]=P0(i,j);for(let r=0;r<3;r++)over(a,g+r,b,0,o)}break}
      if(steps===rest&&rest>0){for(let k=0;k<3;k++)col(i+k,cur,1);i+=2;steps++;continue}
      col(i,cur,0);cur--;steps++;
    }
  }
  function buildSpiral(it,o){ // a stair turret standing against the wall
    const {x,z,Y,side:d}=it, [ux,uz]=DV[d], [vx,vz]=DV[cw(d)], Q=(u,v)=>[x+ux*u+vx*v,z+uz*u+vz*v], b=standAt(x,z), dv=cw(d);
    const ring=[[-1,0],[-1,1],[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1]];
    for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++){
      const a=Math.abs(u),c=Math.abs(v),[bx,bz]=Q(u,v); if(a===2&&c===2)continue; const wall=a===2||c===2;
      down(bx,b-1,bz,(p,q,r)=>mix(SB,p,q,r),o); if(!cellAt(bx,b-1,bz)&&(wall||wet(x,z)))over(bx,b-1,bz,B('stone_bricks'),o);
      for(let y=b;y<=Y+4;y++)over(bx,y,bz,wall?((!u||!v)&&(y-b)%4===2&&y<Y-1&&u!==-2?B('iron_bars'):mix(SB,bx,y,bz)):!u&&!v?mix(SB,bx,y+3,bz):0,o);
    }
    let k=1; over(...Q(-1,0).toSpliced(1,0,Y),B('stone_bricks'),o);
    for(;Y-k+1>=b;k++){const p=ring[k%8],q=ring[(k-1)%8],[bx,bz]=Q(...p),du=q[0]-p[0],f=du?(du>0?d:opp(d)):(q[1]>p[1]?dv:opp(dv));over(bx,Y-k+1,bz,stairs('stone_brick',f),o)}
    for(let y=1;y<3;y++){const[a,c]=Q(-2,0);over(a,Y+y,c,0,o)}
    for(let e=k;e<k+4;e++){const p=ring[e%8];if(p[0]&&p[1]||p[0]<0)continue;const[a,c]=Q(p[0]*2,p[1]*2),[a3,c3]=Q(p[0]*3,p[1]*3);for(const y of[0,1])over(a,b+y,c,0,o);for(const y of[0,1,2])over(a3,b+y,c3,y===2?B('lantern',{hanging:'true'}):0,o);over(a3,b+3,c3,stairs('stone_brick',p[0]?opp(d):p[1]>0?opp(dv):dv),o);break}
    {const[a,c]=Q(0,-1),[e,f]=Q(0,1);over(a,Y+4,c,B('dark_oak_planks'),o);over(a,Y+3,c,B('lantern',{hanging:'true'}),o)}
    for(let r=3;r>=0;r--)for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++){
      if(Math.max(Math.abs(u),Math.abs(v))!==r||(r===3&&Math.abs(u)===3&&Math.abs(v)===3))continue;const[a,c]=Q(u,v);
      for(const q of[0,1]){const y=Y+5+(3-r)*2+q-(r===3?1:0);if(r===3&&!q)continue;over(a,y,c,r&&q?stairs(worn('dark_oak',a,y,c),Math.abs(u)===r?(u<0?d:opp(d)):(v<0?dv:opp(dv))):B('dark_oak_planks'),o)}
    }
    for(const q of[13,14])over(x,Y+q,z,B('dark_oak_fence'),o);
  }
  function linked(it){return(it.doors||[]).some(e=>!byKey.has(e.k))||(it.decks||[]).some(k=>!byKey.has(k))||(it.needs||[]).some(i=>!town.items.some(j=>j.id===i))}
  function cutwater(bx,bz,out,o){ // a pointed footing that parts the current
    const h=ht(bx,bz);if(!wet(bx,bz))return;over(bx,h-1,bz,B('stone_bricks'),o);over(bx,h,bz,stairs('stone_brick',opp(out)),o);
  }
  function buildBridge(it,o){
    const {x,z,d,n,hw,v}=it, prof=bridgeProfile(it); if(!prof||linked(it))return;
    const timber=[1,2,3,4,6].includes(v), [ux,uz]=DV[d], ax=cw(d), [vx,vz]=DV[ax], mat=timber?'spruce':'stone_brick', c=(n-1)/2, peak=Math.max(...prof.map(p=>p.by)), g0=it.g0||it.y0<0, g1=it.g1||it.y1<0;
    const Q=(i,j)=>[x+ux*i+vx*j,z+uz*i+vz*j], hump=g0&&g1&&it.y0===it.y1&&v!==3&&v!==6&&prof.some(p=>p.st), spans=Math.max(1,Math.round(n/9)), sl=n/spans, base=it.y0+1;
    const flats=prof.map((p,i)=>p.st?-1:i).filter(i=>i>=0), joins=(bx,bz,by)=>surf.get(bx+','+bz)===by, road=(bx,bz)=>{const t=town.paths.get(bx+','+bz);return t&&t!==4};
    // drawbridge: which part lifts
    const L=v===4?Math.max(2,Math.min([4,5,6][it.s],flats.length-3)):0, leaf=v===4?flats[Math.max(1,(flats.length-L)>>1)]:-1, up=v===4&&it.open;
    const gates=v===5&&flats.length>4?(flats.length>=13?[flats[1],flats[flats.length-3]]:[flats[(flats.length>>1)-1]]):[];
    for(let i=0;i<n;i++){
      const {by,st,half}=prof[i], lifted=up&&i>=leaf&&i<leaf+L;
      for(let j=-hw;j<=hw;j++){
        const[bx,bz]=Q(i,j),edge=Math.abs(j)===hw,body=r=>timber?B(edge?'dark_oak_planks':'spruce_planks'):v===9?B(RUIN.find(m=>rnd(bx,r,bz,9)<=m[0])[1]):mix(SB,bx,r+3+ht(bx,bz),bz), deck=joins(bx,bz,by);
        for(let r=1;r<=3;r++)over(bx,by+r,bz,0,o);
        if(lifted)continue; if(deck)continue;
        if(v===3){ // rope bridge
          if(st){over(bx,by,bz,edge?B('dark_oak_planks'):stairs('spruce',st>0?d:opp(d)),o);if(edge)over(bx,by+1,bz,B('spruce_fence'),o);if(by>standAt(bx,bz))down(bx,by-1,bz,()=>B('spruce_planks'),o);continue}
          over(bx,by,bz,edge?B('spruce_fence'):slab((i*7+j*3+99)%11===0?'dark_oak':'spruce',half?'bottom':'top'),o);if(edge)over(bx,by+1,bz,B('spruce_fence'),o);
          if(edge&&(i===0||i===n-1||prof[i-1]?.st||prof[i+1]?.st)){for(let r=0;r<4;r++)over(bx,by+r,bz,log('dark_oak_log'),o);over(bx,by+4,bz,B('lantern',{hanging:'false'}),o);down(bx,by-1,bz,()=>log('dark_oak_log'),o)}
          continue;
        }
        if(v===6){ // plank walk: low, no rails
          over(bx,by,bz,st&&!half?stairs('spruce',st>0?d:opp(d)):slab((i+j*2+99)%7===0?'dark_oak':'spruce',half?'bottom':'top'),o);
          if(edge&&i%4===1){down(bx,by-1,bz,()=>log('spruce_log'),o);const[a,b]=Q(i,j+Math.sign(j));if(!cellAt(a,by,b)&&!road(a,b))down(a,by+1,b,()=>log('spruce_log'),o)}
          continue;
        }
        over(bx,by,bz,st&&!edge?stairs(mat,st>0?d:opp(d)):body(by),o);
        if(st&&by>standAt(bx,bz)&&!edge)over(bx,by-1,bz,timber?stairs(mat,st>0?opp(d):d,'top'):body(by-1),o);
        if(edge){
          const lamp=i%6===3||(n<7&&i===n>>1), postRow=i%4===0||i===n-1;
          if(v===5){over(bx,by+1,bz,body(by+5),o);if(i&1)over(bx,by+2,bz,body(by+6),o)}
          else if(v>=7){parapet(v,bx,by,bz,i,o)}
          else{
            over(bx,by+1,bz,timber?B(v===2&&postRow?'dark_oak_fence':'spruce_fence'):lamp||i%3===0?mix(SB,bx,by+5+ht(bx,bz),bz):B('cobblestone_wall'),o);
            if(v!==2&&lamp){if(timber)over(bx,by+2,bz,B('spruce_fence'),o);over(bx,by+(timber?3:2),bz,B('lantern',{hanging:'false'}),o)}
            if(v===2&&postRow)for(const r of[2,3])over(bx,by+r,bz,B('dark_oak_fence'),o);
          }
        }
        // what holds it up
        const foot=ht(bx,bz), out=j<0?opp(ax):ax;
        if(!timber&&hump){for(let r=by-1;r>=foot-(wet(bx,bz)?2:0);r--){const a=(i-c)/Math.max(1,c-1.5),b=(r-base+.6)/Math.max(.8,peak-base-.4);if(r<base?Math.abs(a)>1:a*a+b*b>1){over(bx,r,bz,body(r),o);if(edge&&r===foot&&wet(bx,bz)&&Math.abs(a)<1.35){const[p,q]=Q(i,j+Math.sign(j));cutwater(p,q,out,o)}}}}
        else if(!timber){
          const s=Math.min(spans-1,Math.floor(i/sl)),t=(i+.5-s*sl)/sl*2-1,drop=Math.round(3.4*(1-Math.sqrt(Math.max(0,1-t*t))));
          for(let r=1;r<=drop&&by-r>=foot;r++)add(bx,by-r,bz,body(by-r),o);
          const pier=(s>0&&Math.floor(s*sl)===i)||(s<spans-1&&Math.floor((s+1)*sl)-1===i);
          if(pier&&!road(bx,bz)){down(bx,by-1,bz,(a,r)=>body(r),o);if(edge){const[p,q]=Q(i,j+Math.sign(j));cutwater(p,q,out,o)}} // roads underneath stay open
          if(!j&&!pier&&Math.abs(t)<.13&&by-foot>4&&!cellAt(bx,by-1,bz))add(bx,by-1,bz,B('lantern',{hanging:'true'}),o);
        }else if(edge&&i>0&&i<n-1&&(i%5===2||(v===4&&(i===leaf-1||i===leaf+L)))&&by>foot&&!road(bx,bz)&&!(i>=leaf&&i<leaf+L)){
          down(bx,by-1,bz,()=>log('spruce_log'),o);
          for(const s of[-1,1]){const p=prof[i+s];if(p&&p.by===by)add(bx+ux*s,by-1,bz+uz*s,stairs('dark_oak',s>0?opp(d):d,'top'),o)}
        }
      }
      if(v===2)for(let j=-hw-1;j<=hw+1;j++){const[bx,bz]=Q(i,j),r=by+3+(hw+1-Math.abs(j)),e=i===0||i===n-1?'spruce':'dark_oak';over(bx,r,bz,j===0?slab(e):stairs(worn(e,bx,r,bz),j<0?ax:opp(ax)),o)}
    }
    if(v===8)for(let i=2;i<n-2;i++)if(i%12<6)for(let j=-hw;j<=hw;j++)if(Math.abs(j)>hw-2&&j){const[a,b]=Q(i,j),y=Math.max(prof[i].by,prof[Math.floor(i/12)*12+3<n?Math.floor(i/12)*12+3:i].by)+3;drape(a,y,b,Math.floor(i/12)&1?'blue_wool':'red_wool',i&1,Math.abs(j)===hw,o)}
    if(v===4){ // the frame that lifts the leaf
      const i=leaf-1,by=prof[Math.max(0,i)].by;
      for(const j of[-hw,hw]){const[a,b]=Q(i,j);for(let r=1;r<=5;r++)over(a,by+r,b,log('dark_oak_log'),o);for(let k=1;k<=(up?1:Math.min(4,L-1));k++){const[e,f]=Q(i+k,j);over(e,by+5-k+(up?1:0),f,B('iron_bars'),o)}const[e,f]=Q(i-1,j);add(e,by+4,f,stairs('dark_oak',d),o)}
      for(let j=-hw;j<=hw;j++){const[a,b]=Q(i,j);over(a,by+6,b,j===-hw||j===hw?B('dark_oak_planks'):slab('dark_oak'),o);if(!j)over(a,by+5,b,B('dark_oak_planks'),o);if(up)for(let r=0;r<L;r++){const[e,f]=Q(leaf,j);over(e,by+1+r,f,B((r===0||r===L-1||Math.abs(j)===hw)?'dark_oak_planks':'spruce_planks'),o)}}
    }
    for(const g of gates)for(const i of[g,g+1]){
      const by=prof[i].by;
      for(let j=-hw-1;j<=hw+1;j++){const[bx,bz]=Q(i,j),side=Math.abs(j)>=hw;
        for(let r=side?1:4;r<=6;r++)over(bx,by+r,bz,mix(SB,bx,by+r+4,bz),o);if((i+j)&1)over(bx,by+7,bz,B('stone_bricks'),o);
        if(Math.abs(j)===hw+1){over(bx,by,bz,B('stone_bricks'),o);for(let r=1;r<3;r++)add(bx,by-r,bz,r===1?B('stone_bricks'):stairs('stone_brick',j<0?ax:opp(ax),'top'),o)}
        if(Math.abs(j)===hw-1&&hw>1)over(bx,by+3,bz,stairs('stone_brick',j<0?opp(ax):ax,'top'),o);if(!j)over(bx,by+3,bz,i===g&&[-2,-1,1,2].every(k=>!prof[i+k]?.st)?B('lantern',{hanging:'true'}):0,o)}
    }
    // the road runs up to the bridge, and the way on and off is kept clear
    for(const[e,s,g,y]of[[-1,-1,g0,it.y0],[n,1,g1,it.y1]])if(g)for(let j=1-hw;j<hw;j++)for(let k=0;k<3;k++){
      const[a,b]=Q(e+s*k,j),h=ht(a,b);if(!inWorld(a,b)||cellAt(a,h-1,b)||surf.has(a+','+b))continue;
      if(!k)for(let r=0;r<3;r++)over(a,Math.max(h,y+1)+r,b,0,o);
      if(!wet(a,b)&&!road(a,b)&&h===y+1&&(k<2||rnd(a,1,b,60)<.6))set(a,h-1,b,B(timber?(rnd(a,2,b,60)<.6?'coarse_dirt':'gravel'):(rnd(a,2,b,60)<.6?'cobblestone':'gravel')),GR);
    }
  }
  function buildBoat(x,y,z,r,s,o){
    const [ux,uz]=DV[r&1?1:2],[vx,vz]=DV[r&1?2:1],L=[1,2,3][s],w=s>1?1:0,fu=r&1?1:2,fv=r&1?2:1;
    const free=(a,b)=>!cellAt(a,y,b)&&(!get(a,y,b)||kindAt(a,y,b)==='lily_pad'||kindAt(a,y,b)==='plant'),pt=(i,j)=>[x+ux*i+vx*j,z+uz*i+vz*j];
    for(let i=-L-1;i<=L+1;i++)for(let j=-w-1;j<=w+1;j++)if((Math.abs(i)<=L||Math.abs(j)<=w)&&!free(...pt(i,j)))return false;
    for(let i=-L-1;i<=L+1;i++)for(let j=-w-1;j<=w+1;j++){const[a,b]=pt(i,j),end=Math.abs(i)===L+1,sd=Math.abs(j)===w+1;if(end&&sd)continue;
      over(a,y,b,end?stairs('spruce',i<0?opp(fu):fu):sd?B('spruce_trapdoor',{facing:DIRN[j<0?opp(fv):fv],half:'bottom',open:'true'}):slab('dark_oak'),o)}
    if(s){for(let q=0;q<=2+s*2;q++)over(x,y+q,z,q?B('spruce_fence'):B('dark_oak_planks'),o);for(let q=2;q<2+s*2;q++)for(let i=1;i<=L-(q-2>>1);i++){const[a,b]=pt(i,0);over(a,y+q,b,B(q&1?'white_wool':'red_wool'),o)}}
    const[a,b]=pt(-L,0);over(a,y+1,b,B(s?'barrel':'lantern',s?{facing:'up',open:'false'}:{hanging:'false'}),o);if(!s)over(a,y,b,B('spruce_planks'),o);
    return true;
  }
  function buildDeck(it,o){
    if((it.doors||[]).some(e=>!byKey.has(e.k)))return; const {x0,z0,x1,z1,y,v,s}=it, quay=v===2||v===5, round=v===4,cx0=(x0+x1)/2,cz0=(z0+z1)/2,rx=(x1-x0)/2+.35,rz=(z1-z0)/2+.35,inR=(x,z)=>x>=x0&&x<=x1&&z>=z0&&z<=z1&&(!round||Math.hypot((x-cx0)/rx,(z-cz0)/rz)<=1||DV.some(([a,b])=>cellAt(x+a,y+1,z+b)));
    const others=decks.filter(t=>t!==it), joined=(x,z)=>others.some(t=>t.y===y&&deckHas(t,x,z)), below=(x,z)=>others.reduce((m,t)=>t.y<y&&t.y>m&&deckHas(t,x,z)?t.y:m,-99), above=(x,z)=>others.some(t=>t.y>y&&t.y<y+4&&deckHas(t,x,z)), mine=(x,z)=>!others.some(t=>t.y===y&&t.id<it.id&&deckHas(t,x,z)), has=(x,z)=>inR(x,z)&&mine(x,z)&&!above(x,z)&&!cellAt(x,y,z)&&!cellAt(x,y+1,z)&&ht(x,z)<=y+3;
    const big=x1-x0>3&&z1-z0>3;
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
      if(!has(x,z))continue; const e=!DV.every(([a,b])=>inR(x+a,z+b)||joined(x+a,z+b));
      over(x,y,z,quay?(e?B('stone_bricks'):mix(COB,x,y+4+ht(x,z),z)):v===3?slab('spruce'):B(e&&big?'dark_oak_planks':rnd(x>>2,y,z,61)<.12?'dark_oak_planks':'spruce_planks'),o);
      for(let r=1;r<=3;r++)over(x,y+r,z,0,o);surf.set(x+','+z,y);
      if(quay)down(x,y-1,z,(a,b,c)=>mix(SB,a,b,c),o);
      else if(v===3){if((x+z)%3===0&&wet(x,z))over(x,y-1,z,B('barrel',{facing:'up',open:'false'}),o)}
      else{
        // close to a house wall a raised deck is carried on brackets; further out it stands on posts
        let wall=-1,near=9;for(let q=0;q<4;q++)for(let k=1;k<4;k++)if(cellAt(x+DV[q][0]*k,y-1,z+DV[q][1]*k)){if(k<near){near=k;wall=q}break}
        const high=y-ht(x,z)>3,px=(x-x0)%4===0||x===x1,pz=(z-z0)%4===0||z===z1;
        if(high&&near===1&&((wall&1?z:x)%3===0)){add(x,y-1,z,log('spruce_log',wall&1?'x':'z'),o);add(x,y-2,z,stairs('spruce',wall,'top'),o)}
        else if(high&&near===2&&((wall&1?z:x)%3===0))add(x,y-1,z,stairs('spruce',wall,'top'),o);
        else if(round?e&&(x+z)%4===0||(x===Math.round(cx0)&&z===Math.round(cz0)):px&&pz&&!(high&&near<4))down(x,y-1,z,()=>log('spruce_log'),o);
      }
    }
    if(v===5&&big)for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){ // garden terrace: planted corners and a tree
      if(!has(x,z))continue;const a=Math.min(x-x0,x1-x),b=Math.min(z-z0,z1-z),h=rnd(x,y,z,100);if(a+b<=2&&a<2&&b<2&&!DV.some(([p,q])=>cellAt(x+p,y+1,z+q))){over(x,y+1,z,B('grass_block'),o);over(x,y+2,z,a+b===0&&s?LEAF():B(PLANTS[Math.floor(h*6)]),o)}
    }
    if(v===6&&big){ // fishing dock: drying racks and nets
      const along=x1-x0>=z1-z0,c=along?z0+1:x0+1;for(let a=(along?x0:z0)+1;a<=(along?x1:z1)-1;a++){const x=along?a:c,z=along?c:a;if(!has(x,z)||DV.some(([p,q])=>cellAt(x+p,y+1,z+q)))continue;const k=(a-(along?x0:z0)-1)%4;if(k===0)for(const r of[1,2,3])over(x,y+r,z,B('spruce_fence'),o);else if(k<3){over(x,y+3,z,B('spruce_fence'),o);over(x,y+2,z,B('iron_bars'),o)}}
      const X=x1-1,Z=z1-1;if(has(X,Z)){over(X,y+1,Z,B('barrel',{facing:'up',open:'false'}),o);over(X-1,y+1,Z,B('barrel',{facing:'up',open:'false'}),o);over(X,y+2,Z,B('barrel',{facing:'north',open:'false'}),o)}
    }
    if(round){for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)if(inR(x,z)&&has(x,z))for(let d=0;d<4;d++){const X=x+DV[d][0],Z=z+DV[d][1];if(inR(X,Z)||cellAt(X,y,Z)||joined(X,Z)||above(X,Z))continue;const lo=below(X,Z),dry=lo>-99||!wet(X,Z),drop=lo>-99?y-lo:y+1-ht(X,Z);if(dry&&drop===1)add(X,y,Z,stairs('spruce',opp(d)),o);else if((!dry||drop>1)&&!(X===Math.round(cx0)||Z===Math.round(cz0)))over(x,y+1,z,B('spruce_fence'),o)}
      if(s){const X=Math.round(cx0),Z=Math.round(cz0);if(has(X,Z)){for(let q=1;q<=4;q++)over(X,y+q,Z,B('dark_oak_fence'),o);for(const[a,b]of DV){over(X+a,y+4,Z+b,B('dark_oak_fence'),o);over(X+a,y+3,Z+b,B('lantern',{hanging:'true'}),o)}}}}
    let ladder=round; const runs=[];
    for(let d=0;d<4;d++){
      const len=d&1?z1-z0+1:x1-x0+1; let run=0;
      for(let a=0;a<=len;a++){
        const x=d===1?x1:d===3?x0:x0+a, z=d===2?z1:d===0?z0:z0+a, X=x+DV[d][0], Z=z+DV[d][1], lo=below(X,Z), w=a<len&&has(x,z)&&wet(X,Z)&&!cellAt(X,y,Z)&&!joined(X,Z)&&lo<-9&&!above(X,Z);
        if(w&&[1,2,3].every(k=>wet(x+DV[d][0]*k,z+DV[d][1]*k)&&!cellAt(x+DV[d][0]*k,y,z+DV[d][1]*k)&&!joined(x+DV[d][0]*k,z+DV[d][1]*k)&&below(x+DV[d][0]*k,z+DV[d][1]*k)<-9&&!above(x+DV[d][0]*k,z+DV[d][1]*k)))run++;else{if(run>4)runs.push({d,end:a-1,run});run=0}
        if(round||a===len||!has(x,z)||cellAt(X,y,Z)||joined(X,Z)||above(X,Z)||!inWorld(X,Z))continue; const h=ht(X,Z), drop=lo>-99?y-lo:y+1-h, rail=()=>over(x,y+1,z,B(quay?'cobblestone_wall':'spruce_fence'),o);
        if(!w){if(drop===1)add(X,y,Z,stairs(quay?'stone_brick':'spruce',opp(d)),o);else if(drop>1)rail();continue}
        if(v===1||drop>2){if(!(a===len>>1&&!ladder))rail()}
        if(a===len>>1&&!ladder&&drop<8){ladder=true;if(v===3)over(x,y,z,B('spruce_planks'),o);for(let q=y;q>=h;q--){if(q<y)over(x,q,z,quay?B('stone_bricks'):log('spruce_log'),o);add(X,q,Z,B('ladder',{facing:DIRN[d]}),o)}}
        else if(a%4===(len>6?1:0)&&v!==1&&drop<=2){if(quay)over(x,y+1,z,B('cobblestone_wall'),o);else{down(X,y+1,Z,()=>log('spruce_log'),o);if(a%8<4)add(X,y+2,Z,B('lantern',{hanging:'false'}),o)}}
      }
    }
    // boats tie up along open water
    if(y-ht(x0,z0)<3)moor.push(()=>{skin(it.th);let c=0;runs.sort((a,b)=>b.run-a.run);for(const r of runs)for(let k=0;k<Math.floor(r.run/9)+1&&c<=s;k++){
      const bl=Math.min(s,r.run>=9?2:1), a=r.end-Math.floor(r.run/2)+(r.run>=18?(k?5:-5):r.run>8?2:0), x=r.d===1?x1:r.d===3?x0:x0+a, z=r.d===2?z1:r.d===0?z0:z0+a, off=bl>1?4:3, bx=x+DV[r.d][0]*off, bz=z+DV[r.d][1]*off;
      if(wet(bx,bz)&&buildBoat(bx,ht(bx,bz),bz,r.d&1?0:1,bl,o))c++}});
    if(big&&!(it.doors||[]).length){ // cargo, and a crane on a stone quay
      if(v>3)return;const r=runs[0], bar=B('barrel',{facing:'up',open:'false'}); const cx=rnd(x0,1,z0,62)<.5?x0+1:x1-1,cz=rnd(x0,2,z0,62)<.5?z0+1:z1-1;
      if(has(cx,cz)&&wet(x0,z0)|wet(x1,z1)|wet(x0,z1)|wet(x1,z0)){over(cx,y+1,cz,bar,o);if(s)over(cx,y+2,cz,B('barrel',{facing:'north',open:'false'}),o)}
      if(quay&&r&&s){const a=Math.max(1,r.end-r.run+2),x=r.d===1?x1-1:r.d===3?x0+1:x0+a,z=r.d===2?z1-1:r.d===0?z0+1:z0+a,[dx,dz]=DV[r.d];if(has(x,z)){for(let q=1;q<=5;q++)over(x,y+q,z,log('dark_oak_log'),o);for(let k=1;k<=4;k++)over(x+dx*k,y+5,z+dz*k,B('dark_oak_fence'),o);over(x+dx,y+4,z+dz,stairs('dark_oak',opp(r.d),'top'),o);for(const q of[4,3])over(x+dx*4,y+q,z+dz*4,B('iron_bars'),o);over(x+dx*4,y+2,z+dz*4,B('hay_block',{axis:'y'}),o)}}
    }
  }
  // canopies: worked out together, so that neighbours join up and turn corners
  function buildCanopy(it,o){
    const {v,s}=it, cloth=CLOTH[v], post=(x,y,z,m)=>down(x,y,z,()=>B(m||(v===2||v===5?'dark_oak_fence':'spruce_fence')),o), wool=(x,z)=>B((x+z)&1?cloth:'white_wool');
    if(it.k){
      const q=byKey.get(it.k),d=it.d; if(!q||linked(it))return; const D=[2,3,4][s],S=q.S,by=q.Y+3, M=q.M, span=wallSpan(q,d,D);
      if(at(q,d,M,1).concat().length&&(cellAt(at(q,d,M,1)[0],by,at(q,d,M,1)[1])||ht(...at(q,d,M,1))>=by-1))return;
      const mid=at(q,d,M,D),air=by-standAt(...mid)>8, has=(x,z)=>awnings.has(x+','+z+','+by)||roofs.at(x,z)===by;
      for(const[x,z,a,k]of span){
        if(cellAt(x,by,z)||ht(x,z)>=by)continue; const put=id=>{if(k>1||kindAt(x,by,z)!=='cube')over(x,by,z,id,o)}, u=d&1?z:x;
        for(const r of[1,2])if(k>1&&k<D&&['fence','lantern'].includes(kindAt(x,by-r,z)))over(x,by-r,z,0,o);
        if(cloth)drape(x,by,z,cloth,u&1,k===D||!has(x+(d&1?0:1),z+(d&1?1:0))&&!cellAt(x+(d&1?0:1),by,z+(d&1?1:0))||!has(x-(d&1?0:1),z-(d&1?1:0))&&!cellAt(x-(d&1?0:1),by,z-(d&1?1:0)),o);
        else if(v===2)put(slab(worn('dark_oak',x,by,z),k<=D/2?'top':'bottom'));
        else if(v===5){put(k===D?slab('spruce','top'):B('hay_block',{axis:d&1?'x':'z'}))}
        else if(v===6){put(k===1||k===D||((d&1?z:x)&3)===0?B('dark_oak_fence'):0);if(k<D&&((x+z)&3)===0&&get(x,by,z))add(x,by-1,z,B('lantern',{hanging:'true'}),o)}
        else{put(u%2===0||k===D?slab('spruce','top'):rnd(x,by,z,63)<.6?LEAF():0);if(rnd(x,by+1,z,63)<.45)add(x,by+1,z,LEAF(),o);if(k===D&&rnd(x,by-1,z,64)<.3)add(x,by-1,z,LEAF(),o)}
        // posts only where the canopy really ends, never between neighbours or against a wall
        const ends=DV.filter(([p,r])=>!has(x+p,z+r)&&!cellAt(x+p,by,z+r)).length, corner=k===D&&(ends>1||(S>8&&a===M+2));
        if(corner&&!air&&!DV.some(([p,r])=>cellAt(x+p,by-1,z+r)))post(x,by-1,z);
        if(air&&k===1&&(a===0||a===S-1))add(x,by-1,z,stairs('spruce',opp(d),'top'),o);
        if(k===1&&(a===1||a===S-2)&&v!==6)add(x,by-1,z,B('lantern',{hanging:'true'}),o);
      }
      // the wall underneath joins in: a woodpile and bench under shingles, sacks under thatch
      const p=(a,k,r,id)=>{const[x,z]=at(q,d,a,k),h=standAt(x,z);if(h===q.Y||h===q.Y+1)add(x,h+r,z,id,o)}, dr=doors.has(q.o*4+d)||forced.has(q.o*4+d);
      if(v===2&&!air){for(const a of S>5?[1,2]:[1])p(a,1,0,stairs('spruce',opp(d)));for(const r of[0,1])p(S-2,1,r,log('spruce_log',d&1?'x':'z'))}
      if(v===5&&!air){p(1,1,0,B('hay_block',{axis:'y'}));p(1,1,1,B('barrel',{facing:'up',open:'false'}))}
      if(cloth&&!air&&!dr&&D>2){const e=D-1;for(const a of S>5?[1,S-2]:[1])p(a,e,0,B('barrel',{facing:'up',open:'false'}));p(1,e,1,B('potted_poppy'))}
      return;
    }
    const {x0,z0,x1,z1,y}=it,h=[3,4,5][s],W=x1-x0,D=z1-z0,top=y+h;
    // does one side lean on a house? then the roof climbs towards that wall
    let lean=-1,most=.5;for(let d=0;d<4;d++){const n=d&1?D+1:W+1;let c=0;for(let a=0;a<n;a++){const X=d===1?x1+1:d===3?x0-1:x0+a,Z=d===2?z1+1:d===0?z0-1:z0+a;if(cellAt(X,top,Z)||cellAt(X,top-1,Z))c++}if(c/n>most){most=c/n;lean=d}}
    const out=(x,z)=>lean===0?z1-z:lean===2?z-z0:lean===1?x-x0:x1-x, open=(x,z)=>x>=x0&&x<=x1&&z>=z0&&z<=z1&&!cellAt(x,top,z);
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
      if(!open(x,z))continue;
      const e=Math.min(x-x0,x1-x,z-z0,z1-z), long=W>=D, t=long?Math.min(z-z0,z1-z):Math.min(x-x0,x1-x), slope=v===2||v===5, up=cloth&&SK===5?0:lean>=0?(slope?Math.min(out(x,z),4):cloth?Math.min(out(x,z)>>1,2):0):cloth?Math.min(e,2):slope?t:0, by=top+up; if(cellAt(x,by,z))continue;
      const f=lean>=0?lean:long?(z-z0<z1-z?2:0):(x-x0<x1-x?1:3), ridge=lean>=0?out(x,z)>4:long?z-z0===z1-z:x-x0===x1-x;
      if(cloth)drape(x,by,z,cloth,((lean>=0?lean&1:!long)?z:x)&1,DV.some(([a,b])=>!open(x+a,z+b)&&!cellAt(x+a,by,z+b)),o);
      else if(v===2){over(x,by,z,ridge?slab('dark_oak'):stairs(worn('dark_oak',x,by,z),f),o);const g=lean>=0?(lean&1?z===z0||z===z1:x===x0||x===x1):long?x===x0||x===x1:z===z0||z===z1;if(g)for(let r=top;r<by;r++)over(x,r,z,B('spruce_planks'),o)}
      else if(v===5){over(x,by,z,B('hay_block',{axis:f&1?'x':'z'}),o)}
      else if(v===6){const beam=e===0||((x-x0)%4===0&&(z-z0)%2===0);if(beam)over(x,by,z,B('dark_oak_fence'),o);if(beam&&(x+z)%3===0)add(x,by-1,z,B('lantern',{hanging:'true'}),o)}
      else{const beam=((long?x-x0:z-z0)%2===0)||e===0;over(x,by,z,beam?slab('spruce','top'):rnd(x,by,z,63)<.6?LEAF():0,o);if(rnd(x,by+1,z,63)<.4)add(x,by+1,z,LEAF(),o);if(e===0&&rnd(x,by-1,z,64)<.22)add(x,by-1,z,LEAF(),o)}
      const wall=DV.findIndex(([a,b])=>cellAt(x+a,top-1,z+b)), px=x===x0||x===x1||(W>8&&(x-x0)%6===0),pz=z===z0||z===z1||(D>8&&(z-z0)%6===0);
      if(wall>=0){if((x+z)%3===0)add(x,by-1,z,stairs('spruce',wall,'top'),o)} // held by the wall, not by a post
      else if(px&&pz&&e===0)post(x,top-1,z);
    }
    if(v!==6){const cx=(x0+x1)>>1,cz=(z0+z1)>>1;for(let q=top+4;q>=top;q--)if(get(cx,q,cz)&&!get(cx,q-1,cz)&&!cellAt(cx,q-1,cz)){add(cx,q-1,cz,B('lantern',{hanging:'true'}),o);break}}
  }
  function goods(x,y,z,o){const r=rnd(x,y,z,90);if(SK===5){over(x,y,z,slab('deepslate_tile','top'),o);if(r<.5)over(x,y+1,z,r<.25?B('end_rod',{facing:'up'}):B('potted_allium'),o);return}
    over(x,y,z,r<.4?B('barrel',{facing:'up',open:'false'}):r<.6?B('hay_block',{axis:'y'}):r<.8?B('potted_poppy'):B('potted_allium'),o)}
  // the parapet of the planted, market and ruined bridges; i counts along the bridge
  function parapet(v,x,by,z,i,o){
    if(v===7){const k=i%5;if(k===0){over(x,by+1,z,B('stone_bricks'),o);over(x,by+2,z,B('lantern',{hanging:'false'}),o)}else if(k===2||k===3){over(x,by+1,z,B('grass_block'),o);over(x,by+2,z,B(PLANTS[Math.floor(rnd(x,by,z,91)*6)]),o)}else over(x,by+1,z,LEAF(),o)}
    else if(v===8){if(i%6===0){for(const r of[1,2])over(x,by+r,z,B('spruce_fence'),o)}else if(i%6<5&&i%6>1)goods(x,by+1,z,o);else over(x,by+1,z,B('cobblestone_wall'),o)}
    else{const r=rnd(x,by,z,92);if(r<.3)over(x,by+1,z,B(r<.15?'mossy_stone_bricks':'cracked_stone_bricks'),o);else if(r<.5)over(x,by+1,z,B('cobblestone_wall'),o);else if(r<.62)over(x,by+1,z,LEAF(),o);if(r>.7&&by>standAt(x,z)+2)add(x,by-1,z,LEAF(),o)}
  }
  function buildTrack(it,o){
    const tr=trackCols(it); if(!tr||linked(it)||(it.deck&&!byKey.has(it.deck)))return; const {cols,L,R}=tr,{v,s}=it, bridge=it.t==='bridge';
    const timber=bridge?[1,2,3,4,6].includes(v):[1,2,3,6,8].includes(v), mb=bridge&&v===9?RUIN:SB, st=(x,y,z)=>B(mb.find(m=>rnd(x,y,z,9)<=m[0])[1]), full=(c,y,e)=>timber?B(e?'dark_oak_planks':'spruce_planks'):st(c.x,y,c.z);
    const spans=Math.max(1,Math.round(L/10)),sl=L/spans, road=(x,z)=>{const t=town.paths.get(x+','+z);return t&&t!==4};
    const leafL=bridge&&v===4?Math.min([4,5,6][s],L-6):0,leaf=(L-leafL)/2,up=leafL>0&&it.open, ends=[Math.min(3,L*.2),L-Math.min(3,L*.2)];
    for(const c of cols){
      const {x,z,by,edge,half,p}=c,foot=standAt(x,z),i=Math.round(c.s); if(!inWorld(x,z)||cellAt(x,by,z)||cellAt(x,by+1,z))continue;
      if(!bridge&&by<foot-(half?0:1))continue; if(!bridge&&by<foot&&!edge)continue; // the flight has reached the ground
      if(surf.get(x+','+z)===by&&!half)continue; const gone=up&&c.s>=leaf&&c.s<leaf+leafL;
      for(let r=1;r<=3;r++)over(x,by+r,z,0,o); if(gone){if(c.s<leaf+1&&!edge)for(let r=0;r<leafL;r++)over(x,by+1+r,z,B(r===0||r>=leafL-1?'dark_oak_planks':'spruce_planks'),o);if(c.s>=leaf+1||edge)continue}
      // walking surface
      if(edge)over(x,by,z,bridge&&v===3?B('spruce_fence'):bridge&&v===6?slab('spruce',half?'bottom':'top'):full(c,by,true),o);
      else over(x,by,z,half?slab(timber?((x*5+z*3)%11===0?'dark_oak':'spruce'):'stone_brick'):v===3&&bridge?slab('spruce','top'):full(c,by,false),o);
      if(!timber&&by>foot&&!edge)over(x,by-1,z,full(c,by-1),o);
      // rails
      if(edge){
        if(bridge&&v===3){over(x,by+1,z,B('spruce_fence'),o);if(ends.some(e=>Math.abs(c.s-e)<.8)){for(let r=0;r<4;r++)over(x,by+r,z,log('dark_oak_log'),o);if(by-foot<=9)down(x,by-1,z,()=>log('dark_oak_log'),o);over(x,by+4,z,B('lantern',{hanging:'false'}),o)}}
        else if(bridge&&v===5){over(x,by+1,z,full(c,by+1),o);if((x+z)&1)over(x,by+2,z,full(c,by+2),o)}
        else if(bridge&&v>=7)parapet(v,x,by,z,i,o);
        else if(!(bridge&&v===6)){const lamp=c.s%7<.75&&c.s>1;over(x,by+1,z,timber?B('spruce_fence'):lamp?full(c,by+5):B('cobblestone_wall'),o);if(lamp&&!(v===2)){if(timber)over(x,by+2,z,B('spruce_fence'),o);over(x,by+(timber?3:2),z,B('lantern',{hanging:'false'}),o)}
          if(v===2&&c.s%4<.9)for(const r of[2,3])over(x,by+r,z,B('dark_oak_fence'),o)}
      }
      // what carries it
      if(!bridge){ if(!timber){if(by-foot<14)down(x,by-1,z,(a,y,b)=>st(a,y,b),o)}else if(edge&&(c.s+1)%5<.9)down(x,by-1,z,()=>log('spruce_log'),o) }
      else if(timber){if(v!==3&&(edge||v===6)&&c.s>1.5&&c.s<L-1.5&&(c.s+2)%5<.9&&!road(x,z)&&!gone&&(v!==6||edge))down(x,by-1,z,()=>log('spruce_log'),o)}
      else{
        const k=Math.min(spans-1,Math.floor(c.s/sl)),t=(c.s-k*sl)/sl*2-1,drop=Math.round(3.6*(1-Math.sqrt(Math.max(0,1-t*t)))),pier=(k>0&&c.s-k*sl<1)||(k<spans-1&&(k+1)*sl-c.s<1);
        for(let r=1;r<=drop+1&&by-r>=foot;r++)add(x,by-r,z,full(c,by-r),o); if(pier&&!road(x,z)){down(x,by-1,z,(a,y,b)=>st(a,y,b),o);if(edge)for(const[a,b]of DV)if(wet(x+a,z+b)&&!road(x+a,z+b))add(x+a,ht(x+a,z+b),z+b,slab('stone_brick'),o)}
        if((c.s<2||c.s>L-2)&&by-foot<5)down(x,by-1,z,(a,y,b)=>st(a,y,b),o);
      }
    }
    if(bridge){
      const roof=(ry,c,id0,id1)=>{const h=Math.round(ry*2)/2,f=Math.floor(h);if(cellAt(c.x,f,c.z))return;over(c.x,f,c.z,B(id0),o);if(h>f)over(c.x,f+1,c.z,slab(id1),o)};
      if(v===2){const w=trackCols({...it,w:R+1});for(const c of w.cols)roof(c.by+4+(R+2.05-Math.abs(c.p))*.8,c,c.s<1||c.s>L-1?'spruce_planks':'dark_oak_planks',c.s<1||c.s>L-1?'spruce':'dark_oak')}
      if(v===8)for(const c of cols){const k=Math.round(c.s)%12;if(k<6&&Math.abs(c.p)>R-1.1&&c.s>2&&c.s<L-2&&!cellAt(c.x,c.by+3,c.z))drape(c.x,c.by+3,c.z,Math.floor(c.s/12)%2?'blue_wool':'red_wool',(c.x+c.z)&1,c.edge,o)}
      if(v===4)for(const c of cols)if(Math.abs(c.s-leaf+1)<.75){if(c.edge)for(let r=1;r<=5;r++)over(c.x,c.by+r,c.z,log('dark_oak_log'),o);over(c.x,c.by+6,c.z,B('dark_oak_planks'),o)}
        else if(c.edge&&!up)for(let k=1;k<4;k++)if(Math.abs(c.s-leaf-k+.5)<.5)over(c.x,c.by+5-k,c.z,B('iron_bars'),o);
      if(v===5&&L>9)for(const m of L>22?[4,L-4]:[L/2])for(const c of trackCols({...it,w:R+.6}).cols)if(Math.abs(c.s-m)<1.1){const side=Math.abs(c.p)>R-.2;for(let r=side?0:4;r<=6;r++)over(c.x,c.by+r,c.z,st(c.x,c.by+r,c.z),o);if((c.x+c.z)&1)over(c.x,c.by+7,c.z,B('stone_bricks'),o)}
    }
    // clear ground where it lands
    for(const c of cols)if(!c.edge&&(bridge?(c.s<1&&it.g0)||(c.s>L-1&&it.g1):c.s>L-1.5)){const f=standAt(c.x,c.z);for(let r=0;r<3;r++)if(f+r>c.by)over(c.x,f+r,c.z,0,o)}
  }
  function flight(it,o){ // one straight run of stair blocks: returns the level it reached
    const {x,z,run,side,j0,j1,rails,n,timber}=it,[ux,uz]=DV[run],[vx,vz]=DV[side],mat=timber?'spruce':'stone_brick';let cur=it.cur,i=0;
    for(;i<n;i++){
      const cx=x+ux*i,cz=z+uz*i,g=standAt(cx,cz);if(cur<g){for(let j=j0;j<=j1;j++)for(let r=0;r<3;r++)over(cx+vx*j,g+r,cz+vz*j,0,o);return{cur,i,done:true}}
      for(let j=j0;j<=j1;j++){const a=cx+vx*j,b=cz+vz*j,e=rails.includes(j);over(a,cur,b,e?(timber?B('dark_oak_planks'):mix(SB,a,cur,b)):stairs(mat,opp(run)),o);for(let r=1;r<=3;r++)over(a,cur+r,b,0,o);if(e)over(a,cur+1,b,B(timber?'spruce_fence':'cobblestone_wall'),o);
        if(!timber)down(a,cur-1,b,(p,q,r)=>mix(SB,p,q,r),o);else{if(!e&&cur>standAt(a,b))add(a,cur-1,b,stairs(mat,run,'top'),o);if(e&&i%4===1)down(a,cur-1,b,()=>log('spruce_log'),o)}}
      cur--;
    }
    return{cur,i,done:false};
  }
  function pad(x0,z0,x1,z1,y,open,timber,o){ // a landing; open(x,z,d) says which edges stay clear
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
      if(cellAt(x,y,z))continue;over(x,y,z,timber?B('spruce_planks'):mix(SB,x,y,z),o);for(let r=1;r<=3;r++)over(x,y+r,z,0,o);
      const e=[x===x1&&1,z===z1&&2,x===x0&&3,z===z0&&4].filter(Boolean).map(d=>d&3);if(e.some(d=>!open(x,z,d)&&!cellAt(x+DV[d][0],y+1,z+DV[d][1])))over(x,y+1,z,B(timber?'spruce_fence':'cobblestone_wall'),o);
      if(!timber)down(x,y-1,z,(a,b,c)=>mix(SB,a,b,c),o);else if((x===x0||x===x1)&&(z===z0||z===z1))down(x,y-1,z,()=>log('spruce_log'),o);
    }
  }
  function buildCorner(it,o){ // out from the wall, a landing, then a quarter turn
    const {x,z,Y,d,turn:t,hw}=it,[ux,uz]=DV[d],[tx,tz]=DV[t],total=Y-standAt(x+ux*(hw+4),z+uz*(hw+4)),n1=Math.max(1,Math.ceil(total/2));
    pad(Math.min(x-tx*hw,x+tx*hw)-Math.abs(ux)*0,Math.min(z-tz*hw,z+tz*hw),Math.max(x-tx*hw,x+tx*hw),Math.max(z-tz*hw,z+tz*hw),Y,(a,b,e)=>(e===d||e===opp(d))&&Math.abs((a-x)*tx+(b-z)*tz)<hw,false,o);
    const f=flight({x:x+ux,z:z+uz,run:d,side:t,j0:-hw,j1:hw,rails:[-hw,hw],n:n1,cur:Y},o);if(f.done)return;
    const cx=x+ux*(1+f.i+hw),cz=z+uz*(1+f.i+hw);
    pad(cx-hw,cz-hw,cx+hw,cz+hw,f.cur,(a,b,e)=>(e===opp(d)&&Math.abs((a-cx)*tx+(b-cz)*tz)<hw)||(e===t&&Math.abs((a-cx)*ux+(b-cz)*uz)<hw),false,o);
    {const[a,b]=[cx+ux*hw-tx*hw,cz+uz*hw-tz*hw];over(a,f.cur+1,b,B('stone_bricks'),o);over(a,f.cur+2,b,B('lantern',{hanging:'false'}),o)}
    flight({x:cx+tx*(hw+1),z:cz+tz*(hw+1),run:t,side:d,j0:-hw,j1:hw,rails:[-hw,hw],n:60,cur:f.cur},o);
  }
  function buildHelix(it,o){ // an open spiral around a mast
    const {x,z,Y,side:d,r:R}=it,b=standAt(x,z),a0=Math.atan2(-DV[d][1],-DV[d][0]),hand=it.hand||1,rise=R<2?8:7;
    for(let q=Y+3;q>=b;q--)over(x,q,z,log('dark_oak_log'),o);over(x,Y+4,z,B('lantern',{hanging:'false'}),o);down(x,b-1,z,()=>log('dark_oak_log'),o);
    // landing from the door to the mast
    const W=Math.ceil(R+1);for(let k=0;k<=W;k++)for(let j=-1;j<=1;j++){const px=x-DV[d][0]*k+DV[cw(d)][0]*j,pz=z-DV[d][1]*k+DV[cw(d)][1]*j;if(k===0||(k===1&&hand*j>0)||cellAt(px,Y,pz))continue;over(px,Y,pz,B('spruce_planks'),o);for(let r=1;r<=3;r++)over(px,Y+r,pz,0,o)}
    const top=new Set();for(let k=1;k<=W;k++)for(let j=-1;j<=1;j++)if(!(k===1&&hand*j>0))top.add((x-DV[d][0]*k+DV[cw(d)][0]*j)+','+(z-DV[d][1]*k+DV[cw(d)][1]*j));
    const cells=[];for(let i=-W-1;i<=W+1;i++)for(let j=-W-1;j<=W+1;j++){const h=Math.hypot(i,j);if(h<.5||h>R+1.05)continue;let a=(Math.atan2(j,i)-a0)*hand;while(a<-.01)a+=2*Math.PI;while(a>=2*Math.PI-.01)a-=2*Math.PI;cells.push([i,j,h,a])}
    for(const pass of[0,1])for(const[i,j,h,a]of cells){const px=x+i,pz=z+j,rail=h>R;
      for(let t=0;t<14;t++){
        const y=Y-(t+a/(2*Math.PI))*rise,q=Math.round(y*2)/2,half=q!==Math.floor(q),by=half?Math.floor(q)+1:q;if(by<b-(half?0:1)||by<b)break;if(cellAt(px,by,pz)||(top.has(px+','+pz)&&by>Y-3.5))continue;
        if(!pass){if(rail)continue;over(px,by,pz,half?slab('spruce'):B('spruce_planks'),o);for(let r=1;r<3;r++)if(!get(px,by+r,pz)||REG[get(px,by+r,pz)].name.includes('leaves'))over(px,by+r,pz,0,o)}
        else if(rail&&by>b+1&&!get(px,by,pz)){over(px,by,pz,B('dark_oak_planks'),o);if(!get(px,by+1,pz))over(px,by+1,pz,B('spruce_fence'),o)}
      }}
    for(let k=2;k<=W;k++)for(const j of[-1,1]){const px=x-DV[d][0]*k+DV[cw(d)][0]*j,pz=z-DV[d][1]*k+DV[cw(d)][1]*j;if(!cellAt(px,Y+1,pz)&&k>R+.5)over(px,Y+1,pz,B('spruce_fence'),o)}
  }
  function buildLadder(it,o){ // a hoist platform with a ladder down its post
    const {x,z,Y,side:d}=it,[dx,dz]=DV[d],[vx,vz]=DV[cw(d)];
    for(let k=0;k<2;k++)for(let j=-1;j<=1;j++){const a=x+dx*k+vx*j,b=z+dz*k+vz*j;if(cellAt(a,Y,b))continue;over(a,Y,b,B('spruce_planks'),o);for(let r=1;r<=3;r++)over(a,Y+r,b,0,o);if(j&&k){over(a,Y+1,b,B('spruce_fence'),o);down(a,Y-1,b,()=>log('spruce_log'),o)}}
    const a=x+dx,b=z+dz,e=a+dx,f=b+dz;for(let y=Y-1;y>=standAt(a,b);y--)over(a,y,b,log('spruce_log'),o);for(let y=Y;y>=standAt(e,f);y--)over(e,y,f,B('ladder',{facing:DIRN[d]}),o);
    for(let r=1;r<=3;r++)over(e,Y+r,f,0,o);
    const p=x+vx+dx,q=z+vz+dz;for(let r=1;r<5;r++)over(p,Y+r,q,r<2?B('spruce_fence'):log('dark_oak_log'),o);for(let k=1;k<3;k++)over(p+dx*k,Y+4,q+dz*k,B('dark_oak_fence'),o);for(let r=1;r<4;r++)over(p+dx*2,Y+r,q+dz*2,B('iron_bars'),o);over(p+dx*2,Y,q+dz*2,B('barrel',{facing:'up',open:'false'}),o);
  }
  // ---- decks and each other: steps between levels, gangways across small gaps
  function linkDecks(){
    const BK=globalBlock;
    const done=new Set();
    for(const A of decks)for(let d=0;d<4;d++){
      skin(A.th);const o=deckOwner.get(A),quay=A.v===2||A.v===5,[dx,dz]=DV[d],[sx,sz]=DV[cw(d)],len=d&1?A.z1-A.z0+1:A.x1-A.x0+1, meets=new Map();
      for(let a=0;a<len;a++){
        let x=d===1?A.x1:d===3?A.x0:A.x0+a,z=d===2?A.z1:d===0?A.z0:A.z0+a;for(let k=0;k<len&&!deckHas(A,x,z);k++){x-=dx;z-=dz} // round decks curve inwards
        if(surf.get(x+','+z)!==A.y)continue;
        for(let g=1;g<=6;g++){const X=x+dx*g,Z=z+dz*g;if(cellAt(X,A.y,Z)||cellAt(X,A.y+1,Z)||ht(X,Z)>A.y+1)break;if(deckHas(A,X,Z))break;
          const B=decks.find(t=>t!==A&&deckHas(t,X,Z)&&surf.get(X+','+Z)===t.y&&Math.abs(t.y-A.y)<=7);if(B){const k=B.id+'|'+(g>1);if(!meets.has(k))meets.set(k,{B,l:[]});meets.get(k).l.push([x,z,g]);break}}
      }
      for(const{B,l}of meets.values()){
        const df=A.y-B.y,m=l[l.length>>1],g=m[2],pair=Math.min(A.id,B.id)+'|'+Math.max(A.id,B.id),wide=l.length>4?1:0; if(done.has(pair))continue;
        const row=l.filter(e=>Math.abs((d&1?e[1]-m[1]:e[0]-m[0]))<=wide&&e[2]===g);
        if(g===1){ // touching
          if(df<2)continue; done.add(pair);
          let room=true;for(let k=1;k<=df;k++)if(surf.get((m[0]+dx*k)+','+(m[1]+dz*k))!==B.y)room=false;
          for(const[x,z]of row){over(x,A.y+1,z,0,o);
            if(room)for(let k=0;k<df;k++){const X=x+dx*(k+1),Z=z+dz*(k+1),by=A.y-k;over(X,by,Z,stairs(quay?'stone_brick':'spruce',opp(d)),o);for(let r=1;r<=3;r++)over(X,by+r,Z,0,o);for(let q=by-1;q>B.y;q--)over(X,q,Z,quay?mix(SB,X,q,Z):BK('spruce_planks'),o)}}
          if(!room){const[x,z]=m;for(let q=B.y+1;q<=A.y;q++){if(q<A.y)over(x,q,z,log('spruce_log'),o);over(x+dx,q,z+dz,BK('ladder',{facing:DIRN[d]}),o)}}
        }else if(g>1&&Math.abs(df)<=1){ // a gap: lay a gangway, or a boardwalk where the ground is dry
          done.add(pair); const hi=Math.max(A.y,B.y);
          for(const[x,z]of row){
            for(const[X,Z,Y]of[[x,z,A.y],[x+dx*g,z+dz*g,B.y]])over(X,Y+1,Z,0,o);
            for(let k=1;k<g;k++){const X=x+dx*k,Z=z+dz*k,dry=!wet(X,Z)&&ht(X,Z)>=hi,e=d&1?z-m[1]:x-m[0];
              if(dry){over(X,ht(X,Z),Z,0,o);set(X,ht(X,Z)-1,Z,BK('spruce_planks'),GR);continue}
              const low=df>0?k>=g/2:df<0?k<g/2:false; over(X,hi,Z,df?slab('spruce',low?'bottom':'top'):slab((X+Z)%5===0?'dark_oak':'spruce','top'),o);for(let r=1;r<=3;r++)over(X,hi+r,Z,0,o);surf.set(X+','+Z,hi);
              if(g>3&&k===g>>1&&Math.abs(e)===wide)down(X,hi-1,Z,()=>log('spruce_log'),o);
            }
          }
          if(g>2)for(const s of[-1,1])for(let k=1;k<g;k++){const X=m[0]+dx*k+sx*s*(wide+1),Z=m[1]+dz*k+sz*s*(wide+1);if(wet(X,Z)||hi-ht(X,Z)>1){if(!get(X,hi,Z)&&!cellAt(X,hi,Z)){add(X,hi,Z,slab('dark_oak','top'),o);add(X,hi+1,Z,BK('spruce_fence'),o)}}}
        }
      }
    }
  }
  // ---- canopies and each other
  function canopyLayout(){
    const all=items.filter(i=>i.t==='canopy'), free=all.filter(i=>!i.k), H=[3,4,5], par=new Map(free.map(i=>[i,i])), root=i=>{while(par.get(i)!==i)i=par.get(i);return i}, top=new Map(free.map(i=>[i,i.y+H[i.s]]));
    const gap=(a,b)=>[Math.max(a.x0-b.x1,b.x0-a.x1),Math.max(a.z0-b.z1,b.z0-a.z1)];
    for(const a of free)for(const b of free)if(a.id<b.id&&Math.abs(top.get(a)-top.get(b))<=2){const[g,h]=gap(a,b);if(g<=1&&h<=1&&g+h<2)par.set(root(b),root(a))}
    const groups=new Map();for(const i of free){const r=root(i);if(!groups.has(r))groups.set(r,[]);groups.get(r).push(i)}
    const joint=new Map(), cover=new Map();
    const near=(x,z,t)=>{for(const[a,b]of DV)for(const e of[0,1,-1,2,-2])if(awnings.has((x+a)+','+(z+b)+','+(t+e)))return t+e;return null};
    for(const g of groups.values()){
      g.sort((a,b)=>a.id-b.id);let T=Math.max(...g.map(i=>top.get(i))),aw=null;const U=new Map();
      for(const i of g)for(let x=i.x0;x<=i.x1;x++)for(let z=i.z0;z<=i.z1;z++){if(aw===null&&(x===i.x0||x===i.x1||z===i.z0||z===i.z1))aw=near(x,z,top.get(i))}
      if(g.length===1&&aw===null){for(let x=g[0].x0;x<=g[0].x1;x++)for(let z=g[0].z0;z<=g[0].z1;z++)if(!cellAt(x,T,z))cover.set(x+','+z,{by:T,g:g[0].id,i:g[0]});continue}
      if(aw!==null)T=aw; // hang at the height of the awning it meets
      for(const i of g)for(let x=i.x0;x<=i.x1;x++)for(let z=i.z0;z<=i.z1;z++)if(!U.has(x+','+z)&&!cellAt(x,T,z)&&!awnings.has(x+','+z+','+T))U.set(x+','+z,i);
      // distance from the open edge of the whole shape: that is what the roof climbs by
      const D=new Map();let q=[];const k=(x,z)=>x+','+z;
      for(const c of U.keys()){const[x,z]=num(c);if(DV.some(([a,b])=>!U.has(k(x+a,z+b))&&!cellAt(x+a,T,z+b))||[[1,1],[1,-1],[-1,1],[-1,-1]].some(([a,b])=>!U.has(k(x+a,z+b))&&!cellAt(x+a,T,z+b))){D.set(c,0);q.push(c)}}
      while(q.length){const n=[];for(const c of q){const[x,z]=num(c);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const e=k(x+a,z+b);if(U.has(e)&&!D.has(e)){D.set(e,D.get(c)+1);n.push(e)}}}q=n}
      const kinds=new Set(g.map(i=>i.v)), slope=v=>v===2||v===5, mixed=kinds.size>1&&![...kinds].every(v=>[0,1,4].includes(v));
      for(const i of g)joint.set(i,{T,U,D,cap:mixed?2:[...kinds].every(slope)?4:2});
      for(const[c,i]of U)cover.set(c,{by:T,g:g[0].id,i});
    }
    for(const i of all)if(i.k){const q=byKey.get(i.k);if(q)for(const[x,z]of wallSpan(q,i.d,[2,3,4][i.s])){const c=x+','+z;if(!cellAt(x,q.Y+3,z)&&!cover.has(c))cover.set(c,{by:q.Y+3,g:'w'+i.id,i})}}
    return{joint,cover,at:(x,z)=>{const c=cover.get(x+','+z);return c&&!c.i.k?c.by:undefined}};
  }
  function buildJoined(it,o){ // one member of a group: draws its own cells under the shared roof
    const {T,U,D,cap}=roofs.joint.get(it),{v}=it,cloth=CLOTH[v],k=(x,z)=>x+','+z,lift=c=>SK===5&&cloth?0:Math.min(D.get(c)??0,cap),long=it.x1-it.x0>=it.z1-it.z0;
    for(const[c,own2]of U){
      if(own2!==it)continue; const[x,z]=num(c),up=lift(c),by=T+up; if(cellAt(x,by,z))continue;
      const inside=(a,b)=>U.has(k(x+a,z+b)), wallAt=(a,b)=>cellAt(x+a,T-1,z+b)||cellAt(x+a,T,z+b), awn=(a,b)=>awnings.has(k(x+a,z+b)+','+T), open=(a,b)=>!inside(a,b)&&!wallAt(a,b)&&!awn(a,b);
      const seam=DV.some(([a,b])=>{const n=U.get(k(x+a,z+b));return n&&n.v!==v&&n.id<it.id}), f=DV.findIndex(([a,b])=>inside(a,b)&&lift(k(x+a,z+b))>up);
      if(seam&&!(cloth&&DV.every(([a,b])=>{const n=U.get(k(x+a,z+b));return!n||CLOTH[n.v]})))over(x,by,z,B('dark_oak_planks'),o); // a beam where two kinds of roof meet
      else if(cloth)drape(x,by,z,cloth,(long?x:z)&1,DV.some(([a,b])=>open(a,b)),o);
      else if(v===2)over(x,by,z,f<0?slab('dark_oak'):stairs(worn('dark_oak',x,by,z),f),o);
      else if(v===5)over(x,by,z,B('hay_block',{axis:f>=0&&f&1?'x':'z'}),o);
      else if(v===6){if(up===0||(x+z)%3===0){over(x,T,z,B('dark_oak_fence'),o);if((x+z)%3===0)add(x,T-1,z,B('lantern',{hanging:'true'}),o)}}
      else{over(x,T,z,(long?x:z)%2===0||up===0?slab('spruce','top'):rnd(x,by,z,63)<.6?LEAF():0,o);if(rnd(x,by+1,z,63)<.4)add(x,T+1,z,LEAF(),o)}
      if(up>0&&v!==3&&v!==6&&DV.some(([a,b])=>{const n=k(x+a,z+b);return U.has(n)&&lift(n)<up-1}))over(x,by-1,z,B('dark_oak_planks'),o);
      // shared posts: only on the corners of the whole shape, and along its open sides
      const ox=open(1,0)||open(-1,0),oz=open(0,1)||open(0,-1),inner=!ox&&!oz&&[[1,1],[1,-1],[-1,1],[-1,-1]].some(([a,b])=>open(a,b)&&inside(a,0)&&inside(0,b)), wall=DV.findIndex(([a,b])=>cellAt(x+a,T-1,z+b));
      if(wall>=0){if((x+z)%3===0)add(x,by-1,z,stairs('spruce',wall,'top'),o)}
      else if((ox&&oz)||inner||(ox&&z%7===0&&open(ox&&open(1,0)?1:-1,1)&&open(open(1,0)?1:-1,-1))||(oz&&x%7===0&&open(1,open(0,1)?1:-1)&&open(-1,open(0,1)?1:-1)))down(x,by-1,z,()=>B(v===2||v===5?'dark_oak_fence':'spruce_fence'),o);
    }
    const cx=(it.x0+it.x1)>>1,cz=(it.z0+it.z1)>>1;if(v!==6&&U.get(k(cx,cz))===it){const y=T+lift(k(cx,cz))-1;if(get(cx,y+1,cz))add(cx,y,cz,B('lantern',{hanging:'true'}),o)}
  }
  function seating(it,o){ // a canopy over a deck becomes somewhere to sit
    if(it.k||it.x1-it.x0<4||it.z1-it.z0<4||it.v===6)return; const cx=(it.x0+it.x1)>>1,cz=(it.z0+it.z1)>>1,y=surf.get(cx+','+cz); if(y===undefined||y+1!==it.y)return;
    const long=it.x1-it.x0>=it.z1-it.z0,n=(long?it.x1-it.x0:it.z1-it.z0)>7?1:0;for(let a=-n;a<=n;a++)for(let b=-1;b<2;b++)if(surf.get((long?cx+a:cx+b)+','+(long?cz+b:cz+a))!==y||get(long?cx+a:cx+b,y+1,long?cz+b:cz+a))return;
    for(let a=-n;a<=n;a++){const p=b=>long?[cx+a,cz+b]:[cx+b,cz+a],[x,z]=p(0);over(x,y+1,z,slab('dark_oak','top'),o);if(a===0)over(x,y+2,z,B('potted_poppy'),o);for(const b of[-1,1]){const[X,Z]=p(b);over(X,y+1,Z,stairs('spruce',long?(b<0?0:2):(b<0?3:1)),o)}}
  }
  function strings(){ // canopies that face each other across a lane are joined by strings of lanterns
    const pairs=new Map();
    for(const[c,A]of roofs.cover){const[x,z]=num(c);for(const d of[1,2]){const[dx,dz]=DV[d];if(roofs.cover.has((x+dx)+','+(z+dz)))continue;
      for(let g=2;g<=8;g++){const X=x+dx*g,Z=z+dz*g,E=roofs.cover.get(X+','+Z);if(cellAt(X,A.by,Z))break;if(!E)continue;if(E.g!==A.g&&Math.abs(E.by-A.by)<=1&&g>2){const k=[A.g,E.g].sort().join('|')+d;if(!pairs.has(k))pairs.set(k,[]);pairs.get(k).push({x,z,d,g,y:Math.max(A.by,E.by),i:A.i})}break}}}
    for(const l of pairs.values()){l.sort((a,b)=>a.x+a.z-b.x-b.z);const m=l.length>>1;l.forEach((e,n)=>{if((n-m)%5)return;const o=canopyOwner.get(e.i),[dx,dz]=DV[e.d];skin(e.i.th);
      for(let k=1;k<e.g;k++)if(get(e.x+dx*k,e.y,e.z+dz*k)||cellAt(e.x+dx*k,e.y,e.z+dz*k))return;
      for(let k=1;k<e.g;k++){add(e.x+dx*k,e.y,e.z+dz*k,B('dark_oak_fence'),o);if(k&1^(e.g&1))add(e.x+dx*k,e.y-1,e.z+dz*k,B('lantern',{hanging:'true'}),o)}})}
  }
  // ---- buildings of the other themes
  function mixAt(t,x,y,z){const r=rnd(x,y,z,9);return B(t.find(m=>r<=m[0])[1])}
  function neon(c){return B(c==='white'?'sea_lantern':c+'_concrete')}
  function beam(m,ax='y'){return propKind(m.frame)==='log'?log(m.frame,ax):B(m.frame)}
  function doorSteps(q,d,M,sm,fill){const Y=q.Y,f=opp(d);for(let k=0;k<9;k++){const[bx,bz]=at(q,d,M,1+k);if(Y-k<standAt(bx,bz))break;for(const a of k||Y>standAt(...at(q,d,M,1))?[M-1,M,M+1]:[M]){const[cx,cz]=at(q,d,a,1+k);if(Y-k<standAt(cx,cz))continue;add(cx,Y-k,cz,stairs(sm,f),q.o);for(let by=Y-k-1;by>=standAt(cx,cz);by--)add(cx,by,cz,mixAt(fill,cx,by,cz),q.o)}}}
  function themeShell(q){
    const {m,x,y,z,l,c,X,Y,Z,S,H,o,g}=q,T=m.look,above=q.up;
    for(let i=0;i<S;i++)for(let k=0;k<S;k++)set(X+i,Y,Z+k,B(m.floor),o);
    for(let i=0;i<4;i++){
      const dx=i===0||i===3?-1:1, dz=i<2?-1:1, a=C(l,x+dx,y,z)===c, b=C(l,x,y,z+dz)===c, e=C(l,x+dx,y,z+dz)===c; if(a&&b&&e)continue;
      const px=X+(dx<0?0:S-1), pz=Z+(dz<0?0:S-1), post=a===b||(a?dx<0:dz<0), ax=a?'x':'z';
      for(let r=0;r<H;r++){let id;
        if(T==='modern')id=B(m.wall);
        else if(T==='japanese')id=g&&r===0?mixAt(SB,px,Y,pz):post?beam(m):r===0||r===H-1?beam(m,ax):B(m.wall);
        else if(T==='nether')id=g&&r===0?mixAt(m.base,px,Y,pz):post?beam(m):r===0||r===H-1?beam(m,ax):B(m.wall);
        else if(T==='end')id=r===0||r===H-1?B(m.band):post?beam(m):B(m.wall);
        else if(T==='steam')id=r===0||r===H-1?B(m.metal):g&&r===1?B('polished_andesite'):log(m.frame);
        else if(T==='desert')id=r===H-1?B(m.band):mixAt(m.mix,px,Y+r,pz);
        else id=post&&!a&&!b&&(i+x+z)%2===0&&r>0&&r<H-1?neon(m.neon):B(r===0?m.frame:m.wall);
        set(px,Y+r,pz,id,o)}
    }
  }
  function themeSide(q,d,e){
    if(q.m.look==='nether'||q.m.look==='end')return outerSide(q,d,e);
    const {m,x,y,z,Y,S,H,o,g,sd}=q,{M,n,door,openAir,balcony,bury,shore,base,f,ax,deck,shop,onDeck,roofed,end}=e,T=m.look,R=(a,b,c,k)=>rnd(a+sd,b,c,k),v=R(x,y*7+d,z,1),v2=R(x,y*3+d,z,2);
    const out=(a,r,id,k=1)=>{const[bx,bz]=at(q,d,a,k);add(bx,Y+r,bz,id,o)}, top=H-2, live=openAir&&!door&&!balcony, isDoor=door||balcony;
    const along=a=>{const[x0,z0]=at(q,d,a,0),[x1,z1]=at(q,d,a<M?a-1:a+1,0);return DV.findIndex(([u,w])=>u===x1-x0&&w===z1-z0)}; // direction along the wall, away from its middle
    const pane=T==='modern'?B(m.glazed?'light_blue_stained_glass':'glass_pane'):0;
    const block=(a,r,bx,by,bz)=>{
      if(isDoor&&a===M&&(r===1||r===2))return B(m.door+'_door',{facing:DIRN[f],half:r===1?'lower':'upper',hinge:'left',open:'false'});
      if(shop&&Math.abs(a-M)<(S<7?1:2)&&r>0&&r<4)return r===1?B(T==='cyber'?m.panel:m.floor):r===2?0:B(m.wall);
      if(T==='modern'){
        if(r===0||r===H-1||bury>r)return B(m.wall); if(isDoor)return Math.abs(a-M)===1||m.glazed?pane:B(v2<.5?m.accent:m.wall); if(!live)return B(m.wall);
        if(m.glazed)return a===M&&S>5&&r<H-1&&v<.3?B(m.wall):pane; if(v<.42)return pane; if(v<.66)return r>=2?pane:B(m.wall); if(v<.86)return a<=M?B(m.accent):a===M+1&&S>5?B(m.wall):pane; return a%2?B(m.accent):r>=2&&r<=top&&a===M?pane:B(m.wall);
      }
      if(T==='japanese'){
        if(g&&(r===0||bury>r))return mixAt(SB,bx,by,bz); if(r===0||r===H-1)return beam(m,ax); const paper=B('white_stained_glass_pane');
        if(isDoor)return Math.abs(a-M)===1?paper:S>7&&Math.abs(a-M)===2?beam(m):B(m.wall); if(!live)return a===M?beam(m):B(m.wall);
        if(v<.5)return S>5&&a===M?beam(m):r===1&&v2<.5?B('spruce_planks'):paper; if(v<.75)return Math.abs(a-M)<2&&r>=2&&r<=Math.min(3,top)?(a===M?paper:B('dark_oak_fence')):B(m.wall); return S>5&&(a===2||a===S-3)?beam(m):a===M&&r>=2&&r<=top?paper:B(m.wall);
      }
      if(T==='desert'){
        const w=mixAt(m.mix,bx,by,bz); if(r===H-1)return B(m.band); if(!live||bury>r)return w;
        if(v<.45&&S>5&&Math.abs(a-M)<2&&r>=2&&r<=Math.max(3,top))return a===M?(r===Math.max(3,top)?slab(m.trim,'top'):B('acacia_fence')):r===Math.max(3,top)?stairs(m.trim,(a<M)===(d===0||d===2)?3:1,'top'):B('acacia_fence');
        if(v<.8&&(S>5?a===2||a===S-3:a===M)&&r>=2&&r<=Math.min(3,top))return B('acacia_fence'); return w;
      }
      if(T==='steam'){
        const off=Math.abs(a-M),w=S>5?2:1,rib=S>7&&(a===1||a===S-2); if(r===H-1)return B(a%3===1?m.alt:m.metal); if(r===0)return B(g?'polished_andesite':m.metal);
        if(isDoor)return off===1?(r>2?stairs(m.trim,along(a),'top'):B('glass_pane')):off===2&&S>7?B(m.metal):rib?log(m.frame):B(m.wall); if(!live||bury>r)return a%3===0?log(m.frame):B(m.wall);
        if(v<.32)return off<w&&r<=top?(r===top&&off===1?stairs(m.trim,along(a),'top'):B('glass_pane')):off===w?B(r===2?m.alt:m.metal):B(m.wall); // a tall arched window
        if(v<.5)return r>=2&&r<=top?((a-M)&1&&S>5?log(m.frame):B('glass_pane')):B(r===1?'polished_andesite':m.metal); // a row of workshop windows
        if(v<.66){const d=Math.max(off,Math.abs(r-2));return S>5&&H>4?(off+Math.abs(r-2)<2?B('glass_pane'):d<=1?stairs(m.trim,along(a),r>2?'top':'bottom'):rib?log(m.frame):B(m.wall)):off===0?B(r===2?'glass_pane':m.metal):B(m.wall)} // a porthole
        if(v<.8)return r>=2&&r<=top&&(S>5?a===2||a===S-3:a===M)?B('glass_pane'):r===1&&S>5?log(m.frame,ax):B(m.wall);
        return rib?log(m.frame):S>5&&off===2?B('polished_andesite'):B(m.wall);
      }
      // cyberpunk
      if(r===0)return B((y&1)&&openAir?m.frame:m.frame); if(isDoor)return Math.abs(a-M)===1?B(r>0&&r<=top?m.neon2+'_stained_glass_pane':m.frame):B(m.wall); if(!live||bury>r)return B(a%3===0?m.panel:m.wall);
      // one tint per window, set in a dark frame, with light tubes only as an accent
      const tint=[m.neon,m.neon2,'light_blue','gray','black'][Math.floor(R(x,y*11+d,z,120)*5)],gl=B(tint+'_stained_glass_pane'),tube=neon(m.neon),w=S>5?2:1,off=Math.abs(a-M);
      if(v<.36)return r>=2&&r<=top?(S>7&&off===2?B(m.frame):gl):B(r===1?m.panel:m.frame); // a ribbon along the whole wall
      if(v<.62)return off<w&&r>=1&&r<=top?(S>5||r>1?gl:B(m.panel)):off===w&&S>5?B(m.frame):B(r===H-1?m.frame:m.wall); // a tall bay
      if(v<.84)return r===top&&S>4?(off<=w?tube:B(m.frame)):r>=2&&r<top&&off<w?gl:B(off===w?m.frame:m.panel); // a window under a light tube
      return off===w&&S>5&&r>=2&&r<=top?gl:B(a%3===0?m.panel:m.wall);
    };
    for(let a=1;a<S-1;a++)for(let r=0;r<H;r++){const[bx,bz]=at(q,d,a,0);set(bx,Y+r,bz,block(a,r,bx,Y+r,bz),o)}
    if(T==='desert'&&live&&v<.45&&S>5&&d&1)for(const a of[M-1,M+1]){const[bx,bz]=at(q,d,a,0);set(bx,Y+Math.max(3,top),bz,stairs(m.trim,a<M?0:2,'top'),o)}
    if(!openAir)return; const low=base(M), rng=[end[0]?-1:0,S+(end[1]?1:0)];
    if(door&&!deck&&!shore)doorSteps(q,d,M,T==='japanese'?'stone_brick':m.trim,m.base);
    else if(door&&!deck){for(const a of[M-1,M,M+1])for(const k of[1,2])out(a,0,B(m.floor),k)}
    const railId=T==='modern'?B('glass_pane'):T==='japanese'?B(m.trim+'_fence'):T==='desert'?B('acacia_fence'):B('iron_bars');
    if(balcony){for(let a=M-2;a<=M+2;a++)for(const k of[1,2]){out(a,0,slab(m.trim==='mangrove'?'mangrove':m.trim,'top'),k);if(k===2||a===M-2||a===M+2)out(a,1,railId,k)}for(const a of[M-2,M+2])out(a,-1,stairs(m.trim,f,'top'))}
    if(onDeck&&!door&&!shop){out(1,1,LEAF());out(S-2,1,LEAF())}
    if(T==='modern'){
      if(!g&&!balcony&&v2<.6)for(let a=rng[0];a<rng[1];a++)out(a,0,slab(m.trim,'bottom'));
      if(door&&!roofed){for(const a of[M-1,M,M+1])for(const k of[1,2])out(a,3,slab(m.trim,'bottom'),k);out(M+1,2,B('end_rod',{facing:'down'}))}
      if(g&&!door&&low!==null&&low<=0&&v2>.45&&!onDeck)for(let a=1;a<S-1;a++)if(base(a)===low)out(a,low,LEAF());
      if(live&&v>=.86)out(M,H-1,B('sea_lantern'));
    }else if(T==='japanese'){
      if(g&&!onDeck)for(let a=rng[0];a<rng[1];a++){if(door&&a===M)continue;const b=base(a);if(b!==null&&b<=0){out(a,0,slab('spruce','top'));if(b<0)out(a,b,B('cobblestone_wall'))}}
      if(!roofed)for(const a of S>5?[1,S-2]:[M])if(R(x+a,d,z,121)<.5)out(a,H-2,B('lantern',{hanging:'true'}));
      if(q.up){ // a skirt of roof between the storeys: this is what makes a pagoda
        for(let a=(end[0]?-1:0);a<S+(end[1]?1:0);a++)out(a,H,stairs(m.roof,f));
        for(let a=(end[0]?-2:0);a<S+(end[1]?2:0);a++)out(a,H-1,stairs(m.roof,f),2);
        for(const e2 of[0,1])if(end[e2])out(e2?S+1:-2,H,slab(m.roof),2);
      }else for(const a of S>5?[1,S-2]:[M])out(a,H-1,B('dark_oak_fence'));
      if(door&&v2<.5&&g&&low!==null&&low<=0){out(M-2,Math.min(0,low)+(low<0?0:1),LEAF())}
    }else if(T==='desert'){
      if(!roofed)for(let a=1;a<S-1;a+=2)out(a,H-1,B(m.frame,{axis:d&1?'x':'z'}));
      if(door&&!roofed){const c=['orange_wool','cyan_wool','red_wool','yellow_wool'][Math.floor(v2*4)];for(const a of[M-1,M,M+1])out(a,3,B(a===M?'white_wool':c));out(M+1,2,B('lantern',{hanging:'true'}))}
      if(!g&&live&&!q.up===false&&v>.8&&S>5)for(const a of[M-1,M,M+1]){out(a,0,slab('acacia','top'));for(const r of[1,2])out(a,r,B(r===1?'acacia_trapdoor':'acacia_fence',r===1?{facing:DIRN[d],half:'bottom',open:'true'}:{}));out(a,3,slab('acacia'))}
      if(g&&!door&&low!==null&&low<=0&&v2<.4){out(1,low,B('barrel',{facing:'up',open:'false'}));out(2,low,B('potted_cactus'))}
    }else if(T==='steam'){
      const rod=B('lightning_rod',{facing:'up'}),lie=B('lightning_rod',{facing:d&1?'south':'east'}),btn=B('stone_button',{face:'wall',facing:DIRN[d],powered:'false'}),bottom=g?Math.min(0,low??0):0;
      if(!g&&!balcony)for(let a=rng[0];a<rng[1];a++)out(a,0,slab(m.trim,'bottom'));
      for(let a=1;a<S-1;a+=2)if(!(door||balcony)||Math.abs(a-M)>1)out(a,H-1,stairs(m.trim,f,'top')); // brackets under the cornice
      if(door&&!roofed){for(const a of[M-1,M,M+1])out(a,3,stairs(m.trim,f));for(const a of[M-1,M+1])out(a,2,B('lantern',{hanging:'true'}));if(H>4)out(M,4,B('gold_block'))}
      if(balcony)for(const a of[M-2,M+2])out(a,2,B('lantern',{hanging:'false'}),2);
      if(live&&v>=.8&&H>4){ // a blank wall gets machinery
        if(v2<.3&&S>5){gearAt((a,b,id)=>out(M+a,2+b,id),1,B(m.metal),B('iron_block'));out(M+2,H-2,B(m.alt));out(M-2,1,B(m.alt))}
        else if(v2<.55){for(let a=-1;a<2;a++)for(const r of[1,2,3])out(M+a,r,B(a||r!==2?(a&&r!==2?m.metal:m.alt):'white_concrete'));out(M,2,btn,2);out(M,4,rod);out(M,0,rod)} // a pressure gauge
        else if(v2<.8&&S>5){for(let a=-1;a<2;a++){out(M+a,2,B(a?m.metal:m.alt));out(M+a,3,B(a?m.alt:m.metal))}for(const a of[-1,1]){out(M+a,1,stairs(m.trim,f,'top'));for(let r=4;r<H;r++)out(M+a,r,rod)}out(M,1,B('campfire',{facing:DIRN[d],lit:'true',signal_fire:'false'}))} // a boiler on the wall
        else for(let a=-1;a<2;a++)for(const r of[2,3])out(M+a,r,B('iron_trapdoor',{facing:DIRN[d],half:r===2?'bottom':'top',open:'true'})); // a vent
      }else if(live&&v2<.55){ // pipes with valves, and a run across the top
        const a=v<.5?S-2:1,s=a===1?1:-1;for(let r=bottom;r<H-1;r++)out(a,r,r===2||r===H-2?B(m.alt):rod);if(v2<.3&&S>5&&H>5){for(let k=1;k<S-3;k++)out(a+s*k,H-2,lie);out(a+s*(S-3),H-2,B(m.alt))}out(a,2,btn,2);
      }else if(live&&!g&&q.up===0&&v2>.72){ // a hoist under the roof
        for(const k of[1,2])out(M,H-1,B('stripped_spruce_log',{axis:ax==='x'?'z':'x'}),k);for(let r=2;r<H-1;r++)out(M,r,B('iron_bars'),2);out(M,1,B('barrel',{facing:'up',open:'false'}),2);
      }
      if(g&&!door&&low!==null&&low<=0&&v2>.55){out(1,low,B('barrel',{facing:'up',open:'false'}));out(2,low,B(m.metal));out(2,low+1,rod);if(S>7){out(3,low,B(m.alt));out(S-2,low,B('barrel',{facing:DIRN[d],open:'false'}))}}
    }else{
      if(!g&&!balcony)for(let a=rng[0];a<rng[1];a++)out(a,0,(y&1)?slab(m.trim,'bottom'):v2<.5?slab(m.trim,'top'):0);
      if(door&&!roofed)for(const a of[M-1,M,M+1])out(a,3,a===M?neon(m.neon2):neon(m.neon));
      if(live&&!g&&v2<.34){const a=v<.5?1:S-2;for(let r=0;r<H-1;r++){out(a,r,B('iron_bars'));out(a,r,r%2?neon(m.neon):neon(m.neon2),2)}} // a vertical sign
      else if(live&&v2<.56){const a=S-2;out(a,1,B('light_gray_concrete'));out(a,2,B('iron_trapdoor',{facing:DIRN[d],half:'bottom',open:'false'}))} // air conditioner
      else if(live&&v2<.8){const a=v<.5?1:S-2;for(let r=g?Math.min(0,low??0):0;r<H;r++)out(a,r,B('lightning_rod',{facing:'up'}))} // pipework
      if(g&&!door&&low!==null&&low<=0&&v2>.8){out(1,low,B('purple_concrete'));out(1,low+1,neon(m.neon));out(2,low,B('waxed_cut_copper'))}
    }
  }
  function themeTop(flats,T){ // flat roofs
    if(['end','nether'].includes(flats[0].m.look))return outerTop(flats,T);
    const m=flats[0].m,L=m.look,S=flats[0].S,M=S>>1, mine=(x,z)=>{const o=cellAt(x,T-1,z);return o&&ents[o].c===flats[0].c&&ents[o].flat&&ents[o].Y+ents[o].H===T};
    for(const q of flats){
      const o=q.o,R=k=>rnd(q.X,T,q.Z,k),put=(i,r,k,id)=>{const x=q.X+i,z=q.Z+k;if(!cellAt(x,T+r,z)&&(r===0||kindAt(x,T+r,z)==='air'))set(x,T+r,z,id,o)}, lad=(i,k)=>kindAt(q.X+i,T,q.Z+k)==='ladder';
      for(let i=0;i<S;i++)for(let k=0;k<S;k++)if(!lad(i,k))put(i,0,k,B(L==='desert'||L==='japanese'?m.floor:L==='modern'?m.top:L==='steam'?'dark_oak_planks':(i+k)%4===0?m.panel:m.frame));
      const edge=(i,k)=>DV.some(([a,b])=>!mine(q.X+i+a,q.Z+k+b)&&!cellAt(q.X+i+a,T,q.Z+k+b)), cor=(i,k)=>DV.filter(([a,b])=>!mine(q.X+i+a,q.Z+k+b)).length>1;
      const glassRail=R(130)<.55;
      for(let i=0;i<S;i++)for(let k=0;k<S;k++)if(edge(i,k)){
        if(L==='japanese')put(i,1,k,B(m.trim+'_fence'));
        else if(L==='modern')put(i,1,k,glassRail?B('glass_pane'):slab(m.trim));
        else if(L==='desert'){put(i,1,k,B(m.wall));if(cor(i,k)){put(i,2,k,B(m.wall));put(i,3,k,slab(m.trim))}else if((q.X+i+q.Z+k)&1)put(i,2,k,slab(m.trim))}
        else if(L==='steam'){const d=DV.findIndex(([a,b])=>!mine(q.X+i+a,q.Z+k+b));put(i,1,k,d<0?B(m.metal):stairs(m.trim,opp(d)));if(cor(i,k)){put(i,1,k,B(m.metal));put(i,2,k,B('lightning_rod',{facing:'up'}))}else put(i,2,k,B('iron_bars'))} // a low mansard edge
        else{put(i,1,k,cor(i,k)?B(m.wall):B('iron_bars'));if(cor(i,k))put(i,2,k,neon(m.neon))}
      }
      if(q.up!==0||L==='japanese')continue; const p=R(131), lone=[0,1,2,3].every(d=>!nb(q,d)), clear=(a,b)=>!lad(a,b)&&kindAt(q.X+a,T+1,q.Z+b)==='air';
      if(L==='modern'){
        if(p<.25&&S>5){for(const i of[2,3,4])for(const k of[2,4]){if(clear(i,k)){put(i,1,k,slab(m.trim));put(i,2,k,B('daylight_detector'))}}}
        else if(p<.45){put(M,1,M,B('iron_block'));put(M+1,1,M,B('light_gray_concrete'));put(M,2,M,B('iron_trapdoor',{facing:'north',half:'bottom',open:'false'}))}
        else if(p<.62){for(let k=1;k<S-1;k++)if(clear(S-2,k)){put(S-2,1,k,B(k%2?'grass_block':'smooth_quartz'));if(k%2)put(S-2,2,k,LEAF())}}
        else if(p<.78&&S>5){for(let i=M-1;i<=M+1;i++)for(let k=M-1;k<=M+1;k++){put(i,0,k,B('water'));set(q.X+i,T-1,q.Z+k,B('light_blue_stained_glass'),o)}}
        else if(p<.9)put(M,0,M,B('light_blue_stained_glass'));
      }else if(L==='desert'){
        if(p<.32&&S>5){for(const i of[M-1,M+1])for(const k of[M-1,M+1])for(const r of[1,2])put(i,r,k,B('acacia_fence'));for(let i=M-1;i<=M+1;i++)for(let k=M-1;k<=M+1;k++)put(i,3,k,B(i&1?'orange_wool':'white_wool'));put(M,1,M,B('red_carpet'))}
        else if(p<.6){put(M,1,M,B('barrel',{facing:'up',open:'false'}));put(M,2,M,B('potted_cactus'));put(M+1,1,M,B('hay_block',{axis:'y'}))}
        else if(p<.75)for(let i=M-1;i<=M+1;i++)put(i,1,M,B('orange_carpet'));
      }else if(L==='steam'){
        const smoke=B('campfire',{facing:'north',lit:'true',signal_fire:lone?'true':'false'}),stack=(i,k,h)=>{for(let r=1;r<=h;r++)put(i,r,k,B(r===h||r===2?m.metal:'bricks'));put(i,h+1,k,smoke)}, all=(a,b,c,d)=>{for(let i=a;i<=c;i++)for(let k=b;k<=d;k++)if(!clear(i,k))return false;return true};
        if(p<.3){const h=(lone?5:3)+(S>5?1:0),a=M+(lad(M,M)?1:0);stack(a,M,h);if(S>5){stack(a,M+2<S-1?M+2:M+1,h-2);for(let k=M+1;k<M+2;k++)put(a,2,k,B('lightning_rod',{facing:'south'}))}}
        else if(p<.5&&S>5&&all(M-2,M-2,M+2,M+2)){ // a glass dome on copper ribs
          for(let i=-2;i<3;i++)for(let k=-2;k<3;k++){const d=Math.hypot(i,k);if(d>2.4)continue;const e=Math.max(Math.abs(i),Math.abs(k)),h=e===2?1:e===1?2:3;for(let r=h;r>=(e===2?1:h);r--)put(M+i,r,M+k,!i||!k?B(m.metal):B('yellow_stained_glass'));if(e===2)put(M+i,2,M+k,!i||!k?stairs(m.trim,Math.abs(i)>Math.abs(k)?(i>0?3:1):k>0?0:2):0)}
          for(const i of[-1,1])for(const k of[-1,1])put(M+i,1,M+k,B('yellow_stained_glass'));put(M,4,M,B('lightning_rod',{facing:'up'}))}
        else if(p<.66&&S>5&&all(M-1,M-1,M+1,M+1)){for(const i of[M-1,M+1])for(const k of[M-1,M+1])for(const r of[1,2])put(i,r,k,B('iron_bars'));for(let i=M-1;i<=M+1;i++)for(let k=M-1;k<=M+1;k++){for(const r of[3,4,5])put(i,r,k,B(r===4?m.alt:'spruce_planks'));put(i,6,k,slab(m.trim))}put(M,2,M,B('lightning_rod',{facing:'up'}));put(M,1,M,B('lightning_rod',{facing:'up'}))} // water tank
        else if(p<.8){put(M,1,M,B('polished_andesite'));put(M,2,M,B('iron_bars'));put(M,3,M,B(m.metal));for(const[a,b,e]of[[1,0,0],[-1,0,0],[0,1,1],[0,-1,1]])for(const w of[1,2])if(S>5||w<2)put(M+a*w,3,M+b*w,slab(e?'dark_oak':m.trim,'top'));put(M,4,M,B('lightning_rod',{facing:'up'}))} // a wind rotor
        else if(p<.9&&S>5){put(M,1,M,B('polished_andesite'));put(M,2,M,B(m.metal));for(let e=0;e<3;e++)put(M+e,3+(e>>1),M,B(e===2?m.alt:m.metal));put(M+3,4,M,B('light_blue_concrete'));put(M-1,2,M,B('lantern',{hanging:'false'}));put(M-1,1,M,stairs('dark_oak',3))} // a telescope
        else{put(M,1,M,B(m.metal));put(M+1,1,M,B(m.alt));put(M-1,1,M,B(m.alt));put(M,2,M,B('lightning_rod',{facing:'up'}));put(M+1,2,M,smoke)}
      }else{
        const h=lone?S+3:3;
        if(p<.35){for(let r=1;r<=h;r++)put(M,r,M,r>h-2?B('lightning_rod',{facing:'up'}):B('iron_bars'));for(const[a,b]of DV)put(M+a,h-2,M+b,B('iron_bars'));put(M,h+1,M,neon('red'))}
        else if(p<.55){for(let i=1;i<S-1;i++)for(let r=2;r<=4;r++)put(i,r,M,r===2||r===4||i===1||i===S-2?B('black_concrete'):neon((i+r)%2?m.neon:m.neon2));put(1,1,M,B('iron_bars'));put(S-2,1,M,B('iron_bars'))} // billboard
        else if(p<.72){for(let i=M-1;i<=M;i++)for(let k=M-1;k<=M;k++)for(const r of[1,2,3])put(i,r,k,B(r===2?'waxed_cut_copper':'light_gray_concrete'))}
        else if(p<.86&&S>5)for(let i=M-2;i<=M+2;i++)for(let k=M-2;k<=M+2;k++){const e=Math.max(Math.abs(i-M),Math.abs(k-M));put(i,0,k,e===2?B((i+k)%2?'black_concrete':'verdant_froglight',(i+k)%2?{}:{axis:'y'}):e===1&&k!==M||k===M&&i===M?B('yellow_concrete'):B('black_concrete'))}
        else{put(M,1,M,B('light_gray_concrete'));put(M,2,M,B('iron_trapdoor',{facing:'north',half:'bottom',open:'false'}))}
      }
    }
    if(L!=='desert')for(const q of flats)for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){if(i>=0&&i<S&&k>=0&&k<S)continue;const x=q.X+i,z=q.Z+k;if(!cellAt(x,T-1,z)&&!cellAt(x,T,z))add(x,T,z,L==='modern'?slab(m.trim,'top'):slab(m.trim,'bottom'),q.o)}
  }
  function dome(q){
    const T=q.Y+q.H,{S,m,o}=q,M=S>>1,R=M+.45, hi=q.y>=2?1.35:1;
    for(let i=0;i<S;i++)for(let k=0;k<S;k++){const e=Math.min(i,k,S-1-i,S-1-k)===0,d=Math.hypot(i-M,k-M),x=q.X+i,z=q.Z+k;
      if(d>R-.2){set(x,T,z,B(m.floor),o);if(e){add(x,T+1,z,B(m.wall),o);if((i===0||i===S-1)&&(k===0||k===S-1)){add(x,T+2,z,B(m.wall),o);add(x,T+3,z,slab(m.trim),o)}}continue}
      if(d>R-1.2)set(x,T,z,B(m.band),o);
      const h=Math.sqrt(Math.max(0,R*R-d*d))*hi, lower=Math.sqrt(Math.max(0,R*R-(d+1)*(d+1)))*hi;for(let y=Math.max(1,Math.floor(lower));y<=Math.round(h);y++)add(x,T+y,z,B(m.dome),o)}
    const t=T+Math.round(R*hi);for(const y of[1,2])add(q.X+M,t+y,q.Z+M,y===1?B('gold_block'):B('end_rod',{facing:'up'}),o);
  }
  function curvedRoof(tops,T,L,H0rects){ // shallow eaves that sweep up at the corners, steep towards the ridge
    const {m,S}=tops[0],set2=new Map(tops.map(q=>[q.x+','+q.z,q])),hm=new Map();
    for(const[x0,z0,x1,z1]of H0rects){
      const X0=L.ox+x0*S,X1=L.ox+x1*S+S-1,Z0=L.oz+z0*S,Z1=L.oz+z1*S+S-1;
      for(let x=X0-2;x<=X1+2;x++)for(let z=Z0-2;z<=Z1+2;z++){
        const l=x-X0,r=X1-x,u=z-Z0,w=Z1-z,t=Math.min(l,r,u,w),f=t===u?2:t===w?0:t===l?1:3,flat=(t===u&&t===w)||(t===l&&t===r&&t<=u&&t<=w),tip=Math.min(l,r)<0&&Math.min(u,w)<0?Math.min(l,r)+Math.min(u,w):0;
        const cx=Math.floor((x-L.ox)/S),cz=Math.floor((z-L.oz)/S);if(t<0&&!set2.has(cx+','+cz)&&(cellAt(x,T-1,z)||cellAt(x,T,z)))continue;
        const k=x+','+z,old=hm.get(k);if(!old||t>old.t){const e=set2.get(Math.min(Math.max(cx,x0),x1)+','+Math.min(Math.max(cz,z0),z1));hm.set(k,{x,z,t,f,flat,tip,o:e.o})}
      }
    }
    for(const{x,z,t,f,flat,tip,o}of hm.values()){
      const put=(y,id)=>{if(!cellAt(x,y,z)&&(t>=0||!get(x,y,z)))set(x,y,z,id,o)};
      if(t===-2){put(T-1,slab(m.roof,'top'));if(tip<=-3)put(T,slab(m.roof));if(tip===-4){put(T,B(FULL[m.roof]));put(T+1,slab(m.roof))}}
      else if(t===-1)put(T,slab(m.roof));
      else if(t===0)put(T,B(FULL[m.roof]));
      else{put(T+t,flat?B(FULL[m.roof]):stairs(worn(m.roof,x,T+t,z),f));if(flat)put(T+t+1,slab(m.trim))}
    }
    for(const q of tops){const M=S>>1,e=hm.get((q.X+M)+','+(q.Z+M));if(e&&e.flat&&[0,1,2,3].every(d=>!nb(q,d))){for(const r of[1,2])set(q.X+M,T+e.t+r,q.Z+M,r===1?B('gold_block'):B('lightning_rod',{facing:'up'}),q.o)}}
  }
  function themedDeco(k,h){
    if(FARMS.has(k))return farmPiece(k,h);
    if(FANTASY.has(k))return fantasyDeco(k,h);if(NORTH.has(k))return northDeco(k,h);
    const {p,F,AX,s,x,y,z,o,r}=h, FE=n=>B(n+'_fence'), lampBlock=h.th===5?B('pearlescent_froglight',{axis:'y'}):B('sea_lantern'), box=(a,b,c,d,e,f,id)=>{for(let i=a;i<=d;i++)for(let j=b;j<=e;j++)for(let q=c;q<=f;q++)p(i,j,q,typeof id==='function'?id(i,j,q):id)};
    switch(k){
      // modern
      case'pool':{const w=[2,3,4][s],e=[1,2,3][s];for(let i=-w-1;i<=w+1;i++)for(let j=-e-1;j<=e+1;j++){const rim=Math.abs(i)>w||Math.abs(j)>e;const[a,b]=spot(x,z,r,i,j);if(cellAt(a,y-1,b))continue;set(a,y-1,b,B(rim?'smooth_quartz':'water'),o);if(!rim&&y<=ht(a,b)+1)set(a,y-2,b,B('light_blue_concrete'),o);over(a,y,b,0,o)}p(-w-1,0,0,B('ladder',{facing:DIRN[F(1)]}));p(w+1,0,-1,slab('smooth_quartz'));p(w+1,0,1,LEAF());break}
      case'sunbed':for(let n=0;n<=s;n++){const i=n*3;p(i,0,0,stairs('smooth_quartz',F(0)));p(i,0,1,slab('smooth_quartz'));p(i,0,2,slab('smooth_quartz'));if(n<s||!s){for(const q of[0,1,2])p(i+1,q,0,B('iron_bars'));for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)p(i+1+a,3,b,slab(a||b?'smooth_quartz':'smooth_quartz'))}}break;
      case'streetlight':{const h2=[4,5,7][s];for(let q=0;q<h2;q++)p(0,q,0,B(q?'iron_bars':'gray_concrete'));for(let a=0;a<=1+(s>1);a++)p(a,h2,0,slab('polished_andesite'));p(1+(s>1),h2-1,0,B('sea_lantern'));break}
      case'car':{const c=['red','light_blue','white','yellow'][Math.floor(rnd(x,1,z,140)*4)]+'_concrete',L=2+(s>1);for(const i of[-L+1,L-1])for(const j of[0,2])p(i,0,j,B('black_concrete'));box(-L,1,0,L,1,2,B(c));box(-L+1,2,0,L-2,2,2,(i,j,q)=>B('light_gray_stained_glass'));box(-L+1,3,0,L-2,3,2,slab('smooth_quartz'));for(const j of[0,2]){p(L,1,j,B('sea_lantern'));p(-L,1,j,B('red_stained_glass'))}break}
      case'sculpture':{const n=[2,3,5][s];p(0,0,0,B('light_gray_concrete'));for(let q=1;q<=n;q++){p(q%2?0:1,q,0,B('smooth_quartz'));p(q%2?1:0,q,q%3-1,B('orange_concrete'))}break}
      case'hedge':{const n=1+s;box(-n,0,0,n,0,0,B('smooth_quartz'));box(-n,1,0,n,1+(s>1),0,LEAF());break}
      // japanese
      case'torii':{const w=[1,2,3][s],h2=[3,4,6][s];for(const i of[-w,w])for(let q=0;q<h2;q++)p(i,q,0,q?B('mangrove_log',{axis:'y'}):B('polished_blackstone_bricks'));for(let i=-w-1;i<=w+1;i++){p(i,h2,0,B('mangrove_planks'));p(i,h2+1,0,slab('polished_blackstone_brick'))}for(const i of[-w-1,w+1]){p(i+Math.sign(i),h2+1,0,slab('polished_blackstone_brick','top'))}for(let i=-w+1;i<w;i++)p(i,h2-2+(s?0:1),0,s?B('mangrove_planks'):0);if(s)p(0,h2-1,0,B('mangrove_fence'));break}
      case'toro':p(0,0,0,B('stone_brick_wall'));for(let q=1;q<=s;q++)p(0,q,0,B('stone_brick_wall'));p(0,s+1,0,B('lantern',{hanging:'false'}));p(0,s+2,0,slab('stone_brick'));if(s>0)p(0,s+3,0,B('stone_brick_wall'));break;
      case'koi':{const w=[2,3,4][s];for(let i=-w-1;i<=w+1;i++)for(let j=-w;j<=w;j++){const d=Math.hypot(i/(w+1),j/w)+rnd(x+i,2,z+j,141)*.2;if(d>1.15)continue;const[a,b]=spot(x,z,r,i,j);if(cellAt(a,y-1,b))continue;if(d>.85){over(a,y,b,rnd(a,1,b,142)<.5?slab('stone_brick'):B('andesite'),o)}else{set(a,y-1,b,B('water'),o);if(!get(a,y-2,b))set(a,y-2,b,B('gravel'),o);over(a,y,b,rnd(a,3,b,143)<.18?B('lily_pad'):0,o)}}break}
      case'zen':{const w=[2,3,4][s];for(let i=-w;i<=w;i++)for(let j=-w+1;j<=w-1;j++){const[a,b]=spot(x,z,r,i,j);if(cellAt(a,y-1,b))continue;const e=Math.abs(i)===w||Math.abs(j)===w-1;set(a,y-1,b,B(e?'stone_bricks':(j&1)?'sand':'smooth_sandstone'),o)}p(-1,0,0,B('stone'));p(-1,1,0,s?B('andesite'):0);p(1,0,1,B('mossy_cobblestone'));if(s)p(0,0,-1,LEAF());break}
      case'bamboo':{const n=[3,7,14][s];for(let i=0;i<n;i++){const a=Math.round((rnd(x+i,1,z,144)-.5)*(3+s*2)),b=Math.round((rnd(x,i,z,145)-.5)*(3+s*2)),h2=3+Math.floor(rnd(x+a,2,z+b,146)*(3+s*2));for(let q=0;q<h2;q++)p(a,q,b,B('bamboo',{age:'1',leaves:q>h2-3?'large':'none',stage:'0'}))}break}
      case'bonsai':p(0,0,0,B('smooth_stone'));p(0,1,0,B('cherry_fence'));for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(!s?(!a&&!b):rnd(x+a,1,z+b,147)<.8)p(a,2,b,LEAF('cherry'));if(s)p(0,3,0,LEAF('cherry'));break;
      // desert and seaside
      case'palm':{const h2=[4,6,9][s];let a=0;for(let q=0;q<h2;q++){if(q>h2*.45&&q%2===0)a++;const[X,Z]=spot(x,z,r,Math.min(a,2),0);over(X,y+q,Z,log(h.th===3?'acacia_log':'jungle_log'),o)}const c=Math.min(a,2),n=[2,3,3][s];for(const[u,w]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]])for(let q=1;q<=n-(u&&w?1:0);q++)p(c+u*q,h2-(q>1?q-1:0),w*q,LEAF('jungle'));p(c,h2,0,LEAF('jungle'));break}
      case'cactus':{const n=[1,3,6][s];for(let i=0;i<n;i++){const a=i?Math.round((rnd(x+i,1,z,148)-.5)*(4+s*2)):0,b=i?Math.round((rnd(x,i,z,149)-.5)*(4+s*2)):0;if((a+b)&1&&i)continue;const[X,Z]=spot(x,z,r,a,b);if(cellAt(X,y,Z)||DV.some(([u,w])=>get(X+u,y,Z+w)||get(X+u,y+1,Z+w))||get(X,y,Z))continue;set(X,y-1,Z,B('sand'),o);for(let q=0;q<1+Math.floor(rnd(X,2,Z,150)*3);q++)if(!DV.some(([u,w])=>get(X+u,y+q,Z+w)))over(X,y+q,Z,B('cactus',{age:'0'}),o)}break}
      case'tent':{const w=[2,3,4][s];for(let i=-w;i<=w;i++)for(let j=-w+1;j<=w-1;j++){const q=w-Math.abs(i);p(i,q,j,B((j+9)%2?'orange_wool':'white_wool'));if(j===-w+1&&q>1)for(let t=1;t<q;t++)p(i,t,j,B('white_wool'))}for(let i=-w+2;i<=w-2;i++)for(let j=-w+2;j<w-1;j++)p(i,0,j,B((i+j)&1?'red_carpet':'orange_carpet'));p(0,w-1,0,B('lantern',{hanging:'true'}));break}
      case'oasis':{const w=[2,4,5][s];for(let i=-w-1;i<=w+1;i++)for(let j=-w-1;j<=w+1;j++){const d=Math.hypot(i,j)+rnd(x+i,1,z+j,151);const[a,b]=spot(x,z,r,i,j);if(d>w+1.2||cellAt(a,y-1,b)||ht(a,b)!==y)continue;if(d<w-.4){set(a,y-1,b,B('water'),o);set(a,y-2,b,B('sand'),o)}else{set(a,y-1,b,B(rnd(a,2,b,152)<.5?'sand':'grass_block'),o);if(rnd(a,3,b,153)<.25&&REG[get(a,y-1,b)].name==='grass_block')add(a,y,b,B('fern'),o)}}themedDeco('palm',{...h,p:(a,b,c,id)=>p(a+w,b,c,id),x:spot(x,z,r,w,0)[0],z:spot(x,z,r,w,0)[1],s:Math.min(1,s)});break}
      case'rug':{const w=1+s;for(let i=-w;i<=w;i++)for(let j=-1;j<=1;j++)p(i,0,j,B(Math.abs(i)===w?'yellow_carpet':j?'red_carpet':'orange_carpet'));p(-w,0,-2,B('barrel',{facing:'up',open:'false'}));p(-w,1,-2,B('potted_cactus'));p(w,0,-2,B('hay_block',{axis:'y'}));p(0,0,-2,B('flower_pot'));break}
      case'obelisk':{const n=[3,5,9][s];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)p(i,0,j,i||j?slab('smooth_sandstone'):B('cut_sandstone'));for(let q=1;q<=n;q++)p(0,q,0,B(q%3===0?'cut_sandstone':'smooth_sandstone'));p(0,n+1,0,B('gold_block'));break}
      case'umbrella':{const c=['red','yellow','light_blue','orange'][Math.floor(rnd(x,1,z,154)*4)]+'_wool',w=1+(s>0);for(let q=0;q<3;q++)p(0,q,0,FE('birch'));for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++)if(Math.abs(i)+Math.abs(j)<=w+(s>1)+ (w<2?1:0))p(i,Math.abs(i)+Math.abs(j)<2?3:s?2:3,j,B((i+j)&1?'white_wool':c));p(1,0,1,slab('birch'));p(1,0,2,slab('birch'));if(s)p(-1,0,1,slab('birch')),p(-1,0,2,slab('birch'));break}
      case'lighthouse':{const n=[7,11,17][s],w=[1,2,3][s];for(let q=0;q<n;q++){const e=q<n*.5?w:Math.max(1,w-1);for(let i=-e;i<=e;i++)for(let j=-e;j<=e;j++){const d=Math.hypot(i,j);if(d>e+.35)continue;const rim=d>e-.75;p(i,q,j,rim?B(Math.floor(q/3)%2?'red_concrete':'white_concrete'):0)}}const e=Math.max(1,w-1)+1;for(let i=-e;i<=e;i++)for(let j=-e;j<=e;j++){const d=Math.hypot(i,j);if(d<=e+.35){p(i,n,j,B('smooth_quartz'));if(d>e-.8)p(i,n+1,j,B('iron_bars'));p(i,n+4,j,d<e-.6?B('red_concrete'):slab('red_nether_brick'))}}for(const q of[1,2,3])for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)p(i,n+q,j,i||j?(Math.abs(i)+Math.abs(j)===2||s>1?B('glass_pane'):B('glass_pane')):B('sea_lantern'));p(0,n+5,0,B('lightning_rod',{facing:'up'}));for(const q of[0,1])p(0,q,w,B('birch_door',{facing:DIRN[F(0)],half:q?'upper':'lower',hinge:'left',open:'false'}));break}
      case'icecream':{box(-1,0,0,1,0,0,B('white_concrete'));box(-1,1,0,1,1,0,(i)=>B(i?'pink_concrete':'light_blue_concrete'));for(const i of[-1,1])for(const q of[2])p(i,q,0,FE('birch'));for(let i=-1-(s>0);i<=1+(s>0);i++)for(const j of[-1,0,1])p(i,3,j,B((i+9)%2?'white_wool':'pink_wool'));if(s)p(0,4,0,B('white_concrete')),p(0,5,0,B('pink_wool'));break}
      case'surf':for(let n=0;n<=s+1;n++){const c=['red','yellow','light_blue','lime','orange'][n%5]+'_concrete';for(const q of[0,1,2])p(n,q,0,B(q===1?'white_concrete':c))}p(-1,0,0,FE('birch'));p(-1,1,0,FE('birch'));p(s+2,0,0,FE('birch'));p(s+2,1,0,FE('birch'));break;
      // cyberpunk
      case'neonsign':{const h2=[4,6,9][s],c=['magenta','cyan','lime','orange'][Math.floor(rnd(x,1,z,155)*4)];for(let q=0;q<h2+2;q++)p(0,q,0,B(q<1?'polished_blackstone_bricks':'iron_bars'));for(let q=2;q<h2+2;q++)for(let i=1;i<=1+(s>0);i++)p(i,q,0,(q+i)%3===0?B('black_concrete'):neon(q%2?c:'white'));break}
      case'hologram':{const n=[1,2,3][s];for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)if(Math.hypot(i,j)<=n+.3)p(i,0,j,B(Math.hypot(i,j)>n-.7?'black_concrete':'sea_lantern'));for(let q=2;q<=2+n*2;q++)for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const d=Math.hypot(i,j,q-2-n);if(d<=n+.2&&d>n-.8)p(i,q,j,B(((i+j+q)%2?'cyan':'light_blue')+'_stained_glass'))}break}
      case'vending':for(let n=0;n<=s;n++){const c=['magenta','cyan','lime'][n%3];p(n,0,0,B(c+'_concrete'));p(n,1,0,neon(c));p(n,2,0,slab('polished_blackstone_brick'))}break;
      case'hovercar':{const c=['cyan','magenta','yellow'][Math.floor(rnd(x,1,z,156)*3)],L=2+(s>1);box(-L,2,0,L,2,2,B('gray_concrete'));box(-L+1,1,0,L-1,1,2,(i,j,q)=>q===1?0:neon(c));box(-L+1,3,0,L-1,3,2,(i)=>neon(i>0?'light_blue':'black'));p(L+1,2,1,neon('white'));p(-L-1,2,0,neon('red'));p(-L-1,2,2,neon('red'));break}
      case'noodles':{const w=1+s;box(-w,0,0,w,0,0,B('black_concrete'));box(-w,1,0,w,1,0,slab('deepslate_tile'));for(const i of[-w,w])for(let q=0;q<4;q++)p(i,q,-2,B('iron_bars'));box(-w,4,-2,w,4,1,(i)=>neon((i+9)%2?'red':'orange'));box(-w,0,-3,w,3,-3,B('purple_concrete'));for(let i=-w+1;i<w;i++)p(i,3,1,B('lantern',{hanging:'true'}));for(let i=-w;i<=w;i++)p(i,0,2,slab('polished_blackstone_brick'));p(0,5,1,neon('magenta'));break}
      case'pylon':{const n=[4,7,11][s];p(0,0,0,B('polished_blackstone_bricks'));for(let q=1;q<=n;q++)p(0,q,0,q%3===0?B('ochre_froglight',{axis:'y'}):B('deepslate_tile_wall'));for(const[a,b]of[[1,0],[-1,0]])for(let e=1;e<=1+s;e++)p(a*e,n-1,b*e,B('iron_bars'));p(0,n+1,0,B('lightning_rod',{facing:'up'}));break}
    }
  }
  // ---- cloth of awnings and stalls; in the neon theme a thin dark roof with a lit strip along its edge
  function drape(x,y,z,colour,striped,edge,o){
    if(SK!==5){over(x,y,z,B(striped?colour:'white_wool'),o);return}
    over(x,y,z,slab('polished_blackstone_brick','top'),o);if(edge)over(x,y+1,z,B(NEONCLOTH[colour]+'_stained_glass_pane'),o);
  }
  // ---- rooms of different sizes become one house
  function joinRooms(){
    const done=new Set();
    for(const q of rooms)for(let d=0;d<4;d++){
      if(nb(q,d)!==-1)continue; const meet=new Map();
      for(let a=1;a<q.S-1;a++){const[x,z]=at(q,d,a,1),[ix2,iz2]=at(q,d,a,2),seenE=new Set();for(let y=q.Y;y<q.Y+q.H;y++){const o=cellAt(x,y,z);if(!o||seenE.has(o))continue;seenE.add(o);const e=ents[o];if(e.l===q.l||cellAt(ix2,Math.max(q.Y,e.Y)+1,iz2)!==o)continue;
        const i=d&1?z-e.Z:x-e.X;if(i<1||i>e.S-2)continue;if(!meet.has(o))meet.set(o,[]);meet.get(o).push(a)}}
      for(const[o,cols]of meet){
        const e=ents[o],key=Math.min(o,q.o)+'|'+Math.max(o,q.o),df=e.Y-q.Y; if(done.has(key)||Math.abs(df)>2)continue; done.add(key);
        const lo=Math.max(q.Y,e.Y),hi=Math.min(q.Y+q.H,e.Y+e.H)-1; if(hi-lo<2)continue; // needs head height on both sides
        const same=e.c===q.c, mid=cols[cols.length>>1], span=same?cols:[mid];
        for(const a of span){
          // from the neighbour's inside, through both walls, to ours
          const inside=[at(q,d,a,2),at(q,d,a,1),at(q,d,a,0),at(q,d,a,-1)], own2=[o,o,q.o,q.o], top=Math.max(lo+2,same?hi-1:0);
          for(const k of[1,2]){const[x,z]=inside[k];for(let y=lo+1;y<=top;y++)set(x,y,z,0,own2[k])}
          if(df){ // a step or two inside the opening
            const up=df>0?d:opp(d),order=df>0?[3,2]:[0,1],m=q.m,base=Math.min(q.Y,e.Y),n=Math.abs(df),wood=STID[m.trim]!==undefined||SINCE[m.trim+'_stairs']?m.trim:'spruce';
            for(let s=0;s<n;s++){const k=order[2-n+s],[x,z]=inside[k];for(let y=base+1;y<=base+s;y++)set(x,y,z,B(m.floor||'spruce_planks'),own2[k]);set(x,base+1+s,z,stairs(wood,up),own2[k]);for(let y=base+2+s;y<=base+3+s;y++)if(y<hi+1&&kindAt(x,y,z)!=='air'&&k!==0&&k!==3)set(x,y,z,0,own2[k])}
          }
        }
        finds.add(same?'Joined house':'Shared doorway');
      }
    }
  }
  function joinFloors(){ // a room of another size on top: a ladder on a post leads up into it
    const done=new Set();
    for(const e of rooms){
      if(e.g||e.Y<4||done.has(e.o))continue; let best=null;
      for(let i=1;i<e.S-1&&!best;i++)for(let k=1;k<e.S-1&&!best;k++){
        const x=e.X+i,z=e.Z+k,o=cellAt(x,e.Y-1,z),q=ents[o]; if(!o||!q.cell||q.l===e.l||q.Y+q.H!==e.Y)continue;
        const a=x-q.X,b=z-q.Z; if(a<1||b<1||a>q.S-2||b>q.S-2||kindAt(x,e.Y+1,z)!=='air'||(i===e.M&&k===e.M))continue;
        for(let d=0;d<4;d++){const p=x+DV[d][0],r=z+DV[d][1],u=p-q.X,w=r-q.Z;if(cellAt(p,e.Y-1,r)!==o||cellAt(p,e.Y,r)!==e.o||(u===q.M&&w===q.M))continue;let ok=!DV.some(([g,h])=>[q.Y+1,e.Y+1].some(y=>kindAt(x+g,y,z+h)==='door'||kindAt(p+g,y,r+h)==='door'));for(let y=q.Y+1;y<e.Y;y++)if(kindAt(x,y,z)!=='air'||(kindAt(p,y,r)!=='air'&&!cube(get(p,y,r))))ok=false;if(ok){best=[x,z,d,p,r,q];break}}
      }
      if(!best)continue; done.add(e.o);const[x,z,d,p,r,q]=best;
      for(let y=q.Y+1;y<e.Y;y++)if(!cube(get(p,y,r)))set(p,y,r,beam(q.m),q.o);
      for(let y=q.Y+1;y<=e.Y;y++)set(x,y,z,B('ladder',{facing:DIRN[opp(d)]}),y<e.Y?q.o:e.o); finds.add('Linked floors');
    }
  }
  // ---- surprises: designs that only certain arrangements bring out
  function grandDoors(){ // a straight terrace of four or more: the middle house gets a portico
    for(const q of rooms){
      if(!q.g)continue;for(const ax of[0,1]){
        const f=ax?2:1,b=opp(f),s=ax?1:2,same=(r,d)=>nb(r,d)===r.c; if(same(q,b)||same(q,s)||same(q,opp(s)))continue;
        const row=[q];for(let r=q;same(r,f);){r=byKey.get(r.l+':'+(r.x+DV[f][0])+','+r.y+','+(r.z+DV[f][1]));if(same(r,s)||same(r,opp(s))){row.length=0;break}row.push(r)}
        if(row.length<4)continue; const c=row[row.length>>1];
        for(const d of[s,opp(s)]){const[x,z]=at(c,d,c.M,1),[x2,z2]=at(c,d,c.M,2);if(nb(c,d)||wet(x,z)||wet(x2,z2)||standAt(x,z)>c.Y||c.Y-standAt(x,z)>2||surf.has(x+','+z)||shelter.has(c.o*4+d))continue;doors.add(c.o*4+d);grand.set(c.o*4+d,c);break}
      }
    }
  }
  function portico(q,d){
    const {S,H,M,m,Y,o}=q,w=S>5?2:1,f=opp(d),mat=FULL[m.trim]?m.trim:'stone_brick',pil=m.look==='cyber'?neon(m.neon):m.t===1?B('quartz_pillar',{axis:'y'}):m.castle?B('stone_bricks'):beam(m);
    for(let a=M-w-1;a<=M+w+1;a++)for(const k of[1,2,3]){
      const[x,z]=at(q,d,a,k); if(cellAt(x,Y+1,z))continue; const g=ht(x,z);
      if(k<3){for(let r=1;r<H-1;r++)over(x,Y+r,z,0,o);over(x,Y,z,B(FULL[mat]),o);for(let y=Y-1;y>=g;y--)over(x,y,z,B(FULL[mat]),o);over(x,Y+H-1,z,B(FULL[mat]),o);const rise=w+1-Math.abs(a-M);for(let r=0;r<rise;r++)if(!cellAt(x,Y+H+r,z))over(x,Y+H+r,z,r===rise-1&&a!==M?stairs(mat,d&1?(a<M?2:0):(a<M?1:3)):B(FULL[mat]),o)}
      else for(let r=0;Y-r>=g;r++){const[x3,z3]=at(q,d,a,3+r);if(!cellAt(x3,Y-r,z3)&&Y-r>=ht(x3,z3))over(x3,Y-r,z3,stairs(mat,f),o)}
    }
    for(const a of w>1?[M-w-1,M-1,M+1,M+w+1]:[M-2,M+2]){const[x,z]=at(q,d,a,2);if(cellAt(x,Y+1,z))continue;for(let r=1;r<H-1;r++)over(x,Y+r,z,pil,o)}
    const[x,z]=at(q,d,M,2);add(x,Y+H-2,z,B('lantern',{hanging:'true'}),o);const[u,v]=at(q,d,M,2);over(u,Y+H+w+1,v,B(m.t===5?'verdant_froglight':'gold_block',m.t===5?{axis:'y'}:{}),o);
    finds.add('Grand entrance');
  }
  function surprises(){
    for(const[k,q]of grand)portico(q,k&3);
    const lone=q=>[0,1,2,3].every(d=>!nb(q,d)), crown=new Set(); // one crowning piece per building, nearest its middle
    for(const g of groups){const c=g.filter(q=>q.up===0&&[0,1,2,3].every(d=>nb(q,d)===q.c&&nb(q,d,1)<=0));if(!c.length)continue;const ax=g.reduce((s,q)=>s+q.x,0)/g.length,az=g.reduce((s,q)=>s+q.z,0)/g.length;c.sort((a,b)=>Math.hypot(a.x-ax,a.z-az)-Math.hypot(b.x-ax,b.z-az));crown.add(c[0])}
    for(const q of rooms){
      const {S,H,M,m,X,Y,Z,o}=q,T=Y+H;
      // 1. a slim tower of five storeys or more
      if(q.up===0&&q.y>=4&&[0,1,2].every(k=>{const r=byKey.get(q.l+':'+q.x+','+(q.y-k)+','+q.z);return r&&lone(r)})){
        if(m.castle){for(const[a,b]of[[0,0],[S-1,0],[0,S-1],[S-1,S-1]]){set(X+a,T+1,Z+b,B('stone_bricks'),o);set(X+a,T+2,Z+b,B('campfire',{facing:'north',lit:'true',signal_fire:'true'}),o)}finds.add('Beacon tower')}
        else if(m.t===6)northernLights(q,T);
        else if(m.t===8){ // a ring of runes that burns all night
          for(let i=-2;i<S+2;i++)for(let k=-2;k<S+2;k++){const e=Math.hypot(i-M,k-M);if(e<=M+2.4&&e>M+1.3)add(X+i,Y+2,Z+k,B((i+k*3+20)%4===0?'sea_lantern':'gold_block'),o)}for(const[a,b]of[[0,0],[S-1,0],[0,S-1],[S-1,S-1]]){let y=T;while(get(X+a,y,Z+b)&&y<T+12)y++;over(X+a,y,Z+b,B('gold_block'),o);over(X+a,y+1,Z+b,B('campfire',{facing:'north',lit:'true',signal_fire:'true'}),o)}finds.add('Rune beacon')}
        else if(m.t===9){ // a star held in a crown of branches
          let y=T+S+6;while(y>T&&!get(X+M,y,Z+M))y--;for(let r=1;r<5;r++)set(X+M,y+r,Z+M,B('birch_fence'),o);for(const[a,b]of DV)for(let r=0;r<5;r++){const e=Math.round(Math.sin((r+.6)/5*3.1)*2.4);add(X+M+a*e,y+3+r,Z+M+b*e,LEAF('birch'),o)}set(X+M,y+5,Z+M,B('sea_lantern'),o);for(const[a,b]of DV)over(X+M+a,y+5,Z+M+b,B('white_stained_glass'),o);over(X+M,y+6,Z+M,B('white_stained_glass'),o);finds.add('Star lantern')}
        else if(m.t===10)soulBeacon(q,T);else if(m.t===11)voidSpire(q,T);
        else if(!m.look){ // clock faces below an open belfry
          const c=byKey.get(q.l+':'+q.x+','+(q.y-1)+','+q.z),R=S>5?2:1,cy=c.Y+2;
          for(let d=0;d<4;d++){
            for(let a=-R-1;a<=R+1;a++)for(let b=-R;b<=R;b++)for(const k of[1,2]){const[x1,z1]=at(c,d,M+a,k);if(cy+b<T)over(x1,cy+b,z1,0,o)}
            for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++){if(R>1&&Math.abs(a)+Math.abs(b)===4)continue;const rim=R>1&&Math.max(Math.abs(a),Math.abs(b))===R,[x,z]=at(c,d,M+a,1),hand=!a&&b>=0||!b&&a>0;over(x,cy+b,z,B(rim?'gold_block':hand?'black_concrete':'smooth_quartz'),c.o)}
            for(let a=1;a<S-1;a++)for(let r=1;r<H-1;r++){const[x,z]=at(q,d,a,0),[x1,z1]=at(q,d,a,1);if(r<3)over(x1,Y+r,z1,0,o);set(x,Y+r,z,r===1?B('dark_oak_fence'):r===H-2&&(a===1||a===S-2)?stairs(m.trim,d&1?(a===1?0:2):(a===1?3:1),'top'):0,o)}
          }
          set(X+M,Y+H-1,Z+M,B('dark_oak_planks'),o);set(X+M,Y+H-2,Z+M,B('bell',{attachment:'ceiling',facing:'north',powered:'false'}),o);finds.add('Clock tower');
        }else if(m.look==='modern'){
          for(let i=0;i<S;i++)for(let k=0;k<S;k++){for(let r=1;r<4;r++)if(get(X+i,T+r,Z+k)&&i&&k&&i<S-1&&k<S-1)set(X+i,T+r,Z+k,0,o);const e=Math.hypot(i-M,k-M);set(X+i,T,Z+k,B(Math.round(e)===M?'yellow_concrete':Math.abs(i-M)===1&&Math.abs(k-M)<2||i===M&&k===M?'white_concrete':'gray_concrete'),o)}
          for(const a of[0,S-1])for(const b of[0,S-1])set(X+a,T+1,Z+b,B('red_stained_glass'),o);finds.add('Helipad');
        }else if(m.look==='japanese'){
          let y=T+S+2;while(y>T&&!get(X+M,y,Z+M))y--;for(let r=1;r<=6;r++)set(X+M,y+r,Z+M,r===6?B('gold_block'):B('lightning_rod',{facing:'up'}),o);for(const r of[2,4])for(const[a,b]of DV)add(X+M+a,y+r,Z+M+b,slab('waxed_cut_copper'),o);finds.add('Golden pagoda');
        }else if(m.look==='desert'){
          for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++)if((i<0||k<0||i===S||k===S)){over(X+i,Y,Z+k,B(m.band),o);over(X+i,Y+1,Z+k,B('acacia_fence'),o);add(X+i,Y-1,Z+k,stairs(m.trim,k<0?2:k===S?0:i<0?1:3,'top'),o)}
          let y=T+S+4;while(y>T&&!get(X+M,y,Z+M))y--;for(const r of[1,2])set(X+M,y+r,Z+M,B(r===2?'gold_block':'acacia_fence'),o);finds.add('Minaret');
        }else if(m.look==='steam'){
          const c=byKey.get(q.l+':'+q.x+','+(q.y-1)+','+q.z),G2=S>5?2:1,cy=c.Y+2;for(let d=0;d<4;d++){for(let a=-G2-1;a<=G2+1;a++)for(let b=-G2-1;b<=G2+1;b++){const[x1,z1]=at(c,d,M+a,1);over(x1,cy+b,z1,0,o)}gearAt((a,b,id)=>{const[x1,z1]=at(c,d,M+a,1);over(x1,cy+b,z1,id,o)},G2,B(m.metal),B('gold_block'))}
          for(let r=1;r<6;r++)for(const i of[1,S-2]){over(X+i,T+r,Z+1,B(r===5?m.metal:'bricks'),o)}for(const i of[1,S-2])over(X+i,T+6,Z+1,B('campfire',{facing:'north',lit:'true',signal_fire:'true'}),o);finds.add('Clockwork tower');
        }else{
          const R=M+2.4;for(let i=-3;i<S+3;i++)for(let k=-3;k<S+3;k++){const e=Math.hypot(i-M,k-M);if(e<=R+.5&&e>R-.6)for(const[y,c]of[[Y+2,m.neon],[Y-2,m.neon2]])add(X+i,y,Z+k,neon(c),o)}
          for(let r=1;r<14;r++)set(X+M,T+r,Z+M,r===1?B('sea_lantern'):neon(r%3?m.neon2:'white'),o);finds.add('Neon halo');
        }
      }
      // 2. a room with neighbours on all four sides, open to the sky: a cupola over the crossing
      if(crown.has(q)){
        let y=T+S+6;while(y>=T&&!get(X+M,y,Z+M))y--; const full3=[[1,1],[1,-1],[-1,1],[-1,-1]].every(([a,b])=>C(q.l,q.x+a,q.y,q.z+b)===q.c);
        if(q.flat&&full3){for(let i=0;i<S;i++)for(let k=0;k<S;k++){const e=Math.min(i,k,S-1-i,S-1-k);for(let r=1;r<5;r++)if(get(X+i,T+r,Z+k)&&!cellAt(X+i,T+r,Z+k))set(X+i,T+r,Z+k,0,o);if(kindAt(X+i,T,Z+k)!=='ladder')set(X+i,T,Z+k,e?0:B(m.castle?'stone_bricks':m.wall),o);set(X+i,T+1+e,Z+k,e===M?B('sea_lantern'):m.look==='cyber'?neon(e%2?m.neon:m.neon2):B('light_blue_stained_glass'),o)}finds.add('Glass atrium')}
        else{const rf=FULL[m.roof]||'stone_bricks',post=m.look==='cyber'?B('iron_bars'):m.look==='desert'?B('acacia_fence'):m.look==='modern'?B('iron_bars'):B('dark_oak_fence');
          for(let i=-1;i<2;i++)for(let k=-1;k<2;k++){let b=y;while(b>=T&&!get(X+M+i,b,Z+M+k)){set(X+M+i,b,Z+M+k,B(m.wall),o);b--}set(X+M+i,y+1,Z+M+k,B(m.wall),o);if(i&&k)for(const r of[2,3])set(X+M+i,y+r,Z+M+k,post,o);set(X+M+i,y+4,Z+M+k,i||k?slab(m.roof):B(rf),o)}
          set(X+M,y+3,Z+M,B('lantern',{hanging:'true'}),o);set(X+M,y+5,Z+M,slab(m.roof),o);set(X+M,y+6,Z+M,B('lightning_rod',{facing:'up'}),o);finds.add('Cupola')}
      }
      // 3. two upper floors facing each other across a lane
      if(q.y>=1&&q.y<4)for(const d of[1,2]){
        if(nb(q,d)||nb(q,d,-1)||gateAt.has(q.o+'|'+d))continue;const e=byKey.get(q.l+':'+(q.x+2*DV[d][0])+','+q.y+','+(q.z+2*DV[d][1]));if(!e||rnd(q.X,Y,q.Z+d,170)>.85)continue;const t=m.t,y=Y+H-2;
        let ok=true;for(let k=1;k<=S;k++){const[x,z]=at(q,d,M,k);if(cellAt(x,y,z)||cellAt(x,y+1,z))ok=false}if(!ok||surf.has(at(q,d,M,1)+''))continue;
        const cols=['red','yellow','light_blue','lime','orange','white'];
        for(let k=1;k<=S;k++){const[x,z]=at(q,d,M,k),h=rnd(x,y,z,171);
          if(t===3){for(const a of[-1,0,1]){const[p,r]=at(q,d,M+a,k);over(p,y+1,r,B(a?'white_wool':k&1?'orange_wool':'cyan_wool'),o)}}
          else if(t===5){over(x,y+1,z,B((k&1?m.neon:m.neon2)+'_stained_glass_pane'),o)}
          else{over(x,y+1,z,B(t===1||t===11?'iron_bars':t===2?'spruce_fence':t===10?'nether_brick_fence':'dark_oak_fence'),o);if(t===2||t===1||t>5){if(k%2===0)over(x,y,z,B(t===1?'sea_lantern':'lantern',t===1?{}:{hanging:'true'}),o)}else if(k>1&&k<S&&h<.8)over(x,y,z,B(cols[Math.floor(h*7.4)%6]+'_stained_glass_pane'),o)}
        }
        finds.add(t===0||t===4?'Washing line':t===3?'Shaded lane':'Lights over the lane');
      }
      // 4. a gateway: a room arching over a road
      if(!q.g&&!C(q.l,q.x,q.y-1,q.z))for(const d of[0,1])if(nb(q,d,-1)&&nb(q,opp(d),-1)){
        let road=false;for(let a=0;a<S;a++)if(pathAt(X+a,Z+M)||pathAt(X+M,Z+a))road=true;if(!road)continue;
        add(X+M,Y-1,Z+M,B('lantern',{hanging:'true'}),o);
        for(const s of[cw(d),ccw(d)])for(const a of[M-1,M,M+1]){const[x,z]=at(q,s,a,0);if(m.castle){for(const r of[1,2])add(x,Y-r,z,B('iron_bars'),o)}else if(a!==M){const[x1,z1]=at(q,s,a,1);add(x1,Y,z1,m.look==='cyber'?neon(m.neon):B('red_wool'),o);add(x1,Y-1,z1,B(m.look==='cyber'?m.neon2+'_stained_glass_pane':'red_wool'),o)}}
        finds.add('Gateway');
      }
    }
  }
  function treehouse(q){ // a single room high in the air grows a trunk instead of stilts
    const {X,Y,Z,S,M,m,o}=q,r=S>5?1:0,tech=m.t===1||m.t===5,cx=X+M,cz=Z+M,g=ht(cx,cz),bark=tech?0:m.t===10?'crimson_stem':m.t===11?'purpur_pillar':m.t===2?'cherry_log':m.t===3?'acacia_log':'oak_log',lf=m.t===2?'cherry':m.t===3?'acacia':'oak';
    for(let i=-r;i<=r;i++)for(let k=-r;k<=r;k++)if(!r||Math.abs(i)+Math.abs(k)<2)down(cx+i,Y-1,cz+k,(a,y,b)=>tech?((y-g)%5===3?(m.t===5?neon(m.neon):B('sea_lantern')):B(m.wall)):log(bark),o);
    if(!tech){
      for(const[a,b]of DV){for(let e=r+1;e<=M+1;e++)add(cx+a*e,Y-1-(e<M?1:0),cz+b*e,log(bark,a?'x':'z'),o);for(let y=0;y<2+r;y++)add(cx+a*(r+1),g+y,cz+b*(r+1),log(bark),o);add(cx+a*(r+2),g,cz+b*(r+2),log(bark,a?'x':'z'),o)}
      for(let i=-M-3;i<=M+3;i++)for(let k=-M-3;k<=M+3;k++)for(let y=-3;y<=3;y++){const e=Math.max(Math.abs(i),Math.abs(k)),h=rnd(cx+i,Y+y,cz+k,172);if(e<M&&y<-1&&h<.35||e>=M&&h<.62-(e-M)*.13-Math.abs(y+1)*.09)add(cx+i,Y+y-1,cz+k,m.t===10?B(h<.06?'shroomlight':'nether_wart_block'):m.t===11?B(h<.3?'purple_stained_glass':'magenta_stained_glass'):LEAF(lf),o)}
    }else for(let i=-M;i<=M;i++)for(let k=-M;k<=M;k++)if(Math.abs(i)+Math.abs(k)<=M)add(cx+i,Y-1,cz+k,B(m.wall),o);
    const lx=cx+r+1;let y0=ht(lx,cz);for(let y=y0;y<=Y;y++){if(!isOp(get(lx-1,y,cz))&&y<Y)continue;if(y<Y)over(lx,y,cz,B('ladder',{facing:'east'}),o);else set(lx,y,cz,B('ladder',{facing:'east'}),o)}
    finds.add(tech?'Tower on a stem':'Tree house');
  }
  // ---- more surprises
  function farApart(q,r){for(const e of byKey.values())if(!(e===q||e.l===q.l&&e.x===q.x&&e.z===q.z||Math.max(e.X-(q.X+q.S),q.X-(e.X+e.S),e.Z-(q.Z+q.S),q.Z-(e.Z+e.S))>=r))return false;return true}
  function room(q,dx,dy,dz){return byKey.get(q.l+':'+(q.x+dx)+','+(q.y+dy)+','+(q.z+dz))}
  function sails(q,d){ // a mill on a hilltop
    const {M,Y,H,S,m,o}=q,[hx,hz]=at(q,d,M,2),cy=Y+H-2,R=Math.min(S+1,cy-ht(hx,hz)-3);if(R<3)return false;
    const tech=m.t===1||m.t===5,arm=m.t===1?B('white_concrete'):m.t===5?neon(m.neon):B(m.t===10?'nether_brick_fence':'dark_oak_fence'),cl=m.t===1?0:m.t===5?0:B(m.t===3?'orange_wool':m.t===10?'red_wool':m.t===11?'magenta_wool':'white_wool');
    const[ax,az]=at(q,d,M,1);over(ax,cy,az,tech?B('smooth_quartz'):log('dark_oak_log',d&1?'x':'z'),o);over(hx,cy,hz,tech?B('smooth_quartz'):log('dark_oak_log',d&1?'x':'z'),o);
    for(const[u,v,su,sv]of[[1,0,0,1],[0,1,-1,0],[-1,0,0,-1],[0,-1,1,0]])for(let k=1;k<=R;k++){if(m.t===1&&u===0&&v===-1)continue;for(let w=0;w<(k>1&&cl?S>5?3:2:1);w++){const[x,z]=at(q,d,M+u*k+su*w,2);if(!cellAt(x,cy+v*k+sv*w,z))over(x,cy+v*k+sv*w,z,w?cl:arm,o)}}
    return true;
  }
  function moreSurprises(){
    buildLinks();secrets();
    for(const q of rooms){
      const {S,H,M,m,X,Y,Z,o}=q,T=Y+H,t=m.t,slim=[0,1,2,3].every(d=>!nb(q,d));
      let base=q,floors=1;while(room(base,0,-1,0)){base=room(base,0,-1,0);floors++}
      if(q.up===0&&slim&&base.g){
        // a mill, turbine or shrine on top of a hill
        const cx=X+M,cz=Z+M,drops=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].filter(([a,b])=>Math.min(ht(cx+a*12,cz+b*12),ht(cx+a*17,cz+b*17))<=base.lo-3).length;
        if(floors>=2&&drops>=6&&farApart(q,10)){
          if(t===2){const d=[2,1,0,3].find(k=>doors.has(base.o*4+k))??2,[x,z]=at(base,d,M,6);if(ht(x,z)>=base.Y-3&&!wet(x,z)){buildDeco({x,y:0,g:1,z,k:'torii',s:1,r:d&1,th:2},o);for(const a of[-3,3]){const[u,v]=at(base,d,M+a,4);buildDeco({x:u,y:0,g:1,z:v,k:'toro',s:1,r:0,th:2},o)}finds.add('Hilltop shrine')}}
          else for(const d of[2,1,3,0])if(!doors.has(q.o*4+d)&&!forced.has(q.o*4+d)&&sails(q,d)){finds.add(t===1?'Wind turbine':t===5?'Neon turbine':'Windmill');break}
        }
        // a house on its own: something to live from
        if(floors<=2&&!base.wet&&base.g&&farApart(q,24)){
          const free=[2,1,3,0].find(d=>{if(doors.has(base.o*4+d)||nb(base,d))return false;for(let a=-1;a<=S;a++)for(let k=2;k<=S+1;k++){const[x,z]=at(base,d,a,k);if(!inWorld(x,z)||ht(x,z)!==base.Y||wet(x,z)||town.paths.has(x+','+z)||cellAt(x,base.Y,z)||surf.has(x+','+z)||town.lines.has(x+','+z))return false}return true});
          if(free!==undefined){
            const D=S>5?S:S+1,p=(a,k,r,id)=>{const[x,z]=at(base,free,a,k);if(r<0)set(x,base.Y+r,z,id,GR);else over(x,base.Y+r,z,id,o)};
            if(m.castle){const[x,z]=at(base,free,M,4);buildDeco({x,y:0,g:1,z,k:'graves',s:S>5?1:0,r:0,th:0},o);finds.add('Old graveyard')}
            else if(t===1){const[x,z]=at(base,free,M,S>5?5:4);buildDeco({x,y:0,g:1,z,k:'pool',s:S>7?1:0,r:free&1,th:1},o);finds.add('Private pool')}
            else if(t===5){for(let a=0;a<S;a++)for(let k=3;k<=D;k+=2){p(a,k,0,B('iron_bars'));p(a,k,1,B('daylight_detector'))}finds.add('Solar farm')}
            else if(t>9){strangeGarden(q,base,free,D);finds.add(t===10?'Wart garden':'Stone garden')}
            else{
              for(let a=-1;a<=S;a++)for(let k=2;k<=D+1;k++){const rim=a===-1||a===S||k===2||k===D+1;if(rim){if(!(k===2&&a===M))p(a,k,0,B(t===2?'cherry_fence':t===3?'acacia_fence':t===4?'birch_fence':'spruce_fence'))}
                else if(k%3===1)p(a,k,-1,B('water'));else{p(a,k,-1,B('farmland',{moisture:'7'}));p(a,k,0,B(['wheat','carrots','potatoes'][(a+k*2)%3],{age:'7'}))}}
              const[x,z]=at(base,free,S-1,3);set(x,base.Y-1,z,B('grass_block'),GR);over(x,base.Y,z,B('spruce_fence'),o);over(x,base.Y+1,z,B('hay_block',{axis:'y'}),o);over(x,base.Y+2,z,B('carved_pumpkin',{facing:DIRN[free]}),o);finds.add('Cottage garden')}
          }
        }
        // alone in the water: a walkway all round
        if(base.g&&[0,1,2,3].every(d=>[1,3,5].every(k=>wet(...at(base,d,M,k))))){
          for(let i=-2;i<S+2;i++)for(let k=-2;k<S+2;k++){if(i>=0&&k>=0&&i<S&&k<S)continue;const x=X+i,z=Z+k,by=base.Y,rim=i===-2||k===-2||i===S+1||k===S+1,cor=(i===-2||i===S+1)&&(k===-2||k===S+1),gap=Math.abs(i-M)<2||Math.abs(k-M)<2;
            for(const r of[1,2,3])if(['fence','stairs'].includes(kindAt(x,by+r,z))&&!cellAt(x,by+r,z))over(x,by+r,z,0,o);over(x,by,z,B(t===1?'smooth_quartz':t===5?'gray_concrete':t===2?'mangrove_planks':t===4?'birch_planks':t===10?'crimson_planks':t===11?'purpur_block':'spruce_planks'),o);
            if(cor){down(x,by-1,z,()=>beam(m),o);over(x,by+1,z,beam(m),o);over(x,by+2,z,B('lantern',{hanging:'false'}),o)}else if(rim&&!gap)over(x,by+1,z,B(t===1?'glass_pane':t===5?'iron_bars':'dark_oak_fence'),o)}
          const[bx,bz]=at(base,1,M,6);buildBoat(bx,ht(bx,bz),bz,0,1,o);finds.add('Lake house');
        }
        if(floors>=8)skyVisitor(q,T);
        const rk=town.rock.size?town.rock.get(cx+','+cz)||0:0;
        if(rk>0&&rk%100-T>5){let y=rk%100-1;const len=Math.min(6,rk%100-T-4);for(let r=0;r<len;r++)over(cx,y-r,cz,B('iron_bars'),o);for(let i=-1;i<2;i++)for(let k=-1;k<2;k++)if(!i||!k)over(cx+i,y-len,cz+k,B(i||k?'gold_block':'shroomlight'),o);finds.add('Under the mountain')}
        if(rk<0){for(const[a,b]of[[1,1],[-2,0],[0,-2],[2,-1]]){const v=town.rock.get((cx+a)+','+(cz+b))||0;if(v>=0)continue;const n=2+Math.floor(rnd(cx+a,1,cz+b,214)*4);for(let r=1;r<=n;r++)add(cx+a,-v-r,cz+b,r===n?B('lantern',{hanging:'true'}):B('spruce_fence'),o)}finds.add('House in the clouds')}
      }
      // a square tower, two rooms wide and four floors high: turrets on its corners
      if(q.up===0&&q.y>=3&&[[1,0],[0,1],[1,1]].every(([a,b])=>{const r=room(q,a,0,b);return r&&r.c===q.c&&r.up===0})&&!nb(q,3)&&!nb(q,0)&&!C(q.l,q.x+2,q.y,q.z)&&!C(q.l,q.x+2,q.y,q.z+1)&&!C(q.l,q.x,q.y,q.z+2)&&!C(q.l,q.x+1,q.y,q.z+2)){
        const W=2*S-1,rf=m.castle?'stone_brick':m.roof,wallB=(x,y,z)=>m.castle?mixAt(SB,x,y,z):m.mix?mixAt(m.mix,x,y,z):B(m.wall);
        for(const[cx,cz,sx,sz]of[[X,Z,-1,-1],[X+W,Z,1,-1],[X,Z+W,-1,1],[X+W,Z+W,1,1]]){
          const px=cx+sx,pz=cz+sz;for(let i=-1;i<2;i++)for(let k=-1;k<2;k++){const x=px+i,z=pz+k,side=!i||!k;for(let y=Y-1;y<=T+2;y++){if(cellAt(x,y,z)||(y<Y&&!side))continue;over(x,y,z,y===Y+2&&side&&(i||k)?B(m.look==='cyber'?m.neon+'_stained_glass':'glass_pane'):y<Y?stairs(m.castle?'stone_brick':m.trim,i?(i>0?3:1):k>0?0:2,'top'):wallB(x,y,z),o)}
            for(let r=0;r<3;r++)if(Math.max(Math.abs(i),Math.abs(k))<2-r||r===0)over(x,T+3+r,z,i||k?stairs(rf,i&&(!k||true)?(i>0?3:1):k>0?0:2):B(FULL[rf]||'stone_bricks'),o)}
          over(px,T+4,pz,B(FULL[rf]||'stone_bricks'),o);over(px,T+5,pz,B(m.look==='cyber'?'lightning_rod':'dark_oak_fence',m.look==='cyber'?{facing:'up'}:{}),o);
        }finds.add('Corner turrets');
      }
    }
  }
  function skyVisitor(q,T){
    const {X,Z,S,M,m,o}=q,t=m.t,put=(x,y,z,id)=>{if(inb(x,y,z)&&!cellAt(x,y,z))set(x,y,z,id,o)};
    if(m.castle){ // a dragon has settled on the battlements
      const x=X+M,z=Z+M,y=T+4,g=B('green_concrete'),l=B('lime_concrete'),w=B('green_wool');for(let r=1;r<4;r++)for(const[a,b]of[[-1,-1],[-1,1],[2,-1],[2,1]])put(x+a,T+r,z+b,g);
      for(let i=-3;i<=3;i++)for(let k=-1;k<2;k++){put(x+i,y,z+k,Math.abs(k)?g:l);if(Math.abs(i)<3)put(x+i,y+1,z+k,g)}for(let i=0;i<6;i++)put(x-4-i,y+(i>3?1:0),z,g);
      for(let i=0;i<4;i++){put(x+3+(i>>1),y+1+i,z,g);if(i)put(x+2+(i>>1),y+2+i,z,B('orange_concrete'))}for(let i=4;i<8;i++)for(let k=i<6?-1:0;k<=(i<6?1:0);k++){put(x+i,y+5,z+k,g);if(i<7)put(x+i,y+6,z+k,g)}for(const k of[-1,1])put(x+5,y+6,z+k,B('yellow_concrete'));put(x+8,y+5,z,B('orange_stained_glass'));put(x+9,y+5,z,B('yellow_stained_glass'));
      for(const s of[-1,1])for(let e=2;e<9;e++)for(let i=-2+(e>>2);i<=2-(e>>1)+1;i++)put(x+i,y+1+(e<6?e>>1:5-(e>>1)+1),z+s*e,i===2-(e>>1)+1?g:w);finds.add('A dragon');
    }else if(t>9){strangeVisitor(q,T,put);
    }else if(t===6){longship((a,b,c,id)=>put(X+M+a,T+S+4+b,Z+S+7+c,id),8);finds.add('Flying longship')
    }else if(t===8){ // a hammer the size of a house, hanging over its anvil
      const x=X+M,z=Z+M,y=T+S+3;for(let i=-3;i<=3;i++)for(let k=-1;k<2;k++)for(let r=0;r<3;r++)put(x+i,y+4+r,z+k,B(Math.abs(i)===3||Math.abs(i)===1?'gold_block':'iron_block'));for(let r=7;r<15;r++)put(x,y+r,z,B(r%3?'dark_oak_planks':'gold_block'));put(x,y+15,z,B('sea_lantern'));for(let i=-2;i<3;i++)for(let k=-1;k<2;k++){put(x+i,y,z+k,B('polished_andesite'));if(Math.abs(i)<2)put(x+i,y-1,z+k,B('iron_block'))}for(let n=0;n<7;n++)put(x+Math.round(Math.cos(n*.9)*3),y+1+n%3,z+Math.round(Math.sin(n*.9)*3),B('orange_stained_glass'));finds.add('Hammer of the deep')
    }else if(t===9){ // a bird of fire
      const x=X+M,z=Z+M+S,y=T+S+4,c=['red_wool','orange_wool','yellow_wool'];for(let i=-3;i<=3;i++)for(let k=-1;k<2;k++)if(Math.abs(i)+Math.abs(k)<4)put(x+i,y,z+k,B(c[k?0:1]));for(let r=1;r<3;r++)put(x+3+(r>1?1:0),y+r,z,B(c[1]));put(x+5,y+2,z,B('gold_block'));put(x+4,y+3,z,B(c[0]));for(const s of[-1,1])for(let e=2;e<9;e++)for(let i=-2;i<=1-(e>>3);i++)put(x+i-(e>>2),y+Math.round(Math.sin(e/8*2)*4),z+s*e,B(c[i===-2?2:i<0?1:0]));for(let i=4;i<11;i++)for(const k of[-1,0,1])if(!k||i%2)put(x-i,y-Math.round((i-4)*.6)+(k?0:1),z+k*(i>>2),B(c[(i+k+3)%3]));finds.add('Phoenix')
    }else if(t===7){airship((a,b,c,id)=>put(X+M+a,T+3+b,Z+S+7+c,id),4,12,(i,j)=>B(Math.abs(j)<1?'orange_wool':'brown_wool'),o);finds.add('Airship')
    }else if(t===0||t===4){ // hot-air balloon
      const x=X+S+7,z=Z+M,y=T+4,R=4,c=t===4?['yellow_wool','orange_wool']:['red_wool','white_wool'];
      for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)for(let k=-R;k<=R;k++){const d=Math.hypot(i,j*.85,k);if(d<=R+.3&&d>R-.9&&j>-R)put(x+i,y+6+j,z+k,B(c[Math.floor((Math.atan2(k,i)+Math.PI)/(Math.PI/4))%2]))}
      for(let i=-1;i<2;i++)for(let k=-1;k<2;k++){put(x+i,y-2,z+k,B('spruce_planks'));if(i||k)put(x+i,y-1,z+k,B('spruce_fence'));if(i&&k)for(let r=0;r<4;r++)put(x+i,y+r,z+k,B('spruce_fence'))}put(x,y+1,z,B('campfire',{facing:'north',lit:'true',signal_fire:'false'}));put(x,y,z,B('dark_oak_fence'));finds.add('Hot-air balloon');
    }else if(t===1){ // still growing: a tower crane
      const x=X+1,z=Z+1,c=B('yellow_concrete');for(let r=1;r<=9;r++)put(x,T+r,z,r%3?B('iron_bars'):c);for(let i=-4;i<=12;i++)put(x+i,T+10,z,i%3?B('iron_bars'):c);put(x,T+11,z,c);for(let i=-4;i<-1;i++)put(x+i,T+9,z,B('gray_concrete'));for(let r=4;r<10;r++)put(x+10,T+r,z,B('iron_bars'));for(let i=-1;i<2;i++)put(x+10+i,T+3,z,B('light_gray_concrete'));finds.add('Tower crane');
    }else if(t===2){ // paper lanterns drifting up
      for(let n=0;n<14;n++){const a=n*2.4,r=S+2+(n%4)*2,x=X+M+Math.round(Math.cos(a)*r),z=Z+M+Math.round(Math.sin(a)*r),y=T-6+Math.round(n*1.6);put(x,y,z,B('ochre_froglight',{axis:'y'}));put(x,y+1,z,slab('mangrove'))}finds.add('Sky lanterns');
    }else if(t===3){const x=X+S+4,z=Z+M,y=T+2;for(let i=-3;i<=3;i++)for(let k=-2;k<=2;k++)put(x+i,y+(Math.abs(i)===3?1:0),z+k,B(Math.abs(k)===2||Math.abs(i)===3?'yellow_wool':(i+k)%2?'red_wool':'purple_wool'));put(x+1,y+1,z,B('lantern',{hanging:'false'}));put(x-1,y+1,z,B('potted_cactus'));finds.add('Flying carpet')}
    else{for(let n=0;n<4;n++){const x=X+M+[S+3,-S-4,2,-3][n],z=Z+M+[1,-2,S+4,-S-5][n],y=T-8+n*5,c=['cyan','magenta','yellow','lime'][n];for(let i=-2;i<3;i++)for(let k=-1;k<2;k++){put(x+i,y,z+k,B(Math.abs(i)===2&&k?'gray_concrete':'black_concrete'));if(Math.abs(i)<2)put(x+i,y+1,z+k,neon(i>0?'light_blue':'black'));if(k)put(x+i,y-1,z+k,Math.abs(i)<2?neon(c):0)}put(x+3,y,z,neon('white'));put(x-3,y,z,neon('red'))}finds.add('Sky traffic')}
  }
  // ---- links between buildings: town gates, crossings, skywalks, corner balconies, cable cars, tunnels, arcades
  function look(m){return{mat:m.castle?'stone_brick':FULL[m.trim]?m.trim:'stone_brick',full:B(FULL[m.castle?'stone_brick':m.trim]||'stone_bricks'),rail:m.castle?B('stone_bricks'):m.look==='modern'?B('glass_pane'):m.look==='cyber'?B(m.neon+'_stained_glass_pane'):m.look==='desert'?B('sandstone_wall'):m.look==='steam'?B('iron_bars'):B(m.t===4?'birch_fence':'dark_oak_fence'),lamp:B(m.lamp||'lantern',m.lamp?(m.lamp.endsWith('froglight')?{axis:'y'}:{}):{hanging:'true'}),glass:m.look==='cyber'?m.neon2:m.look==='modern'?'light_blue':'white'}}
  function alone(q){return[0,1,2,3].every(d=>!nb(q,d))}
  function claim(q,d){return!forced.has(q.o*4+d)}
  function planGates(){
    const near=new Map(), link=(q,d,e)=>{for(const[r,k,s]of[[q,d,e],[e,opp(d),q]]){if(!near.has(r))near.set(r,{});near.get(r)[k]=s}};
    for(const q of rooms)for(const d of[1,2]){
      if(nb(q,d))continue; const[a,b]=DV[d]; let n=2;while(n<9&&!C(q.l,q.x+a*n,q.y,q.z+b*n))n++; const e=room(q,a*n,0,b*n); if(!e)continue;
      const open=(y0,y1)=>{for(let i=1;i<n;i++)for(let y=y0;y<=y1;y++)if(C(q.l,q.x+a*i,q.y+y,q.z+b*i))return false;return true}, pair=[q,e];
      // towers of three floors or more, up to three spaces apart
      if(q.y===1&&n<=4&&open(-1,1)&&pair.every(r=>alone(r)&&room(r,0,-1,0)?.g&&room(r,0,1,0))){gates.push([q,e,d,n]);link(q,d,e);gateAt.add(q.o+'|'+d);forced.set(q.o*4+d,q.M);forced.set(e.o*4+opp(d),e.M)}
      // tall buildings: a glazed corridor on the fourth floor, once per facing pair of walls
      if(q.y===3&&n<=3&&open(-1,1)&&q.m.t===e.m.t&&claim(q,d)&&claim(e,opp(d))){const s=d===1?0:3,[u,v]=DV[s];if(!(room(q,u,0,v)&&room(e,u,0,v))){links.push(['sky',q,e,d,n]);gateAt.add(q.o+'|'+d);forced.set(q.o*4+d,q.M);forced.set(e.o*4+opp(d),e.M)}}
      // small houses of one style in line: a tunnel
      if(q.y===0&&(n===4||n===5)&&q.c===e.c&&q.g&&e.g&&!q.wet&&!e.wet&&pair.every(r=>alone(r)&&C(r.l,r.x,2,r.z)===0))links.push(['tunnel',q,e,d,n]);
      // two terraces facing each other across a lane: a glazed roof over the lane
      if(q.g&&e.g&&n===2){const s=d===1?2:1,[u,v]=DV[s],ok=i=>{const r=room(q,u*i,0,v*i),w=room(e,u*i,0,v*i);return r?.g&&w?.g&&!C(q.l,q.x+u*i+a,q.y,q.z+v*i+b)};if(!ok(-1)){let k=1;while(ok(k))k++;if(k>=3)links.push(['arcade',q,e,d,k])}}
    }
    // houses that only touch at a corner share a balcony
    for(const q of rooms)if(q.y===1)for(const[a,b]of[[1,1],[-1,1]]){
      const e=room(q,a,0,b);if(!e||e.m.t!==q.m.t)continue;
      for(const[r,s,i,k]of[[q,e,a,b],[e,q,-a,-b]]){const d1=i>0?1:3,d2=k>0?0:2;if([-1,0,1].some(y=>C(r.l,r.x+i,r.y+y,r.z))||!claim(r,d1)||!claim(s,d2))continue;links.push(['corner',r,s,i,k]);forced.set(r.o*4+d1,r.M);forced.set(s.o*4+d2,s.M);break}
    }
    // three towers in an L, or four in a square: walkways meet in the middle
    const done=new Set();
    for(const[r,ns]of near)for(const dx of[1,3])for(const dz of[0,2]){
      const A=ns[dx],D=ns[dz];if(!A||!D)continue;const F=near.get(A)?.[dz],four=!!F&&near.get(D)?.[dx]===F, sx=Math.sign(A.x-r.x),sz=Math.sign(D.z-r.z),key=(r.x+A.x)+','+(r.z+D.z);
      let clear=true;for(let i=r.x+sx;i!==A.x;i+=sx)for(let k=r.z+sz;k!==D.z;k+=sz)for(const y of[0,1,2])if(C(r.l,i,y,k))clear=false;
      if(!clear||done.has(key))continue; if(!four&&C(r.l,A.x,1,D.z))continue; done.add(key);links.push(['cross',r,A,D,four]);
    }
    // two lone towers further apart: a cable between them
    const tops=[...byKey.values()].filter(q=>q.up===0&&q.y>=2&&alone(q)&&room(q,0,-1,0)).sort((a,b)=>a.X-b.X||a.Z-b.Z||a.Y-b.Y), at2=new Map(tops.map(q=>[q.l+':'+q.x+','+q.z,q])), used=new Set();
    for(const q of tops)for(const d of[1,2]){const[a,b]=DV[d];if(used.has(q))continue;for(let n=5;n<=12;n++){const e=at2.get(q.l+':'+(q.x+a*n)+','+(q.z+b*n));if(e){if(!used.has(e)){links.push(['cable',q,e,d,n]);used.add(q).add(e)}break}}}
  }
  function planBoxes(){ // every link by name, with the ground it covers
    const l=[];for(const[k,...a]of[...gates.map(g=>['gate',...g]),...links]){const b=noBox(),n=[k];for(const q of a)if(q&&q.cell){grow(b,q.X,q.Z,q.X+q.S,q.Z+q.S);n.push(q.key)}else n.push(q);if(k==='arcade'){const q=a[0],s=q.S*a[3];grow(b,q.X,q.Z,q.X+(a[2]===1?q.S:s),q.Z+(a[2]===1?s:q.S))}l.push([n.join('|'),b])}
    const o=part&&[rx0,rz0,rx1,rz1];return part?l.filter(e=>hits(e[1],o)):l;
  }
  function townGate(q,e,d,n){
    const {S,M,Y,m,o}=q,{mat,full,rail,lamp}=look(m),L=S*(n-1),neonish=m.look==='cyber';
    for(let k=1;k<=L;k++)for(let a=M-2;a<=M+2;a++){
      const[x,z]=at(q,d,a,k),edge=Math.abs(a-M)===2;if(cellAt(x,Y,z))continue;for(let r=1;r<4;r++)over(x,Y+r,z,0,o);gateFloor.add(x+','+z);
      over(x,Y,z,full,o);if(edge){over(x,Y+1,z,rail,o);if(m.castle&&k&1)over(x,Y+2,z,B('stone_bricks'),o)}
      const end=k===1?opp(d):k===L?d:-1;if(end>=0){over(x,Y-1,z,full,o);over(x,Y-2,z,stairs(mat,end,'top'),o)}else if(k===2||k===L-1)over(x,Y-1,z,stairs(mat,k===2?opp(d):d,'top'),o);
      if(m.castle&&n===2&&edge&&k>1&&k<S)over(x,Y-1,z,k===2||k===S-1?stairs(mat,k===2?opp(d):d,'top'):B('iron_bars'),o);
      if(n>2&&edge&&k%S===0&&k<L)down(x,Y-1,z,()=>full,o); // long bridges stand on piers
      const g=ht(x,z);if(!wet(x,z)&&!pathAt(x,z)&&!edge&&g<Y-3)set(x,g-1,z,B('gravel'),GR);
    }
    const[x,z]=at(q,d,M,(L+1)>>1);add(x,Y-1,z,lamp,o);finds.add('Town gate');
  }
  function crossing(r,A,D,four){
    const {S,M,Y,m,o}=r,{mat,full,rail,lamp}=look(m),mid=(p,q)=>Math.floor((p+q)/2)+M,cx=mid(r.X,A.X),cz=mid(r.Z,D.Z),R=S>5?3:2,cells=new Set(),K=(x,z)=>x+','+z;
    for(let i=-R;i<=R;i++)for(let k=-R;k<=R;k++)if(R<3||Math.abs(i)+Math.abs(k)<6)cells.add(K(cx+i,cz+k));
    const arms=[[0,r.Z+M],[1,r.X+M]];if(four)arms.push([0,D.Z+M],[1,A.X+M]);
    for(const[ax,from]of arms){const to=ax?cx:cz,s=Math.sign(to-from);for(let t=from+s*2;t!==to;t+=s)for(let w=-2;w<=2;w++){const x=ax?t:cx+w,z=ax?cz+w:t;if(t===from+s*2){if(Math.abs(w)<2)for(const y of[1,2])over(x,Y+y,z,0,o)}else cells.add(K(x,z))}}
    for(const c of cells){if(gateFloor.has(c))continue;const[x,z]=num(c);if(cellAt(x,Y,z))continue;for(let y=1;y<4;y++)over(x,Y+y,z,0,o);over(x,Y,z,full,o);const side=DV.findIndex(([a,b])=>!cells.has(K(x+a,z+b))&&!gateFloor.has(K(x+a,z+b)));if(side>=0){over(x,Y+1,z,rail,o);add(x,Y-1,z,stairs(mat,opp(side),'top'),o)}}
    for(const[a,b]of[[0,0],...DV]){down(cx+a,Y-1,cz+b,()=>full,o)}
    // a pavilion over the meeting point
    const roof=FULL[m.roof]?m.roof:mat,post=m.castle?B('cobblestone_wall'):m.look==='modern'||m.look==='cyber'?B('iron_bars'):B(m.look==='desert'?'acacia_fence':'dark_oak_fence');
    for(const i of[-1,1])for(const k of[-1,1])for(let y=1;y<4;y++)over(cx+i*2,Y+y,cz+k*2,post,o);
    for(let i=-3;i<4;i++)for(let k=-3;k<4;k++){const e=Math.max(Math.abs(i),Math.abs(k)),f=Math.abs(i)>=Math.abs(k)?(i>0?3:1):k>0?0:2;over(cx+i,Y+4+3-e,cz+k,e?stairs(roof,f):B(FULL[roof]),o);if(e<3)add(cx+i,Y+3+3-e,cz+k,B(FULL[roof]),o)}
    over(cx,Y+4,cz,B(FULL[roof]),o);over(cx,Y+3,cz,lamp,o);finds.add(four?'Four-tower crossing':'Three-tower crossing');
  }
  function skywalk(q,e,d,n){
    const {S,H,M,Y,m,o}=q,{mat,full,lamp,glass}=look(m),L=S*(n-1),pane=B(m.t===0||m.t===4?'glass_pane':m.castle?'iron_bars':glass+'_stained_glass_pane'),top=Math.min(4,H-1);
    for(let k=1;k<=L;k++)for(let a=M-2;a<=M+2;a++){
      const[x,z]=at(q,d,a,k),w=Math.abs(a-M),rib=k===1||k===L||k%4===0;if(cellAt(x,Y,z))continue;
      over(x,Y,z,w<2?B(m.floor||'spruce_planks'):full,o);for(let r=1;r<top;r++)over(x,Y+r,z,w<2?0:rib?full:pane,o);over(x,Y+top,z,w===2?stairs(mat,(a<M)===(d===1)?2:0,'bottom'):full,o);
      if(w===2&&d===2)over(x,Y+top,z,stairs(mat,a<M?1:3),o);if(w<2)add(x,Y-1,z,slab(mat,'top'),o);
    }
    for(let k=3;k<L;k+=4){const[x,z]=at(q,d,M,k);over(x,Y+top-1,z,lamp,o)}finds.add('Skywalk');
  }
  function cornerBalcony(q,e,a,b){
    const {S,M,Y,m,o}=q,{mat,full,rail,lamp}=look(m),X=q.X+a*S;
    for(let i=0;i<S;i++)for(let k=0;k<S;k++){const u=a>0?i:S-1-i,v=b>0?S-1-k:k,s=u+v,x=X+i,z=q.Z+k;if(s>M+1)continue;for(let r=1;r<4;r++)over(x,Y+r,z,0,o);over(x,Y,z,full,o);if(s===M+1)over(x,Y+1,z,rail,o);else if(s===M)add(x,Y-1,z,slab(mat,'top'),o)}
    const u=(M+1)>>1,x=X+(a>0?u:S-1-u),v=M+1-u,z=q.Z+(b>0?S-1-v:v);down(x,Y-1,z,()=>beam(m),o);over(x,Y+2,z,B('lantern',{hanging:'false'}),o);finds.add('Corner balcony');
  }
  function cable(q,e,d,n){
    const {S,M,m,o}=q,{full}=look(m),L=S*(n-1),y0=q.Y+q.H-2,y1=e.Y+e.H-2,line=[];
    for(let k=1;k<=L;k++){const t=(k-1)/(L-1),[x,z]=at(q,d,M,k),y=Math.round(y0+(y1-y0)*t-Math.sin(Math.PI*t)*Math.min(5,L/9));if(cellAt(x,y,z)||cellAt(x,y-5,z)||y-6<ht(x,z))return;line.push([x,y,z])}
    const rope=B(m.t===1||m.t===5?'iron_bars':'dark_oak_fence');line.forEach(([x,y,z],i)=>{const p=line[i-1]?.[1]??y;for(let r=Math.min(y,p);r<=Math.max(y,p);r++)over(x,r,z,rope,o)});
    for(const[r,k]of[[q,d],[e,opp(d)]])for(const w of[-1,0,1]){const[x,z]=at(r,k,r.M+w,1);over(x,r.Y+r.H-1,z,full,r.o);if(w)over(x,r.Y+r.H-2,z,full,r.o)}
    const[cx,cy,cz]=line[Math.floor(L*.38)],col=[0,'red','red','orange','yellow','black','blue','orange','yellow','cyan','red','magenta'][m.t]||'red';over(cx,cy-1,cz,B('iron_bars'),o);
    for(let i=-1;i<2;i++)for(let k=-1;k<2;k++){over(cx+i,cy-2,cz+k,B((m.t===5?'black':col)+'_concrete'),o);over(cx+i,cy-5,cz+k,B((m.t===5?'gray':'white')+'_concrete'),o);for(const r of[3,4])over(cx+i,cy-r,cz+k,i&&k?B(m.t===5?'magenta_stained_glass':col+'_concrete'):i||k?B(m.t===5?'cyan_stained_glass_pane':'glass_pane'):0,o)}
    finds.add('Cable car');
  }
  function tunnel(q,e,d,n){ // under the meadow: only seen in the game
    const {S,M,Y,o}=q,L=S*(n-1);if(Y-5<-YB)return; let a=0;
    for(const t of[S-2,1,M+1,M-1]){let ok=true;for(const[r,k]of[[q,d],[e,opp(d)]]){const[x,z]=at(r,k,t,-1);if(kindAt(x,Y+1,z)!=='air'||kindAt(x,Y+2,z)!=='air')ok=false}if(ok){a=t;break}}
    if(!a)return;for(let k=1;k<=L;k++){const[x,z]=at(q,d,a,k);if(ht(x,z)!==Y||wet(x,z))return}
    const s=a===1?-1:1,face=d&1?(s>0?0:2):(s>0?3:1); // the ladder hangs on the side wall
    for(let k=-1;k<=L+2;k++)for(const w of[-1,0,1]){const[x,z]=at(q,d,a+w,k);for(let r=5;r>=2;r--)set(x,Y-r,z,w||r===5||r===2?mix(COB,x,Y-r,z):0,o);if(!w&&k>2&&k<L&&k%6===0)set(x,Y-3,z,B('lantern',{hanging:'true'}),o)}
    for(const k of[-2,L+3])for(const w of[-1,0,1])for(let r=5;r>=2;r--){const[x,z]=at(q,d,a+w,k);set(x,Y-r,z,B('cobblestone'),o)}
    for(const[k,r0]of[[-1,q],[L+2,e]]){const[x,z]=at(q,d,a,k),[u,v]=at(q,d,a+s,k);for(let r=4;r>=1;r--){set(u,Y-r,v,B('cobblestone'),r0.o);set(x,Y-r,z,B('ladder',{facing:DIRN[face]}),r0.o)}set(x,Y,z,B('spruce_trapdoor',{facing:DIRN[face],half:'top',open:'false'}),r0.o);hatch.add(x+','+Y+','+z)}
    finds.add('Secret tunnel');
  }
  function arcade(q,e,d,n){
    const {S,H,Y,m,o}=q,{full,lamp,glass}=look(m),T=Y+H,f=d===1?1:2; // at() runs on past the first house
    for(let a=0;a<n*S;a++)for(let k=1;k<=S;k++){const[x,z]=at(q,d,a,k),r=Math.min(k-1,S-k,2),rib=a%S===0||a===n*S-1;add(x,T+r,z,rib?full:m.look==='desert'?B((a>>1)&1?'white_wool':'orange_wool'):B((m.t===5&&a%3===0?m.neon:glass)+'_stained_glass'),o);if(rib&&k===(S+1)>>1){add(x,T+r-1,z,lamp,o)}if(r&&k-1<=2)add(x,T+r-1,z,rib?full:0,o)}
    finds.add('Arcade');
  }
  function buildLinks(){for(const g of gates)townGate(...g);const F={sky:skywalk,corner:cornerBalcony,cable,tunnel,arcade,cross:crossing};for(const[k,...a]of links)F[k](...a)}
  // ---- more secrets
  function clearRoof(q){const T=q.Y+q.H;for(let i=-1;i<=q.S;i++)for(let k=-1;k<=q.S;k++)for(let y=T-1;y<=T+q.S+8;y++)if(inb(q.X+i,y,q.Z+k)&&own[ix(q.X+i,y,q.Z+k)]===q.o&&!cellAt(q.X+i,y,q.Z+k))set(q.X+i,y,q.Z+k,0,q.o)}
  function secrets(){
    for(const q of rooms){
      const {S,H,M,m,X,Y,Z,o}=q,T=Y+H; if(q.up!==0||!alone(q)){
        if(!q.g&&!C(q.l,q.x,q.y-1,q.z)&&wet(X+M,Z+M))for(const d of[0,1])if(nb(q,d,-1)&&nb(q,opp(d),-1)&&Y-ht(X+M,Z+M)>3){buildBoat(X+M,ht(X+M,Z+M),Z+M,d?0:1,0,o);add(X+M,Y-1,Z+M,B('lantern',{hanging:'true'}),o);finds.add('Water gate')}
        continue}
      if(q.g&&[0,1,2,3].filter(d=>ht(...at(q,d,M,1))>=T-1).length>=2){ // dug into a hillside: the hill grows over it
        clearRoof(q);for(let i=0;i<S;i++)for(let k=0;k<S;k++){const e=Math.min(i,k,S-1-i,S-1-k),h=e>1?2:e;for(let r=0;r<=h;r++)over(X+i,T+r,Z+k,B(r===h?'grass_block':'dirt'),o);const p=rnd(X+i,T,Z+k,190);if(p<.4)over(X+i,T+h+1,Z+k,B(PLANTS[Math.floor(p*14)%6]),o)}
        for(let r=0;r<4;r++)over(X+1,T+r,Z+1,B(r<3?'bricks':'flower_pot'),o);finds.add('Hillside burrow');continue;
      }
      let base=q,floors=1;while(room(base,0,-1,0)){base=room(base,0,-1,0);floors++}
      if(base.g&&(floors===3||floors===4)&&[0,1,2,3].every(d=>[1,3,5].every(k=>wet(...at(base,d,M,k))))){ // a tower alone in the water
        clearRoof(q);for(let r=base,n=0;r&&n<floors;n++,r=room(r,0,1,0))for(let y=0;y<H;y++)for(let i=0;i<S;i++)for(let k=0;k<S;k++){const b=REG[get(X+i,r.Y+y,Z+k)];if((i%(S-1)===0||k%(S-1)===0)&&b.kind==='cube')set(X+i,r.Y+y,Z+k,B(n&1?'red_concrete':'white_concrete'),r.o)}
        for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){const cor=(i<0||i===S)&&(k<0||k===S);if(cor)continue;if(kindAt(X+i,T,Z+k)!=='ladder')over(X+i,T,Z+k,B('stone_bricks'),o);if(i<0||k<0||i===S||k===S)over(X+i,T+1,Z+k,B('iron_bars'),o)}
        for(let i=-2;i<=2;i++)for(let k=-2;k<=2;k++){const e=Math.max(Math.abs(i),Math.abs(k)),x=X+M+i,z=Z+M+k;if(e<2)for(let r=1;r<4;r++)over(x,T+r,z,!i&&!k?B('sea_lantern'):i&&k?B('red_concrete'):B('yellow_stained_glass'),o);over(x,T+4,z,e===2?slab('red_nether_brick'):B('red_nether_bricks'),o);if(e<2)over(x,T+5,z,e?slab('red_nether_brick'):B('red_nether_bricks'),o)}
        over(X+M,T+6,Z+M,B('lightning_rod',{facing:'up'}),o);finds.add('Lighthouse');
      }
    }
  }
  // ---- houses of the Nether (dark halls with pointed windows) and of the End (pale towers with purple bands)
  function outerSide(q,d,e){
    const {m,x,y,z,Y,S,H,o,g,sd}=q,{M,n,door,openAir,balcony,bury,shore,base,f,ax,deck,shop,onDeck,roofed,end}=e,nether=m.look==='nether',R=(a,b,c,k)=>rnd(a+sd,b,c,k),v=R(x,y*7+d,z,1),v2=R(x,y*3+d,z,2);
    const out=(a,r,id,k=1)=>{const[bx,bz]=at(q,d,a,k);add(bx,Y+r,bz,id,o)},top=H-2,live=openAir&&!door&&!balcony,isDoor=door||balcony,w=S>5?2:1,pane=B(m.pane),low=base(M),rng=[end[0]?-1:0,S+(end[1]?1:0)];
    const along=a=>{const[x0,z0]=at(q,d,a,0),[x1,z1]=at(q,d,a<M?a-1:a+1,0);return DV.findIndex(([u,w])=>u===x1-x0&&w===z1-z0)};
    const arch=(a,r,h)=>{const off=Math.abs(a-M);return off<w&&r>=1&&r<=h?(r===h&&off===w-1&&w>1?stairs(m.trim,along(a),'top'):pane):0};
    const block=(a,r,bx,by,bz)=>{
      const off=Math.abs(a-M);if(isDoor&&a===M&&(r===1||r===2))return B(m.door+'_door',{facing:DIRN[f],half:r===1?'lower':'upper',hinge:'left',open:'false'});
      if(shop&&off<w&&r>0&&r<4)return r===1?B(m.floor):r===2?0:B(m.wall);
      if(nether){
        if(g&&(r===0||bury>r))return mixAt(m.base,bx,by,bz);if(r===0||r===H-1)return beam(m,ax);if(isDoor)return off===1&&r<3?B(m.accent):off===2&&S>7?beam(m):B(m.wall);if(!live)return a%3===0?beam(m):B(m.wall);
        if(v<.42)return S>5?((a===2||a===S-3)&&r>=2&&r<=top?pane:a===M?beam(m):B(m.wall)):a===M&&r>=1&&r<=top?pane:B(m.wall); // a pair of narrow windows
        if(v<.76)return arch(a,r,top)||(off===w&&r<=top?B(m.accent):B(m.wall)); // one tall arch
        return off===w&&S>5&&r>=2&&r<=top?pane:B(m.wall);
      }
      if(g&&r===0)return mixAt(m.base,bx,by,bz);if(bury>r)return B(m.wall);if(r===0||r===H-1)return B(m.band);if(isDoor)return off===1?(r<3?beam(m):B(m.wall)):B(m.wall);if(!live)return S>5&&(a===2||a===S-3)?beam(m):B(m.wall);
      if(v<.5)return S>5&&(a===2||a===S-3)?beam(m):off<w&&r<=top?pane:B(m.wall); // tall glass between pillars
      if(v<.78)return off+Math.abs(r-2)<2?pane:off<2&&r<4&&S>5?beam(m):B(m.wall); // a round window
      return S>5&&(a===2||a===S-3)&&r>=2&&r<=top?pane:B(m.wall);
    };
    for(let a=1;a<S-1;a++)for(let r=0;r<H;r++){const[bx,bz]=at(q,d,a,0);set(bx,Y+r,bz,block(a,r,bx,Y+r,bz),o)}
    if(!openAir)return;
    if(door&&!deck&&!shore)doorSteps(q,d,M,m.trim,m.base);else if(door&&!deck){for(const a of[M-1,M,M+1])for(const k of[1,2])out(a,0,B(m.floor),k)}
    if(balcony){const rail=B(nether?'nether_brick_fence':'iron_bars');for(let a=M-2;a<=M+2;a++)for(const k of[1,2]){out(a,0,slab(m.trim,'top'),k);if(k===2||a===M-2||a===M+2)out(a,1,rail,k)}for(const a of[M-2,M+2])out(a,-1,stairs(m.trim,f,'top'))}
    if(!g&&!balcony){for(let a=rng[0];a<rng[1];a++)out(a,0,slab(m.trim,'bottom'));for(const a of S<7?[0,S-1]:[0,M,S-1])out(a,-1,stairs(m.trim,f,'top'))}
    if(nether){
      if(g)for(const a of[0,S-1])if(end[a?1:0]){const b=base(a);if(b===null||b>0)continue;for(let r=b;r<H-1;r++)out(a,r,r<1?mixAt(m.base,a,r,d):B('polished_blackstone_brick_wall'));out(a,H-1,slab(m.trim))} // buttresses
      if(door&&!roofed){for(const a of[M-1,M,M+1])out(a,3,a===M?B(m.accent):stairs(m.trim,f));for(const a of[M-1,M+1])out(a,2,B('soul_lantern',{hanging:'true'}))}
      if(live&&v>=.76){out(M,1,slab(m.trim,'top'));out(M,2,v2<.6?B('soul_lantern',{hanging:'false'}):B('shroomlight'))} // a light in a niche
      if(g&&!door&&low!==null&&low<=0&&!onDeck){if(v2<.22)out(1,low,B('basalt',{axis:'y'})),out(1,low+1,B('basalt',{axis:'y'})),out(2,low,B('basalt',{axis:'y'}));else if(v2<.4){out(S-2,low,B('nether_wart_block'));out(S-3,low,slab('nether_brick'))}else if(v2<.5)out(S-2,low,KEG)}
    }else{
      const rod=B('end_rod',{facing:'up'}),hangRod=B('end_rod',{facing:'down'});
      if(door&&!roofed){for(const a of[M-1,M,M+1]){out(a,3,slab(m.trim,'bottom'));out(a,3,slab(m.trim,'bottom'),2)}for(const a of[M-1,M+1])out(a,2,hangRod)}
      if(live&&v>=.78)out(M,2,B('end_rod',{facing:DIRN[d]}));
      if(live&&!g&&v2<.3&&S>5){const a=v<.5?1:S-2;out(a,H-1,slab(m.trim,'top'));for(let r=1;r<H-1;r++)out(a,r,B(r%2?'magenta_wool':'purple_wool'))} // a banner
      if(g&&!door&&low!==null&&low<=0&&!onDeck&&v2>.6){out(1,low,B('end_stone_brick_wall'));out(1,low+1,rod);if(v2>.8&&S>5)out(S-2,low,B('amethyst_block'))}
    }
    if(onDeck&&!door&&!shop){out(1,1,KEG);out(S-2,1,KEG)}
  }
  function outerTop(flats,T){ // the flared tops of the End; a Nether hall only has one under a building of another size
    const m=flats[0].m,N=m.look==='nether',band=B(N?m.wall:m.band),post=N?B('polished_blackstone_brick_wall'):B(m.frame,{axis:'y'}),tip=N?B('soul_lantern',{hanging:'false'}):B('end_rod',{facing:'up'}),low=B(N?'nether_brick_fence':'end_stone_brick_wall'),S=flats[0].S,M=S>>1,mine=(x,z)=>{const o=cellAt(x,T-1,z);return o&&ents[o].c===flats[0].c&&ents[o].flat&&ents[o].Y+ents[o].H===T};
    for(const q of flats){
      const o=q.o,p=rnd(q.X,T,q.Z,131),put=(i,r,k,id)=>{const x=q.X+i,z=q.Z+k;if(!cellAt(x,T+r,z)&&(r===0||kindAt(x,T+r,z)==='air'))set(x,T+r,z,id,o)},lad=(i,k)=>kindAt(q.X+i,T,q.Z+k)==='ladder';
      for(let i=0;i<S;i++)for(let k=0;k<S;k++)if(!lad(i,k))put(i,0,k,B(m.floor));
      for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){const x=q.X+i,z=q.Z+k,ins=i>=0&&k>=0&&i<S&&k<S;if(ins||cellAt(x,T-1,z)||cellAt(x,T,z))continue;const f=k<0?2:k===S?0:i<0?1:3,cor=(i<0||i===S)&&(k<0||k===S);
        add(x,T-1,z,stairs(m.trim,f,'top'),o);add(x,T,z,band,o);if(cor){add(x,T+1,z,post,o);add(x,T+2,z,tip,o)}else add(x,T+1,z,(x+z)&1?slab(m.trim):low,o)}
      if(q.up!==0||N)continue;const lone=[0,1,2,3].every(d=>!nb(q,d)),clear=(a,b)=>!lad(a,b)&&kindAt(q.X+a,T+1,q.Z+b)==='air';
      if(!clear(M,M))continue;
      if(p<.34){const h=(lone?4:2)+(S>5?1:0);for(let r=1;r<=h;r++)put(M,r,M,B(m.frame,{axis:'y'}));for(const[a,b]of DV){put(M+a,1,M+b,stairs(m.trim,DV.findIndex(([u,w])=>u===-a&&w===-b)));if(S>5)put(M+a,h,M+b,B('end_rod',{facing:DIRN[DV.findIndex(([u,w])=>u===a&&w===b)]}))}put(M,h+1,M,B(m.band));put(M,h+2,M,B('end_rod',{facing:'up'}))} // a spire
      else if(p<.58&&S>5){for(const[i,k,h]of[[M,M,3],[M+1,M,2],[M,M-1,1],[M-1,M+1,1]])if(clear(i,k))for(let r=1;r<=h;r++)put(i,r,k,B(r===h?'purple_stained_glass':'amethyst_block'))} // crystals
      else if(p<.78&&S>5){for(let i=M-1;i<=M+1;i++)for(let k=M-1;k<=M+1;k++)if(clear(i,k)&&i!==M|k!==M)put(i,1,k,slab(m.trim));put(M,1,M,B('sea_lantern'));put(M,2,M,B('magenta_stained_glass'))}
      else{put(M,1,M,B(m.band));for(const[a,b]of DV)put(M+a,1,M+b,stairs(m.trim,DV.findIndex(([u,w])=>u===-a&&w===-b)));put(M,2,M,B('end_rod',{facing:'up'}))}
    }
  }
  function crownOf(q){let y=q.Y+q.H+q.S*2+4;while(y>q.Y+q.H&&!get(q.X+q.M,y,q.Z+q.M))y--;return y};
  function soulBeacon(q,T){ // blue fire on a crown of basalt
    const {X,Z,S,M,o}=q,y=crownOf(q);for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){const cor=(i<0||i===S)&&(k<0||k===S);if(!cor)continue;for(let r=-3;r<S+1;r++)add(X+i,T+r,Z+k,B(r===S?'gold_block':'polished_basalt',r===S?{}:{axis:'y'}),o);add(X+i,T+S+1,Z+k,B('soul_campfire',{facing:'north',lit:'true',signal_fire:'false'}),o)}
    add(X+M,y+1,Z+M,B('soul_sand'),o);for(const[a,b]of DV)add(X+M+a,y+1,Z+M+b,stairs('nether_brick',DV.findIndex(([u,w])=>u===-a&&w===-b)),o);add(X+M,y+2,Z+M,B('soul_campfire',{facing:'north',lit:'true',signal_fire:'true'}),o);finds.add('Soul beacon');
  }
  function voidSpire(q,T){ // a crystal in an iron cage, high over the roof
    const {X,Z,S,M,o}=q;for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++)for(let r=1;r<S+10;r++)if(own[ix(X+i,T+r,Z+k)]===o&&!cellAt(X+i,T+r,Z+k)&&i>=0&&k>=0&&i<S&&k<S)set(X+i,T+r,Z+k,0,o);
    const cx=X+M,cz=Z+M;for(let r=1;r<=S;r++)for(let i=-1;i<2;i++)for(let k=-1;k<2;k++)if(!i||!k||r<3)set(cx+i,T+r,cz+k,B('obsidian'),o);const b=T+S;
    for(let i=-1;i<2;i++)for(let k=-1;k<2;k++)for(let r=1;r<5;r++)if(i||k)over(cx+i,b+r,cz+k,r===4||i&&k?B('iron_bars'):0,o);over(cx,b+4,cz,B('iron_bars'),o);over(cx,b+1,cz,B('amethyst_block'),o);over(cx,b+2,cz,B('sea_lantern'),o);over(cx,b+3,cz,B('magenta_stained_glass'),o);
    for(const[a,c]of DV)for(let r=2;r<S;r+=2)over(cx+a*2,T+r,cz+c*2,B('end_rod',{facing:DIRN[DV.findIndex(([u,w])=>u===a&&w===c)]}),o);finds.add('Void spire');
  }
  function strangeVisitor(q,T,put){
    const {X,Z,S,M,m}=q;
    if(m.t===10){ // a piece of the Nether that has drifted off, with fire on it
      const x=X+M,z=Z+M+S+3,y=T+S+3,R=4;for(let i=-R-1;i<=R+1;i++)for(let k=-R-1;k<=R+1;k++){const d=Math.hypot(i,k)+rnd(x+i,1,z+k,540)*1.2;if(d>R+.4)continue;const h=Math.round((R-d)*1.3+rnd(x+i,2,z+k,540)*2);for(let r=0;r<=h;r++)put(x+i,y-r,z+k,B(r&&rnd(x+i,r,z+k,541)<.12?'magma_block':rnd(x+i,r,z+k,541)>.9?'blackstone':'netherrack'));if(d<1.7){put(x+i,y,z+k,B('lava'));put(x+i,y-1,z+k,B('magma_block'));put(x+i,y-2,z+k,B('netherrack'))}else if(d>2.6&&d<3.4&&rnd(x+i,3,z+k,540)<.3)for(let r=1;r<3+rnd(x+i,4,z+k,540)*3;r++)put(x+i,y+r,z+k,B('basalt',{axis:'y'}))}
      const fx=x-2,fz=z-2;for(let r=1;r<6;r++)put(fx,y+r,fz,log('crimson_stem'));for(let i=-2;i<3;i++)for(let k=-2;k<3;k++)for(let r=5;r<8;r++)if(Math.abs(i)+Math.abs(k)<=(r===7?1:r===6?3:3)&&(r>5||Math.max(Math.abs(i),Math.abs(k))===2))put(fx+i,y+r,fz+k,B((i+k+r)%5===0?'shroomlight':'nether_wart_block'));finds.add('Burning isle');
    }else{ // a comet, with its tail behind it
      const x=X+M+2,z=Z+M,y=T+S+7;for(let i=-3;i<4;i++)for(let j=-3;j<4;j++)for(let k=-3;k<4;k++){const d=Math.hypot(i,j,k);if(d<=2.6&&d>1.4)put(x+i,y+j,z+k,B(rnd(x+i,y+j,z+k,542)<.3?'sea_lantern':rnd(x+i,y+j,z+k,543)<.5?'amethyst_block':'magenta_stained_glass'));else if(d<=1.4)put(x+i,y+j,z+k,B('amethyst_block'))}
      for(let n=1;n<13;n++){const w=n<4?2:n<8?1:0;for(let j=-w;j<=w;j++)for(let k=-w;k<=w;k++)if(Math.abs(j)+Math.abs(k)<=w)put(x-2-n,y+j+Math.round(n*n*.045),z+k,B(['magenta','purple','pink','light_blue'][(n+Math.abs(j)+Math.abs(k))%4]+'_stained_glass'))}finds.add('Comet');
    }
  }
  function strangeGarden(q,base,d,D){ // beside a house on its own
    const {S,M,m,o}=q,nether=m.t===10,p=(a,k,r,id)=>{const[x,z]=at(base,d,a,k);if(r<0)set(x,base.Y+r,z,id,GR);else over(x,base.Y+r,z,id,o)};
    for(let a=-1;a<=S;a++)for(let k=2;k<=D+1;k++){const rim=a===-1||a===S||k===2||k===D+1;
      if(rim){if(!(k===2&&a===M))p(a,k,0,B(nether?'nether_brick_fence':'end_stone_brick_wall'));if((a===-1||a===S)&&(k===2||k===D+1))p(a,k,1,nether?B('soul_lantern',{hanging:'false'}):B('end_rod',{facing:'up'}))}
      else if(nether){p(a,k,-1,B('soul_sand'));if(a!==M)p(a,k,0,B('nether_wart',{age:'3'}))}
      else{p(a,k,-1,B('end_stone'));const r=rnd(a,base.X,k+base.Z,544);if(a!==M&&r<.3){p(a,k,0,B(r<.1?'amethyst_block':r<.2?'end_stone':'obsidian'));if(r<.16)p(a,k,1,B(r<.1?'purple_stained_glass':'end_stone_brick_wall'))}}}
  }
  // ---- farms that work. Machines are laid out along i, with the picking side towards the front
  function farmPiece(k,h){
    const {p,F,AX,s,x,y,z,o,r}=h,away=(a,b,c,id)=>{const q=REG[id];if(r&&q.p.axis&&q.p.axis!=='y')id=B(q.name,{...q.p,axis:AX(q.p.axis)});if(r&&q.p.facing&&DIRN.includes(q.p.facing))id=B(q.name,{...q.p,facing:DIRN[F(DIRN.indexOf(q.p.facing))]});p(a,b,c,id)},raw=(a,b,c,id)=>{const k0=SK;SK=0;away(a,b,c,id);SK=k0}; // raw: never recoloured
    const foot=(a,c,d,f,id)=>{for(let i=a;i<=d;i++)for(let j=c;j<=f;j++){const[X,Z]=spot(x,z,r,i,j);if(cellAt(X,y-1,Z))continue;over(X,y-1,Z,typeof id==='function'?id(i,j):id,o);down(X,y-2,Z,()=>B('cobblestone'),o)}},jit=(a,b,c)=>rnd(x+a,y+b,z+c,550);
    const PL=B('spruce_planks'),LG=log('spruce_log'),FE=B('spruce_fence'),lit=B('lantern',{hanging:'true'}),HOP=f=>B('hopper',{facing:f,enabled:'true'}),BIN=B('barrel',{facing:'up',open:'false'}),HAY=a=>B('hay_block',{axis:a});
    // a shed roof: rows of stairs from both long sides up to a ridge
    const gable=(x0,x1,z0,z1,q)=>{const n=(z1-z0+3)>>1;for(let e=0;e<n;e++)for(let i=x0-1;i<=x1+1;i++){const a=z0-1+e,b=z1+1-e;if(a===b)p(i,q+e,a,slab('dark_oak'));else{away(i,q+e,a,stairs('dark_oak',2));away(i,q+e,b,stairs('dark_oak',0))}if(i===x0||i===x1)for(let j=a+1;j<b;j++)p(i,q+e,j,PL)}};
    switch(k){
      case'pen':{const A=[4,6,9][s],C0=[3,4,6][s];
        for(let i=-A;i<=A;i++)for(let j=-C0;j<=C0;j++){const[X,Z]=spot(x,z,r,i,j),rim=Math.abs(i)===A||Math.abs(j)===C0;if(cellAt(X,y-1,Z)||wet(X,Z))continue;if(!rim)over(X,y-1,Z,B(jit(i,0,j)<.24?'coarse_dirt':'grass_block'),o);if(rim){p(i,0,j,FE);if((i+A)%4===0&&(j===-C0||j===C0)||Math.abs(i)===A&&(j+C0)%4===0&&jit(i,1,j)<.6)p(i,1,j,FE)}}
        raw(1,0,C0,B(GATEWOOD[h.th]+'_fence_gate',{facing:'south',in_wall:'false',open:'false',powered:'false'}));for(const i of[0,2]){p(i,1,C0,FE);p(i,2,C0,B('lantern',{hanging:'false'}))}
        const w=[1,2,3][s];for(let i=-w-1;i<=w+1;i++)for(let j=-C0+1;j<=-C0+2+(s>0);j++)away(i,3,j,j===-C0+1?B('dark_oak_planks'):slab('dark_oak'));for(let i=-w-1;i<=w+1;i++)for(let q=0;q<3;q++)if(Math.abs(i)===w+1)p(i,q,-C0+1,LG),p(i,q,-C0+2+(s>0),q<3?FE:0);else p(i,q,-C0+1,PL);
        away(-w,0,-C0+2,HAY('x'));p(w,0,-C0+2,HAY('y'));if(s)p(w,1,-C0+2,HAY('y'));p(0,2,-C0+2,lit);
        const t=[-A+2,C0-2];for(let e=0;e<2+s;e++){const[X,Z]=spot(x,z,r,t[0]+e,t[1]);if(!cellAt(X,y-1,Z)&&!wet(X,Z)&&ht(X,Z)===y){set(X,y-1,Z,B('water'),o);set(X,y-2,Z,B('stone'),o)}}break}
      case'coop':{ // hens stand on hoppers; whatever they lay runs to the chest
        const w=[1,2,3][s];foot(-w-1,-1,w+1,1,B('cobblestone'));for(let i=-w-1;i<=w+1;i++)for(let j=-1;j<=1;j++)for(let q=0;q<5;q++)p(i,q,j,0);
        for(let i=-w-1;i<=w+1;i++){for(const j of[-1,0,1])if(!(j===1&&Math.abs(i)<=w))p(i,0,j,B('cobblestone'));for(let q=1;q<4;q++){const e=Math.abs(i)===w+1;p(i,q,-1,e?LG:PL);if(e){p(i,q,0,PL);p(i,q,1,q<2?0:FE)}}}
        for(let i=-w;i<=w;i++){raw(i,1,0,HOP(i<w?'east':'south'));raw(i,2,1,B('iron_bars'));raw(i,3,1,B('iron_bars'));if(i<w)p(i,1,1,PL);p(i,4,0,i===-w?0:PL);p(i,4,-1,PL);p(i,4,1,PL);if(i<w)p(i,0,1,PL)}
        p(w,0,1,B('cobblestone'));raw(w,1,1,B('chest',{facing:'south',type:'single'}));for(const j of[-1,0,1])for(const e of[-w-1,w+1])p(e,4,j,PL);away(-w,4,0,B('spruce_trapdoor',{facing:'south',half:'top',open:'false'}));
        for(let i=-w-2;i<=w+2;i++){away(i,4,-2,stairs('dark_oak',2));away(i,4,2,stairs('dark_oak',0));away(i,5,-1,stairs('dark_oak',2));away(i,5,1,stairs('dark_oak',0));if(i!==-w)p(i,5,0,i<-w?slab('dark_oak'):slab('dark_oak'))}p(-w-1,3,2,0);for(const e of[-w-1,w+1])p(e,3,2,lit);
        p(-w-2,0,0,HAY('y'));if(s)away(w+2,0,0,HAY('x'));for(let q=1;q<5;q++)away(-w,q,-2,B('ladder',{facing:'north'}));away(-w,4,-2,B('ladder',{facing:'north'}));finds.add('Egg coop');break}
      case'canefarm':{ // an observer sees the cane grow, and a piston breaks it into the water
        const L=[4,7,7][s],two=s>1,c=i=>i-(L>>1),AN=B('polished_andesite'),GL=B('light_blue_stained_glass'),wall=(i,q)=>q===0?B('cobblestone'):(c(i)+20)%4===0?LG:PL,b0=two?-4:-1;foot(c(-1),b0,c(L+1),4,B('cobblestone'));
        for(let i=-1;i<=L+1;i++)for(let j=b0;j<=4;j++)for(let q=0;q<7;q++)p(c(i),q,j,0);
        for(let i=-1;i<=L+1;i++){const end0=i===-1||i===L+1,on=i>=0&&i<L;
          p(c(i),0,0,i===L?0:B('stone'));if(i>=0&&i<=L)raw(c(i),1,0,B('water',{level:String(i)}));if(end0)for(let q=1;q<6;q++)p(c(i),q,0,q===1&&i===L+1?0:PL);
          for(const e of two?[1,-1]:[1]){const f=e>0?'north':'south',b=e>0?'south':'north';
            p(c(i),0,e,B('stone'));raw(c(i),1,e,on?B('sand'):AN);if(on)raw(c(i),2,e,B('sugar_cane',{age:'0'}));else for(let q=2;q<6;q++)p(c(i),q,e,PL);
            for(const q of[0,1,2])p(c(i),q,2*e,PL);if(on){raw(c(i),3,2*e,B('piston',{extended:'false',facing:f}));raw(c(i),4,2*e,B('observer',{facing:f,powered:'false'}))}else for(const q of[3,4,5])p(c(i),q,2*e,PL);p(c(i),5,2*e,on?0:PL);
            for(const q of[0,1,2])p(c(i),q,3*e,PL);raw(c(i),3,3*e,on?AN:PL);if(!on)for(const q of[4,5])p(c(i),q,3*e,PL);for(let q=0;q<6;q++)p(c(i),q,4*e,q===4&&on&&i%2?GL:wall(i,q))}
          if(!two)for(let q=0;q<6;q++)p(c(i),q,-1,q===0?B('cobblestone'):q===1?PL:on?GL:LG);if(i%3===1){for(let j=b0+1;j<4;j++)p(c(i),6,j,log('spruce_log',AX('z')));p(c(i),5,0,lit)}}
        gable(c(-1),c(L+1),b0,4,6);
        for(const e of two?[1,-1]:[1]){const dust=[];for(let i=0;i<L;i++)dust.push([...(([a,b])=>[a,y+4,b])(spot(x,z,r,c(i),3*e))]);const k0=SK;SK=0;wiring(dust,[],o);SK=k0}
        raw(c(L),0,0,HOP('east'));raw(c(L+1),0,0,B('chest',{facing:'east',type:'single'}));raw(c(L+1),1,0,GL);for(const j of[b0,4])p(c(L+2),3,j,B('lantern',{hanging:'true'})),p(c(L+2),4,j,FE);finds.add('Sugar cane farm');break}
      case'smelter':{ // each furnace has a bin for ore on top, one for coal behind it, and they all empty into one chest
        const n=[2,3,5][s],c=i=>i-(n>>1),BR=B('bricks');foot(c(-1),-1,c(n),2,B('cobblestone'));for(let i=-1;i<=n;i++)for(let j=-1;j<=2;j++)for(let q=0;q<7;q++)p(c(i),q,j,0);
        for(let i=0;i<n;i++){p(c(i),0,0,B('cobblestone'));raw(c(i),1,0,HOP('east'));raw(c(i),2,0,B('furnace',{facing:'south',lit:'false'}));raw(c(i),3,0,HOP('down'));raw(c(i),4,0,BIN);raw(c(i),2,-1,HOP('south'));raw(c(i),3,-1,BIN);p(c(i),0,-1,BR);p(c(i),1,-1,BR);p(c(i),0,1,BR);p(c(i),1,1,slab('brick','top'))}
        p(c(n),0,0,B('cobblestone'));raw(c(n),1,0,B('chest',{facing:'south',type:'single'}));for(const j of[-1])for(let q=0;q<6;q++)p(c(n),q,j,q<5?LG:0);for(let q=0;q<6;q++){p(c(-1),q,0,q<5?BR:0);p(c(-1),q,-1,q<5?BR:0)}
        for(let q=0;q<5;q++){p(c(-1),q,2,q?FE:B('cobblestone'));p(c(n),q,2,q?FE:B('cobblestone'))}for(let i=-1;i<=n;i++)for(let j=-1;j<=2;j++)p(c(i),6,j,j===-1||j===2?slab('dark_oak'):B('dark_oak_planks'));for(let i=-1;i<=n;i++)if(i===-1||i===n)for(const j of[-1,0,1,2])p(c(i),5,j,B('dark_oak_planks'));
        for(let q=5;q<9+s;q++)p(c(-1),q,0,BR);p(c(-1),9+s,0,B('campfire',{facing:'north',lit:'true',signal_fire:'true'}));p(c(n-1),5,1,lit);if(n>2)p(c(0),5,1,lit);p(c(n),0,1,BIN);finds.add('Furnace house');break}
      case'sorter':{ // one slice for each kind of item: a filter hopper, and a comparator that opens the hopper under it when an item has come in
        const n=[4,6,9][s],c=i=>i-(n>>1),ST=B('stone_bricks'),REP=B('repeater',{delay:'1',facing:'north',locked:'false',powered:'false'}),CMP=B('comparator',{facing:'south',mode:'compare',powered:'false'}),TOR=B('redstone_wall_torch',{facing:'south',lit:'true'}),LOCK=B('hopper',{facing:'south',enabled:'false'}),cel=B('barrel',{facing:'south',open:'false'});foot(c(-1),-4,c(n+1),3,B('cobblestone'));
        for(let i=-1;i<=n+1;i++)for(let j=-4;j<=3;j++)for(let q=0;q<8;q++)p(c(i),q,j,0);const dust=[],D=(a,b,e)=>{const[X,Z]=spot(x,z,r,a,e);dust.push([X,y+b,Z])};
        for(let i=0;i<n;i++){const a=c(i);p(a,0,-3,ST);D(a,1,-3);raw(a,0,-2,REP);p(a,1,-2,ST);D(a,2,-2);p(a,0,-1,ST);p(a,1,-1,ST);raw(a,2,-1,CMP);raw(a,0,0,TOR);raw(a,1,0,LOCK);raw(a,2,0,HOP('north'));raw(a,3,0,HOP('east'));p(a,0,1,PL);raw(a,1,1,cel);p(a,4,0,i?slab('spruce'):0)}
        raw(c(0),4,0,B('chest',{facing:'south',type:'single'}));for(let q=0;q<3;q++)p(c(n),q,0,q?PL:LG);raw(c(n),3,0,B('chest',{facing:'south',type:'single'}));p(c(n),0,1,PL);p(c(n),1,1,B('lantern',{hanging:'false'}));
        const k0=SK;SK=0;wiring(dust,[],o);SK=k0;
        for(let i=-1;i<=n+1;i++){const e=i===-1||i===n+1;for(let q=0;q<6;q++)p(c(i),q,-4,q===0?B('cobblestone'):e||i%3===2&&q<5?LG:PL);if(e)for(let j=-3;j<=2;j++)for(let q=0;q<6;q++)if(j<1||j===2&&q<6)p(c(i),q,j,j===2?LG:q===0?B('cobblestone'):PL);if(!e)for(const j of[2])p(c(i),5,j,log('spruce_log',AX('x')))}
        for(const i of[1,n-1])p(c(i),4,2,lit);gable(c(-1),c(n+1),-4,2,6);away(c(0),0,2,stairs('spruce',0));break}
      case'wheatfarm':{ // a farmer sows, and a dispenser with a bucket of water washes the ripe wheat into hoppers
        const n=s+1,W=6*n,c=i=>i-(W>>1),CB=(i,j)=>B(jit(i,0,j)<.8?'cobblestone':'mossy_cobblestone'),DIS=B('dispenser',{facing:'south',triggered:'false'});foot(c(-1),-4,c(W+1),5,B('cobblestone'));
        for(let i=-1;i<=W+1;i++)for(let j=-4;j<=5;j++)for(let q=0;q<6;q++)p(c(i),q,j,0);
        for(let i=0;i<=W;i++)for(let j=-3;j<=4;j++){const a=c(i),rim=i%6===0||j===-3||j===4;if(rim){p(a,0,j,CB(i,j));if(i%6===0&&j>-3&&j<4)raw(a,-1,j,B('water'));if(j===-3||j===4||i===0||i===W)p(a,1,j,FE);continue}
          const u=i%6;if(j===-2)p(a,-1,j,PL);else if(j<3){raw(a,-1,j,B('farmland',{moisture:'7'}));raw(a,0,j,B('wheat',{age:'7'}))}else raw(a,-1,j,HOP(u<5?'east':'south'))}
        for(let e=0;e<n;e++){const m=c(e*6+3),h=c(e*6+5);raw(m,0,-3,DIS);p(m,1,-3,slab('stone_brick'));raw(m,0,-4,B('stone_button',{face:'wall',facing:'north',powered:'false'}));raw(h,0,4,B('light_blue_stained_glass'));raw(h,-1,4,B('chest',{facing:'south',type:'single'}));p(h,-1,5,0);p(h,-2,5,B('cobblestone'));away(h-1,-1,5,stairs('cobblestone',3));p(m,1,4,B('composter',{level:'0'}))}
        raw(c(W),1,0,B('spruce_fence_gate',{facing:'east',in_wall:'false',open:'false',powered:'false'}));away(c(W+1),0,0,stairs('cobblestone',3));if(n>1)for(let e=1;e<n;e++)for(const j of[-2,-1,1,2,3])p(c(e*6),1,j,0);
        for(const i of[0,W])for(const j of[-3,4]){for(let q=1;q<4;q++)p(c(i),q,j,LG);p(c(i),4,j,B('lantern',{hanging:'false'}))}for(let e=1;e<n;e++){p(c(e*6),2,-3,FE);p(c(e*6),3,-3,B('lantern',{hanging:'false'}));p(c(e*6),2,4,FE);p(c(e*6),3,4,B('lantern',{hanging:'false'}))}break}
      case'hiddenstairs':hiddenStairs(h,{away,raw,gable,foot,jit});break;
      case'carttower':cartTower(h,{away,raw,foot});break;
    }
  }
  // ---- shops: a sign beside the door, a bracket with something on it, and goods on the step
  function shopFronts(){
    const seen=new Set(),kinds=new Map(),free=i=>!i||['plant','button'].includes(REG[i].kind)||REG[i].name.endsWith('_leaves');
    const hangs=new Set();for(const g of groups){const l=g.filter(q=>q.job&&q.g);if(l.length)hangs.add((l.find(q=>[0,1,2,3].some(d=>doors.has(q.o*4+d)||forced.has(q.o*4+d)))||l[0]).key)}
    for(const q of rooms){
      if(!q.job||!JOBS[q.job]||!q.g)continue;const {M,S,Y,H,o,m}=q,wood=SIGNWOOD[m.t],J=JOBS[q.job];
      const ds=[2,1,0,3].filter(d=>doors.has(o*4+d)||forced.has(o*4+d));let hung=!hangs.has(q.key);
      for(const d of ds.length?ds:[2,1,0,3].filter(d=>nb(q,d)===0)){
        const D=forced.has(o*4+d)?forced.get(o*4+d):ds.length?M:-9,look=(a,r)=>{const[x,z]=at(q,d,a,1),[bx,bz]=at(q,d,a,0);return inWorld(x,z)&&!cellAt(x,Y+r,z)&&!wet(x,z)&&free(get(x,Y+r,z))&&cube(get(bx,Y+r,bz))&&isOp(get(bx,Y+r,bz))?[x,z]:null};
        // the sign: next to the door, at eye level
        let p=null,r=2;if(D<0){for(const a of[M,M-1,M+1])for(const e of[2,1,3])if(!p){p=look(a,e);r=e}}else for(const[a,e]of[[D-1,2],[D+1,2],[D-1,3],[D+1,3],[D-2,2],[D+2,2],[D,3],[D,4]])if(!p&&a>=0&&a<S&&e<H){p=look(a,e);r=e}
        if(!p)continue;over(p[0],Y+r,p[1],B(wood+'_wall_sign',{facing:DIRN[d]}),o);if(hung)continue;hung=true;kinds.set(q.job,q);
        // the bracket, over the head of anyone who walks past
        const icon=B(...(J.icon==='barrel'?['barrel',{facing:DIRN[d],open:'false'}]:J.icon==='hay_block'?['hay_block',{axis:d&1?'x':'z'}]:J.icon==='furnace'?['furnace',{facing:DIRN[d],lit:'false'}]:[J.icon]));
        for(const a of D<0?[1,S-2]:[D+2,D-2,S-1,0]){if(a<0||a>=S)continue;const[bx,bz]=at(q,d,a,0),[x1,z1]=at(q,d,a,1),[x2,z2]=at(q,d,a,2),y=Y+Math.min(4,H-1);
          if(standAt(x2,z2)>y-3||!isOp(get(bx,y,bz))||[[x1,y,z1],[x2,y,z2],[x2,y-1,z2]].some(([x,e,z])=>!inWorld(x,z)||cellAt(x,e,z)||get(x,e,z)&&!free(get(x,e,z))))continue;
          const F=B(m.t===1||m.t===5||m.t===7?'iron_bars':'dark_oak_fence');over(x1,y,z1,F,o);over(x2,y,z2,F,o);over(x2,y-1,z2,icon,o);break}
        // goods beside the door, where there is level ground
        if(D>=0)for(const a of[D-2,D+2]){if(a<0||a>=S)continue;const[x,z]=at(q,d,a,1);if(get(x,Y,z)||cellAt(x,Y,z)||standAt(x,z)!==Y||town.paths.has(x+','+z)||wet(x,z))continue;
          const g={tavern:KEG,bakery:B('hay_block',{axis:'y'}),smithy:a<D?B('anvil',{facing:DIRN[cw(d)]}):KEG,library:B('bookshelf'),shop:KEG,butcher:KEG,tailor:B(['red_wool','blue_wool','yellow_wool'][a%3]),bowyer:B('hay_block',{axis:'y'}),mapmaker:KEG,mason:B('stone_bricks'),healer:LEAF(),school:B('bookshelf')}[q.job];over(x,Y,z,g,o);if(g===KEG&&rnd(x,Y,z,641)<.7)over(x,Y+1,z,B('potted_dandelion'),o)}
      }
      // three trades side by side make a street of shops
      if(!seen.has(q.key)){seen.add(q.key);const near=new Set([q.job]);for(const e of byKey.values()){const j=town.jobs.get(e.key);if(j&&Math.max(e.X-(q.X+q.S),q.X-(e.X+e.S),e.Z-(q.Z+q.S),q.Z-(e.Z+e.S))<14)near.add(j)}if(near.size>=5)finds.add('Market quarter')}
    }
  }
  // ---- town walls: over hill and water, with towers, and a gate wherever a road goes through
  function buildWall(it,o){
    skin(0);
    const K=WALLS[it.th||0],s=it.s,hw=WALLHW[s],HW=WALLH[s],line=wallLine(it),{N,cols,corners,point,near}=line,TR0=TOWERR[s],wrap=i=>it.c?((i%N)+N)%N:Math.max(0,Math.min(N-1,i)),low=TOP-14;
    if(N<4)return;const mid=[...Array(N)],G0=new Int16Array(N).fill(-99),road=new Uint8Array(N),damp=new Uint8Array(N),all=[...cols.values()];
    for(const c of all){if(c.D>hw+.35)continue;const h=ht(c.x,c.z);if(h>G0[c.i])G0[c.i]=h;if(c.D<.71){const t=town.paths.get(c.x+','+c.z)||0,k=t%100;if(t!==4&&k&&k!==8&&(k<15||k===19||k===20))road[c.i]=1;if(t===4)damp[c.i]=1}}
    for(let i=0;i<N;i++)if(G0[i]<-9)G0[i]=G0[wrap(i-1)]>-9?G0[wrap(i-1)]:ht(...point(i));
    // gates: stretches of road across the wall, or the one that was asked for
    const gates=[];if(it.gate!==undefined)for(let i=-1;i<2;i++)road[wrap(it.gate+i)]=1;
    for(let i=0;i<N;i++){if(!road[i]||it.c&&i===0&&road[N-1]&&!road.every(v=>v))continue;let b=i;while(b-i<N&&(it.c||b+1<N)&&(road[wrap(b+1)]||road[wrap(b+2)]&&(it.c||b+2<N)))b++;const n=b-i+1;if(n<15&&(it.c||i>1&&b<N-2))gates.push({a:i,b,n,mid:(i+b)>>1});if(b>=N)break;i=b}
    const span=(i,g)=>{for(const e of it.c?[0,N,-N]:[0]){if(i+e>=g.a&&i+e<=g.b)return 0;}return Math.min(...(it.c?[0,N,-N]:[0]).map(e=>Math.max(g.a-(i+e),(i+e)-g.b)))};
    // towers: on every corner and end, and along the longer stretches
    const towers=[];for(const c of corners)if(!towers.some(t=>Math.hypot(t.x-c.x,t.z-c.z)<TR0*2+4))towers.push({...c,big:true});
    const far=(i,j)=>{const d=Math.abs(i-j);return it.c?Math.min(d,N-d):d},stops=towers.map(t=>t.i).sort((a,b)=>a-b);
    const runs=stops.length?stops.map((a,n)=>[a,n+1<stops.length?stops[n+1]:it.c?stops[0]+N:a]):[[0,N]],step=[24,28,34][s];
    for(const[a,b]of runs){const k=Math.max(stops.length?0:3,Math.round((b-a)/step)-(stops.length?1:0)),n=stops.length?k+1:k;for(let j=stops.length?1:0;j<n&&k>0;j++){const w=Math.round(a+(b-a)*j/n);
      for(const e of[0,1,-1,2,-2,3,-3,5,-5,7,-7,9,-9]){const i=wrap(w+e);if(damp[i]||gates.some(g=>span(i,g)<TR0+(s?5:3))||towers.some(t=>far(t.i,i)<TR0*2+4))continue;const[x,z]=point(i);towers.push({x,z,i,big:!stops.length});break}}}
    const hall=t=>{const h=ht(t.x,t.z);for(let i=-TR0;i<=TR0;i++)for(let k=-TR0;k<=TR0;k++)if(cellAt(t.x+i,h+1,t.z+k)||!inWorld(t.x+i,t.z+k))return true;return false},up=towers.filter(t=>!hall(t));
    // the height of the walk: never less than it should be over the ground, and rising one step at a time
    const T=new Int16Array(N),rise=src=>{for(let i=0;i<N;i++){let v=-99;for(let e=-16;e<=16;e++){const j=i+e;if(!it.c&&(j<0||j>=N))continue;v=Math.max(v,src[wrap(j)]-Math.abs(e))}T[i]=Math.min(low,v)}};
    const T0=G0.map(h=>h+HW);rise(T0);for(let n=0;n<2;n++){const t1=T.slice();for(const t of up){let v=0;for(let e=-TR0-1;e<=TR0+1;e++)v=Math.max(v,t1[wrap(t.i+e)]);for(let e=-TR0-1;e<=TR0+1;e++)t1[wrap(t.i+e)]=v}rise(t1)}
    const tone=(l,x,y,z)=>{const r=rnd(x,y,z,9);return B(l.find(m=>r<=m[0])[1])},toDir=(a,b)=>Math.abs(a)>Math.abs(b)?(a>0?1:3):(b>0?2:0);
    const inward=c=>{const[a,b]=[c.x-(c.g.a+c.g.u*Math.max(0,Math.min(c.g.l,(c.x-c.g.a)*c.g.u+(c.z-c.g.b)*c.g.w))),c.z-(c.g.b+c.g.w*Math.max(0,Math.min(c.g.l,(c.x-c.g.a)*c.g.u+(c.z-c.g.b)*c.g.w)))];return toDir(-a,-b)};
    const base=K.high||2,lamp=K.lamp?B(K.lamp,K.lamp.endsWith('froglight')?{axis:'y'}:{}):LOW,wetRun=new Int16Array(N).fill(-1);for(let i=0,n=0;i<N;i++){n=damp[i]?n+1:0;if(damp[i])wetRun[i]=n-1}
    for(const c of all){
      const {x,z,i,d,D}=c;if(!inWorld(x,z))continue;const g=ht(x,z),t=T[i],w=!!wet(x,z),rim=D>hw-.7,out=it.c?d>0:true,arch=damp[i]&&wetRun[i]%7>1;
      if(D<=hw+.35){
        const y0=arch&&w?Math.min(g+3,t-2):g;if(w&&!arch)down(x,g-1,z,(a,b,e)=>tone(K.base,a,b,e),o);
        if(K.logs&&rim&&out){const tip=t+1+(rnd(x,1,z,642)<.5?1:0);for(let y=y0;y<=tip;y++)over(x,y,z,log(K.logs),o);over(x,tip+1,z,B('spruce_fence'),o);continue}
        for(let y=y0;y<t;y++)over(x,y,z,y===t-1?B(K.walk):y-g<base?tone(K.base,x,y,z):y===t-2&&K.band&&rim?B(K.band):tone(K.m,x,y,z),o);
        if(rim&&out){over(x,t,z,B(K.par),o);if(K.cap)over(x,t+1,z,slab(K.cap),o);else if(!K.plain&&i%4<2)over(x,t+1,z,B(K.par),o)}
        else if(rim){over(x,t,z,B(K.rail),o);if(i%12===6)over(x,K.lamp?t:t+1,z,lamp,o)}
        else if(i%12===6&&!it.c&&D<.5&&hw>1)over(x,t-1,z,B(K.lamp||'glowstone')===0?0:lamp===LOW?B('jack_o_lantern',{facing:'south'}):lamp,o);
        if(!rim)for(const e of[1,-1]){const n=wrap(i+e);if(n!==i&&T[n]===t+1){over(x,t,z,stairs(K.trim,toDir(c.g.u*e,c.g.w*e)),o);break}} // steps where the walk climbs
      }else if(D<=hw+1.3){
        if(s&&!K.logs&&out&&get(x,t-1,z)===0)add(x,t-1,z,stairs(K.trim,inward(c),'top'),o);
        if(!w&&!K.logs&&!town.paths.has(x+','+z)&&!surf.has(x+','+z))add(x,g,z,stairs(FULL[K.trim]&&K.base!==COB&&K.base!==SB?K.trim:'cobblestone',inward(c)),o);
        if(s&&out&&!K.logs&&i%24>10&&i%24<13&&!gates.some(q=>span(i,q)<5))for(let r=2;r<5;r++)add(x,t-r,z,B(r===4&&i%24===12?'white_wool':K.flag),o);
      }
    }
    for(const q of gates){ // two stout turrets, and later the way through
      if(!s)continue;for(const c of all){if(c.d<hw-.7||c.D>hw+2.35||cellAt(c.x,ht(c.x,c.z),c.z)||wet(c.x,c.z))continue;const e=span(c.i,q);if(e<1||e>3||!inWorld(c.x,c.z))continue;const t=T[c.i]+2;for(let y=ht(c.x,c.z);y<t;y++)over(c.x,y,c.z,y===t-3&&K.band?B(K.band):y-ht(c.x,c.z)<base?tone(K.base,c.x,y,c.z):K.logs?log(K.logs):tone(K.m,c.x,y,c.z),o);
        if(e===2){if(c.D>hw+1.3)over(c.x,t,c.z,B(K.rail),o);else if(c.D>hw+.3)over(c.x,t,c.z,B(K.par),o)}else over(c.x,t,c.z,B(K.par),o);if(e===2&&c.D>hw+1.3)over(c.x,t+1,c.z,lamp,o)}
    }
    for(const t of up)wallTower(t);
    for(const q of gates){
      const oh=Math.min(HW-2,q.n<4?3:q.n<6?4:5+(s>1&&q.n>7?1:0));
      for(const c of all){if(span(c.i,q)>0||c.D>hw+2.35)continue;const{x,z}=c,g=ht(x,z),top=Math.min(g+oh,T[c.i]-1),edge=q.n>2&&(it.c?far(c.i,wrap(q.a))===0||far(c.i,wrap(q.b))===0:c.i===q.a||c.i===q.b),mine=y=>inb(x,y,z)&&own[ix(x,y,z)]===o;
        for(let y=g;y<top;y++)if(mine(y))over(x,y,z,0,o);if(c.D>hw+.35)continue;
        if(edge&&oh>3&&mine(top)){const e=far(c.i,wrap(q.a))===0?-1:1;over(x,top-1,z,stairs(K.trim,toDir(c.g.u*e,c.g.w*e),'top'),o)}
        else if(oh>3&&q.n>2&&c.d>hw-.7&&mine(top))over(x,top-1,z,B('iron_bars'),o);
        if(c.D<.5&&far(c.i,wrap(q.mid))===0&&mine(top)){if(K.lamp)over(x,top,z,lamp,o);else over(x,top-1,z,B('lantern',{hanging:'true'}),o)}}
      gateSteps(q);finds.add('Gate in the wall');
    }
    if(it.c){let n=0;for(const e of byKey.values())if(e.y===0&&!e.up<0||e.y===0)if(near(e.X+e.M,e.Z+e.M).d<0)n++;if(n>=12)finds.add('Walled town')}

    function gateSteps(q){ // a stair up to the walk, against the inside of the wall
      if(K.logs&&!s)return;for(const e of[1,-1]){const from=e>0?q.b+3:q.a-3,run=[];let ok=true,y=T[wrap(from)]-1;
        for(let k=0;k<HW+9&&ok;k++){const j=from+k*e;if(!it.c&&(j<1||j>=N-1)){ok=false;break}const i=wrap(j),[px,pz,g]=point(i);if(Math.max(Math.abs(g.u),Math.abs(g.w))<.98||T[i]!==T[wrap(from)]||up.some(t=>far(t.i,i)<TR0+2)){ok=false;break}
          // which side is the inside
          const nx=Math.round(-g.w),nz=Math.round(g.u),sg=near(px+nx*3,pz+nz*3).d<0?1:-1,C2=[1,2].map(r=>[px+nx*sg*(hw+r),pz+nz*sg*(hw+r)]);
          if(C2.some(([x,z])=>!inWorld(x,z)||wet(x,z)||cellAt(x,ht(x,z),z)||cellAt(x,y,z)||town.paths.has(x+','+z)&&isRoad(town.paths.get(x+','+z)))){ok=false;break}
          const h=Math.max(...C2.map(p=>ht(...p)));run.push({C2,y,g,px:px+nx*sg*hw,pz:pz+nz*sg*hw});if(y<=h)break;y--;if(k===HW+8)ok=false}
        if(!ok||run.length<3)continue;
        run.forEach((r,k)=>{for(const[x,z]of r.C2){for(let b=ht(x,z);b<r.y;b++)over(x,b,z,tone(K.base,x,b,z),o);over(x,r.y,z,stairs(K.logs?'spruce':FULL[K.trim]?K.trim:'stone_brick',toDir(-r.g.u*e,-r.g.w*e)),o);for(let b=1;b<4;b++)if(own[ix(x,r.y+b,z)]===o)over(x,r.y+b,z,0,o)}});
        // a landing in front of the first step, and a gap in the rail
        const[a]=run,b0=wrap(from-e),[lx,lz,g]=point(b0),nx=Math.round(-g.w),nz=Math.round(g.u),sg=near(lx+nx*3,lz+nz*3).d<0?1:-1,t=T[wrap(from)];for(const r of[1,2]){const x=lx+nx*sg*(hw+r),z=lz+nz*sg*(hw+r);if(cellAt(x,t-1,z)||!inWorld(x,z))continue;for(let b=ht(x,z);b<t;b++)over(x,b,z,b===t-1?B(K.walk):tone(K.base,x,b,z),o);if(!get(x,t,z)&&r===2)over(x,t,z,B(K.rail),o)}
        for(const y of[t,t+1])over(lx+nx*sg*hw,y,lz+nz*sg*hw,0,o);return}
    }
    function wallTower(t){
      const R=TR0,{x:cx,z:cz}=t,FT=T[t.i],lift=[4,5,6][s],TT=FT+lift,ring=(i,j)=>K.sq?Math.max(Math.abs(i),Math.abs(j))-R:Math.hypot(i,j)<=R-.6?-1:Math.hypot(i,j)<=R+.4?0:1,roof=t.big?K.roof:K.roof==='flat'?'flat':'battle';
      let gf=0,damp0=wet(cx,cz);for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)if(ring(i,j)<0)gf=Math.max(gf,ht(cx+i,cz+j));
      const put=(i,y,j,id)=>over(cx+i,y,cz+j,id,o),skinAt=(x,y,z,g)=>y-g<base+1?tone(K.base,x,y,z):y===TT-2&&K.band?B(K.band):K.logs?log(K.logs):tone(K.m,x,y,z);
      for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){const e=ring(i,j),x=cx+i,z=cz+j;if(e>0)continue;const g=ht(x,z);
        if(!e){if(wet(x,z))down(x,g-1,z,(a,b,c)=>tone(K.base,a,b,c),o);for(let y=g;y<TT;y++)put(i,y,j,skinAt(x,y,z,g))}
        else{for(let y=g-1;y<gf;y++)put(i,y,j,B(y===gf-1?K.floor:'cobblestone'));if(wet(x,z))put(i,g-1,j,B(K.floor));for(let y=gf;y<TT;y++)put(i,y,j,y===FT-1||y===TT-1?B(K.floor):0)}}
      // which sides meet the wall, and which are free for a door
      const free=[],inner=[];for(let d=0;d<4;d++){const[a,b]=DV[d];let hit=false;for(const k of[R,R+1,R+2]){const c=cols.get((cx+a*k)+','+(cz+b*k));if(c&&c.D<=hw+.4)hit=true}if(hit)continue;free.push(d);const x=cx+a*(R+1),z=cz+b*(R+1),q=near(cx+a*(R+3),cz+b*(R+3));if((!it.c||q.d<0)&&inWorld(x,z)&&!wet(x,z)&&!cellAt(x,gf,z)&&ht(x,z)<=gf&&gf-ht(x,z)<4)inner.push(d)}
      const dd=damp0?undefined:it.c||!inner.length?inner[0]:inner.find(d=>near(cx+DV[d][0]*(R+3),cz+DV[d][1]*(R+3)).d<0)??inner[0],dl=free.find(d=>d===opp(dd??9))??free.find(d=>d!==dd);
      if(dd!==undefined){const[a,b]=DV[dd];put(a*R,gf,b*R,B(K.door+'_door',{facing:DIRN[opp(dd)],half:'lower',hinge:'left',open:'false'}));put(a*R,gf+1,b*R,B(K.door+'_door',{facing:DIRN[opp(dd)],half:'upper',hinge:'left',open:'false'}));
        for(let k=1;k<5;k++){const x=cx+a*(R+k),z=cz+b*(R+k),h=ht(x,z);if(cellAt(x,gf,z))break;for(const y of[gf-k+1,gf-k+2])if(y>=h&&own[ix(x,y,z)]===o)over(x,y,z,0,o);if(h>gf-k)break;for(let y=h;y<gf-k;y++)over(x,y,z,tone(K.base,x,y,z),o);over(x,gf-k,z,stairs('cobblestone',opp(dd)),o)}}
      // slits, and openings onto the walk
      for(let d=0;d<4;d++)if(free.includes(d)){const[a,b]=DV[d];put(a*R,FT+1,b*R,B(K.lamp?'glass_pane':'iron_bars'));if(d!==dd&&d!==dl&&FT-gf>5)put(a*R,gf+2,b*R,B(K.lamp?'glass_pane':'iron_bars'))}
      for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)if(!ring(i,j)){const c=cols.get((cx+i)+','+(cz+j));if(c&&c.D<.71&&far(c.i,t.i)>0)for(const y of[FT,FT+1])put(i,y,j,0)}
      for(const c of all)if(c.D<=hw-.7&&far(c.i,t.i)<=R+2&&far(c.i,t.i)>0&&ring(c.x-cx,c.z-cz)>0)for(const y of[FT,FT+1])if(own[ix(c.x,y,c.z)]===o&&T[c.i]<=y)over(c.x,y,c.z,0,o);
      if(dl!==undefined){const[a,b]=DV[dl],k=R-1;for(let y=damp0?FT:gf;y<(roof==='battle'||roof==='flat'?TT:FT);y++)put(a*k,y,b*k,B('ladder',{facing:DIRN[opp(dl)]}))}
      const hang=y=>K.lamp?put(0,y+1,0,lamp):put(0,y,0,B('lantern',{hanging:'true'}));if(FT-gf>2)hang(FT-2);hang(TT-2);
      if(opt.furn!==false&&R>2&&!damp0){const c=K.sq?R-1:R-2,l=[[-c,-c],[c,-c],[c,c],[-c,c]].filter(([i,j])=>!get(cx+i,gf,cz+j)&&(dl===undefined||Math.abs(i-DV[dl][0]*(R-1))+Math.abs(j-DV[dl][1]*(R-1))>1));l.slice(0,3).forEach(([i,j],n)=>put(i,gf,j,n===0?KEG:n===1?CHEST(DIRN[i<0?1:3]):B('crafting_table')));if(l[0])put(l[0][0],gf+1,l[0][1],KEG)}
      // the top
      const edge=(i,j)=>i===0&&j===0?2:toDir(-i,-j),R1=R+1;
      if(roof==='battle'||roof==='flat'){
        for(let i=-R1;i<=R1;i++)for(let j=-R1;j<=R1;j++){const e=ring(i,j),x=cx+i,z=cz+j;if(!inWorld(x,z)||cellAt(x,TT,z))continue;
          if(!e){put(i,TT,j,B(K.par));if(!K.plain&&(K.sq?((i+j)&1)===(R&1?0:0):((i*3+j*5)&1)===0))put(i,TT+1,j,B(K.par));else if(K.plain)put(i,TT+1,j,B(K.rail))}
          else if(e>0&&(K.sq?Math.max(Math.abs(i),Math.abs(j))===R1&&Math.abs(i)+Math.abs(j)<R1*2:Math.hypot(i,j)<=R1+.4))if(!get(x,TT-1,z))put(i,TT-1,j,stairs(K.trim,edge(i,j),'top'))}
        if(K.lamp)put(0,TT,0,lamp);else for(let y=0;y<5;y++)put(0,TT+y,0,B(y?'spruce_fence':K.rail));if(!K.lamp)for(const a of[1,2,3])for(const y of[3,4])if(a<3||y===4)put(a,TT+y,0,B(K.flag));if(!K.lamp&&R>2){put(R-1,TT,K.sq?R-1:0,KEG);put(R-1,TT+1,K.sq?R-1:0,LOW)}
      }else if(roof==='pyr'){const E=R1+(K.wide?1:0),steep=K.rm==='dark_oak'?2:1,m=K.rm;
        for(let i=-E;i<=E;i++)for(let j=-E;j<=E;j++){const a=Math.max(Math.abs(i),Math.abs(j)),k=E-a,x=cx+i,z=cz+j;if(cellAt(x,TT,z))continue;const f=Math.abs(i)>Math.abs(j)?(i<0?1:3):(j<0?2:0),y=TT-1+k*steep+(steep>1&&k?-1:0);
          if(a===0){put(0,y-1,0,B(FULL[m]));put(0,y,0,B(FULL[m]));put(0,y+1,0,B('dark_oak_fence'));put(0,y+2,0,B('dark_oak_fence'));continue}
          if(k===0&&!get(x,y,z)||k>0){if(steep>1&&k){put(i,y,j,B(FULL[m]));put(i,y+1,j,stairs(m,f))}else put(i,y,j,stairs(m,f))}}
        put(0,TT,0,LOW);if(!get(cx,TT-1,cz))put(0,TT-1,0,B(K.floor));
      }else{const tall=roof==='cone'?(K.tall?3:2):1,H2=roof==='cone'?R1*tall+1:R+2;
        for(let k=0;k<=H2;k++){const r=roof==='cone'?R1*(1-k/(H2+.6))+.35:Math.sqrt(Math.max(0,(R+.5)**2-(k*(R+.5)/(H2+.2))**2))+.1,r2=roof==='cone'?R1*(1-(k+1)/(H2+.6))+.35:k===H2?-1:Math.sqrt(Math.max(0,(R+.5)**2-((k+1)*(R+.5)/(H2+.2))**2))+.1;
          for(let i=-R1;i<=R1;i++)for(let j=-R1;j<=R1;j++){const h=Math.hypot(i,j);if(h<=r&&(h>r2-.9||k===H2)&&!cellAt(cx+i,TT+k,cz+j))put(i,TT+k,j,B(K.rm))}}
        put(0,TT+H2+1,0,B('dark_oak_fence'));put(0,TT+H2+2,0,B(K.th===7?'lightning_rod':'dark_oak_fence',K.th===7?{facing:'up'}:{}));if(!get(cx,TT,cz))put(0,TT,0,LOW)}
    }
  }
  // ---- old age: worn stone, moss and vines, and for ruins a wall top that has come down
  const GREENERY=new Set(['tree','pine','palm','cactus','bamboo','bonsai','garden','rocks','glowtree','mushroom','greattree','vines','koi','oasis','kelp','coral','dragon','bones','camel','haystack','scarecrow','boat']);
  const ageOfItem=e=>e.t==='deco'&&GREENERY.has(e.k)?0:Math.max(e.age||0,e.t==='canopy'&&e.k?town.age.get(e.k)||0:0);
  function ageing(){
    if(!town.age.size&&!items.some(e=>e.age))return;
    const memo=[],ageOf=o=>memo[o]??(memo[o]=(e=>!e?0:e.cell?town.age.get(e.key)||0:e.item?ageOfItem(e.item):0)(ents[o])),list=[],worn3=[];
    for(const i of touched)if(vox[i]){const a=ageOf(own[i]);if(a){list.push(i);if(a===3)worn3.push(i)}}
    if(!list.length)return;const X=i=>i%DX-P,Z=i=>Math.floor(i/DX)%DZ-P,YY=i=>Math.floor(i/LAYER)-YB,AIR=0;
    const smooth=(x,z,s,k)=>{const a=Math.floor(x/s),b=Math.floor(z/s),u=x/s-a,v=z/s-b,f=t=>t*t*(3-2*t),A=f(u),C=f(v);return(rnd(a,k,b,710)*(1-A)+rnd(a+1,k,b,710)*A)*(1-C)+(rnd(a,k,b+1,710)*(1-A)+rnd(a+1,k,b+1,710)*A)*C};
    const SMALL=new Set(['pane','fence','carpet','pot','button','lantern','trapdoor','rod','wall','sign','slab','bell']);
    // ---- what has fallen down
    if(worn3.length){
      const guard=new Map(),frames=new Map(),frame=q=>{let f=frames.get(q.key);if(!f){let a=q,b=q;for(;;){const n=byKey.get(q.l+':'+q.x+','+(a.y-1)+','+q.z);if(!n||town.age.get(n.key)!==3)break;a=n}for(;;){const n=byKey.get(q.l+':'+q.x+','+(b.y+1)+','+q.z);if(!n||town.age.get(n.key)!==3)break;b=n}f=[a.Y,b.Y+b.H+(b.S>>1)];frames.set(q.key,f)}return f};
      // whatever newer things rest on or lean against stays up
      const holds=new Set(['stairs','bridge','deck','canopy','wall']);for(const i of touched){if(!vox[i]||ageOf(own[i])===3)continue;const e=ents[own[i]];if(!e||!(e.cell||e.item&&holds.has(e.item.t)))continue;const x=X(i),z=Z(i),y=YY(i);if(y<=ht(x,z)+1)continue;for(const[a,b]of[[0,0],...DV]){const k=(x+a)+','+(z+b);if((guard.get(k)??-1)<y+1)guard.set(k,y+1)}}
      const gone=[];for(const i of worn3){const e=ents[own[i]],x=X(i),z=Z(i),y=YY(i),b=REG[vox[i]],n=Math.max(0,Math.min(1,(smooth(x,z,6,1)*.7+smooth(x,z,3,2)*.3-.22)*1.9)),r=rnd(x,y,z,712);let f=null;
        if(e.cell)f=frame(e);else if(e.item.t==='wall'){const h=ht(x,z);f=[h,h+WALLH[e.item.s]+5]}
        const held=y<=(guard.get(x+','+z)??-99);
        if(f){if(!held&&y>f[0]+2+n*(f[1]-f[0]+1)){gone.push(i);continue}if(b.kind==='door'||b.kind==='bed'||b.kind==='carpet'||shine(vox[i])>0||b.kind==='pot'||b.kind==='rod'||b.kind==='chest'||b.kind==='pane'&&r<.75||b.kind==='sign'&&r<.5||b.kind==='trapdoor'&&r<.5||b.kind==='button'||e.cell&&/^(barrel|bookshelf|furnace|crafting_table|cauldron|composter|lectern|loom|smoker|blast_furnace|iron_block|gold_block|hay_block)$/.test(b.name)&&r<.6)gone.push(i)}
        else if(!held&&(rnd(x>>1,y>>1,z>>1,713)<.13||SMALL.has(b.kind)&&r<.3||shine(vox[i])>0))gone.push(i)}
      for(const i of gone)vox[i]=AIR;
      // and whatever hung on that comes down too
      const S=new Set();for(const i of worn3)if(vox[i])S.add(i);const q=[],D6=[1,-1,DX,-DX,LAYER,-LAYER];
      for(const i of S){const x=X(i),z=Z(i),y=YY(i);if(y<=ht(x,z)||x<=rx0||x>=rx1||z<=rz0||z>=rz1){q.push(i);continue}for(const d of D6){const v=vox[i+d];if(v&&!S.has(i+d)&&REG[v].kind!=='plant'&&REG[v].kind!=='water'){q.push(i);break}}}
      for(const i of q)S.delete(i);for(let n=0;n<q.length;n++)for(const d of D6)if(S.has(q[n]+d)){S.delete(q[n]+d);q.push(q[n]+d)}for(const i of S)vox[i]=AIR;
    }
    // ---- wear and moss, block by block
    for(const i of list){const v=vox[i];if(!v)continue;const o=own[i],a=ageOf(o),x=X(i),z=Z(i),y=YY(i),b=REG[v],e=ents[o],h=y-ht(x,z);
      if(a>1&&b.name.endsWith('_stained_glass')&&rnd(x,y,z,719)<.35){vox[i]=B('gray_stained_glass');continue}
      if(a===2&&b.kind==='pane'&&e.cell&&rnd(x,y,z,712)<.28){vox[i]=AIR;continue}
      if(a>1&&e.cell&&!e.m.castle&&b.name===e.m.wall&&!/planks|_log|sandstone|terracotta$|deepslate|blackstone|cobble|stone/.test(b.name)&&rnd(x>>1,y>>1,z>>1,716)<(a-1)*.1&&rnd(x,y,z,717)<.85){vox[i]=mix(e.m.base,x,y,z);continue} // plaster comes off
      const w=wearOf(v);if(!w[0]&&!w[1])continue;const patch=rnd(x>>1,y>>1,z>>1,715)<.5?1.6:.45,r=rnd(x,y,z,714),moss=[0,h<3?.1:.02,h<3?.36:.15,h<3?.42:.2][a]*patch,wear=[0,.14,.2,.3][a]*(/planks|spruce|oak|birch/.test(b.name)?.5:1)*patch;
      if(w[1]&&r<moss)vox[i]=w[1];else if(w[0]&&r>1-wear)vox[i]=w[0]}
    if(!list.some(i=>ageOf(own[i])>1))return;
    // ---- what grows on it
    const grow=new Map(),want=(j,id,p,o)=>{const g=grow.get(j);if(!g||p<g[1])grow.set(j,[id,p,o])},feet=new Map(),VINE=[0,1,2,3].map(d=>B('vine',{[DIRN[d]]:'true'}));
    for(const i of list){const v=vox[i],o=own[i],a=ageOf(o);if(!v||a<2)continue;const x=X(i),z=Z(i),y=YY(i),e=ents[o],big=e.cell||e.item.t==='wall'||e.item.t==='bridge';
      if(y<=ht(x,z)+2&&big){const k=x+P+DX*(z+P);if((feet.get(k)||0)<a)feet.set(k,a)}
      if(!isOp(v)||!big)continue;
      for(let d=0;d<4;d++){const[p,q]=DV[d],nx=x+p,nz=z+q,j=ix(nx,y,nz);if(!inWorld(nx,nz)||!inR(nx,nz)||vox[j]||cellAt(nx,y,nz)||y<ht(nx,nz)||surf.has(nx+','+nz))continue;
        if(rnd(nx>>1,d,nz>>1,718)>(a===2?.4:.46)||rnd(nx>>1,y>>2,nz>>1,720)>.62)continue;const h=y-ht(nx,nz);want(j,h>2&&rnd(nx,y,nz,721)<.16?LEAF():VINE[opp(d)],d,o)}
      const j=i+LAYER;if(!vox[j]&&!cellAt(x,y+1,z)&&rnd(x,y,z,722)<(a===2?.13:.2)&&rnd(x>>1,y,z>>1,723)<.6)want(j,B('moss_carpet'),9,o)}
    for(const[j,[id,,o]]of grow)if(!vox[j])set(X(j),YY(j),Z(j),id,o);
    for(const q of rooms){const a=town.age.get(q.key)||0;if(a<2)continue;const y=q.Y+q.H-1;for(const[i,k,p,r]of[[1,1,-1,-1],[q.S-2,1,1,-1],[1,q.S-2,-1,1],[q.S-2,q.S-2,1,1]]){const x=q.X+i,z=q.Z+k;if(!get(x,y,z)&&isOp(get(x+p,y,z))&&isOp(get(x,y,z+r))&&get(x,y+1,z)&&rnd(x,y,z,724)<.5)set(x,y,z,B('cobweb'),q.o)}
      if(a===3&&(q.g||q.y===0))for(let i=1;i<q.S-1;i++)for(let k=1;k<q.S-1;k++){const x=q.X+i,z=q.Z+k,r=rnd(x,q.Y,z,725);if(get(x,q.Y+1,z)||!isOp(get(x,q.Y,z)))continue;if(r<.16){set(x,q.Y,z,B('grass_block'),q.o);set(x,q.Y+1,z,B('fern'),q.o)}else if(r<.3)set(x,q.Y,z,B('moss_block'),q.o);else if(r<.42){skin(q.m.t);set(x,q.Y+1,z,r<.36?slab('cobblestone'):B(MOSS),q.o);skin(0)}}}
    // ---- and round its feet
    const ringed=new Map();for(const[k,a]of feet){const x=k%DX-P,z=Math.floor(k/DX)-P;for(let i=-a;i<=a;i++)for(let j=-a;j<=a;j++){const n=(x+i)+P+DX*(z+j+P);if(inWorld(x+i,z+j)&&(ringed.get(n)||0)<a)ringed.set(n,a)}}
    const FERN=B('fern'),SOD=B('grass_block'),MOSSY=B('moss_block');
    for(const[k,a]of ringed){const x=k%DX-P,z=Math.floor(k/DX)-P,h=ht(x,z);if(!inR(x,z)||wet(x,z)||town.paths.has(x+','+z)||surf.has(x+','+z)||cellAt(x,h,z)||get(x,h,z)||cellAt(x,h-1,z))continue;const g=get(x,h-1,z);if(g&&REG[g].name!=='grass_block')continue;const r=rnd(x,3,z,726);
      if(r<.14)set(x,h-1,z,MOSSY,GR);else if(r<.42){set(x,h-1,z,SOD,GR);set(x,h,z,FERN,GR)}else if(r<.47){set(x,h-1,z,SOD,GR);set(x,h,z,LEAF(),GR)}
      else if(a===3&&r>.86){set(x,h-1,z,SOD,GR);const n=rnd(x,4,z,727);set(x,h,z,n<.35?B(MOSS):n<.6?slab('cobblestone'):n<.85?stairs('cobblestone',Math.floor(n*97)&3):B('cobblestone_wall'),GR)}}
  }
  // ---- the time of year: blossom, coloured leaves, or snow. town.season: 'spring', 'autumn', 'winter', or nothing for summer
  const TREEISH=new Set(['tree','glowtree','bonsai','bench','vines','greattree','leafarch','oasis','garden']), EVERGREEN=/^(spruce|jungle)_leaves$/;
  function aroundTown(cb){ // every column of open ground within a few steps of something built, each once
    const seen=new Uint8Array(WS*WS),R=5,ring=(x0,z0,x1,z1)=>{x0=Math.max(0,rx0,x0);z0=Math.max(0,rz0,z0);x1=Math.min(WS-1,rx1,x1);z1=Math.min(WS-1,rz1,z1);for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const i=x+WS*z;if(!seen[i]){seen[i]=1;cb(x,z)}}};
    for(const q of rooms)ring(q.X-R,q.Z-R,q.X+q.S-1+R,q.Z+q.S-1+R);for(const it of items){if(it.k==='boat'||it.t!=='deco'||it.pts)continue;const r=(REACH[it.k]?.[it.s]||2)+3;ring(it.x-r,it.z-r,it.x+r,it.z+r)}
    for(const[k]of near(town.paths,2)){const[x,z]=num(k);ring(x-2,z-2,x+2,z+2)}
    if(town.wild.size||town.land)for(let z=Math.max(0,rz0);z<=Math.min(WS-1,rz1);z++)for(let x=Math.max(0,rx0);x<=Math.min(WS-1,rx1);x++)if(!seen[x+WS*z]&&wildOf(town,x,z))ring(x,z,x,z);
    if(town.height.size)for(let z=Math.max(0,rz0);z<=Math.min(WS-1,rz1);z++)for(let x=Math.max(0,rx0);x<=Math.min(WS-1,rx1);x++)if(HT[x+WS*z]&&!seen[x+WS*z])ring(x,z,x,z);
  }
  function seasons(){
    const Q=town.season;if(!Q)return;const treeOf=i=>{const w=wildTrees.get(i);if(w&&own[i]===1+CHUNKS[i%LAYER])return w;const e=ents[own[i]]?.item;return e&&e.t==='deco'&&TREEISH.has(e.k)?e:null},AIR=0;
    if(Q==='spring'||Q==='autumn'){
      const HUE=[['orange_wool','yellow_wool'],['yellow_wool','orange_wool'],['red_wool','orange_wool'],['orange_wool','brown_wool'],['yellow_wool','lime_wool']],BLOOM=LEAF('cherry'),L=touched.length;
      for(let n=0;n<L;n++){const i=touched[n],v=vox[i];if(!v||!REG[v].name.endsWith('_leaves')||EVERGREEN.test(REG[v].name))continue;const e=treeOf(i);if(!e)continue;const x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/LAYER)-YB;if(!inR(x,z))continue;const w=rnd(e.x,7,e.z,500);
        if(Q==='spring'){if(w<.55)vox[i]=BLOOM;continue}if(w>.93&&REG[v].name!=='cherry_leaves')continue;const h=HUE[Math.floor(w*5.37)%5],r=rnd(x>>1,y,z>>1,501);vox[i]=B(r<.72?h[0]:h[1])}
      const litter=[0,1,2].map(n=>B('leaf_litter',{facing:DIRN[n],segment_amount:String(n+2)}));
      aroundTown((x,z)=>{if(wet(x,z)||town.paths.has(x+','+z)||cellAt(x,ht(x,z),z))return;const h=ht(x,z),g=get(x,h-1,z),r=rnd(x,h,z,502);if(get(x,h,z)||g&&REG[g].name!=='grass_block')return;
        if(Q==='spring'){if(r<.1){if(!g)set(x,h-1,z,B('grass_block'),GR);set(x,h,z,B(PLANTS[1+Math.floor(rnd(x>>2,1,z>>2,503)*5)]),GR)}}
        else{let under=false;for(let y=h+2;y<h+14&&!under;y++){const v=get(x,y,z);if(v&&/_wool$|_leaves$/.test(REG[v].name)&&treeOf(ix(x,y,z)))under=true}if(r<(under?.62:.07))set(x,h,z,litter[Math.floor(r*997)%3],GR);if(!g&&get(x,h,z))set(x,h-1,z,B('grass_block'),GR)}});
      if(Q==='autumn')for(const[k,t]of paths)if(t%100===17){const[x,z]=num(k),h=ht(x,z);if(rnd(x,2,z,504)<.16&&get(x,h,z)&&REG[get(x,h,z)].name==='potatoes'){set(x,h,z,B('pumpkin'),GR);set(x,h-1,z,B('dirt'),GR)}}
      return;
    }
    // winter: bare branches, white roofs, a thin cover on everything flat, ice along the banks
    const SNOW=B('snow',{layers:'1'}),L=touched.length,warm=new Set(),WHITE={stairs:'smooth_quartz_stairs',slab:'smooth_quartz_slab'};
    for(let n=0;n<L;n++){const i=touched[n],v=vox[i];if(!v)continue;const b=REG[v];if(b.kind==='plant'||b.kind==='crop'||b.name==='lily_pad'||b.name==='sugar_cane'){vox[i]=AIR;continue}
      if(b.name.endsWith('_leaves')&&!EVERGREEN.test(b.name)&&treeOf(i)&&(b.name==='cherry_leaves'||rnd(i%DX>>1,Math.floor(i/LAYER)>>1,Math.floor(i/DX)%DZ>>1,505)<.62)){vox[i]=AIR;continue}
      if(shine(v)>9)warm.add(i)}
    for(const[k,v]of near(town.lights,4)){const[x,z]=num(k);for(const e of v.split(' ')){const y=parseInt(e)+(e.endsWith('p')?1:0);if(inb(x,y,z))warm.add(ix(x,y,z))}}
    const near3=(x,y,z)=>{if(!warm.size)return false;for(let a=-3;a<4;a++)for(let c=-3;c<4;c++){const m=3-Math.abs(a)-Math.abs(c);for(let e=-m;e<=m;e++)if(inb(x+a,y+e,z+c)&&warm.has(ix(x+a,y+e,z+c)))return true}return false}; // snow melts beside a lantern
    for(const[k,t]of paths){if(t===4){const[x,z]=num(k),h=ht(x,z);if(!inWorld(x,z))continue;let bank=false;for(const[a,b]of[...DV,[1,1],[1,-1],[-1,1],[-1,-1],[2,0],[-2,0],[0,2],[0,-2]])if(!wet(x+a,z+b)&&(Math.abs(a)+Math.abs(b)<2||rnd(x+a,3,z+b,506)<.6))bank=true;const i=ix(x,h-1,z);if(bank&&vox[i]&&REG[vox[i]].name==='water'&&ht(x,z)===h&&DV.every(([a,b])=>!wet(x+a,z+b)||ht(x+a,z+b)===h))vox[i]=B('packed_ice')}
      else if(t%100>14&&t%100<18){const[x,z]=num(k),h=ht(x,z),i=ix(x,h-1,z);if(vox[i]&&REG[vox[i]].kind==='farmland')vox[i]=B('coarse_dirt')}}
    const top=new Map();for(let n=0;n<touched.length;n++){const i=touched[n];if(!vox[i])continue;const k=i%LAYER,y=Math.floor(i/LAYER),o=top.get(k);if(o===undefined||y>o)top.set(k,y)}
    const lay=(x,y,z,o)=>{if(!near3(x,y,z)&&inb(x,y,z)&&!get(x,y,z)&&!cellAt(x,y,z))set(x,y,z,SNOW,o)};
    aroundTown((x,z)=>{const h=ht(x,z),k=x+P+DX*(z+P);if(wet(x,z)||town.paths.has(x+','+z)||(top.get(k)??-1)>=h+YB||cellAt(x,h,z))return;const g=get(x,h-1,z);if(g&&!isOp(g))return;if(!g||REG[g].name==='grass_block'){if(near3(x,h,z))return;set(x,h-1,z,B('grass_block',{snowy:'true'}),GR)}lay(x,h,z,GR);top.delete(k)});
    for(const[k,Y]of top){const x=k%DX-P,z=Math.floor(k/DX)-P,y=Y-YB,i=k+Y*LAYER;if(!inR(x,z)||y<ht(x,z)-1)continue;const b=REG[vox[i]],o=own[i],road=y===ht(x,z)-1&&town.paths.has(x+','+z)&&town.paths.get(x+','+z)%100<15;if(road||b.kind==='water'||shine(vox[i])||b.name==='packed_ice')continue;
      if((b.kind==='stairs'&&b.p.half==='bottom'||b.kind==='slab'&&b.p.type==='bottom')&&y>ht(x,z)+1){if(rnd(x>>1,y>>1,z>>1,507)<.8)vox[i]=b.kind==='stairs'?B(WHITE.stairs,{facing:b.p.facing,half:'bottom'}):B(WHITE.slab,{type:'bottom'});continue}
      if(b.kind==='cube'&&!/glass$/.test(b.name)||b.kind==='slab'&&b.p.type==='top'||b.kind==='stairs'&&b.p.half==='top')lay(x,y+1,z,o||GR)}
  }
  // ---- working redstone. Everything here can be built by hand; the switches start with the machine at rest in its usual place
  function wiring(cells,first,o){ // cells: [x,y,z] of dust; first: the ones the switch feeds. Works out how the dust joins and how strong it is
    const K=(x,y,z)=>x+','+y+','+z,at3=new Map(cells.map(c=>[K(...c),c])),links=new Map(),op=(x,y,z)=>isOp(get(x,y,z));
    for(const[x,y,z]of cells){const l=[];for(let d=0;d<4;d++){const X=x+DV[d][0],Z=z+DV[d][1];if(at3.has(K(X,y,Z)))l.push([d,'side',K(X,y,Z)]);else if(!op(X,y,Z)&&at3.has(K(X,y-1,Z)))l.push([d,'side',K(X,y-1,Z)]);else if(!op(x,y+1,z)&&at3.has(K(X,y+1,Z)))l.push([d,op(X,y,Z)?'up':'side',K(X,y+1,Z)])}links.set(K(x,y,z),l)}
    const pow=new Map(first.map(c=>[K(...c),15])),q=[...pow.keys()];for(let n=0;n<q.length;n++){const v=pow.get(q[n]);if(v>1)for(const[,,k]of links.get(q[n]))if(!(pow.get(k)>=v-1)){pow.set(k,v-1);q.push(k)}}
    for(const[x,y,z]of cells){const l=links.get(K(x,y,z)),p={north:'none',east:'none',south:'none',west:'none',power:String(pow.get(K(x,y,z))||0)};for(const[d,h]of l)p[DIRN[d]]=h;if(l.length===1)p[DIRN[opp(l[0][0])]]='side';if(!l.length)for(const d of DIRN)p[d]='side';over(x,y,z,B('redstone_wire',p),o)}
  }
  // a bridge two blocks wide that slides into the walls when the lever is pulled, over a pit with water and a ladder out
  function leverBridge(h){
    const {p,F,s,x,y,z,r,o}=h,L=[3,4,6][s],S1=B('stone_bricks'),EA=DIRN[F(1)],WE=DIRN[F(3)],W=(i,q,j)=>B(rnd(x+i,y+q,z+j,520)<.75?'stone_bricks':rnd(x+i,y+q,z+j,521)<.5?'cracked_stone_bricks':'mossy_stone_bricks'),PL=B('spruce_planks'),J=-Math.floor(L/2)-1,c=(i,q,j)=>{const[a,b]=spot(x,z,r,i,j+J);return[a,y+q,b]},P1=(i,q,j,id)=>p(i,q,j+J,id);
    for(let i=-4;i<=5;i++)for(let j=-2;j<=L+4;j++){for(let q=-4;q<0;q++)P1(i,q,j,q===-1&&(j<0||j>L+2)?B((i+j)&1?'cobblestone':'andesite'):S1);for(let q=0;q<7;q++)P1(i,q,j,0)}
    for(let j=0;j<=L+2;j++)for(const i of[-4,-3,-2,-1,2,3,4,5])for(let q=0;q<3;q++)P1(i,q,j,W(i,q,j));for(let j=0;j<=L+2;j++)for(const i of[-4,-1,2,5])if((j&1)===0)P1(i,3,j,S1);
    for(let j=0;j<L;j++){for(let i=0;i<2;i++){P1(i,-1,j,PL);P1(i,-2,j,0);P1(i,-3,j,0);P1(i,-4,j,B('water'))}P1(-2,-1,j,PISTON(EA,true));P1(-1,-1,j,HEAD(EA));P1(3,-1,j,PISTON(WE,true));P1(2,-1,j,HEAD(WE))}
    for(let q=-4;q<=-2;q++)P1(0,q,L,B('ladder',{facing:DIRN[F(0)]}));P1(0,-1,L,B('spruce_trapdoor',{facing:DIRN[F(0)],half:'top',open:'false'}));
    const dust=[];for(const i of[-3,4]){for(let j=0;j<=L;j++){dust.push(c(i,0,j))}P1(i,0,L+1,0);dust.push(c(i,-1,L+1));P1(i,-1,L+2,0);dust.push(c(i,-2,L+2));dust.push(c(i,-2,L+3))}for(let i=-2;i<=3;i++)dust.push(c(i,-2,L+3));for(const[a,b,d]of dust)over(a,b,d,0,o);wiring(dust,[c(-1,-2,L+3)],o);
    P1(-1,0,L+3,B('lever',{face:'floor',facing:DIRN[F(0)],powered:'true'}));
    // the gate in front of it
    for(const i of[-2,-1,2,3])for(let q=0;q<5;q++)P1(i,q,-1,W(i,q,-1));for(let i=-2;i<=3;i++)P1(i,4,-1,W(i,4,-1));for(let i=-2;i<=3;i+=1)if(i%2===0||i===3)P1(i,5,-1,S1);for(const i of[-1,2])P1(i,3,-2,B('lantern',{hanging:'false'}));for(const i of[-1,2])P1(i,2,-2,S1);for(const i of[0,1]){P1(i,3,-1,B('iron_bars'))}P1(-3,3,L+2,B('lantern',{hanging:'false'}));P1(4,3,L+2,B('lantern',{hanging:'false'}));finds.add('Working drawbridge');
  }
  // a small library. The lever beside the shelves slides two of them away
  function secretLibrary(h){
    const {p,F,s,x,y,z,r,o}=h,away=(a,b,c,id)=>{const q=REG[id];if(q.p.facing&&DIRN.includes(q.p.facing))id=B(q.name,{...q.p,facing:DIRN[F(DIRN.indexOf(q.p.facing))]});p(a,b,c,id)},BS=B('bookshelf'),DP=B('dark_oak_planks'),W=B('bricks'),LG=log('dark_oak_log'),c=(i,q,j)=>{const[a,b]=spot(x,z,r,i,j);return[a,y+q,b]};
    for(let i=-5;i<=5;i++)for(let j=-4;j<=5;j++){const e=Math.abs(i)===5||j===-4||j===5,cor=Math.abs(i)===5&&(j===-4||j===5);p(i,-1,j,e?B('cobblestone'):B('spruce_planks'));for(let q=0;q<8;q++)p(i,q,j,q<4&&e?(cor?LG:q===0?B('cobblestone'):W):0);p(i,4,j,e?LG:DP)}
    for(let k=0;k<6;k++)for(let i=-6;i<=6;i++){for(const[j,f]of[[-5+k,2],[6-k,0]])if(k<5)away(i,4+k,j,stairs('dark_oak',f));if(k&&k<6&&Math.abs(i)===5)for(let j=-5+k;j<=6-k;j++)if(k<5)p(i,3+k+1-1,j,j===-5+k||j===6-k?LG:W)}for(let i=-6;i<=6;i++)for(const j of[0,1])p(i,9,j,slab('dark_oak'));
    for(const[i,j]of[[-3,-4],[3,-4],[-5,-2],[5,-2]])for(const q of[1,2])p(i,q,j,B('glass_pane'));for(const q of[0,1])away(0,q,-4,B('dark_oak_door',{facing:'south',half:q?'upper':'lower',hinge:'left',open:'false'}));
    for(let i=-4;i<=4;i++)for(let q=0;q<4;q++){p(i,q,1,BS);p(i,q,2,BS)}p(0,0,1,0);p(0,1,1,0); // a niche with more shelves at its back
    const WE=DIRN[F(3)];for(const q of[0,1]){p(2,q,2,PISTON(WE,true));p(1,q,2,HEAD(WE));p(0,q,2,BS)}p(3,0,2,DP);p(3,1,2,0);wiring([c(3,1,2)],[c(3,1,2)],o);away(3,1,0,B('lever',{face:'wall',facing:'north',powered:'true'}));
    p(-3,0,-1,B('dark_oak_fence'));p(-3,1,-1,B('red_carpet'));away(-3,0,-2,stairs('dark_oak',0));away(3,0,-2,B('lectern',{facing:'north',has_book:'false',powered:'false'}));p(-4,0,0,B('barrel',{facing:'up',open:'false'}));p(-4,1,0,B('lantern',{hanging:'false'}));for(let i=-1;i<2;i++)for(let j=-2;j<0;j++)p(i,0,j,B('red_carpet'));p(0,3,-1,B('lantern',{hanging:'true'}));
    away(-4,0,4,B('chest',{facing:'east',type:'single'}));p(-4,0,3,B('gold_block'));p(4,0,4,B('amethyst_block'));p(4,1,4,B('lantern',{hanging:'false'}));p(4,0,3,B('cauldron'));p(-2,0,4,BS);p(-2,1,4,BS);p(2,0,4,B('crafting_table'));p(0,3,3,B('lantern',{hanging:'true'}));for(let i=-1;i<2;i++)p(i,0,4,B('purple_carpet'));finds.add('Secret library');
  }
  // up through rising bubbles: soul sand under a column of water, glass round it, a door that keeps the water in
  function waterLift(it,o){
    const {x,z,Y,side:d}=it,[dx,dz]=DV[d],[vx,vz]=DV[cw(d)],c=(k,j)=>[x+dx*k+vx*j,z+dz*k+vz*j];
    for(let k=0;k<2;k++)for(let j=-1;j<=1;j++){const[a,b]=c(k,j);if(cellAt(a,Y,b))continue;over(a,Y,b,B('spruce_planks'),o);for(let r=1;r<=3;r++)over(a,Y+r,b,0,o);if(j&&k){over(a,Y+1,b,B('spruce_fence'),o);down(a,Y-1,b,()=>log('spruce_log'),o)}}
    const[sx,sz]=c(2,0),g=Math.min(Y-2,standAt(sx,sz)),[px,pz]=c(1,0);for(let y=Y-1;y>=g-1;y--)over(px,y,pz,log('spruce_log'),o);
    over(sx,g-1,sz,B('soul_sand'),o);for(let y=g;y<=Y;y++)over(sx,y,sz,B('bubble_column',{drag:'false'}),o);for(let r=1;r<=3;r++)over(sx,Y+r,sz,0,o);
    const GL=B('light_blue_stained_glass');for(const[k,j]of[[2,-1],[2,1],[3,0]]){const[a,b]=c(k,j);for(let y=g-1;y<=Y+1;y++){if(k===3&&(y===g||y===g+1)){over(a,y,b,B('spruce_door',{facing:DIRN[opp(d)],half:y===g?'lower':'upper',hinge:'left',open:'false'}),o);continue}over(a,y,b,y<g?B('stone_bricks'):GL,o)}}
    for(const j of[-1,1]){const[a,b]=c(3,j);for(let y=g-1;y<=Y+2;y++)over(a,y,b,y<=Y+1?log('stripped_spruce_log'):B('lantern',{hanging:'false'}),o)}
    for(let k=4;k<6;k++){const[a,b]=c(k,0),h=ht(a,b);if(h===g&&!wet(a,b)&&!cellAt(a,h-1,b))set(a,h-1,b,B('gravel'),GR)}
    const[lx,lz]=c(0,2),[bx,bz]=c(0,1);let ok=!cellAt(lx,Y,lz)&&!cellAt(bx,Y-1,bz);if(ok){const gl=standAt(lx,lz);for(let y=Math.max(gl,g);y<=Y;y++){if(y<Y)over(bx,y,bz,log('spruce_log'),o);over(lx,y,lz,B('ladder',{facing:DIRN[cw(d)]}),o)}}finds.add('Water lift');
  }
  // posts whose lamp comes on at dusk: a daylight sensor, turned over, on top of a redstone lamp
  function nightLamps(){
    const top=new Map(),L=[];for(const i of touched)if(vox[i]){const k=i%LAYER,y=Math.floor(i/LAYER);if(!(top.get(k)>=y))top.set(k,y);if(REG[vox[i]].name==='lantern'&&REG[vox[i]].p.hanging==='false')L.push(i)}
    for(const i of L){const x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/LAYER)-YB;if(!inR(x,z)||top.get(i%LAYER)!==y+YB||ents[own[i]]?.cell||!['fence','wall'].includes(kindAt(x,y-1,z))||cellAt(x,y+1,z))continue;vox[i]=B('redstone_lamp',{lit:'false'});set(x,y+1,z,B('daylight_detector',{inverted:'true',power:'0'}),own[i])}
  }
  // ---- where two worlds meet, and rooms that nobody told you about
  function cellar(q,name,fill){ // a room under the floor, reached by a trapdoor
    const {S,X,Y,Z,o}=q,E=S-2;if(!q.g||q.wet||q.lo!==Y||Y-5<-YB||S<7||hatch.size&&[...hatch].some(k=>{const[a,,b]=k.split(',').map(Number);return a>=X&&a<X+S&&b>=Z&&b<Z+S}))return false;
    const busy=new Set();{const f=flights.get(q.key);if(f)for(const e of[...f.steps,f.entry])busy.add(e[0]+','+e[1])}let c=null;
    for(const[i,k]of[[1,1],[E,E],[1,E],[E,1],[1,2],[E,E-1],[1,E-1],[E,2]])if(!busy.has(i+','+k)&&kindAt(X+i,Y+1,Z+k)==='air'&&isOp(get(X+i,Y,Z+k))){c=[i,k];break}if(!c)return false;
    for(let i=0;i<S;i++)for(let k=0;k<S;k++)for(let y=Y-5;y<Y;y++){const w=!i||!k||i===S-1||k===S-1||y===Y-5||y===Y-1;set(X+i,y,Z+k,w?mix(SB,X+i,y,Z+k):0,o)}
    const west=c[0]===1,f=west?1:3;for(let y=Y-4;y<Y;y++)set(X+c[0],y,Z+c[1],B('ladder',{facing:DIRN[f]}),o);set(X+c[0],Y,Z+c[1],B('spruce_trapdoor',{facing:DIRN[f],half:'top',open:'false'}),o);hatch.add((X+c[0])+','+Y+','+(Z+c[1]));
    const put=(i,r,k,id)=>{if(i===c[0]&&Math.abs(k-c[1])<2||k===c[1]&&Math.abs(i-c[0])<2||i<1||k<1||i>E||k>E)return;set(X+i,Y-4+r,Z+k,id,o)};fill(put,E,S>>1);set(X+(S>>1),Y-2,Z+(S>>1),B('lantern',{hanging:'true'}),o);q.cellar=true;if(name)finds.add(name);return true;
  }
  function twoWorlds(){
    for(const q of rooms){
      const {S,H,M,m,X,Y,Z,o}=q,T=Y+H,t=m.t,side=d=>{const c=nb(q,d);return c>0&&c!==q.c?STYLES[c]:null},under=C(q.l,q.x,q.y-1,q.z),below=under>0?STYLES[under]:null;
      const open=d=>{for(let k=1;k<=S;k++)for(let a=0;a<S;a++){const[x,z]=at(q,d,a,k);if(!inWorld(x,z)||wet(x,z)||ht(x,z)!==Y||cellAt(x,Y,z)||town.paths.has(x+','+z))return false}return true};
      // one empty space between two ground floors
      if(q.g)for(const d of[1,2]){const[a,b]=DV[d],e=room(q,a*2,0,b*2);if(!e?.g||C(q.l,q.x+a,q.y,q.z+b)||C(q.l,q.x+a,q.y+1,q.z+b)||!open(d))continue;const pair=(u,v)=>t===u&&e.m.t===v||t===v&&e.m.t===u,G1=(i,k)=>at(q,d,i,k+1);
        if(pair(2,6)){for(let i=0;i<S;i++)for(let k=0;k<S;k++){const[x,z]=G1(i,k),r=Math.hypot(i-M,k-M);if(r<M-.4){set(x,Y-1,z,B('water'),o);set(x,Y-2,z,B('smooth_stone'),o);over(x,Y,z,0,o)}else if(r<M+.7){set(x,Y-1,z,B(rnd(x,1,z,530)<.5?'andesite':'stone'),o);if(rnd(x,2,z,530)<.4&&i!==M&&k!==M)over(x,Y,z,B(rnd(x,3,z,530)<.5?'mossy_cobblestone':'stone'),o)}}
          for(const[i,k]of[[0,0],[S-1,S-1]]){const[x,z]=G1(i,k);over(x,Y,z,B('campfire',{facing:'north',lit:'true',signal_fire:'false'}),o)}for(const[i,k]of[[S-1,0],[0,S-1]]){const[x,z]=G1(i,k);buildDeco({x,y:0,g:1,z,k:'toro',s:0,r:0,th:2},o)}finds.add('Hot spring')}
        if(pair(0,10)){const ax=d&1?'x':'z',w=S>7?3:2,H2=S>7?5:3,i0=M-(w>>1);for(let i=0;i<S;i++)for(let k=0;k<S;k++){const[x,z]=G1(i,k),near=t===10?k:S-1-k;if(rnd(x,1,z,532)<1.1-near/S)set(x,Y-1,z,B(rnd(x,2,z,532)<.16?'magma_block':rnd(x,2,z,532)<.75?'netherrack':'blackstone'),o)}for(let i=i0-1;i<=i0+w;i++)for(let r=0;r<H2+2;r++){const[x,z]=G1(i,M);over(x,Y+r,z,i===i0-1||i===i0+w||r===0||r===H2+1?B('obsidian'):0,o)}for(const i of[0,S-1])if(i<i0-1||i>i0+w){const[x,z]=G1(i,M);over(x,Y,z,B('polished_blackstone_brick_wall'),o);over(x,Y+1,z,B('soul_lantern',{hanging:'false'}),o)}finds.add('Door to the Nether')}
        if(pair(0,3)&&!m.castle&&!e.m.castle){for(let i=0;i<S;i++)for(let k=0;k<S;k++){const[x,z]=G1(i,k);set(x,Y-1,z,B((i+k)&1?'smooth_sandstone':'cobblestone'),o);if((k===1||k===S-2)&&i%2===0)for(let r=0;r<3;r++)if(i===0||i===S-1)over(x,Y+r,z,B('spruce_fence'),o);if(k>0&&k<S-1)over(x,Y+3,z,B((i>>1)&1?'white_wool':'orange_wool'),o)}
          for(const[i,k,l]of[[1,1,['hay_block','red']],[S-2,1,['barrel','orange']],[1,S-2,['barrel','yellow']],[S-2,S-2,['hay_block','red']]]){const[x,z]=G1(i,k);over(x,Y,z,l[0]==='barrel'?KEG:B('hay_block',{axis:'y'}),o);over(x,Y+1,z,B(l[1]+'_carpet'),o)}const[x,z]=G1(M,M);over(x,Y,z,B('red_carpet'),o);over(x,Y+2,z,B('lantern',{hanging:'true'}),o);finds.add('Spice market')}
      }
      // a dwarven hall against a castle: a gate worth of both
      if(q.g&&t===8&&!m.castle&&[0,1,2,3].some(d=>side(d)?.castle)){const d=[2,1,3,0].find(d=>!nb(q,d)&&open(d));if(d!==undefined){const DS=B('deepslate_tiles'),GO=B('gold_block');for(const a of[0,S-1])for(let r=0;r<=H;r++)for(const k of[1,2]){const[x,z]=at(q,d,a,k);over(x,Y+r,z,r===H?GO:r%3===2?B('polished_blackstone_bricks'):DS,o)}for(let a=1;a<S-1;a++)for(const k of[1,2]){const[x,z]=at(q,d,a,k);over(x,Y+H,z,a===M?GO:DS,o);over(x,Y+H+1,z,slab('deepslate_tile'),o)}
          for(const a of[0,S-1]){const[x,z]=at(q,d,a,S-2);buildDeco({x,y:0,g:1,z,k:'brazier',s:1,r:0,th:8},o)}finds.add('Gate under the castle')}}
      if(q.up===0){
        const cx=X+M,cz=Z+M,dome=(R,id)=>{for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)for(let r=0;r<=R;r++){const e=Math.hypot(i,j,r);if(e<=R+.3&&e>R-.8)over(cx+i,T+1+r,cz+j,id(i,j,r),o)}};
        if(t===9&&below?.t===8){clearRoof(q);for(let i=0;i<S;i++)for(let k=0;k<S;k++)over(X+i,T,Z+k,B('grass_block'),o);const h=S;for(let r=1;r<=h;r++){over(cx,T+r,cz,log('birch_log'),o);if(S>5&&r<3)for(const[a,b]of DV)over(cx+a,T+r,cz+b,log('birch_log'),o)}const R=M+1.4,N=Math.ceil(R);for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++)for(let r=-2;r<=N;r++)if(Math.hypot(i,j,r*1.25)<=R+rnd(cx+i,r+T,cz+j,531)*.5)add(cx+i,T+h+r,cz+j,LEAF('birch'),o);for(const[a,b]of DV)add(cx+a*2,T+h-3,cz+b*2,B('lantern',{hanging:'true'}),o);finds.add('World tree')}
        else if(t===11&&below?.t===10){clearRoof(q);for(let i=0;i<S;i++)for(let k=0;k<S;k++)over(X+i,T,Z+k,B('end_stone_bricks'),o);const R=S>5?4:3,cy=T+R+2;for(let i=-R-1;i<=R+1;i++)for(let r=-R-1;r<=R+1;r++){const e=Math.hypot(i,r*1.35);if(e<=R+.6&&e>R-.7)over(cx+i,cy+r,cz,B(r<0?'nether_bricks':'purpur_block'),o);else if(e<=R-.7)over(cx+i,cy+r,cz,Math.hypot(i,r)<1.2?B('obsidian'):Math.hypot(i,r)<2.3?B('sea_lantern'):B(r<0?'orange_stained_glass':'magenta_stained_glass'),o)}for(let y=T+1;y<cy+R;y++)if(!get(cx,y,cz))over(cx,y,cz,B(y<cy?'nether_bricks':'purpur_block'),o);for(const i of[-1,1])for(let y=T+1;y<=T+2;y++)over(cx+i,y,cz,B('obsidian'),o);finds.add('Eye of two worlds')}
        else if(t===1&&below?.t===3){clearRoof(q);for(let i=0;i<S;i++)for(let k=0;k<S;k++)over(X+i,T,Z+k,B('smooth_quartz'),o);dome(M,(i,j,r)=>B(!i&&j<0?'light_blue_stained_glass':r===0?'light_gray_concrete':'white_concrete'));for(let r=1;r<3;r++)over(cx,T+r,cz,B('polished_andesite'),o);for(let r=0;r<Math.max(2,M);r++)over(cx,T+3+Math.min(r,M-1),cz-r,B('iron_block'),o);finds.add('Observatory')}
        else if(t===7){const d=[0,1,2,3].find(d=>{const s=side(d);if(s?.t!==5)return false;const e=room(q,DV[d][0],0,DV[d][1]);return e&&e.up===0});if(d!==undefined){const[bx,bz]=at(q,d,M,0),ax=d&1?[0,1]:[1,0],R=S>5?4:3;for(let a=-R-1;a<=R+1;a++)for(let r=-R-1;r<=R+1;r++){const e=Math.hypot(a,r),X1=bx+ax[0]*a,Z1=bz+ax[1]*a,y=T+R+2+r;if(e<R+.6&&e>R-.5)over(X1,y,Z1,B((Math.round(Math.atan2(r,a)*4)&1)?'waxed_cut_copper':'waxed_oxidized_cut_copper'),o);else if(e<R-.4)over(X1,y,Z1,B(e<R/2?'purple_stained_glass':'magenta_stained_glass'),o)}for(const a of[-1,0,1])over(bx+ax[0]*a,T+1,bz+ax[1]*a,B('waxed_cut_copper'),o);finds.add('Time gate')}}
      }
      // two elven houses with water between them
      if(q.g&&t===9)for(const d of[1,2]){let n=2;while(n<8&&!C(q.l,q.x+DV[d][0]*n,q.y,q.z+DV[d][1]*n))n++;const e=room(q,DV[d][0]*n,0,DV[d][1]*n);if(n<3||n>6||!e?.g||e.m.t!==9)continue;const L=S*(n-1);let w=0;for(let k=1;k<=L;k++)if(wet(...at(q,d,M,k)))w++;if(w<L*.35||w>L-2)continue;
        for(let k=2;k<L;k++){const u=(k-2)/(L-3),y=Y+Math.round(Math.sin(Math.PI*u)*3)-1,yp=Y+Math.round(Math.sin(Math.PI*Math.min(1,u+1/(L-3)))*3)-1,ym=Y+Math.round(Math.sin(Math.PI*Math.max(0,u-1/(L-3)))*3)-1;for(let a=M-1;a<=M+1;a++){const[x,z]=at(q,d,a,k);if(cellAt(x,y,z))continue;over(x,y,z,B('birch_planks'),o);for(let r=1;r<4;r++)over(x,y+r,z,0,o);if(yp>y)over(x,y+1,z,stairs('birch',d),o);else if(ym>y)over(x,y+1,z,stairs('birch',opp(d)),o)}
          for(const a of[M-2,M+2]){const[x,z]=at(q,d,a,k);over(x,y+1,z,LEAF('birch'),o);over(x,y,z,B('birch_planks'),o);if(k%4===0){over(x,y+2,z,B('birch_fence'),o);over(x,y+3,z,LOW,o)}}}finds.add('Elven bridge')}
      // hidden rooms
      const alone1=q.g&&alone(q),deepWater=d=>[3,4,5,6].some(k=>wet(...at(q,d,M,k)));
      if(t===4&&alone1&&!m.castle&&[0,1,2,3].some(deepWater))cellar(q,'Smuggler’s cellar',(p,E,c)=>{for(let k=1;k<=E;k++){p(E,0,k,KEG);if(k&1)p(E,1,k,KEG)}for(let i=1;i<=E;i+=2)p(i,0,E,log('spruce_log','x'));p(c,0,E,CHEST('north'));p(c,0,1,B('gold_block'));p(c-1,0,1,B('red_carpet'));p(c+1,0,1,B('cartography_table'));p(c+1,1,1,LOW)});
      if(t===0&&!m.castle&&q.g&&[0,1,2,3].some(d=>side(d)?.t===9))cellar(q,'Alchemist’s cellar',(p,E,c)=>{for(let i=1;i<=E;i++){p(i,0,E,B('bookshelf'));p(i,1,E,B('bookshelf'))}p(c,0,E,B('amethyst_block'));p(c,1,E,LOW);p(c-1,0,1,B('cauldron'));p(c,0,1,B('cauldron'));p(c+1,0,1,B('crafting_table'));p(E,0,c,B('lectern',{facing:'west',has_book:'false',powered:'false'}));p(E,0,c+1,B('potted_allium'));p(c,0,c,B('purple_carpet'))});
      if(m.castle&&q.g&&q.up===q.c&&[0,1,2,3].every(d=>nb(q,d)===q.c))cellar(q,'Tomb of the lost king',(p,E,c)=>{for(let k=c-1;k<=c+1;k++)p(c,0,k,B('smooth_quartz'));p(c,1,c-1,B('gold_block'));p(c,1,c,slab('smooth_quartz'));p(c,1,c+1,slab('smooth_quartz'));for(const[i,k]of[[1,E],[E,1],[E,E],[1,1]])for(let r=0;r<3;r++)p(i,r,k,B('polished_andesite'));p(E,0,c,CHEST('west'));p(c,0,E,B('gold_block'));p(c+1,0,E,B('bone_block',{axis:'x'}))});
      if(t===5&&q.g&&[0,1,2,3].some(d=>side(d)?.t===1))cellar(q,'Robot workshop',(p,E,c)=>{p(c,0,E,B('gray_concrete'));p(c,1,E,B('light_gray_concrete'));p(c-1,1,E,B('lightning_rod',{facing:'west'}));p(c+1,1,E,B('lightning_rod',{facing:'east'}));p(c,2,E,B('redstone_lamp',{lit:'false'}));for(let k=1;k<=E;k++)p(E,0,k,k&1?B('smithing_table'):B('iron_block'));p(c-1,0,1,B('crafting_table'));p(c,0,1,CHEST('south'));p(c+1,0,1,B('redstone_block'))});
      // and the ordinary ones, where the winter is kept
      if(q.g&&!m.castle&&S>5&&!q.pass&&q.f.d!=='p'&&!q.cellar&&groups.find(l=>l.includes(q))?.find(e=>e.g)===q&&rnd(X,Y,Z,873)<(q.f.d==='r'?.5:.14)&&t!==1&&t!==5)cellar(q,'',(p,E,c)=>{const v=rnd(X,1,Z,874);for(let k=1;k<=E;k++){p(E,0,k,v<.4?KEG:B(k%2?'barrel':'hay_block',k%2?{facing:'west',open:'false'}:{axis:'y'}));if(k%2)p(E,1,k,KEG)}for(let i=1;i<E;i++)p(i,0,E,i%2?log('spruce_log','x'):B('bookshelf'));p(1,1,E,B('cobweb'));p(c,0,1,CHEST('south'));p(c-1,0,1,B('cauldron'))});
    }
  }
  // ---- blocks set by hand come last, and stay whatever is built round them
  const byHand=[];
  function handmade(){
    if(!town.edits||!town.edits.size)return;const HO=idOf('byhand',{key:'byhand',hand:true});
    for(const[k,v]of town.edits){const a=k.split(','),x=+a[0],y=+a[1],z=+a[2];if(!inR(x,z)||!inb(x,y,z))continue;
      const i=ix(x,y,z),was=own[i],mine=o=>o!==NONE&&ents[o]&&!ents[o].ground&&!ents[o].hand;let o=mine(was)?was:0; // it belongs to the house or bridge it is part of, or touches
      if(!o)for(const[p,q,r]of[[0,-1,0],[0,0,-1],[1,0,0],[0,0,1],[-1,0,0],[0,1,0]])if(inb(x+p,y+q,z+r)){const j=ix(x+p,y+q,z+r);if(vox[j]&&mine(own[j])){o=own[j];break}}
      if(was===NONE)touched.push(i);vox[i]=keyId(v);own[i]=o||HO;byHand.push(i,vox[i])}
  }
  // ---- natural land: other ground, trees that keep clear of houses and roads, and what grows between them
  const wildTrees=new Map(); // leaves and trunks -> the tree they belong to, for the seasons
  function nature(){
    if(!town.wild.size&&!town.land)return;const [x0,z0,x1,z1]=[Math.max(0,rx0),Math.max(0,rz0),Math.min(WS-1,rx1),Math.min(WS-1,rz1)],GB=B('grass_block'),V=(x,z,s,k)=>{const a=Math.floor(x/s),b=Math.floor(z/s),u=x/s-a,v=z/s-b,f=t=>t*t*(3-2*t),A=f(u),C2=f(v);return(rnd(a,k,b,622)*(1-A)+rnd(a+1,k,b,622)*A)*(1-C2)+(rnd(a,k,b+1,622)*(1-A)+rnd(a+1,k,b+1,622)*A)*C2};
    const open=(x,z)=>{if(!inWorld(x,z)||wet(x,z))return false;const k=x+','+z,h=ht(x,z);if(town.paths.has(k)||town.banks.has(k)||town.sea.has(k)||(town.rock.get(k)||0)>0||surf.has(k)||cellAt(x,h,z)||cellAt(x,h-1,z)||get(x,h,z))return false;const g=get(x,h-1,z);return!g||REG[g].name==='grass_block'};
    const land=[];for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const k=wildOf(town,x,z);if(k&&open(x,z))land.push(x,z,k)}
    if(!land.length)return;
    const pool=(x,z,h)=>V(x,z,5,9)>.7&&DV.every(([a,b])=>inWorld(x+a,z+b)&&ht(x+a,z+b)>=h&&!wet(x+a,z+b)&&wildOf(town,x+a,z+b)===6);
    for(let n=0;n<land.length;n+=3){const x=land[n],z=land[n+1],k=land[n+2],h=ht(x,z),v=V(x,z,6,k),r=rnd(x,h,z,623);let id=GB;
      if(k===1)id=v>.74?B('coarse_dirt'):v<.2?B('moss_block'):GB;else if(k===4||k===7){id=B(k===7&&v>.8?'gravel':'sand');if(!get(x,h-2,z)||h>1)set(x,h-2,z,B('sandstone'),GR)}else if(k===5)id=B('grass_block',{snowy:'true'});
      else if(k===6){if(pool(x,z,h)){set(x,h-2,z,B('clay'),GR);set(x,h-1,z,B('water'),GR);continue}id=v>.7?B('coarse_dirt'):v<.3?B('moss_block'):GB}else if(k===8)id=v>.6?B('moss_block'):GB;else if(k===9)id=v>.58?B('coarse_dirt'):GB;
      else if(k===10)id=v>.42?B(r<.55?'stone':r<.8?'andesite':r<.94?'cobblestone':'mossy_cobblestone'):v>.36?B('gravel'):GB;
      set(x,h-1,z,id,GR)}
    // trees stand on a loose grid, so that two never share a spot
    const N=5,DENS=[0,.36,.32,.03,.16,.3,.17,.05,.4,.07,.07];
    const roomFor=(x,z,h,tall)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!inWorld(x+a,z+b)||Math.abs(ht(x+a,z+b)-h)>2||wet(x+a,z+b)||town.paths.has((x+a)+','+(z+b)))return false;for(const e of[0,1])if(get(x+a,Math.max(h,ht(x+a,z+b))+e,z+b))return false}
      for(let y=h;y<h+tall;y++)if(get(x,y,z))return false;for(let a=-3;a<4;a+=1)for(let b=-3;b<4;b+=1)for(const e of[1,4,8])if(cellAt(x+a,h+e,z+b))return false;return true};
    for(let gz=Math.floor((z0-7)/N);gz<=Math.floor((z1+7)/N);gz++)for(let gx=Math.floor((x0-7)/N);gx<=Math.floor((x1+7)/N);gx++){
      const p=rnd(gx,1,gz,624),x=gx*N+Math.floor(rnd(gx,2,gz,624)*3),z=gz*N+Math.floor(rnd(gx,3,gz,624)*3);if(!inWorld(x,z))continue;const k=wildOf(town,x,z);if(!k||p>DENS[k])continue;const h=ht(x,z);if(!open2(x,z)||!inR(x,z))continue;
      const q=rnd(gx,4,gz,624),tree=(kind,s,th=0)=>{if(!roomFor(x,z,h,kind==='pine'?[7,10,14][s]:kind==='palm'?7:[6,9,11][s]))return;const l=touched.length;buildDeco({k:kind,x,y:0,z,g:1,s,r:Math.floor(q*4),th},GR);skin(0);if(town.season){const e={x,z,k:'tree'};for(let i=l;i<touched.length;i++)wildTrees.set(touched[i],e)}return true};
      if(k===1)q<.62?tree('tree',q<.4?0:1):q<.82?tree('tree',0,1):tree('pine',q<.92?0:1);else if(k===2)tree('tree',q<.7?0:1,1);else if(k===3)tree('tree',q<.6?1:0,q<.3?1:0);else if(k===5)tree('pine',q<.4?0:q<.85?1:2);else if(k===7)tree('palm',q<.6?0:1,4);else if(k===9)tree('tree',q<.5?0:1,3);
      else if(k===6){if(tree('tree',q<.6?0:1))for(let d=0;d<4;d++)if(rnd(x+d,5,z,625)<.6)for(let y=1;y<4;y++)add(x-DV[d][0],h+y,z-DV[d][1],B('vine',{[DIRN[d]]:'true'}),GR)}
      else if(k===10)q<.5?tree('pine',0):roomFor(x,z,h,3)&&buildDeco({k:'rocks',x,y:0,z,g:1,s:q<.8?0:1,r:0,th:0},GR);
      else if(k===4){const n=1+Math.floor(q*3);if(roomFor(x,z,h,3)&&DV.every(([a,b])=>ht(x+a,z+b)<=h))for(let y=0;y<n;y++)add(x,h+y,z,B('cactus',{age:'0'}),GR)}
      else if(k===8){const H=7+Math.floor(q*7),J=log('jungle_log'),L=LEAF('jungle'),l=touched.length;if(!roomFor(x,z,h,H+2))continue;for(const[y0,R]of[[H-2,2.6],[H-1,3.1],[H,2.4],[H+1,1.4]])for(let a=-3;a<4;a++)for(let b=-3;b<4;b++)if(Math.hypot(a,b)<R+rnd(x+a,y0,z+b,626)*.7-.3)add(x+a,h+y0,z+b,L,GR);
        for(let y=0;y<H;y++)over(x,h+y,z,J,GR);for(let d=0;d<4;d++){const n=Math.floor(rnd(x,d,z,627)*6);for(let y=H-3;y>H-3-n&&y>0;y--)add(x-DV[d][0],h+y,z-DV[d][1],B('vine',{[DIRN[d]]:'true'}),GR)}if(town.season)for(let i=l;i<touched.length;i++)wildTrees.set(touched[i],{x,z,k:'tree'})}
    }
    // the small things
    const SNOW=B('snow',{layers:'1'}),FERN=B('fern'),F=n=>B(PLANTS[1+((n%5)+5)%5]);
    for(let n=0;n<land.length;n+=3){const x=land[n],z=land[n+1],k=land[n+2],h=ht(x,z);if(get(x,h,z))continue;const g=REG[get(x,h-1,z)],r=rnd(x,h,z,628),put=id=>add(x,h,z,id,GR);
      if(k===5){if(isOp(get(x,h-1,z)))put(SNOW);continue}if(g.name==='water'){if(r<.22)put(B('lily_pad'));continue}
      if(k===7){if(r<.25&&DV.some(([a,b])=>wet(x+a,z+b)&&ht(x+a,z+b)===h)){const t=1+Math.floor(r*12);for(let y=0;y<t;y++)add(x,h+y,z,B('sugar_cane',{age:'0'}),GR)}continue}
      if(g.name!=='grass_block')continue;const kind=Math.floor(V(x,z,9,20+k)*9);
      if(k===1){if(r<.13)put(FERN);else if(r<.15)put(F(kind))}else if(k===2){if(r<.06)put(FERN);else if(r<.15)put(F(kind))}else if(k===3){if(r<.3)put(F(kind+(r<.05?1:0)));else if(r<.36)put(FERN)}else if(k===6){if(r<.13)put(FERN)}
      else if(k===8){if(r<.24)put(FERN);else if(r<.27&&V(x,z,7,30)>.55)for(let y=0,t=4+Math.floor(r*37);y<t;y++)add(x,h+y,z,B('bamboo',{age:'1',leaves:y>t-3?'large':'none',stage:'0'}),GR);else if(r<.29)put(F(kind))}else if(k===9){if(r<.1)put(FERN)}else if(k===10&&r<.05)put(r<.02?F(kind):FERN)}
  }
  // ground a tree can stand on, after the soil was laid
  function open2(x,z){const h=ht(x,z),k=x+','+z;if(wet(x,z)||town.paths.has(k)||town.banks.has(k)||town.sea.has(k)||(town.rock.get(k)||0)>0||surf.has(k)||cellAt(x,h,z)||cellAt(x,h-1,z)||get(x,h,z))return false;return/^(air|grass_block|moss_block|coarse_dirt|sand|stone|andesite|gravel|cobblestone)$/.test(REG[get(x,h-1,z)].name)}
  // ---- what grows and lies along rivers and lakes that were given a look
  const seaKind=k=>{const v=town.banks.get(k);return v&&v<100?RIVERS[v]:null};
  function pickOf2(l,r){for(const e of l)if(r<=e[0])return e[1];return l.at(-1)[1]}
  function shores(){
    if(!town.banks.size)return;const l=[...near(town.banks,0)].filter(e=>e[1]<100),K=(x,z)=>x+','+z,N=5;
    // boulders sit on a loose grid. How high one stands at this column, or 0
    const rockAt=(x,z,W,v)=>{let h=0,id='';for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const gx=Math.floor(x/N)+a,gz=Math.floor(z/N)+b;if(rnd(gx,v,gz,842)>W.r)continue;const cx=gx*N+rnd(gx,1,gz,843)*N,cz=gz*N+rnd(gx,2,gz,843)*N,R=.7+rnd(gx,3,gz,843)*1.5,d=Math.hypot(x+.5-cx,z+.5-cz);if(d<R){const q=1+(R-d>1&&R>1.5?1:0);if(q>h){h=q;id=W.rock[Math.floor(rnd(gx,4,gz,843)*W.rock.length)]}}}return[h,id]};
    for(const[k,v]of l){const[x,z]=num(k),W=RIVERS[v],h=ht(x,z),r=rnd(x,h,z,844),r2=rnd(x,h,z,845),c=waterRand(x,z,6,v+10);if(!inWorld(x,z))continue;
      if(wet(x,z)){const y=h-1;if(REG[get(x,y,z)].name!=='water')continue;let bot=y;while(bot>-YB+1&&REG[get(x,bot-1,z)].name==='water')bot--;let shore=false,fall=false;for(const[a,b]of DV){if(!wet(x+a,z+b))shore=true;else if(ht(x+a,z+b)!==h)fall=true}
        if(W.wall){if(!shore&&!fall&&r<W.weed&&bot<=y)set(x,bot,z,B('seagrass'),GR);if(!get(x,h,z)&&!shore&&!fall&&r2<W.lily)add(x,h,z,B('lily_pad'),GR);continue}
        const[rh,id]=rockAt(x,z,W,v);if(rh&&!fall&&!cellAt(x,h,z)&&!get(x,h,z)&&rnd(Math.floor(x/N),9,Math.floor(z/N),843)<(W.inRock||.35)){for(let q=bot;q<h+(rh>1?1:0);q++)set(x,q,z,B(id),GR);continue}
        if(W.ice&&!fall&&(shore?c>.32:c>1-W.ice)){set(x,y,z,B('ice'),GR);continue}
        if(W.step&&!fall&&!get(x,h,z)&&(x+z*2)%7===0&&c>.45&&r<.5){for(let q=bot;q<h;q++)set(x,q,z,B(r2<.5?'stone':'andesite'),GR);continue}
        if(!fall&&c>.4&&r<W.weed*2&&bot<=y&&!get(x,h,z)){set(x,bot,z,B('seagrass'),GR);continue}
        if(!fall&&!get(x,h,z)&&waterRand(x,z,5,40)>.5&&r2<W.lily*2)add(x,h,z,B('lily_pad'),GR);continue}
      if(town.paths.has(k)||town.lines.has(k)||(town.rock.get(k)||0)>0||surf.has(k)||cellAt(x,h,z)||cellAt(x,h-1,z))continue;
      let wd=9;for(let q=1;q<6&&wd>8;q++)for(const[a,b]of[[q,0],[-q,0],[0,q],[0,-q],[q,q],[q,-q],[-q,q],[-q,-q]])if(wet(x+a,z+b)){wd=q;break}if(wd>8)continue; // the water was filled in again
      const g=REG[get(x,h-1,z)].name;if(g!=='grass_block'&&g!=='air'&&g!=='dirt'&&g!=='stone'&&g!=='andesite'&&g!=='cobblestone'&&g!=='snow_block')continue;if(get(x,h,z))continue;
      const by=DV.some(([a,b])=>wet(x+a,z+b)&&ht(x+a,z+b)===h);
      if(W.wall){let low=h;for(const[a,b]of DV)if(wet(x+a,z+b))low=Math.min(low,ht(x+a,z+b));const M=q=>B(W.mixed&&rnd(x,q,z,846)<.45?rnd(x,q,z,847)<.5?'stone_bricks':rnd(x,q,z,848)<.5?'cracked_stone_bricks':'mossy_cobblestone':W.wall[0]);for(let q=low-4;q<h;q++)if(q>-YB)set(x,q,z,M(q),GR);
        const even=(x*3+z*5)%11===0;if(W.lamp&&even&&wd===1){add(x,h,z,B('stone_brick_wall'),GR);add(x,h+1,z,B(W.lamp,{hanging:'false'}),GR)}else if(W.mixed){if(r<W.fern*.4)add(x,h,z,B(W.wall[1]+'_slab',{type:'bottom'}),GR)}continue}
      const soil=pickOf2(W.soil,Math.min(1,c*.8+rnd(x,1,z,846)*.35-.06));let low=h;for(const[a,b]of DV)low=Math.min(low,ht(x+a,z+b));set(x,h-1,z,B(soil),GR);if(/^(sand|gravel)$/.test(soil))set(x,h-2,z,B(soil==='sand'?'sandstone':'stone'),GR);if(h-low>1&&/^(sand|gravel)$/.test(soil))set(x,h-1,z,B(W.rock[0]),GR);
      const[rh,id]=rockAt(x,z,W,v);if(rh){set(x,h-1,z,B(id),GR);for(let q=0;q<rh-(r<.3&&rh>1?1:0);q++)add(x,h+q,z,q===rh-1&&r2<.3&&/^(stone|andesite|cobblestone|mossy_cobblestone|sandstone)$/.test(id)?slab(id):B(id),GR);continue}
      const green=/grass_block|moss_block|coarse_dirt/.test(soil),can=x>1&&z>1;
      if(by&&/^(sand|grass_block|coarse_dirt|moss_block)$/.test(soil)&&c>.35&&r<W.cane*1.6){const t=1+Math.floor(r2*3);for(let q=0;q<t;q++)add(x,h+q,z,B('sugar_cane',{age:'0'}),GR);continue}
      if(!can)continue;const gx=Math.floor(x/4),gz=Math.floor(z/4),bx=gx*4+Math.floor(rnd(gx,5,gz,849)*4),bz=gz*4+Math.floor(rnd(gx,6,gz,849)*4),br=rnd(gx,7,gz,849);
      if(br<W.bush){const d=Math.abs(x-bx)+Math.abs(z-bz);if(!d||d===1&&rnd(x,2,z,850)<.6){add(x,h,z,LEAF(W.leaf),GR);if(!d&&rnd(x,3,z,850)<.35)add(x,h+1,z,LEAF(W.leaf),GR);continue}}
      if(!green)continue;if(W.bamboo&&r<W.bamboo&&waterRand(x,z,7,30)>.5){for(let q=0,t=4+Math.floor(r2*5);q<t;q++)add(x,h+q,z,B('bamboo',{age:'1',leaves:q>t-3?'large':'none',stage:'0'}),GR);continue}
      if(r<W.fl){if(soil!=='coarse_dirt'||r<.03)add(x,h,z,B(PLANTS[1+Math.floor(waterRand(x,z,8,20)*4.99)]),GR)}else if(r<W.fl+W.fern)add(x,h,z,B('fern'),GR)}
    // a fallen trunk here and there, and palms at the lagoon
    for(let gz=Math.floor((rz0-6)/19);gz<=Math.floor((rz1+6)/19);gz++)for(let gx=Math.floor((rx0-6)/19);gx<=Math.floor((rx1+6)/19);gx++){const x=gx*19+3+Math.floor(rnd(gx,1,gz,851)*13),z=gz*19+3+Math.floor(rnd(gx,2,gz,851)*13);if(!inWorld(x,z)||!inR(x,z))continue;const W=seaKind(K(x,z));if(!W||wet(x,z)||town.paths.has(K(x,z)))continue;const h=ht(x,z),ax=rnd(gx,3,gz,851)<.5;
      if(W.log){let ok=true;for(let e=-2;e<3&&ok;e++){const X=ax?x+e:x,Z=ax?z:z+e;if(wet(X,Z)||ht(X,Z)!==h||cellAt(X,h,Z)||get(X,h,Z)&&!/^(fern|poppy|dandelion|allium|azure_bluet|oxeye_daisy)$/.test(REG[get(X,h,Z)].name)||town.paths.has(K(X,Z))||surf.has(K(X,Z)))ok=false}if(ok)for(let e=-2;e<3;e++)set(ax?x+e:x,h,ax?z:z+e,log(rnd(gx,4,gz,851)<.5?'spruce_log':'dark_oak_log',ax?'x':'z'),GR)}
      else if(W.palm&&rnd(gx,5,gz,851)<.6){let ok=!get(x,h,z)&&h===Math.max(...DV.map(([a,b])=>ht(x+a,z+b)));for(let a=-3;a<4&&ok;a++)for(let b=-3;b<4;b++)if(cellAt(x+a,h+1,z+b)||cellAt(x+a,h+6,z+b)){ok=false;break}if(ok){buildDeco({k:'palm',x,y:0,z,g:1,s:rnd(gx,6,gz,851)<.5?0:1,r:Math.floor(rnd(gx,7,gz,851)*4),th:4},GR);skin(0)}}}
  }
  // ---- a mill wheel that was asked for: it hangs in the water beside a ground floor wall
  function millWheels(){
    for(const q of rooms)for(const d of q.f.m){const{S,M,H,Y,o,m}=q,e=o*4+d,wr=S>5?3:2;if(!q.g||nb(q,d)!==0||doors.has(e)||forced.has(e)||q.f.round||q.pass)continue;
      const c=[];for(let a=-wr;a<=wr;a++)c.push(at(q,d,M+a,1));const w0=at(q,d,M,1);if(!wet(...w0)||c.filter(p=>wet(...p)).length<wr*2-1||c.some(p=>cellAt(p[0],Y,p[1])||cellAt(p[0],Y+4,p[1])))continue;
      const cy=ht(...w0)+wr-2,ax=d&1?'x':'z',up=byKey.get(`${q.l}:${q.x},${q.y+1},${q.z}`),A=m.look==='steam'?['waxed_cut_copper','waxed_oxidized_cut_copper']:m.t===5||m.t===1?['smooth_quartz','light_gray_concrete']:m.t===10?['crimson_planks','nether_bricks']:m.t===11?['purpur_block','end_stone_bricks']:['dark_oak_planks','spruce_planks'],sp=m.look==='steam'||m.t===5||m.t===1?'iron_bars':m.t===10?'nether_brick_fence':'spruce_fence';
      for(const r of[q,up])if(r)for(let a=0;a<S;a++)for(let k=1;k<3;k++)for(let y=0;y<r.H;y++){const[x,z]=at(r,d,a,k);if(r.Y+y<=cy+wr+1&&get(x,r.Y+y,z)&&own[ix(x,r.Y+y,z)]===r.o&&!cellAt(x,r.Y+y,z)&&REG[get(x,r.Y+y,z)].name!=='water')set(x,r.Y+y,z,0,r.o)}
      for(let a=-wr;a<=wr;a++)for(let b=-wr;b<=wr;b++){const h=Math.hypot(a,b),[x,z]=c[a+wr],y=cy+b,floor=wet(x,z)?-99:ht(x,z);if(y<floor)continue;let id=0;if(!a&&!b)id=log('dark_oak_log',ax);else if(Math.round(h)===wr)id=B(A[(a+b)&1]);else if(h<wr&&(!a||!b))id=B(sp);if(id)over(x,y,z,id,o);else if(h<wr&&y>=ht(x,z))over(x,y,z,0,o)}
      const[x2,z2]=at(q,d,M,2);if(!cellAt(x2,cy,z2))over(x2,cy,z2,log('dark_oak_log',ax),o);for(const a of[-1,0,1]){const[x,z]=at(q,d,M+a,0);if(cy-Y>0&&cy-Y<H&&a===0)set(x,cy,z,log('dark_oak_log',ax),o)}
      (q.built=q.built||new Set()).add(d);if(up)(up.built=up.built||new Set()).add(d);q.wheel=true;finds.add('Water mill')}
  }
  // ---- the rock, snow and trees of a mountain that was given a look
  function crags(){
    if(!town.banks.size)return;const l=[...near(town.banks,0)].filter(e=>e[1]>100);if(!l.length)return;const peakOf=(x,z)=>{let m=0;for(let a=-20;a<=20;a+=5)for(let b=-20;b<=20;b+=5)m=Math.max(m,ht(x+a,z+b));return m};
    const spots=[];for(const[k,v]of l){const[x,z]=num(k),C2=CRAGS[v-100],h=ht(x,z);if(!inWorld(x,z)||h<1||town.paths.has(k)||(town.rock.get(k)||0)>0||cellAt(x,h-1,z))continue;let low=h,hi=h;for(const[a,b]of DV){const e=ht(x+a,z+b);low=Math.min(low,e);hi=Math.max(hi,e)}
      const c=waterRand(x,z,5,61),band=Math.floor((waterRand(x,z,22,62)-.5)*4),stone=(y)=>{if(C2.bands)return C2.bands[((y+band)%C2.bands.length+C2.bands.length)%C2.bands.length];const r=waterRand(x+y*1.7,z-y*1.3,3.4,63)*.7+rnd(x,y,z,870)*.3;return pickOf2(C2.rock,Math.min(1,Math.max(0,(r-.18)*1.55)))};
      const drop=h-low,steep=drop>=C2.steep,cold=C2.snow!==undefined&&h>8&&h>C2.snow*56+(waterRand(x,z,9,64)-.5)*14;let top=steep?stone(h-1):cold?'snow_block':C2.scree&&drop===C2.steep-1&&c>.62?C2.scree:C2.top;if(/^(red_sand|sand|gravel)$/.test(top)&&drop>1)top=stone(h-1);
      for(let y=Math.max(0,Math.min(low,h-3));y<h;y++){if(cellAt(x,y,z)||!get(x,y,z)||!ents[own[ix(x,y,z)]]?.ground)continue;const d=h-1-y;set(x,y,z,B(d===0?top:!steep&&d<3&&/grass_block|coarse_dirt/.test(top)&&drop<2?'dirt':cold&&d===1&&drop<3&&C2.top==='snow_block'?'snow_block':stone(y)),GR)}
      if(steep||get(x,h,z)||surf.has(k)||cellAt(x,h,z))continue;const r=rnd(x,h,z,871);
      if(cold){if(r<.25&&hi>h&&/grass|snow/.test(top))add(x,h,z,B('snow',{layers:'1'}),GR);continue}
      if(C2.cactus&&r<C2.cactus&&/sand/.test(top)&&low===h&&hi===h&&DV.every(([a,b])=>!get(x+a,h,z+b))){for(let y=0,t=1+Math.floor(rnd(x,2,z,871)*3);y<t;y++)add(x,h+y,z,B('cactus',{age:'0'}),GR);continue}
      if(/grass_block|moss_block|coarse_dirt/.test(top)){spots.push(k);if(r<C2.plant)add(x,h,z,C2.flower&&r<C2.plant*.5?B(PLANTS[1+Math.floor(waterRand(x,z,8,65)*4.99)]):B('fern'),GR);else if(C2.vine&&r<C2.plant+C2.vine)add(x,h,z,LEAF('jungle'),GR)}}
    // trees on a loose grid, where the slope can hold them
    const N=6,has=new Set(spots);for(let gz=Math.floor((rz0-7)/N);gz<=Math.floor((rz1+7)/N);gz++)for(let gx=Math.floor((rx0-7)/N);gx<=Math.floor((rx1+7)/N);gx++){const x=gx*N+Math.floor(rnd(gx,1,gz,872)*4),z=gz*N+Math.floor(rnd(gx,2,gz,872)*4),k=x+','+z;if(!has.has(k)||!inR(x,z))continue;const C2=CRAGS[town.banks.get(k)-100],h=ht(x,z);if(!C2?.tree||rnd(gx,3,gz,872)>C2.grow)continue;
      const g=REG[get(x,h-1,z)].name;if(!/^(grass_block|dirt|coarse_dirt|moss_block)$/.test(g))continue;let ok=true;for(let a=-1;a<2&&ok;a++)for(let b=-1;b<2;b++)if(Math.abs(ht(x+a,z+b)-h)>2||wet(x+a,z+b)||town.paths.has((x+a)+','+(z+b))){ok=false;break}for(let a=-3;a<4&&ok;a++)for(let b=-3;b<4;b++)if(cellAt(x+a,h+1,z+b)||cellAt(x+a,h+5,z+b)||cellAt(x+a,h+9,z+b)){ok=false;break}
      for(let y=h+1;y<h+8&&ok;y++)if(get(x,y,z))ok=false;if(!ok)continue;const b0=get(x,h,z);if(b0&&!/^(fern|poppy|dandelion|allium|azure_bluet|oxeye_daisy|snow)$/.test(REG[b0].name))continue;if(b0)set(x,h,z,0,GR);const q=rnd(gx,4,gz,872),n0=touched.length;buildDeco({k:C2.tree,x,y:0,z,g:1,s:C2.tree==='pine'?(q<.35?0:q<.8?1:2):q<.6?0:1,r:Math.floor(q*4),th:0},GR);skin(0);if(town.season){const e={x,z,k:'tree'};for(let i=n0;i<touched.length;i++)wildTrees.set(touched[i],e)}}
  }
  // ---- shapes chosen by hand: round corners, bay windows, hipped roofs and chimneys
  function roundCorners(q){return[0,1,2,3].filter(n=>!nb(q,n&1?1:3)&&!nb(q,n&2?2:0))}
  function corner(q,n){return(u,v)=>[q.X+(n&1?q.S-1-u:u),q.Z+(n&2?q.S-1-v:v)]}
  function roundRooms(){
    for(const q of rooms){q.cuts=null;if(!q.f.round)continue;q.cuts=[];const {S,H,Y,o}=q,m=S===5?0:S===7?1:2,low=byKey.get(q.l+':'+q.x+','+(q.y-1)+','+q.z),shelf=low&&low.c===q.c&&!low.f.round;
      for(const n of roundCorners(q)){const P0=corner(q,n),post=[];for(let r=0;r<H;r++)post.push(get(...((p)=>[p[0],Y+r,p[1]])(P0(0,0)))||B(q.m.wall));
        for(const[u,v]of CUT[S]){const[x,z]=P0(u,v);q.cuts.push([x-q.X,z-q.Z]);for(let r=0;r<H;r++)set(x,Y+r,z,r===0&&shelf?B(FULL[q.m.castle?'stone_brick':q.m.trim]||'stone_bricks'):0,o)}
        for(const[u,v]of FILL[S]){const[x,z]=P0(u,v);for(let r=0;r<H;r++)set(x,Y+r,z,post[r],o)}
        for(let u=-2;u<=m;u++)for(let v=-2;v<=m;v++)if(u<0||v<0){const[x,z]=P0(u,v);for(let y=Y-1;y<=Y+H;y++)if(inb(x,y,z)&&get(x,y,z)&&own[ix(x,y,z)]===o&&!cellAt(x,y,z))set(x,y,z,0,o)}}}
  }
  // the edge of a flat roof follows the round wall
  function roundTops(){
    for(const q of rooms){if(!q.f.round||q.up!==0||!q.flat)continue;const {S,o}=q,T=q.Y+q.H,m=S===5?0:S===7?1:2;for(const n of roundCorners(q)){const P0=corner(q,n),a=P0(m+1,-1),b=P0(m+1,0),out=!!get(a[0],T,a[1]),src=out?a:b,col=[];for(let y=T-1;y<T+4;y++)col.push(get(src[0],y,src[1]));
      for(let u=-2;u<=m;u++)for(let v=-2;v<=m;v++)if(u<0||v<0||CUT[S].some(c=>c[0]===u&&c[1]===v)){const[x,z]=P0(u,v);for(let y=T-1;y<T+5;y++)if(get(x,y,z)&&own[ix(x,y,z)]===o&&(y>=T||!cellAt(x,y,z)))set(x,y,z,0,o)}
      if(out)for(const[u,v]of RIM[S]){const[x,z]=P0(u,v);for(let y=T;y<T+4;y++)if(col[y-T+1])set(x,y,z,REG[col[y-T+1]].kind==='stairs'?B('stone_bricks'):col[y-T+1],o)}
      else for(const[u,v]of FILL[S].length?FILL[S]:[]){const[x,z]=P0(u,v);for(let y=T+1;y<T+4;y++)if(col[y-T+1])set(x,y,z,col[y-T+1],o)}}}
  }
  function coneRoof(q){ // a pointed roof over a round room
    const {S,M,o,m}=q,T=q.Y+q.H,rf=m.roof||m.trim,R=S/2+.75,top=d=>d>R?-9:Math.round((R-d)*(S>7?1.45:1.65))-1,full=B(FULL[rf]||'stone_bricks'),H1=(i,k)=>top(Math.hypot(i-M,k-M));
    for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){const h=H1(i,k),x=q.X+i,z=q.Z+k,ins=i>=0&&k>=0&&i<S&&k<S;if(h<-1||cellAt(x,T+Math.max(0,h),z)||!ins&&cellAt(x,T-1,z))continue;let lo=h;for(const[a,b]of DV)lo=Math.min(lo,Math.max(-1,H1(i+a,k+b)));
      for(let r=Math.max(ins?0:-1,Math.min(h,lo+1));r<h;r++)if(!cellAt(x,T+r,z))set(x,T+r,z,full,o);const a=i-M,b=k-M;if(!a&&!b){set(x,T+h,z,full,o);for(const r of[1,2])set(x,T+h+r,z,B('dark_oak_fence'),o)}else if(!cellAt(x,T+h,z))set(x,T+h,z,stairs(rf,Math.abs(a)>=Math.abs(b)?(a>0?3:1):b>0?0:2),o)}
  }
  function bayWindows(){
    for(const q of rooms)for(const d of q.f.w){const {S,M,H,Y,o,m}=q,w=S>7?2:1,e=o*4+d,f=opp(d);if(nb(q,d)!==0||doors.has(e)||forced.has(e)||q.f.b.has(d))continue;let ok=true,low=0;
      for(let a=M-w;a<=M+w;a++){const[x,z]=at(q,d,a,1);if(!inWorld(x,z)||cellAt(x,Y,z)||cellAt(x,Y+H-1,z)||surf.has(x+','+z)||ht(x,z)>Y+1)ok=false;if(q.g){if(wet(x,z)||Y-ht(x,z)>4)ok=false;low=Math.min(low,ht(x,z)-Y)}}if(!ok)continue;
      const tr=m.castle?'stone_brick':m.trim,fr=B(FULL[tr]||m.wall),pane=B(m.pane||(m.castle?'iron_bars':'glass_pane')),wall=m.castle?B('stone_bricks'):B(m.wall);
      for(let a=M-w-1;a<=M+w+1;a++)for(const k of[1,2])for(let r=-1;r<H;r++){const[x,z]=at(q,d,a,k);if(inb(x,Y+r,z)&&get(x,Y+r,z)&&own[ix(x,Y+r,z)]===o&&!cellAt(x,Y+r,z))set(x,Y+r,z,0,o)}
      for(let a=M-w;a<=M+w;a++){const[x,z]=at(q,d,a,1),[ix0,iz0]=at(q,d,a,0);for(let r=q.g?low:0;r<H;r++)set(x,Y+r,z,r<0?mix(m.castle?SB:m.base,x,Y+r,z):r===0?(q.g?mix(m.castle?SB:m.base,x,Y,z):fr):r===1?wall:r<H-1?pane:stairs(tr,f),o);if(!q.g)add(x,Y-1,z,stairs(tr,f,'top'),o);for(let r=2;r<H-1;r++)set(ix0,Y+r,iz0,0,o);set(ix0,Y+1,iz0,fr,o)}
    }
  }
  // roof with no gables: it rises from every edge, round the corner of an L as well. Fills the same maps as the others
  function hipRoof(tops,T,L,S,hm,eaves,free){
    const has=new Map(tops.map(q=>[q.x+','+q.z,q])),room=(x,z)=>has.get(Math.floor((x-L.ox)/S)+','+Math.floor((z-L.oz)/S)),cap=9,h=new Map(),hOf=(x,z)=>{const k=x+','+z;let v=h.get(k);if(v===undefined){v=-1;if(room(x,z))out:for(v=0;v<cap;v++)for(let a=-v-1;a<=v+1;a++)for(let b=-v-1;b<=v+1;b++)if(Math.max(Math.abs(a),Math.abs(b))===v+1&&!room(x+a,z+b))break out;h.set(k,v)}return v};
    const way=(x,z,v)=>{for(let d=0;d<4;d++)if(hOf(x+DV[d][0],z+DV[d][1])>v)return d;for(let a=-1;a<2;a+=2)for(let b=-1;b<2;b+=2)if(hOf(x+a,z+b)>v)return b>0?2:0;return-1};
    const seen=new Set();for(const q of tops)for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){const bx=q.X+i,bz=q.Z+k,key=bx+','+bz;if(seen.has(key))continue;seen.add(key);const v=hOf(bx,bz),r=room(bx,bz);if(!r&&!free(bx,bz,T))continue;const e={bx,bz,h:v,f:way(bx,bz,v),rake:false,spire:false,steep:false,crest:9,out:0,inside:!!r,o:(r||q).o};
      if(r)hm.set(key,e);else if(!hm.has(key)&&!eaves.has(key))eaves.set(key,e)}
  }
  function handChimneys(){
    for(const q of rooms){if(!q.f.c.size||q.up!==0)continue;const {S,o,m}=q,T=q.Y+q.H,stack=m.t===10?'polished_blackstone_bricks':m.metal||(m.wall==='bricks'?'cobblestone':m.t===1||m.t===5?'smooth_quartz':m.t===11?'end_stone_bricks':m.t===3?'smooth_sandstone':'bricks');let peak=T;
      for(let i=0;i<S;i++)for(let k=0;k<S;k++)for(let y=T+S*2+4;y>peak;y--)if(get(q.X+i,y,q.Z+k)&&REG[get(q.X+i,y,q.Z+k)].kind!=='fence'){peak=y;break}
      for(const n of q.f.c){const e=S>7?2:1,x=q.X+(n&1?S-1-e:e),z=q.Z+(n&2?S-1-e:e);let y=T+S*2+4;while(y>=T-1&&!get(x,y,z))y--;if(y<T-1||cellAt(x,T,z))continue;const from=Math.max(T,y),hi=Math.max(from+2,Math.min(peak+1,from+4));let ok=true;for(let r=from;r<=hi+1;r++)if(cellAt(x,r,z))ok=false;if(!ok)continue;(q.smoke=q.smoke||[]).push({x,z,y:from,id:stack});for(let r=from;r<=hi;r++)set(x,r,z,B(stack),o);set(x,hi+1,z,B('flower_pot'),o)}}
  }
  // ---- the last hand on every house: posts that stand out from the wall, window frames, porches, planted balconies, lean-tos.
  // Runs when everything else stands, and only uses the air that is left, so that no stairs, bridge, sign or canopy loses its place
  function dressUp(){
    const WAY=new Set(['stairs','bridge','deck','wall']),SOFT=new Set(['button','stairs','slab']),SHUT={dark_oak:'dark_oak',spruce:'spruce'};
    const way=(x,y,z)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let r=-3;r<2;r++){const v=get(x+a,y+r,z+b);if(!v)continue;if(REG[v].kind==='door'&&(!a||!b))return true;const it=ents[own[ix(x+a,y+r,z+b)]]?.item;if(it&&(WAY.has(it.t)||it.pts))return true}return false};
    for(const q of rooms){
      const {x,y,z,m,o,Y,S,H,M,g,sd}=q;if(q.f.round||q.f.d==='p')continue;const rich=q.f.d==='r',lots=(v,n)=>rich?v/3.5<n:v<n;
      const T=m.look||'',R=(a,b,c,k)=>rnd(a+sd,b,c,k),wood=!T&&!m.castle,stone=!!m.castle||!T&&g&&!!q.up,trim=m.castle?'stone_brick':m.trim,ground=m.castle?SB:m.base,green=!['cyber','nether','end'].includes(T),wall=B(m.wall);
      for(let d=0;d<4;d++){
        if(nb(q,d)!==0||q.built&&q.built.has(d))continue;const f=opp(d),[wx,wz]=at(q,d,M,1);if(!inWorld(wx,wz)||ht(wx,wz)-Y>=3||!g&&nb(q,d,-1))continue;
        const door=doors.has(o*4+d)||forced.has(o*4+d),bal=q.bal&&q.bal.has(d),end=[0,1].map(e=>nb(q,(d&1)?(e?2:0):(e?1:3))!==q.c),v=R(x,y*9+d,z,801),v2=R(x,y*5+d,z,802),low=a=>{const p=at(q,d,a,1);return wet(...p)?null:standAt(...p)-Y};
        const free=(a,r,k=1)=>{const[bx,bz]=at(q,d,a,k);return inWorld(bx,bz)&&inb(bx,Y+r,bz)&&!get(bx,Y+r,bz)&&!cellAt(bx,Y+r,bz)&&Y+r>=ht(bx,bz)},out=(a,r,id,k=1)=>{const[bx,bz]=at(q,d,a,k);if(!inWorld(bx,bz)||Y+r<ht(bx,bz))return false;if(get(bx,Y+r,bz)||cellAt(bx,Y+r,bz))return false;set(bx,Y+r,bz,id,o);return true};
        const mine=(a,r,k=1)=>{const[bx,bz]=at(q,d,a,k);return inb(bx,Y+r,bz)&&!!get(bx,Y+r,bz)&&own[ix(bx,Y+r,bz)]===o&&!cellAt(bx,Y+r,bz)},swap=(a,r,id,k=1)=>{const[bx,bz]=at(q,d,a,k);set(bx,Y+r,bz,id,o)},back=(a,r)=>get(...((p)=>[p[0],Y+r,p[1]])(at(q,d,a,0)));
        const lo=d&1?2:1,hi=d&1?0:3; // the way up along the wall, from either end
        // ---- posts at the corners, and between the houses of a terrace
        if(!stone&&(S>7&&wood||rich&&wood||(d&1)===(q.c&1)))for(const a of[0,S-1]){ // on small houses only the two long sides, so that the wall between stays wide
          if(!end[a?1:0]&&a)continue;const[px,pz]=at(q,d,a,1);if(!inWorld(px,pz)||cellAt(px,Y,pz)||cellAt(px,Y+H-1,pz)||surf.has(px+','+pz)||way(px,Y+1,pz)||way(px,Y+H-1,pz))continue;
          const b0=g?low(a):0;if(b0===null||b0>1)continue;if(T==='modern'&&(a?1:0)!==(rnd(q.X,d,q.Z,803)<.5?1:0))continue;if(T==='desert'&&!g||T==='modern'&&!g&&!get(px,Y-1,pz))continue; // a fin runs up from the ground
          let top=b0;while(top<H&&(free(a,top)||mine(a,top)&&(SOFT.has(kindAt(px,Y+top,pz))||REG[get(px,Y+top,pz)].name.endsWith('_leaves'))&&!(top>=H-(q.up?1:2)&&kindAt(px,Y+top,pz)==='stairs')))top++;if(top-b0<2)continue;
          for(let r=b0;r<top;r++){let id;
            if(T==='desert'){if(r>2)break;id=r===2?stairs(m.trim,f):mixAt(m.mix,px,Y+r,pz)}
            else if(T==='modern')id=B(m.accent);
            else if(T==='steam')id=r===top-1||r===b0&&!g?B(m.metal):g&&r<=0?B('polished_andesite'):log(m.frame);
            else if(T==='cyber')id=B(r===1?m.panel:m.frame);
            else id=g&&r<=(wood?0:-1)?mix(ground,px,Y+r,pz):beam(m);
            swap(a,r,id)}
          if(wood&&g&&lots(v2,.4)&&top>3&&(a===0)===(v<.5)&&free(a,3,2)&&free(a,2,2)&&!way(...((p)=>[p[0],Y+2,p[1]])(at(q,d,a,2)))&&(low(a)??9)<=0){out(a,3,B('dark_oak_fence'),2);out(a,2,B('lantern',{hanging:'true'}),2)}
        }
        // ---- corner stones in the grass
        if(g&&(wood||m.castle)&&end[1]&&d%2===0)for(const a of[-1,S]){if(!end[a<0?0:1])continue;const[bx,bz]=at(q,d,a,1),h=standAt(bx,bz);if(!inWorld(bx,bz)||wet(bx,bz)||surf.has(bx+','+bz)||town.paths.has(bx+','+bz)||h>Y+1||h<Y-3||way(bx,h+1,bz)||R(bx,1,bz,804)>.72)continue;if(!get(bx,h,bz)&&!cellAt(bx,h,bz))set(bx,h,bz,R(bx,2,bz,804)<.45?slab('cobblestone'):mix(ground,bx,h,bz),o)}
        // ---- windows get a hood, a sill and sometimes shutters
        const pane=(a,r)=>{const b=REG[back(a,r)];return b.kind==='pane'||b.name.endsWith('_stained_glass')||b.name==='glass'},cols=[];
        for(let a=1;a<S-1;a++){let lo2=-1,hi2=-1;for(let r=1;r<H;r++)if(pane(a,r)){if(lo2<0)lo2=r;hi2=r}if(lo2>0)cols.push([a,lo2,hi2])}
        const lit=new Set(cols.map(c=>c[0]));
        if(!door&&!bal)for(const[a,r0,r1]of cols){
          if(r1+1<H&&!m.glazed&&T!=='end'&&T!=='steam')out(a,r1+1,T==='modern'||T==='cyber'?slab(trim,'top'):T==='japanese'?slab(m.roof):stairs(trim,f,'top'));
          const pots=(!T||T==='modern')&&lots(v2,.35)&&free(a,r0),low1=r0<2||T==='end'||T==='steam'?false:out(a,r0-1,slab(trim==='stone_brick'&&wood?'spruce':trim,pots?'top':'bottom')); // a flat sill, so that nothing can stand on it
          if(low1&&pots&&(!T||(a-M)%2===0))out(a,r0,B(['potted_azure_bluet','potted_poppy','potted_allium','potted_dandelion'][Math.floor(R(x+a,y,z+d,805)*4)]));
          if((wood||T==='steam')&&!m.castle&&lots(v,.55)&&(low1&&!pots||mine(a,r0))&&!lit.has(a-1)&&!lit.has(a+1)&&r1-r0>0)for(const e of[a-1,a+1])if(e>0&&e<S-1)for(let r=r0;r<=r1;r++)if(isOp(back(e,r)))out(e,r,B((T==='steam'?'dark_oak':m.shutter||'spruce')+'_trapdoor',{facing:DIRN[d],half:'bottom',open:'true'}));
        }
        // ---- a balcony is lived on: green at the corners, a lantern, and often a little roof on posts
        if(bal){
          const rail=REG[get(...((p)=>[p[0],Y+1,p[1]])(at(q,d,M,2)))],roofed=lots(v,.6)&&S>5&&T!=='modern'&&T!=='cyber',top=H-2;
          let ok=roofed;if(ok)for(let a=M-3;a<=M+3&&ok;a++)if(!free(a,top,2)||Math.abs(a-M)===2&&!free(a,2,2))ok=false;
          if(ok&&rail.kind!=='air'){const rf=m.roof&&m.look!=='desert'?m.roof:trim;for(const a of[M-2,M+2])for(let r=2;r<top;r++)out(a,r,B(T==='nether'?'nether_brick_fence':T==='steam'||T==='end'?'iron_bars':'dark_oak_fence'),2);
            for(let a=M-3;a<=M+3;a++){out(a,top,stairs(rf,f),2);out(a,H-1,stairs(rf,f))}if(top>2)out(M-1,top-1,B(T==='nether'?'soul_lantern':'lantern',{hanging:'true'}),2)}
          if(green)for(const a of[M-2,M+2]){if(!ok&&mine(a,1,2)&&free(a,2,2))swap(a,1,LEAF(),2);else if(ok)out(a+(a<M?-1:1),1,LEAF(),2)&&swap(a+(a<M?-1:1),0,slab(trim==='stone_brick'?'spruce':trim,'top'),2);if(R(x+a,y,z+d,806)<.45&&free(a,0,3)){out(a,0,LEAF(),3);if(R(x+a,y,z+d,807)<.3)out(a,-1,LEAF(),3)}}
          if(!ok&&rail.kind!=='air'&&rail.kind!=='pane'&&mine(M+1,1,2))out(M+1,2,B(T==='nether'?'soul_lantern':'lantern',{hanging:'false'}),2);
        }
        // ---- a gable over the front door
        if(door&&g&&wood&&S>5&&H>4&&!forced.has(o*4+d)&&mine(M,3,1)&&mine(M,3,2)&&[M-1,M,M+1].every(a=>free(a,4,2)&&(free(a,4)||mine(a,4)))){
          for(const k of[1,2]){if(free(M-1,4,k))out(M-1,4,stairs(m.roof,lo),k);if(free(M+1,4,k))out(M+1,4,stairs(m.roof,hi),k);if(free(M,4,k))out(M,4,B(FULL[m.roof]||FULL[trim]||'stone_bricks'),k);out(M-2,3,stairs(m.roof,lo),k);out(M+2,3,stairs(m.roof,hi),k)}
          if(free(M,5,2)&&!q.up)out(M,5,slab(m.roof),2)}
        // ---- a blank wall is a place to lean things against
        if(!door&&!bal&&!cols.length&&S>5){
          const a0=1,a1=S-2;let flat=g&&H>4;
          for(let a=a0;a<=a1&&flat;a++)for(const k of[1,2,3]){const[bx,bz]=at(q,d,a,k),key=bx+','+bz;if(!inWorld(bx,bz)||wet(bx,bz)||surf.has(key)||town.paths.has(key)||town.lines.has(key)||standAt(bx,bz)!==Y||cellAt(bx,Y,bz)||cellAt(bx,Y+3,bz)){flat=false;break}if(k===3)continue;for(let r=0;r<4;r++)if(!free(a,r,k)&&!(k===1&&mine(a,r)&&['stairs','cube','slab'].includes(kindAt(bx,Y+r,bz)))){flat=false;break}}
          if(flat&&!way(...((p)=>[p[0],Y+1,p[1]])(at(q,d,M,2)))&&T!=='cyber'&&T!=='end'&&T!=='modern'){ // a lean-to with the winter's wood
            const post=T==='steam'||T==='nether'||T==='japanese'?beam(m):m.castle?log('spruce_log'):beam(m),rf=T==='desert'?'acacia':m.castle?'spruce':m.roof||trim,ax=d&1?'z':'x',KEGU=B('barrel',{facing:'up',open:'false'}),KEGD=B('barrel',{facing:DIRN[d],open:'false'});
            for(let a=a0;a<=a1;a++)for(let r=0;r<4;r++)if(mine(a,r))swap(a,r,0);
            for(const a of[a0,a1])for(const r of[0,1])out(a,r,post,2);
            for(let a=a0-1;a<=a1+1;a++){out(a,3,stairs(rf,f));out(a,2,stairs(rf,f),2)}
            out(M,2,B(T==='nether'?'soul_lantern':'lantern',{hanging:'true'})); // under the high side of the roof
            const goods=[KEGU,KEGD,log('spruce_log',ax),log('spruce_log',ax),B('hay_block',{axis:'y'}),B('crafting_table')];
            for(let a=a0;a<=a1;a++){const e=R(x*S+a,d,z*S,808);if(e<.16)continue;out(a,0,goods[Math.floor(e*7.1)%6]);if(R(x*S+a,d,z*S,809)<.5)out(a,1,goods[Math.floor(e*13)%4])}
          }else if(green&&T!=='desert'&&lots(v2,.6)){ // or something climbs up it
            const c=v<.5?M-1:M+1,h=Math.min(H-1,3+Math.floor(v*2));for(const a of[c-1,c,c+1]){const n=a===c?h:h-1-Math.floor(R(x+a,y,z+d,810)*2),b0=g?low(a):1;if(b0===null)continue;for(let r=Math.max(b0,g?-3:1);r<n;r++)if(isOp(back(a,r)))out(a,r,LEAF())}
            if(!g)for(const a of[c-1,c,c+1])out(a,0,slab(trim==='stone_brick'?'spruce':trim,'top'))
          }
        }
        // ---- castles: buttresses along the big walls, corbels under the battlements, a timber gallery here and there
        if(m.castle){
          if(g&&S>7&&!door)for(const c of[2,S-3]){const b0=low(c),[px,pz]=at(q,d,c,1);if(b0===null||b0>0||cellAt(px,Y,pz)||surf.has(px+','+pz)||way(px,Y+1,pz))continue;let t=b0;while(t<H-1&&(free(c,t)||mine(c,t)&&SOFT.has(kindAt(px,Y+t,pz))))t++;if(t-b0<3)continue;for(let r=b0;r<t;r++)swap(c,r,r===t-1?stairs('stone_brick',f):mix(SB,px,Y+r,pz))}
          if(!g&&!q.up&&S>5&&!door)for(let a=0;a<S;a+=2)out(a,H-1,stairs('stone_brick',f,'top'));
          if(!g&&q.up&&S>5&&!door&&lots(v2,.3)){let ok=true;for(let a=1;a<S-1&&ok;a++)for(let r=1;r<5&&ok;r++){const[px,pz]=at(q,d,a,1);if(!(free(a,r)||mine(a,r)&&(SOFT.has(kindAt(px,Y+r,pz))||REG[get(px,Y+r,pz)].name.endsWith('_leaves')))||way(px,Y+r,pz))ok=false}
            if(ok)for(let a=1;a<S-1;a++){const e=a===1||a===S-2;swap(a,1,B('dark_oak_planks'));swap(a,2,e||a%2===0?log('dark_oak_log'):0);swap(a,3,B('dark_oak_planks'));if(H>5)swap(a,4,stairs('spruce',f));else if(mine(a,4))swap(a,4,slab('spruce'));else out(a,4,slab('spruce'));if(a%2)out(a,-1,stairs('dark_oak',f,'top'))}}
        }
        // ---- a rich house also has something growing or standing along the wall
        if(rich&&g&&!m.castle)for(let a=1;a<S-1;a++){if(door&&Math.abs(a-M)<2||R(x*S+a,d,z*S,813)>.68)continue;const b0=low(a),[px,pz]=at(q,d,a,2);if(b0===null||b0>0||b0<-1||standAt(px,pz)!==Y+b0||wet(px,pz)||surf.has(px+','+pz)||town.paths.has(px+','+pz)||way(px,Y+b0+1,pz)||!free(a,b0,2))continue;const e=R(x*S+a,d,z*S,814);if(green)out(a,b0,e<.5?LEAF():e<.8&&T!=='desert'?B(['potted_poppy','potted_allium','potted_azure_bluet'][a%3]):B('barrel',{facing:'up',open:'false'}),2)}
        // ---- a ledge where the gable starts
        if(!q.up&&!q.flat&&(wood||T==='nether')&&S>4)for(let a=0;a<S;a++){const[bx,bz]=at(q,d,a,0),[cx,cz]=at(q,d,a,1);if(isOp(get(bx,Y+H,bz))&&!cellAt(cx,Y+H,cz)&&!cellAt(cx,Y+H-1,cz)&&!get(cx,Y+H,cz)&&own[ix(bx,Y+H,bz)]===o&&kindAt(bx,Y+H,bz)==='cube'){out(a,H,slab(trim));if(a===M&&S>5&&pane(M,H+1)&&green&&v<.4)out(a,H+1,B(v<.2?'potted_poppy':'potted_azure_bluet'))}}
      }
    }
  }
  // ---- the same hand on landmarks: hoods and sills at the windows, buttresses at the corners, plants along the foot
  function dressMarks(){
    const near=items.filter(i=>i.t==='deco'&&MARKLOOK[i.k]&&i.dt!==1);if(!near.length)return;
    const mark=new Map();ents.forEach((q,n)=>{if(q&&q.item&&near.includes(q.item))mark.set(n,[q.item,[]])});
    for(const i of touched){const e=mark.get(own[i]);if(e&&vox[i])e[1].push(i)}
    for(const[o,[it,l]]of mark){if(!l.length)continue;const[tr,post,green,belt]=MARKLOOK[it.k],rich=it.dt===2;let y0=1e9,x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;const P0=i=>[i%DX-P,Math.floor(i/LAYER)-YB,Math.floor(i%LAYER/DX)-P];
      for(const i of l){const[x,y,z]=P0(i);y0=Math.min(y0,y);x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}y0=Math.max(y0,Math.min(...l.map(i=>{const[x,y,z]=P0(i);return REG[vox[i]].kind==='door'?y:1e9})));if(y0>200)continue;
      l.sort((a,b)=>a-b);const mine=(x,y,z)=>inb(x,y,z)&&own[ix(x,y,z)]===o&&!!get(x,y,z),empty=(x,y,z)=>inWorld(x,z)&&inb(x,y,z)&&!get(x,y,z)&&!cellAt(x,y,z)&&y>=ht(x,z),
        outer=(x,y,z,d)=>{for(let n=1;n<26;n++){const a=x+DV[d][0]*n,b=z+DV[d][1]*n;if(a<x0||a>x1||b<z0||b>z1)return true;if(mine(a,y,b))return false}return true},put=(x,y,z,id)=>{if(empty(x,y,z)){set(x,y,z,id,o);return true}return false};
      const glass=v=>REG[v].kind==='pane'||/glass/.test(REG[v].name),plan2=[];
      for(const i of l){const[x,y,z]=P0(i),v=vox[i];if(glass(v)){for(let d=0;d<4;d++){const a=x+DV[d][0],b=z+DV[d][1];if(!empty(a,y,b)||!outer(x,y,z,d))continue;
            if(mine(x,y+1,z)&&isOp(get(x,y+1,z)))plan2.push([a,y+1,b,stairs(tr,opp(d),'top')]);if(mine(x,y-1,z)&&isOp(get(x,y-1,z))&&y-1>y0)plan2.push([a,y-1,b,slab(tr,'bottom')])}continue}
        if(belt&&y>y0+3&&(y-y0)%6===5&&isOp(v)&&REG[v].kind==='cube')for(let d=0;d<4;d++){const a=x+DV[d][0],b=z+DV[d][1];if([-2,-1,0,1,2].every(r=>mine(x,y+r,z)&&isOp(get(x,y+r,z))&&empty(a,y+r,b))&&outer(x,y,z,d))plan2.push([a,y,b,slab(tr,'bottom')])} // a band round tall walls
        if(y!==y0||!isOp(v)||REG[v].kind!=='cube')continue;const ds=[0,1,2,3].filter(d=>empty(x+DV[d][0],y,z+DV[d][1])&&outer(x,y,z,d));if(!ds.length)continue;
        const door=[-2,-1,0,1,2].some(a=>[-2,-1,0,1,2].some(b=>inb(x+a,y,z+b)&&kindAt(x+a,y,z+b)==='door'));
        for(const d of ds){const a=x+DV[d][0],b=z+DV[d][1];if(standAt(a,b)!==y||wet(a,b)||surf.has(a+','+b)||door)continue;const e=rnd(a,y,b,815);
          if(ds.length===2){let t=0;while(t<5&&mine(x,y+t,z)&&isOp(get(x,y+t,z))&&empty(a,y+t,b))t++;if(t>2)for(let r=0;r<t-1;r++)plan2.push([a,y+r,b,r===t-2?stairs(tr,opp(d)):post.endsWith('_log')?log(post):B(post)])}
          else if(!town.paths.has(a+','+b)&&green&&e<(rich?.6:.28))plan2.push([a,y,b,e<.2?LEAF():e<.26?B('barrel',{facing:'up',open:'false'}):LEAF()])}}
      for(const[x,y,z,id]of plan2)put(x,y,z,id)}
  }
  // ---- bigger shapes: a wing against the ground floor, an upper floor that sticks out, a passage right through the house
  function wallOf(m){return m.castle?B('stone_bricks'):B(m.wall)} function roofOf(m){return m.castle?'stone_brick':m.roof||m.trim} function trimOf(m){return m.castle?'stone_brick':m.trim}
  function clearProps(q,d,a0,a1,k1,r0,r1){for(let a=a0;a<=a1;a++)for(let k=1;k<=k1;k++)for(let r=r0;r<=r1;r++){const[x,z]=at(q,d,a,k);if(inb(x,q.Y+r,z)&&get(x,q.Y+r,z)&&own[ix(x,q.Y+r,z)]===q.o&&!cellAt(x,q.Y+r,z))set(x,q.Y+r,z,0,q.o)}}
  // which rooms can be a passage: open at both ends, on level ground, and with another way up for the floors above
  function planPassages(){
    for(const g of groups)for(const q of g){q.pass=false;if(!q.f.t||!q.g||q.f.round)continue;const ds=q.f.t==='x'?[1,3]:[0,2],c=q.c;
      if(g.some(r=>r.up===c)&&!g.some(r=>!r.f.t&&r.up===c))continue;
      if(ds.some(d=>{const n=nb(q,d),e=n===c&&byKey.get(q.l+':'+(q.x+DV[d][0])+','+q.y+','+(q.z+DV[d][1]));if(n)return!(e&&e.g&&e.f.t===q.f.t);const p=at(q,d,q.M,1);return!inWorld(...p)||wet(...p)||Math.abs(standAt(...p)-q.Y)>1||cellAt(p[0],q.Y+1,p[1])}))continue;q.pass=true}
  }
  function passages(){
    for(const q of rooms){if(!q.pass)continue;const{S,M,H,Y,o,m}=q,d=q.f.t==='x'?1:2,tr=trimOf(m),full=B(FULL[tr]||'stone_bricks'),plus=d&1?2:1,minus=d&1?0:3,S0=S-1;
      const p=(a,k,r,id)=>{const[x,z]=at(q,d,a,-k);set(x,Y+r,z,id,o)};q.built=q.built||new Set();
      for(const e of[d,opp(d)])if(nb(q,e)!==q.c){clearProps(q,e,M-2,M+2,3,-3,H-2);q.built.add(e)}
      for(let k=0;k<S;k++){for(let a=M-1;a<=M+1;a++)for(let r=0;r<H;r++)p(a,k,r,r===H-1?full:0);
        for(const s of[-1,1]){const side=nb(q,s<0?minus:plus)===q.c;for(let r=0;r<H;r++){const[x,z]=at(q,d,M+2*s,-k);set(x,Y+r,z,m.castle||r<2?mix(m.castle?SB:m.base,x,Y+r,z):wallOf(m),o);if(!side)for(let a=3;M+a*s>0&&M+a*s<S0;a++)p(M+a*s,k,r,wallOf(m))}}
        if(k===0||k===S0)for(const s of[-1,1])for(let r=0;r<H;r++)p(M+2*s,k,r,m.castle?mix(SB,q.X+k,Y+r,q.Z+s):r===0?mix(m.base,q.X+k,Y,q.Z+s):beam(m))}
      for(const k of[0,S0])for(const s of[-1,1])p(M+s,k,H-2,stairs(tr,s<0?minus:plus,'top')); // the corners of the arch
      for(let k=2;k<S0-1;k+=3)for(const s of[-1,1])p(M+s,k,H-2,stairs(tr,s<0?minus:plus,'top'));
      p(M,S>>1,H-2,B(m.t===10?'soul_lantern':'lantern',{hanging:'true'}));
      for(const s of[-1,1]){const side=s<0?minus:plus;if(nb(q,side)!==q.c)continue; // a door on either side, up one step
        for(const r of[1,2])p(M+2*s,M,r,B((m.door||'spruce')+'_door',{facing:DIRN[side],half:r===1?'lower':'upper',hinge:'left',open:'false'}));p(M+s,M,0,stairs(m.castle?'stone_brick':'cobblestone',side))}}
  }
  function wings(){
    if(!rooms.some(q=>q.f.g.size))return;
    const inWay=new Map(); // columns where something else stands
    for(const it of items)if(it.t==='deco'&&it.wall===undefined&&it.x!==undefined)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)inWay.set((it.x+a)+','+(it.z+b),1);
    for(const q of rooms)for(const d of q.f.g){const{S,M,H,Y,o,m}=q,e=o*4+d,f=opp(d);if(!q.g||nb(q,d)!==0||doors.has(e)||forced.has(e)||q.f.round||q.f.w.has(d)||q.pass&&(d&1)===(q.f.t==='x'?1:0))continue;
      const flat=!!m.flat||!!m.castle||!m.roof||m.look==='modern',R0=flat?4:q.up?Math.min(H,5):H-1,D=flat?(S>5?3:2):R0-2;if(D<2)continue;
      let ok=true,low=0;for(let a=-1;a<=S&&ok;a++)for(let k=1;k<=D+1;k++){const[x,z]=at(q,d,a,k),key=x+','+z,edge=a<0||a===S||k>D;if(!inWorld(x,z)||cellAt(x,Y,z)||cellAt(x,Y+3,z)||!edge&&(wet(x,z)||surf.has(key)||town.lines.has(key)||inWay.has(key)||pathAt(x,z)||ht(x,z)>Y||Y-ht(x,z)>3)){ok=false;break}if(!edge)low=Math.min(low,ht(x,z)-Y)}if(!ok)continue;
      const tr=trimOf(m),rf=roofOf(m),p=(a,k,r,id)=>{const[x,z]=at(q,d,a,k);set(x,Y+r,z,id,o)},base=(a,k,r)=>{const[x,z]=at(q,d,a,k);set(x,Y+r,z,mix(m.castle?SB:m.base,x,Y+r,z),o)},plus=d&1?2:1,minus=d&1?0:3,topAt=k=>flat?3:R0-k+1;
      clearProps(q,d,-1,S,D+1,-4,Math.min(H-1,R0));(q.built=q.built||new Set()).add(d);
      for(let a=0;a<S;a++)for(let k=1;k<=D;k++){const edge=k===D||a===0||a===S-1,cor=k===D&&(a===0||a===S-1),t=topAt(k);for(let r=low;r<0;r++)base(a,k,r);
        for(let r=0;r<t;r++){if(!edge){p(a,k,r,r?0:B(m.castle?'stone_bricks':m.floor||'spruce_planks'));continue}if(r<1||m.castle)base(a,k,r);else p(a,k,r,cor&&!m.castle?beam(m):wallOf(m))}
        p(a,k,t,flat?B(FULL[tr]||'stone_bricks'):stairs(worn(rf,at(q,d,a,k)[0],Y+t,at(q,d,a,k)[1]),f))}
      // the roof hangs over all round
      const over1=(a,k,r,id)=>{const[x,z]=at(q,d,a,k);if(inWorld(x,z)&&ht(x,z)<=Y+r&&!get(x,Y+r,z)&&!cellAt(x,Y+r,z))set(x,Y+r,z,id,o)};
      for(let a=-1;a<=S;a++)over1(a,D+1,flat?3:topAt(D+1),flat?slab(tr,'top'):stairs(rf,f));for(const a of[-1,S])for(let k=1;k<=D;k++)over1(a,k,topAt(k),flat?slab(tr,'top'):stairs(tr,f));
      if(m.castle)for(let a=0;a<S;a+=2)p(a,D,4,B('stone_brick_wall'));
      // windows, a wide way in from the house, and a few things inside
      const pane=B(m.castle?'iron_bars':m.pane||'glass_pane'),w=S>5?1:0;for(let a=M-w;a<=M+w;a++){p(a,D,2,pane);over1(a,D+1,1,slab(tr,'bottom'))}if(D>2)for(const a of[0,S-1])p(a,2,2,pane);
      for(let a=1;a<S-1;a++){const[x,z]=at(q,d,a,0);for(let r=1;r<H;r++){const b=REG[get(x,Y+r,z)];if(['pane','air','trapdoor'].includes(b.kind)||/glass/.test(b.name))set(x,Y+r,z,m.castle?B('stone_bricks'):wallOf(m),o)}}
      for(let a=M-w;a<=M+w;a++)for(const r of[1,2])p(a,0,r,0);
      p(M,1,topAt(1)-1,B(m.t===10?'soul_lantern':'lantern',{hanging:'true'}));
      const goods=[B('barrel',{facing:'up',open:'false'}),B('crafting_table'),B('barrel',{facing:DIRN[f],open:'false'}),B('bookshelf')];p(1,D-1,1,goods[Math.floor(rnd(q.X,d,q.Z,811)*4)]);p(S-2,D-1,1,goods[Math.floor(rnd(q.X,d,q.Z,812)*3)]);}
  }
  function jetties(){
    for(const q of rooms)for(const d of q.f.j){const{S,M,H,Y,o,m}=q,e=o*4+d,f=opp(d);if(q.g||nb(q,d)!==0||doors.has(e)||forced.has(e)||q.f.round||q.f.b.has(d)||q.f.w.has(d)||nb(q,d,-1))continue;
      let ok=true;for(let a=0;a<S;a++)for(const k of[1,2]){const[x,z]=at(q,d,a,k);if(!inWorld(x,z)||cellAt(x,Y,z)||cellAt(x,Y+H-1,z)||ht(x,z)>=Y)ok=false}if(!ok)continue;
      const tr=trimOf(m),top=q.up===0,take=(a,k,r)=>{const[x,z]=at(q,d,a,k);return get(x,Y+r,z)&&own[ix(x,Y+r,z)]===o&&!cellAt(x,Y+r,z)?get(x,Y+r,z):0},p=(a,k,r,id)=>{const[x,z]=at(q,d,a,k);set(x,Y+r,z,id,o)},keep=(a,r)=>top&&r===H-1; // the last row belongs to the roof
      const wall=[],props=[];for(let a=0;a<S;a++)for(let r=0;r<H;r++){wall.push([a,r,get(...((q0)=>[q0[0],Y+r,q0[1]])(at(q,d,a,0)))]);for(const k of[1,2])if(!keep(a,r)){const id=take(a,k,r);if(id){if(r)props.push([a,k+1,r,id]);p(a,k,r,0)}}}
      for(let a=0;a<S;a++){const id=take(a,1,-1);if(id)p(a,1,-1,0)}
      for(const[a,r,id]of wall){if(keep(a,r)&&take(a,1,r)){continue}p(a,1,r,r?id:m.castle?B('stone_bricks'):beam(m,d&1?'z':'x'))}
      for(const[a,k,r,id]of props)add(...((q0)=>[q0[0],Y+r,q0[1]])(at(q,d,a,k)),id,o);
      if(top&&take(M,1,H-1)&&REG[take(M,1,H-1)].kind==='stairs')for(let a=-1;a<=S;a++){const[x,z]=at(q,d,a,2);add(x,Y+H-2,z,stairs(roofOf(m),f),o)}
      for(let a=1;a<S-1;a++){const[x,z]=at(q,d,a,-1);let hold=false;for(let r=1;r<H;r++)if(kindAt(x,Y+r,z)==='ladder')hold=true;if(!hold)for(let r=1;r<H-1;r++)p(a,0,r,0)}
      for(let a=0;a<S;a+=S<7?2:S<9?3:2){const[x,z]=at(q,d,a,1);add(x,Y-1,z,stairs(tr,f,'top'),o)} // brackets
      for(const s of[-1,S]){const dd=d&1?(s<0?0:2):(s<0?3:1);if(q.f.j.has(dd)&&nb(q,dd)===0)for(let r=0;r<H-(top?1:0);r++){const[x,z]=at(q,d,s,1);add(x,Y+r,z,m.castle?B('stone_bricks'):beam(m),o)}} // the corner where two of them meet
      (q.built=q.built||new Set()).add(d)}
  }

  // a bit of canopy that lost the rest of itself to an upper floor that sticks out goes too
  function strays(){
    for(const r of rooms)if(r.f.j.size)for(let d=0;d<4;d++)for(let a=-2;a<r.S+2;a++)for(let k=1;k<5;k++){const[x,z]=at(r,d,a,k);if(!inR(x,z))continue;for(let y=r.Y;y<r.Y+r.H;y++){const v=get(x,y,z);if(!v||REG[v].kind!=='slab'||cellAt(x,y,z)&&cellAt(x,y,z)!==own[ix(x,y,z)])continue;let n=0;for(let i=-1;i<2&&!n;i++)for(let j=-1;j<2&&!n;j++)for(let q=-1;q<2;q++)if((i||j||q)&&get(x+i,y+q,z+j)){n=1;break}if(!n)set(x,y,z,0,own[ix(x,y,z)])}}
  }
  // ---- a small tower on the corner of a house, with a pointed roof; big ones open to the room
  function turrets(){
    for(const q of rooms){if(!q.f.u.size||q.up!==0||q.f.round||q.dome)continue;const{S,H,Y,X,Z,o,m}=q,T=Y+H,R=S>5?2.35:1.5,tr=trimOf(m),rf=roofOf(m),full=B(FULL[rf]||FULL[tr]||'stone_bricks'),pane=B(m.castle?'iron_bars':m.pane||'glass_pane');q.towers=0;
      for(const n of q.f.u){const hx=n&1,hz=n&2,dx=hx?1:3,dz=hz?2:0;if(nb(q,dx)!==0||nb(q,dz)!==0||C(q.l,q.x+(hx?1:-1),q.y,q.z+(hz?1:-1))!==0||[dx,dz].some(d=>q.built&&q.built.has(d)||q.f.w.has(d)))continue;
        const cx=X+(hx?S-1:0),cz=Z+(hz?S-1:0),r0=Math.ceil(R),in1=(a,b)=>a*(hx?1:-1)<=0&&b*(hz?1:-1)<=0,L=[];let ok=true;
        for(let a=-r0-1;a<=r0+1;a++)for(let b=-r0-1;b<=r0+1;b++){const d=Math.hypot(a,b);if(d>R+.9)continue;const x=cx+a,z=cz+b;if(!inWorld(x,z)||!in1(a,b)&&(cellAt(x,Y,z)||cellAt(x,T-1,z)||cellAt(x,T+3,z)||!q.g&&ht(x,z)>=Y||q.g&&d<=R&&(wet(x,z)||surf.has(x+','+z)||pathAt(x,z)||Y-ht(x,z)>5))||cellAt(x,T+1,z)){ok=false;break}if(d<=R)L.push([a,b,d,x,z])}
        if(!ok)continue;for(const w of[[dx,hz?S-2:1],[dz,hx?S-2:1]]){const[x,z]=at(q,w[0],w[1],0);if(kindAt(x,Y+1,z)==='door')ok=false}if(!ok)continue;
        const top=T+(S>5?2:1),solid=R<2;
        for(const[a,b,d,x,z]of L){const edge=d>R-1,ins=in1(a,b);if(!ins)for(let y=Y-1;y<top+9;y++)if(get(x,y,z)&&own[ix(x,y,z)]===o)set(x,y,z,0,o);if(ins)for(let y=T;y<top+9;y++)if(get(x,y,z)&&own[ix(x,y,z)]===o)set(x,y,z,0,o);
          for(let y=ins?T:Y;y<=top;y++){const r=y-Y,side=!a||!b,win=edge&&side&&!ins&&(r===2||r===3&&H>5||y===T+1&&S>5);let id=0;if(y===Y||y===T)id=edge?B(FULL[tr]||'stone_bricks'):B(m.castle?'stone_bricks':m.floor||'spruce_planks');else if(edge||solid)id=win&&!solid||solid&&win&&d>.5?pane:edge&&!side&&!m.castle&&!m.look?beam(m):wallOf(m);if(id)set(x,y,z,id,o)}
          if(ins&&!solid&&d<=R-1)for(const r of[1,2])if(get(x,Y+r,z)&&(x===X||x===X+S-1||z===Z||z===Z+S-1))set(x,Y+r,z,0,o);
          if(!ins){if(q.g)for(let y=ht(x,z);y<Y;y++)add(x,y,z,mix(m.castle?SB:m.base,x,y,z),o);else{if(d<=R-.6)add(x,Y-1,z,d>R-1.5?stairs(tr,Math.abs(a)>=Math.abs(b)?(a>0?3:1):b>0?0:2,'top'):B(FULL[tr]||'stone_bricks'),o);if(d<R-1.3)add(x,Y-2,z,stairs(tr,Math.abs(a)>=Math.abs(b)?(a>0?3:1):b>0?0:2,'top'),o)}}}
        const R2=R+.95,hh=(a,b)=>{const d=Math.hypot(a,b);return d>R2?-9:Math.round((R2-d)*1.75)-1};for(let a=-r0-1;a<=r0+1;a++)for(let b=-r0-1;b<=r0+1;b++){const h=hh(a,b),x=cx+a,z=cz+b;if(h<-1||cellAt(x,top+1+h,z))continue;let lo=h;for(const[u,v]of DV)lo=Math.min(lo,Math.max(-1,hh(a+u,b+v)));for(let r=Math.max(0,Math.min(h,lo+1));r<h;r++)set(x,top+1+r,z,full,o);
          if(!a&&!b){set(x,top+1+h,z,full,o);for(const r of[1,2])set(x,top+1+h+r,z,B('dark_oak_fence'),o)}else if(h>=0||!get(x,top+1+h,z))set(x,top+1+h,z,stairs(rf,Math.abs(a)>=Math.abs(b)?(a>0?3:1):b>0?0:2),o)}
        if(!solid)set(cx,T-1,cz,B(m.t===10?'soul_lantern':'lantern',{hanging:'true'}),o);q.towers++}
    }
  }
  // ---- under the roof: an attic with a ladder where there is height for one, open beams where there is not
  function attics(){
    for(const q of rooms){if(q.up!==0||q.flat||q.cone||q.dome||q.f.round||!q.rise||q.pass||q.f.d==='p')continue;const{S,H,M,Y,X,Z,o,m}=q,T=Y+H,rise=(x,z)=>{for(let r=0;r<18;r++)if(get(x,T+r,z))return r;return 0},wood=B(m.look==='steam'?'dark_oak_planks':m.t===10?'crimson_planks':m.t===11?'birch_planks':m.floor||'spruce_planks'),fl=flights.get(q.key),bad=new Set();if(fl)for(const e of[...fl.steps,fl.entry])bad.add(e[0]+','+e[1]);
      if(q.rise>=4&&S>5){let spot=null;for(let d=0;d<4&&!spot;d++)for(const a of[1,S-2,2,S-3,M-1,M+1]){const[bx,bz]=at(q,d,a,0),[x,z]=at(q,d,a,-1);if(a<1||a>S-2||bad.has((x-X)+','+(z-Z))||doors.has(o*4+d)&&Math.abs(a-M)<2||rise(x,z)<3||!get(x,Y,z)||!isOp(get(x,Y,z)))continue;let ok=true;for(let r=1;r<H&&ok;r++)if(!isOp(get(bx,Y+r,bz))||get(x,Y+r,z))ok=false;if(ok&&!isOp(get(bx,T,bz)))ok=false;if(ok){spot=[x,z,d];break}}
        if(spot){const[lx,lz,ld]=spot;for(let r=1;r<=H;r++)set(lx,Y+r,lz,B('ladder',{facing:DIRN[opp(ld)]}),o);const cells=[];for(let i=0;i<S;i++)for(let k=0;k<S;k++){const x=X+i,z=Z+k;if(get(x,T,z))continue;const h=rise(x,z);set(x,T,z,wood,o);if(h>1)cells.push([x,z,h])}
          for(const d of[0,1,2,3])if(nb(q,d)===q.c){const e=byKey.get(q.l+':'+(q.x+DV[d][0])+','+q.y+','+(q.z+DV[d][1]));if(e&&!(e.rise>=4))for(let a=0;a<S;a++){const[x,z]=at(q,d,a,0);if(!get(x,T+1,z)&&get(x,T+2,z)!==undefined)set(x,T+1,z,B(m.t===10?'nether_brick_fence':'spruce_fence'),o)}}
          for(const[x,z,h]of cells){const far=Math.abs(x-lx)+Math.abs(z-lz),e=rnd(x,T,z,860);if(far<2||get(x,T+1,z))continue;if(h<=3&&e<.5)set(x,T+1,z,e<.12?KEG:e<.2?CHEST(DIRN[opp(ld)]):e<.28?B('bookshelf'):e<.36?B('hay_block',{axis:'y'}):e<.42?B('crafting_table'):B('barrel',{facing:DIRN[ld],open:'false'}),o);else if(h>3&&e<.12)set(x,T+1,z,B('brown_carpet'),o)}
          let best=null;for(const[x,z,h]of cells)if(Math.abs(x-lx)+Math.abs(z-lz)>1&&(!best||h>best[2]))best=[x,z,h];if(best&&best[2]>3&&isOp(get(best[0],T+best[2],best[1]))){set(best[0],T+best[2]-1,best[1],B(m.t===10?'soul_lantern':'lantern',{hanging:'true'}),o)}q.loft=true;continue}}
      if(S>5&&q.rise>1&&(!m.look||m.t===10)){const ends=v=>[0,S-1].every(i=>get(v==='x'?X+M:X+i,T,v==='x'?Z+i:Z+M)),first=q.ridge||'x',ax=ends(first)?first:ends(first==='x'?'z':'x')?(first==='x'?'z':'x'):'';if(ax)for(let i=1;i<S-1;i++){const x=ax==='x'?X+M:X+i,z=ax==='x'?Z+i:Z+M;add0(x,T,z,log(m.t===10?'crimson_stem':m.frame&&m.frame.endsWith('_log')?m.frame:'dark_oak_log',ax==='x'?'z':'x'),o)}}
    }
  }
  function add0(x,y,z,id,o){if(inb(x,y,z)&&!get(x,y,z))set(x,y,z,id,o)}
  // ---- a chimney has a fire under it
  function hearths(){
    for(const q of rooms){if(!q.smoke||q.f.d==='p')continue;for(const s of q.smoke){const stack=B(s.id),slabOf=/brick/.test(s.id)&&s.id==='bricks'?'brick':'stone_brick';
        if(s.d!==undefined){const w=s.low;if(!w||w.pass||w.built&&w.built.has(s.d)||kindAt(...((p)=>[p[0],w.Y+1,p[1]])(at(w,s.d,s.a,1)))!=='cube')continue;const c=(a,r,k)=>{const[x,z]=at(w,s.d,a,k);return[x,w.Y+r,z]};let ok=true;for(const r of[1,2])if(!isOp(get(...c(s.a,r,0))))ok=false;if(get(...c(s.a,1,-1))||!get(...c(s.a,0,-1)))ok=false;if(!ok)continue;
          set(...c(s.a,1,0),B('campfire',{facing:DIRN[opp(s.d)],lit:'true',signal_fire:'false'}),w.o);set(...c(s.a,2,0),stack,w.o);for(const r of[1,2])if(isOp(get(...c(s.a-1,r,0))))set(...c(s.a-1,r,0),stack,w.o);set(...c(s.a,0,-1),stack,w.o);if(w.H>4&&!get(...c(s.a,3,-1)))set(...c(s.a,3,-1),stairs(slabOf,s.d,'top'),w.o);w.fire=true;continue}
        const col=[];for(let e=q;e;e=byKey.get(`${e.l}:${e.x},${e.y-1},${e.z}`))col.push(e);const i=s.x-q.X,k=s.z-q.Z,last=col.at(-1);if(i<1||k<1||i>q.S-2||k>q.S-2||!last.g||last.pass||last.f.round)continue;let ok=true;
        for(const e of col){const f=flights.get(e.key),a=arrivals.get(e.key);if(f&&[...f.steps,f.entry].some(p=>Math.abs(p[0]-i)+Math.abs(p[1]-k)<2)||a&&[...a.hole,a.exit,a.top].some(p=>p[0]===i&&p[1]===k)||!isOp(get(s.x,e.Y,s.z)))ok=false;for(let r=1;r<e.H;r++)if(get(s.x,e.Y+r,s.z))ok=false;for(let d=0;d<4;d++)if(kindAt(s.x+DV[d][0],e.Y+1,s.z+DV[d][1])==='ladder')ok=false;for(let d=0;d<4;d++)if((doors.has(e.o*4+d)||forced.has(e.o*4+d))&&(()=>{const p=at(e,d,e.M,-1);return Math.abs(p[0]-s.x)+Math.abs(p[1]-s.z)<2})())ok=false}
        if(!ok)continue;for(let y=q.Y+q.H;y<s.y;y++)if(!get(s.x,y,s.z))set(s.x,y,s.z,stack,q.o);for(const e of col)for(let r=e===last?1:0;r<e.H;r++)set(s.x,e.Y+r,s.z,r===1&&e===last?B('campfire',{facing:'north',lit:'true',signal_fire:'false'}):stack,e.o);set(s.x,last.Y,s.z,stack,last.o);last.fire=true}}
  }
  // ---- gardens that belong to a house: a fence with a gate, a path to the door, and what the people there like
  function gardens(){
    const FEN=['spruce_fence','oak_leaves','dark_oak_fence','acacia_fence','birch_fence','iron_bars','spruce_fence','iron_bars','cobblestone_wall','birch_fence','nether_brick_fence','end_stone_brick_wall'],GATE={spruce_fence:'spruce',dark_oak_fence:'dark_oak',acacia_fence:'acacia',birch_fence:'birch'},WALKS=['gravel','smooth_stone','stone','smooth_sandstone','gravel','polished_andesite','gravel','polished_andesite','cobblestone','gravel','polished_blackstone_bricks','end_stone_bricks'];
    const POOL=[['veg','flowers','shed','wash','tree','patio'],['patio','hedge','pond','tree'],['zen','pond','tree'],['cactus','patio','veg','pond'],['wash','veg','flowers','patio'],['neon','patio'],['veg','shed','tree','wash'],['steam','veg','shed','patio'],['shed','veg','patio'],['flowers','pond','tree','patio'],['wart'],['endr']];
    for(const q of rooms)for(const d of q.f.y){if(!q.g||nb(q,d)!==0)continue;const step=d&1?[0,1]:[1,0],near1=(e,s)=>{const r=byKey.get(`${e.l}:${e.x+step[0]*s},${e.y},${e.z+step[1]*s}`);return r&&r.c===e.c&&r.g&&r.f.y.has(d)&&nb(r,d)===0?r:null};if(near1(q,-1))continue;const row=[q];for(let e=q;(e=near1(e,1))&&row.length<12;)row.push(e);
      const{S,Y,o,m}=q,t=m.t,W=row.length*S,E0=W<10?(S<7?3:2):0,A0=-E0,A1=W-1+E0,D=S+2,f=opp(d),plus=d&1?2:1,minus=d&1?0:3,V=new Map();let good=0;
      for(let a=A0;a<=A1;a++)for(let k=1;k<=D;k++){const[x,z]=at(q,d,a,k),key=x+','+z,h=inWorld(x,z)?ht(x,z):-99;if(h<0||wet(x,z)||surf.has(key)||town.paths.has(key)||town.lines.has(key)||town.banks.has(key)||(town.rock.get(key)||0)>0||Math.abs(h-Y)>2||cellAt(x,h,z)||cellAt(x,h-1,z)||cellAt(x,h+2,z))continue;good++;V.set(a+','+k,[x,h,z])}
      if(good<(A1-A0+1)*D*.6)continue;row.forEach(e=>{(e.yards=e.yards||new Set()).add(d)});
      const c=(a,k)=>V.get(a+','+k),put=(a,k,r,id)=>{const p=c(a,k);if(!p||get(p[0],p[1]+r,p[2])||cellAt(p[0],p[1]+r,p[2]))return false;set(p[0],p[1]+r,p[2],id,o);return true},soil=(a,k,n)=>{const p=c(a,k);if(p&&!get(p[0],p[1],p[2]))set(p[0],p[1]-1,p[2],typeof n==='string'?B(n):n,GR)},flat=(a,k)=>{const p=c(a,k);return!!p&&p[1]===Y&&!get(p[0],Y,p[2])},R=(a,k,s)=>rnd(q.X+a,k*7+d,q.Z,s);
      const dr=row.findIndex(e=>doors.has(e.o*4+d)),g=(dr<0?row.length>>1:dr)*S+(S>>1),lamp=B(t===10?'soul_lantern':'lantern',{hanging:'false'}),fen=B(m.castle?'stone_brick_wall':FEN[t],FEN[t]==='oak_leaves'&&!m.castle?{persistent:'true'}:{}),gw=m.castle?'':GATE[FEN[t]];
      for(let a=A0;a<=A1;a++)for(let k=1;k<=D;k++){if(a!==A0&&a!==A1&&k!==D&&!(k===1&&(a<0||a>=W)))continue;if(a===g&&k===D){if(gw)put(a,k,0,B(gw+'_fence_gate',{facing:DIRN[d],open:'false',in_wall:'false',powered:'false'}));continue}const gp=k===D&&Math.abs(a-g)===1,po=gp&&t===1&&!m.castle?B('smooth_quartz'):fen;put(a,k,0,po);if(gp&&put(a,k,1,po))put(a,k,2,lamp)}
      for(let k=1;k<=D;k++){soil(g,k,WALKS[t]);if(k===D){const[x,z]=at(q,d,g,D+1),h=ht(x,z);if(inWorld(x,z)&&Math.abs(h-Y)<2&&!wet(x,z)&&!town.paths.has(x+','+z)&&!cellAt(x,h-1,z)&&!surf.has(x+','+z)&&!get(x,h,z))set(x,h-1,z,B(WALKS[t]),GR)}}
      const parts=[];for(const[a0,a1]of[[A0+1,g-2],[g+2,A1-1]]){let s=a0;while(a1-s>=1){const left=a1-s+1,w=left>9?5:left;parts.push([s,s+w-1]);s+=w+1}}const pool=POOL[t],start=Math.floor(rnd(q.X,d,q.Z,861)*pool.length);
      parts.forEach(([a0,a1],n)=>{const w=a1-a0+1,k0=2,k1=D-2,am=a0+a1>>1,km=k0+k1>>1;let kind=pool[(start+n)%pool.length];if(kind==='shed'&&(w<4||k1-k0<3))kind='veg';if(kind==='tree'&&w<3)kind='flowers';if(kind==='veg'&&w<2)kind='flowers';
        const FLW=(a,k)=>B(PLANTS[1+Math.floor(R(a,k,862)*4.99)]);
        if(kind==='veg'){const crop=['wheat','carrots','potatoes'];for(let a=a0;a<=a1;a++)for(let k=k0;k<=k1;k++){if(!flat(a,k))continue;const water=a===am&&k===km&&[[1,0],[-1,0],[0,1],[0,-1]].every(([u,v])=>flat(a+u,k+v)||(()=>{const p=c(a+u,k+v);return p&&p[1]>=Y})());const p=c(a,k);if(water){set(p[0],Y-1,p[2],B('water'),GR);if(Y>-YB+2&&!get(p[0],Y-2,p[2]))set(p[0],Y-2,p[2],B('dirt'),GR);continue}set(p[0],Y-1,p[2],B('farmland',{moisture:'7'}),GR);set(p[0],Y,p[2],B(crop[(a-a0>>(w>4?1:0))%3],{age:'7'}),o)}put(a0,k0-(a0<0?0:1),0,B('composter',{level:'0'}))}
        else if(kind==='flowers'){for(let a=a0;a<=a1;a++)for(let k=k0;k<=k1;k++){const e=R(a,k,863);if(e<.55)put(a,k,0,FLW(a>>1,k>>1));else if(e<.68)put(a,k,0,B('fern'))}put(am,D-1,0,LEAF());if(w>2)put(a0,D-1,0,LEAF())}
        else if(kind==='shed'){const s=a0>g?a1-2:a0,pl=B(m.castle?'spruce_planks':m.trim&&FULL[m.trim]||'spruce_planks'),rf=m.castle?'spruce':m.roof||'spruce';let ok=true;for(let a=s;a<s+3;a++)for(let k=k1-1;k<=k1+1;k++)if(!flat(a,k))ok=false;if(ok){for(let a=s;a<s+3;a++)for(let k=k1-1;k<=k1+1;k++)for(let r=0;r<3;r++){const mid=a===s+1&&k===k1;if(mid||a===s+1&&k===k1-1&&r<2)continue;put(a,k,r,(a!==s+1&&k!==k1)?log('spruce_log'):pl)}
            for(let k=k1-2;k<=k1+1;k++){const r=k<k1?k-k1+4:3;for(let a=s-1;a<=s+3;a++)if(c(a,k))put(a,k,k===k1-2?2:k===k1-1?3:k===k1?4:3,k===k1?slab(rf):stairs(rf,k<k1?d:f))}put(s+1,k1,0,B('barrel',{facing:'up',open:'false'}))}for(let a=a0;a<=a1;a++)for(let k=k0;k<k1-1;k++)if(R(a,k,864)<.12)put(a,k,0,FLW(a,k));else if(k===k0&&R(a,k,865)<.25)put(a,k,0,B('hay_block',{axis:'y'}))}
        else if(kind==='wash'){const a2=Math.min(a1,a0+5);if(flat(a0,km)&&flat(a2,km)&&a2-a0>1){const F=B(FEN[t]==='iron_bars'?'iron_bars':'spruce_fence');for(let a=a0;a<=a2;a++){if(!flat(a,km))continue;if(a===a0||a===a2){put(a,km,0,F);put(a,km,1,F)}put(a,km,2,F);if(a>a0&&a<a2&&R(a,1,866)<.85)put(a,km,1,B(['white','light_blue','white','red','yellow'][Math.floor(R(a,2,866)*5)]+'_wool'))}}put(a0,1,0,B('barrel',{facing:'up',open:'false'}));for(let a=a0;a<=a1;a++)for(let k=k0;k<=k1;k++)if(k!==km&&R(a,k,864)<.12)put(a,k,0,FLW(a,k))}
        else if(kind==='tree'){const p=c(am,km);let ok=p&&!get(...p);if(ok)for(let a=-2;a<3;a++)for(let k=-2;k<3;k++)for(const e of[2,4,6])if(cellAt(p[0]+a,p[1]+e,p[2]+k))ok=false;if(ok){buildDeco({k:'tree',x:p[0],y:0,z:p[2],g:1,s:0,r:0,th:t===2||t===9?t:0},o);skin(0)}else put(am,km,0,LEAF());for(let a=a0;a<=a1;a++)for(let k=k0;k<=k1;k++)if(R(a,k,864)<.16)put(a,k,0,FLW(a,k));put(a0,D-1,0,stairs(FULL[m.trim]?m.trim:'spruce',f))}
        else if(kind==='pond'){for(let a=a0;a<=a1;a++)for(let k=k0;k<=k1;k++){const e=Math.hypot((a-(a0+a1)/2)/(w/2),(k-(k0+k1)/2)/((k1-k0+1)/2));if(e<.8&&[[0,0],[1,0],[-1,0],[0,1],[0,-1]].every(([u,v])=>{const p=c(a+u,k+v);return p&&p[1]>=Y})&&flat(a,k)){const p=c(a,k);set(p[0],Y-1,p[2],B('water'),GR);set(p[0],Y-2,p[2],B('clay'),GR);if(R(a,k,867)<.3)put(a,k,0,B('lily_pad'))}else if(e<1.3){if(R(a,k,868)<.45)soil(a,k,'stone');else if(R(a,k,864)<.3)put(a,k,0,R(a,k,869)<.5?B('fern'):LEAF(t===2?'cherry':''))}}}
        else if(kind==='patio'){for(let a=a0;a<=a1;a++)for(let k=1;k<=k1;k++)soil(a,k,t===1?'smooth_quartz':t===3?'smooth_sandstone':t===5||t===7?'polished_andesite':(a+k)&1?'stone_bricks':'cobblestone');put(am,km,0,B(t===1||t===5||t===7?'iron_bars':'spruce_fence'));put(am,km,1,B((t===1?'white':t===5?'purple':t===3?'orange':'red')+'_carpet'));const ch=t===1?'quartz':t===5?'polished_blackstone_brick':t===3?'acacia':'spruce';if(am-1>=a0)put(am-1,km,0,stairs(ch,minus));if(am+1<=a1)put(am+1,km,0,stairs(ch,plus));if(w>3){put(a0,k1,0,B('barrel',{facing:'up',open:'false'}));put(a1,k1,0,t===5?LEAF():B('potted_poppy'))}}
        else if(kind==='zen'){for(let a=a0;a<=a1;a++)for(let k=k0;k<=k1;k++){const e=Math.hypot(a-am,k-km);if(e<1.2&&R(a,k,870)<.75){soil(a,k,'moss_block');put(a,k,0,B(R(a,k,871)<.5?'stone':'andesite'))}else if(e<2.1)soil(a,k,'moss_block');else soil(a,k,(k&1)?'gravel':'sand')}for(let r=0;r<4;r++)put(a0,k1,r,B('bamboo',{age:'1',leaves:r>1?'large':'none',stage:'0'}));put(a1,k0,0,LEAF('cherry'))}
        else if(kind==='cactus'){for(let a=a0;a<=a1;a++)for(let k=k0;k<=k1;k++){soil(a,k,'smooth_sandstone');const e=R(a,k,872);if((a+k)%2===0&&e<.5)put(a,k,0,B(['potted_cactus','potted_cactus','potted_azure_bluet','potted_dandelion'][Math.floor(e*8)]));}}
        else if(kind==='hedge'){for(let a=a0;a<=a1;a++)for(const k of[k0,k1]){put(a,k,0,B('smooth_quartz'));put(a,k,1,LEAF())}for(let a=a0;a<=a1;a++)for(let k=k0+1;k<k1;k++)if((a+k)%3===0)put(a,k,0,FLW(a,0))}
        else if(kind==='neon'){for(let a=a0;a<=a1;a++)for(let k=k0;k<=k1;k++){soil(a,k,'polished_andesite');if(k===km&&(a-a0)%2===0){put(a,k,0,B('gray_concrete'));put(a,k,1,LEAF())}}put(a0,k1,0,B('sea_lantern'));put(a1,k0,0,B('sea_lantern'))}
        else if(kind==='steam'){for(let a=a0;a<=a1;a++)for(let k=k0;k<=k1;k++)soil(a,k,'polished_andesite');for(let r=0;r<3;r++)for(let a=am;a<=Math.min(a1,am+1);a++)for(let k=km;k<km+2;k++)put(a,k,r,B(r===1?'waxed_oxidized_cut_copper':'waxed_cut_copper'));put(am,km,3,B('lightning_rod',{facing:'up'}));put(a0,k0,0,B('barrel',{facing:'up',open:'false'}))}
        else if(kind==='wart'){for(let a=a0;a<=a1;a++)for(let k=k0;k<=k1;k++){if(!c(a,k)||get(...c(a,k)))continue;soil(a,k,a%2?'soul_sand':'netherrack');if(a%2)put(a,k,0,B('nether_wart',{age:'3'}))}}
        else if(kind==='endr'){for(let a=a0;a<=a1;a++)for(let k=k0;k<=k1;k++)soil(a,k,'end_stone');put(am,km,0,B('purpur_block'));put(am,km,1,B('end_rod',{facing:'up'}));put(a0,k1,0,B('purpur_block'));put(a1,k0,0,B('potted_allium'))}
      })}
  }
  // ---- tunnels: where a street runs under a hill it gets walls, a ceiling and a gate of stone
  function tunnels(){
    if(!town.rock.size)return;const RD=k=>{const t=town.paths.get(k);return!!t&&t%100>10&&t%100<15};
    for(const[k]of paths){const v=town.rock.get(k)||0;if(v<=0||!RD(k))continue;const[x,z]=num(k),h=ht(x,z),lo=v%100;if(!inWorld(x,z)||lo-h>9)continue;if(!cellAt(x,lo,z)&&get(x,lo,z))set(x,lo,z,mix(SB,x,lo,z),GR);
      for(let d=0;d<4;d++){const X=x+DV[d][0],Z=z+DV[d][1],n=X+','+Z,r=town.rock.get(n)||0;if(!inWorld(X,Z))continue;if(RD(n)&&r<=0&&Math.abs(ht(X,Z)-h)<2){over(X,lo,Z,stairs('stone_brick',opp(d),'top'),GR);for(let y=lo+1;y<lo+3;y++)if(get(x,y,z)&&!cellAt(x,y,z))set(x,y,z,mix(SB,x,y,z),GR)}
        else if(!RD(n)&&(r<=0?ht(X,Z)>h:true))for(let y=h;y<=lo;y++)if(!cellAt(X,y,Z)&&(r<=0?y<ht(X,Z):y>=r%100))set(X,y,Z,mix(SB,X,y,Z),GR)}
      if((x+z*3)%7===0&&DV.some(([a,b])=>!RD((x+a)+','+(z+b))&&get(x+a,h+3,z+b)&&(town.rock.get((x+a)+','+(z+b))||0)<=0))add(x,lo-1,z,B('lantern',{hanging:'true'}),GR)}
  }
  function roadSign(it,o){ // a post with the name of the street on both sides
    const {x,z,r}=it,y=standAt(x,z),wd=SIGNWOOD[it.th||0],d=(r+2)&3;over(x,y,z,B('cobblestone_wall'),o);over(x,y+1,z,B('dark_oak_fence'),o);over(x,y+2,z,B('dark_oak_planks'),o);over(x,y+3,z,B('lantern',{hanging:'false'}),o);
    skin(0);for(const e of[d,opp(d)])over(x+DV[e][0],y+2,z+DV[e][1],B(wd+'_wall_sign',{facing:DIRN[e]}),o);
  }
  // a study whose floor slides open over a flight of stairs. Two pairs of sticky pistons hold it shut while the lever is up
  function hiddenStairs(h,{away,raw,gable,jit}){
    const {p,F,s,x,y,z,r,o}=h,EA=DIRN[F(1)],WE=DIRN[F(3)],J=-2,P1=(i,q,j,id)=>p(i,q,j+J,id),A1=(i,q,j,id)=>away(i,q,j+J,id),c=(i,q,j)=>{const[a,b]=spot(x,z,r,i,j+J);return[a,y+q,b]},S1=B('stone_bricks'),W=(i,q,j)=>B(jit(i,q,j)<.75?'stone_bricks':jit(i,q+9,j)<.5?'cracked_stone_bricks':'mossy_stone_bricks'),PL=B('spruce_planks'),LG=log('spruce_log'),BS=B('bookshelf'),D=[5,7,9][s],L=3;
    for(let i=-4;i<=5;i++)for(let j=-D-1;j<=8;j++){if(j>=-2)for(let q=0;q<11;q++)P1(i,q,j,0);for(let q=-5;q<0;q++)P1(i,q,j,q===-1&&j>=-2?(i>-2&&i<3?PL:B('cobblestone')):q===-1&&j<-2?B('grass_block'):S1)}
    // the house: walls three blocks deep, with shelves on the inside
    for(let j=-2;j<=8;j++)for(let i=-4;i<=5;i++){const side=i<=-2||i>=3,end=j===-2||j===8,out=i===-4||i===5||end;if(!side&&!end)continue;for(let q=0;q<4;q++)P1(i,q,j,out?((i===-4||i===5)&&(end||j===3)?LG:q===0?B('cobblestone'):PL):(i===-2||i===3)&&q<3?BS:PL)}
    for(let i=-4;i<=5;i++)for(let j=-2;j<=8;j++)P1(i,4,j,B('dark_oak_planks'));gable(-4,5,-2+J,8+J,5);for(const i of[0,1])for(const q of[0,1])A1(i,q,8,B('spruce_door',{facing:'north',half:q?'upper':'lower',hinge:i?'right':'left',open:'false'}));for(const i of[-2,3])for(const q of[1,2])P1(i,q,8,B('glass_pane'));for(const q of[1,2])P1(0,q,-2,B('glass_pane')),P1(1,q,-2,B('glass_pane'));
    // the floor that opens, and the stairs under it
    for(let j=0;j<L;j++){for(let i=0;i<2;i++){P1(i,-1,j,PL);for(let q=-2;q>=-4;q--)P1(i,q,j,0);const t=-2-(L-1-j);A1(i,t,j,stairs('stone_brick',2));for(let q=t-1;q>=-4;q--)P1(i,q,j,S1)}P1(-2,-1,j,PISTON(EA,true));P1(-1,-1,j,HEAD(EA));P1(3,-1,j,PISTON(WE,true));P1(2,-1,j,HEAD(WE))}
    const dust=[];for(const i of[-3,4]){for(let j=0;j<=L;j++)dust.push(c(i,0,j));P1(i,0,L+1,0);dust.push(c(i,-1,L+1));P1(i,-1,L+2,0);dust.push(c(i,-2,L+2));dust.push(c(i,-2,L+3))}for(let i=-2;i<=3;i++)dust.push(c(i,-2,L+3));for(const[a,b,d]of dust)over(a,b,d,0,o);wiring(dust,[c(-1,-2,L+3)],o);P1(-1,0,L+3,B('lever',{face:'floor',facing:DIRN[F(0)],powered:'true'}));
    // the room below
    for(let i=-1;i<=2;i++)for(let j=-D;j<0;j++){for(let q=-4;q<=-2;q++)P1(i,q,j,0);P1(i,-5,j,B((i+j)&1?'polished_andesite':'stone_bricks'))}for(let j=-D-1;j<0;j++)for(const i of[-2,3])for(let q=-4;q<=-2;q++)P1(i,q,j,W(i,q,j));for(let i=-1;i<=2;i++)for(let q=-4;q<=-2;q++)P1(i,q,-D-1,W(i,q,-D-1));
    A1(-1,-4,-D,B('chest',{facing:'south',type:'single'}));P1(2,-4,-D,B('barrel',{facing:'up',open:'false'}));P1(2,-3,-D,B('lantern',{hanging:'false'}));A1(0,-4,-D,B('red_bed',{facing:'north',part:'head'}));A1(0,-4,-D+1,B('red_bed',{facing:'north',part:'foot'}));P1(-1,-4,-1,BS);P1(-1,-3,-1,BS);P1(-1,-2,-1,B('lantern',{hanging:'true'}));P1(2,-4,-2,B('crafting_table'));A1(2,-4,-3,B('furnace',{facing:'west',lit:'false'}));
    P1(2,0,6,B('dark_oak_fence'));P1(2,1,6,B('red_carpet'));A1(2,0,5,stairs('dark_oak',0));for(const j of[1,6])P1(j===1?0:1,3,j,B('lantern',{hanging:'true'}));P1(-1,0,-1,B('potted_poppy'));P1(2,0,-1,B('barrel',{facing:'up',open:'false'}));
  }
  // rails that wind round a tower: carts climb it on powered rails, each on its own block of redstone
  function cartTower(h,{away,raw,foot}){
    const {p,F,s,x,z,o}=h,N=[2,4,6][s],A=3,cor=[[-A,A],[A,A],[A,-A],[-A,-A]],D4=[[1,0],[0,-1],[-1,0],[0,1]],BR=B('bricks'),AN=B('polished_andesite'),PL=B('spruce_planks'),FE=B('spruce_fence'),LG=log('spruce_log'),T=5*N;foot(-A-1,-A-1,A+1,A+1,B('cobblestone'));
    for(let i=-A-1;i<=A+1;i++)for(let j=-A-1;j<=A+1;j++)for(let q=0;q<T+9;q++)p(i,q,j,0);
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const e=Math.max(Math.abs(i),Math.abs(j))===2,k=Math.abs(i)===2&&Math.abs(j)===2;for(let q=0;q<T+4;q++)if(e)p(i,q,j,k?LG:q%5===0?AN:q%5===3&&(!i||!j)?B('glass_pane'):BR);if(!e){p(i,-1,j,AN)}}
    const last=D4[(N-1)%4],end=cor[N%4],q0=[0,0];
    // the ladder inside, with a door at the foot and one at the top
    for(let q=0;q<T;q++){away(0,q,-1,B('ladder',{facing:'south'}))}for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(j>-1||i)p(i,T-1,j,PL);p(0,2,1,B('lantern',{hanging:'true'}));p(0,3,1,B('spruce_fence'));for(let i=-1;i<2;i++)p(i,3,1,PL);
    const cells=[];for(let e=3;e>0;e--)cells.push([-A-e,A,0]);cells.push([-A,A,0]);let hgt=0,cx=-A,cz=A;for(let k=0;k<N;k++){const[a,b]=D4[k%4];for(let e=1;e<=2*A;e++){cx+=a;cz+=b;cells.push([cx,cz,hgt]);if(e<2*A)hgt++;}}for(let e=1;e<4;e++)cells.push([cx+last[0]*e,cz+last[1]*e,hgt]);
    const nm=(a,b)=>DIRN[F(a>0?1:a<0?3:b>0?2:0)],pair=(e,f)=>['north','south'].includes(e)?e+'_'+f:f+'_'+e;
    cells.forEach(([i,j,q],n)=>{const u=cells[n-1],v=cells[n+1],du=u?nm(u[0]-i,u[1]-j):nm(i-v[0],j-v[1]),dv=v?nm(v[0]-i,v[1]-j):nm(i-u[0],j-u[1]);let shape;const turn=du!==DIRN[opp(DIRN.indexOf(dv))];if(turn)shape=pair(du,dv);else if(v&&v[2]>q)shape='ascending_'+dv;else shape=dv==='north'||dv==='south'?'north_south':'east_west';
      const pw=!turn&&n>1&&n<cells.length-1&&(n%2===0||n===4);const ground=q===0&&(n<4),bed=pw?B('redstone_block'):ground?null:B('dark_oak_planks');if(bed)raw(i,q-1,j,bed);else foot(i,j,i,j,B('cobblestone'));raw(i,q,j,pw?B('powered_rail',{shape,powered:'true'}):B('rail',{shape}));
      if(!ground&&q>1&&(turn||n>=cells.length-3)){const[a,b]=[Math.sign(i),Math.sign(j)];if(turn)for(const[g,l]of[[i-a,j],[i,j-b]])p(g,q-3,l,B('dark_oak_fence'));p(i,q-2,j,PL)}});
    // the landing at the top
    const[lx,lz]=last,[sx,sz]=[-Math.sign(end[0])*(lx?0:1),-Math.sign(end[1])*(lz?0:1)];for(let e=0;e<4;e++)for(let w=1;w<3;w++){const i=end[0]+lx*e+sx*w,j=end[1]+lz*e+sz*w;if(Math.max(Math.abs(i),Math.abs(j))<3)continue;p(i,T-1,j,PL);if(w===2&&e)p(i,T,j,FE)}
    {const[X,Z]=[end[0]+lx*3,end[1]+lz*3];for(let q=T-2;q>=0;q--){const[a,b]=spot(x,z,h.r,X,Z);if(!cellAt(a,h.y+q,b))p(X,q,Z,q%6===5?LG:FE)}p(X+sx*2,T+1,Z+sz*2,B('lantern',{hanging:'false'}))}
    // doors: one on the side away from the rails at the foot, one on to the landing
    for(const q of[0,1]){away(-2,q,0,B('spruce_door',{facing:'east',half:q?'upper':'lower',hinge:'left',open:'false'}))}p(-2,2,0,BR);
    {const dx=end[0]>0?2:-2,dz=end[1]>0?2:-2,[i,j]=lx?[0,dz]:[dx,0],f=lx?(dz>0?0:2):(dx>0?3:1);for(const q of[0,1])away(i,T+q,j,B('spruce_door',{facing:DIRN[f],half:q?'upper':'lower',hinge:'left',open:'false'}));p(i,T+2,j,BR);const[a,b]=[i*1.5,j*1.5];p(a,T-1,b,PL);if(kindAt(...(([m,n])=>[m,h.y+T,n])(spot(x,z,h.r,a,b)))==='fence')p(a,T,b,0)}
    for(let q=0;q<4;q++){const w=3-q;for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++)if(Math.max(Math.abs(i),Math.abs(j))===w){if(!w)p(0,T+4+q,0,B('dark_oak_planks'));else away(i,T+4+q,j,stairs('dark_oak',Math.abs(i)>=Math.abs(j)?(i>0?3:1):j>0?0:2))}if(q<3)for(let i=-w+1;i<w;i++)for(let j=-w+1;j<w;j++)if(q===0)p(i,T+4,j,PL)}p(0,T+8,0,FE);p(0,T+3,0,B('lantern',{hanging:'true'}));p(0,T+4,0,B('dark_oak_planks'));
  }
  // ---- staircases: up along one wall, round a corner and along the next, with an opening in the floor above
  function flight(q,cn,flip){ // cells counted from the corner cn; flip swaps the two walls
    const {S,H}=q,n=H-2,hiX=cn===1||cn===2,hiZ=cn>1,w=(u,v)=>{const a=1+u,b=1+v,[i,k]=flip?[b,a]:[a,b];return[hiX?S-1-i:i,hiZ?S-1-k:k]};
    const steps=[];for(let h=1;h<=n;h++)steps.push([...w(0,n-h+1),h,1]);steps.push([...w(0,0),n,0],[...w(1,0),n+1,2],[...w(2,0),n+2,2]);
    return{steps,entry:w(0,n+1),exit:w(3,0),hole:[w(0,2),w(0,1),w(0,0),w(1,0)],rail:[w(1,1),w(1,2)],wall:flip?(hiZ?2:0):(hiX?1:3),wall2:flip?(hiX?1:3):(hiZ?2:0)};
  }
  function planFlights(){
    for(const g of [...groups].sort((a,b)=>a[0].Y-b[0].Y)){
      const c=g[0].c;let best=null;if(g[0].S<7)continue;
      for(const q of g){if(q.pass||q.up!==c||q.f.round||byKey.get(q.l+':'+q.x+','+(q.y+1)+','+q.z)?.f.round)continue;const low=arrivals.get(q.key),used=low?new Set([...low.hole,low.exit,...low.rail,low.top].map(String)):null;
        for(let cn=0;cn<4;cn++)for(const flip of[false,true]){const f=flight(q,cn,flip);if(nb(q,f.wall)===c||nb(q,f.wall,1)===c)continue;
          if(used&&[...f.steps.map(s=>[s[0],s[1]]),f.entry].some(p=>used.has(p+'')))continue;
          let ok=true;for(const[i,k,h]of f.steps.slice(0,q.H-2)){const x=q.X+i+DV[f.wall][0],z=q.Z+k+DV[f.wall][1];if(h<3&&['door','air','stairs'].includes(kindAt(x,q.Y+1,z)))ok=false}{const[x,z]=at(q,f.wall,q.M,0);if(['door','air','stairs'].includes(kindAt(x,q.Y+q.H+1,z)))ok=false}if(!ok)continue;
          const sc=(nb(q,f.wall2)===c?0:4)+(low?1:0)+rnd(q.X+cn,q.Y,q.Z+(flip?1:0),411);if(!best||sc>best[0])best=[sc,q,f]}}
      if(best){const[,q,f]=best,up=byKey.get(q.l+':'+q.x+','+(q.y+1)+','+q.z);flights.set(q.key,f);f.top=f.steps[f.steps.length-1].slice(0,2);if(up)arrivals.set(up.key,f)}
    }
  }
  function buildFlight(q,f){
    const [wd,fence]=q.m.castle?['stone_brick','cobblestone_wall']:FLIGHT[q.m.t]||FLIGHT[0],up=byKey.get(q.l+':'+q.x+','+(q.y+1)+','+q.z),Y=q.Y;
    for(const[i,k]of f.hole)set(q.X+i,Y+q.H,q.Z+k,0,up.o);
    f.steps.forEach(([i,k,h,t],n)=>{const x=q.X+i,z=q.Z+k,o=h===q.H?up.o:q.o,to=f.steps[n+1]||[f.exit[0],f.exit[1]],a=to[0]-i,b=to[1]-k;set(x,Y+h,z,t?stairs(wd,a>0?1:a<0?3:b>0?2:0):B(FULL[wd]),o)});
    for(const[i,k]of f.rail)if(kindAt(q.X+i,Y+q.H+1,q.Z+k)==='air')set(q.X+i,Y+q.H+1,q.Z+k,B(fence),up.o);
  }
  // ---- furniture: every room gets a job, and each quarter of it a piece that suits the theme
  function interiors(){
    const PAL=[
      {wood:'spruce',fence:'spruce_fence',rug:['red','green','brown'],bed:['red','green','white'],top:'dark_oak_slab',box:'barrel',stone:'bricks',plant:['potted_poppy','potted_dandelion']},
      {wood:'quartz',fence:'iron_bars',rug:['light_gray','white','gray'],bed:['white','light_gray','light_blue'],top:'smooth_quartz_slab',box:'smooth_quartz',stone:'smooth_quartz',plant:['potted_cactus','potted_azure_bluet']},
      {wood:'spruce',fence:'dark_oak_fence',rug:['green','lime','white'],bed:['white','red','pink'],top:'dark_oak_slab',box:'bamboo_planks',stone:'stone_bricks',plant:['potted_allium','potted_azure_bluet']},
      {wood:'acacia',fence:'acacia_fence',rug:['orange','red','cyan'],bed:['orange','cyan','yellow'],top:'acacia_slab',box:'barrel',stone:'smooth_sandstone',plant:['potted_cactus','potted_cactus']},
      {wood:'birch',fence:'birch_fence',rug:['light_blue','white','yellow'],bed:['light_blue','yellow','white'],top:'birch_slab',box:'barrel',stone:'bricks',plant:['potted_oxeye_daisy','potted_allium']},
      {wood:'polished_blackstone_brick',fence:'iron_bars',rug:['purple','black','magenta'],bed:['black','purple','cyan'],top:'polished_blackstone_brick_slab',box:'gray_concrete',stone:'black_concrete',plant:['potted_cactus','potted_allium']},
      {wood:'spruce',fence:'spruce_fence',rug:['light_blue','white','gray'],bed:['light_blue','white','blue'],top:'dark_oak_slab',box:'barrel',stone:'cobblestone',plant:['potted_azure_bluet','potted_poppy']},
      {wood:'dark_oak',fence:'iron_bars',rug:['brown','orange','red'],bed:['brown','orange','red'],top:'waxed_cut_copper_slab',box:'barrel',stone:'bricks',plant:['potted_cactus','potted_dandelion']},
      {wood:'dark_oak',fence:'dark_oak_fence',rug:['red','orange','black'],bed:['red','orange','gray'],top:'polished_blackstone_brick_slab',box:'barrel',stone:'deepslate_tiles',plant:['potted_dandelion','potted_dandelion']},
      {wood:'birch',fence:'birch_fence',rug:['cyan','lime','purple'],bed:['cyan','lime','purple'],top:'birch_slab',box:'bookshelf',stone:'smooth_quartz',plant:['potted_allium','potted_azure_bluet']},
      {wood:'crimson',fence:'nether_brick_fence',rug:['red','black','orange'],bed:['red','black','orange'],top:'nether_brick_slab',box:'barrel',stone:'nether_bricks',plant:['potted_cactus','potted_poppy']},
      {wood:'purpur',fence:'birch_fence',rug:['magenta','purple','white'],bed:['magenta','purple','black'],top:'purpur_slab',box:'barrel',stone:'end_stone_bricks',plant:['potted_allium','potted_allium']}];
    const hoard=new Set(), house=new Map(), seat=new Set(); // one throne per castle, one colour scheme per building
    for(const g of groups){const a=g[0],ax=g.reduce((s,q)=>s+q.x,0)/g.length,az=g.reduce((s,q)=>s+q.z,0)/g.length,h=g.filter(q=>q.g&&q.m.castle&&[0,1,2,3].every(d=>nb(q,d)===q.c)).sort((u,v)=>Math.hypot(u.x-ax,u.z-az)-Math.hypot(v.x-ax,v.z-az))[0];if(h)seat.add(h);for(const q of g)house.set(q,rnd(a.X,a.Y,a.Z,189))}
    const edge=[]; // rooms on the border of a partial rebuild keep the furniture they had
    for(const q of rooms){
      if(part&&q.furn&&!(kept(q.X,q.Z)&&kept(q.X+q.S-1,q.Z+q.S-1)))edge.push([q,q.furn,q.stuck,q.look]);
      q.furn=[];q.stuck=[];
      if(q.pass)continue;
      const {S,H,M,m,X,Y,Z,o,c}=q,t=m.t,pal=PAL[t],pick=(a,k)=>a[Math.floor(rnd(X,Y,Z,k)*a.length)%a.length],scheme=(a,k)=>a[Math.floor(house.get(q)*997+k)%a.length],spec=roomSpec(town.rooms.get(q.key)),lay=(x,y,z,id)=>{set(x,y,z,id,o);q.furn.push(x-X,y-Y,z-Z,get(x,y,z))},stop=(i,k)=>q.stuck.push(i+','+k),inner=(i,k)=>i>0&&k>0&&i<S-1&&k<S-1,keep=new Set([M+','+M]);
      q.look={wood:pal.wood,fence:pal.fence,rug:scheme(pal.rug,0),bed:scheme(pal.bed,1),top:pal.top,stone:pal.stone,plant:pal.plant[0]};
      const path=(i,k)=>{const si=Math.sign(M-i),sk=Math.sign(M-k),K=[];for(let a=i;a!==M;a+=si)K.push([a,k]);for(let b=k;b!==M;b+=sk)K.push([M,b]);for(const[a,b]of K)keep.add(a+','+b)}; // leaves a way to the middle
      const loc=(d,a,v)=>{const[x,z]=at(q,d,a,v);return[x-X,z-Z]};
      for(let d=0;d<4;d++){if(nb(q,d)===c){path(...loc(d,M,-1));continue}for(let a=1;a<S-1;a++){const[x,z]=at(q,d,a,0),k=kindAt(x,Y+1,z);if(k==='door'||k==='air'||k==='stairs'||k==='campfire'){path(...loc(d,a,-1));path(...loc(d,a,-2));stop(...loc(d,a,-1))}}}
      for(let i=1;i<S-1;i++)for(let k=1;k<S-1;k++){const f=kindAt(X+i,Y,Z+k),b=kindAt(X+i,Y+1,Z+k);if(b==='campfire')for(const[a,c2]of DV)keep.add((i+a)+','+(k+c2));if(f==='ladder'||f==='trapdoor'||f==='air'||b==='ladder'||b==='stairs'||kindAt(X+i,Y+H-1,Z+k)==='ladder'){path(i,k);stop(i,k);if(f==='ladder'||b==='ladder')for(const[a,c2]of DV)keep.add((i+a)+','+(k+c2))}}
      {const f=flights.get(q.key),a=arrivals.get(q.key);if(f){path(...f.entry);stop(...f.entry);for(const[i,k]of f.steps){keep.add(i+','+k);stop(i,k)}}if(a){path(...a.exit);path(...a.top);stop(...a.exit);stop(...a.top);for(const[i,k]of a.hole){keep.add(i+','+k);stop(i,k)}}}
      if(q.cuts)for(const[i,k]of q.cuts){keep.add(i+','+k);stop(i,k)}
      const glassy=(x,y,z)=>DV.some(([a,b])=>{const n=REG[get(x+a,y,z+b)];return n.kind==='pane'||n.name.endsWith('_stained_glass')});
      const free=(i,k)=>inner(i,k)&&!keep.has(i+','+k)&&!get(X+i,Y+1,Z+k)&&!!get(X+i,Y,Z+k);
      if(spec&&spec.plan){ // furnished by hand: a piece that no longer fits is left out
        const no=new Set(q.stuck);for(const[i,k,l]of spec.plan)if(l.every(([a,b,r])=>inner(i+a,k+b)&&r<H-1&&!no.has((i+a)+','+(k+b))&&!get(X+i+a,Y+r,Z+k+b)&&!!get(X+i+a,Y,Z+k+b)))for(const[a,b,r,key]of l)lay(X+i+a,Y+r,Z+k+b,keyId(key));continue}
      const hall=[0,1,2,3].every(d=>nb(q,d)===c), vault=!spec&&hall&&q.up===c&&!q.g&&!hoard.has(house.get(q));
      if(vault){hoard.add(house.get(q));finds.add('Treasure hoard')}
      const throne=seat.has(q)&&!spec, upper=!q.g, castle=!!m.castle, seed=Math.floor(rnd(X,Y,Z,180)*12);
      const jobs=vault?['gold','gold','chest','gold']:throne?['rack','chest','rack','chest']:hall&&q.g?['table',rnd(X,Y,Z,191)<.3?'hearth':'table','table',rnd(X,Y,Z,192)<.4?'shelf':'table']:(t===7||t===8)&&!castle&&q.g&&rnd(X,Y,Z,193)<.7?['machine','bed','work','table']:castle?(q.g?['store','bed','rack','work']:['bed','chest','shelf','table']):!upper?(q.up===0||rnd(X,3,Z,181)<.75?(q.up===0?['bed','work','kitchen','table']:['bed','work','table','kitchen']):['work','counter','bed','store']):t===7&&rnd(X,Y,Z,193)<.6?(q.g?['machine','bed','work','kitchen']:['machine','desk','bed','shelf']):(t===1||t===5)&&q.y>1&&rnd(X,Y,Z,182)<.55?['desk','desk','shelf','sofa']:q.y>2&&rnd(X,Y,Z,183)<.4?['shelf','store','desk','chest']:['bed','shelf','bath','desk'];
      const trade0=spec?null:JOBS[q.job],WJ=spec?spec.k==='empty'?'library':ROOMKINDS[spec.k].w||'library':q.job,lowest=!byKey.has(q.l+':'+q.x+','+(q.y-1)+','+q.z);if(spec)for(let n=0;n<4;n++)jobs[n]=ROOMKINDS[spec.k].l[n]||'none';if(trade0&&!vault&&!throne){const l=(q.g||lowest)?trade0.down:trade0.up;for(let n=0;n<4;n++)jobs[n]=l[(n+(S<7&&!lowest?seed:0))%4]}
      let slept=false,worked=false;const WB={tavern:f=>B('smoker',{facing:DIRN[f],lit:'false'}),bakery:()=>B('composter',{level:'0'}),smithy:f=>B('blast_furnace',{facing:DIRN[f],lit:'false'}),library:f=>B('lectern',{facing:DIRN[f],has_book:'false',powered:'false'}),shop:()=>KEG,butcher:f=>B('smoker',{facing:DIRN[f],lit:'false'}),tailor:f=>B('loom',{facing:DIRN[f]}),bowyer:()=>B('fletching_table'),mapmaker:()=>B('cartography_table'),mason:f=>B('stonecutter',{facing:DIRN[f]}),healer:()=>B('brewing_stand',{has_bottle_0:'false',has_bottle_1:'false',has_bottle_2:'false'})};WB.school=WB.library;
      const trade=()=>{if(trade0||spec)return WB[WJ];const l=[f=>B('composter',{level:'0'}),f=>B('blast_furnace',{facing:DIRN[f],lit:'false'}),f=>B('smoker',{facing:DIRN[f],lit:'false'}),()=>B('cartography_table'),()=>B('fletching_table'),()=>B('smithing_table'),f=>B('loom',{facing:DIRN[f]}),f=>B('lectern',{facing:DIRN[f],has_book:'false',powered:'false'}),f=>B('stonecutter',{facing:DIRN[f]}),f=>B('grindstone',{face:'floor',facing:DIRN[f]})];return l[Math.floor(rnd(X,5,Z,194)*l.length)%l.length]};
      const order=[0,1,2,3];if(seed&1)order.reverse();let j=0,n=M-1;
      for(const cn of order){
        const hiX=cn===1||cn===2,hiZ=cn>1,dx=hiX?1:3,dz=hiZ?2:0,wx=nb(q,dx)!==c,wz=nb(q,dz)!==c;
        if(!wx&&!wz&&!hall)continue; const d=wx&&(!wz||(seed>>cn)&1)?dx:dz,hi=d&1?hiZ:hiX,back=d,front=opp(d),side=d&1?(hiZ?2:0):(hiX?1:3); // side: towards the corner
        const P=(u,v)=>loc(d,hi?S-2-u:1+u,-(1+v)), can=(u,v)=>free(...P(u,v)), mine=new Set();
        const put=(u,v,r,id)=>{const[i,k]=P(u,v),key=i+','+k;if(r>H-2||!inner(i,k)||(!mine.has(key)&&!free(i,k)))return false;const x=X+i,y=Y+r,z=Z+k;if(get(x,y,z)||(r>1&&(!get(x,y-1,z)&&r!==3)))return false;if(r>1&&cube(id)&&glassy(x,y,z))return false;mine.add(key);lay(x,y,z,id);return true};
        const ch=(u,v,f)=>put(u,v,1,stairs(pal.wood,f)),sl=(u,v,r=1,ty='top')=>put(u,v,r,B(pal.top,{type:ty})),table=(u,v)=>{if(put(u,v,1,B(pal.fence)))put(u,v,2,B(scheme(pal.rug,0)+'_carpet'))},box=(u,v,r=1,f='up')=>put(u,v,r,pal.box==='barrel'?B('barrel',{facing:f,open:'false'}):B(pal.box)),pot=(u,v,r)=>put(u,v,r,B(pick(pal.plant,185+u))),lamp=(u,v,r)=>put(u,v,r,t===1?B('sea_lantern'):t===5?B('pearlescent_froglight',{axis:'y'}):B('lantern',{hanging:'false'}));
        const bed=(u1,v1,u2,v2,f)=>{if(!can(u1,v1)||!can(u2,v2))return false;const b=scheme(pal.bed,1)+'_bed';put(u1,v1,1,B(b,{facing:DIRN[f],part:'head'}));put(u2,v2,1,B(b,{facing:DIRN[f],part:'foot'}));return true};
        let job=jobs[(j++)%4];
        if(job==='bed'){
          if(!(n>1&&bed(0,0,0,1,back))&&!bed(0,0,1,0,side)&&!bed(0,0,0,1,back))job='chest';
          else{if(n>2)bed(1,0,1,1,back);if(box(n>2?2:1,0))lamp(n>2?2:1,0,2)}
        }
        if(job==='bed')slept=true;
        if(job==='work'){const w=trade();if(put(0,0,1,w(front)))worked=true;if(n>1){box(1,0);if(n>2)ch(0,1,back);else pot(1,0,2)}}
        const shopwork=(u,v)=>{if(put(u,v,1,WB[WJ](front)))worked=true},wool=n=>B(['red','blue','yellow','green','white','orange'][Math.floor(rnd(X+n,Y,Z+cn,195)*6)]+'_wool');
        if(job==='oven'){put(0,0,1,B('furnace',{facing:DIRN[front],lit:'false'}));put(0,0,2,B(pal.stone));for(let r=3;r<H-1;r++)put(0,0,r,B(pal.stone));if(n>1){shopwork(1,0);put(0,1,1,B(pal.stone))}if(n>2)box(2,0)}
        else if(job==='sacks'){put(0,0,1,B('hay_block',{axis:'y'}));if(n>1){put(1,0,1,B('hay_block',{axis:'y'}));put(0,0,2,B('hay_block',{axis:'x'}));put(0,1,1,B('crafting_table'))}}
        else if(job==='forge'){shopwork(0,0);for(let r=2;r<H-1;r++)put(0,0,r,B(pal.stone));if(n>1){put(1,0,1,B('cauldron'));put(0,1,1,B(pal.stone))}}
        else if(job==='anvil'){put(0,0,1,B('smithing_table'));if(n>1){put(1,1,1,B('anvil',{facing:DIRN[side]}));box(0,1)}}
        else if(job==='grind'){put(0,0,1,B('grindstone',{face:'floor',facing:DIRN[front]}));if(n>1)put(1,0,1,B('chest',{facing:DIRN[front],type:'single'}))}
        else if(job==='read'){shopwork(n>1?1:0,n>1?1:0);if(n>1){put(0,0,1,B('bookshelf'));put(0,0,2,B('bookshelf'));put(1,0,1,B('bookshelf'))}}
        else if(job==='bench'){for(let u=0;u<n;u++){if(n>1)ch(u,0,front);sl(u,n>1?1:0)}}
        else if(job==='goods'){if(q.job==='shop'&&!worked&&(q.g||lowest)&&rnd(X,cn,Z,196)<.6)shopwork(0,0);else put(0,0,1,wool(0));pot(0,0,2);if(n>1){put(1,0,1,B('bookshelf'));put(0,1,1,wool(1));put(1,0,2,wool(2))}}
        else if(job==='smoke'){shopwork(0,0);if(n>1){put(1,0,1,B('cauldron'));put(0,1,1,B('campfire',{facing:DIRN[front],lit:'true',signal_fire:'false'}))}}
        else if(job==='loom'){shopwork(0,0);if(n>1){put(1,0,1,wool(0));ch(0,1,back)}}
        else if(job==='cloth'){put(0,0,1,wool(1));if(n>1){put(1,0,1,wool(2));put(0,0,2,wool(3));put(0,1,1,B(scheme(pal.rug,1)+'_carpet'))}if(n>2)put(2,0,1,wool(4))}
        else if(job==='bows'){shopwork(0,0);if(n>1){box(1,0);put(1,0,2,B('iron_bars'))}}
        else if(job==='target'){put(0,0,1,B('hay_block',{axis:'y'}));put(0,0,2,B('red_wool'));if(n>2)put(0,2,1,B(pal.fence))}
        else if(job==='maps'){shopwork(0,0);if(n>1){sl(1,0);pot(1,0,2);ch(0,1,back)}}
        else if(job==='saw'){shopwork(0,0);if(n>1){put(1,0,1,B('stone_bricks'));put(0,1,1,B('polished_andesite'))}}
        else if(job==='stones'){const l=['stone_bricks','bricks','polished_andesite','smooth_sandstone','polished_diorite','deepslate_tiles'];for(const[u,v,r]of n>1?[[0,0,1],[1,0,1],[0,1,1],[0,0,2]]:[[0,0,1],[0,0,2]])put(u,v,r,B(l[Math.floor(rnd(X+u,r,Z+v*3+cn,197)*l.length)]))}
        else if(job==='brew'){sl(0,0);if(n>1){shopwork(1,0);put(0,1,1,B('cauldron'))}pot(0,0,2)}
        else if(job==='herbs'){box(0,0);pot(0,0,2);if(n>1){put(1,0,1,B('grass_block'));put(1,0,2,B(PLANTS[2+(cn%4)]));put(0,1,1,B('grass_block'));put(0,1,2,B('fern'))}}
        else if(job==='kitchen'){put(0,0,1,B('furnace',{facing:DIRN[front],lit:'false'}));put(1,0,1,n>1?B('crafting_table'):B(pal.stone));put(2,0,1,B('cauldron'));if(n>1)put(0,1,1,t===1||t===5?B('smooth_quartz'):B('barrel',{facing:'up',open:'false'}));pot(0,1,2)}
        else if(job==='hearth'&&t!==1&&t!==5&&t!==3){put(0,0,1,B('campfire',{facing:DIRN[front],lit:'true',signal_fire:'false'}));for(let r=3;r<H-1;r++)put(0,0,r,B(pal.stone));if(put(1,0,1,B(pal.stone)))for(let r=2;r<H-1;r++)put(1,0,r,B(pal.stone));if(n>1)ch(0,2,front)}
        else if(job==='hearth'||job==='sofa'){for(let u=0;u<Math.max(1,n);u++)ch(u,0,back);if(n>1&&t===1){put(0,2,1,B('black_concrete'));}else if(n>1)sl(1,2);if(n===2&&t!==1)pot(0,1,1)}
        else if(job==='table'){if(n===1)table(0,0);else{const e=n>2?1:0;table(e,e);ch(e+1,e,opp(side));ch(e,e+1,front);if(e){ch(0,1,side);ch(1,0,back)}}}
        else if(job==='shelf'){for(let u=0;u<Math.max(1,n);u++)if(put(u,0,1,B('bookshelf')))for(let r=2;r<Math.min(4,H-1);r++)if(rnd(X+u,Y+r,Z+cn,187)<.8)put(u,0,r,B('bookshelf'));if(n>2)ch(0,2,side)}
        else if(job==='desk'){sl(0,0);if(t===5)put(0,0,2,B(m.neon2+'_stained_glass_pane'));else if(t===1)put(0,0,2,B('black_stained_glass_pane'));else pot(0,0,2);if(n>1){ch(0,1,front);sl(1,0)}if(n>2){sl(2,0);lamp(2,0,2)}}
        else if(job==='bath'){put(0,0,1,B('cauldron'));if(n>1){put(1,0,1,B('smooth_quartz'));pot(1,0,2);put(0,1,1,B((t===3?'cyan':'white')+'_carpet'))}}
        else if(job==='counter'){for(let u=0;u<n;u++)sl(u,n>1?1:0);for(let u=0;u<n&&n>1;u++)box(u,0,1);pot(0,n>1?1:0,2)}
        else if(job==='store'){box(0,0);box(0,0,2);box(1,0);if(n>1)box(0,1);if(n>2){put(2,0,1,B('hay_block',{axis:'y'}))}}
        else if(job==='hay'){put(0,0,1,B('hay_block',{axis:'y'}));put(0,0,2,B('hay_block',{axis:'y'}));put(1,0,1,B('hay_block',{axis:'y'}))}
        else if(job==='rack'){for(let u=0;u<n;u++){put(u,0,1,u&1?B('crafting_table'):B('iron_block'));put(u,0,2,B('iron_bars'))}}
        else if(job==='chest'){put(0,0,1,B('chest',{facing:DIRN[front],type:'single'}));if(n>1){box(1,0);lamp(1,0,2)}}
        else if(job==='machine'){put(0,0,1,B('furnace',{facing:DIRN[front],lit:'false'}));put(0,0,2,B(m.metal||'bricks'));for(let r=3;r<H-1;r++)put(0,0,r,B('lightning_rod',{facing:'up'}));put(1,0,1,B(m.alt||'polished_blackstone_bricks'));put(1,0,2,n>1?B('lightning_rod',{facing:'up'}):0);put(2,0,1,B(m.metal||'iron_block'));lamp(2,0,2);if(n>1){put(0,1,1,B('crafting_table'));put(0,2,1,B('barrel',{facing:'up',open:'false'}))}}
        else if(job==='gold'){for(let u=0;u<n;u++)for(let v=0;v<n-u;v++)for(let r=1;r<=Math.max(1,n-u-v);r++)put(u,v,r,B('gold_block'))}
      }
      if(!spec&&q.g&&!vault&&!(hall&&!castle)&&!throne){ // a villager needs a bed and a place to work on the ground floor
        const wall=(i,k)=>+(i===1||i===S-2)+(k===1||k===S-2),l=[];for(let i=1;i<S-1;i++)for(let k=1;k<S-1;k++)if(free(i,k)&&wall(i,k))l.push([i,k]);l.sort((a,b)=>wall(...b)-wall(...a));
        if(!slept&&!(trade0&&q.up===c))for(const[i,k]of l){const d=DV.findIndex(([a,b])=>free(i+a,k+b)&&wall(i+a,k+b));if(d<0)continue;const b=scheme(pal.bed,1)+'_bed',f=DIRN[opp(d)];lay(X+i,Y+1,Z+k,B(b,{facing:f,part:'head'}));lay(X+i+DV[d][0],Y+1,Z+k+DV[d][1],B(b,{facing:f,part:'foot'}));break}
        if(!worked)for(const[i,k]of l)if(free(i,k)){lay(X+i,Y+1,Z+k,trade()(i===1?1:i===S-2?3:k===1?2:0));worked=true;break}
        if(!worked&&trade0)for(let n=0;n<S*S&&!worked;n++){const i=n%S,k=(n/S)|0;if(!inner(i,k)||keep.has(i+','+k)||kindAt(X+i,Y+1,Z+k)!=='cube')continue;lay(X+i,Y+1,Z+k,trade()(i<M?1:3));worked=true} // no corner left: it takes the place of something else
      }
      if(spec&&spec.k==='enchanting'){ // the table in the middle, bookshelves two blocks away all round
        const no=new Set(q.stuck);if(!no.has(M+','+M)&&!get(X+M,Y+1,Z+M))lay(X+M,Y+1,Z+M,B('enchanting_table'));
        if(S>5){for(let a=-2;a<3;a++)for(let b=-2;b<3;b++)if(Math.max(Math.abs(a),Math.abs(b))===2&&free(M+a,M+b))for(let r=1;r<3;r++)if(!glassy(X+M+a,Y+r,Z+M+b)||r===1)lay(X+M+a,Y+r,Z+M+b,B('bookshelf'))}
        if(S===7){const corner=c=>[1,S-2].includes(c[0])&&[1,S-2].includes(c[1]),shut=q.stuck.map(e=>e.split(',').map(Number)).filter(corner);let n=0;for(let a=-2;a<3;a++)for(let b=-2;b<3;b++)if(Math.max(Math.abs(a),Math.abs(b))===2)for(let r=1;r<3;r++)if(REG[get(X+M+a,Y+r,Z+M+b)].name==='bookshelf')n++;
          for(let e=1;e<S-1&&n<15;e++)for(const[i,k]of[[e,1],[S-2,e],[e,S-2],[1,e]])if(n<15&&e!==M&&!no.has(i+','+k)&&!get(X+i,Y+1,Z+k)&&get(X+i,Y,Z+k)&&!shut.some(c=>Math.abs(c[0]-i)+Math.abs(c[1]-k)<2))for(let r=1;r<3;r++)if(!get(X+i,Y+r,Z+k)){lay(X+i,Y+r,Z+k,B('bookshelf'));n++}} // a narrow room: closer to the doors, never in front of them
        if(S<7)for(const[i,k]of[[1,1],[S-2,1],[1,S-2],[S-2,S-2]])if(free(i,k))lay(X+i,Y+1,Z+k,B('bookshelf'))}
      if(throne){ // a throne in the middle of the great keep
        finds.add('Throne room');
      }else if(hall&&q.g&&!castle)finds.add('Great hall');
      if(S>5&&!castle&&t!==1&&!(spec&&(spec.k==='empty'||spec.k==='enchanting'))||throne){const r1=S>7||hall?2:1,cl=castle?'red':scheme(pal.rug,0);for(let i=-r1;i<=r1;i++)for(let k=-r1;k<=r1;k++){const x=X+M+i,z=Z+M+k;if(inner(M+i,M+k)&&!get(x,Y+1,z)&&cube(get(x,Y,z)))lay(x,Y+1,z,B((Math.max(Math.abs(i),Math.abs(k))===r1&&r1>1?scheme(pal.rug,1):cl)+'_carpet'))}}
      if(throne){const x=X+M,z=Z+M;for(const[i,k,id]of[[0,0,stairs('quartz',0)],[-1,0,B('gold_block')],[1,0,B('gold_block')],[0,-1,B('red_wool')]])lay(x+i,Y+1,z+k,id);lay(x,Y+2,z-1,B('red_wool'));for(const i of[-1,1])lay(x+i,Y+2,z,B('lantern',{hanging:'false'}))}
    }
    for(const[q,f,k,l]of edge){q.furn=f;q.stuck=k;q.look=l}
  }
  // ---- Nordic and Steampunk pieces, and landmarks: whole buildings with one job
  function gearAt(put,R,id,hub){ // a cog wheel, drawn through put(a,b,block)
    for(let a=-R-1;a<=R+1;a++)for(let b=-R-1;b<=R+1;b++){const d=Math.hypot(a,b),ang=Math.round(Math.atan2(b,a)/(Math.PI/4)*2)/2,tooth=Number.isInteger(ang)&&d<=R+1.45&&d>R;if((d<=R+.3&&d>R-.55)||tooth||(R>1&&d<R&&(!a||!b)))put(a,b,id)}put(0,0,hub);
  }
  function airship(put,R,L,cloth,o){ // put(along, up, across, block); the keel hangs at height 0
    const cy=R+3;for(let i=-L;i<=L;i++){const r=R*Math.sqrt(Math.max(0,1-(i/(L+.6))**2));for(let j=-R;j<=R;j++)for(let k=-R;k<=R;k++){const d=Math.hypot(j,k);if(d<=r+.3&&(d>r-1||Math.abs(i)>L-2))put(i,cy+j,k,i%4===0?B('waxed_cut_copper'):cloth(i,j,k))}}
    const g=Math.max(2,L>>1);for(let i=-g;i<=g;i++)for(let k=-1;k<2;k++){put(i,0,k,B('dark_oak_planks'));if(Math.abs(k)===1||Math.abs(i)===g)put(i,1,k,B('dark_oak_fence'));if(Math.abs(k)===1&&Math.abs(i)===g-1){put(i,2,k,B('dark_oak_fence'));put(i,3,k,B('dark_oak_fence'))}}
    put(-g+1,1,0,B('furnace',{facing:'east',lit:'false'}));put(g-1,1,0,B('lantern',{hanging:'false'}));
    for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){put(-g-1,1+a,b,B('iron_bars'));put(-L-1,cy+a*2,b*2,B('waxed_cut_copper'));put(-L,cy+a*2,b*2,B('waxed_cut_copper'))}put(-g-1,1,0,B('gold_block'));
  }
  function longship(put,L){ // put(along, up, across, block)
    for(let i=-L;i<=L;i++){const e=Math.abs(i),w=e>L-1?0:e>L-3?1:2,up=e>L-2?1:0;for(let k=-w;k<=w;k++){const side=Math.abs(k)===w;put(i,up,k,B('spruce_planks'));if(side)put(i,up+1,k,e<L-2&&i%2===0?B(['red_wool','yellow_wool','light_blue_wool'][((i>>1)%3+3)%3]):B('dark_oak_planks'));else if(e<L-2&&i%3===0)put(i,up+1,k,slab('spruce'))}}
    for(const s of[-1,1]){for(let q=2;q<5;q++)put(s*(L+(q>2?1:0)),q,0,B('dark_oak_planks'));put(s*(L+2),4,0,s>0?B('carved_pumpkin',{facing:'east'}):slab('dark_oak'))}
    const h=L+3;for(let q=1;q<=h;q++)put(0,q,0,log('spruce_log'));for(let k=-3;k<4;k++){put(0,h,k,log('spruce_log','z'));for(let q=4;q<h;q++)if(k)put(1,q,k,B((k+9)%2?'red_wool':'white_wool'));else put(1,q,k,B('red_wool'))}
  }
  function northDeco(k,h){
    const {p,F,AX,s,x,y,z,o,r}=h, away=(a,b,c,id)=>{ // block pieces that carry a direction are drawn for r=0
      const q=REG[id];if(r&&q.p.axis&&q.p.axis!=='y')id=B(q.name,{...q.p,axis:AX(q.p.axis)});if(r&&q.p.facing&&DIRN.includes(q.p.facing))id=B(q.name,{...q.p,facing:DIRN[F(DIRN.indexOf(q.p.facing))]});p(a,b,c,id)};
    const box=(a,b,c,d,e,f,id)=>{for(let i=a;i<=d;i++)for(let j=b;j<=e;j++)for(let q=c;q<=f;q++){const v=typeof id==='function'?id(i,j,q):id;if(v!==null)away(i,j,q,v)}};
    const door=(i,j,w,d)=>{for(const q of[0,1])away(i,q,j,B(w+'_door',{facing:DIRN[opp(d)],half:q?'upper':'lower',hinge:'left',open:'false'}))};
    const base=(a,c,d,f,fl,st='cobblestone')=>{for(let i=a;i<=d;i++)for(let j=c;j<=f;j++){const[X,Z]=spot(x,z,r,i,j);if(cellAt(X,y-1,Z))continue;over(X,y-1,Z,B(fl),o);down(X,y-2,Z,()=>B(st),o)}};
    // a hall with a pitched roof, its ridge running front to back
    const hall=(w,c,f,ht0,m)=>{
      base(-w,c,w,f,m.floor);box(-w,0,c,w,ht0+w+2,f,0);
      for(let i=-w;i<=w;i++)for(let j=c;j<=f;j++){const cor=Math.abs(i)===w&&(j===c||j===f),edge=Math.abs(i)===w||j===c||j===f;if(!edge)continue;for(let q=0;q<ht0;q++)away(i,q,j,cor||(m.bay&&Math.abs(i)===w&&(j-c)%m.bay===0)?B(m.post,/_(log|stem)$/.test(m.post)?{axis:'y'}:{}):q===0?B(m.foot):B(m.wall));if(j===c||j===f)for(let q=ht0;q<ht0+w-Math.abs(i);q++)away(i,q,j,B(m.wall))}
      for(let i=-w-1;i<=w+1;i++)for(let j=c-1;j<=f+1;j++){const q=ht0+w-Math.abs(i),rim=j<c||j>f;away(i,q,j,i?stairs(rim?m.trim:m.roof,i<0?1:3):B(FULL[rim?m.trim:m.roof]));if(!i)away(0,q+1,j,slab(m.roof))}
    };
    switch(k){
      // Nordic
      case'runestone':{const n=[2,3,5][s];for(let q=0;q<n;q++){p(0,q,0,B(q%2?'stone':'andesite'));if(s>1&&q<n-1)p(1,q,0,B('stone'))}p(0,n,0,slab('stone_brick'));if(s)for(const[a,b]of[[2,1],[-2,1],[-1,-2]])p(a,0,b,B('mossy_cobblestone'));p(0,0,1,LEAF('spruce'));break}
      case'firepit':{const w=[1,2,3][s];for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++){const d=Math.hypot(i,j);if(d<=w+.3&&d>w-.7)p(i,0,j,w>1?((i+j)%3===0?0:stairs('spruce',F(Math.abs(i)>Math.abs(j)?(i>0?1:3):(j>0?2:0)))):slab('cobblestone'))}p(0,0,0,B('campfire',{facing:'north',lit:'true',signal_fire:s>1?'true':'false'}));break}
      case'dryrack':{const w=1+s;for(const i of[-w,w])for(let q=0;q<3;q++)p(i,q,0,B('spruce_fence'));for(let i=-w;i<=w;i++){p(i,3,0,B('spruce_fence'));if(Math.abs(i)<w)p(i,2,0,B((i+9)%2?'orange_terracotta':'pink_terracotta'))}break}
      case'snowman':{const n=s+1;for(let q=0;q<n;q++)p(0,q,0,B('snow_block'));if(s>1)for(const[a,b]of DV)p(a,0,b,B('snow_block'));p(0,n,0,B('carved_pumpkin',{facing:DIRN[F(2)]}));for(const i of[-1,1])p(i,Math.max(0,n-1),0,B('spruce_fence'));break}
      case'sled':{const n=1+s;for(let i=-n;i<=n;i++)for(let j=0;j<2;j++){p(i,0,j,slab('spruce'));if(i<n&&s)p(i,1,j,(i+j)%2?B('barrel',{facing:'up',open:'false'}):B('white_wool'))}for(const j of[0,1])p(n+1,0,j,stairs('dark_oak',F(3)));break}
      case'longship':longship((a,b,c,id)=>away(a,b,c,id),[5,7,10][s]);break;
      // Steampunk
      case'gears':{const R=[1,2,4][s];for(let i=-R;i<=R;i++)p(i,0,0,B('polished_andesite'));p(0,0,1,slab('polished_andesite'));p(0,0,-1,slab('polished_andesite'));gearAt((a,b,id)=>p(a,b+R+2,0,id),R,B('waxed_cut_copper'),B('gold_block'));for(const j of[-1,1])for(let q=0;q<=R+2;q++)p(0,q,j,q?B('iron_bars'):B('polished_andesite'));if(s)gearAt((a,b,id)=>p(a+R+3,b+2,0,id),1,B('waxed_oxidized_cut_copper'),B('iron_block'));break}
      case'boiler':{const L=1+s,R=1;for(let i=-L;i<=L;i++)for(let j=-1;j<2;j++)for(let q=1;q<4;q++)if(Math.abs(j)+Math.abs(q-2)<2||Math.abs(i)<L)p(i,q,j,B(i%2?'waxed_cut_copper':'waxed_oxidized_cut_copper'));for(const i of[-L,L])for(const j of[-1,1])p(i,0,j,B('polished_andesite'));p(0,0,0,B('campfire',{facing:'north',lit:'true',signal_fire:'false'}));for(let q=4;q<6+s;q++)p(L-1,q,0,B('iron_bars'));p(-L-1,2,0,B('furnace',{facing:DIRN[F(3)],lit:'false'}));p(0,4,0,slab('waxed_cut_copper'));break}
      case'steamlamp':{const n=[3,4,6][s];p(0,0,0,B('polished_andesite'));for(let q=1;q<n;q++)p(0,q,0,B('lightning_rod',{facing:'up'}));p(0,n,0,B('shroomlight'));p(0,n+1,0,slab('waxed_cut_copper'));if(s)for(const i of[-1,1]){p(i,n-1,0,B('iron_bars'));p(i,n-2,0,B('lantern',{hanging:'true'}))}break}
      case'pipes':{const n=2+s*2;for(let i=-n;i<=n;i++){p(i,1,0,B(i%3?'waxed_cut_copper':'waxed_oxidized_cut_copper'));if(i%3===0)p(i,0,0,B('iron_bars'))}for(const i of[-n,n])p(i,0,0,B('waxed_cut_copper'));for(let q=2;q<4+s;q++)p(0,q,0,B('waxed_cut_copper'));p(0,4+s,0,B('iron_trapdoor',{facing:'north',half:'bottom',open:'false'}));p(1,2,0,B('gold_block'));break}
      case'engine':{const L=2+s*2;for(let i=-L-2;i<=L+2;i++)for(const j of[-1,1])p(i,0,j,B((i+L)%2||Math.abs(i)>L?'iron_bars':'black_concrete'));box(-L,1,-1,L,1,1,B('polished_andesite'));for(let i=-L+3;i<=L;i++)for(let j=-1;j<2;j++)for(let q=2;q<5;q++)if(!j||q===3||i<L)away(i,q,j,B(i%3===0?'gold_block':'black_concrete'));box(-L,2,-1,-L+2,4,1,(i,j,q)=>i===-L+1&&q===0?0:q&&j===3?B('glass_pane'):B('red_concrete'));box(-L-1,5,-2,-L+3,5,2,slab('waxed_cut_copper'));away(L-1,5,0,B('black_concrete'));away(L-1,6,0,B('campfire',{facing:'north',lit:'true',signal_fire:'false'}));away(L+1,1,0,stairs('polished_andesite',3));away(L+1,3,0,B('lantern',{hanging:'false'}));for(let i=-L;i<=L;i+=2)for(const j of[-2,2])away(i,1,j,B('iron_trapdoor',{facing:DIRN[j>0?2:0],half:'bottom',open:'true'}));break}
      case'clockpost':{const n=[3,5,8][s];p(0,0,0,B('polished_andesite'));for(let q=1;q<n;q++)p(0,q,0,q===2?B('waxed_oxidized_cut_copper'):B('iron_bars'));p(0,n,0,B('white_concrete'));for(const j of[-1,1])p(0,n,j,B('stone_button',{face:'wall',facing:DIRN[F(j>0?2:0)],powered:'false'}));for(const i of[-1,1]){p(i,n,0,B('waxed_cut_copper'));if(s)p(i,n-1,0,B('lantern',{hanging:'true'}))}p(0,n+1,0,B('waxed_cut_copper'));p(0,n+2,0,B('lightning_rod',{facing:'up'}));break}
      case'crane':{const n=[5,8,13][s],L=[3,5,8][s];for(const i of[0,1])for(const j of[0,1])p(i,0,j,B('polished_andesite'));for(let q=1;q<n;q++)for(const i of[0,1])for(const j of[0,1])p(i,q,j,q%3===0?B('waxed_cut_copper'):B('iron_bars'));for(let i=-2;i<=L;i++)for(const j of[0,1])away(i,n,j,B(i<0?'waxed_oxidized_cut_copper':i%3===0?'waxed_cut_copper':'dark_oak_planks'));for(const j of[0,1])away(0,n+1,j,B('glass_pane'));for(const j of[0,1])away(0,n+2,j,slab('waxed_cut_copper'));for(let q=n-1;q>2;q--)away(L,q,0,B('iron_bars'));away(L,2,0,B('barrel',{facing:'up',open:'false'}));away(L-1,2,0,s?B('barrel',{facing:'up',open:'false'}):0);break}
      case'tesla':{const n=[3,5,8][s];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)p(i,0,j,B(i&&j?'polished_andesite':'waxed_cut_copper'));for(let q=1;q<n;q++){p(0,q,0,B(q%2?'waxed_cut_copper':'waxed_oxidized_cut_copper'));if(q===1)for(const[a,b]of DV)p(a,q,b,slab('waxed_cut_copper'))}for(const[a,b]of DV)p(a,n,b,B('waxed_cut_copper'));p(0,n,0,B('sea_lantern'));p(0,n+1,0,B('lightning_rod',{facing:'up'}));if(s)for(const[a,b]of DV)p(a*2,n,b*2,B('sea_lantern'));break}
      // landmarks
      case'clockhall':{const w=[3,3,4][s],H=[15,22,31][s],W='bricks',Mt='waxed_cut_copper',Al='waxed_oxidized_cut_copper';base(-w,-w,w,w,'dark_oak_planks');for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++)for(let q=0;q<H;q++){const ex=Math.abs(i)===w,ez=Math.abs(j)===w,c=ex?Math.abs(j):Math.abs(i);if(!ex&&!ez){away(i,q,j,q===5?B('dark_oak_planks'):0);continue}away(i,q,j,ex&&ez?B(q%5===4?Al:Mt):q%5===4||q===H-1?B(Mt):q===0?B('polished_andesite'):q>5&&q<H-6&&c<2?(c?B('glass_pane'):B('iron_bars')):c===w-1?log('stripped_spruce_log'):B(W))}
        const cy=H-4;for(let d2=0;d2<4;d2++)for(let a=-2;a<3;a++)for(let b=-2;b<3;b++){const d=Math.hypot(a,b);if(d>2.4)continue;const[u,v]=d2===0?[a,-w-1]:d2===2?[a,w+1]:d2===1?[w+1,a]:[-w-1,a];away(u,cy+b,v,B(d>1.9?'gold_block':!a&&b>=0||!b&&a===1?'black_concrete':'white_concrete'))}
        for(let e=0;e<=w+1;e++){const m0=w+1-e;for(let i=-m0;i<=m0;i++)for(let j=-m0;j<=m0;j++)if(Math.max(Math.abs(i),Math.abs(j))===m0)for(const b of[0,1])away(i,H+e*2+b,j,m0===0?B(Al):b||!e?stairs('waxed_oxidized_cut_copper',Math.abs(i)>=Math.abs(j)?(i>0?3:1):(j>0?0:2)):B(Al))}
        away(0,H+w*2+4,0,B('lightning_rod',{facing:'up'}));for(let q=8;q<H-7;q+=6)gearAt((a,b,id)=>away(a,q+b,0,id),1,B(Mt),B('gold_block'));for(let q=1;q<H-1;q++)away(0,q,-w+1,B('ladder',{facing:'south'}));door(0,w,'dark_oak',2);for(const i of[-1,0,1])away(i,3,w+1,stairs('waxed_cut_copper',0));for(const i of[-1,1])away(i,2,w+1,B('lantern',{hanging:'true'}));for(const i of[-w+1,w-1]){away(i,0,-w+1,B('barrel',{facing:'up',open:'false'}));away(i,4,0,B('lantern',{hanging:'true'}))}break}
      case'barn':{const w=[3,4,5][s],d=[3,5,7][s];hall(w,-d,d,4,{floor:'coarse_dirt',wall:'red_terracotta',post:'white_concrete',foot:'cobblestone',roof:'dark_oak',trim:'quartz',bay:3});box(-1,0,d,1,2,d,0);for(const i of[-2,2])away(i,1,d,B('white_concrete'));away(0,5,d,B('glass_pane'));for(let j=-d+1;j<d;j+=2)for(const i of[-w+1,w-1]){away(i,0,j,B('hay_block',{axis:'y'}));if(j%4)away(i,1,j,B('hay_block',{axis:'z'}));away(i,0,j+1,j+1<d?B('spruce_fence'):0)}for(let j=-d+2;j<d;j+=3)for(const i of[-w,w])away(i,2,j,B('glass_pane'));away(0,3+w,0,B('lantern',{hanging:'true'}));if(ents[o]?.item?.dt!==1){away(0,6,d+1,log('dark_oak_log',r&1?'x':'z'));away(0,6,d+2,log('dark_oak_log',r&1?'x':'z'));away(0,5,d+2,B('dark_oak_fence'));away(0,4,d+2,B('hay_block',{axis:'y'}));for(const i of[-w+1,w-1]){away(i,0,d+1,B('hay_block',{axis:'y'}));if(i>0)away(i,1,d+1,B('barrel',{facing:'up',open:'false'}))}}break}
      case'chapel':{const w=[2,3,4][s],d=[4,5,8][s],H=[4,5,7][s],T=H+w+[4,5,7][s],c=['red','blue','yellow','purple'];hall(w,-d,d,H,{floor:'polished_andesite',wall:'stone_bricks',post:'polished_andesite',foot:'cobblestone',roof:'deepslate_tile',trim:'stone_brick',bay:3});
        for(let j=-d+2;j<d-1;j+=3)for(const i of[-w,w])for(let q=1;q<H-1;q++)away(i,q,j,B(c[(q+j+40)%4]+'_stained_glass_pane'));for(let q=2;q<H;q++)for(const i of w>2?[-1,0,1]:[0])away(i,q,-d,B(c[(q+i+4)%4]+'_stained_glass_pane'));
        for(let j=-d+3;j<d-1;j+=2)for(let i=1;i<w;i++)for(const e of[-1,1])away(i*e,0,j,stairs('spruce',2));away(0,0,-d+1,B('gold_block'));for(const i of[-1,1])away(i,0,-d+1,B('lantern',{hanging:'false'}));
        base(-2,d,2,d+4,'polished_andesite');box(-2,0,d,2,T,d+4,(i,j,q)=>{const e=Math.abs(i)===2||q===d||q===d+4;return!e?0:j>=T-3&&j<T&&!i||j>=T-3&&j<T&&q===d+2?0:B(Math.abs(i)===2&&(q===d||q===d+4)?'polished_andesite':'stone_bricks')});for(const q of[0,1,2])away(0,q,d,0);door(0,d+4,'dark_oak',2);away(0,2,d+5,B('lantern',{hanging:'true'}));away(0,3,d+5,slab('stone_brick'));if(ents[o]?.item?.dt!==1){for(const i of[-1,1]){away(i,0,d+5,B('stone_brick_wall'));away(i,1,d+5,B('stone_brick_wall'));away(i,2,d+5,B('stone_brick_wall'));away(i,3,d+5,stairs('deepslate_tile',F(i>0?3:1)))}away(0,3,d+5,B('stone_bricks'));away(0,4,d+5,slab('deepslate_tile'));for(const q of T>14?[6,7]:[6])away(0,q,d+4,B('blue_stained_glass_pane'))}
        for(let e=0;e<4;e++)for(let i=-3+e;i<=3-e;i++)for(let j=-3+e;j<=3-e;j++)if(Math.max(Math.abs(i),Math.abs(j))===3-e)for(const b of[0,1])away(i,T+e*2+b,d+2+j,3-e===0?B(b?'gold_block':'deepslate_tiles'):b||e===0?stairs('deepslate_tile',Math.abs(i)>=Math.abs(j)?(i>0?3:1):(j>0?0:2)):B('deepslate_tiles'));away(0,T-1,d+2,B('dark_oak_planks'));away(0,T-2,d+2,B('bell',{attachment:'ceiling',facing:'north',powered:'false'}));away(0,T+8,d+2,B('lightning_rod',{facing:'up'}));break}
      case'greenhouse':{const w=[2,3,4][s],d=[3,5,8][s],g=B('light_blue_stained_glass'),fr=B('smooth_quartz');base(-w,-d,w,d,'smooth_quartz');for(let j=-d;j<=d;j++)for(let i=-w;i<=w;i++){const e=Math.abs(i),end=Math.abs(j)===d,top=3+Math.round(Math.sqrt(Math.max(0,(w+.5)**2-i*i))*.8);for(let q=0;q<=top;q++){const shell=q===top||e===w||end;away(i,q,j,!shell?0:(j+d)%3===0&&(q===top||e===w)||end&&(e===w||q===3)?fr:q===0?fr:g)}}
        door(0,d,'birch',2);for(let j=-d+1;j<d;j++)for(let i=1;i<w;i++)for(const e of[-1,1]){const[X,Z]=spot(x,z,r,i*e,j);if(cellAt(X,y-1,Z))continue;const wt=i===w-1&&w>2&&j%4===0;over(X,y-1,Z,wt?B('water'):B(j%3?'farmland':'grass_block',j%3?{moisture:'7'}:{}),o);if(!wt)over(X,y,Z,j%3?B(['wheat','carrots','potatoes'][(i+j+30)%3],{age:'7'}):B(PLANTS[(i*3+j+40)%6]),o)}break}
      case'teahouse':{const w=[3,4,6][s],H=4;box(-w-1,0,-w-1,w+1,H+w+2,w+1,0);for(let i=-w-1;i<=w+1;i++)for(let j=-w-1;j<=w+1;j++){const[X,Z]=spot(x,z,r,i,j);p(i,0,j,B('spruce_planks'));down(X,y-1,Z,()=>B('stone_bricks'),o);const e=Math.max(Math.abs(i),Math.abs(j));if(e===w+1&&Math.abs(i)!==0)p(i,1,j,B('spruce_fence'));if(e===w-1)for(let q=1;q<H;q++){const cor=Math.abs(i)===e&&Math.abs(j)===e;away(i,q,j,cor||(i%3===0&&j%3===0)?log('dark_oak_log'):q===1&&(i+j)%2?B('spruce_planks'):B('white_stained_glass_pane'))}else if(e<w-1)p(i,1,j,B('green_carpet'));if(e===w+1&&Math.abs(i)===Math.abs(j))for(let q=1;q<H;q++)p(i,q,j,log('dark_oak_log'))}
        for(let q=1;q<3;q++)away(0,q,w-1,B('cherry_door',{facing:'north',half:q===2?'upper':'lower',hinge:'left',open:'false'}));away(0,0,w+2,stairs('stone_brick',0));p(0,1,0,B('campfire',{facing:'north',lit:'true',signal_fire:'false'}));for(const[a,b]of DV)if(w>3)p(a*2,1,b*2,slab('dark_oak'));
        for(let e=-2;e<=w+1;e++)for(let i=-(w+1-e);i<=w+1-e;i++)for(let j=-(w+1-e);j<=w+1-e;j++){const m=Math.max(Math.abs(i),Math.abs(j));if(m!==w+1-e)continue;const q=H+Math.max(0,e),f=Math.abs(i)>=Math.abs(j)?(i>0?3:1):(j>0?0:2);if(e<0)away(i,H-(e<-1&&Math.abs(i)!==Math.abs(j)?1:0),j,slab('deepslate_tile',e<-1&&Math.abs(i)!==Math.abs(j)?'top':'bottom'));else away(i,q,j,m?stairs('deepslate_tile',f):B('gold_block'))}for(const i of[-1,1])p(i*(w+1),H-1,w+2,0);p(0,H-1,0,B('lantern',{hanging:'true'}));for(let q=H;q<H+w+1;q++)if(q<H+w)p(0,q,0,B('dark_oak_fence'));break}
      case'pyramid':{const R=[6,9,14][s];for(let q=0;q<=R;q++)for(let i=-(R-q);i<=R-q;i++)for(let j=-(R-q);j<=R-q;j++){const e=Math.max(Math.abs(i),Math.abs(j)),shell=e>=R-q-1;if(q===0&&!shell){const[X,Z]=spot(x,z,r,i,j);if(!cellAt(X,y-1,Z))over(X,y-1,Z,B('cut_sandstone'),o)}p(i,q,j,shell?q===R?B('gold_block'):q>R-3?B('smooth_sandstone'):mixAt([[.6,'smooth_sandstone'],[.85,'sandstone'],[1,'cut_sandstone']],x+i,q,z+j):0)}
        box(-1,0,R-2,1,2,R,(i,j,q)=>i||j===2?B('cut_sandstone'):0);box(0,0,1,0,1,R+1,0);for(const i of[-2,2]){box(i,0,R+1,i,2,R+1,B('sandstone_wall'));away(i,3,R+1,B('lantern',{hanging:'false'}))}
        for(const i of[-1,0,1])p(i,0,-2,B(i?'chest':'gold_block',i?{facing:DIRN[F(2)],type:'single'}:{}));p(0,1,-2,B('gold_block'));if(R>7)for(const i of[-3,3])for(const j of[-3,3]){for(let q=0;q<3;q++)p(i,q,j,B('cut_sandstone'));p(i,3,j,B('lantern',{hanging:'false'}))}else for(const i of[-2,2])p(i,0,0,B('lantern',{hanging:'false'}));break}
      case'ferris':{const R=[6,9,13][s],cy=R+3,c=['red','yellow','light_blue','lime','orange','pink','white','purple'];base(-3,-2,3,2,'birch_planks');for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++){const d=Math.hypot(a,b);if(Math.abs(d-R)<.55)for(const j of[-1,1])p(a,cy+b,j,B((a+b)&1?'white_concrete':'red_concrete'));else if(d<R&&(!a||!b||Math.abs(a)===Math.abs(b)))for(const j of[-1,1])p(a,cy+b,j,B(a&&b?'light_gray_concrete':'iron_bars'))}
        for(let q=0;q<=cy;q++){const e=Math.round((cy-q)/cy*(R*.45));for(const j of[-2,2])for(const i of e?[-e,e]:[0])p(i,q,j,B('white_concrete'))}for(let j=-2;j<3;j++)p(0,cy,j,B('gold_block'));for(let n=0;n<8;n++){const a=n*Math.PI/4,i=Math.round(Math.cos(a)*R),b=Math.round(Math.sin(a)*R);p(i,cy+b,0,B('iron_bars'));for(let u=-1;u<2;u++){p(i+u,cy+b-1,0,B(c[n]+'_wool'));p(i+u,cy+b-3,0,B(c[n]+'_concrete'));p(i+u,cy+b-2,0,u?B(c[n]+'_concrete'):0)}}break}
      case'reactor':{const R=[3,4,6][s],H=[8,12,18][s];base(-R-1,-R-1,R+1,R+1,'polished_blackstone_bricks','polished_blackstone_bricks');for(let i=-R-1;i<=R+1;i++)for(let j=-R-1;j<=R+1;j++){const d=Math.hypot(i,j);for(let q=0;q<=H;q++){if(d<=1.2&&q<H)p(i,q,j,d?neon('cyan'):B('sea_lantern'));else if(d<=R+.35){const rim=d>R-.75;p(i,q,j,q===H?B('gray_concrete'):!rim?0:q<3||q>H-3?B(q%2?'black_concrete':'deepslate_tiles'):(i+j)%3===0?B('black_concrete'):B('light_blue_stained_glass'))}else if(d<=R+1.4&&(q===3||q===H-3))p(i,q,j,neon(q===3?'magenta':'cyan'))}}
        for(const e of[-1,0,1])p(e,2,R,B('black_concrete'));door(0,R,'warped',2);for(let q=1;q<5+s*2;q++)p(0,H+q,0,B(q>3+s*2?'red_concrete':'iron_bars'));for(const[a,b]of DV){for(let q=0;q<H-2;q++)p(a*(R+1),q,b*(R+1),b===1?get(...(([X,Z])=>[X,y+q,Z])(spot(x,z,r,0,R+1))):B('lightning_rod',{facing:'up'}))}break}
      case'stave':{const w=[3,4,5][s];base(-w,-w,w,w,'spruce_planks');let q0=0;const tiers=[[w,4],[w-1,3],[w-2,3]];tiers.forEach(([e,h0],n)=>{for(let i=-e;i<=e;i++)for(let j=-e;j<=e;j++){const m=Math.max(Math.abs(i),Math.abs(j));for(let q=0;q<h0;q++){const cor=Math.abs(i)===e&&Math.abs(j)===e;away(i,q0+q,j,m<e?0:cor?log('dark_oak_log'):q===h0-2&&(i+j)%2===0?B('glass_pane'):q===0&&!n?B('cobblestone'):B('dark_oak_planks'))}}
          const top=q0+h0;for(let u=-1;u<(n===2?e+1:1);u++){const m0=e-u;for(let i=-m0;i<=m0;i++)for(let j=-m0;j<=m0;j++){const m=Math.max(Math.abs(i),Math.abs(j));if(m!==m0)continue;const f=Math.abs(i)>=Math.abs(j)?(i>0?3:1):(j>0?0:2);if(n===2&&u>=0){away(i,top+u*2-(u?0:0),j,m?B('dark_oak_planks'):log('dark_oak_log'));away(i,top+u*2+1,j,m?stairs(rnd(x+i,u,z+j,195)<.3?'smooth_quartz':'dark_oak',f):log('dark_oak_log'))}else away(i,top+u,j,stairs(rnd(x+i,n,z+j,194)<.25?'smooth_quartz':'dark_oak',f))}}
          for(const i of[-1,1])for(const j of[-1,1]){away(i*(e+1),top,j*(e+1),B('dark_oak_fence'));}q0=top+(n===2?0:1)});
        const peak=q0+(w-2)*2+2;for(const q of[0,1])away(0,peak+q,0,B(q?'gold_block':'dark_oak_fence'));door(0,w,'spruce',2);away(0,2,w+1,B('lantern',{hanging:'true'}));away(0,3,w+1,B('dark_oak_planks'));for(let j=-w+3;j<w-1;j+=2)for(const i of[-1,1])if(w>3)away(i*2,0,j,stairs('spruce',2));away(0,0,-w+1,B('gold_block'));break}
      case'factory':{const w=[4,6,9][s],d=[3,4,6][s],H=[5,6,7][s];base(-w,-d,w,d,'polished_andesite');box(-w,0,-d,w,H+3,d,0);for(let i=-w;i<=w;i++)for(let j=-d;j<=d;j++){const ex=Math.abs(i)===w,ez=Math.abs(j)===d;if(ex||ez)for(let q=0;q<H;q++){const pil=ex&&ez||(ez&&(i+w)%4===0)||(ex&&(j+d)%4===0);away(i,q,j,q===H-1?B('waxed_cut_copper'):q===0?B('polished_andesite'):pil?B('bricks'):q>1&&q<H-1?B('glass_pane'):B('bricks'))}
          const u=(i+w)%4,rise=3-u;for(let q=0;q<=rise;q++)if(q===rise)away(i,H+q,j,u===0?B('glass_pane'):stairs('waxed_oxidized_cut_copper',3));else if(ez||u===0)away(i,H+q,j,u===0&&!ez?B('glass_pane'):B('bricks'))}
        box(-1,0,d,1,2,d,0);for(const i of[-2,2])box(i,0,d,i,3,d,B('waxed_cut_copper'));box(-1,3,d,1,3,d,B('waxed_cut_copper'));for(const i of[-w+2,w-2]){const n=H+[6,9,14][s];for(let q=0;q<n;q++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)away(i+a-(i>0),q,-d-2+b,B(q%5===4?'waxed_cut_copper':'bricks'));away(i-(i>0),n,-d-2,B('campfire',{facing:'north',lit:'true',signal_fire:'true'}));away(i+1-(i>0),n,-d-1,B('campfire',{facing:'north',lit:'true',signal_fire:'true'}))}
        for(let i=-w+2;i<w-1;i+=3){away(i,0,-1,B('waxed_cut_copper'));away(i,1,-1,B('waxed_oxidized_cut_copper'));away(i,2,-1,B('lightning_rod',{facing:'up'}));away(i,0,1,B('crafting_table'))}for(let i=-w+3;i<w-1;i+=4)away(i,H-1,0,B('shroomlight'));gearAt((a,b,id)=>away(w+1,b+3,a,id),s?2:1,B('waxed_cut_copper'),B('gold_block'));break}
      case'airdock':{const H=[10,14,20][s],R=[2,3,4][s],L=[6,9,13][s];base(-2,-2,2,2,'polished_andesite');for(let q=0;q<H;q++)for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(i&&j)p(i,q,j,B('waxed_cut_copper'));else if(q%3===2)p(i,q,j,i||j?B('iron_bars'):0);for(let q=0;q<=H;q++){if(q<H)p(0,q,-1,B('polished_andesite'));p(0,q,0,B('ladder',{facing:DIRN[F(2)]}))}for(let i=-3;i<4;i++)for(let j=-3;j<4;j++){if(!i&&!j)continue;p(i,H,j,B('spruce_planks'));if((Math.abs(i)===3||Math.abs(j)===3)&&!(i===3&&!j))p(i,H+1,j,B('iron_bars'))}for(const i of[-3,3])p(i,H+1,3,B('lantern',{hanging:'false'}));const g=Math.max(2,L>>1);airship((a,b,c,id)=>away(a+g+4,b+H,c,id),R,L,(i,j)=>B(Math.abs(j)<1?'red_wool':'white_wool'),o);break}
    }
  }
  function northernLights(q,T){
    const c=['lime','green','cyan','light_blue','purple'];for(let n=0;n<2;n++)for(let i=-14;i<=14;i++){const z=q.Z+q.M+Math.round(Math.sin(i/3.2+n*1.7)*3)+n*6-3,x=q.X+q.M+i,b=T+q.S+6+n*3+Math.round(Math.cos(i/4+n)*1.5);for(let r=0;r<5-(Math.abs(i)>10?2:0);r++)add(x,b+r,z,B(c[Math.min(4,r+(n&&r<3?1:0))]+'_stained_glass'),q.o)}finds.add('Northern lights');
  }
  // ---- pieces from old stories: dwarven halls, elven woods, dragons
  function fantasyDeco(k,h){
    const SK0=SK;SK=0;try{fantasyPiece(k,h)}finally{SK=SK0}
  }
  function fantasyPiece(k,h){ // these keep their own colours in every theme
    const {p,F,AX,s,x,y,z,o,r}=h, away=(a,b,c,id)=>{const q=REG[id];if(r&&q.p.axis&&q.p.axis!=='y')id=B(q.name,{...q.p,axis:AX(q.p.axis)});if(r&&q.p.facing&&DIRN.includes(q.p.facing))id=B(q.name,{...q.p,facing:DIRN[F(DIRN.indexOf(q.p.facing))]});p(a,b,c,id)};
    const box=(a,b,c,d,e,f,id)=>{for(let i=a;i<=d;i++)for(let j=b;j<=e;j++)for(let q=c;q<=f;q++){const v=typeof id==='function'?id(i,j,q):id;if(v!==null)away(i,j,q,v)}};
    const foot=(a,c,d,f,id)=>{for(let i=a;i<=d;i++)for(let j=c;j<=f;j++){const[X,Z]=spot(x,z,r,i,j);if(cellAt(X,y-1,Z))continue;over(X,y-1,Z,typeof id==='function'?id(i,j):id,o);down(X,y-2,Z,()=>B('cobblestone'),o)}};
    const ball=(a,b,c,R,id,sq=1)=>{const w=Math.ceil(R);for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++)for(let q=-w;q<=w;q++)if(Math.hypot(i,j/sq,q)<=R)away(Math.round(a)+i,Math.round(b)+j,Math.round(c)+q,typeof id==='function'?id(i,j,q):id)};
    const jit=(a,b,c)=>rnd(x+a,y+b,z+c,211), fire=(b=true)=>B('campfire',{facing:'north',lit:'true',signal_fire:String(b)}), lit=B('lantern',{hanging:'true'}), DS=B('deepslate_tiles'), PB=B('polished_blackstone_bricks'), AN=B('polished_andesite'), GO=B('gold_block');
    switch(k){
      case'anvil':{const w=[1,1,2][s];foot(-w-1,-1,w+1,2,DS);for(let i=-w;i<=w;i++)for(let q=0;q<3+s;q++)p(i,q,-1,B(q===1&&!i?'lava':q>2&&i?'air':'bricks'));p(0,0,0,fire(s>0));for(let q=3;q<6+s*2;q++)p(0,q,-1,B('bricks'));p(w,0,1,B('iron_block'));p(w,1,1,slab('polished_andesite'));p(-w,0,1,B('cauldron'));if(s)p(-w,0,2,B('barrel',{facing:'up',open:'false'}));break}
      case'dwarf':{ // a stone dwarf with an axe; the biggest guards a gate
        const K=[1,2,4][s],sb=(a,b,c,d,e,f,id)=>{for(let i=a*K;i<(d+1)*K;i++)for(let j=b*K;j<(e+1)*K;j++)for(let q=c*K;q<(f+1)*K;q++)away(i-(K>>1),j,q-K,typeof id==='function'?id(i,j,q):id)},st=(i,j,q)=>B(jit(i>>1,j,q>>1)<.25?'andesite':'stone'),ar=(i,j,q)=>jit(i,j,q)<.12?PB:DS;
        sb(-2,0,0,-1,0,1,ar);sb(1,0,0,2,0,1,ar);sb(-2,1,0,2,3,1,ar);sb(-2,1,0,2,1,1,(i,j)=>j===K?GO:ar(i,j,0));sb(-3,2,0,-3,3,1,st);sb(3,2,0,3,3,1,st);sb(-1,4,0,1,5,1,st);sb(-1,6,0,1,6,1,AN);sb(-2,5,0,-2,6,0,GO);sb(2,5,0,2,6,0,GO);
        for(let i=-K-(K>>1);i<2*K-(K>>1);i++)for(let j=2*K;j<5*K;j++)if(j>=2*K+Math.abs(i)*.8)away(i,j,K,B((i+j)%4===0?'smooth_quartz':'quartz_block'));
        if(K>1)for(const i of[-1,1])away(i*Math.ceil(K/2),Math.floor(5.3*K),K,B(K>2?'sea_lantern':'black_concrete'));
        const ax=Math.round(4.2*K)-(K>>1);for(let j=0;j<7*K;j++)away(ax,j,0,log('dark_oak_log'));for(let i=0;i<=K+1;i++)for(let j=0;j<=K*1.5+i;j++)for(const e of i?[-1,1]:[0])away(ax+i*e*(e<0?.6:1)|0,Math.round(6*K-j+i*.5),0,B('iron_block'));break}
      case'brazier':{const w=s;for(let q=0;q<1+s;q++)p(0,q,0,B(q?'cobblestone_wall':'stone_bricks'));if(!s)p(0,1,0,fire(false));else{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)p(i,1+s,j,i||j?slab('stone_brick','top'):B('stone_bricks'));p(0,2+s,0,fire());if(w>1)for(const[a,b]of DV){p(a,0,b,stairs('stone_brick',F(DV.findIndex(e=>e[0]===-a&&e[1]===-b))));p(a,2+s,b,B('iron_bars'))}}break}
      case'crystal':{const n=[2,5,11][s],am=B('amethyst_block'),pg=B('purple_stained_glass');for(let i=0;i<n;i++){const a=i*2.4,d=i?1+i*[.3,.32,.36][s]:0,X=Math.round(Math.cos(a)*d),Z=Math.round(Math.sin(a)*d),H=Math.max(1,Math.round([2,5,10][s]*(1-i/n*.8)));for(let q=0;q<H;q++){const L=Math.round(q*.3);p(X+Math.round(Math.cos(a)*L),q,Z+Math.round(Math.sin(a)*L),q===H-1?pg:am);if(H>5&&q<H*.6)p(X+1+Math.round(Math.cos(a)*L),q,Z+Math.round(Math.sin(a)*L),am)}}if(s)p(1,0,1,B('sea_lantern'));break}
      case'minecart':{const n=[1,2,4][s];for(let j=-n*2;j<=n*2;j++)away(0,0,j,B('rail',{shape:r&1?'east_west':'north_south'}));for(let j=0;j<n;j++){p(0,0,j*2-n+1,B('cauldron'));if(j||n<2)p(0,1,j*2-n+1,B(['gold_ore','coal_ore','diamond_ore','emerald_ore'][j]))}break}
      case'kegs':{const n=s+1;for(let q=0;q<=n;q++)for(let i=q;i<=n*2-q;i+=1)for(let j=0;j<=(s>1?1:0);j++)if((i+q)%2===0||s)p(i-n,q,j,log('spruce_log',r&1?'x':'z'));p(-n-1,0,1,B('barrel',{facing:'up',open:'false'}));if(s)p(n+1,0,1,B('barrel',{facing:'up',open:'false'}));p(0,n+1,0,B('lantern',{hanging:'false'}));break}
      case'pillar':{ // reaches the roof of a cave when there is one
        const R=[0,1,2][s];let H=[4,8,13][s],roof=false;for(let q=2;q<50;q++)if(isOp(get(x,y+q,z))){H=q;roof=true;break}
        for(let q=0;q<H;q++){const cap=q<1+(s>1?1:0)||q>=H-1-(s>1?1:0),e=R+(cap?1:0),band=q%7===3;for(let i=-e;i<=e;i++)for(let j=-e;j<=e;j++){if(!cap&&R&&Math.abs(i)===R&&Math.abs(j)===R)continue;p(i,q,j,cap?AN:band?(Math.max(Math.abs(i),Math.abs(j))===R&&(!i||!j)?GO:PB):DS)}if(s&&q%7===5)for(const[a,b]of DV)p(a*(R+1),q,b*(R+1),lit)}
        if(!roof)p(0,H,0,fire());break}
      case'bones':{const L=[3,6,11][s],b0=a=>B('bone_block',{axis:a});for(let j=-L;j<=L;j++){const t=1-Math.abs(j)/(L+1),w=Math.round([1.5,3,5.5][s]*Math.sqrt(t)),H=1+Math.round([1.5,3,6][s]*Math.sqrt(t));away(0,j<-L*.4?Math.max(0,Math.round((j+L)*.4)):H,j,b0('z'));if((j+40)%2===0&&j>-L*.4&&w)for(const e of[-1,1]){for(let i=1;i<=w;i++)away(i*e,H,j,b0('x'));for(let q=0;q<H;q++)if(jit(e*9,q,j)<.9)away((w+(q<H-1?1:0))*e,q,j,b0('y'))}}
        const S2=[0,1,2][s];for(let i=-S2;i<=S2;i++)for(let j=0;j<=S2+1;j++)for(let q=0;q<=S2;q++)away(i,q,L+1+j,B('bone_block',{axis:'z'}));for(const e of[-1,1])if(S2){away(e*S2,S2,L+2,B('black_concrete'));away(e*S2,S2+1,L+1,B('bone_block',{axis:'y'}))}break}
      case'moonwell':{const w=[1,2,4][s];for(let i=-w-1;i<=w+1;i++)for(let j=-w-1;j<=w+1;j++){const d=Math.hypot(i,j),[X,Z]=spot(x,z,r,i,j);if(d>w+1.3||cellAt(X,y-1,Z))continue;if(d<=w+.3){set(X,y-1,Z,B('water'),o);set(X,y-2,Z,B((i+j)%3?'calcite':'sea_lantern'),o)}else{over(X,y-1,Z,B('smooth_quartz'),o);p(i,0,j,slab('smooth_quartz'))}}
        if(s)for(let n=0;n<[0,4,8][s];n++){const a=n/[1,4,8][s]*6.283+.39,X=Math.round(Math.cos(a)*(w+1)),Z=Math.round(Math.sin(a)*(w+1)),H=s*3;for(let q=0;q<H;q++)p(X,q,Z,B('quartz_pillar',{axis:'y'}));p(X,H,Z,B('sea_lantern'));p(X,H+1,Z,slab('smooth_quartz'))}break}
      case'mushroom':{const H=[2,5,10][s],R=[1,2.6,4.6][s],br=(x+z)&1,cap=B(br?'brown_mushroom_block':'red_mushroom_block'),wh=B('white_wool');for(let q=0;q<H;q++){p(0,q,0,B('mushroom_stem'));if(s>1)for(const[a,b]of DV)if(q<H-1)p(a,q,b,B('mushroom_stem'))}
        const T=br?1:Math.ceil(R*.8);for(let q=0;q<=T;q++){const e=br?R:R*Math.sqrt(Math.max(0,1-(q/(T+.6))**2));for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){const d=Math.hypot(i,j);if(d>e+.3||q<T&&d<e-1.2&&!br)continue;if(br&&q===0&&d<R-1)continue;p(i,H-1+q,j,!br&&jit(i,q,j)<.16?wh:cap)}}if(s)for(const[a,b]of DV)p(a*(s>1?2:1),H-1,b*(s>1?2:1),B('shroomlight'));break}
      case'glowtree':{const H=[5,8,13][s],R=[2.4,4,6.5][s];for(let q=0;q<H;q++){p(0,q,0,log('birch_log'));if(s>1&&q<H-2)p(1,q,0,log('birch_log'))}if(s)for(const[a,b]of DV)p(a*(s>1&&a>0?2:1),0,b,log('birch_log'));
        for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++){const d=Math.hypot(i,j);if(d>R+.4)continue;const t=Math.sqrt(Math.max(0,1-(d/(R+.5))**2));for(let q=0;q<=Math.round(R*.7*t);q++)add(...(e=>[e[0],y+H-1+q,e[1]])(spot(x,z,r,i,j)),LEAF('birch'),o);if(d>R-1.3){const L=Math.round((1+jit(i,1,j)*H*.62));for(let q=1;q<=L;q++){const e=spot(x,z,r,i,j);if(jit(i,2,j)<.55)add(e[0],y+H-1-q,e[1],q===L&&jit(i,3,j)<.5?B('verdant_froglight',{axis:'y'}):LEAF('birch'),o)}}}break}
      case'leafarch':{const w=[1,2,4][s],H=[3,4,7][s];for(const e of[-1,1])for(let q=0;q<H;q++){p(e*(w+1),q,0,log('birch_log'));if(jit(e,q,1)<.7)p(e*(w+1),q,1,LEAF('birch'));if(s&&jit(e,q,2)<.6)p(e*(w+2),q,0,LEAF('birch'))}for(let i=-w-1;i<=w+1;i++){const q=H+Math.round(Math.sqrt(Math.max(0,1-(i/(w+1.5))**2))*w*.6);for(let e=-1;e<2;e++)if(!e||jit(i,q,e)<.7)p(i,q,e,LEAF('birch'));if(!(i%2)&&Math.abs(i)<=w)p(i,q-1,0,lit)}break}
      // landmarks
      case'minehead':{const w=[2,3,4][s],H=[8,12,17][s],lg=log('dark_oak_log');foot(-w-1,-w-1,w+1,w+1,(i,j)=>Math.abs(i)<2&&Math.abs(j)<2?B('coarse_dirt'):B(jit(i,0,j)<.5?'gravel':'cobblestone'));
        for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const[X,Z]=spot(x,z,r,i,j);if(cellAt(X,y-1,Z))continue;for(let q=1;q<=4;q++)set(X,y-q,Z,q===4?B('cobblestone'):0,o)}for(let q=1;q<4;q++){const[X,Z]=spot(x,z,r,0,-1);set(X,y-q,Z,B('ladder',{facing:DIRN[F(2)]}),o)}
        for(const a of[-1,1])for(const b of[-1,1])for(let q=0;q<H;q++){const e=Math.round(w*(1-q/H*.55));p(a*e,q,b*e,lg);if(q%4===3)for(let i=-e+1;i<e;i++){p(i,q,b*e,B('dark_oak_fence'));p(a*e,q,i,B('dark_oak_fence'))}}
        const e=Math.round(w*.45)+1;for(let i=-e;i<=e;i++)for(let j=-e;j<=e;j++)p(i,H,j,B('dark_oak_planks'));p(0,H,0,0);gearAt((a,b,id)=>away(a,H+b+[2,2,3][s]+1,0,id),[1,2,2][s],B('iron_block'),GO);for(const j of[-1,1])for(let q=1;q<[4,4,5][s];q++)p(0,H+q,j,B('dark_oak_fence'));
        for(let q=1;q<=H;q++)if(q!==H)p(0,q,0,B('iron_bars'));p(0,1,0,B('barrel',{facing:'up',open:'false'}));for(const a of[-1,1]){p(a*2,0,2,B('cobblestone_wall'));p(a*2,0,-2,B('cobblestone_wall'));p(a*w,3,w,lit)}
        for(let j=2;j<=w+4;j++)away(0,0,j,B('rail',{shape:r&1?'east_west':'north_south'}));p(0,0,w+2,B('cauldron'));p(0,1,w+2,B('coal_ore'));p(w,0,w+2,B('iron_ore'));p(w+1,0,w+2,B('gold_ore'));p(w,1,w+2,B('coal_ore'));break}
      case'greatforge':{const w=[4,5,7][s],d=[4,5,6][s],H=[5,6,8][s];foot(-w,-d,w,d,(i,j)=>!i&&Math.abs(j)<d-1||Math.abs(i)<2&&j===-d+1?B('lava'):Math.abs(i)===1?B('magma_block'):(i+j)%2?DS:PB);box(-w,0,-d,w,H+3,d,0);
        for(const a of[-w,w])for(const b of[-d,0,d])for(let q=0;q<H;q++)p(a,q,b,q%4===3?GO:DS);for(let i=-w;i<=w;i++)for(let q=0;q<H;q++)if(Math.abs(i)<w)p(i,q,-d,Math.abs(i)<3&&q>0&&q<4?B(q===1&&Math.abs(i)<2?'lava':q===3||Math.abs(i)===2?'bricks':'air'):PB);
        for(let e=0;e<3;e++)for(let i=-w-1+e;i<=w+1-e;i++)for(let j=-d-1+e;j<=d+1-e;j++){const m=Math.min(w+1-e-Math.abs(i),d+1-e-Math.abs(j));if(m===0)away(i,H+e,j,stairs('deepslate_tile',w+1-e-Math.abs(i)===0?(i>0?3:1):(j>0?0:2)));else if(e===2||m<2)p(i,H+e,j,DS)}
        for(const a of[-w+1,w-1])for(let q=H;q<H+6+s*2;q++){for(let i=0;i<2;i++)for(let j=0;j<2;j++)p(a-(a>0?i:-i),q,-d+1+j,B('bricks'));if(q===H+5+s*2){p(a,q+1,-d+1,fire());p(a-Math.sign(a),q+1,-d+2,fire())}}
        for(const a of[-3,3]){p(a,0,1,B('iron_block'));p(a,1,1,slab('polished_andesite'));p(a,0,-1,B('cauldron'));p(a,H-1,1,lit)}p(-w+1,0,d-1,B('barrel',{facing:'up',open:'false'}));p(w-1,0,d-1,B('chest',{facing:DIRN[F(0)]}));p(w-1,0,d-2,B('gold_block'));for(let j=-d+3;j<d;j+=4)p(0,0,j,B('iron_trapdoor',{facing:'north',half:'bottom',open:'false'}));break}
      case'greatgate':{const w=[2,3,5][s],H=[6,9,15][s],D=1+(s>1?1:0);for(let i=-w-3;i<=w+3;i++)for(let q=0;q<H+4;q++)for(let j=-D;j<=D;j++){const a=Math.abs(i),arch=H-Math.max(0,a-1)*(a>w-2?1:.35),open=a<=w&&q<arch;if(open){p(i,q,j,0);continue}if(q>H+3-Math.max(0,a-w)*1.4||(Math.abs(j)===D&&a>w+2&&q%5===4))continue;const rim=a<=w+1&&q<arch+1.2;p(i,q,j,rim?AN:q%5===2&&Math.abs(j)===D&&a===w+2?GO:Math.abs(j)===D&&q>H&&(i+q)%3===0&&a<w?B('sea_lantern'):q%5===4?PB:DS)}
        for(const e of[-1,1]){for(let j=0;j<=w-1;j++)for(let q=0;q<H-2;q++)p(e*(w),q,D+1+j,(q%4===1||j===w-1)?GO:B('dark_oak_planks'));for(let q=0;q<2+s;q++)p(e*(w+3),q,D+2,B('stone_bricks'));p(e*(w+3),2+s,D+2,fire())}break}
      case'dragon':{ // asleep on its gold
        const K=[1,1.55,2.35][s],red=(i,j,q)=>B(jit(i*3,j*3,q*3)<.22?'red_wool':'red_concrete'),bel=B('orange_concrete'),R=4.4*K;
        for(let i=-Math.ceil(R*1.3);i<=R*1.3;i++)for(let j=-Math.ceil(R*1.3);j<=R*1.3;j++){const d=Math.hypot(i,j),t=1.6*K*(1-(d/(R*1.3))**2)+jit(i,0,j)*1.2-.7;for(let q=0;q<t;q++){const e=jit(i,q+5,j);p(i,q,j,e<.7?GO:e<.78?B('chest',{facing:'south'}):e<.84?B('emerald_ore'):e<.9?B('diamond_ore'):B('yellow_terracotta'))}}
        const b0=1.5*K,at0=(X,Y,Z,w)=>ball(X,b0+Y,Z,w,red);
        for(let n=-6;n<=6;n++)at0(0,2.6*K+Math.cos(n/4)*.5*K,n*.42*K,1.75*K*Math.sqrt(1-(n/7.5)**2)+.2);for(let n=-5;n<=5;n++)for(let i=-1;i<=1;i++)p(Math.round(i*K*.7),Math.round(b0+1.1*K),Math.round(n*.4*K),bel);
        for(let n=0;n<=16;n++){const t=n/16;at0(0,3*K+t*3.4*K,2.3*K+Math.sin(t*2.2)*1.9*K,K*(1.15-.4*t));if(n%3===0)p(0,Math.round(b0+3.9*K+t*3.5*K),Math.round(1.6*K+Math.sin(t*2.2)*1.9*K-t*K*.4),B('black_concrete'))}
        const hy=b0+6.7*K,hz=4.5*K;ball(0,hy,hz,K*.95,red);for(let n=0;n<=4;n++)ball(0,hy-.25*K-n*.05*K,hz+n*.45*K,K*(.62-n*.05)+.2,red);for(const e of[-1,1]){p(Math.round(e*K*.75),Math.round(hy+.35*K),Math.round(hz+.75*K),B('yellow_concrete'));for(let q=0;q<=K*1.8;q++)p(Math.round(e*(K*.55+q*.25)),Math.round(hy+K*.8+q*.6),Math.round(hz-K*.3-q*.8),B('bone_block',{axis:'y'}));for(let n=0;n<3;n++)p(Math.round(e*K*.35),Math.round(hy-.85*K),Math.round(hz+(1+n*.45)*K),B('quartz_block'))}
        for(let n=0;n<=26;n++){const t=n/26,X=Math.sin(t*2.6)*3.6*K,Z=-2.4*K-Math.sin(t*1.9)*3.4*K;at0(X,2.3*K*(1-t)**1.6-.2*K,Z,K*(1.25-1.05*t)+.15);if(n===26)for(const[u,v]of[[0,1],[1,0],[0,-1],[1,1]])p(Math.round(X)+u,Math.round(b0+v),Math.round(Z),bel)}
        for(const e of[-1,1])for(const f of[-1.7,1.9]){for(let n=0;n<=5;n++)at0(e*K*(1.5+Math.sin(n/5*3)*.35),2.4*K-n*.52*K,f*K+n*.06*K,K*.62);for(const u of[-1,0,1])p(Math.round(e*K*1.6+u*K*.4),Math.round(b0-.5*K),Math.round(f*K+K*.95),B('black_concrete'))}
        for(const e of[-1,1]){const L=6*K;for(let u=0;u<=L;u+=.5){const t=u/L,Y=b0+4*K+Math.sin(t*2.1)*3.2*K,z0=1.4*K-t*t*2.4*K,ch=(1-t*.72)*(4.6+Math.abs(Math.sin(t*3*3.1416))*-1.3)*K;for(let v=0;v<=ch;v+=.6){const rib=v<.8||Math.abs((t*3)%1-.02)<.09;p(Math.round(e*(1.1*K+u)),Math.round(Y-v*.16),Math.round(z0-v),rib?B('red_concrete'):bel)}}}break}
      case'greattree':{const R=[1.6,2.6,3.7][s],P=[8,13,19][s],H=[13,20,29][s],C=[6,9,12.5][s],ri=Math.ceil(R),bark=log('oak_log'),pl=B('birch_planks');
        for(let q=-1;q<H;q++){const e=R+(q<4?(4-q)*.42:0)-(q>P?(q-P)/(H-P)*R*.35:0);for(let i=-ri-3;i<=ri+3;i++)for(let j=-ri-3;j<=ri+3;j++){const d=Math.hypot(i,j);if(d<=e+.2&&(q>=3||d<=R+.2||jit(i,9,j)<.62))p(i,q,j,bark)}}
        for(let i=-14;i<=14;i++)for(let j=-14;j<=14;j++)for(let q=-9;q<=9;q++){const d=Math.hypot(i,j)/C,e=q/(C*.62);if(d*d+e*e<.72+jit(i>>1,q>>1,j>>1)*.42&&(d*d+e*e>.3||jit(i,q,j)<.25)){const[X,Z]=spot(x,z,r,i,j);add(X,y+H+q,Z,LEAF('oak'),o)}}
        const W=R+[4,5.2,6.4][s],a0=1.57-P*2*.3,ang=(i,j)=>Math.atan2(j,i),near=(i,j)=>{for(let n=P*2-7;n<P*2-1;n++){const a=a0+n*.3;if(Math.abs(Math.atan2(Math.sin(ang(i,j)-a),Math.cos(ang(i,j)-a)))<.24)return true}return false};
        const ww=Math.ceil(W);for(let i=-ww;i<=ww;i++)for(let j=-ww;j<=ww;j++){const d=Math.hypot(i,j);if(d>W+.3||d<=R)continue;const st=d<R+2.9&&near(i,j);if(st){for(let q=0;q<4;q++)p(i,P+q,j,0);continue}for(let q=1;q<4;q++)p(i,P+q,j,0);p(i,P,j,pl);if(d>W-.75){const gap=Math.abs(i)<2||Math.abs(j)<2;if(!gap)p(i,P+1,j,B('birch_fence'));else if(Math.abs(i)===1&&Math.abs(j)>2||Math.abs(j)===1&&Math.abs(i)>2)p(i,P+1,j,0)}if(d>W-1.2&&(i+j*3)%5===0)p(i,P-1,j,lit)}
        for(let n=0;n<P*2;n++){const a=a0+n*.3,q=n>>1;for(const e of[R+1,R+2]){const X=Math.round(Math.cos(a)*e),Z=Math.round(Math.sin(a)*e);p(X,q,Z,n&1?pl:slab('birch'));for(let v=1;v<4;v++)if(q+v<P||near(X,Z))p(X,q+v,Z,0)}if(n%8===4){const X=Math.round(Math.cos(a)*(R+3)),Z=Math.round(Math.sin(a)*(R+3));p(X,q,Z,B('birch_fence'));p(X,q+1,Z,B('lantern',{hanging:'false'}))}}
        for(let n=0;n<4+s*2;n++){const a=n*2.1,X=Math.round(Math.cos(a)*(C*.72)),Z=Math.round(Math.sin(a)*(C*.72)),[u,v]=spot(x,z,r,X,Z);let q=y+H;while(q>y+P+4&&get(u,q,v))q--;for(let e=0;e<2;e++)if(!get(u,q-e,v))over(u,q-e,v,e?lit:B('birch_fence'),o)}break}
      case'wizard':{const R=[2.6,3.5,4.4][s],H=[14,21,30][s],off=q=>Math.round(Math.sin(q/H*3.1)*(s+.7)),w=Math.ceil(R)+1,wall=(i,q,j)=>{const e=jit(i,q,j);return B(q<2?'cobblestone':e<.62?'calcite':e<.8?'light_gray_concrete':'andesite')},rf='purpur';foot(-w+1,-w+1,w-1,w-1,(i,j)=>Math.hypot(i,j)<=R+.3?B('dark_oak_planks'):B('grass_block'));
        for(let q=0;q<H;q++){const top=q>=H-5,e=R+(top?1:0),a=off(q);for(let i=-w-1;i<=w+1;i++)for(let j=-w-1;j<=w+1;j++){const d=Math.hypot(i,j);if(d>e+.35)continue;if(d>e-.75){const win=(!i||!j)&&q%6>2&&q%6<5&&q>2;p(i+a,q,j,win?B('yellow_stained_glass'):top&&q===H-5?B('purpur_block'):wall(i,q,j))}else p(i+a,q,j,q%6===5||q===H-5?B('dark_oak_planks'):0)}}
        for(let q=0;q<H-4;q++){const a=off(q);p(a,q,-Math.round(R)+2,B('ladder',{facing:DIRN[F(2)]}));p(a,q,-Math.round(R)+1,B('dark_oak_planks'))}
        const T=Math.round(R*3.2);for(let q=0;q<=T;q++){const e=(R+2.2)*(1-q/(T+1))**.85,a=off(H)+Math.round((q/T)**2*(s+2));for(let i=-w-2;i<=w+2;i++)for(let j=-w-2;j<=w+2;j++){const d=Math.hypot(i,j);if(d<=e+.2&&(d>e-1.4||q>T-3))p(i+a,H+q,j,B(jit(i,q,j)<.1?'gold_block':'purpur_block'))}if(q===T)p(a,H+q+1,0,B('sea_lantern'))}
        const D=Math.round(R);for(const q of[0,1]){away(0,q,D,B('dark_oak_door',{facing:'north',half:q?'upper':'lower',hinge:'left',open:'false'}));for(const i of[-1,1])p(i,q,D+1,q?lit:0)}for(const i of[-1,0,1])away(i,2,D+1,stairs('purpur',0));
        for(let n=0;n<4+s;n++){const a=n*1.9,e=R+3.5,X=Math.round(Math.cos(a)*e),Z=Math.round(Math.sin(a)*e),q=Math.round(H*.45+n*2.3);p(X,q,Z,B('amethyst_block'));p(X,q+1,Z,B('purple_stained_glass'));p(X,q-1,Z,B('amethyst_block'))}
        for(let q=1;q<H-5;q+=6){p(off(q)+1,q+3,1,lit);p(off(q)-1,q===1?0:q-1,1,B('bookshelf'));p(off(q)-1,q===1?1:q,1,B('bookshelf'))}p(off(H),H-4,1,B('cauldron'));break}
      case'portal':{const R=[2,3,5][s];foot(-R-1,-2,R+1,2,B('smooth_quartz'));for(let i=-R-1;i<=R+1;i++)for(let q=-1;q<=2*R+2;q++){const d=Math.hypot(i,q-R);if(d<=R+1.3&&d>R+.2&&q>=0){p(i,q,0,B((i*3+q)%5===0?'sea_lantern':'purpur_block'));if(s&&(i+q)%3===0)p(i,q,1,slab('purpur'))}else if(d<=R+.2&&q>=0)p(i,q,0,B(jit(i,q,0)<.4?'magenta_stained_glass':'purple_stained_glass'))}for(let i=-R;i<=R;i++){away(i,0,1,slab('smooth_quartz'));away(i,0,2,stairs('smooth_quartz',0))}for(const a of[-R-2,R+2]){for(let q=0;q<R;q++)p(a,q,0,B('quartz_pillar',{axis:'y'}));p(a,R,0,B('amethyst_block'))}break}
      // ---- monastery, pirates, the drowned city, the fair
      case'bellpost':{const w=[1,1,2][s],H=[4,5,6][s],lg=log('dark_oak_log');foot(-w-1,-1,w+1,1,B('stone_bricks'));for(const e of[-1,1])for(let q=0;q<H;q++)p(e*(w+1),q,0,lg);for(let i=-w;i<=w;i++)p(i,H-1,0,B('dark_oak_planks'));for(let i=-w-2;i<=w+2;i++){away(i,H,-1,stairs('dark_oak',2));away(i,H,1,stairs('dark_oak',0));p(i,H,0,B('dark_oak_planks'))}away(0,H-2,0,B('bell',{attachment:'ceiling',facing:'north',powered:'false'}));if(w>1)for(const e of[-1,1])p(e,H-2,0,lit);break}
      case'abbey':{const w=[3,4,5][s],L=[7,10,13][s],H=[6,8,11][s],T=[13,18,25][s],tw=[2,2,3][s],st=(i,j,q)=>B(jit(i,j,q)<.7?'stone_bricks':jit(i,j,q)<.85?'cracked_stone_bricks':'mossy_stone_bricks'),pane=(i,j,q)=>B(['red','yellow','blue','purple'][(j+Math.abs(i+q))%4]+'_stained_glass_pane');
        foot(-w,-L,w,L,(i,j)=>Math.abs(i)<w&&Math.abs(j)<L?B((i+j)&1?'polished_andesite':'stone_bricks'):B('cobblestone'));box(-w+1,0,-L+1,w-1,H+w-2,L-1,0);
        for(let j=-L;j<=L;j++)for(let q=0;q<H;q++)for(const e of[-1,1]){const win=Math.abs(j)<L-1&&(j+40)%4===2&&q>1&&q<H-2;p(e*w,q,j,win?pane(e,q,j):st(e*w,q,j));if((j+40)%4===0&&Math.abs(j)<L){if(q<H-2)p(e*(w+1),q,j,B('stone_bricks'));else if(q===H-2)away(e*(w+1),q,j,stairs('stone_brick',e>0?3:1))}}
        for(const e of[-1,1])for(let i=-w;i<=w;i++)for(let q=0;q<H+w-Math.abs(i);q++){const rose=q>1&&Math.hypot(i,q-H+1)<w-1.4;p(i,q,e*L,rose?pane(i,q,0):st(i,q,e*L))}
        for(let r=0;r<=w+1;r++)for(let j=-L-1;j<=L+1;j++){const i=w+1-r;if(!i){p(0,H+r-1,j,slab('dark_oak','bottom'));p(0,H+r-2,j,B('dark_oak_planks'));continue}for(const e of[-1,1])away(e*i,H-1+r,j,stairs('dark_oak',e>0?3:1))}
        for(let q=-1;q<T;q++)for(let i=-tw;i<=tw;i++)for(let j=-tw;j<=tw;j++){const ed=Math.max(Math.abs(i),Math.abs(j))===tw,Z=L+tw+j,co=Math.abs(i)===tw&&Math.abs(j)===tw;if(q<0){const[X,Q]=spot(x,z,r,i,Z);if(!cellAt(X,y-1,Q))over(X,y-1,Q,B('stone_bricks'),o);continue}if(!ed){p(i,q,Z,q===T-5?B('dark_oak_planks'):0);continue}const op2=q>T-5&&q<T-1&&!co&&Math.abs(i)<tw&&Math.abs(j)<tw+1&&(Math.abs(i)<2&&Math.abs(j)===tw||Math.abs(j)<2&&Math.abs(i)===tw);p(i,q,Z,op2?0:q>2&&q<T-6&&q%5===3&&(!i||!j)?B('glass_pane'):st(i,q,Z))}
        p(0,T-1,L+tw,B('dark_oak_planks'));away(0,T-2,L+tw,B('bell',{attachment:'ceiling',facing:'north',powered:'false'}));for(let r=0;r<=tw+1;r++){const e=tw+1-r;for(let v=0;v<2;v++)for(let i=-e;i<=e;i++)for(let j=-e;j<=e;j++)if(Math.max(Math.abs(i),Math.abs(j))===e||r===0&&!v)p(i,T+r*2+v,L+tw+j,B('dark_oak_planks'))}for(let q=0;q<3;q++)p(0,T+tw*2+4+q,L+tw,B('cobblestone_wall'));for(const e of[-1,1])p(e,T+tw*2+5,L+tw,B('cobblestone_wall'));
        for(const Z of[L,L+2*tw])for(let q=0;q<3;q++)for(let i=-(tw>2?1:0);i<=(tw>2?1:0);i++)if(q<2||tw>2)p(i,q,Z,0);if(tw<3)for(const q of[0,1])away(0,q,L+2*tw,B('dark_oak_door',{facing:'north',half:q?'upper':'lower',hinge:'left',open:'false'}));for(let j=0;j<3;j++)for(let i=-1;i<2;i++){const[X,Q]=spot(x,z,r,i,L+2*tw+1+j);if(!cellAt(X,y-1,Q)&&get(X,y-1,Q))over(X,y-1,Q,B('stone_bricks'),o)}
        for(let j=-L+5;j<L-2;j+=2)for(let i=1;i<w-1;i++)for(const e of[-1,1])away(i*e,0,j,stairs('dark_oak',2));for(let j=-L+2;j<L;j+=5){p(0,H+w-3,j,B('dark_oak_fence'));p(0,H+w-4,j,lit)}for(let i=-1;i<2;i++)p(i,0,-L+2,B('smooth_quartz'));p(0,1,-L+2,B('lantern',{hanging:'false'}));for(const i of[-2,2])p(i,0,-L+2,B('lantern',{hanging:'false'}));for(let j=-L+4;j<L+tw*2;j++)p(0,0,j,B('red_carpet'));away(0,0,-L+3,B('lectern',{facing:'south',has_book:'false',powered:'false'}));break}
      case'garth':{const R=[5,7,9][s];foot(-R,-R,R,R,(i,j)=>Math.max(Math.abs(i),Math.abs(j))>R-3?B((i+j)&1?'stone_bricks':'polished_andesite'):!i||!j?B('cobblestone'):B('grass_block'));
        for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){const m=Math.max(Math.abs(i),Math.abs(j)),c=Math.abs(i)===m?j:i,gap=Math.abs(c)<2;if(m===R){for(let q=0;q<4;q++)if(!(gap&&q<3))p(i,q,j,B(q<3&&(c+40)%4===2&&q>0?'glass_pane':'stone_bricks'))}else if(m===R-3){const post=(c+40)%3===0&&!gap||Math.abs(i)===Math.abs(j);for(let q=0;q<3;q++)if(post||q===0&&!gap)p(i,q,j,B('cobblestone_wall'));p(i,3,j,B('stone_bricks'))}else if(m>R-3)p(i,0,j,0);if(m>=R-3){const e=R+1-m;if(m===R)away(i,4,j,slab('dark_oak'));else p(i,4,j,e>2?slab('dark_oak','top'):B('dark_oak_planks'));if(m===R-1&&(c+40)%5===0)p(i,3,j,lit)}}
        for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]])p(a,0,b,B('cobblestone_wall'));{const[X,Z]=spot(x,z,r,0,0);if(!cellAt(X,y-1,Z))set(X,y-1,Z,B('water'),o)}for(let i=-R+4;i<=R-4;i++)for(let j=-R+4;j<=R-4;j++)if(i&&j&&(Math.abs(i)>1||Math.abs(j)>1)&&jit(i,0,j)<.42)p(i,0,j,jit(i,1,j)<.3?LEAF('oak'):B(PLANTS[Math.floor(jit(i,2,j)*6)]));break}
      case'galleon':case'wreck':{const wr=k==='wreck',L=[9,13,18][s],W=[2.6,3.7,5][s],D=[3,4,5][s],dk=1+(s>0?1:0),gone=(i,q,j)=>wr&&(jit(i>>1,q>>1,j>>1)<.34||j>L*.35&&q>dk-2||q>dk&&jit(i,q,j)<.5),pl=(i,q,j)=>B(q===dk?'dark_oak_planks':(q+20)%3===0?'dark_oak_planks':'spruce_planks'),cy=wr?1:0;
        const wd=j=>{const t=j/L;return t>0?W*Math.sqrt(Math.max(0,1-t**2.4)):W*(1-.28*t*t)};
        for(let j=-L;j<=L;j++){const e=wd(j),up=j>L*.72?1:0,aft=j<-L*.5?[2,3,3][s]:0;for(let q=-D;q<=dk+aft+1+up;q++){const bow=q<0?1-(q/(D+.6))**2*.75:1,f=e*bow,wi=Math.floor(f+.25);if(f<.4&&q<0)continue;for(let i=-wi;i<=wi;i++){const side=Math.abs(i)===wi,floor=q===-D||q===dk||aft&&q===dk+aft,end=j===-L||j===L,rail=q===dk+aft+1+up;if(gone(i,q,j))continue;if(rail){if(side||end)p(i,q+cy,j,B(j&1&&!end?'dark_oak_fence':'dark_oak_planks'));continue}if(side||end||floor||(j===Math.round(-L*.5)&&q>dk)){const win=j===-L&&q>dk&&q<dk+aft&&i&&Math.abs(i)<wi;p(i,q+cy,j,win?B('glass_pane'):q===-D||j===L?B('dark_oak_planks'):pl(i,q,j))}else if(q<=dk+aft)p(i,q+cy,j,0)}}}
        if(!wr)for(const q of[0,1])away(0,dk+1+q,Math.round(-L*.5),B('dark_oak_door',{facing:'north',half:q?'upper':'lower',hinge:'left',open:'false'}));
        for(let q=0;q<[4,5,7][s]&&!wr;q++)p(0,dk+1+(q>>1),L+1+q,log('dark_oak_log','z'));
        const M=s?[-.32,.12,.56]:[-.2,.42];M.forEach((t,n)=>{const j=Math.round(t*L),H=wr?[4,7,3][n]:[[9,8],[14,17,13],[20,24,18]][s][n];for(let q=dk+1;q<dk+H;q++)p(wr&&q>dk+3?1:0,q+cy,j,log('spruce_log'));if(wr)return;const c=n===1?'white_wool':jit(n,1,1)<.5?'black_wool':'white_wool';for(const[a,b,f]of s?[[.28,.58,1],[.64,.9,.7]]:[[.32,.86,1]]){const q0=Math.round(dk+H*a),q1=Math.round(dk+H*b),hw=Math.round(W*1.25*f)+1;for(let i=-hw;i<=hw;i++)p(i,q1,j,log('spruce_log','x'));for(let q=q0;q<q1;q++)for(let i=-hw+1;i<hw;i++){const bulge=q>q0&&q<q1-1?1:0;p(i,q,j+bulge,B(c))}}if(n===1){for(let i=0;i<4;i++)for(let q=0;q<3;q++)p(1+i,dk+H-1+q,j,B((i+q*2)%5===2?'white_wool':'black_wool'));p(0,dk+H,j,log('spruce_log'));p(0,dk+H+1,j,log('spruce_log'))}});
        if(!wr){for(const j of[Math.round(-L*.15),Math.round(L*.3)])for(const e of[-1,1]){const wi=Math.floor(wd(j)+.25);if(wi>1){p(e*wi,dk+1,j,B('black_terracotta'));p(e*(wi+1),dk+1,j,B('black_terracotta'))}}for(const e of[-1,1])p(e,dk+[2,3,3][s]+2,-L,B('lantern',{hanging:'false'}));p(0,-D+1,-1,B('chest',{facing:'south',type:'single'}));for(let j=-3;j<4;j+=2)p(1,-D+1,j,B('barrel',{facing:'up',open:'false'}))}else{p(0,-D+2,0,B('chest',{facing:'south',type:'single'}));for(let n=0;n<5;n++)p(Math.round(jit(n,1,2)*W*2-W),-D+1+cy,Math.round(jit(n,2,2)*L-L/2),B('barrel',{facing:'up',open:'false'}))}break}
      case'skullrock':{const R=[4,6,8.5][s],Y=R*.72,w=Math.ceil(R),bone=(i,j,q)=>B(jit(i>>1,j>>1,q>>1)<.22?'andesite':jit(i,j,q)<.75?'stone':'cobblestone'),hw=Math.round(R*.42);foot(-w,-w,w,w,(i,j)=>Math.hypot(i,j)<R*.95?B('stone'):B('sand'));
        for(let i=-w;i<=w;i++)for(let q=0;q<=Math.ceil(Y+R);q++)for(let j=-w-1;j<=w;j++){const face=j>R*.2&&q<Y*.55?.8:1,d=Math.hypot(i/face,(q-Y)*1.02,j*(j>0?1.08:.95))/R;if(d>1||q<Y&&Math.hypot(i,j)>R*(.98))if(!(q<Y*.7&&Math.hypot(i/(R*.62),(j-R*.25)/(R*.62))<1))continue;const eye=j>R*.35&&Math.hypot(Math.abs(i)-R*.4,(q-Y*1.12)*1.1)<R*.25,nose=j>R*.6&&Math.abs(i)<=(Y*.86-q)*.5+.4&&q<Y*.86&&q>Y*.55,mouth=q<Math.max(3,Y*.45)&&Math.abs(i)<=hw&&j>-R*.45,inn=d<.68&&q<Y*1.1&&Math.abs(i)<R*.55;p(i,q,j,mouth||eye||nose||inn&&q>=0?0:bone(i,q,j))}
        const mt=Math.ceil(Math.max(3,Y*.45));for(let i=-hw;i<=hw;i++)if(i%2===0)p(i,mt-1,Math.round(R*.86),B('smooth_quartz'));for(const e of[-1,1]){const X=Math.round(e*R*.4),q=Math.round(Y*1.12-R*.25);p(X,q-1,Math.round(R*.45),bone(1,1,1));p(X,q,Math.round(R*.45),B('lantern',{hanging:'false'}))}p(0,0,-Math.round(R*.3),B('chest',{facing:'south',type:'single'}));p(1,0,-Math.round(R*.3),GO);p(-1,0,-Math.round(R*.3),B('barrel',{facing:'up',open:'false'}));break}
      case'cannon':{const n=[1,1,2][s];for(let j=-1;j<=n+1;j++)p(0,1,j,B(j===-1?'black_concrete':'black_terracotta'));for(const e of[-1,1]){p(e,0,0,B('dark_oak_planks'));if(s)p(e,0,n,B('dark_oak_planks'));p(e,1,0,slab('dark_oak'))}p(0,0,0,B('dark_oak_planks'));if(s)p(0,0,n,B('dark_oak_planks'));p(2,0,-1,B('black_concrete'));if(s){p(2,0,0,B('black_concrete'));p(2,1,0,B('black_concrete'));p(-2,0,-1,B('barrel',{facing:'up',open:'false'}))}break}
      case'treasure':{const w=[2,3,4][s];foot(-w,-w,w,w,(i,j)=>Math.hypot(i,j)>w+.4?B('grass_block'):Math.abs(i)===Math.abs(j)&&Math.abs(i)>0?B('red_terracotta'):B('sand'));{const[X,Z]=spot(x,z,r,0,0);if(!cellAt(X,y-1,Z))set(X,y-1,Z,B('chest',{facing:'south',type:'single'}),o)}p(1,0,w,B('barrel',{facing:'up',open:'false'}));p(w,0,0,B('spruce_fence'));p(w,1,0,B('spruce_fence'));p(w,2,0,B('black_wool'));if(s)p(w,2,1,B('black_wool'));if(s>1){p(-w,0,1,GO);p(-w,0,0,B('chest',{facing:'east',type:'single'}))}break}
      case'ruin':{const R=[3,5,8][s],H=[4,7,11][s],wt=(i,j,q)=>B(jit(i,j,q)<.45?'stone_bricks':jit(i,j,q)<.65?'mossy_stone_bricks':jit(i,j,q)<.82?'cracked_stone_bricks':(town.sea.has(x+','+z)?'prismarine_bricks':'mossy_cobblestone')),n=[4,6,8][s];foot(-R,-R,R,R,(i,j)=>Math.hypot(i,j)<R+.5&&jit(i,3,j)<.72?wt(i,0,j):B(jit(i,4,j)<.5?'gravel':town.sea.has(x+','+z)?'sand':'grass_block'));
        for(let e=0;e<n;e++){const a=e/n*6.283+.4,X=Math.round(Math.cos(a)*R),Z=Math.round(Math.sin(a)*R),h2=Math.round(H*(.3+jit(e,8,1)*.7));for(let q=0;q<h2;q++){p(X,q,Z,wt(X,q,Z));if(s>1)for(const[u,v]of DV)if(q===0||q===h2-1&&h2>H*.8)p(X+u,q,Z+v,wt(X+u,q,Z))}if(h2>=H*.75&&s){const a2=(e+1)/n*6.283+.4,X2=Math.round(Math.cos(a2)*R),Z2=Math.round(Math.sin(a2)*R),m=Math.max(Math.abs(X2-X),Math.abs(Z2-Z));for(let u=0;u<m*(.4+jit(e,2,2)*.6);u++)p(Math.round(X+(X2-X)*u/m),h2,Math.round(Z+(Z2-Z)*u/m),wt(u,h2,e))}else for(let u=1;u<4;u++)if(jit(e,u,5)<.6)p(X+Math.round(Math.cos(a+1)*u),0,Z+Math.round(Math.sin(a+1)*u),wt(u,0,e))}
        if(s)for(let q=0;q<3;q++)for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(q<1||!i&&!j)p(i,q,j,wt(i,q,j));break}
      case'temple':{const w=[4,6,8][s],L=[6,9,12][s],H=[5,8,11][s],wh=(i,j,q)=>B(jit(i,j,q)<.62?'smooth_quartz':jit(i,j,q)<.8?'calcite':jit(i,j,q)<.92?(town.sea.has(x+','+z)?'prismarine_bricks':'mossy_cobblestone'):'mossy_stone_bricks'),fall=(i,j,q)=>jit(i>>1,j>>1,q>>1)<.16;foot(-w-2,-L-2,w+2,L+2,wh);box(-w-1,0,-L-1,w+1,0,L+1,wh);box(-w,1,-L,w,1,L,wh);
        const col=(X,Z,h2)=>{for(let q=2;q<2+h2;q++)p(X,q,Z,B('quartz_pillar',{axis:'y'}))};for(let j=-L;j<=L;j+=3)for(const e of[-1,1])col(e*w,j,fall(e,0,j*2)?2+Math.floor(jit(e,1,j)*3):H);for(let i=-w+Math.floor(w%3||3);i<w;i+=3)for(const e of[-1,1])if(Math.abs(i)>0)col(i,e*L,H);
        for(let i=-w-1;i<=w+1;i++)for(let j=-L-1;j<=L+1;j++){const m=Math.abs(i)>=w||Math.abs(j)>=L;if(m&&!fall(i,9,j))p(i,2+H,j,wh(i,H,j));for(let q=1;q<=(w+1-Math.abs(i))*.5;q++)if((Math.abs(j)===L+1||q+1>(w+1-Math.abs(i))*.5)&&!fall(i,q+20,j))p(i,2+H+q,j,wh(i,q,j))}
        for(let i=-w+3;i<=w-3;i++)for(let q=2;q<H;q++)if(Math.abs(i)>0||q>4)p(i,q,-L+4,wh(i,q,1));p(0,2,-L+6,GO);p(0,3,-L+6,B('sea_lantern'));for(const e of[-1,1]){p(e*2,2,-L+6,B('sea_lantern'));p(e*(w-2),2,L-3,B('sea_lantern'))}break}
      case'kelp':case'coral':{const lv=town.sea.get(x+','+z)%100||0;if(!lv)break;if(k==='kelp'){const n=[3,7,12][s];for(let e=0;e<n;e++){const i=Math.round(Math.cos(e*2.4)*Math.sqrt(e)),j=Math.round(Math.sin(e*2.4)*Math.sqrt(e)),[X,Z]=spot(x,z,r,i,j),h0=ht(X,Z);if(get(X,h0,Z)||cellAt(X,h0,Z))continue;const H=Math.round((lv-h0-2)*(.35+jit(e,1,1)*.55));for(let q=0;q<H;q++){if(get(X,h0+q,Z))break;set(X,h0+q,Z,B(q<H-1&&!get(X,h0+q+1,Z)?'kelp_plant':'kelp',{}),o);if(q<H-1&&get(X,h0+q+1,Z))break}}}
        else{const sp=(a,b,c,d)=>{const q=spot(x,z,r,a,c);if(town.sea.has(q.join())&&y+b>=ht(...q))p(a,b,c,d)},col=['tube','brain','bubble','fire','horn'],n=[3,6,11][s];for(let e=0;e<n;e++){const c=B(col[Math.floor(jit(e,3,3)*5)]+'_coral_block'),a=e*2.4,d=Math.sqrt(e)*1.25;let X=Math.round(Math.cos(a)*d),Z=Math.round(Math.sin(a)*d);const H=1+Math.floor(jit(e,4,4)*[2,4,6][s]);for(let q=0;q<H;q++){sp(X,q,Z,c);if(q&&jit(e,q,6)<.45)sp(X+(jit(e,q,7)<.5?1:-1),q,Z,c);if(q&&jit(e,q,8)<.45)sp(X,q,Z+(jit(e,q,9)<.5?1:-1),c)}}}break}
      case'seadome':{const R=[9,13,17][s],lv=town.sea.get((x+R+1)+','+z)%100||0;for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){const d=Math.hypot(i,j);if(d>R+.4)continue;const t=domeTop(R,d),t2=Math.min(domeTop(R,Math.hypot(Math.abs(i)+1,j)),domeTop(R,Math.hypot(i,Math.abs(j)+1)));for(let q=0;q<=t;q++){const sh=q===t||q>t2;if(!sh)continue;const rib=(!i||!j||Math.abs(i)===Math.abs(j))||q<1;p(i,q,j,B(rib?(q<1?'prismarine_bricks':'dark_prismarine'):'light_blue_stained_glass'))}}
        const top=domeTop(R,0);if(lv)for(let q=0;q<lv+3-0;q++){if(q>=top)for(const[a,b]of DV)p(a,q,b,B(q<lv+1?'light_blue_stained_glass':'air'));if(q<lv+1)away(0,q,0,B('ladder',{facing:'south'}));p(0,q,-1,B('dark_prismarine'))}if(lv){for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(i||j)p(i,lv+1-1,j,i||j!==-1?B('spruce_planks'):B('dark_prismarine'));away(0,lv,0,B('ladder',{facing:'south'}));for(const a of[-2,2])for(const b of[-2,2]){p(a,lv+1,b,B('spruce_fence'));p(a,lv+2,b,B('lantern',{hanging:'false'}))}p(0,lv+1,-1,0);p(0,lv+2,-1,0)}break}
      case'carousel':{const R=[4,6,8][s],H=[4,5,7][s];foot(-R,-R,R,R,(i,j)=>Math.hypot(i,j)<=R+.4?B('dark_oak_planks'):B('polished_andesite'));for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){const d=Math.hypot(i,j),a=Math.floor((Math.atan2(j,i)+3.15)/6.3*12)%2;if(d>R+.4)continue;p(i,0,j,slab(d>R-.7?'quartz':'spruce'));if(d<1.3)for(let q=0;q<H;q++)p(i,q,j,B(q%2?'yellow_concrete':'red_concrete'));for(let q=0;q<=Math.ceil(R*.6);q++){const e=(R+.8)*(1-q/(R*.6+1));if(d<=e+.3&&d>e-1.6)p(i,H+q,j,B((a?'red':'white')+'_wool'))}if(d>R-.8&&jit(i,0,j)<.5)p(i,H-1,j,B((i+j)&1?'sea_lantern':'yellow_concrete'))}
        p(0,H+Math.ceil(R*.6)+1,0,GO);const n=[4,8,10][s];for(let e=0;e<n;e++){const a=e/n*6.283,X=Math.round(Math.cos(a)*(R-1.6)),Z=Math.round(Math.sin(a)*(R-1.6)),up=1+(e&1),c=['white','brown','black','light_gray'][e%4]+'_wool',tx=Math.round(-Math.sin(a)),tz=Math.round(Math.cos(a));for(let q=1;q<H;q++)p(X,q,Z,B('spruce_fence'));p(X,up,Z,B(c));p(X+(tx||0),up,Z+(tx?0:tz),B(c));p(X+(tx||0),up+1,Z+(tx?0:tz),B(c))}break}
      case'coaster':{coaster(h,away,foot,box);break}
      case'droptower':{const H=[16,25,36][s];foot(-2,-2,2,2,B('polished_andesite'));for(let q=0;q<H;q++)for(const a of[-1,1])for(const b of[-1,1]){p(a,q,b,B(q%6<3?'red_concrete':'white_concrete'));if(q%4===3)p(a,q,0,B('iron_bars')),p(0,q,b,B('iron_bars'))}const G2=Math.round(H*.62);for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const m=Math.max(Math.abs(i),Math.abs(j));if(Math.abs(i)===3&&Math.abs(j)===3)continue;if(m===2)p(i,G2,j,B('yellow_concrete'));if(m===3){away(i,G2,j,stairs('dark_oak',Math.abs(i)===3?(i>0?3:1):(j>0?0:2)))}}for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)p(i,H,j,B((i+j)&1?'yellow_concrete':'red_concrete'));for(let q=1;q<4;q++)p(0,H+q,0,B(q<3?'iron_bars':'sea_lantern'));for(const a of[-2,2])for(const b of[-2,2])p(a,H+1,b,B('sea_lantern'));for(const a of[-3,3]){p(a,0,0,B('spruce_fence'));p(a,1,0,lit?B('lantern',{hanging:'false'}):0)}break}
      case'circus':{const R=[5,8,11][s],H=[3,4,6][s],T=[4,6,8][s];foot(-R,-R,R,R,(i,j)=>Math.hypot(i,j)<R-.5?B(jit(i,0,j)<.8?'sand':'coarse_dirt'):B('grass_block'));for(let i=-R-1;i<=R+1;i++)for(let j=-R-1;j<=R+1;j++){const d=Math.hypot(i,j),c=B((Math.floor((Math.atan2(j,i)+3.15)/6.3*(s?16:12))%2?'red':'white')+'_wool');if(d<=R+.4)for(let q=0;q<H+T+2;q++){const e=q<H?R:(R+.7)*(1-(q-H)/(T+1))**.8;if(d>e+.35)continue;const sh=q<H?d>e-.75:d>e-1.5||q>=H+T;const door=q<3&&Math.abs(i)<2&&j>0;p(i,q,j,sh&&!door?c:0)}}
        for(let q=0;q<H+T;q++)p(0,q,0,log('spruce_log'));for(let q=0;q<3;q++)p(0,H+T+1+q,0,B('spruce_fence'));p(1,H+T+3,0,B('yellow_wool'));p(2,H+T+3,0,B('yellow_wool'));const g=Math.round(R*.45);for(let e=0;e<20;e++){const a=e/20*6.283,X=Math.round(Math.cos(a)*g),Z=Math.round(Math.sin(a)*g);if(Z<g-.5||Math.abs(X)>1)p(X,0,Z,slab('smooth_quartz'))}for(let e=0;e<28;e++){const a=e/28*6.283,X=Math.round(Math.cos(a)*(R-2)),Z=Math.round(Math.sin(a)*(R-2));if(Z<0||Math.abs(X)>2)away(X,0,Z,stairs('spruce',Math.abs(X)>Math.abs(Z)?(X>0?1:3):(Z>0?2:0)))}for(const[a,b]of DV)p(a,H,b,lit);break}
      case'parkgate':{const w=[2,3,4][s],H=[6,8,11][s];for(const e of[-1,1]){for(let q=0;q<H;q++)for(let i=0;i<2;i++)for(let j=-1;j<1;j++)p(e*(w+1+i),q,j,B(q%4<2?'magenta_concrete':'white_concrete'));for(let r=0;r<3;r++)for(let i=-1+r;i<=2-r;i++)for(let j=-2+r;j<=1-r;j++)p(e*(w+1)+(e>0?i:-i),H+r,j,B(r&1?'white_wool':'light_blue_wool'));p(e*(w+1),H+2,0,GO)}for(let i=-w;i<=w;i++){const q=H-3+Math.round((1-(i/(w+1))**2)*2);p(i,q,0,B('light_blue_concrete'));p(i,q+1,0,B((i+w)&1?'sea_lantern':'yellow_concrete'));p(i,q+2,0,B('light_blue_concrete'))}for(let i=-w;i<=w;i++)for(let j=-2;j<3;j++){const[X,Z]=spot(x,z,r,i,j);if(!cellAt(X,y-1,Z))over(X,y-1,Z,B((i+j)&1?'pink_concrete':'white_concrete'),o)}break}
      case'balloon':{const R=[2.6,4,5.6][s],Y=[9,13,18][s],w=Math.ceil(R),c=[['red','white'],['light_blue','yellow'],['orange','purple']][(x+z)%3];for(let i=-w;i<=w;i++)for(let q=-w-2;q<=w;q++)for(let j=-w;j<=w;j++){const sq=q<0?1-(-q/(w+3))**2*.75:Math.sqrt(Math.max(0,1-(q/(R+.4))**2)),d=Math.hypot(i,j);if(d<=R*sq+.3&&(d>R*sq-1.2||q===w))p(i,Y+q,j,B(c[Math.floor((Math.atan2(j,i)+3.15)/6.3*10)%2]+'_wool'))}const b=Y-w-5;for(const a of[-1,1])for(const e of[-1,1])for(let q=1;q<4;q++)p(a,b+q,e,B('spruce_fence'));for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){p(i,b,j,B('spruce_planks'));if(i||j)p(i,b+1,j,B('spruce_planks'))}p(0,b+3,0,B('campfire',{facing:'north',lit:'true',signal_fire:'false'}));p(0,b+2,0,B('iron_bars'));for(let q=0;q<b;q++)p(0,q,0,B('iron_bars'));p(1,0,0,B('stone_bricks'));p(-1,0,0,B('stone_bricks'));break}
      // ---- stations, vineyards, ruins, caravans and winter
      case'station':{const L=[4,6,9][s],PL=B('spruce_planks');for(let i=-L;i<=L;i++)for(let j=-5;j<=-1;j++){p(i,0,j,j===-1?B('polished_andesite'):PL);const[X,Z]=spot(x,z,r,i,j);down(X,y-1,Z,()=>B('cobblestone'),o);for(let q=1;q<6;q++)p(i,q,j,0)}for(const e of[-1,1])for(let j=-4;j<=-2;j++)away(e*(L+1),0,j,stairs('spruce',e>0?3:1));
        for(let i=-L;i<=L;i++){away(i,4,-6,stairs('dark_oak',2));for(let j=-5;j<=-2;j++)p(i,4,j,B('dark_oak_planks'));away(i,4,-1,stairs('dark_oak',0))}for(let i=-L+1;i<=L-1;i+=L-1)for(let q=1;q<4;q++)p(i,q,-2,log('stripped_spruce_log'));
        const w=[2,3,4][s];for(let i=-w;i<=w;i++)for(let q=1;q<4;q++)p(i,q,-5,q===2&&i&&Math.abs(i)<w?B('glass_pane'):B('bricks'));for(const e of[-1,1])for(let q=1;q<4;q++)p(e*L,q,-5,log('stripped_spruce_log'));for(const e of[-1,1]){away(e*(w-1),1,-4,stairs('spruce',0));p(e*(L-1),1,-4,B('barrel',{facing:'up',open:'false'}));p(e*(L-1),3,-3,lit)}p(0,3,-3,lit);if(s)away(0,3,-2,B('bell',{attachment:'ceiling',facing:'north',powered:'false'}));if(s>1){p(L-1,2,-4,B('barrel',{facing:'up',open:'false'}));p(-L+2,1,-4,B('hay_block',{axis:'y'}))}break}
      case'vines':{const L=[3,5,7][s];for(let i=-L;i<=L;i++){const[X,Z]=spot(x,z,r,i,0);if(cellAt(X,y-1,Z)||ht(X,Z)!==y)continue;over(X,y-1,Z,B('coarse_dirt'),o);const post=(i+L)%3===0;if(post){p(i,0,0,B('spruce_fence'));p(i,1,0,B('spruce_fence'));if(jit(i,2,0)<.6)p(i,2,0,LEAF('oak'))}else if(jit(i,1,0)<.88)p(i,1,0,LEAF(jit(i,3,0)<.25?'spruce':'oak'))}break}
      case'winepress':{const w=[1,1,2][s];foot(-w-1,-w-1,w+1,w+1,B('cobblestone'));for(const a of[-1,1])for(const b of[-1,1])for(let q=0;q<4;q++)p(a*(w+1),q,b*(w+1),log('spruce_log'));for(let i=-w-1;i<=w+1;i++)for(let j=-w-1;j<=w+1;j++)p(i,4,j,slab('dark_oak'));for(let i=-w-1;i<=w+1;i++)away(i,3,0,log('spruce_log','x'));p(0,0,0,B('cauldron'));p(0,2,0,B('spruce_fence'));p(0,1,0,B('spruce_slab',{type:'top'}));p(w,0,w,B('barrel',{facing:'up',open:'false'}));p(-w,0,w,B('barrel',{facing:'up',open:'false'}));p(-w,1,w,B('barrel',{facing:'up',open:'false'}));p(w,1,w,B('lantern',{hanging:'false'}));break}
      case'arena':{const R=[6,9,13][s],r0=R*.45,old=(i,q,j)=>B(jit(i,q,j)<.45?'stone_bricks':jit(i,q,j)<.65?'cracked_stone_bricks':jit(i,q,j)<.88?'mossy_stone_bricks':'mossy_cobblestone');
        for(let i=-R;i<=R;i++)for(let j=-3;j<=R;j++){const d=Math.hypot(i,j);if(d>R+.3)continue;if(d<r0){const[X,Z]=spot(x,z,r,i,j);if(!cellAt(X,y-1,Z))over(X,y-1,Z,B(jit(i,0,j)<.75?'smooth_stone':jit(i,1,j)<.5?'gravel':'grass_block'),o);continue}if(j<0)continue;const t=Math.floor((d-r0)/1.6),gone=jit(i>>1,9,j>>1)<.13?2:0,H=Math.max(0,t+1-gone);if(Math.abs(i)<1)continue;for(let q=0;q<H;q++)p(i,q,j,old(i,q,j));if(!H||jit(i,5,j)<.05)p(i,H,j,LEAF())}
        for(let j=Math.ceil(r0);j<=R;j++){const t=Math.floor((j-r0)/1.6);for(let q=0;q<t;q++)p(0,q,j,B('stone_bricks'));away(0,t,j,Math.floor((j-1-r0)/1.6)<t?stairs('stone_brick',2):slab('stone_brick'))}for(let i=-R+1;i<R;i+=3){const H=2+Math.floor(jit(i,3,-3)*[3,4,6][s]);for(let q=0;q<H;q++)p(i,q,-3,q?B('quartz_pillar',{axis:'y'}):B('smooth_quartz'))}break}
      case'camel':{const n=s+1;for(let c=0;c<n;c++){const X=c*6-(n-1)*3,Z=c%2,S1=B('smooth_sandstone'),lg=B('sandstone_wall'),up=jit(c,1,1)<.3?0:2;for(const a of[-1,1])for(let q=0;q<up;q++)p(X+a,q,Z,lg);for(let a=-1;a<2;a++)p(X+a,up,Z,S1);p(X,up+1,Z,S1);p(X+2,up,Z,S1);p(X+2,up+1,Z,lg);p(X+2,up+2,Z,S1);away(X+3,up+2,Z,slab('smooth_sandstone'));p(X-1,up+1,Z,B(['red','orange','cyan'][c%3]+'_carpet'))}break}
      case'rink':{const A=[4,6,9][s],C0=[3,4,6][s];for(let i=-A-1;i<=A+1;i++)for(let j=-C0-1;j<=C0+1;j++){const d=Math.hypot(i/(A+.4),j/(C0+.4)),e=Math.hypot(i/(A+1.5),j/(C0+1.5));if(e>1)continue;const[X,Z]=spot(x,z,r,i,j);if(cellAt(X,y-1,Z))continue;if(d<=1)over(X,y-1,Z,B('packed_ice'),o);else{over(X,y-1,Z,B('snow_block'),o);if(!(j>0&&Math.abs(i)<2))p(i,0,j,B('spruce_fence'));if((i+j*2+60)%7===0&&!(j>0&&Math.abs(i)<2))p(i,1,j,B('lantern',{hanging:'false'}))}}break}
      case'leverbridge':leverBridge(h);break;
      case'library':secretLibrary(h);break;
      // ---- the Nether and the End
      case'netherportal':{ // a frame of the real size: light it with flint and steel
        const w=[2,3,5][s],H=[3,4,6][s],OB=B('obsidian'),i0=-(w>>1);foot(i0-3,-2,i0+w+2,2,(i,j)=>B(jit(i,0,j)<.55?'netherrack':jit(i,1,j)<.25?'magma_block':'blackstone'));for(let i=i0-1;i<=i0+w;i++)for(let q=0;q<H+2;q++)p(i,q,0,i===i0-1||i===i0+w||q===0||q===H+1?OB:0);
        for(let i=i0-1;i<=i0+w;i++)for(const j of[-1,1])away(i,0,j,stairs('polished_blackstone_brick',j<0?2:0));for(const i of[i0-2,i0+w+1]){for(let q=0;q<1+s;q++)p(i,q,0,PB);p(i,1+s,0,B('soul_lantern',{hanging:'false'}))}if(s){p(i0-3,0,1,B('gold_block'));p(i0+w+2,0,-1,B('netherrack'));p(i0+w+2,1,-1,B('nether_brick_fence'));away(i0-3,0,-1,CHEST('south'))}break}
      case'lavapool':{const w=[2,4,5][s];for(let i=-w-1;i<=w+1;i++)for(let j=-w-1;j<=w+1;j++){const d=Math.hypot(i,j)+jit(i,1,j)*.8,[X,Z]=spot(x,z,r,i,j);if(d>w+1.3||cellAt(X,y-1,Z)||wet(X,Z)||ht(X,Z)!==y)continue;const hot=d<w-.3&&DV.every(([u,v])=>{const[a,b]=spot(x,z,r,i+u,j+v);return ht(a,b)===y&&!cellAt(a,y-1,b)&&!wet(a,b)});set(X,y-1,Z,B(hot?'lava':jit(i,2,j)<.3?'magma_block':jit(i,3,j)<.5?'blackstone':'netherrack'),o);if(hot){set(X,y-2,Z,B('blackstone'),o);over(X,y,Z,0,o)}else if(d>w&&jit(i,4,j)<.3)for(let q=0;q<1+jit(i,5,j)*(1+s);q++)over(X,y+q,Z,B('basalt',{axis:'y'}),o)}
        for(let i=-w-2;i<=w+2;i++)for(let j=-w-2;j<=w+2;j++){const[X,Z]=spot(x,z,r,i,j);if(REG[get(X,y-1,Z)].name==='lava')for(const[u,v]of DV)if(!get(X+u,y-1,Z+v)&&!cellAt(X+u,y-1,Z+v))set(X+u,y-1,Z+v,B('blackstone'),o)}break}
      case'fungus':{const warped=jit(3,3,3)<.4,H=[3,6,10][s],R=[1,2,3][s],st=log(warped?'warped_stem':'crimson_stem'),cap=B(warped?'warped_wart_block':'nether_wart_block'),gl=B('shroomlight');{const[X,Z]=spot(x,z,r,0,0);set(X,y-1,Z,B('netherrack'),o)}for(let q=0;q<H;q++){p(0,q,0,st);if(s>1&&q<H-1)for(const[a,b]of[[1,0],[0,1],[1,1]])p(a,q,b,st)}
        const T=[1,3,4][s];for(let q=0;q<=T;q++){const e=q===0?R:Math.max(0,Math.round(R*(1-q/(T+.8))+.3));for(let i=-e;i<=e+(s>1?1:0);i++)for(let j=-e;j<=e+(s>1?1:0);j++){const a=s>1?Math.abs(i-.5)+.5:Math.abs(i),b=s>1?Math.abs(j-.5)+.5:Math.abs(j),edge=Math.max(a,b)===e+(s>1?.0:0);if(e>1&&a+b>e*2-.5)continue;if(q===0&&Math.max(a,b)<e)continue;p(i,H-1+q,j,jit(i,q,j)<.11?gl:cap);if(q===0&&s&&jit(i,9,j)<.4)p(i,H-2,j,cap)}}p(0,H-1,0,st);break}
      case'basaltcol':{const n=[3,8,16][s];for(let c=0;c<n;c++){const a=c*2.4,d=Math.sqrt(c)*[.7,.95,1.15][s],i=Math.round(Math.cos(a)*d),j=Math.round(Math.sin(a)*d),H=Math.max(1,Math.round([3,6,10][s]*(1-c/n*.8)*(.75+jit(c,1,1)*.5)));for(let q=0;q<H;q++)p(i,q,j,B(jit(i,q,j)<.8?'basalt':'polished_basalt',{axis:'y'}))}break}
      case'wartbed':{const w=[1,2,3][s],l=[1,1,2][s];for(let i=-w-1;i<=w+1;i++)for(let j=-l-1;j<=l+1;j++){const rim=Math.abs(i)>w||Math.abs(j)>l,[X,Z]=spot(x,z,r,i,j);if(cellAt(X,y-1,Z))continue;if(rim)away(i,0,j,Math.abs(i)>w&&Math.abs(j)>l?B('polished_blackstone_brick_wall'):slab('nether_brick'));else{set(X,y-1,Z,B('soul_sand'),o);p(i,0,j,B('nether_wart',{age:String(jit(i,1,j)<.7?3:1)}))}}break}
      case'soulfire':{for(let q=0;q<1+s;q++)p(0,q,0,B(q?'polished_blackstone_brick_wall':'polished_blackstone_bricks'));p(0,1+s,0,B('soul_sand'));if(s)for(const[a,b]of DV)away(a,1+s,b,stairs('nether_brick',DV.findIndex(([u,w])=>u===-a&&w===-b),'top'));p(0,2+s,0,B('soul_campfire',{facing:'north',lit:'true',signal_fire:'false'}));break}
      case'firekeep':{ // a keep behind a ring of lava, with a bridge to the door
        const W=[4,5,7][s],H=[9,13,18][s],NB=(i,q,j)=>B(jit(i,q,j)<.13?'red_nether_bricks':q<2?'blackstone':'nether_bricks'),NF=B('nether_brick_fence');foot(-W-3,-W-3,W+3,W+3,(i,j)=>{const m=Math.max(Math.abs(i),Math.abs(j));return m===W+2&&!(j>0&&Math.abs(i)<2)?B('lava'):B(m>W&&jit(i,0,j)<.25?'magma_block':m>W?'blackstone':'polished_blackstone_bricks')});for(let i=-W-2;i<=W+2;i++)for(let j=-W-2;j<=W+2;j++)if(Math.max(Math.abs(i),Math.abs(j))===W+2){const[X,Z]=spot(x,z,r,i,j);if(!cellAt(X,y-2,Z))set(X,y-2,Z,B('blackstone'),o)}
        const mid=Math.round(H*.45);for(let i=-W;i<=W;i++)for(let j=-W;j<=W;j++){const a=Math.max(Math.abs(i),Math.abs(j)),cor=Math.abs(i)===W&&Math.abs(j)===W;for(let q=0;q<H;q++){if(a===W){const u=Math.abs(i)===W?j:i,win=!cor&&Math.abs(u)%3===1&&q>2&&q%mid>1&&q%mid<mid-1&&q<H-2;p(i,q,j,cor?B('polished_basalt',{axis:'y'}):win?NF:q%mid===0&&q?PB:NB(i,q,j))}else p(i,q,j,q===mid||q===H-1?B('crimson_planks'):0)}}
        for(let i=-W-1;i<=W+1;i++)for(let j=-W-1;j<=W+1;j++){const a=Math.max(Math.abs(i),Math.abs(j));if(a===W+1&&!(Math.abs(i)===a&&Math.abs(j)===a))away(i,H-1,j,stairs('nether_brick',Math.abs(i)>Math.abs(j)?(i>0?3:1):(j>0?0:2),'top'));if(a===W){p(i,H,j,NB(i,H,j));if((i+j)&1)p(i,H+1,j,NB(i,H+1,j))}}
        for(const a of[-1,1])for(const b of[-1,1]){for(let q=H;q<H+3+s*2;q++)p(a*W,q,b*W,B('polished_basalt',{axis:'y'}));p(a*W,H+3+s*2,b*W,B('soul_sand'));p(a*W,H+4+s*2,b*W,B('soul_campfire',{facing:'north',lit:'true',signal_fire:'false'}))}
        for(const q of[0,1])away(0,q,W,B('crimson_door',{facing:'north',half:q?'upper':'lower',hinge:'left',open:'false'}));for(const i of[-1,0,1])away(i,2,W+1,stairs('nether_brick',0));for(const i of[-1,1]){p(i,0,W+3,B('nether_brick_fence'));p(i,1,W+3,B('soul_lantern',{hanging:'false'}))}
        for(let q=0;q<H;q++)p(0,q,-W+1,B('ladder',{facing:DIRN[F(2)]}));p(0,H-1,-W+1,B('ladder',{facing:DIRN[F(2)]}));for(const q of[mid-1,H-2])for(const a of[-1,1]){p(a*2,q,1,B('lantern',{hanging:'true'}))}
        p(W-1,0,W-1,CHEST('north'));p(-W+1,0,W-1,B('gold_block'));p(-W+1,0,-W+1,KEG);p(-W+1,1,-W+1,KEG);p(W-1,0,-W+1,B('nether_wart_block'));for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)p(i,mid+1,j,B('red_carpet'));p(-W+1,mid+1,0,B('bookshelf'));p(-W+1,mid+2,0,B('bookshelf'));p(W-1,mid+1,0,B('crafting_table'));break}
      case'endlamp':{p(0,0,0,B('end_stone_bricks'));const H=[1,3,5][s];for(let q=1;q<=H;q++)p(0,q,0,B('end_stone_brick_wall'));p(0,H+1,0,B('purpur_block'));p(0,H+2,0,B('end_rod',{facing:'up'}));if(s)for(const[a,b]of DV)away(a,H+1,b,B('end_rod',{facing:DIRN[DV.findIndex(([u,w])=>u===a&&w===b)]}));break}
      case'voidtree':{ // branches that fork, with glass blossoms at the ends
        const bough=log('purpur_pillar'),PG=B('magenta_stained_glass'),PV=B('purple_stained_glass'),AM=B('amethyst_block');{const[X,Z]=spot(x,z,r,0,0);set(X,y-1,Z,B('end_stone'),o)}
        const arm=(i,q,j,n,k)=>{const len=[2,3,4][s]-(k>1?1:0);for(let e=0;e<len;e++)p(i,q+e,j,bough);const t=q+len;if(!n){p(i,t,j,AM);for(const[a,b]of DV)p(i+a,t,j+b,jit(i+a,t,j+b)<.6?PG:PV);p(i,t+1,j,PG);return}p(i,t,j,bough);const m=Math.floor(jit(i,q,j)*4);for(const e of s>1||k<1?[m,(m+2)&3]:[m]){const[a,b]=DV[e],L=k?1:1+(s>1?1:0);for(let v=1;v<=L;v++)p(i+a*v,t,j+b*v,log('purpur_pillar',AX(a?'x':'z')));arm(i+a*L,t+1,j+b*L,n-1,k+1)}};arm(0,0,0,[1,2,2][s],0);break}
      case'endrocks':{const w=[1,2,4][s];for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++){const h=Math.round((w+.6-Math.hypot(i,j)*(.8+jit(i,1,j)*.6))*(s>1?1.2:1));for(let q=0;q<h;q++)p(i,q,j,B(jit(i,q,j)<.14?'obsidian':'end_stone'))}if(s)p(w+1,0,0,B("amethyst_block"));break}
      case'endspire':{ // storeys that grow wider as they rise
        const R=[2,3,4][s],N=[2,3,4][s],h=[6,7,8][s],PP=log('purpur_pillar'),PU=B('purpur_block'),EB=B('end_stone_bricks'),MG=B('magenta_stained_glass_pane');foot(-R-1,-R-1,R+1,R+1,EB);let q0=0;
        for(let n=0;n<N;n++){const W=R+(n===N-1?1:0),last=n===N-1,hh=last?h-1:h;
          for(let q=0;q<hh;q++)for(let i=-W;i<=W;i++)for(let j=-W;j<=W;j++){const a=Math.max(Math.abs(i),Math.abs(j)),cor=Math.abs(i)===W&&Math.abs(j)===W;if(a===W){const u=Math.abs(i)===W?j:i;p(i,q0+q,j,cor?PP:q===0||q===hh-1?EB:Math.abs(u)<(last?W-1:1)&&q>1&&q<hh-2?MG:PU)}else p(i,q0+q,j,q===hh-1?EB:0)}
          const t=q0+hh-1;for(let i=-W-2;i<=W+2;i++)for(let j=-W-2;j<=W+2;j++){const a=Math.max(Math.abs(i),Math.abs(j)),cor=Math.abs(i)===a&&Math.abs(j)===a,f=Math.abs(i)>Math.abs(j)?(i>0?3:1):(j>0?0:2);if(a===W+1){away(i,t-1,j,stairs('purpur',f,'top'));p(i,t,j,EB)}else if(a===W+2){away(i,t,j,stairs('purpur',f,'top'));p(i,t+1,j,cor?EB:(i+j)&1?slab('purpur'):B('end_stone_brick_wall'));if(cor)p(i,t+2,j,B('end_rod',{facing:'up'}))}}
          q0+=hh}
        for(let q=0;q<q0;q++)p(0,q,-R+1,B('ladder',{facing:DIRN[F(2)]}));for(let q=0;q<q0;q+=1){const[X,Z]=spot(x,z,r,0,-R);if(!isOp(get(X,y+q,Z)))p(0,q,-R,PU)}
        for(const q of[0,1])away(0,q,R,B('birch_door',{facing:'north',half:q?'upper':'lower',hinge:'left',open:'false'}));for(const i of[-1,1])p(i,2,R+1,B('end_rod',{facing:DIRN[F(2)]}));for(let n=0,q=0;n<N;n++){const hh=n===N-1?h-1:h;p(1,q+hh-2,0,lit);p(-1,q+(n?0:0),0,n?B('magenta_carpet'):KEG);q+=hh}
        const T=q0;for(let q=0;q<4+s;q++)p(0,T+q,0,q<3+s?PP:B('sea_lantern'));p(0,T+4+s,0,B('end_rod',{facing:'up'}));for(const[a,b]of DV)away(a,T+2+s,b,B('end_rod',{facing:DIRN[DV.findIndex(([u,w])=>u===a&&w===b)]}));p(R-1,q0-h+1,R-1,CHEST('north'));p(-R+1,q0-h+1,R-1,B('bookshelf'));break}
    }
  }
  // a ride that works: rails all the way round, powered ones on redstone where the cart needs a push
  function coaster(h,away,foot,box){
    const {p,F,s,x,y,z,o,r}=h,a=[8,12,16][s],b=[5,8,11][s],T=[8,14,20][s],cells=[];
    for(let i=-a;i<a;i++)cells.push([i,b]);for(let j=b;j>-b;j--)cells.push([a,j]);for(let i=a;i>-a;i--)cells.push([i,-b]);for(let j=-b;j<b;j++)cells.push([-a,j]);
    const N=cells.length,corner=n=>{const c=cells[(n+N)%N];return Math.abs(c[0])===a&&Math.abs(c[1])===b},H=new Array(N).fill(2),s1=2*a,s2=s1+2*b,s3=s2+2*a;
    // the first side is the station, the second climbs, the third falls and rises, the last comes home
    let v=2;const run=(from,to,goal)=>{for(let n=from+2;n<to-1;n++){const g=goal((n-from-2)/(to-from-4),v);if(g>v)v++;else if(g<v)v--;H[n]=v}for(let n=to-1;n<to+2;n++)H[n%N]=v;H[from]=H[(from-1+N)%N];H[from+1]=H[from]};
    const top=Math.min(T,2+2*b-4);v=2;run(s1,s2,()=>top);const peak=v;run(s2,s3,t=>t<.42?2:t<.5?v:t<.74?Math.min(peak-2,8):t<.78?v:Math.max(2,peak>>2)+1);run(s3,N,()=>2);if(H[N-1]!==2)for(let n=N-1,q=2;n>s3&&H[n]>q;n--)H[n]=q++;
    for(let n=1;n<N-1;n++)if(H[n]<H[n-1]&&H[n]<H[n+1]){H[n+1]=H[n];for(let m=n+1;m<N-1&&H[m+1]>H[m]+1;m++)H[m+1]=H[m]+1} // the bottom of a dip is two rails long
    const D=(u,w)=>DIRN[F(u>0?1:u<0?3:w>0?2:0)],sort2=(e,f)=>(['north','south'].includes(e)?e+'_'+f:f+'_'+e);
    cells.forEach(([i,j],n)=>{const c=cells[(n+N-1)%N],d=cells[(n+1)%N],q=H[n],qp=H[(n+N-1)%N],qn=H[(n+1)%N],dp=D(c[0]-i,c[1]-j),dn=D(d[0]-i,d[1]-j);let shape;
      if(corner(n))shape=sort2(dp,dn);else if(qn>q)shape='ascending_'+dn;else if(qp>q)shape='ascending_'+dp;else shape=dn==='north'||dn==='south'?'north_south':'east_west';
      const pw=!corner(n)&&(qn>q?n%2===0:n%6===3);p(i,q-1,j,B(pw?'redstone_block':'red_concrete'));p(i,q,j,pw?B('powered_rail',{shape,powered:'true'}):B('rail',{shape}));for(let u=1;u<3;u++)p(i,q+u,j,0);
      if(n%4===0||corner(n))for(let u=q-2;u>=0;u--)p(i,u,j,B(u===q-2||u%5===4?'white_concrete':'birch_fence'))});
    // the station
    for(let i=-4;i<=4;i++)for(let j=b+1;j<=b+3;j++){p(i,1,j,B('spruce_planks'));for(let u=2;u<5;u++)p(i,u,j,0);p(i,0,j,B('white_concrete'));if(Math.abs(i)%4===0&&j===b+3)for(let u=2;u<5;u++)p(i,u,j,B('birch_fence'))}for(let i=-5;i<=5;i++)for(let j=b-1;j<=b+4;j++)p(i,5,j,B(((i+20)>>1)&1?'yellow_wool':'red_wool'));for(const i of[-4,4])for(let u=0;u<5;u++)p(i,u,b-1,B('birch_fence'));for(const i of[-3,0,3])p(i,4,b+2,B('lantern',{hanging:'true'}));for(let i=-1;i<2;i++)for(const e of[0,1])away(i,1-e,b+4+e,stairs('spruce',0));for(let i=-1;i<2;i++)p(i,0,b+4,B('spruce_planks'));
  }
  // ---- a railway: it.pts are the corners. The line keeps to slopes a cart can climb, on ballast, banks or trestles
  function railCells(pts){const c=[];for(let i=0;i+1<pts.length;i++){let[x,z]=pts[i];const[a,b]=pts[i+1];if(!i)c.push([x,z]);while(x!==a||z!==b){if(x!==a)x+=Math.sign(a-x);else z+=Math.sign(b-z);c.push([x,z])}}return c}
  function railLine(pts){ // height of the rails in every cell
    const c=railCells(pts),N=c.length,H=c.map(([x,z])=>ht(x,z)+(wet(x,z)?2:0)),bend=n=>n>0&&n<N-1&&c[n-1][0]!==c[n+1][0]&&c[n-1][1]!==c[n+1][1];
    for(let t=0,again=true;again&&t<400;t++){again=false;const up=(n,v)=>{if(H[n]<v){H[n]=v;again=true}};for(let n=1;n<N;n++)up(n,H[n-1]-1);for(let n=N-2;n>=0;n--)up(n,H[n+1]-1);
      for(let n=0;n<N;n++){if(bend(n)){const m=Math.max(H[n-1],H[n],H[n+1]);for(const e of[-1,0,1])up(n+e,m)}else if(n>0&&n<N-1&&H[n]<H[n-1]&&H[n]<H[n+1])up(n,Math.min(H[n-1],H[n+1]))}up(1,H[0]);up(0,H[1]);up(N-2,H[N-1]);up(N-1,H[N-2])}
    return{c,H,bend};
  }
  function buildRails(it,o){
    const {c,H,bend}=railLine(it.pts),N=c.length,BALLAST=(x,z)=>B(rnd(x,2,z,70)<.75?'gravel':rnd(x,3,z,70)<.6?'andesite':'coarse_dirt'),dir=(a,b)=>DIRN[DV.findIndex(e=>e[0]===Math.sign(b[0]-a[0])&&e[1]===Math.sign(b[1]-a[1]))],pair=(e,f)=>['north','south'].includes(e)?e+'_'+f:f+'_'+e;
    c.forEach(([x,z],n)=>{
      const y=H[n],h=ht(x,z),w=wet(x,z),a=c[n-1],b=c[n+1],dp=a&&dir([x,z],a),dn=b&&dir([x,z],b),qp=a?H[n-1]:y,qn=b?H[n+1]:y,ns=(dn||dp)==='north'||(dn||dp)==='south',road=y===h&&isRoad(town.paths.get(x+','+z));if(cellAt(x,y,z)||cellAt(x,y-1,z))return;
      let shape;if(bend(n))shape=pair(dp,dn);else if(qn>y)shape='ascending_'+dn;else if(qp>y)shape='ascending_'+dp;else shape=ns?'north_south':'east_west';
      const climb=shape.startsWith('asc'),pw=!bend(n)&&!road&&(n<2||n>N-3||(climb?n%2===0:n%8===4)),sides=bend(n)?[]:ns?[[1,0],[-1,0]]:[[0,1],[0,-1]],high=y-h;
      for(let q=y;q<y+3;q++)if(get(x,q,z))over(x,q,z,0,o);
      if(high>2||w){over(x,y-1,z,pw?B('redstone_block'):B('spruce_planks'),o);for(const[u,v]of sides){if(get(x+u,y-1,z+v)&&!w)continue;over(x+u,y-1,z+v,slab('spruce','top'),o)}if(n%5===2){down(x,y-2,z,()=>log('spruce_log'),o);for(const[u,v]of sides){over(x+u,y-2,z+v,B('spruce_fence'),o);down(x+u,y-3,z+v,()=>B('spruce_fence'),o)}}}
      else{for(let q=h;q<y-1;q++)over(x,q,z,B('coarse_dirt'),o);if(pw)over(x,y-1,z,B('redstone_block'),o);else if(!road)over(x,y-1,z,BALLAST(x,z),o);
        for(const[u,v]of sides){const X=x+u,Z=z+v,g=ht(X,Z);if(wet(X,Z)||isRoad(town.paths.get(X+','+Z))||cellAt(X,g,Z))continue;for(let q=g;q<y-1;q++)over(X,q,Z,B('coarse_dirt'),o);if(g<=y)over(X,Math.max(g,y-1)-(g>=y?1:0),Z,BALLAST(X,Z),o)}}
      if(pw)over(x,y,z,B('powered_rail',{shape,powered:'true'}),o);else over(x,y,z,B('rail',{shape}),o);
    });
    for(const[e,f]of[[0,1],[N-1,N-2]]){const x=2*c[e][0]-c[f][0],z=2*c[e][1]-c[f][1],y=H[e];if(!inWorld(x,z)||wet(x,z)||cellAt(x,y,z)||ht(x,z)<y-1)continue;for(let q=ht(x,z);q<y;q++)over(x,q,z,B('coarse_dirt'),o);over(x,y,z,log('stripped_spruce_log',c[e][0]===c[f][0]?'x':'z'),o)}
  }
  // ---- a chair lift up a mountain side: two ropes on pylons
  function buildLift(it,o){
    const c=railCells(it.pts),N=c.length,alongZ=c[0][0]===c[1][0],H=c.map(([x,z])=>ht(x,z)+7),side=(n,k)=>alongZ?[c[n][0]+k,c[n][1]]:[c[n][0],c[n][1]+k],rope=B('dark_oak_fence');for(let n=1;n<N;n++)H[n]=Math.max(H[n],H[n-1]-1);for(let n=N-2;n>=0;n--)H[n]=Math.max(H[n],H[n+1]-1);
    const smooth=H.map((_,n)=>{let s=0,k=0;for(let e=-4;e<=4;e++)if(H[n+e]!==undefined){s+=H[n+e];k++}return Math.round(s/k)});
    for(let n=0;n<N;n++)for(const k of[-2,2]){const[x,z]=side(n,k),y=smooth[n],p=n?smooth[n-1]:y;for(let q=Math.min(y,p);q<=Math.max(y,p);q++)if(q===y||n)over(x,q,z,rope,o);if(n%9===(k>0?4:8)&&n>3&&n<N-4){over(x,y-1,z,B('spruce_fence'),o);over(x,y-2,z,B('spruce_fence'),o);over(x,y-3,z,slab('spruce'),o)}}
    for(let n=0;n<N;n+=n+13>N-1&&n<N-1?N-1-n:13){const y=smooth[n];for(let k=-2;k<=2;k++){const[x,z]=side(n,k);over(x,y+1,z,log('spruce_log',alongZ?'x':'z'),o)}const[x,z]=side(n,0);down(x,y,z,()=>log('spruce_log'),o)}
    for(const n of[0,N-1])for(let u=-2;u<=2;u++)for(let k=-3;k<=3;k++){const x=c[n][0]+(alongZ?k:u),z=c[n][1]+(alongZ?u:k),g=ht(x,z),y=ht(...c[n]);if(cellAt(x,y,z)||!inWorld(x,z))continue;for(let q=g;q<y;q++)over(x,q,z,B('cobblestone'),o);over(x,y-1,z,B('spruce_planks'),o)}
  }
  function buildDeco(it,o){
    const {x,z,k,r,s}=it, y=it.wall===undefined&&(it.g||it.y===0)?standAt(x,z):it.y;
    if(it.wall!==undefined){ // fixed to a wall
      const d=it.wall,[dx,dz]=DV[d],[ax,az]=DV[cw(d)]; if(!isOp(get(x-dx,y,z-dz)))return;
      if(k==='ivy'){const w=1+s,h=3+s*2;for(let a=-w;a<=w;a++){const t=Math.round(h*(1-Math.abs(a)/(w+1)*.7)*(.7+rnd(x+a,y,z,40)*.5));for(let b=-t;b<=1+(rnd(x+a,z,y,41)<.4?1:0);b++){const px=x+ax*a,pz=z+az*a,B0=REG[get(px-dx,y+b,pz-dz)];if(y+b>=0&&isOp(get(px-dx,y+b,pz-dz))&&(!get(px,y+b,pz)||kindAt(px,y+b,pz)==='button'))over(px,y+b,pz,LEAF(),o)}}}
      else if(k==='banner'){const h=[2,3,4][s];over(x,y+1,z,slab('dark_oak','bottom'),o);for(let a=-(s>0?1:0);a<=(s>0?1:0);a++)for(let b=0;b<h;b++)if(b<h-1||a===0||s===0)over(x+ax*a,y-b,z+az*a,B(a===0&&s>0&&b!==0?'white_wool':'red_wool'),o);for(const a of s>0?[-1,1]:[])over(x+ax*a,y+1,z+az*a,slab('dark_oak','bottom'),o)}
      else{over(x,y,z,B('dark_oak_fence'),o);over(x+dx,y,z+dz,B('dark_oak_fence'),o);over(x+dx,y-1,z+dz,B('lantern',{hanging:'true'}),o)}
      return;
    }
    if(y>ht(x,z)&&!get(x,y-1,z))return; if(k==='roadsign')return roadSign(it,o);if(k==='boat')return buildBoat(x,ht(x,z),z,r,s,o);
    const TH=it.th||0, sprout=[['oak','oak'],['birch','birch'],['cherry','cherry'],['acacia','acacia'],['oak','birch'],['oak','dark_oak'],['spruce','spruce'],['oak','dark_oak'],['spruce','spruce'],['birch','birch'],['oak','dark_oak'],['birch','birch']][TH], p=(dx,dy,dz,id)=>{const[a,b]=spot(x,z,r,dx,dz);over(a,y+dy,b,id,o)}, F=d=>(d+r)&3, AX=a=>r&1?(a==='x'?'z':a==='z'?'x':a):a, FE=B('spruce_fence'), trap=(d,open=true)=>B('spruce_trapdoor',{facing:DIRN[F(d)],half:'bottom',open:String(open)});
    const clear=(a,b,h)=>{for(let i=-a;i<=a;i++)for(let j=-b;j<=b;j++)for(let q=0;q<h;q++)p(i,q,j,0)};
    if(THEMED.has(k))return themedDeco(k,{p,F,AX,s,x,y,z,o,r,th:TH});
    if(k==='tree'){
      const h=[4,6,8][s]+Math.floor(rnd(x,y,z,42)*2),rad=[1.9,2.9,3.9][s];
      for(let dy=-Math.ceil(rad*.7);dy<=Math.ceil(rad);dy++)for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const q=(i*i+j*j)/(rad*rad)+(dy*dy)/(rad*rad*.8);if(q<.82+rnd(x+i,y+dy,z+j,43)*.35&&h+dy>1){const[a,b]=spot(x,z,r,i,j);add(a,y+h+dy,b,LEAF(sprout[0]),o)}}
      for(let q=0;q<h;q++)over(x,y+q,z,log(sprout[1]+'_log'),o);if(s===2)for(const[a,b]of DV)over(x+a,y,z+b,rnd(x+a,1,z+b)<.6?log(sprout[1]+'_log'):0,o);
    }else if(k==='pine'){
      const h=[6,9,13][s];for(let q=2;q<=h+1;q++){const e=(h+1-q),w=q>h?0:Math.min([2,2,3][s],e/2.2*(q%2?.65:1.1));for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if(Math.abs(i)+Math.abs(j)<=w+.6)add(x+i,y+q,z+j,LEAF('spruce'),o)}
      for(let q=0;q<h;q++)over(x,y+q,z,log('spruce_log'),o);
    }else if(k==='lamp'){
      over(x,y,z,B('cobblestone_wall'),o);const h=[2,3,4][s];for(let q=1;q<=h;q++)over(x,y+q,z,B('dark_oak_fence'),o);
      if(s===0)over(x,y+h+1,z,B('lantern',{hanging:'false'}),o);else for(const a of s===2?[-1,1]:[1]){p(a,h,0,B('dark_oak_fence'));p(a,h-1,0,B('lantern',{hanging:'true'}))}
    }else if(k==='well'){
      const w=s===2?2:1,h=[2,3,3][s];for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++){const e=Math.max(Math.abs(i),Math.abs(j))===w;p(i,0,j,e?mix(COB,x+i,4,z+j):B('water'))}
      for(const i of[-w,w])for(let q=1;q<=h;q++)p(i,q,0,FE);
      for(let i=-w-(s?1:0);i<=w+(s?1:0);i++)for(let j=-w;j<=w;j++){const q=h+1+w-Math.abs(j);p(i,q,j,j?stairs('dark_oak',F(j<0?2:0)):slab('dark_oak'));if(j===0)p(i,q-1,j,B('dark_oak_planks'))}
      p(0,h+w-1,0,B('lantern',{hanging:'true'}));
    }else if(k==='fountain'){
      const w=[1,2,3][s];for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++){const m=Math.max(Math.abs(i),Math.abs(j)),cr=s&&Math.abs(i)===w&&Math.abs(j)===w;if(cr)p(i,0,j,B('cobblestone_wall'));else if(m===w)p(i,0,j,s?stairs('stone_brick',F(Math.abs(i)===w?(i<0?1:3):(j<0?2:0))):slab('stone_brick'));else p(i,0,j,B('water'))}
      for(let q=0;q<=s;q++)p(0,q,0,B(q===s?'stone_bricks':'cobblestone_wall'));p(0,s+1,0,B('lantern',{hanging:'false'}));
    }else if(k==='stall'){
      const w=[1,2,3][s];clear(w,1,4);for(const i of[-w,w])for(const j of[-1,1])for(let q=0;q<3;q++)p(i,q,j,FE);
      for(let i=-w+1;i<w;i++)p(i,0,1,i%2?B('barrel',{facing:'up',open:'false'}):slab('spruce','top'));
      for(let i=-w;i<=w;i++)for(let j=-1;j<=1;j++)p(i,3,j,B((i+9)%2?'red_wool':'white_wool'));
      p(-w+1,0,-1,B('hay_block',{axis:'y'}));if(w>1)p(w-1,0,-1,B('barrel',{facing:'up',open:'false'}));
      p(0,1,1,B('potted_poppy'));if(w>1)p(0,2,0,B('lantern',{hanging:'true'}));
    }else if(k==='cart'){
      const n=[1,1,2][s];for(let i=-n;i<=n;i++)for(let j=0;j<=1;j++){p(i,1,j,slab('spruce'));p(i,2,j,i<n&&rnd(x+i,j,z,44)<.75?B('hay_block',{axis:AX('x')}):0)}
      for(let i=-n;i<=n;i++){p(i,1,-1,trap(0));p(i,1,2,trap(2))}for(const i of[-n,n])for(const j of[0,1])p(i,0,j,j?B('dark_oak_fence'):B('dark_oak_fence'));for(const j of[0,1])p(n+1,1,j,FE);
    }else if(k==='garden'){
      const w=[1,2,3][s],e=1+(s>1);for(let i=-w;i<=w;i++)for(let j=-e;j<=e;j++){const edge=Math.abs(i)===w||Math.abs(j)===e;if(edge)p(i,0,j,stairs('cobblestone',F(Math.abs(j)===e?(j<0?2:0):(i<0?1:3))));else{p(i,0,j,B('grass_block'));p(i,1,j,rnd(x+i,2,z+j,45)<.18?LEAF():B(PLANTS[Math.floor(rnd(x+i,3,z+j,46)*6)]))}}
    }else if(k==='crates'){
      const bar=f=>B('barrel',{facing:f,open:'false'});p(0,0,0,bar('up'));p(1,0,0,bar('up'));p(0,1,0,bar(DIRN[F(2)]));if(s){p(0,0,1,B('hay_block',{axis:'y'}));p(-1,0,0,log('spruce_log',AX('z')));p(-1,0,1,log('spruce_log',AX('z')))}if(s>1){p(1,1,0,bar('up'));p(-1,1,0,log('spruce_log',AX('z')));p(-1,1,1,log('spruce_log',AX('z')));p(1,0,1,B('dark_oak_planks'))}
    }else if(k==='fire'){
      const w=s?2:1;for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++)if(!i&&!j)p(0,0,0,B('campfire',{facing:'north',lit:'true',signal_fire:'false'}));else if(s&&(Math.abs(i)===2)!==(Math.abs(j)===2)&&Math.abs(i)+Math.abs(j)===2)p(i,0,j,log('spruce_log',AX(i?'z':'x')));else if(s>1&&Math.abs(i)===2&&Math.abs(j)===1||s>1&&Math.abs(j)===2&&Math.abs(i)===1)p(i,0,j,log('spruce_log',AX(Math.abs(i)===2?'z':'x')))
    }else if(k==='bench'){
      const w=[0,1,2][s];for(let i=-w;i<=w;i++)p(i,0,0,stairs('spruce',F(0)));for(const i of[-w-1,w+1])p(i,0,0,trap(i<0?3:1));
    }else if(k==='lantern'){over(x,y,z,B('lantern',{hanging:'false'}),o)}
    else if(k==='banner'){const h=[4,5,7][s];for(let q=0;q<h;q++)over(x,y+q,z,q?B('spruce_fence'):B('cobblestone_wall'),o);for(let a=1;a<=1+s;a++)for(let b=1;b<=2;b++)p(a,h-b,0,B(b===1||a<1+s?'red_wool':'white_wool'));}
    else if(k==='haystack'){const w=[1,1,2][s],h=[2,3,4][s];for(let q=0;q<h;q++)for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++)if(Math.hypot(i,j)<=w+.5-q*(w/h)*.9)p(i,q,j,B('hay_block',{axis:'y'}));over(x,y+h,z,B('spruce_fence'),o)}
    else if(k==='statue'){const w=[0,1,1][s],e=s;for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++)p(i,0,j,i||j?slab('stone_brick'):B('stone_bricks'));for(let q=1;q<=e;q++)p(0,q,0,B(q===e?'stone_bricks':'cobblestone_wall'));p(0,e+1,0,B('cobblestone_wall'));p(0,e+2,0,B('quartz_block'));for(const i of[-1,1])p(i,e+2,0,B('cobblestone_wall'));p(0,e+3,0,B('carved_pumpkin',{facing:DIRN[F(2)]}));if(s>1){p(1,e+3,0,B('iron_bars'));p(1,e+4,0,B('iron_bars'))}}
    else if(k==='scarecrow'){p(0,0,0,FE);p(0,1,0,B('hay_block',{axis:'y'}));for(const i of[-1,1])p(i,1,0,FE);p(0,2,0,B('carved_pumpkin',{facing:DIRN[F(2)]}));for(let i=-s-1;i<=s+1;i++)for(let j=1;j<=s+1;j++){const[a,b]=spot(x,z,r,i,j);if(!wet(a,b)&&rnd(a,1,b,97)<.8&&!get(a,ht(a,b),b)&&!surf.has(a+','+b)){set(a,ht(a,b)-1,b,B('grass_block'),o);add(a,ht(a,b),b,B(i%2?'fern':'dandelion'),o)}}}
    else if(k==='woodpile'){const w=[1,2,3][s],h=[1,2,3][s];for(let q=0;q<h;q++)for(let i=-w+(q>>1);i<=w-(q>>1);i++)p(i,q,0,log(q%2?'dark_oak_log':'spruce_log',AX('z')));for(const i of[-w-1,w+1])for(let q=0;q<h;q++)p(i,q,0,FE);if(s)for(let i=-w-1;i<=w+1;i++)p(i,h,0,slab('dark_oak'))}
    else if(k==='graves'){for(let i=-s-1;i<=s+1;i+=2)for(let j=0;j<=s;j+=1){const a=i,b=j*3;p(a,0,b,rnd(x+a,1,z+b,98)<.6?B('cobblestone_wall'):B('mossy_stone_bricks'));if(rnd(x+a,2,z+b,98)<.4)p(a,1,b,slab('stone_brick'));const[c,e]=spot(x,z,r,a,b+1);if(!wet(c,e)&&!get(c,ht(c,e),e)&&ht(c,e)===y)set(c,y-1,e,B('coarse_dirt'),o)}}
    else if(k==='gate'){const w=[1,1,2][s],h=[3,3,4][s];for(const i of[-w-1,w+1]){for(let q=0;q<h;q++)p(i,q,0,q?log('spruce_log'):B('cobblestone'));if(s)p(i,h,0,B('dark_oak_fence'))}for(let i=-w-1;i<=w+1;i++){p(i,h,0,B('dark_oak_planks'));p(i,h+1,0,slab('spruce'));for(const j of[-1,1])if(s)p(i,h+1,j,stairs('spruce',F(j<0?2:0)))}p(0,h-1,0,B('lantern',{hanging:'true'}));for(const i of[-w-1,w+1])for(let q=0;q<h-1;q++)if(rnd(x+i,q,z,99)<.5)p(i,q,1,LEAF())}
    else if(k==='rocks'){const w=[1,2,3][s];for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++){const h=Math.round((w+.4-Math.hypot(i,j)*(.8+rnd(x+i,1,z+j,56)*.6))*(s>1?1.1:1));const[a,b]=spot(x,z,r,i,j);for(let q=wet(a,b)?-2:0;q<h;q++)over(a,ht(a,b)+q,b,B(rnd(a,q,b,57)<.5?'stone':rnd(a,q,b,57)<.75?'andesite':'mossy_cobblestone'),o)}}
    else if(k==='ivy')over(x,y,z,LEAF(),o);
  }

  // courtyards: a garden with three neighbours, a centrepiece when buildings close the space in
  const plots=new Map();for(const q of rooms)if(q.g)for(const[a,b]of DV){const k=q.l+':'+(q.x+a)+','+q.y+','+(q.z+b);if(!byKey.has(k)){const p=plots.get(k)||{n:0,t:q.m.t};p.n++;plots.set(k,p)}}
  const freePlot=k=>{const[l,cx,cy,cz]=parseKey(k);if(C(l,cx,cy,cz)||C(l,cx,cy+1,cz))return null;const b=boxOf(town.lats[l],cx,cy,cz);if(!inWorld(b.X,b.Z)||!inWorld(b.X+b.S,b.Z+b.S))return null;return b};
  const inYard=new Set();
  for(const[k0,p0]of plots){
    if(inYard.has(k0)||!freePlot(k0))continue; const seenY=new Set([k0]),list=[k0];let closed=true;
    for(let i=0;i<list.length&&closed;i++){const[l,x,y,z]=parseKey(list[i]);for(const[a,b]of DV){const k=l+':'+(x+a)+','+y+','+(z+b);if(seenY.has(k)||C(l,x+a,y,z+b))continue;seenY.add(k);if(!freePlot(k)||list.length>9){closed=false;break}list.push(k)}}
    if(!closed||list.length>9){if(p0.n<3)continue;list.length=1}
    list.forEach(k=>inYard.add(k)); const boxes=list.map(freePlot).filter(Boolean),{Y,S}=boxes[0],M=S>>1;
    let used=false;for(const{X,Z}of boxes)for(let i=0;i<S&&!used;i++)for(let j=0;j<S;j++){const w=inb(X+i,Y,Z+j)?own[ix(X+i,Y,Z+j)]:0;if(ht(X+i,Z+j)!==Y||town.paths.has((X+i)+','+(Z+j))||(w&&w!==NONE&&ents[w].item)){used=true;break}}
    if(used)continue;
    for(const{X,Z}of boxes)for(let i=0;i<S;i++)for(let j=0;j<S;j++)if(REG[get(X+i,Y-1,Z+j)].name!=='gravel')set(X+i,Y-1,Z+j,B('grass_block'),GR);
    if(!closed&&p0.n===3){const b=boxes[0];buildDeco({x:b.X+M,y:Y,g:1,z:b.Z+M,k:['statue','sculpture','toro','obelisk','umbrella','neonsign','runestone','gears','dwarf','mushroom','soulfire','endlamp'][p0.t],r:0,s:S>7?1:0,th:p0.t},GR);finds.add('Forecourt')}
    if(closed){ // the plot nearest the middle carries it
      const ax=boxes.reduce((s,b)=>s+b.X,0)/boxes.length,az=boxes.reduce((s,b)=>s+b.Z,0)/boxes.length,c=boxes.slice().sort((a,b)=>Math.hypot(a.X-ax,a.Z-az)-Math.hypot(b.X-ax,b.Z-az))[0],t=p0.t,big=boxes.length>=5&&boxes.some(b=>b.X===c.X+S&&b.Z===c.Z)&&boxes.some(b=>b.X===c.X-S&&b.Z===c.Z)?2:S>7||boxes.length>2?1:0;
      const kind=[big?'fountain':'well','pool','koi',big>1?'oasis':'fountain','fountain','hologram','firepit','gears','anvil','moonwell','lavapool','crystal'][t];skin(t);buildDeco({x:c.X+M,y:Y,g:1,z:c.Z+M,k:kind,r:0,s:S<7?0:big,th:t},GR);
      if(t===2)for(const b of boxes)if(b!==c&&rnd(b.X,1,b.Z,173)<.6)buildDeco({x:b.X+M,y:Y,g:1,z:b.Z+M,k:'tree',r:0,s:S>7?1:0,th:2},GR);
      if(t===4)for(const b of boxes)if(b!==c&&rnd(b.X,1,b.Z,173)<.6)buildDeco({x:b.X+M,y:Y,g:1,z:b.Z+M,k:'palm',r:0,s:0,th:4},GR);
      skin(0);finds.add(boxes.length>1?'Great courtyard':'Courtyard');
    }
    for(const{X,Z}of boxes)for(let i=1;i<S-1;i++)for(let j=1;j<S-1;j++){const r=rnd(X+i,3,Z+j);if(r<.3&&REG[get(X+i,Y-1,Z+j)].name==='grass_block')add(X+i,Y,Z+j,r<.05?LEAF():B(PLANTS[Math.floor(r*997)%6]),GR)}
  }
  strays();
  crags();
  shores();
  gardens();
  nature();
  if(opt.furn!==false)interiors();
  if(town.jobs.size)shopFronts();
  dressUp();
  dressMarks();
  // deep water, poured in last
  if(town.sea.size)for(const[k,v]of near(town.sea,0)){const[x,z]=num(k),L=v%100,lo=Math.floor(v/100),h=ht(x,z);if(!inWorld(x,z))continue;for(let y=Math.max(lo,h);y<L;y++)if(!get(x,y,z)&&!cellAt(x,y,z))set(x,y,z,B('water'),GR);if(!lo&&!cellAt(x,h-1,z)&&!town.paths.has(k)){const r=rnd(x>>2,2,z>>2,62);const n=REG[get(x,h-1,z)].name;if(n==='air'||n==='grass_block')set(x,h-1,z,B(r<.5?'sand':r<.72?'gravel':r<.85?'clay':'andesite'),GR)}}
  // coral dies when no water touches it, so the hearts of big clumps are plain stone
  if(town.sea.size){const damp=v=>v&&(REG[v].kind==='water'||REG[v].kind==='kelp');for(const[k,v]of near(town.sea,0)){const[x,z]=num(k),h=ht(x,z);if(!inWorld(x,z))continue;for(let y=h;y<v%100+7;y++){const c=get(x,y,z);if(!c||!REG[c].name.endsWith('_coral_block'))continue;if(!damp(get(x,y+1,z))&&!damp(get(x,y-1,z))&&!DV.some(([a,b])=>damp(get(x+a,y,z+b))))set(x,y,z,B('stone'),cellAt(x,y,z))}}}
  ageing();
  seasons();
  handmade();
  // tidy up: nothing in front of a door, no flower without soil, no lantern or button without a hold
  for(let n=0,l=touched.length;n<l;n++){const i=touched[n],b=vox[i]&&REG[vox[i]];if(!b||b.kind!=='carpet'&&b.kind!=='rail')continue;const x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/(DX*DZ))-YB,u=get(x,y-1,z);
    if(!u||REG[u].kind==='lava'||REG[u].kind==='water'){if(u||y===0)set(x,y-1,z,B(u?'cobblestone':'grass_block'),own[i]);else vox[i]=0}} // carpets and rails would fall off without a block below
  const care=touched.filter(i=>CARE(vox[i])&1);
  for(const pass of[0,1])for(const i of care){
    const b=REG[vox[i]], x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/(DX*DZ))-YB;
    if(!pass){if(b.kind==='door'){const[dx,dz]=DV[opp(DIRN.indexOf(b.p.facing))];if(get(x+dx,y,z+dz)&&!cellAt(x+dx,y,z+dz))vox[ix(x+dx,y,z+dz)]=0}continue}
    if(b.kind==='sign'||b.kind==='vine'){const d=b.kind==='sign'?opp(DIRN.indexOf(b.p.facing)):DIRN.findIndex(k=>b.p[k]),[dx,dz]=DV[d];if(!isOp(get(x+dx,y,z+dz)))vox[i]=0}
    else if((b.name==='moss_carpet')&&!cube(get(x,y-1,z)))vox[i]=0;
    else if(b.kind==='plant'&&REG[get(x,y-1,z)].name!=='grass_block')vox[i]=0;
    else if(b.kind==='lantern'&&!get(x,y+(b.p.hanging==='true'?1:-1),z)&&y>ht(x,z))vox[i]=0;
    else if(b.name==='sugar_cane'&&!['sand','grass_block','dirt','sugar_cane'].includes(REG[get(x,y-1,z)].name))vox[i]=0;
    else if(b.name==='bell'&&!get(x,y+1,z))vox[i]=0;
    else if(b.name==='lily_pad'&&REG[get(x,y-1,z)].name!=='water')vox[i]=0;
    else if(b.kind==='ladder'){const[dx,dz]=DV[opp(DIRN.indexOf(b.p.facing))];if(!isOp(get(x+dx,y,z+dz)))vox[i]=0}
    else if((b.kind==='pot'||b.name==='lily_pad'||b.name==='sugar_cane')&&!get(x,y-1,z))vox[i]=0;
    else if(b.kind==='button'){const[dx,dz]=DV[DIRN.indexOf(b.p.facing)];if(!cube(get(x-dx,y,z-dz)))vox[i]=0}
  }
  for(let n=0;n<byHand.length;n+=2)if(byHand[n+1]!==vox[byHand[n]]&&!(CARE(byHand[n+1])&1))vox[byHand[n]]=byHand[n+1];
  const firm=v=>isOp(v)||!!v&&isOp(inVersion(v,opt.dv||5141));if(town.lights.size)for(const[k,v]of near(town.lights,0)){const[x,z]=num(k);for(const e of v.split(' ')){const y=parseInt(e),t=e.slice(-1),up=get(x,y+1,z),lo=get(x,y-1,z);if(!inWorld(x,z)||!bareId(get(x,y,z)))continue;if(!lo&&y===ht(x,z)&&t!=='h')set(x,y-1,z,B('grass_block'),GR);
    if(t==='h'){if(firm(up))set(x,y,z,B('lantern',{hanging:'true'}),GR)}else if(!firm(lo)&&!(REG[lo].kind==='slab'&&REG[lo].p.type==='top'||REG[lo].kind==='stairs'&&REG[lo].p.half==='top')&&y!==ht(x,z))continue;else if(t==='p'&&bareId(up)){set(x,y,z,B('dark_oak_fence'),GR);set(x,y+1,z,B('lantern',{hanging:'false'}),GR)}else set(x,y,z,B('lantern',{hanging:'false'}),GR)}}
  if(town.selflit)nightLamps();
  // keep to the blocks of the chosen Minecraft version, and to cheap ones if asked
  const dv=opt.dv||5141,older=[];joins=[];for(const i of touched){const v=vox[i];if(v){const n=vox[i]=older[v]??(older[v]=opt.cheap?cheapIn(v,dv):inVersion(v,dv));if(CARE(n)&2)joins.push(i)}}
  // connections: stair corners, fences, panes, walls (same rules as the game)
  const base=(x,y,z)=>REG[get(x,y,z)], fix=[];
  for(const i of joins){
    const b=REG[vox[i]], k=b.kind; if(k!=='stairs'&&k!=='fence'&&k!=='pane'&&k!=='wall')continue;
    const x=i%DX-P, z=Math.floor(i/DX)%DZ-P, y=Math.floor(i/(DX*DZ))-YB;
    if(k==='stairs'){
      const f=DIRN.indexOf(b.p.facing), g=d=>base(x+DV[d][0],y,z+DV[d][1]), isS=s=>s.kind==='stairs'&&s.p.half===b.p.half;
      const diff=d=>{const s=g(d);return!isS(s)||s.p.facing!==b.p.facing}; let shape='straight';
      const fr=g(f), bk=g(opp(f)), f2=isS(fr)?DIRN.indexOf(fr.p.facing):-1, f3=isS(bk)?DIRN.indexOf(bk.p.facing):-1;
      if(f2>=0&&(f2&1)!==(f&1)&&diff(opp(f2)))shape=f2===ccw(f)?'outer_left':'outer_right';
      else if(f3>=0&&(f3&1)!==(f&1)&&diff(f3))shape=f3===ccw(f)?'inner_left':'inner_right';
      fix.push(i,B(b.name,{facing:b.p.facing,half:b.p.half,shape}));
    }else{
      const p={};for(let d=0;d<4;d++){const n=base(x+DV[d][0],y,z+DV[d][1]),j=(n.kind==='cube'&&!n.name.endsWith('_leaves'))||n.kind===k||n.kind==='gate'&&k!=='pane'&&(DIRN.indexOf(n.p.facing)&1)!==(d&1);p[DIRN[d]]=k==='wall'?(j?'low':'none'):String(j)}
      if(k==='wall')p.up='true'; fix.push(i,B(b.name,p));
    }
  }
  for(let i=0;i<fix.length;i+=2)vox[fix[i]]=fix[i+1];
  // put back the ring round the area, and file every block under its square of land
  const alive=new Set();
  if(part){for(const i of touched)alive.add(own[i]);let n=0;for(const i of touched){if(kept(i%DX-P,Math.floor(i/DX)%DZ-P))touched[n++]=i;else{vox[i]=0;own[i]=NONE;occ[i]=0}}touched.length=n;
    for(let j=0;j<ring.length;j+=4){const i=ring[j];vox[i]=ring[j+1];own[i]=ring[j+2];occ[i]=ring[j+3];touched.push(i)}}
  else for(const i of touched)if(vox[i])alive.add(own[i]);
  for(const i of touched)tc[CHUNKS[i%LAYER]].push(i);
  const dead=items.filter(it=>{const o=ids.get('i'+it.id);if(alive.has(o))return false;if(!part)return true;const b=itemBox(it,town);return b[0]>=rx0&&b[1]>=rz0&&b[2]<=rx1&&b[3]<=rz1});
  if(part){for(const l of plan)prev.plan.set(l[0],l[1]);for(const f of finds)prev.finds.add(f);for(const it of town.items){const o=ids.get('i'+it.id);if(o!==undefined&&ents[o])ents[o].item=it}
    Object.assign(prev,{got:finds,dead,ht,wet,standAt,get,cellAt,flatAt,C,nb,at});return prev}
  return{finds,got:finds,dead,plan:new Map(plan),HT,WET,ids,tc,ht,wet,standAt,surf,vox,own,occ,ents,byKey,groups,flights,town,world:town.world,DX,DY,DZ,get,inb,ix,cellAt,flatAt,C,nb,at,get touched(){return[].concat(...tc)}};
}
/* Height of a bridge along its length: by = block level, st = step up or down, half = lower slab.
   y0 and y1 are the levels of the surfaces it joins; g0 and g1 say which ends rest on open ground. Null: too short. */
function bridgeProfile({n,y0,y1,s,v,g0,g1}){
  g0=g0||y0<0;g1=g1||y1<0; const o=[], df=y1-y0, k=Math.abs(df);
  if(v===3){ // rope: short ramps up to the posts, then a sagging span in half-block steps
    const r0=g0?(n>11?2:1):0,r1=g1?(n>11?2:1):0,a=y0+r0,b=y1+r1,m=n-r0-r1; if(m<4||Math.abs(b-a)>m/2)return null;
    const sag=Math.min([1.5,2.5,3.5][s],m/7,g0||g1?1.5:9);
    for(let i=0;i<r0;i++)o.push({by:y0+1+i,st:1});
    for(let i=0;i<m;i++){const t=(i+.5)/m,h=Math.round(2*(a+(b-a)*t-sag*4*t*(1-t)))/2,f=h!==Math.floor(h);o.push({by:f?Math.floor(h)+1:h,st:0,half:f})}
    for(let i=r1-1;i>=0;i--)o.push({by:y1+1+i,st:-1});return o;
  }
  if(v===6&&!df&&g0&&g1){for(let i=0;i<n;i++)o.push({by:y0+1,st:0,half:true});return n>1?o:null}
  if(g0&&g1&&!df){const r=Math.min(Math.floor((n-1)/3),v===4?2:[3,4,6][s]);if(r<1)return null;const b=y0+1;for(let i=0;i<n;i++)o.push(i<r?{by:b+i,st:1}:n-1-i<r?{by:b+n-1-i,st:-1}:{by:b+r-1,st:0});return o}
  if(n<k+(g0||g1?1:2))return null; let h=y0; const at=g0&&g1?(df>0?0:n-k):g1?n-k:g0?0:Math.floor((n-k)/2);
  for(let i=0;i<n;i++){if(i>=at&&i<at+k){if(df>0){h++;o.push({by:h,st:1})}else{o.push({by:h,st:-1});h--}}else o.push({by:h,st:0})}
  return o;
}
/* ---------- Tracks: bridges and stairs that follow any line, at any angle ----------
   it.pts is a list of [x,z] block columns. trackCols lists every column the piece covers, with
   s = distance along the line, p = distance to its side, q = walking level in half blocks. */
function trackLine(pts){
  const seg=[];let L=0;for(let i=0;i+1<pts.length;i++){const[a,b]=pts[i],[c,d]=pts[i+1],l=Math.hypot(c-a,d-b);if(l>.01){seg.push({a,b,u:(c-a)/l,w:(d-b)/l,l,s:L});L+=l}}
  return{L,seg,near(x,z){let best=null;seg.forEach((g,i)=>{const r=(x-g.a)*g.u+(z-g.b)*g.w;if((i===0&&r<-.55)||(i===seg.length-1&&r>g.l+.55))return;const t=Math.max(0,Math.min(g.l,r)),dx=x-g.a-g.u*t,dz=z-g.b-g.w*t,d=Math.hypot(dx,dz);if(!best||d<best.d-.001)best={d,s:g.s+t,p:(Math.sign(Math.round((dx*-g.w+dz*g.u)*1e6))||1)*d,g}});
    const A=seg[0],Z=seg[seg.length-1]; // nothing behind the start or past the end
    if(best&&best.s<2&&(x-A.a)*A.u+(z-A.b)*A.w<-.55)return null;if(best&&best.s>L-2&&(x-Z.a)*Z.u+(z-Z.b)*Z.w>Z.l+.55)return null;return best}};
}
const TRACK_W=[1,1.7,2.7];
function trackHeight(it,L){
  const {y0,y1,g0,g1,v,s:sz}=it,f0=it.f0||0,f1=it.f1||0,run=Math.max(.1,L-f0-f1),dy=y1-y0; if(Math.abs(dy)/run>.86)return null;
  if(it.t==='stairs')return s=>y0+dy*Math.max(0,Math.min(1,(s-f0)/run));
  const both=g0&&g1,lift=v===6?(f0||f1?0:.5):v===3?(both?1.5:0):both?[2,3,4.5][sz]:0,sag=v===3?Math.min([1.5,2.5,3.5][sz],run/7,both?1:9):0;
  return s=>{const t=Math.max(0,Math.min(1,(s-f0)/run));return y0+dy*t+(both||v===6?Math.min(lift,.5+s*.5,.5+(L-s)*.5):0)-sag*4*t*(1-t)};
}
function trackCols(it){
  const T=trackLine(it.pts),H=trackHeight(it,T.L); if(!H||T.L<3||T.L>170)return null;
  const R=it.w??TRACK_W[it.s],W=R+1.05,xs=it.pts.map(p=>p[0]),zs=it.pts.map(p=>p[1]),out=[];
  for(let x=Math.floor(Math.min(...xs)-W);x<=Math.max(...xs)+W;x++)for(let z=Math.floor(Math.min(...zs)-W);z<=Math.max(...zs)+W;z++){
    const n=T.near(x,z);if(!n||n.d>W)continue;const q=Math.round(H(n.s)*2)/2,half=q!==Math.floor(q);out.push({x,z,s:n.s,p:n.p,edge:n.d>R,half,by:half?Math.floor(q)+1:q,g:n.g});
  }
  return{cols:out,L:T.L,W,R};
}
const domeTop=(R,d)=>d>R+.4?-1:Math.round(R*.28+Math.sqrt(Math.max(0,(R+.4)**2-d*d))*.72); // the glass of a dome, d blocks from its middle
/* ---------- Streets, districts and whole cities ----------
   Everything here only writes to the plan of the town (cells, paths, items); generate() turns it into blocks.
   Path types: 11 roadway, 12 pavement, 13 painted line, 14 zebra stripe, 15 wheat, 16 carrots, 17 potatoes. */
const REACH={pen:[6,8,11],coop:[4,5,6],canefarm:[6,8,8],smelter:[4,5,6],netherportal:[4,5,6],lavapool:[4,6,8],fungus:[2,3,5],basaltcol:[2,3,5],firekeep:[8,9,11],voidtree:[2,4,6],endrocks:[2,3,5],endspire:[5,6,8],wartbed:[2,3,4],soulfire:[1,2,2],endlamp:[1,2,2],barn:[5,7,9],chapel:[8,10,14],greenhouse:[4,6,9],teahouse:[5,6,8],pyramid:[7,10,15],ferris:[7,10,14],lighthouse:[2,3,4],reactor:[4,5,7],stave:[4,5,6],factory:[7,9,12],airdock:[3,3,3],clockhall:[5,5,6],minehead:[4,5,7],greatforge:[5,6,8],greatgate:[5,7,10],dragon:[7,10,15],greattree:[8,11,14],wizard:[5,7,9],portal:[4,5,7],abbey:[12,15,21],garth:[6,8,10],galleon:[12,18,25],wreck:[10,14,19],skullrock:[5,7,10],temple:[8,11,14],seadome:[10,14,18],carousel:[5,7,9],coaster:[11,15,19],droptower:[4,4,4],circus:[6,9,12],ruin:[4,6,10],station:[7,9,12],vines:[4,6,8],winepress:[3,3,4],arena:[7,10,14],camel:[4,7,10],rink:[6,8,11],leverbridge:[7,8,9],library:[8,8,8],sorter:[5,6,8],wheatfarm:[6,8,11],hiddenstairs:[9,11,13],carttower:[7,7,7]};
const ROADS=[ // per theme: roadway, its odd stones, pavement, painted line
  ['cobblestone','andesite','stone_bricks','polished_andesite'],['gray_concrete','gray_concrete','smooth_stone','white_concrete'],['polished_andesite','andesite','stone_bricks','polished_diorite'],['smooth_sandstone','sandstone','cut_sandstone','orange_terracotta'],
  ['stone_bricks','andesite','smooth_sandstone','quartz_block'],['black_concrete','black_concrete','gray_concrete','magenta_concrete'],['andesite','cobblestone','spruce_planks','polished_andesite'],['bricks','bricks','polished_andesite','waxed_cut_copper'],['polished_andesite','andesite','deepslate_tiles','gold_block'],['calcite','smooth_quartz','birch_planks','prismarine_bricks'],['blackstone','polished_blackstone_bricks','nether_bricks','gold_block'],['end_stone_bricks','end_stone','purpur_block','magenta_concrete']];
const isRoad=t=>{t=(t||0)%100;return t===11||t===13||t===14}, WALKW=[1,2,2]; // pavement beside narrow, middling and wide roads
const LAMPS=['lamp','streetlight','toro','lamp','lamp','streetlight','lamp','steamlamp','brazier','lamp','soulfire','endlamp'], TREES=[['tree','pine'],['tree'],['tree','bamboo'],['palm','palm','cactus'],['palm','tree'],['tree','pylon'],['pine'],['tree'],['pine'],['glowtree','tree','mushroom'],['fungus','fungus','basaltcol'],['voidtree','voidtree','endrocks']], YARD=[['well','garden','bench','haystack','woodpile'],['pool','sunbed','hedge','bench'],['toro','koi','bonsai','zen'],['cactus','rug','oasis'],['umbrella','crates','bench'],['vending','hologram'],['firepit','woodpile','dryrack'],['pipes','crates','boiler'],['kegs','anvil','minecart'],['mushroom','moonwell','leafarch','garden'],['wartbed','lavapool','soulfire','basaltcol'],['endrocks','crystal','voidtree']];
const SQUARE=[['stall','stall','cart','bench','crates'],['sculpture','bench','hedge'],['toro','bonsai','bench'],['stall','rug','tent'],['stall','icecream','bench'],['noodles','vending','neonsign'],['firepit','sled','stall'],['clockpost','gears','stall'],['kegs','anvil','stall','brazier'],['bench','mushroom','leafarch'],['stall','soulfire','wartbed','lavapool'],['bench','crystal','endrocks']], STAR=[['fountain','statue'],['fountain','sculpture'],['fountain','torii'],['oasis','obelisk'],['fountain'],['hologram','fountain'],['runestone','firepit'],['gears','statue'],['dwarf','anvil'],['moonwell'],['netherportal'],['crystal','voidtree']];
const MARKS=[['chapel'],['greenhouse'],['teahouse'],['pyramid'],['ferris'],['reactor'],['stave'],['clockhall','factory'],['minehead','greatforge'],['greattree','wizard','portal'],['firekeep'],['endspire','portal']];
const DISTRICT=[['houses','Houses'],['town','Town'],['centre','City centre'],['high','High-rise'],['works','Workshops'],['square','Square'],['park','Park'],['village','Village'],['farm','Farm'],['castle','Castle'],['harbour','Harbour'],['camp','Camp'],['mine','Mine'],['hold','Dwarf city'],['elven','Elven forest'],['sky','Sky islands'],['lair','Dragon mountain'],['burrows','Burrow hills'],['monastery','Monastery'],['cove','Pirate cove'],['sunken','Sunken city'],['funfair','Theme park'],['railway','Railway'],['vineyard','Vineyard'],['ruins','Ancient ruins'],['caravan','Caravan stop'],['ski','Ski village']];
const OPEN=new Set(['village','farm','castle','harbour','camp','mine','hold','elven','sky','lair','burrows','monastery','cove','sunken','funfair','railway','vineyard','ruins','caravan','ski']), LEGEND=new Set(['mine','hold','elven','sky','lair','burrows','monastery','cove','sunken','railway','vineyard','ruins','ski']); // these stand on their own, without streets round them
// what a new map can start with: [name, blocks across]; the last ones are single places
const PLACES={village:['Village',110],town:['Town',150],large:['Large town',210],city:['City',330],metropolis:['Metropolis',450],castle:['Castle',84],farm:['Farm',84],harbour:['Harbour',96],camp:['Camp',52],mine:['Mine',104],hold:['Dwarf city',176],elven:['Elven forest',132],sky:['Sky islands',140],lair:['Dragon mountain',140],burrows:['Burrow hills',96],monastery:['Monastery',108],cove:['Pirate cove',124],sunken:['Sunken city',136],funfair:['Theme park',116],railway:['Railway and two villages',206],vineyard:['Vineyard',96],ruins:['Ancient ruins',96],caravan:['Caravan stop',84],ski:['Ski village',116]};
// how the streets of a town are laid out; a new map picks one by itself unless it is told which
const LAYOUTS={grid:'Grid',old:'Old town',round:'Round',long:'Along one road',twin:'Two centres',star:'Star',free:'Free form'};
/* city(town,{R,theme,add,solid}) returns the tools that draw on a town.
   R: random numbers, add: puts an item in the town, solid(x,z): is something already standing here? */
function city(town,{R=Math.random,add,solid=()=>false,mine=false}){
  const P2=town.paths,at=(x,z)=>P2.get(x+','+z),put=(x,z,v)=>P2.set(x+','+z,v),pick=a=>a[Math.floor(R()*a.length)],ri=(a,b)=>a+Math.floor(R()*(b-a+1)),land=(x,z)=>town.height.get(x+','+z)||0,on=(x,z)=>x>=0&&z>=0&&x<WS&&z<WS,wet=(x,z)=>at(x,z)===4;
  let taste=false,side=2,last='';const ofTheme=[];const styles=t=>ofTheme[t]??=(all=>{const own=mine?all.filter(i=>STYLES[i].mine):[];const l=own.length?own:all.filter(i=>!STYLES[i].mine);if(!taste||l.length<4)return l;const mix=l.slice();for(let i=mix.length-1;i>0;i--){const j=ri(0,i);[mix[i],mix[j]]=[mix[j],mix[i]]}const keep=mix.slice(0,Math.max(3,Math.round(l.length*(.5+R()*.4)))),keepC=l.find(i=>STYLES[i].castle);if(keepC&&!keep.includes(keepC))keep.push(keepC);return[...keep,keep[0],keep[0],keep[1]]})(STYLES.map((q,i)=>q&&q.t===t?i:0).filter(Boolean));
  const things=[]; // [x,z,r] of what was put down, so that nothing stands on top of anything else
  const thing=(th,k,x,z,s=0,r=0,rad=2)=>{x=Math.round(x);z=Math.round(z);if(!on(x-rad,z-rad)||!on(x+rad,z+rad))return false;for(const[a,b,c]of things)if(Math.max(Math.abs(a-x),Math.abs(b-z))<=c+rad)return false;
    const y=land(x,z);for(let i=-rad;i<=rad;i++)for(let j=-rad;j<=rad;j++)if(solid(x+i,z+j)||taken.has((x+i)+','+(z+j))||wet(x+i,z+j)||Math.abs(land(x+i,z+j)-y)>1||rad>0&&isRoad(at(x+i,z+j)))return false;things.push([x,z,rad]);add({t:'deco',k,g:1,x,y:0,z,s,r,th});return true};
  let trades=ri(0,11);const taken=new Set(); // columns under new buildings
  function street(x0,z0,x1,z1,w,th,lamps=true){ // a straight street with pavements; where it meets another the lines stop and crossings appear
    const ax=Math.abs(x1-x0)>=Math.abs(z1-z0),a0=Math.min(ax?x0:z0,ax?x1:z1),a1=Math.max(ax?x0:z0,ax?x1:z1),c=ax?z0:x0,pw=WALKW[Math.min(2,w-1)],T=th*100,W=w+pw,Q=(a,u)=>ax?[a,c+u]:[c+u,a];
    const old=new Map();for(let a=a0-W;a<=a1+W;a++)for(let u=-W;u<=W;u++){const[x,z]=Q(a,u),t=at(x,z);if(t)old.set(a+','+u,t%100===4?4:t%100)}
    const was=(a,u)=>old.get(a+','+u),road=t=>t===11||t===13||t===14;
    for(let a=a0-W;a<=a1+W;a++)for(let u=-W;u<=W;u++){
      const[x,z]=Q(a,u),t=was(a,u),end=a<a0-w||a>a1+w;if(!on(x,z)||t===4||solid(x,z)||taken.has(x+','+z))continue;town.lines.delete(x+','+z);
      if(Math.abs(u)<=w&&!end){const cross=[-w,0,w].some(v=>road(was(a,v)));
        if(cross)put(x,z,T+11);else if(t===12&&a>a0+w&&a<a1-w)put(x,z,T+(((u+w)%2)?11:14));else put(x,z,T+(u===0&&w>1&&((a%5)+5)%5<3?13:11))}
      else if(road(t)){if(!end&&road(was(a,Math.sign(u)*(w+1)))&&road(was(a,Math.sign(u)*W)))put(x,z,T+((a&1)?11:14))}
      else put(x,z,T+12);
    }
    // over water the street becomes a bridge
    const mid=a=>{const[x,z]=Q(a,0);return was(a,0)===4&&on(x,z)};
    for(let a=a0;a<=a1;a++)if(mid(a)){let b=a;while(b+1<=a1&&mid(b+1))b++;if(b===a1||a===a0)break;const s=a-4,e=b+4,n=e-s+1,[x,z]=Q(s,0);
      if(s>=a0-W&&e<=a1+W&&n<(taste?50:140)){const s2=Math.min(2,w-1),v=n<16?pick([0,0,1]):pick([0,0,0,7]),it={t:'bridge',v,x,z,d:ax?1:2,n,y0:land(x,z)-1,y1:land(...Q(e,0))-1,g0:1,g1:1,hw:[1,2,3][s2],s:s2,doors:[],th};if(on(...Q(e,0))&&bridgeProfile(it))add(it)}a=b}
    if(lamps)for(let a=a0+w+pw+3,n=0;a<a1-w-pw-2;a+=w>2?11:13,n++)for(const u of w>1?[-w-pw,w+pw]:[n&1?-w-1:w+1]){const[x,z]=Q(a,u);if(at(x,z)%100===12)thing(th,LAMPS[th],x,z,0,ax?0:1,0)}
  }
  function rooms(s,X,Z,cells){ // cells: [x, z, floors, style]; leaves out what does not fit
    const {S,H}=SIZES[s],l=`g${s}_${X}_`,by=new Map();let n=0;
    for(const[x,z,f,c]of cells){let y=0,ok=true;const bx=X+x*S,bz=Z+z*S;for(let i=0;i<S&&ok;i++)for(let k=0;k<S;k++){const a=bx+i,b=bz+k;if(!on(a,b)||wet(a,b)||solid(a,b)||taken.has(a+','+b)||isRoad(at(a,b))){ok=false;break}y=Math.max(y,land(a,b))}if(ok)by.set(x+','+z,[x,z,f,c,y])}
    if(!by.size)return 0;const Y=Math.max(...[...by.values()].map(q=>q[4])),id=l+Y+'_'+Z;town.lats[id]={s,ox:X,oy:Y,oz:Z};
    for(const[x,z,f,c]of by.values()){for(let y=0;y<f&&Y+(y+1)*H<=TOP-8;y++){town.cells.set(`${id}:${x},${y},${z}`,c);n++}for(let i=0;i<S;i++)for(let k=0;k<S;k++){const q=(X+x*S+i)+','+(Z+z*S+k);taken.add(q);if(P2.has(q))P2.delete(q)}}
    // timber houses may have upper floors that stick out, a wing beside them or a passage through; what does not fit is left out when it is drawn
    {const l2=[...by.values()].filter(q=>!STYLES[q[3]].castle),done=new Set(),form=(k,w)=>{if(town.cells.has(k)){const f=copyForm(formOf(town.forms.get(k)));w(f);town.forms.set(k,formText(f))}};
      for(const q of l2){if(done.has(q))continue;const g=[q];done.add(q);for(const a of g)for(const b of l2)if(!done.has(b)&&b[3]===q[3]&&Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])===1){done.add(b);g.push(b)}
        const u=n=>rnd(X+q[0],n+s,Z+q[1],646),th=STYLES[q[3]].t,wood=th===0||th===6||th===8;if(wood&&u(1)<.45){const d=Math.floor(u(2)*4),both=u(3)<.3;for(const[x,z,f]of g)for(let y=1;y<f;y++)form(`${id}:${x},${y},${z}`,o=>{o.j.add(d);if(both)o.j.add(d+2&3)})}
        if(th!==1&&th!==5&&u(4)<.4){const a=g[Math.floor(u(5)*g.length)],d=Math.floor(u(6)*4);form(`${id}:${a[0]},0,${a[1]}`,o=>o.g.add(d))}
        const flatR=STYLES[q[3]].flat||th===2;if(!flatR&&!STYLES[q[3]].steep&&u(10)<.34){const w=u(11)<.5?'c':'k';for(const[x,z,f]of g)form(`${id}:${x},${f-1},${z}`,o=>{o.s=w})}
        if(u(12)<.16){const a=[...g].sort((a,b)=>b[2]-a[2])[0];form(`${id}:${a[0]},${a[2]-1},${a[1]}`,o=>o.u.add(Math.floor(u(13)*4)))}
        if(u(14)<.45){const S2=SIZES[s].S,open=(a,d)=>{let n=0,all=0;for(let e=0;e<S2;e+=2)for(let k=1;k<=S2+2;k+=2){const x=X+a[0]*S2+(d===1?S2-1+k:d===3?-k:e),z=Z+a[1]*S2+(d===2?S2-1+k:d===0?-k:e);all++;if(!on(x,z)||P2.has(x+','+z)||l2.some(b=>x>=X+b[0]*S2&&x<X+b[0]*S2+S2&&z>=Z+b[1]*S2&&z<Z+b[1]*S2+S2))n++}return n/all<.25};out:for(let n=0;n<4;n++){const d=(Math.floor(u(15)*4)+n)&3;for(const a of g)if(open(a,d)){for(const b of g)form(`${id}:${b[0]},0,${b[1]}`,o=>{if(!o.g.has(d))o.y.add(d)});break out}}}
        if(s&&g.length>2&&u(7)<.35){const a=g[1+Math.floor(u(8)*(g.length-1))],x=u(9)<.5;for(const b of g)if(x?b[1]===a[1]:b[0]===a[0])form(`${id}:${b[0]},0,${b[1]}`,o=>{o.t=x?'x':'z'})}}}
    // some of the houses are shops: a different trade each time, until all have had a turn
    if(s){const done=new Set(),l2=[...by.values()].filter(q=>!STYLES[q[3]].castle);for(const q of l2){if(done.has(q))continue;const g=[q];done.add(q);for(const a of g)for(const b of l2)if(!done.has(b)&&b[3]===q[3]&&Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])===1){done.add(b);g.push(b)}if(rnd(X+q[0],s,Z+q[1],645)>.45||Math.max(...g.map(a=>a[2]))>5)continue;const j=JOBKEYS[(trades++*5)%JOBKEYS.length];for(const[x,z,f]of g)for(let y=0;y<f;y++){const k=`${id}:${x},${y},${z}`;if(town.cells.has(k))town.jobs.set(k,j)}}}
    return n;
  }
  const fill=(b,v)=>{for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++)if(on(x,z)&&!wet(x,z)&&!solid(x,z)&&!taken.has(x+','+z)&&!isRoad(at(x,z))&&at(x,z)%100!==12)put(x,z,v)};
  const scatter=(b,th,list,n,rad=2,s=0)=>{for(let t=0;t<n*4&&n>0;t++)if(thing(th,pick(list),ri(b[0]+rad,b[2]-rad),ri(b[1]+rad,b[3]-rad),s,ri(0,3),rad))n--};
  // rows of buildings round the edge of a block, a yard in the middle
  function ringBlock(b,th,s,{lo,hi,gap=.06,lane=.12,tall=0}){
    const {S}=SIZES[s],nx=Math.floor((b[2]-b[0]+1)/S),nz=Math.floor((b[3]-b[1]+1)/S);if(nx<1||nz<1)return false;const X=b[0]+((b[2]-b[0]+1-nx*S)>>1),Z=b[1]+((b[3]-b[1]+1-nz*S)>>1),ring=[],pal=styles(th);
    for(let x=0;x<nx;x++)ring.push([x,0]);for(let z=1;z<nz;z++)ring.push([nx-1,z]);if(nz>1)for(let x=nx-2;x>=0;x--)ring.push([x,nz-1]);if(nx>1)for(let z=nz-2;z>0;z--)ring.push([0,z]);
    const cells=[];let left=0,c=0,f=0,skip=0;for(const[x,z]of ring){if(skip>0){skip--;left=0;continue}if(left<=0){if(cells.length&&R()<lane)continue;left=ri(1,4);let n=pick(pal);if(n===c)n=pick(pal);c=n;f=ri(lo,hi)+(R()<tall?ri(2,4):0)}left--;if(R()<gap)continue;cells.push([x,z,Math.max(1,f-(R()<.18?1:0)),c])}
    rooms(s,X,Z,cells);if(nx>2&&nz>2){const y=[X+S,Z+S,X+(nx-1)*S-1,Z+(nz-1)*S-1];scatter(y,th,TREES[th],Math.max(1,Math.round((y[2]-y[0])*(y[3]-y[1])/160)),2);scatter(y,th,YARD[th],ri(1,2),3)}return true;
  }
  const BLOCK={
    houses(b,th){ // free-standing houses in gardens
      const pal=styles(th),W=b[2]-b[0]+1,D=b[3]-b[1]+1,nx=Math.max(1,Math.floor(W/14)),nz=Math.max(1,Math.floor(D/14)),lw=W/nx,ld=D/nz;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
        if(R()<.05)continue;const x0=Math.floor(b[0]+i*lw)+(i?1:0),z0=Math.floor(b[1]+j*ld)+(j?1:0),x1=Math.floor(b[0]+(i+1)*lw)-1,z1=Math.floor(b[1]+(j+1)*ld)-1,fits=[];
        for(const s of[0,1])for(const m of[[[0,0,2]],[[0,0,1],[1,0,2]],[[0,0,2],[0,1,1]],[[0,0,1],[1,0,1],[1,1,2]],[[0,0,2],[1,0,1]],[[0,0,3]],[[0,0,2],[0,1,2]]]){const w=(Math.max(...m.map(q=>q[0]))+1)*SIZES[s].S,d=(Math.max(...m.map(q=>q[1]))+1)*SIZES[s].S;if(w<=x1-x0+1&&d<=z1-z0+1)for(let n=w*d>80?3:1;n--;)fits.push([s,m,w,d])}
        if(!fits.length)continue;const[s,m,w,d]=pick(fits),c=pick(pal);rooms(s,x0+ri(0,x1-x0+1-w),z0+ri(0,z1-z0+1-d),m.map(q=>[...q,c]))}
      scatter(b,th,TREES[th],Math.round((b[2]-b[0])*(b[3]-b[1])/230),2);scatter(b,th,YARD[th],Math.round((b[2]-b[0])*(b[3]-b[1])/600)+1,2)},
    town(b,th){ringBlock(b,th,R()<.3?0:1,{lo:2,hi:3})},
    centre(b,th){ringBlock(b,th,R()<.35?2:1,{lo:3,hi:6,lane:.07,gap:.03,tall:.12})},
    high(b,th){ // towers with room to breathe, some on a wide lower storey
      const pal=styles(th),w=b[2]-b[0]+1,d=b[3]-b[1]+1,s=w>22&&d>22&&R()<.5?2:1,{S,H}=SIZES[s],g=ri(1,2),nx=Math.floor(w/S),nz=Math.floor(d/S),X=b[0]+((w-nx*S)>>1),Z=b[1]+((d-nz*S)>>1),cells=new Map(),most=Math.floor((TOP-10)/H);
      for(let x=0;x<nx;)
        {const tw=Math.min(nx-x,pick([1,2,2,3]));for(let z=0;z<nz;){const td=Math.min(nz-z,pick([1,2,2,3])),c=pick(pal),f=Math.min(most,ri(7,Math.max(8,most-1))),pod=R()<.5;for(let i=0;i<tw;i++)for(let k=0;k<td;k++){const cut=tw*td>2&&i===tw-1&&k===td-1?ri(1,4):0;cells.set((x+i)+','+(z+k),[x+i,z+k,Math.max(2,f-cut),c])}if(pod)for(let i=0;i<tw&&z+td<nz;i++)cells.set((x+i)+','+(z+td),[x+i,z+td,2,c]);z+=td+g}x+=tw+g}
      rooms(s,X,Z,[...cells.values()]);fill(b,th*100+12);scatter(b,th,[...YARD[th],...TREES[th],...TREES[th]],Math.round(w*d/220)+2,2)},
    works(b,th){ // long low sheds, stores and yards
      const pal=styles(th),w=b[2]-b[0]+1,d=b[3]-b[1]+1,S=9;fill(b,th*100+(th===1||th===5?9:1));const nx=Math.floor(w/S),nz=Math.floor(d/S),cells=[];for(let z=0;z<nz;z+=3){let x=0;while(x<nx){const n=Math.min(nx-x,ri(2,4)),c=pick(pal),f=ri(1,2);for(let i=0;i<n;i++){cells.push([x+i,z,f+(i===0&&R()<.3?2:0),c]);if(z+1<nz&&n>2)cells.push([x+i,z+1,f,c])}x+=n+1}}
      rooms(2,b[0]+((w-nx*S)>>1),b[1]+((d-nz*S)>>1),cells);scatter(b,th,th===7?['boiler','pipes','crates','engine']:th===1||th===5?['car','crates']:['crates','cart','woodpile'],ri(3,6),3)},
    square(b,th){ // paved, with something grand in the middle and stalls round it
      const cx=(b[0]+b[2])>>1,cz=(b[1]+b[3])>>1,r=Math.min(b[2]-b[0],b[3]-b[1])>>1,m=pick(MARKS[th]),s=[1,0].find(s=>REACH[m][s]+2<=r);fill(b,th*100+9);
      if(!(s!==undefined&&R()<.55&&thing(th,m,cx,cz,s,ri(0,3),REACH[m][s])))thing(th,pick(STAR[th]),cx,cz,r>9?1:0,0,Math.min(r,r>9?5:3));
      for(const[i,k]of[[-1,-1],[1,-1],[-1,1],[1,1]])thing(th,LAMPS[th],cx+i*(((b[2]-b[0])>>1)-2),cz+k*(((b[3]-b[1])>>1)-2),0,0,1);for(let t=0;t<30;t++)if(thing(th,'bellpost',ri(b[0]+3,b[2]-3),ri(b[1]+3,b[3]-3),0,0,2))break;scatter(b,th,SQUARE[th],Math.min(9,Math.round(r*r/40)+2),2)},
    park(b,th){
      const w=b[2]-b[0]+1,d=b[3]-b[1]+1,cx=b[0]+w/2,cz=b[1]+d/2,T=th*100+(th===6?3:1);
      if(w>18&&d>18){const px=cx+(R()-.5)*w*.3,pz=cz+(R()-.5)*d*.3,rx=Math.min(11,w*.22),rz=Math.min(11,d*.22);for(let x=b[0]+3;x<=b[2]-3;x++)for(let z=b[1]+3;z<=b[3]-3;z++)if(Math.hypot((x-px)/rx,(z-pz)/rz)<.9+rnd(x>>1,2,z>>1,81)*.16&&on(x,z)&&!solid(x,z)&&!taken.has(x+','+z)&&!land(x,z))put(x,z,4)}
      for(let i=0;i<=Math.max(w,d);i++){const t=i/Math.max(w,d);for(const[x,z]of[[b[0]+t*(w-1),cz+Math.sin(t*6.3)*d*.32],[cx+Math.sin(t*6.3+1)*w*.32,b[1]+t*(d-1)]])for(const[a,c]of[[0,0],[1,0],[0,1]]){const X=Math.round(x)+a,Z=Math.round(z)+c;if(X<=b[2]&&Z<=b[3]&&on(X,Z)&&!wet(X,Z)&&!solid(X,Z)&&!isRoad(at(X,Z)))put(X,Z,T)}}
      const free=(k,x,z,s,rad)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(at(Math.round(x)+i,Math.round(z)+j))return;thing(th,k,x,z,s,ri(0,3),rad)};
      for(let n=Math.round(w*d/70);n--;)free(pick(TREES[th]),ri(b[0]+2,b[2]-2),ri(b[1]+2,b[3]-2),R()<.3&&w>24?1:0,2);for(let n=Math.round(w*d/260)+1;n--;)free(pick(['bench','garden','bench',LAMPS[th],...YARD[th]]),ri(b[0]+2,b[2]-2),ri(b[1]+2,b[3]-2),0,2)},
  };
  // ---- places that stand on their own
  const free=(x0,z0,w,d,m,b)=>{if(x0-1<b[0]||z0-1<b[1]||x0+w>b[2]||z0+d>b[3])return false;let lo=99,hi=0,sum=0,n=0;for(let x=x0-m;x<x0+w+m;x++)for(let z=z0-m;z<z0+d+m;z++){if(!on(x,z)||at(x,z)||taken.has(x+','+z)||solid(x,z))return false;const h=land(x,z);lo=Math.min(lo,h);hi=Math.max(hi,h);sum+=h;n++;if(hi-lo>(town.world?7:0))return false}for(const[a,c,r]of things)if(a+r>=x0-1&&a-r<=x0+w&&c+r>=z0-1&&c-r<=z0+d)return false;
    if(hi>lo){const L=Math.round(sum/n);for(let x=x0-1;x<=x0+w;x++)for(let z=z0-1;z<=z0+d;z++){const k=x+','+z;if(!on(x,z)||at(x,z)||taken.has(k)||solid(x,z))continue;if(L)town.height.set(k,L);else town.height.delete(k)}}return true}; // on the player's own land a plot is made level first
  const wide=m=>[Math.max(...m.map(q=>q[0]))+1,Math.max(...m.map(q=>q[1]))+1];
  const HOMES=[[[0,0,2]],[[0,0,1],[1,0,2]],[[0,0,2],[0,1,1]],[[0,0,1],[1,0,1],[1,1,2]],[[0,0,2],[1,0,1]],[[0,0,1]],[[0,0,1],[1,0,1]]];
  function field(x0,z0,x1,z1,th){ // crops in one bed, a ditch down the middle, a fence with a gap
    const crop=pick([15,15,16,17]),ax=x1-x0>=z1-z0,lo=ax?z0:x0,wide2=(ax?z1:x1)-lo,rows=Math.max(1,Math.ceil((wide2-1)/9)),ditch=new Set(th===10?[]:[...Array(rows)].map((_,i)=>lo+Math.round((i+.5)*wide2/rows))),gap=ri(2,Math.max(2,x1-x0-2));
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)if(!on(x,z)||at(x,z)||taken.has(x+','+z)||solid(x,z)||land(x,z)!==land(x0,z0))return false;for(const[a,c,r]of things)if(a+r>=x0&&a-r<=x1&&c+r>=z0&&c-r<=z1)return false;
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const e=x===x0||x===x1||z===z0||z===z1;if(e){if(!(z===z1&&Math.abs(x-x0-gap)<1))town.lines.set(x+','+z,6+256*th)}else put(x,z,ditch.has(ax?z:x)&&x>x0+1&&x<x1-1&&z>z0+1&&z<z1-1?4:th*100+crop)}
    things.push([(x0+x1)>>1,(z0+z1)>>1,0]);for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)taken.add(x+','+z);return true}
  function pier(x,z,d,len,w,th){ // from the shore out over the water, with boats alongside
    const[a,b]=DV[d],[p,q]=DV[(d+1)&3],c=[[x-a*2-p*w,z-b*2-q*w],[x+a*len+p*w,z+b*len+q*w]],r={x0:Math.min(c[0][0],c[1][0]),x1:Math.max(c[0][0],c[1][0]),z0:Math.min(c[0][1],c[1][1]),z1:Math.max(c[0][1],c[1][1])};if(!on(r.x0,r.z0)||!on(r.x1,r.z1))return;
    add({t:'deck',v:pick([0,1,1,6]),s:0,y:land(x-a*2,z-b*2),...r,doors:[],th});for(let k=5;k<len-2;k+=9)for(const s of[-1,1])if(R()<.7){const X=x+a*k+p*s*(w+4),Z=z+b*k+q*s*(w+4);let ok=true;for(let i=-3;i<4&&ok;i++)for(let j=-3;j<4;j++)if(!wet(X+i,Z+j)){ok=false;break}if(ok)add({t:'deco',k:'boat',s:ri(0,1),r:d&1?1:0,g:1,x:X,y:0,z:Z,th})}
  }
  BLOCK.village=(b,th)=>{ // winding lanes, a green where they meet, houses along them and fields behind
    const w=b[2]-b[0]+1,d=b[3]-b[1]+1,cx=((b[0]+b[2])>>1)+Math.round((R()-.5)*w*.3),cz=((b[1]+b[3])>>1)+Math.round((R()-.5)*d*.3),T=th*100+(th===2||th===0||th===6?3:1),pal=styles(th),p1=R()*6,p2=R()*6,spots=[],f=(t,p)=>(Math.sin(t*5+p)-Math.sin(2.5+p));
    const lane=(n,pos,d0)=>{for(let i=0;i<n;i++){const[x,z]=pos(i/(n-1));spots.push([x,z]);for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){const X=x+u,Z=z+v;if(on(X,Z)&&!wet(X,Z)&&!solid(X,Z)&&!isRoad(at(X,Z)))put(X,Z,T)}}
      for(let i=0;i<n;i++){let[x,z]=pos(i/(n-1));if(!wet(x,z))continue;let j=i;while(j+1<n&&wet(...pos((j+1)/(n-1))))j++;const[X,Z]=pos((i+j)/2/(n-1)),L=j-i+9,s=[X-(d0===1?L>>1:0),Z-(d0===2?L>>1:0)],e=[s[0]+(d0===1?L-1:0),s[1]+(d0===2?L-1:0)],it={t:'bridge',v:pick([0,1,7]),x:s[0],z:s[1],d:d0,n:L,y0:land(...s)-1,y1:land(...e)-1,g0:1,g1:1,hw:1,s:0,doors:[],th};if(i&&j<n-1&&L<60&&!wet(...s)&&!wet(...e)&&bridgeProfile(it))add(it);i=j}};
    // a lane from edge to edge, or from the green to one edge; it passes the green wherever that lies
    const bend=.05+R()*.1,g1=(t,c,p)=>{const u=t<c?t/c*.5:.5+(t-c)/(1-c)*.5;return f(u,p)},tx=(cx-b[0])/(w-1),tz=(cz-b[1])/(d-1),ew=(l,h)=>lane(Math.max(2,Math.round((h-l)*(w-1))+1),t=>{const q=l+t*(h-l);return[b[0]+Math.round(q*(w-1)),Math.round(cz+g1(q,tx,p1)*d*bend)]},1),ns=(l,h)=>lane(Math.max(2,Math.round((h-l)*(d-1))+1),t=>{const q=l+t*(h-l);return[Math.round(cx+g1(q,tz,p2)*w*bend),b[1]+Math.round(q*(d-1))]},2);
    const way=ri(0,5),dry=(()=>{for(let x=b[0];x<=b[2];x+=3)for(let z=b[1];z<=b[3];z+=3)if(wet(x,z))return false;return true})();
    if(way<2){ew(0,1);ns(0,1)}else if(way===2){ew(0,1);R()<.5?ns(0,tz):ns(tz,1)}else if(way===3){ns(0,1);R()<.5?ew(0,tx):ew(tx,1)}else{const a=R()<.5;a?ew(0,1):ns(0,1);
      if(way===4||!dry)for(const at1 of[.2+R()*.12,.68+R()*.12]){const up=R()<.5;if(a){const X=b[0]+Math.round(at1*(w-1)),Z=Math.round(cz+g1(at1,tx,p1)*d*bend),E=up?b[1]+4:b[3]-4;lane(Math.abs(E-Z)+1,t=>[Math.round(X+Math.sin(t*3+p2)*4-Math.sin(p2)*4),Math.round(Z+(E-Z)*t)],2)}else{const Z=b[1]+Math.round(at1*(d-1)),X=Math.round(cx+g1(at1,tz,p2)*w*bend),E=up?b[0]+4:b[2]-4;lane(Math.abs(E-X)+1,t=>[Math.round(X+(E-X)*t),Math.round(Z+Math.sin(t*3+p1)*4-Math.sin(p1)*4)],1)}}
      else{const rx=Math.min(cx-b[0],b[2]-cx,w*.34)-3,rz=Math.min(cz-b[1],b[3]-cz,d*.34)-3;lane(Math.round((rx+rz)*4),t=>[Math.round(cx+Math.cos(t*6.2832)*rx),Math.round(cz+Math.sin(t*6.2832)*rz)],1)}}
    const r=Math.min(8,Math.floor(Math.min(w,d)/7));for(let x=-r-1;x<=r+1;x++)for(let z=-r-1;z<=r+1;z++)if(Math.hypot(x,z)<r+.5&&on(cx+x,cz+z)&&!wet(cx+x,cz+z)&&!solid(cx+x,cz+z))put(cx+x,cz+z,T);
    thing(th,th===3?'oasis':th===2?'koi':th===0||th===4||th===6?'well':'fountain',cx,cz,0,0,2);for(let t=0;t<40;t++)if(thing(th,'bellpost',cx+ri(-r-3,r+3),cz+ri(-r-3,r+3),0,0,2))break;for(let n=3;n--;)thing(th,pick(SQUARE[th]),cx+ri(-r,r),cz+ri(-r,r),0,ri(0,3),2);
    if(w>70&&d>70){const m=pick(MARKS[th]),q=REACH[m][0];for(let n=60;n--;){const[x,z]=pick(spots),X=x+ri(-q-6,q+6),Z=z+ri(-q-6,q+6);if(free(X-q,Z-q,2*q+1,2*q+1,1,b)&&thing(th,m,X,Z,0,ri(0,3),q))break}}
    const near=(x0,z0,W,D)=>spots.some(([x,z])=>x>x0-9&&x<x0+W+9&&z>z0-9&&z<z0+D+9);
    for(let n=0,most=Math.round(w*d/330),t=0;n<most&&t<most*45;t++){const s=R()<.35?0:1,m=pick(HOMES),[mw,md]=wide(m),S=SIZES[s].S,[x,z]=pick(spots),X=x+ri(-18,18-mw*S+8),Z=z+ri(-18,18-md*S+8);if(free(X,Z,mw*S,md*S,2,b)&&near(X,Z,mw*S,md*S)&&rooms(s,X,Z,m.map(q=>[...q,pick(pal)]).map((q,i,l)=>[q[0],q[1],q[2],l[0][3]])))n++}
    if(th!==5)for(let t=0,n=Math.round(w*d/1500);t<160&&n>0;t++){const W=ri(9,16),D=ri(9,16),X=ri(b[0]+1,b[2]-W-1),Z=ri(b[1]+1,b[3]-D-1);if(field(X,Z,X+W,Z+D,th))n--}
    if(w>60)for(let t=0;t<60;t++){const q3=REACH.pen[0];if(thing(th,'pen',ri(b[0]+q3,b[2]-q3),ri(b[1]+q3,b[3]-q3),0,ri(0,3),q3))break}
    scatter(b,th,TREES[th],Math.round(w*d/200),2);scatter(b,th,[...YARD[th],LAMPS[th]],Math.round(w*d/600)+2,2)};
  BLOCK.farm=(b,th)=>{ // a farmhouse and a barn round a yard, then beds of crops and an orchard
    const w=b[2]-b[0]+1,d=b[3]-b[1]+1,pal=styles(th),yw=Math.min(w-2,34),yd=Math.min(d-2,Math.max(20,Math.round(d*.36))),x0=b[0]+((w-yw)>>1),z0=b[1]+1,q=w>40&&yd>17?1:0,rb=REACH.barn[q]; 
    thing(th,'barn',x0+yw-rb-1,z0+rb+1,q,0,rb);rooms(1,x0,z0+1,[[0,0,2],[1,0,1],[0,1,1]].map(c=>[...c,pal[0]]));
    for(let x=x0+2;x<x0+yw-1;x++)for(let z=z0;z<b[1]+yd+2;z++)if(at(x,z)===undefined&&!taken.has(x+','+z)&&!solid(x,z)&&z>z0+15&&R()<.93)put(x,z,th*100+(th===3?8:3));
    scatter([x0,z0+14,x0+yw,b[1]+yd],th,['haystack','cart','crates','woodpile','well'],5,2);
    const top=b[1]+yd+3,mx=(b[0]+b[2])>>1;for(let z=top-2;z<=b[3];z++)for(let u=-1;u<2;u++)if(on(mx+u,z)&&!wet(mx+u,z)&&!solid(mx+u,z)&&!isRoad(at(mx+u,z)))put(mx+u,z,th*100+3);
    for(const[k,n]of[['pen',1],['canefarm',1],['coop',1],['pen',0]])for(let t=0,q2=w>60?n:0;t<90;t++){const q3=REACH[k][q2],X=ri(b[0]+q3+1,b[2]-q3-1),Z=ri(top+q3-2,b[3]-q3-1);if(Math.abs(X-mx)>q3+2&&thing(th,k,X,Z,q2,ri(0,3),q3))break}
    const beds=(X0,Z0,X1,Z1)=>{const nx=Math.max(1,Math.round((X1-X0)/18)),nz=Math.max(1,Math.round((Z1-Z0)/15)),W=(X1-X0)/nx,D=(Z1-Z0)/nz;if(W<7||D<7)return;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const e=[Math.round(X0+i*W),Math.round(Z0+j*D),Math.round(X0+(i+1)*W)-2,Math.round(Z0+(j+1)*D)-2];if(R()<.16){for(let x=e[0]+3;x<e[2]-1;x+=6)for(let z=e[1]+3;z<e[3]-1;z+=6)thing(th,TREES[th][0],x,z,0,0,2)}else field(...e,th)}};
    beds(b[0],top,mx-2,b[3]+1);beds(mx+3,top,b[2]+2,b[3]+1);if(x0-b[0]>12){beds(b[0],b[1],x0-2,top-2);beds(x0+yw+2,b[1],b[2]+2,top-2)}
    thing(th,'scarecrow',mx+4,top-1,0,0,1);scatter(b,th,TREES[th],4,2)};
  BLOCK.castle=(b,th)=>{ // a wall with towers, a gate, a keep in the yard, and a moat when there is room
    const w=b[2]-b[0]+1,d=b[3]-b[1]+1,moat=Math.min(w,d)>=56,pal=styles(th),c=pal.find(i=>STYLES[i].castle)??pal[0],m=moat?8:1,s=Math.min(w,d)>=70?1:0,{S}=SIZES[s];let nx=Math.floor((w-2*m)/S),nz=Math.floor((d-2*m)/S);nx-=1-nx%2;nz-=1-nz%2;if(nx<5||nz<5)return ringBlock(b,th,0,{lo:1,hi:2});
    const X=b[0]+((w-nx*S)>>1),Z=b[1]+((d-nz*S)>>1),g=nx>>1,cells=[],gx=X+g*S+(S>>1);
    if(moat)for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++){const o=Math.max(X-1-x,x-X-nx*S,Z-1-z,z-Z-nz*S);if(o>=2&&o<=6&&on(x,z)&&!solid(x,z)&&!taken.has(x+','+z)&&!isRoad(at(x,z))&&!land(x,z))put(x,z,4)}
    for(let x=0;x<nx;x++)for(let z=0;z<nz;z++){const ex=x===0||x===nx-1,ez=z===0||z===nz-1;if(!ex&&!ez||z===nz-1&&x===g)continue;const corner=ex&&ez,post=z===nz-1&&Math.abs(x-g)===1,half=(ex&&z===nz>>1||z===0&&x===g)&&nx>6;cells.push([x,z,corner?4:post||half?3:2,c])}
    rooms(s,X,Z,cells);for(let z=Z+(nz-1)*S-2;z<=b[3]+(moat?3:1);z++)for(let u=-1;u<=1;u++)if(on(gx+u,z)&&!wet(gx+u,z)&&!solid(gx+u,z)&&!taken.has((gx+u)+','+z))put(gx+u,z,th*100+2);
    if(moat){const s0=Z+nz*S,it={t:'bridge',v:th===0||th===6?4:0,x:gx,z:s0,d:2,n:10,y0:-1+land(gx,s0),y1:-1+land(gx,s0),g0:1,g1:1,hw:1,s:0,doors:[],th};if(on(gx,s0+9)&&bridgeProfile(it))add(it)}
    const y=[X+S,Z+S,X+(nx-1)*S-1,Z+(nz-1)*S-1],kw=y[2]-y[0]+1,kd=y[3]-y[1]+1,ks=kw>30&&kd>34?2:kw>22&&kd>26?1:0,K=SIZES[ks].S,kx=y[0]+((kw-2*K)>>1),kz=y[1]+Math.max(3,Math.round(kd*.14));
    if(kw>=2*K+4&&kd>=2*K+8)rooms(ks,kx,kz,[[0,0,5,c],[1,0,3,c],[0,1,3,c],[1,1,4,c]]);
    for(let z=kz+2*K+1;z<=y[3];z++)for(let x=y[0]+1;x<y[2];x++)if(!at(x,z)&&!taken.has(x+','+z)&&!wet(x,z)&&!solid(x,z)&&rnd(x>>1,3,z>>1,84)<.86)put(x,z,th*100+1);
    if(kw>40)for(let n=3,t=0;n&&t<60;t++){const X2=ri(y[0]+2,y[2]-9),Z2=ri(y[1]+2,y[3]-9);let ok=true;for(let i=-3;i<8&&ok;i++)for(let j=-3;j<8;j++)if(taken.has((X2+i)+','+(Z2+j))||Math.abs(X2+i-gx)<3){ok=false;break}if(ok&&rooms(0,X2,Z2,[[0,0,ri(1,2),pick(pal)]]))n--}
    scatter(y,th,th===0?['stall','crates','haystack','well','fire','cart']:SQUARE[th],Math.min(8,Math.round(kw*kd/130)),2)};
  BLOCK.harbour=(b,th)=>{ // a quay with stores behind it, piers and boats in front
    const w=b[2]-b[0]+1,d=b[3]-b[1]+1,cnt=[0,0,0,0];let n=0;for(let x=b[0];x<=b[2];x+=2)for(let z=b[1];z<=b[3];z+=2)if(wet(x,z)){n++;const u=(x-b[0])/w-.5,v=(z-b[1])/d-.5;cnt[Math.abs(u)>Math.abs(v)?(u>0?1:3):(v>0?2:0)]++}
    const side=n>12?cnt.indexOf(Math.max(...cnt)):2,ax=side&1,out=side===1||side===2?1:-1,L=ax?d:w,D=ax?w:d,near0=ax?(out>0?b[0]:b[2]):(out>0?b[1]:b[3]),a0=ax?b[1]:b[0],Q=(a,k)=>ax?[near0+out*k,a0+a]:[a0+a,near0+out*k],shore=Math.round(D*.46);
    for(let a=0;a<L;a++)for(let k=shore;k<D;k++){const[x,z]=Q(a,k),edge=Math.min(a,L-1-a);if(n<=12&&edge<rnd(a>>2,2,k>>2,85)*4*(k-shore)/D*3)continue;if(on(x,z)&&!solid(x,z)&&!taken.has(x+','+z)&&!isRoad(at(x,z))){town.height.delete(x+','+z);put(x,z,4)}}
    for(let a=0;a<L;a++)for(let k=shore-7;k<shore;k++){const[x,z]=Q(a,k);if(on(x,z)&&!wet(x,z)&&!solid(x,z))put(x,z,th*100+9)}
    const back=shore-8,pal=styles(th);if(back>8){const p=Q(1,back-1),q=Q(L-2,0),r=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],s=back>=11?2:back>=8?1:0,S=SIZES[s].S,nn=Math.floor((L-2)/S),mm=Math.max(1,Math.floor((back-1)/S)),cells=[];let c=0,left=0,f=1;for(let i=0;i<nn;i++){if(left--<=0){left=ri(1,3);c=pick(pal);f=ri(1,3);if(i&&R()<.5)continue}for(let j=0;j<Math.min(mm,2);j++)cells.push(ax?[j,i,f,c]:[i,j,f,c])}
      const near=ax?(out>0?r[2]-Math.min(mm,2)*S+1:r[0]):0,nz2=ax?0:(out>0?r[3]-Math.min(mm,2)*S+1:r[1]);rooms(s,ax?near:r[0]+((r[2]-r[0]+1-nn*S)>>1),ax?r[1]+((r[3]-r[1]+1-nn*S)>>1):nz2,cells)}
    const len=Math.min(26,D-shore-4);if(len>7)for(let a=Math.min(10,L>>2);a<L-6;a+=ri(17,22)){const[x,z]=Q(a,shore);pier(x,z,side,len-ri(0,5),1,th)}
    const q0=Q(3,shore-6),q1=Q(L-4,shore-2),qb=[Math.min(q0[0],q1[0]),Math.min(q0[1],q1[1]),Math.max(q0[0],q1[0]),Math.max(q0[1],q1[1])];scatter(qb,th,['crates','crates',LAMPS[th],th===4||th===0?'stall':'crates','rocks'],Math.round(L/8),1);
    if(L>60){const[x,z]=Q(L-6,shore-4);thing(th,'lighthouse',x,z,0,0,2)}};
  BLOCK.camp=(b,th)=>{ // tents round a fire, inside a fence
    const w=b[2]-b[0]+1,d=b[3]-b[1]+1,cx=(b[0]+b[2])>>1,cz=(b[1]+b[3])>>1,rx=Math.min(w>>1,24)-2,rz=Math.min(d>>1,24)-2;for(let x=-4;x<5;x++)for(let z=-4;z<5;z++)if(Math.hypot(x,z)<4.4&&!wet(cx+x,cz+z)&&!solid(cx+x,cz+z)&&on(cx+x,cz+z))put(cx+x,cz+z,th*100+3);thing(th,th===6?'firepit':'fire',cx,cz,1,0,2);
    for(let z=cz+4;z<=cz+rz+3;z++)for(let u=-1;u<2;u++)if(on(cx+u,z)&&!wet(cx+u,z)&&!solid(cx+u,z))put(cx+u,z,th*100+3);
    for(let i=-rx;i<=rx;i++)for(let k=-rz;k<=rz;k++){const e=Math.hypot(i/rx,k/rz);if(e<=1&&(Math.hypot((Math.abs(i)+1)/rx,k/rz)>1||Math.hypot(i/rx,(Math.abs(k)+1)/rz)>1)&&!(k>0&&Math.abs(i)<3)&&!wet(cx+i,cz+k)&&!solid(cx+i,cz+k)&&on(cx+i,cz+k))town.lines.set((cx+i)+','+(cz+k),6+16*2+256*th)}
    for(const f of[.56,.34]){const n=f>.5?9:0;for(let i=0;i<n;i++){const a=i/n*6.283+1.57+.35,x=cx+Math.cos(a)*rx*.68,z=cz+Math.sin(a)*rz*.68;thing(th,'tent',x,z,rx>17?1:0,Math.abs(Math.cos(a))>Math.abs(Math.sin(a))?(Math.cos(a)>0?3:1):(Math.sin(a)>0?0:2),rx>17?3:2)}}
    scatter([cx-rx+4,cz-rz+4,cx+rx-4,cz+rz-4],th,['crates','woodpile','cart','banner','bench'],6,1);scatter(b,th,TREES[th],Math.round(w*d/300),2)};
  legends({town,put,at,pick,ri,R,on,land,wet,solid,taken,things,thing,rooms,styles,scatter,street,add,BLOCK,free,field,pier});smallPlaces({town,put,at,pick,ri,R,on,land,wet,solid,taken,things,thing,rooms,styles,scatter,add,BLOCK,free});
  // villagers need a bell: when the square was too full for one, it stands somewhere near
  const bell=(b,th)=>{const has=()=>town.items.some(i=>i.k==='bellpost');for(const rad of[2,1,0])for(let t=0;t<250;t++){if(has())return;thing(th,'bellpost',ri(b[0]+2,b[2]-2),ri(b[1]+2,b[3]-2),0,0,rad)}};
  const TARGET={mine:[999,999],hold:[999,999],elven:[999,999],sky:[999,999],lair:[999,999],burrows:[999,999],monastery:[999,999],cove:[999,999],sunken:[999,999],funfair:[999,999],railway:[999,999],vineyard:[999,999],ruins:[999,999],caravan:[999,999],ski:[999,999],village:[999,999],farm:[999,999],castle:[999,999],harbour:[999,999],camp:[999,999],houses:[40,30],town:[34,28],centre:[40,34],high:[44,36],works:[60,40],square:[999,999],park:[999,999]};
  // splits a piece of land into blocks with streets between them, then fills every block
  function district(b,kind,th,w=1){if(OPEN.has(kind)){BLOCK[kind](b,th);return 1} // b: the land inside the surrounding streets
    const g=w+WALKW[Math.min(2,w-1)],cut=(b,n)=>{const W=b[2]-b[0]+1,D=b[3]-b[1]+1,[m]=TARGET[kind],lo=TARGET[kind][1]*.62;
      const alongX=W>=D,L=alongX?W:D;if(n<7&&L>m*1.25&&(L-2*g-1)/2>=lo*.8){const c=(alongX?b[0]:b[1])+Math.round(L*(.5+(R()-.5)*(L>m*2?.3:.1)));if(alongX)street(c,b[1]-1,c,b[3]+1,w,th);else street(b[0]-1,c,b[2]+1,c,w,th);
        const A=alongX?[b[0],b[1],c-g-1,b[3]]:[b[0],b[1],b[2],c-g-1],B=alongX?[c+g+1,b[1],b[2],b[3]]:[b[0],c+g+1,b[2],b[3]];return[...cut(A,n+1),...cut(B,n+1)]}return[b]};
    const blocks=cut(b,0);blocks.forEach((q,i)=>{let k=kind;if(blocks.length>4&&kind!=='park'&&kind!=='square'&&kind!=='works'){const r=R();if(r<.07)k='park';else if(r<.11)k='square'}BLOCK[k](q,th)});return blocks.length;
  }
  // a river through the middle, the sea on one side, or water all round; span: the land that has to stay dry
  function waters(kind,span,aside=false,shore=0){
    const mid=WS/2,h=span/2;
    if(kind==='river'){const ax=R()<.5,small=span<190,off=aside?(R()<.5?-1:1)*(h+16):(R()-.5)*span*(small?.5:.4),wob=aside?ri(3,8):small?ri(4,16):ri(10,38),ph=R()*6,wd=span<130?4:span<250?6:span<400?7:9;for(let a=0;a<WS;a++){if(small&&Math.abs(a-mid)>h+70)continue;const c=mid+off+Math.sin(a/WS*7+ph)*wob+Math.sin(a/WS*17+ph)*5;for(let u=-wd-1;u<=wd+1;u++){const k=Math.round(c+u),x=ax?a:k,z=ax?k:a;if(on(x,z)&&Math.abs(u)<=wd+rnd(a>>2,1,u>0?1:0,88)*1.5)put(x,z,4)}}}
    else if(kind==='coast'){const put2=(x,z)=>side===2?put(x,z,4):side===0?put(x,WS-1-z,4):side===1?put(z,x,4):put(WS-1-z,x,4),lo=Math.max(0,Math.floor(mid-h-60)),hi=Math.min(WS-1,Math.ceil(mid+h+60)),z0=shore||mid+h+5;for(let x=lo;x<=hi;x++){const e=Math.min(x-lo,hi-x),f=z0+Math.sin(x/19)*2.4+rnd(x>>2,1,0,88)*1.5,g=Math.min(WS-1,z0+44,z0+6+e*1.6);for(let z=Math.round(f);z<=g;z++)put2(x,z)}}
    else if(kind==='island'){const r=h+7,o=h+42;for(let x=0;x<WS;x++)for(let z=0;z<WS;z++){const u=Math.abs(x-mid),v=Math.abs(z-mid),q=Math.pow(u**5+v**5,.2)+Math.sin(Math.atan2(z-mid,x-mid)*9)*2+rnd(x>>2,1,z>>2,88)*1.6;if(q>r&&q<o){const e=q<r+1.8;if(!e)put(x,z,4);else put(x,z,8)}}}
  }
  function shoreline(kind,span,th,moat=false){ // piers where the land meets the sea
    const mid=WS/2,go=(x,z,d)=>{const[a,b]=DV[d];for(let n=0;n<WS/2;n++,x+=a,z+=b){if(!on(x+a*30,z+b*30))return;if(wet(x,z)&&wet(x+a*12,z+b*12)){pier(x,z,d,20,1,th);return}}},h=Math.round(moat?span/2+2:span*.44);
    if(kind==='coast'){const spot=(a,k)=>side===2?[a,mid+k]:side===0?[a,mid-1-k]:side===1?[mid+k,a]:[mid-1-k,a],from=Math.round(span/2+(moat?2:-6));for(let x=mid-h;x<=mid+h;x+=ri(22,30))go(...spot(Math.round(x),from),side);if(th!==1&&th!==5)thing(th,'lighthouse',...spot(mid+(R()<.5?-1:1)*(h+4),Math.round(span/2)),1,0,3)}
    if(kind==='island'){for(const[d,x,z]of[[2,mid,mid+h],[1,mid+h,mid],[0,mid,mid-h],[3,mid-h,mid]])for(const o of[-16,16])go(Math.round(x+(d&1?0:o)),Math.round(z+(d&1?o:0)),d)}
  }
  function place(kind,themes,water,layout){ // anything a new map can start with
    taste=true;ofTheme.length=0;side=kind==='harbour'||kind==='castle'?2:ri(0,3);
    let span=PLACES[kind][1];const mid=WS/2,th=themes[0];
    if(!OPEN.has(kind))return whole({span,themes,water,layout});
    const h=span>>1,b=[mid-h,mid-h,mid+h,mid+h];waters(water,span,kind!=='village',kind==='harbour'?Math.round(mid-h+span*.46):0);if(kind==='harbour'&&water==='island')for(let x=b[0]+4;x<=b[2]-4;x++)for(let z=b[3];z<b[3]+13;z++)put(x,z,4);
    BLOCK[kind](b,th);if(kind==='village')bell(b,th);if(kind!=='harbour')shoreline(water,span,th,kind==='castle');
    for(let n=water==='island'?0:h>60?56:34,t=0;n>0&&t<300;t++){const x=ri(mid-h-50,mid+h+50),z=ri(mid-h-50,mid+h+50);if((x<b[0]-3||x>b[2]+3||z<b[1]-3||z>b[3]+3)&&!at(x,z)&&land(x,z)===0&&thing(th,pick(TREES[th]),x,z,ri(0,2),0,4))n--}return 1;
  }
  /* a whole town or city: avenues first, then what lies between them, dense in the middle and thinning out */
  function whole({span=330,themes=[0],water='river',layout=''}){
    if(water==='coast'||water==='island')span=Math.min(span,WS-94);const size=span<250?0:span<390?1:2,little=span<190,mid=WS/2,mixed=themes.length>1,names=Object.keys(LAYOUTS),L=last=LAYOUTS[layout]?layout:pick(names);
    // how long and wide it is, and where: a town by the sea reaches its shore
    const thin=L==='long'?[.4,.58]:L==='twin'?[.62,.82]:L==='round'||L==='star'?[.92,1]:[.74,1],turn=R()<.5,e1=span*(L==='long'||L==='twin'?1:.84+R()*.16),e2=Math.max(little?92:118,span*(thin[0]+R()*(thin[1]-thin[0]))),ext=turn?[e2,e1]:[e1,e2],c0=[mid,mid];
    if(water==='coast'){const a=side&1?0:1,to=side===1||side===2?1:-1;c0[a]+=to*(span-ext[a])/2}else for(const a of[0,1])c0[a]+=(R()-.5)*(span-ext[a])*.8;
    // the streets: blocks as wide as this town likes them, even in a grid, uneven in an old town
    const big=little?ri(38,56):[ri(52,74),ri(58,86),ri(64,92)][size]*(L==='old'?.8:1),wild=L==='grid'?0:L==='old'?.3:.16;
    const cuts=a=>{const from=Math.round(c0[a]-ext[a]/2)+4,to=Math.round(c0[a]+ext[a]/2)-5,n=Math.max(2,Math.round((to-from)/(big*(L==='grid'?1:.88+R()*.24)))),w=[];for(let i=0;i<n;i++)w.push(1+(R()-.5)*2*wild);const sum=w.reduce((p,q)=>p+q,0),l=[from];let at0=from;for(let i=0;i<n-1;i++){at0+=w[i]/sum*(to-from);l.push(Math.round(at0))}l.push(to);
      for(let i=1;i<l.length-1;)if(l[i]-l[i-1]<32||l[i+1]-l[i]<32&&i===l.length-2)l.splice(i,1);else i++;return l},xs=cuts(0),zs=cuts(1),nx=xs.length-1,nz=zs.length-1;
    waters(water,span);
    const mx=i=>(xs[i]+xs[i+1])/2,mz=j=>(zs[j]+zs[j+1])/2,off=()=>L==='grid'||L==='round'?(R()-.5)*.24:(R()-.5)*.5,hearts=L==='twin'?(turn?[[c0[0],c0[1]-e1*.29],[c0[0],c0[1]+e1*.29]]:[[c0[0]-e1*.29,c0[1]],[c0[0]+e1*.29,c0[1]]]):[[c0[0]+off()*ext[0]*.6,c0[1]+off()*ext[1]*.6]];if(R()<.5)hearts.reverse();
    const near=([x,z])=>{let b=null,d=1e9;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const e=Math.hypot(mx(i)-x,mz(j)-z);if(e<d){d=e;b=[i,j]}}return b},heart=hearts.map(near),[hi,hj]=heart[0],p1=R()*6.3,p2=R()*6.3;
    const ring=(i,j)=>Math.hypot((mx(i)-c0[0])/(ext[0]/2),(mz(j)-c0[1])/(ext[1]/2)),ang=(i,j)=>Math.atan2(mz(j)-c0[1],mx(i)-c0[0]);
    const shape={grid:()=>true,long:(i,j)=>nx*nz<7||rnd(i,31,j,Math.floor(p1*999))>.14,round:(i,j)=>ring(i,j)<1.06&&!((i===0||i===nx-1)&&(j===0||j===nz-1)&&nx>2&&nz>2),old:(i,j)=>ring(i,j)<1.02+.16*Math.sin(ang(i,j)*3+p1),free:(i,j)=>ring(i,j)<.92+.3*Math.sin(ang(i,j)*2+p1)+.2*Math.sin(ang(i,j)*3+p2),
      star:(i,j)=>i===hi||j===hj||ring(i,j)<(little?.5:.66),twin:(i,j)=>(turn?i===hi:j===hj)||hearts.some(h=>Math.hypot((mx(i)-h[0])/(ext[0]*(turn?.52:.27)),(mz(j)-h[1])/(ext[1]*(turn?.27:.52)))<1)}[L];
    // only what hangs together with the middle; too small a town falls back on the whole of its land
    const reach=ok=>{const seen=new Set([hi+','+hj]),q=[[hi,hj]];for(const[i,j]of q)for(const[a,b]of DV){const I=i+a,J=j+b,k=I+','+J;if(I<0||J<0||I>=nx||J>=nz||seen.has(k)||!ok(I,J))continue;seen.add(k);q.push([I,J])}return seen};
    let alive=reach(shape);if(alive.size<Math.min(nx*nz,little?6:size?10:7))alive=reach((i,j)=>ring(i,j)<1.2);if(alive.size<Math.min(nx*nz,4))alive=reach(()=>true);const live=(i,j)=>alive.has(i+','+j);
    const main=Math.max(1,Math.min(nx-1,hi+ri(0,1)))||1,mainZ=Math.max(1,Math.min(nz-1,hj+ri(0,1)))||1,wide=(i,m,n)=>little?(i===m?2:1):i===m?3:i===0||i===n?1:2;
    // here and there two blocks grow together, and the street between them is left out
    const joined=new Map(),shutX=new Set(),shutZ=new Set(),grown=L==='grid'?.06:L==='old'?.34:.2;
    for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const k=i+','+j;if(!live(i,j)||joined.has(k)||heart.some(h=>h[0]===i&&h[1]===j)||R()>grown)continue;const[a,b]=R()<.5?[1,0]:[0,1],I=i+a,J=j+b,k2=I+','+J;if(!live(I,J)||joined.has(k2)||heart.some(h=>h[0]===I&&h[1]===J)||a&&I===main||b&&J===mainZ)continue;joined.set(k,[I,J]);joined.set(k2,null);(a?shutX:shutZ).add(a?I+','+j:i+','+J)}
    // no avenue lies in the river: the blocks on both sides simply end at its banks
    const drowned=(x0,z0,x1,z1)=>{let n=0,w=0;for(let t=0;t<=1;t+=.04){n++;const x=Math.round(x0+(x1-x0)*t),z=Math.round(z0+(z1-z0)*t);if([-3,0,3].some(e=>wet(x0===x1?x+e:x,x0===x1?z:z+e)))w++}return w>n*.42};
    for(let i=0;i<=nx;i++)for(let j=0;j<nz;j++)if(drowned(xs[i],zs[j],xs[i],zs[j+1]))shutX.add(i+','+j);for(let i=0;i<nx;i++)for(let j=0;j<=nz;j++)if(drowned(xs[i],zs[j],xs[i+1],zs[j]))shutZ.add(i+','+j);
    const zone=[],ts=themes.slice();for(let i=ts.length-1;i>0;i--){const j=ri(0,i);[ts[i],ts[j]]=[ts[j],ts[i]]}const u=ri(0,2),v=ri(0,2),far=(i,j)=>Math.min(...hearts.map(h=>Math.hypot((mx(i)-h[0])/(span/2),(mz(j)-h[1])/(span/2)))),themeOf=(i,j)=>mixed?ts[(Math.floor((i+u)/Math.max(1,nx/2.6))+3*Math.floor((j+v)/Math.max(1,nz/2.6)))%ts.length]:themes[0];
    for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)if(live(i,j)&&joined.get(i+','+j)!==null){const[I,J]=joined.get(i+','+j)||[i,j];zone.push({i,j,I,J,e:far(i,j),th:themeOf(i,j),heart:heart.findIndex(h=>h[0]===i&&h[1]===j)})}
    zone.sort((a,b)=>(b.heart>=0)-(a.heart>=0)||a.e-b.e);const thAt=(i,j)=>live(i,j)?themeOf(i,j):undefined;
    // avenues, in whole runs, along every side of a piece that is lived in
    const upright=(i,j)=>(live(i-1,j)||live(i,j))&&!shutX.has(i+','+j),flat=(i,j)=>(live(i,j-1)||live(i,j))&&!shutZ.has(i+','+j);
    for(let i=0;i<=nx;i++)for(let j=0;j<nz;j++)if(upright(i,j)){let k=j;while(k+1<nz&&upright(i,k+1))k++;street(xs[i],zs[j],xs[i],zs[k+1],wide(i,main,nx),thAt(i,(j+k)>>1)??thAt(i-1,(j+k)>>1)??themes[0]);j=k}
    for(let j=0;j<=nz;j++)for(let i=0;i<nx;i++)if(flat(i,j)){let k=i;while(k+1<nx&&flat(k+1,j))k++;street(xs[i],zs[j],xs[k+1],zs[j],wide(j,mainZ,nz),thAt((i+k)>>1,j)??thAt((i+k)>>1,j-1)??themes[0]);i=k}
    // what kind of town it is: green or built up, busy or quiet
    const G2=w=>w+WALKW[Math.min(2,w-1)]+1,green=.05+R()*.15,busy=R()*.12,tight=.82+R()*.4,parkAt=ri(1,4),keep=!little&&R()<.4?ri(1,3):-1;
    const middle=(q,b)=>{ // a square in the middle of the piece, with proud buildings round it
      const w=b[2]-b[0]+1,d=b[3]-b[1]+1,a=.24+R()*.06,a2=.24+R()*.06,m=[b[0]+Math.round(w*a),b[1]+Math.round(d*a2),b[2]-Math.round(w*a),b[3]-Math.round(d*a2)],g=4,tall=[1,5,7].includes(q.th);
      street(m[0]-3,b[1]-1,m[0]-3,b[3]+1,1,q.th,false);street(m[2]+3,b[1]-1,m[2]+3,b[3]+1,1,q.th,false);street(m[0]-3,m[1]-3,m[2]+3,m[1]-3,1,q.th,false);street(m[0]-3,m[3]+3,m[2]+3,m[3]+3,1,q.th,false);BLOCK.square(m,q.th);
      const k=little?'town':tall?'high':'centre';for(const c of[[b[0],b[1],m[0]-g-2,b[3]],[m[2]+g+2,b[1],b[2],b[3]],[m[0]-1,b[1],m[2]+1,m[1]-g-2],[m[0]-1,m[3]+g+2,m[2]+1,b[3]]])BLOCK[k](c,q.th)};
    let castle=false,parks=0;const pieces=[],most=Math.max(1,Math.round(zone.length*.16));
    zone.forEach((q,n)=>{const b=[xs[q.i]+G2(wide(q.i,main,nx)),zs[q.j]+G2(wide(q.j,mainZ,nz)),xs[q.I+1]-G2(wide(q.I+1,main,nx)),zs[q.J+1]-G2(wide(q.J+1,mainZ,nz))],r=R(),tall=[1,5,7].includes(q.th),e=q.e*tight,w=b[2]-b[0]+1,d=b[3]-b[1]+1;pieces.push(b);
      if(q.heart>=0){middle(q,b);bell(b,q.th);return}
      if(n>=keep&&keep>0&&!castle&&Math.min(w,d)>=48&&Math.max(w,d)<100&&![1,5].includes(q.th)&&styles(q.th).some(i=>STYLES[i].castle)){castle=true;BLOCK.castle(b,q.th);return}
      let kind=little?(n===parkAt&&zone.length>3?'park':e<.6?(r<green*.5?'park':'town'):r<green?'park':r<.34+tight*.3?'houses':'town'):n===parkAt?'park':e<.4?(tall?'high':'centre'):e<.66?(r<green?'park':r<.55?'centre':tall&&r<.75?'high':'town'):e<.92?(r<busy?'works':r<busy+green?'park':r<.8?'town':'houses'):r<green?'park':r<green+busy?'works':'houses';
      if(kind==='park'&&(parks>=most||Math.max(w,d)>100))kind=little||e>.8?'houses':'town';if(little&&zone.length<7&&(kind==='houses'||kind==='park'&&zone.length<5))kind='town';if(kind==='park')parks++;
      district(b,kind,q.th,1)});
    shoreline(water,span,themes[0]);
    // countryside: fields and orchards on some sides, and trees wherever nothing else is
    const box=[Math.min(...pieces.map(b=>b[0])),Math.min(...pieces.map(b=>b[1])),Math.max(...pieces.map(b=>b[2])),Math.max(...pieces.map(b=>b[3]))],out=(x0,z0,x1,z1,m)=>x1<box[0]-m||x0>box[2]+m||z1<box[1]-m||z0>box[3]+m,th=themes[0];
    if(water!=='island'&&![1,5,11].includes(th)&&R()<.7){const a=R()*6.3;for(let n=ri(4,[9,14,16][size]),t=0;n>0&&t<500;t++){const g=a+(R()-.5)*2.6,k=1+R()*.3,W=ri(10,20),D=ri(10,18),x=Math.round((box[0]+box[2])/2+Math.cos(g)*((box[2]-box[0])/2+34)*k-W/2),z=Math.round((box[1]+box[3])/2+Math.sin(g)*((box[3]-box[1])/2+34)*k-D/2);
      if(!on(x-3,z-3)||!on(x+W+3,z+D+3)||!out(x,z,x+W,z+D,20))continue;if(R()<.22){let ok=0;for(let i=2;i<W;i+=6)for(let j=2;j<D;j+=6)if(thing(th,TREES[th][0],x+i,z+j,0,0,2))ok++;if(ok)n--}else if(field(x,z,x+W,z+D,th))n--}}
    const inside=(x,z)=>pieces.some(b=>x>b[0]-6&&x<b[2]+6&&z>b[1]-6&&z<b[3]+6);
    for(let n=water==='island'?0:[70,110,90][size];n--;){const x=ri(6,WS-7),z=ri(6,WS-7);if(!inside(x,z)&&!at(x,z)&&Math.hypot(x-mid,z-mid)<span/2+95)thing(th,pick(TREES[th]),x,z,ri(0,2),0,4)}
    return zone.length;
  }
  // rivers and ponds of a new place get banks to suit it. Open sea keeps its own shore
  const placeAll=(kind,themes,water,layout)=>{const n=place(kind,themes,water,layout),th=themes[0],size=OPEN.has(kind)?0:PLACES[kind][1];if(water!=='coast'&&water!=='island'&&kind!=='harbour'){let c=0;for(const t of P2.values())if(t===4)c++;if(c&&c<16000)dressBanks(town,size>150?[1,10,8,4,4,10,6,11,3,2,3,3][th]:[1,1,8,4,4,10,6,3,3,2,3,3][th])}return n};
  return{get layout(){return last},street,district,whole,place:placeAll,block:BLOCK,rooms,taken,thing,field,scatter};
}
/* ---------- Road works ---------- */
/* Eases a street over the land: at most one step up in three blocks. Small rises are cut and filled, a hill that
   stands too high gets a tunnel. Works on the plan of the town, before the street is painted. */
function gradeRoad(town,[x0,z0,x1,z1],w,solid=()=>false){
  const ax=Math.abs(x1-x0)>=Math.abs(z1-z0),a0=Math.min(ax?x0:z0,ax?x1:z1),a1=Math.max(ax?x0:z0,ax?x1:z1),c=ax?z0:x0,W=w+WALKW[Math.min(2,w-1)],lo=a0-W,hi=a1+W,n=hi-lo+1,Q=(i,u)=>ax?[lo+i,c+u]:[c+u,lo+i],on=(x,z)=>x>=0&&z>=0&&x<WS&&z<WS,K=(x,z)=>x+','+z;
  const top=k=>{const v=town.rock.get(k)||0;return v>0?Math.floor(v/100):town.height.get(k)||0},g=[],pin=new Array(n).fill(false);
  for(let i=0;i<n;i++){let s=0,m=0,p=null;for(let u=-W;u<=W;u++){const[x,z]=Q(i,u);if(!on(x,z))continue;const k=K(x,z),t=town.paths.get(k);s+=t===4||isRoad(t)?town.height.get(k)||0:top(k);m++;if(t===4||isRoad(t)||solid(x,z)||(town.rock.get(k)||0)<0)p=town.height.get(k)||0}g[i]=p??(m?Math.round(s/m):0);pin[i]=p!==null}
  if(!g.some(v=>v!==g[0]))return 0;
  const L=g.slice(),U=g.slice(),slope=1/3;for(let i=1;i<n;i++){L[i]=Math.min(L[i],L[i-1]+slope);U[i]=Math.max(U[i],U[i-1]-slope)}for(let i=n-2;i>=0;i--){L[i]=Math.min(L[i],L[i+1]+slope);U[i]=Math.max(U[i],U[i+1]-slope)}
  let r=g.map((v,i)=>L[i]+(U[i]-L[i])*.22);for(let i=0;i<n;i++)if(pin[i])for(let j=0;j<n;j++){const e=Math.abs(i-j);r[j]=Math.max(g[i]-e*.75,Math.min(g[i]+e*.75,r[j]))}r=r.map(v=>Math.max(0,Math.round(v)));
  let dug=0;const under=new Set();
  for(let i=0;i<n;i++)for(let u=-W;u<=W;u++){const[x,z]=Q(i,u),k=K(x,z);if(!on(x,z)||pin[i]&&(town.paths.get(k)===4||isRoad(town.paths.get(k)))||solid(x,z)||town.rock.has(k))continue;const h=town.height.get(k)||0,y=r[i];if(town.paths.get(k)===4)continue;
    if(h-y>=8&&h<=HMAX){town.rock.set(k,y+5+100*h);under.add(k);dug++}y?town.height.set(k,y):town.height.delete(k)}
  // the banks beside it
  for(let i=0;i<n;i++)for(const s of[-1,1])for(let e=1;e<=8;e++){const[x,z]=Q(i,s*(W+e)),k=K(x,z);if(!on(x,z)||solid(x,z)||town.rock.has(k)||town.paths.has(k))break;if(under.has(K(...Q(i,s*W))))break;const h=town.height.get(k)||0,y=Math.max(r[i]-Math.ceil(e*1.3),Math.min(r[i]+Math.ceil(e*1.3),h));if(y===h)break;y?town.height.set(k,Math.max(0,y)):town.height.delete(k)}
  return dug;
}
const RING=[[4,8],[6,11],[8,14]]; // inner and outer edge of the roadway of a roundabout
function roundabout(town,cx,cz,s,th,{solid=()=>false,add=()=>{}}={}){
  const[ri,ro]=RING[s],W=ro+2,K=(x,z)=>x+','+z,on=(x,z)=>x>1&&z>1&&x<WS-2&&z<WS-2,hs=[];
  for(let a=-W;a<=W;a++)for(let b=-W;b<=W;b++){if(Math.hypot(a,b)>W+.4)continue;const x=cx+a,z=cz+b,k=K(x,z);if(!on(x,z))return'That runs off the edge of the map.';if(solid(x,z))return'A building is in the way.';if(town.paths.get(k)===4)return'There is water in the way.';if(town.rock.has(k))return'The ground is hollow there.';hs.push(town.height.get(k)||0)}
  hs.sort((a,b)=>a-b);const y=hs[hs.length>>1];if(hs.at(-1)-hs[0]>12)return'That is too steep. Flatten it with Terrain first.';const T=th*100;
  for(let a=-W-8;a<=W+8;a++)for(let b=-W-8;b<=W+8;b++){const d=Math.hypot(a,b),x=cx+a,z=cz+b,k=K(x,z);if(!on(x,z))continue;const h=town.height.get(k)||0;
    if(d>W+.4){if(d<=W+8&&!solid(x,z)&&!town.rock.has(k)&&town.paths.get(k)!==4){const e=Math.ceil((d-W)*(isRoad(town.paths.get(k))||(town.paths.get(k)||0)%100===12?.5:1.3)),v=Math.max(0,Math.max(y-e,Math.min(y+e,h)));if(v!==h)v?town.height.set(k,v):town.height.delete(k)}continue}
    y?town.height.set(k,y):town.height.delete(k);town.lines.delete(k);const was=town.paths.get(k);
    if(d<ri-.6)town.paths.delete(k);else if(d<ri+.4)town.paths.set(k,T+12);else if(d<=ro+.4){const m=(ri+ro)/2+.3,g=Math.atan2(b,a)/Math.PI*(s+4)*2;town.paths.set(k,T+(s>0&&Math.abs(d-m)<.55&&((Math.floor(g)%2)+2)%2?13:11))}else town.paths.set(k,isRoad(was)?T+11:T+12)}
  town.items=town.items.filter(i=>i.t!=='deco'||i.pts||!Number.isInteger(i.x)||Math.hypot(i.x-cx,i.z-cz)>W+1);
  add({t:'deco',k:STAR[th][0],g:1,x:cx,y:0,z:cz,s,r:0,th});return'';
}
function zebra(town,x,z,th){ // stripes across the street at this spot
  const at=(a,b)=>isRoad(town.paths.get(a+','+b));if(!at(x,z))return'Click on a street.';const run=d=>{let n=0;while(n<40&&at(x+DV[d][0]*(n+1),z+DV[d][1]*(n+1)))n++;return n},ns=run(0)+run(2),ew=run(1)+run(3);if(ns===ew)return'Click between two corners, not on a crossing.';const al=ew>ns,[p,q]=al?[0,2]:[3,1],from=-run(p),to=run(q);if(to-from>12)return'That is a square, not a street.';
  for(let e=-1;e<2;e++)for(let u=from;u<=to;u++){const X=al?x+e:x+u,Z=al?z+u:z+e;if(at(X,Z))town.paths.set(X+','+Z,(Math.floor(town.paths.get(X+','+Z)/100))*100+((u-from)%2?11:14))}return'';
}
/* ---------- Rivers and lakes ----------
   A river follows the line that was drawn, flows down with the land and drops over falls where it gets steep.
   A lake fills the ground at its lowest edge. Both shape the banks, so that the water never stands above the land beside it */
const waterRand=(x,z,s,k)=>{const a=Math.floor(x/s),b=Math.floor(z/s),u=x/s-a,v=z/s-b,f=t=>t*t*(3-2*t),A=f(u),C=f(v);return(rnd(a,k,b,840)*(1-A)+rnd(a+1,k,b,840)*A)*(1-C)+(rnd(a,k,b+1,840)*(1-A)+rnd(a+1,k,b+1,840)*A)*C};
function layShore(town,cells,look,solid){ // cells: "x,z" -> [distance outside the water, level]
  const K=(x,z)=>x+','+z,H=k=>town.height.get(k)||0,W=RIVERS[look],skip=(x,z,k)=>solid(x,z)||town.rock.has(k)||town.sea.has(k),put=(k,h)=>{h=Math.max(0,Math.min(HMAX,h));if(h)town.height.set(k,h);else town.height.delete(k)},wet=new Map();let n=0,roads=0;
  for(const[k,[e,L]]of cells){if(e>0)continue;const[x,z]=k.split(',').map(Number);if(x<2||z<2||x>=WS-2||z>=WS-2||skip(x,z,k))continue;const p=town.paths.get(k);if(p!==undefined&&p!==4)roads++;town.paths.set(k,4);town.lines.delete(k);put(k,L);town.banks.set(k,look);wet.set(k,L);n++}
  if(!n)return{n:0,roads};
  for(const[k,[e,L]]of cells){if(wet.has(k)||e<=-99)continue;const[x,z]=k.split(',').map(Number);if(x<0||z<0||x>=WS||z>=WS||skip(x,z,k)||town.paths.get(k)===4)continue;const h=H(k),flat=W.wall?2:1.2,hi=L+Math.ceil(Math.max(0,e-flat)*1.15),lo=e<=2.2?L:L-Math.floor((e-2.2)*.75),v=Math.max(lo,Math.min(hi,h));if(v!==h)put(k,v);
    if(e<=(W.wall?1.05:1.3+waterRand(x,z,5,3)*3.4)&&!town.paths.has(k))town.banks.set(k,look)}
  // nothing beside the water may lie lower than the water
  for(const[k,L]of wet){const[x,z]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const q=K(x+a,z+b);if(town.paths.get(q)===4){if(!wet.has(q)&&(a===0||b===0)&&H(q)<L-3)continue;continue}if(!skip(x+a,z+b,q)&&H(q)<L)put(q,L)}}
  town.items=town.items.filter(i=>{if(i.t!=='deco'||i.pts||!Number.isInteger(i.x))return true;const c=cells.get(K(i.x,i.z));return!c||c[0]>1.2||!wet.size});
  return{n,roads};
}
function carveRiver(town,pts,R,look,solid=()=>false){
  const W=RIVERS[look];let l=pts.map(p=>[p[0]+.5,p[1]+.5]);
  if(l.length>2){const t=[l[0]];for(const p of l.slice(1,-1))if(Math.hypot(p[0]-t.at(-1)[0],p[1]-t.at(-1)[1])>=R*1.3)t.push(p);t.push(l.at(-1));l=t}
  for(let n=0;n<3;n++){const t=[l[0]];for(let i=0;i+1<l.length;i++){const[a,b]=l[i],[c,d]=l[i+1];t.push([a*.75+c*.25,b*.75+d*.25],[a*.25+c*.75,b*.25+d*.75])}t.push(l.at(-1));l=t}
  let S=[];for(let i=0;i+1<l.length;i++){const[a,b]=l[i],[c,d]=l[i+1],n=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)));for(let j=0;j<n;j++)S.push([a+(c-a)*j/n,b+(d-b)*j/n])}S.push(l.at(-1));
  if(S.length>700)return{n:0,why:'That river is too long. Draw it in two parts.'};
  if(!W.wall){const N=S.length,am=Math.min(R*.9+1.5,N*.09);S=S.map(([x,z],i)=>{const a=S[Math.max(0,i-3)],b=S[Math.min(N-1,i+3)],dx=b[0]-a[0],dz=b[1]-a[1],q=Math.hypot(dx,dz)||1,t=Math.min(1,i/14,(N-1-i)/14),o=(waterRand(i,Math.floor(S[0][0])+Math.floor(S[0][1])*7,13,5)-.5)*2*am*t;return[x-dz/q*o,z+dx/q*o]})}
  const top=(x,z)=>{const k=Math.floor(x)+','+Math.floor(z);return town.height.get(k)||0},N=S.length;let g=S.map(([x,z])=>{const l=[top(x,z),top(x+R*.6,z),top(x-R*.6,z),top(x,z+R*.6),top(x,z-R*.6)].sort((a,b)=>a-b);return l[1]});
  const avg=l=>l.reduce((s,v)=>s+v,0)/l.length;if(avg(g.slice(-6))>avg(g.slice(0,6))){S.reverse();g.reverse()}
  // the level: never up, and in steps, so that the drops become falls
  const B2=7,L=new Array(N);let run=g[0];for(let i=0;i<N;i+=B2){run=Math.min(run,...g.slice(i,i+B2+2));for(let j=i;j<Math.min(N,i+B2);j++)L[j]=run}
  const cells=new Map(),D=R+15,wd=S.map((p,i)=>W.wall?R:Math.max(1.2,R*(.78+waterRand(i,3,9,6)*.62)+(L[i]<(L[i-3]??L[i])?1.4:0)));
  S.forEach(([cx,cz],i)=>{for(let x=Math.floor(cx-D);x<=cx+D;x++)for(let z=Math.floor(cz-D);z<=cz+D;z++){const e=Math.hypot(x+.5-cx,z+.5-cz)-wd[i];if(e>13)continue;const k=x+','+z,c=cells.get(k);if(!c||e<c[0])cells.set(k,[e,L[i]])}});
  let falls=0;for(let i=1;i<N;i++)if(L[i]<L[i-1]-1)falls++;
  return{...layShore(town,cells,look,solid),falls};
}
function digLake(town,x0,z0,R,look,solid=()=>false){
  const W=RIVERS[look],hs=[],cells=new Map(),D=R*1.35+14;const edge=a=>W.wall?R:R*(.74+waterRand(Math.cos(a)*3+x0,Math.sin(a)*3+z0,1.7,7)*.52);
  for(let a=0;a<64;a++){const t=a/64*6.2832,r=edge(t);hs.push(town.height.get(Math.round(x0+Math.cos(t)*r)+','+Math.round(z0+Math.sin(t)*r))||0)}hs.sort((a,b)=>a-b);const L=hs[6];if(hs[57]-hs[6]>16)return{n:0,why:'That is too steep for a lake. Try a smaller one, or flatten the ground with Terrain.'};
  const isle=R>9&&!W.wall&&rnd(x0,1,z0,841)<.6,ia=rnd(x0,2,z0,841)*6.28,ix0=x0+Math.cos(ia)*R*.3,iz0=z0+Math.sin(ia)*R*.3,ir=R*.17+rnd(x0,3,z0,841)*1.5;
  for(let x=Math.floor(x0-D);x<=x0+D;x++)for(let z=Math.floor(z0-D);z<=z0+D;z++){const d=W.wall?Math.max(Math.abs(x-x0),Math.abs(z-z0)*1.35):Math.hypot(x-x0,z-z0);let e=d-edge(Math.atan2(z-z0,x-x0));if(isle)e=Math.max(e,ir+waterRand(x,z,3,8)*1.5-Math.hypot(x-ix0,z-iz0));if(e<13)cells.set(x+','+z,[e,L])}
  return{...layShore(town,cells,look,solid),falls:0};
}
// where the water nearest to a spot is, and the shortest way across it
function nearWater(wet,x,z,r=14){let b=null;for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){const d=Math.hypot(a,c);if(d<=r&&(!b||d<b[2])&&wet(x+a,z+c))b=[x+a,z+c,d]}return b}
function crossing(wet,top,ok,x,z){ // -> the two ends on dry land, straight along the grid when that is not much longer
  const w=nearWater(wet,x,z,9);if(!w)return null;const [cx,cz]=w,all=[];
  for(let n=0;n<16;n++){const t=n*Math.PI/16,dx=Math.cos(t),dz=Math.sin(t),run=s=>{let i=1;for(;i<110;i++)if(!wet(Math.round(cx+dx*i*s),Math.round(cz+dz*i*s)))break;return i},a=run(-1),b=run(1);if(a>=110||b>=110)continue;const axis=n%8===0,k=axis?3:2.5,A=[Math.round(cx-dx*(a+k)),Math.round(cz-dz*(a+k))],B=[Math.round(cx+dx*(b+k)),Math.round(cz+dz*(b+k))];if(!ok(...A)||!ok(...B)||wet(...A)||wet(...B))continue;const L=a+b;if(Math.abs(top(...A)-top(...B))>L*.6+2)continue;all.push([L*(axis?.74:1)+Math.abs(top(...A)-top(...B))*1.5,A,B,axis?(n?2:1):0,L])}
  return all.sort((p,q)=>p[0]-q[0]);
}
// a house beside the water with a wheel in it. Finds the wall that fits best, and digs the last bit of the race
function millSpot(town,x,z,S,free,back=1){
  const wet=(a,b)=>town.paths.get(a+','+b)===4,H=(a,b)=>town.height.get(a+','+b)||0,w=nearWater(wet,x,z);if(!w)return null;const M=S>>1,wr=S>5?3:2;let best=null;
  for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++){const X=w[0]+a,Z=w[1]+b;if(!wet(X,Z))continue;for(let d=0;d<4;d++){const[dx,dz]=DV[d];if(wet(X-dx,Z-dz))continue;const L=H(X,Z),far=Math.hypot(X-x,Z-z); // the wheel hangs at X,Z; the house lies behind it
      const at=(u,k)=>[X+(d&1?0:u)+dx*(k-1),Z+(d&1?u:0)+dz*(k-1)];let sc=far*.6,ok=wet(...at(0,2));
      for(let u=-M;u<=S-1-M&&ok;u++)for(let k=1-S*(1+back);k<=0;k++){const[p,q]=at(u,k);if(p<3||q<3||p>=WS-3||q>=WS-3||!free(p,q)){ok=false;break}if(wet(p,q))sc+=k===0?.8:2.5;sc+=Math.abs(H(p,q)-L)*.3}
      for(let u=-wr;u<=wr&&ok;u++)for(let k=1;k<3;k++){const[p,q]=at(u,k);if(!free(p,q)){ok=false;break}if(!wet(p,q))sc+=1.2;else if(H(p,q)!==L)sc+=4}
      if(ok&&sc<36&&(!best||sc<best.sc))best={sc,d,L,at,M,wr}}}
  return best&&{...best,back};
}
function digRace(town,s,S){ // level ground for the house, water for the wheel
  const look=[...Array(5)].map((_,i)=>town.banks.get(s.at(i-2,2)+'')).find(v=>v>0&&v<100)||1,put=(k,h)=>{if(h)town.height.set(k,h);else town.height.delete(k)};
  for(let u=-s.M-1;u<=S-s.M;u++)for(let k=1-S*(1+s.back)-1;k<=0;k++){const q=s.at(u,k)+'';if((u<-s.M||u>S-1-s.M||k<1-S*(1+s.back))&&(town.paths.has(q)||Math.abs((town.height.get(q)||0)-s.L)<2))continue;town.paths.delete(q);town.banks.delete(q);town.lines.delete(q);put(q,s.L)}
  for(let u=-s.wr;u<=s.wr;u++)for(let k=1;k<3;k++){const q=s.at(u,k)+'';if(town.paths.get(q)===4)continue;town.paths.set(q,4);town.banks.set(q,look);town.lines.delete(q);put(q,s.L);for(const[a,b]of DV){const p=s.at(u,k),n=(p[0]+a)+','+(p[1]+b);if(town.paths.get(n)!==4&&(town.height.get(n)||0)<s.L)put(n,s.L)}}
}
function dockSpot(town,x,z,size,free){ // -> decks from the bank out over the water, and a place for a boat
  const wet=(a,b)=>town.paths.get(a+','+b)===4,H=(a,b)=>town.height.get(a+','+b)||0,w=nearWater(wet,x,z);if(!w)return null;let best=null;const want=[6,9,13][size],hw=1;
  for(let a=-7;a<=7;a++)for(let b=-7;b<=7;b++){const X=w[0]+a,Z=w[1]+b;if(!wet(X,Z))continue;for(let d=0;d<4;d++){const[dx,dz]=DV[d],bx=X-dx,bz=Z-dz;if(wet(bx,bz)||!free(bx,bz)||town.paths.has(bx+','+bz)&&town.paths.get(bx+','+bz)%100===6)continue;const L=H(X,Z);if(Math.abs(H(bx,bz)-L)>1)continue;let n=0;while(n<want+5&&wet(X+dx*n,Z+dz*n)&&H(X+dx*n,Z+dz*n)===L&&[-hw,hw].every(u=>free(X+dx*n+(d&1?0:u),Z+dz*n+(d&1?u:0))))n++;const len=Math.min(want,Math.floor(n*.62));if(len<3)continue;const sc=Math.hypot(X-x,Z-z)-len*1.1;if(!best||sc<best.sc)best={sc,d,X,Z,len,L}}}
  if(!best)return null;const{d,X,Z,len,L}=best,[dx,dz]=DV[d],R=(k0,k1,u)=>{const xs=[X+dx*k0-(d&1?0:u),X+dx*k1+(d&1?0:u),X+dx*k0+(d&1?0:u),X+dx*k1-(d&1?0:u)],zs=[Z+dz*k0-(d&1?u:0),Z+dz*k1+(d&1?u:0),Z+dz*k0+(d&1?u:0),Z+dz*k1-(d&1?u:0)];return{x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)}},y=L,decks=[R(-2,len-1,hw)];
  const head=R(Math.max(1,len-3),len-1,hw+2);let ok=true;for(let i=head.x0;i<=head.x1;i++)for(let j=head.z0;j<=head.z1;j++)if(!wet(i,j)||H(i,j)!==L||!free(i,j))ok=false;if(ok&&len>4)decks.push(head);
  return{decks,y,d};
}
function dryOut(town,x,z){ // fills in the water that was clicked, with its banks
  const seen=new Set([x+','+z]),l=[[x,z]];if(!(town.banks.get(x+','+z)<100))return 0;for(const[a,b]of l)for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+c)+','+(b+d);if(!seen.has(k)&&town.banks.get(k)<100){seen.add(k);l.push([a+c,b+d])}}
  for(const k of seen){if(town.paths.get(k)===4)town.paths.delete(k);town.banks.delete(k)}return seen.size;
}
// water that a new town made for itself gets banks as well
function dressBanks(town,look,sure=()=>true){
  for(const[k,t]of[...town.paths])if(t===4&&!town.banks.has(k)&&sure(k)){town.banks.set(k,look);const[x,z]=k.split(',').map(Number),w=RIVERS[look].wall?1:2;for(let a=-w;a<=w;a++)for(let b=-w;b<=w;b++){const q=(x+a)+','+(z+b);if(town.paths.has(q)||town.banks.has(q)||Math.hypot(a,b)>w*.6+waterRand(x+a,z+b,5,3)*w*.7)continue;town.banks.set(q,look)}}
}
/* ---------- Mountains ----------
   A ridge follows the line that was drawn, a peak stands where it was clicked. Houses, streets and water keep their place:
   the ground beside them rises gently */
function raiseCells(town,lines,W,H,look,solid){ // lines: points [x, z, how high 0..1]
  const C=CRAGS[look],cells=new Map(),K=(x,z)=>x+','+z,at=k=>town.height.get(k)||0,D=Math.ceil(W*1.35)+1;
  lines.forEach(([cx,cz,f],i)=>{for(let x=Math.floor(cx-D);x<=cx+D;x++)for(let z=Math.floor(cz-D);z<=cz+D;z++){if(x<1||z<1||x>=WS-1||z>=WS-1)continue;const e=Math.hypot(x-cx,z-cz);if(e>D)continue;const k=K(x,z),c=cells.get(k);if(!c||e/(.55+f*.45)<c[0]/(.55+c[1]*.45))cells.set(k,[e,f,x,z])}});
  // how far each spot is from something that must stay
  const stay=new Map(),q=[];for(const[k,[,,x,z]]of cells){const p=town.paths.get(k);if(p!==undefined&&p!==20||town.rock.has(k)||town.sea.has(k)||town.lines.has(k)||solid(x,z)){stay.set(k,0);q.push([x,z])}}
  for(const[x,z]of q){const d=stay.get(K(x,z));if(d>9)continue;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=K(x+a,z+b);if(cells.has(k)&&!stay.has(k)){stay.set(k,d+1);q.push([x+a,z+b])}}}
  const raw=new Map();let n=0,most=0;
  for(const[k,[e,f,x,z]]of cells){const s=stay.get(k);if(s===0)continue;const big=waterRand(x,z,W*.62,51)-.5,mid=waterRand(x,z,W*.27+2,52)-.5,fine=waterRand(x,z,3.2,53)-.5,w=W*(.72+f*.28)*(1+big*.5),t=e/w;if(t>=1.12)continue;const top=H*(.5+f*.5);let h;
    if(C.shape==='hill')h=top*.52*(.5+.5*Math.cos(Math.PI*Math.min(1,t)))*(1+mid*.5);
    else if(C.shape==='peak')h=top*Math.pow(Math.max(0,1-t),1.18)*(1+mid*.55)+top*.1*Math.max(0,1-t)*Math.abs(waterRand(x,z,W*.4,54)*2-1)+fine*1.6;
    else if(C.shape==='cliff'){const u=t+mid*.22;h=u<.62?top*(.86+mid*.18+big*.2):u<.72?top*(.86-(u-.62)*5.2):u<.98?top*.32*(1-(u-.72)/.26)+fine*1.4:0}
    else if(C.shape==='mesa'){const u=t+mid*.2+fine*.05;h=u<.42?top*(1+big*.1):u<.5?top*.82:u<.66?top*.56:u<.74?top*.42:u<.98?top*.26*(1-(u-.74)/.24):0;h=u<.42?Math.round(h/2)*2:h}
    else{const g=waterRand(x,z,W*.21+2.4,55),sp=Math.max(0,g-.42)/.58;h=top*Math.max(0,1-t*.9)*(.28+1.05*Math.pow(sp,.8))+fine*2}
    if(s!==undefined&&s<9)h*=Math.pow(s/9,1.25);h=Math.round(h);if(h<1)continue;raw.set(k,h)}
  for(const[k,h]of raw){const old=at(k),v=Math.min(HMAX,old<4?old+h:Math.max(old,Math.min(old+h,Math.round(old*.45)+h)));if(v<=old)continue;town.height.set(k,v);town.banks.set(k,100+look);n++;most=Math.max(most,v)}
  // no crumbs: bits that hang off the foot of the mountain go
  {const seen=new Set(),bits=[];for(const k0 of raw.keys()){if(seen.has(k0)||town.banks.get(k0)!==100+look)continue;const l=[k0];seen.add(k0);for(const k of l){const c=cells.get(k);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q2=K(c[2]+a,c[3]+b);if(raw.has(q2)&&!seen.has(q2)){seen.add(q2);l.push(q2)}}}bits.push(l)}
   for(const l of bits)if(l.length<14)for(const k of l){town.height.delete(k);town.banks.delete(k);raw.delete(k)}}
  // no needles: a column that stands more than 3 above all its neighbours comes down
  if(C.shape!=='mesa')for(let pass=0;pass<2;pass++)for(const k of raw.keys()){const c=cells.get(k),v=at(k);let m=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])m=Math.max(m,at(K(c[2]+a,c[3]+b)));if(v>m+2)town.height.set(k,m+2)}
  town.items=town.items.filter(i=>i.t!=='deco'||i.pts||!Number.isInteger(i.x)||!raw.has(K(i.x,i.z))||raw.get(K(i.x,i.z))<3);
  return{n,most};
}
function raiseRidge(town,pts,W,H,look,solid=()=>false){
  let l=pts.map(p=>[...p]);for(let n=0;n<2;n++){const t=[l[0]];for(let i=0;i+1<l.length;i++){const[a,b]=l[i],[c,d]=l[i+1];t.push([a*.75+c*.25,b*.75+d*.25],[a*.25+c*.75,b*.25+d*.75])}t.push(l.at(-1));l=t}
  const S=[];let L=0;for(let i=0;i+1<l.length;i++){const[a,b]=l[i],[c,d]=l[i+1],q=Math.hypot(c-a,d-b),n=Math.max(1,Math.round(q/2));L+=q;for(let j=0;j<n;j++)S.push([a+(c-a)*j/n,b+(d-b)*j/n])}S.push(l.at(-1));if(L>420)return{n:0,why:'That range is too long. Draw it in two parts.'};
  const N=S.length,s0=Math.floor(S[0][0]*3+S[0][1]*5);return raiseCells(town,S.map(([x,z],i)=>[x+(waterRand(i,s0,9,56)-.5)*W*.5,z+(waterRand(i,s0,9,57)-.5)*W*.5,Math.min(1,(.34+Math.min(i,N-1-i)*2/W*.55))*(.62+waterRand(i,s0,W*.42,58)*.55)].map((v,j)=>j===2?Math.min(1,v):v)),W,H,look,solid);
}
function raisePeak(town,x,z,W,H,look,solid=()=>false){
  const C=CRAGS[look],r=raiseCells(town,[[x,z,1]],W*1.12,H,look,solid);if(!r.n||!C.crater||r.most<9)return r;
  const R=Math.max(2,Math.round(W*.24)),K=(a,b)=>a+','+b,hs=[],g=k=>town.height.get(k)||0;for(let a=-R-1;a<=R+1;a++)for(let b=-R-1;b<=R+1;b++){const d=Math.hypot(a,b);if(d>R&&d<=R+1.3)hs.push(g(K(x+a,z+b)))}hs.sort((a,b)=>a-b);const L=Math.max(2,hs[Math.floor(hs.length*.3)]-2);
  for(let a=-R-2;a<=R+2;a++)for(let b=-R-2;b<=R+2;b++){const d=Math.hypot(a,b),k=K(x+a,z+b);if(solid(x+a,z+b)||town.banks.get(k)!==100+look)continue;if(d<=R){town.height.set(k,L);town.paths.set(k,18);town.banks.delete(k)}else if(d<=R+1.5)town.height.set(k,Math.max(L+1,Math.min(HMAX,g(k))))}
  return{...r,lava:true};
}
function levelMountain(town,x,z){ // takes a mountain away again, the whole of it
  const k0=x+','+z,v=town.banks.get(k0);if(!(v>100))return 0;const seen=new Set([k0]),l=[[x,z]];for(const[a,b]of l)for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+c)+','+(b+d),w=town.banks.get(k);if(!seen.has(k)&&(w===v||town.paths.get(k)===18)){seen.add(k);l.push([a+c,b+d])}}
  let lo=99;for(const[a,b]of l)for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+c)+','+(b+d);if(!seen.has(k))lo=Math.min(lo,town.height.get(k)||0)}if(lo>98)lo=0;
  for(const k of seen){town.banks.delete(k);if(town.paths.get(k)===18)town.paths.delete(k);if((town.height.get(k)||0)>lo){if(lo)town.height.set(k,lo);else town.height.delete(k)}}
  return seen.size;
}
/* ---------- Places out of old stories ----------
   Mountains are heights, caves are entries in town.rock (see the generator), so everything here can be reshaped by hand afterwards. */
const blur=(x,z,s,k)=>{const X=Math.floor(x/s),Z=Math.floor(z/s),u=x/s-X,v=z/s-Z,a=u*u*(3-2*u),b=v*v*(3-2*v),q=(i,j)=>rnd(X+i,k,Z+j,300);return(q(0,0)*(1-a)+q(1,0)*a)*(1-b)+(q(0,1)*(1-a)+q(1,1)*a)*b};
function legends(c){ // c: the helpers of the city planner
  const {town,put,at,pick,ri,R,on,land,wet,solid,taken,things,thing,rooms,styles,scatter,street,add,BLOCK,free}=c, K=(x,z)=>x+','+z;
  const lift=(x,z,h)=>{h=Math.round(Math.min(HMAX,h));if(!on(x,z)||solid(x,z)||taken.has(K(x,z))||wet(x,z)||town.rock.has(K(x,z)))return;if(h>land(x,z)){town.height.set(K(x,z),h);if(at(x,z))town.paths.delete(K(x,z));town.lines.delete(K(x,z))}};
  // a ragged mountain; cut(x,z) may shave it back to a cliff
  const mountain=(cx,cz,rx,rz,H,seed,cut)=>{const m=Math.ceil(Math.max(rx,rz)*1.25);for(let x=cx-m;x<=cx+m;x++)for(let z=cz-m;z<=cz+m;z++){const d=Math.hypot((x-cx)/rx,(z-cz)/rz)+(blur(x,z,17,seed)-.5)*.42+(blur(x,z,7,seed+1)-.5)*.13;if(d>=1)continue;let h=H*Math.pow(1-d,.82)*(.82+blur(x,z,11,seed+2)*.4);h=Math.round(h/2.4)*2.4+(blur(x,z,4,seed+3)-.5)*2;if(cut)h=cut(x,z,h);if(h>=1)lift(x,z,h)}};
  // takes the rock away between a floor and a ceiling; where too little would be left on top it is open to the sky
  const carve=(x,z,lo,f=0)=>{const k=K(x,z);if(!on(x,z)||solid(x,z))return;lo=Math.round(lo);const v=town.rock.get(k)||0;if(v<0)return;if(v>0){if(lo>v%100){const hi=Math.floor(v/100);if(hi>lo+1)town.rock.set(k,lo+100*hi);else town.rock.delete(k)}return}const h=land(x,z);if(h<=f)return;f?town.height.set(k,f):town.height.delete(k);if(h>lo+1)town.rock.set(k,lo+100*h)};
  const chamber=(cx,cz,rx,rz,hi,seed,edge=4)=>{const m=Math.ceil(Math.max(rx,rz)*1.2);for(let x=cx-m;x<=cx+m;x++)for(let z=cz-m;z<=cz+m;z++){const d=Math.hypot((x-cx)/rx,(z-cz)/rz)+(blur(x,z,6,seed)-.5)*.26;if(d<1)carve(x,z,Math.max(edge,hi*Math.sqrt(1-d*d)*(.88+blur(x,z,5,seed+1)*.24)))}};
  // a tunnel with a railway down the middle
  const tunnel=pts=>{const cells=[];for(let i=0;i+1<pts.length;i++){let[x,z]=pts[i];const[a,b]=pts[i+1];cells.push([x,z]);while(x!==a||z!==b){if(x!==a&&(Math.abs(a-x)>=Math.abs(b-z)||z===b))x+=Math.sign(a-x);else z+=Math.sign(b-z);cells.push([x,z])}}
    for(const[x,z]of cells)for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)carve(x+i,z+j,3+(rnd(x+i,7,z+j,301)<.3?1:0));for(const[x,z]of cells)if(on(x,z)&&!wet(x,z)&&!taken.has(K(x,z))&&!isRoad(at(x,z))&&at(x,z)%100!==12)put(x,z,19);return cells};
  const flatRoute=(x0,z0,x1,z1)=>R()<.5?[[x0,z0],[x1,z0],[x1,z1]]:[[x0,z0],[x0,z1],[x1,z1]];
  const cavern=(k,th,x,z,s,rad)=>{for(let i=-rad;i<=rad;i++)for(let j=-rad;j<=rad;j++)if(!(town.rock.get(K(x+i,z+j))>0))return false;return thing(th,k,x,z,s,ri(0,3),rad)};
  const mid=b=>[(b[0]+b[2])>>1,(b[1]+b[3])>>1,b[2]-b[0]+1,b[3]-b[1]+1];
  const woods=(b,th,n,list=TREES[th])=>{for(let t=0;t<n*6&&n>0;t++){const x=ri(b[0]+3,b[2]-3),z=ri(b[1]+3,b[3]-3);if(land(x,z)<22&&!at(x,z)&&thing(th,pick(list),x,z,ri(0,1),0,2))n--}};

  BLOCK.mine=(b,th)=>{ // a hill full of tunnels, a head frame, spoil and the miners' cabins
    const[cx,cz,w,d]=mid(b),seed=ri(1,9e4),zf=b[1]+Math.round(d*.62),mx=cx,mz=b[1]+Math.round(d*.34),rx=w*.47,rz=d*.36,dw=th===9?0:th;
    mountain(mx,mz,rx,rz,Math.min(46,w*.46),seed,(x,z,h)=>z>zf-2-blur(x,3,8,seed)*4?0:h<6?h:h);
    const gx=cx+ri(-6,6),end=b[3]-2,hall=[mx+ri(-4,4),mz],R0=Math.min(13,w*.13);
    chamber(hall[0],hall[1],R0,R0*.85,14,seed+5);const main=tunnel([[gx,end],[gx,zf-2],[gx,hall[1]+4],[hall[0],hall[1]+4]]);
    const seams=[];for(const[u,v]of[[-.68,.1],[.68,-.05],[-.35,-.55],[.4,-.6]]){const x=Math.round(mx+u*rx*.86),z=Math.round(mz+v*rz*.86);if(land(x,z)<9)continue;chamber(x,z,ri(5,7),ri(5,7),ri(7,9),seed+x);tunnel(flatRoute(hall[0],hall[1],x,z));seams.push([x,z])}
    // the crystal cave lies at the end of one seam, a pool shines in the great one
    for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++)if(Math.hypot(x,z)<3.3&&at(hall[0]-5+x,hall[1]-4+z)===undefined&&town.rock.get(K(hall[0]-5+x,hall[1]-4+z))>0)put(hall[0]-5+x,hall[1]-4+z,4);
    seams.forEach(([x,z],i)=>{for(let n=0,t=0;n<(i?2:5)&&t<40;t++)if(cavern(i===1?'bones':i===2?'kegs':'crystal',8,x+ri(-5,5),z+ri(-5,5),i?0:ri(0,1),i?1:2))n++;for(let t=0;t<20;t++)if(cavern('brazier',8,x+ri(-4,4),z+ri(-4,4),0,1))break});
    for(let n=0,t=0;n<5&&t<60;t++)if(cavern(pick(['crystal','minecart','brazier','crystal']),8,hall[0]+ri(-9,9),hall[1]+ri(-8,8),0,2))n++;
    for(const e of[-1,1])thing(8,'brazier',gx+e*4,zf+2,1,0,1);
    const s=w>84?1:0,q=REACH.minehead[s];for(const e of R()<.5?[-1,1]:[1,-1])if(thing(8,'minehead',gx+e*(q+7),zf+q+4,s,0,q))break;
    const pal=styles(dw);for(let n=0,t=0;n<Math.round(w/16)&&t<240;t++){const m=pick([[[0,0,1]],[[0,0,1],[1,0,1]],[[0,0,2]]]),S=SIZES[ri(0,1)].S,sz=S===5?0:1,W=(m.length>1?2:1)*S,x=ri(b[0]+1,b[2]-W-1),z=ri(zf+3,b[3]-S-1);if(free(x,z,W,S,2,b)&&rooms(sz,x,z,m.map(e=>[...e,pick(pal)]).map((e,i,l)=>[e[0],e[1],e[2],l[0][3]])))n++}
    for(let n=4;n--;){const x=gx+ri(-24,24),z=ri(zf+6,b[3]-4);if(Math.abs(x-gx)>5&&!at(x,z)&&free(x-3,z-3,7,7,1,b)){for(let i=-3;i<4;i++)for(let j=-3;j<4;j++){const h=Math.round(3.3-Math.hypot(i,j));if(h>0)lift(x+i,z+j,h)}for(let i=-3;i<4;i++)for(let j=-3;j<4;j++)if(land(x+i,z+j))put(x+i,z+j,th*100+1)}}
    scatter([b[0],zf+3,b[2],b[3]],8,['kegs','crates','minecart','anvil','fire','cart'],Math.round(w/14),2);woods(b,8,Math.round(w*d/420),['pine','pine','rocks']);
  };
  BLOCK.hold=(b,th)=>{ // a city inside a mountain: a gate between giants, a pillared street, fire in the floor and a king at the end of it
    const[cx,cz,w,d]=mid(b),dw=th===0||th===9?8:th,seed=ri(1,9e4),zf=b[1]+Math.round(d*.74),mz=b[1]+Math.round(d*.42),big=w>=150,hx=Math.round(w*.31),z0=b[1]+Math.round(d*.15),z1=zf-Math.round(d*.1),gw=big?5:3,gh=big?15:9,hi=Math.min(42,Math.round(w*.23));
    mountain(cx,mz,w*.52,d*.5,Math.min(HMAX,w*.46),seed,(x,z,h)=>{const e=Math.abs(x-cx);if(z>=zf)return e>w*.25?Math.min(h,(e-w*.25)*2.2-(z-zf)*.8):0;if(e>gw+5&&z>zf-1-blur(x,5,7,seed)*4)return 0;return e<w*.25&&z>zf-16?Math.max(h,hi*(1.05-(e/(w*.25))**3*.45)+blur(x,z,7,seed)*9-3):h});
    const top=(x,z)=>{const u=Math.abs(x-cx)/hx,v=z<(z0+z1)/2?(((z0+z1)/2-z)/((z1-z0)/2)):((z-(z0+z1)/2)/((z1-z0)/2)),n=(blur(x,z,8,seed+9)-.5)*.16;if(u+n>1||v+n>1)return 0;return Math.max(9,hi*Math.pow(1-Math.max(0,u+n)**2.6,.5)*Math.pow(1-Math.max(0,v+n)**6,.4))};
    for(let x=cx-hx-4;x<=cx+hx+4;x++)for(let z=z0-4;z<=z1+4;z++){const t=top(x,z);if(t)carve(x,z,Math.min(t,land(x,z)-3))}
    for(let z=z1-3;z<=zf+3;z++)for(let x=cx-gw;x<=cx+gw;x++)carve(x,z,gh);
    // two falls of fire beside the gate
    if(big)for(const e of[-1,1]){const X=cx+e*(gw+10);let Z=zf+2;while(Z>zf-12&&!land(X,Z))Z--;const t=Math.min(land(X,Z),land(X+1,Z),land(X,Z-3)||99);if(t>12)for(const i of[0,1]){for(let q=0;q<4;q++){town.height.set(K(X+i,Z-q),t);put(X+i,Z-q,18)}for(let q=1;q<=5;q++)if(!land(X+i,Z+q))put(X+i,Z+q,18);for(let j=2;j<6;j++)for(let u=-1;u<3;u++)if(!land(X+u,Z+j)&&on(X+u,Z+j))put(X+u,Z+j,18)}}
    const avenue=big?3:2,G=avenue+3;street(cx,z0+Math.round(d*.17),cx,b[3]-2,avenue,dw,false);
    // cross streets and houses on both sides; roofs stay clear of the rock
    const back=z0+Math.round(d*.17),lane=big?1:1,rows=[];for(let z=z1-Math.round((z1-back)*.16);z>back+16;z-=big?33:27)rows.push(z);for(const z of rows)street(cx-hx+9,z,cx+hx-9,z,lane,dw,false);
    // two rivers of fire run along the walls
    if(big)for(const e of[-1,1])for(let z=back-4;z<z1-6;z++)for(let q=0;q<3;q++){const x=cx+e*(hx-5-Math.round(blur(z,0,14,seed+e)*4)-q);if(town.rock.get(K(x,z))>0&&!at(x,z)&&!taken.has(K(x,z)))put(x,z,18)}
    for(let z=back+8;z<z1-2;z+=big?11:9)for(const e of[-1,1])cavern('pillar',8,cx+e*(G+2),z,big?2:1,big?3:2);
    const pal=styles(dw),fits=(x,z,S,H)=>{for(let i=-2;i<S+2;i++)for(let j=-2;j<S+2;j++){const k=K(x+i,z+j),v=town.rock.get(k)||0;if(v<=0||taken.has(k)||at(x+i,z+j)||v%100<H)return false}for(const[a,c2,r]of things)if(a+r>=x-1&&a-r<=x+S&&c2+r>=z-1&&c2-r<=z+S)return false;return true};
    for(let t=0,n=0;n<(big?64:26)&&t<2600;t++){const s=R()<.25?0:R()<.75?1:2,{S,H}=SIZES[s],x=ri(cx-hx+3,cx+hx-S-3),z=ri(z0+3,z1-S-3);let f=0;while(f<6&&fits(x,z,S,(f+1)*H+S+1))f++;if(!f)continue;const c1=pick(pal);if(rooms(s,x,z,[[0,0,Math.max(1,ri(Math.ceil(f/2),f)),c1]]))n++}
    // the king's hall, and what he guards
    const K0=big?2:1,S=SIZES[K0].S,kz=z0+Math.round(d*.04)+2,bul=dw===8?pal[pal.length-1]:pal[0];rooms(K0,cx-S-(S>>1),kz,[[0,0,2,bul],[1,0,3,bul],[2,0,2,bul],[1,1,1,bul]]);
    for(const e of[-1,1]){cavern('dwarf',8,cx+e*(G+9),back+4,big?1:0,big?5:3);thing(8,'dwarf',cx+e*(gw+(big?24:10)),zf+(big?11:7),big?2:1,0,big?10:5);thing(8,'brazier',cx+e*(G+2),b[3]-6,2,0,1);thing(8,'brazier',cx+e*(G+2),zf+14,1,0,1)}
    add({t:'deco',k:'greatgate',g:1,x:cx,y:0,z:zf,s:big?2:1,r:0,th:8});things.push([cx,zf,gw+4]);
    for(let t=0;t<60;t++)if(cavern('greatforge',8,cx+pick([-1,1])*ri(16,hx-10),ri(back,z1-10),0,6))break;
    for(let n=0,t=0;n<(big?34:14)&&t<500;t++)if(cavern(pick(['brazier','kegs','anvil','crystal','minecart','brazier','stall','brazier']),8,ri(cx-hx,cx+hx),ri(z0,z1),0,2))n++;
    // a mine tunnel leads deeper in
    const e=pick([-1,1]),tz=rows[rows.length>>1]??mz,tx=cx+e*Math.round(w*.43);if(land(tx,tz)>12){tunnel([[cx+e*(hx-6),tz+6],[tx,tz+6]]);chamber(tx,tz+6,6,6,9,seed+77);for(let n=0,t=0;n<4&&t<40;t++)if(cavern('crystal',8,tx+ri(-5,5),tz+6+ri(-5,5),1,2))n++}
    woods(b,8,Math.round(w*d/600),['pine','pine','rocks']);
  };
  BLOCK.elven=(b,th)=>{ // great trees with walks slung between them, and lights below
    const[cx,cz,w,d]=mid(b),el=th===0||th===8?9:th,seed=ri(1,9e4),big=w>=100;for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++){const e=Math.min(x-b[0],b[2]-x,z-b[1],b[3]-z);if(blur(x,z,23,seed)+(blur(x,z,5,seed+1)-.5)*.12-Math.max(0,18-e)*.02>.78&&e>4&&!wet(x,z)&&!solid(x,z)&&Math.hypot(x-cx,z-cz)>16)put(x,z,4)}
    const trees=[],P=[8,13,19],W=[5.6,7.8,10.1],plant=(x,z,s)=>{const r=[7,9,11][s];if(trees.some(t=>Math.hypot(t.x-x,t.z-z)<(big?27:20)))return;for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)if(at(x+i,z+j)===4)town.paths.delete(K(x+i,z+j));if(thing(9,'greattree',x,z,s,0,r))trees.push({x,z,s})};
    const s0=big?1:0,step=big?34:26;plant(cx,cz,big?2:1);for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const x=cx+i*step+((j&1)?step>>1:0)+ri(-3,3),z=cz+Math.round(j*step*.87)+ri(-3,3);if((i||j)&&x>b[0]+13&&x<b[2]-13&&z>b[1]+13&&z<b[3]-13)plant(x,z,s0)}
    // rope walks from tree to tree, at the height of the platforms
    const done=new Set();for(const a of trees)trees.filter(t=>t!==a).sort((p,q)=>Math.hypot(p.x-a.x,p.z-a.z)-Math.hypot(q.x-a.x,q.z-a.z)).slice(0,3).forEach(c2=>{const key=[trees.indexOf(a),trees.indexOf(c2)].sort().join();const L=Math.hypot(c2.x-a.x,c2.z-a.z);if(done.has(key)||L>step*1.35)return;done.add(key);const u=(c2.x-a.x)/L,v=(c2.z-a.z)/L,p=[Math.round(a.x+u*(W[a.s]-1)),Math.round(a.z+v*(W[a.s]-1))],q=[Math.round(c2.x-u*(W[c2.s]-1)),Math.round(c2.z-v*(W[c2.s]-1))],it={t:'bridge',v:3,x:p[0],z:p[1],pts:[p,q],y0:P[a.s],y1:P[c2.s],g0:0,g1:0,s:0,w:1,doors:[],th:el};if(trackCols(it))add(it)});
    // houses: some on the ground, some up in the air, where they grow a trunk of their own
    const pal=styles(el);for(let n=0,t=0;n<Math.round(w*d/1300)&&t<500;t++){const s=ri(0,1),{S,H}=SIZES[s],x=ri(b[0]+3,b[2]-S-3),z=ri(b[1]+3,b[3]-S-3);if(!free(x,z,S,S,4,b))continue;if(R()<.45){const id=`g${s}_${x}_0_${z}`,y=s?2:3;town.lats[id]={s,ox:x,oy:0,oz:z};town.cells.set(`${id}:0,${y},0`,pick(pal));for(let i=-3;i<S+3;i++)for(let j=-3;j<S+3;j++)taken.add(K(x+i,z+j))}else rooms(s,x,z,[[0,0,ri(1,2),pick(pal)]]);n++}
    if(w>84){for(let t=0;t<80;t++){const x=ri(b[0]+10,b[2]-10),z=ri(b[1]+10,b[3]-10);if(thing(9,'wizard',x,z,1,0,7))break}for(let t=0;t<60;t++)if(thing(9,'portal',ri(b[0]+8,b[2]-8),ri(b[1]+8,b[3]-8),0,0,4))break}
    scatter(b,9,['moonwell'],Math.max(1,Math.round(w*d/5000)),3,1);scatter(b,9,['mushroom','mushroom','glowtree','leafarch','garden'],Math.round(w*d/260),2);scatter(b,9,['mushroom','glowtree'],Math.round(w*d/900),4,1);woods(b,9,Math.round(w*d/260),['tree','tree','glowtree']);
  };
  BLOCK.sky=(b,th)=>{ // islands in the air, tied together with rope, water falling off the edge
    const[cx,cz,w,d]=mid(b),seed=ri(1,9e4),isles=[],make=(x,z,r,h)=>{if(isles.some(i=>Math.hypot(i.x-x,i.z-z)<i.r+r+5)||x-r<b[0]||x+r>b[2]||z-r<b[1]||z+r>b[3])return false;const m=Math.ceil(r*1.3);
      for(let i=-m;i<=m;i++)for(let j=-m;j<=m;j++){const X=x+i,Z=z+j,e=Math.hypot(i,j)/r+(blur(X,Z,6,seed)-.5)*.34;if(e>=1||!on(X,Z)||solid(X,Z)||taken.has(K(X,Z)))continue;const deep=Math.pow(1-e,.72)*r*1.05*(.7+blur(X,Z,4,seed+1)*.6)+2;town.paths.delete(K(X,Z));town.height.set(K(X,Z),h);town.rock.set(K(X,Z),-Math.max(4,Math.round(h-deep)))}
      isles.push({x,z,r,h});return true};
    const big=Math.min(w,d),R1=Math.round(big*.17);make(cx,cz,R1,Math.min(46,30+Math.round(big*.09)));for(let t=0;t<900&&isles.length<Math.max(4,Math.round(w*d/1900));t++){const r=ri(7,Math.max(9,Math.round(R1*.72)));make(ri(b[0]+r,b[2]-r),ri(b[1]+r,b[3]-r),r,ri(24,48))}
    const pal=styles(th),main=isles[0];
    const link=(a,c2)=>{const L=Math.hypot(c2.x-a.x,c2.z-a.z),u=(c2.x-a.x)/L,v=(c2.z-a.z)/L,edge=(i,s)=>{let q=i.r*1.3;while(q>1&&!(town.rock.get(K(Math.round(i.x+u*s*q),Math.round(i.z+v*s*q)))<0))q-=.5;q-=2;return[Math.round(i.x+u*s*q),Math.round(i.z+v*s*q)]},p=edge(a,1),q=edge(c2,-1),it={t:'bridge',v:3,x:p[0],z:p[1],pts:[p,q],y0:a.h-1,y1:c2.h-1,g0:1,g1:1,s:0,w:1,doors:[],th};if(Math.hypot(q[0]-p[0],q[1]-p[1])<70&&trackCols(it)){for(const e of[p,q])for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)taken.add(K(e[0]+i,e[1]+j));add(it);return true}return false};
    const inn=[main],out=isles.slice(1);while(out.length){let best=null;for(const a of inn)for(const c2 of out){const L=Math.hypot(a.x-c2.x,a.z-c2.z)-a.r-c2.r+Math.abs(a.h-c2.h)*.4;if(!best||L<best[0])best=[L,a,c2]}if(!link(best[1],best[2])){let ok=false;for(const a of inn)if(a!==best[1]&&link(a,best[2])){ok=true;break}}inn.push(best[2]);out.splice(out.indexOf(best[2]),1)}
    // a spring on the main island runs over the edge into a pool
    isles.slice(0,isles.length>4?2:1).forEach((m,n)=>{const a=2.2+n*2.4;let last=null;for(let q=m.r*.35;q<m.r*1.5;q+=.4){const X=Math.round(m.x+Math.cos(a)*q),Z=Math.round(m.z+Math.sin(a)*q);if(town.rock.get(K(X,Z))<0){for(const[i,j]of[[0,0],[1,0],[0,1]])if(town.rock.get(K(X+i,Z+j))<0&&!taken.has(K(X+i,Z+j)))put(X+i,Z+j,4)}else{last=[X,Z];break}}if(last)for(let i=-5;i<6;i++)for(let j=-5;j<6;j++)if(Math.hypot(i,j)<4.6+blur(i,j,3,seed)&&!(town.rock.get(K(last[0]+i,last[1]+j))<0)&&on(last[0]+i,last[1]+j)&&!solid(last[0]+i,last[1]+j))put(last[0]+i,last[1]+j,4)});
    for(const i of isles){const m=i===main;for(let n=0,t=0;n<(m?Math.round(i.r*.42):i.r>11?3:1)&&t<160;t++){const s=i.r<10?0:m&&!n?1:ri(0,1),{S}=SIZES[s],x=i.x+ri(-i.r,i.r-S),z=i.z+ri(-i.r,i.r-S);let ok=true;for(let a=-1;a<=S&&ok;a++)for(let e=-1;e<=S;e++)if(!(town.rock.get(K(x+a,z+e))<0)||taken.has(K(x+a,z+e))||at(x+a,z+e)){ok=false;break}if(ok&&rooms(s,x,z,[[0,0,m&&!n?4:ri(1,2),pick(pal)]])){n++;for(let a=-2;a<S+2;a++)for(let e=-2;e<S+2;e++)taken.add(K(x+a,z+e))}}
      const box=[i.x-i.r,i.z-i.r,i.x+i.r,i.z+i.r];for(let n=Math.round(i.r*i.r/42),t=0;n>0&&t<80;t++){const x=ri(box[0],box[2]),z=ri(box[1],box[3]);if([[0,0],[2,0],[-2,0],[0,2],[0,-2]].every(([a,e])=>town.rock.get(K(x+a,z+e))<0)&&thing(th,pick([...TREES[th],...TREES[th],...YARD[th],LAMPS[th]]),x,z,0,0,1))n--}}
    woods(b,th,Math.round(w*d/900));
  };
  BLOCK.lair=(b,th)=>{ // a burning mountain with something asleep in it
    const[cx,cz,w,d]=mid(b),seed=ri(1,9e4),mz=b[1]+Math.round(d*.44),r=Math.min(w*.5,d*.46),H=Math.min(HMAX,w*.52),cr=Math.max(5,Math.round(w*.075)),zf=mz+Math.round(r*.98);
    mountain(cx,mz,r,r,H,seed,(x,z,h)=>{const q=Math.hypot(x-cx,z-mz),rm=H*.74;const lim=rm+(q<cr+4?2:2-(q-cr-4)*(rm+2)/(r-cr-4)*.92)+(blur(x,z,5,seed)-.5)*4;return q<r*.4?lim:Math.min(h*1.25,lim)});
    // the crater, and one stream that finds its way down
    const rim=Math.round(H*.7);for(let x=cx-cr-1;x<=cx+cr+1;x++)for(let z=mz-cr-1;z<=mz+cr+1;z++)if(Math.hypot(x-cx,z-mz)<cr+.4){town.height.set(K(x,z),rim);put(x,z,18)}
    let x=cx+cr*.7,z=mz+cr*.7,ang=.9;for(let n=0,h=rim;n<r*1.6;n++){x+=Math.cos(ang);z+=Math.sin(ang);ang=.9+(blur(n,1,9,seed)-.5)*1.5;for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]]){const X=Math.round(x)+i,Z=Math.round(z)+j;if(!on(X,Z)||at(X,Z)===4||solid(X,Z))continue;const q=land(X,Z);h=Math.min(h,Math.max(1,q||1));if(q>=1){town.height.set(K(X,Z),Math.min(q,h));put(X,Z,18)}}if(!land(Math.round(x),Math.round(z)))break}
    // its hall, right under the fire
    const lx=cx-Math.round(r*.12),lz=mz+Math.round(r*.42),hall=Math.round(r*.3),s=w>=130?2:w>=96?1:0,rd=REACH.dragon[s]-1;const lim=Math.max(12,Math.round([12,17,25][s]));
    for(let i=-hall-3;i<=hall+3;i++)for(let j=-hall-3;j<=hall+3;j++){const q=Math.hypot(i,j)/hall+(blur(lx+i,lz+j,6,seed+4)-.5)*.2;if(q<1&&at(lx+i,lz+j)!==18){const k=K(lx+i,lz+j);carve(lx+i,lz+j,Math.max(5,Math.min(lim*Math.sqrt(1-q*q)+3,land(lx+i,lz+j)-3)))}}
    for(let Z=lz+hall-3;Z<=b[3]-2;Z++)for(let i=-3;i<=3;i++){const X=lx+i+Math.round(Math.sin(Z/7)*1.6);if(at(X,Z)!==18)carve(X,Z,Math.abs(i)>2?5:7);if(Math.abs(i)<2&&!at(X,Z)&&!solid(X,Z)&&on(X,Z)&&!land(X,Z))put(X,Z,1)}
    for(let q=s;q>=0;q--)if((()=>{for(let e=0;e<30;e++)if(cavernish(lx+ri(-2,2),lz+ri(-3,2),q))return true;return false})())break;
    function cavernish(X,Z,q){const v=REACH.dragon[q]-(q?3:1);for(let i=-v;i<=v;i+=2)for(let j=-v;j<=v;j+=2)if(Math.hypot(i,j)<v&&!(town.rock.get(K(X+i,Z+j))>0))return false;add({t:'deco',k:'dragon',g:1,x:X,y:0,z:Z,s:q,r:0,th:8});things.push([X,Z,v]);return true}
    for(let n=0,t=0;n<9&&t<140;t++)if(cavern(pick(['bones','brazier','crystal','bones','kegs']),8,lx+ri(-hall,hall),lz+ri(-hall,hall),0,2))n++;
    // what is left of those who came before, and a camp of those who have not learnt
    const f=[b[0]+3,zf+2,b[2]-3,b[3]-3];if(f[3]-f[1]>9){scatter(f,8,['bones','bones','rocks','graves'],Math.round(w/12),3,1);const q=[Math.max(f[0],b[2]-38),f[1],f[2],f[3]];scatter(q,0,['tent','tent','fire','crates','cart','banner'],6,2)}
    woods([b[0],zf,b[2],b[3]],8,Math.round(w/8),['rocks','pine']);
  };
  BLOCK.burrows=(b,th)=>{ // green hills with round doors in them
    const[cx,cz,w,d]=mid(b),pal=styles(th),seed=ri(1,9e4),lanes=[];
    for(let x=b[0]+1;x<=b[2]-1;x++){const z=Math.round(cz+Math.sin(x/15+seed%7)*d*.12);lanes.push([x,z]);for(let j=-1;j<2;j++)if(!wet(x,z+j)&&!solid(x,z+j))put(x,z+j,th*100+3)}
    for(let t=0,n=0;n<Math.round(w*d/520)&&t<500;t++){const s=R()<.6?0:1,{S,H}=SIZES[s],two=0,W=S*(1+two),x=ri(b[0]+7,b[2]-W-7),z=ri(b[1]+7,b[3]-S-7),up=z>lanes[Math.min(lanes.length-1,Math.max(0,x-b[0]-1))][1];if(!free(x-5,z-5,W+10,S+10,0,b))continue;
      // the hill leans over the house on every side but the one that faces the lane
      for(let i=-8;i<W+8;i++)for(let j=-8;j<S+8;j++){const X=x+i,Z=z+j,ox=Math.max(-i,i-W+1,0),oz=Math.max(-j,j-S+1,0),front=up?j<0:j>=S,e=Math.hypot(ox,oz)+(blur(X,Z,5,seed)-.5)*2;if(front&&ox<2)continue;const h=Math.round((H+1.6)*Math.cos(Math.min(1,e/8.5)*1.57));if(h>0&&(!front||ox>=2)&&!(i>=0&&i<W&&j>=0&&j<S))lift(X,Z,h)}
      if(rooms(s,x,z,two?[[0,0,1,pick(pal)],[1,0,1,pal[0]]].map((q,i,l)=>[q[0],q[1],q[2],l[0][3]]):[[0,0,1,pick(pal)]])){n++;for(let i=-6;i<W+6;i++)for(let j=-6;j<S+6;j++)taken.add(K(x+i,z+j));const px=x+(S>>1),q=lanes[Math.min(lanes.length-1,Math.max(0,px-b[0]-1))][1];for(let Z=up?z-1:z+S;up?Z>q:Z<q;Z+=up?-1:1)if(!land(px,Z)&&!wet(px,Z)&&on(px,Z)&&!at(px,Z))put(px,Z,th*100+3)}}
    thing(th,'tree',cx,cz+ri(9,12),2,0,4);for(let t=0,n=Math.round(w*d/2600);t<90&&n>0;t++){const W=ri(8,13),D=ri(8,12),X=ri(b[0]+1,b[2]-W-1),Z=ri(b[1]+1,b[3]-D-1);if(c.field(X,Z,X+W,Z+D,th))n--}
    scatter(b,th,['garden','bench','garden','woodpile',LAMPS[th],'kegs'],Math.round(w*d/420),2);scatter(b,th,TREES[th],Math.round(w*d/420),2);
  };
  BLOCK.monastery=(b,th)=>{ // on a flat-topped hill: a church, a cloister, cells, a wall, and vines on the slope
    const[cx,cz,w,d]=mid(b),pal=styles(th),seed=ri(1,9e4),mz=b[1]+Math.round(d*.43),rx=w*.46,rz=d*.4,H=Math.round(Math.min(12,w*.1)),big=w>=92;
    for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++){const q=Math.hypot((x-cx)/rx,(z-mz)/rz)+(blur(x,z,9,seed)-.5)*.1;if(q>1)continue;lift(x,z,q<.84?H:Math.round(H*(1-(q-.84)/.16)))}
    const top=(x,z)=>land(x,z)===H,s=big?2:w>74?1:0,q=[12,15,21][s],ax=cx-Math.round(w*.17),az=mz-Math.round(d*.03)-2;
    // the way up, one step at a time
    for(let z=mz+2;z<=b[3];z++)for(let u=-1;u<2;u++)if(!wet(cx+u,z)&&on(cx+u,z)&&!solid(cx+u,z)){const h=Math.max(0,Math.min(H,b[3]-2-z,land(cx+u,z)||0));const g=Math.max(0,Math.min(H,Math.round((b[3]-3-z))));if(z>mz+Math.round(rz*.7)){const v=Math.min(H,g);v?town.height.set(K(cx+u,z),v):town.height.delete(K(cx+u,z))}put(cx+u,z,th*100+2)}
    const hold=(x0,z0,x1,z1)=>{for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)taken.add(K(x,z))};
    const it=(k,x,z,s,r,rad)=>{add({t:'deco',k,g:1,x,y:0,z,s,r,th});things.push([x,z,rad])};
    it('abbey',ax,az,s,0,4);const aw=[5,6,7][s],al=[8,11,14][s],tw=[2,2,3][s];hold(ax-aw,az-al,ax+aw,az+al+tw*2+2);
    const cs=big?1:0,cr=REACH.garth[cs];it('garth',ax+aw+cr+2,az-al+cr,cs,0,4);hold(ax+aw+1,az-al-1,ax+aw+2*cr+3,az-al+2*cr+1);
    for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++)if(top(x,z)&&!at(x,z)&&!taken.has(K(x,z))&&(Math.abs(z-(az+al+tw*2+4))<2&&x>ax-4&&x<cx+Math.round(w*.26)||Math.abs(x-(ax+aw+cr+2))<1&&z>az-al+2*cr&&z<az+al+tw*2+6))put(x,z,th*100+2);
    // cells and halls wherever the top is level
    const l2=x=>x;for(let n=0,t=0;n<(big?7:4)&&t<900;t++){const m=pick([[[0,0,2],[1,0,2]],[[0,0,2],[1,0,2],[2,0,2]],[[0,0,1]],[[0,0,2],[0,1,2]]]),S=7,mw=Math.max(...m.map(e=>e[0]))+1,md=Math.max(...m.map(e=>e[1]))+1,x=ri(b[0]+4,b[2]-mw*S-4),z=ri(b[1]+3,b[3]-md*S-4);let ok=true;for(let i=-2;i<mw*S+2&&ok;i++)for(let j=-2;j<md*S+2;j++)if(!top(x+i,z+j)||at(x+i,z+j)||taken.has(K(x+i,z+j))){ok=false;break}if(ok&&rooms(1,x,z,m.map(e=>[...e,pal[n%Math.min(2,pal.length)]])))n++}
    for(let x=b[0]+1;x<b[2];x++)for(let z=b[1]+1;z<b[3];z++)if(top(x,z)&&DV.some(([a,c2])=>land(x+a,z+c2)<H)&&!at(x,z)&&!taken.has(K(x,z)))town.lines.set(K(x,z),5+256*th);
    for(let t=0;t<200;t++){const x=ri(b[0]+6,b[2]-6),z=ri(b[1]+6,b[3]-6);if(top(x,z)&&top(x+3,z+2)&&top(x-3,z-2)&&!at(x,z)&&thing(th,'bellpost',x,z,1,0,3))break}
    for(let n=0,t=0;n<(big?16:8)&&t<500;t++){const x=ri(b[0]+4,b[2]-4),z=ri(b[1]+4,b[3]-4);if(top(x,z)&&top(x+2,z)&&top(x-2,z)&&top(x,z+2)&&top(x,z-2)&&!at(x,z)&&thing(th,pick(['garden','garden','bench','tree','graves','haystack','lamp']),x,z,0,ri(0,3),2))n++}
    for(let t=0,n=big?5:2;t<140&&n>0;t++){const W=ri(9,14),D=ri(8,12),X=ri(b[0]+1,b[2]-W-1),Z=ri(mz,b[3]-D-1);if(!land(X,Z)&&c.field(X,Z,X+W,Z+D,th))n--}
    woods(b,th,Math.round(w*d/420));
  };
  BLOCK.cove=(b,th)=>{ // cliffs round a bay, a cave with a landing in it, and a ship that nobody asks about
    const[cx,cz,w,d]=mid(b),pt=th===0?4:th,seed=ri(1,9e4),mz=b[1]+Math.round(d*.5),R1=Math.min(w,d)*.5,bay=R1*.62,H=Math.round(Math.min(26,w*.2)),dry=(x,z)=>Math.hypot((x-cx)*.95,z-mz-d*.08)+(blur(x,z,8,seed)-.5)*7;
    for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++){const q=dry(x,z),mouth=z>mz&&Math.abs(x-cx)<bay*.62+(z-mz)*.1;if(solid(x,z)||taken.has(K(x,z)))continue;
      if(q<bay-7||mouth&&q<R1*1.6){town.height.delete(K(x,z));put(x,z,4)}else if(q<bay&&z>mz-bay*.2)put(x,z,8);
      else if(!mouth){const m=(q-bay)/(R1-bay),e=Math.min(x-b[0],b[2]-x,z-b[1],b[3]-z);const h=H*Math.sin(Math.min(1,Math.max(0,m*1.5-(z>mz-bay*.2?.28:.02)))*3.14*.62+.0)*(.72+blur(x,z,9,seed+1)*.55)*Math.min(1,e/7);if(h>=1&&z<b[3]-6)lift(x,z,Math.round(h/2)*2+Math.round(blur(x,z,3,seed+2)))}}
    // the hideout behind the bay
    const hz=mz-Math.round(bay*1.02)+Math.round(d*.08),hr=Math.round(w*.12);for(let x=cx-hr-2;x<=cx+hr+2;x++)for(let z=hz-hr;z<=hz+hr+4;z++){const q=Math.hypot((x-cx)/hr,(z-hz)/(hr*.9))+(blur(x,z,5,seed+3)-.5)*.2;if(q<1)carve(x,z,Math.max(5,Math.min(13*Math.sqrt(1-q*q)+2,land(x,z)-3)))}
    for(let z=hz;z<hz+hr+14;z++)for(let u=-3;u<=3;u++){if(land(cx+u,z))carve(cx+u,z,8);if(!at(cx+u,z)&&!taken.has(K(cx+u,z))&&!land(cx+u,z))put(cx+u,z,4)}
    for(let n=0,t=0;n<9&&t<200;t++)if(cavern(pick(['kegs','brazier','crates','treasure','cannon','brazier','bones']),pt,cx+ri(-hr,hr),hz+ri(-hr,hr),n?0:1,2))n++;
    // ships
    const put2=(k,x,z,s,r,rad)=>{add({t:'deco',k,g:1,x:Math.round(x),y:0,z:Math.round(z),s,r,th:pt});things.push([Math.round(x),Math.round(z),rad])};
    const gs=bay>34?2:bay>23?1:0,gl=[10,14,19][gs];put2('galleon',cx+2,mz+Math.round(d*.06),gs,2,gl);if(w>90)put2('wreck',cx-Math.round(bay*.3),b[3]-12,0,1,9);
    if(w>84)for(const e of[1,-1]){const x=cx+e*Math.round(bay*.92),z=b[3]-Math.round(d*.13);let ok=true;for(let i=-6;i<7&&ok;i+=3)for(let j=-6;j<7;j+=3)if(land(x+i,z+j)>2){ok=false;break}if(ok){for(let i=-7;i<8;i++)for(let j=-7;j<8;j++)if(Math.hypot(i,j)<7.4&&on(x+i,z+j)&&!solid(x+i,z+j)){town.paths.delete(K(x+i,z+j));put(x+i,z+j,8)}put2('skullrock',x,z,1,0,7);break}}
    // huts on the sand, piers, guns on the cliffs
    const pal=styles(pt),near=(x,z)=>{const q=dry(x,z);return q>bay-9&&q<bay+9};for(let n=0,t=0;n<Math.round(w/13)&&t<2500;t++){const s=ri(0,1),S=SIZES[s].S,x=ri(b[0]+3,b[2]-S-3),z=ri(b[1]+3,b[3]-S-3);if(!near(x+3,z+3))continue;const g=land(x,z);let ok=g<4;for(let i=-1;i<=S&&ok;i++)for(let j=-1;j<=S;j++)if(taken.has(K(x+i,z+j))||wet(x+i,z+j)||Math.abs(land(x+i,z+j)-g)>1||things.some(([a,e,r])=>Math.abs(a-x-i)<=r&&Math.abs(e-z-j)<=r)){ok=false;break}if(ok&&rooms(s,x,z,[[0,0,ri(1,2),pick(pal)]]))n++}
    for(const e of[-1,1]){let x=cx+e*Math.round(bay+4),z=mz+ri(-4,4);for(let n=0;n<16&&!wet(x,z);n++)x-=e;if(wet(x,z)&&wet(x-e*8,z))c.pier(x,z,e>0?3:1,Math.round(bay*.42),1,pt)}
    for(let n=0,t=0;n<4&&t<300;t++){const x=ri(b[0]+4,b[2]-4),z=ri(b[1]+4,b[3]-8);if(land(x,z)>H*.55&&!(town.rock.get(K(x,z))>0)&&thing(pt,'cannon',x,z,1,ri(0,3),2))n++}
    for(let t=0;t<200;t++){const x=ri(b[0]+4,b[2]-4),z=ri(b[1]+4,b[3]-4);if(at(x,z)===8&&thing(pt,'treasure',x,z,0,0,2))break}
    for(let n=0,t=0;n<Math.round(w/6)&&t<400;t++){const x=ri(b[0]+3,b[2]-3),z=ri(b[1]+3,b[3]-3);if(land(x,z)<8&&!wet(x,z)&&thing(pt,pick(['palm','palm','rocks','crates','kegs','fire']),x,z,ri(0,1),ri(0,3),2))n++}
  };
  BLOCK.sunken=(b,th)=>{ // a drowned city in a lake inside a ring of hills, and one dome that held
    const[cx,cz,w,d]=mid(b),el=th===0?4:th,seed=ri(1,9e4),R1=Math.min(w,d)/2-1,ri0=R1*.72,L=Math.max(14,Math.min(26,Math.round(w*.17)));
    for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++){const q=Math.hypot(x-cx,z-cz),n=(blur(x,z,9,seed)-.5)*5,m=q+n;if(solid(x,z)||q>R1)continue;let h;
      if(m<ri0-8)h=0;else if(m<ri0)h=Math.round((m-ri0+8)/8*(L+1));else h=Math.round((L+2+blur(x,z,7,seed+1)*4)*Math.min(1,(R1-q)/(R1-ri0-4)));
      if(q<ri0+4&&q>ri0-1)h=Math.max(h,L+1);town.paths.delete(K(x,z));if(h>0)lift(x,z,h);if(q<ri0+3&&land(x,z)<L)town.sea.set(K(x,z),L)}
    const deep=(x,z,r)=>{for(const[a,e]of[[0,0],[r,0],[-r,0],[0,r],[0,-r],[r,r],[-r,r],[r,-r],[-r,-r]])if(!town.sea.has(K(x+a,z+e))||land(x+a,z+e))return false;return true},under=(k,x,z,s,rad)=>deep(x,z,rad)&&thing(el,k,x,z,s,ri(0,3),rad);
    // the dome, and the houses people still live in
    const ds=ri0>44?2:ri0>31?1:0,D=[9,13,17][ds],dx=cx+Math.round(ri0*.12),dz=cz-Math.round(ri0*.08),t0=domeTop(D,0);if(t0<L-1){
      for(let i=-D;i<=D;i++)for(let j=-D;j<=D;j++){const q=Math.hypot(i,j);if(q>D+.4)continue;const k=K(dx+i,dz+j);town.sea.set(k,L+100*(domeTop(D,q)+1));if(q>D-1)taken.add(k);else if((Math.abs(i)<2||Math.abs(j)<2)&&q>1)put(dx+i,dz+j,el*100+12);}
      town.sea.delete(K(dx,dz));town.sea.set(K(dx,dz),L+100*(t0+1));add({t:'deco',k:'seadome',g:1,x:dx,y:0,z:dz,s:ds,r:0,th:el});
      for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)taken.add(K(dx+i,dz+j));const pal=styles(el);for(const[e,f]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const s=ds===2?1:0,{S,H}=SIZES[s],g=2,x=e>0?dx+g:dx-g-S+1,z=f>0?dz+g:dz-g-S+1,far=Math.hypot(Math.max(Math.abs(x-dx),Math.abs(x+S-1-dx)),Math.max(Math.abs(z-dz),Math.abs(z+S-1-dz)));let n=0;while(n<3&&(n+1)*H+S-1<domeTop(D,far))n++;if(!n)n=domeTop(D,far)>H+1?1:0;if(n)rooms(s,x,z,[[0,0,n,pick(pal)]])}things.push([dx,dz,D+1])}
    // ruins along a drowned street
    for(let z=cz-Math.round(ri0*.8);z<=cz+ri0*.8;z++)for(let u=-2;u<3;u++)if(deep(cx+u-Math.round(ri0*.36),z,0)&&rnd(cx+u,1,z,302)<.72)put(cx+u-Math.round(ri0*.36),z,2);for(let x=cx-Math.round(ri0*.8);x<=cx+ri0*.8;x++)for(let u=-2;u<3;u++)if(deep(x,cz+u+Math.round(ri0*.42),0)&&rnd(x,1,u,303)<.72&&!taken.has(K(x,cz+u+Math.round(ri0*.42))))put(x,cz+u+Math.round(ri0*.42),2);
    const go=(k,s,n)=>{for(let t=0;t<260&&n>0;t++){const a=R()*6.283,q=Math.sqrt(R())*ri0*.86,r=REACH[k]?REACH[k][s]:2;if(under(k,Math.round(cx+Math.cos(a)*q),Math.round(cz+Math.sin(a)*q),s,r))n--}};
    go('temple',w>=110?1:0,1);go('temple',0,1);go('ruin',1,3);go('ruin',0,5);if(L>16)go('dwarf',1,1);go('wreck',0,1);go('ruin',0,4);go('coral',2,4);go('kelp',2,Math.round(w/8));go('coral',1,Math.round(w/7));go('kelp',1,Math.round(w/5));go('coral',0,8);
    // the shore
    const pal=styles(el);for(let n=0,t=0;n<5&&t<900;t++){const a=R()*6.283,q=ri0+(R1-ri0)*.42,x=Math.round(cx+Math.cos(a)*q)-2,z=Math.round(cz+Math.sin(a)*q)-2,g=land(x+2,z+2);let ok=g>L-1;for(let i=-1;i<6&&ok;i++)for(let j=-1;j<6;j++)if(Math.abs(land(x+i,z+j)-g)>1||taken.has(K(x+i,z+j))||town.sea.has(K(x+i,z+j))){ok=false;break}if(ok&&rooms(0,x,z,[[0,0,ri(1,2),pick(pal)]]))n++}
    for(let n=0,t=0;n<Math.round(w/5)&&t<500;t++){const a=R()*6.283,q=ri0+4+R()*(R1-ri0-5),x=Math.round(cx+Math.cos(a)*q),z=Math.round(cz+Math.sin(a)*q);if(!town.sea.has(K(x,z))&&!town.sea.has(K(x+2,z))&&!town.sea.has(K(x-2,z))&&!town.sea.has(K(x,z+2))&&!town.sea.has(K(x,z-2))&&thing(el,pick([...TREES[el],'rocks']),x,z,0,0,1))n++}
  };
  BLOCK.funfair=(b,th)=>{ // rides round a square, a gate, and a coaster you can ride
    const[cx,cz,w,d]=mid(b),m=th===0?1:th,P1=m*100+12,P9=m*100+9,big=w>=104,pave=(x0,z0,x1,z1,v)=>{for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)if(on(x,z)&&!wet(x,z)&&!solid(x,z)&&!isRoad(at(x,z)))put(x,z,v)};
    pave(cx-3,b[1]+8,cx+3,b[3],P9);pave(b[0]+6,cz-2,b[2]-6,cz+2,P9);const r0=big?13:9;for(let x=-r0;x<=r0;x++)for(let z=-r0;z<=r0;z++)if(Math.hypot(x,z)<=r0+.4&&!wet(cx+x,cz+z)&&!solid(cx+x,cz+z))put(cx+x,cz+z,Math.hypot(x,z)>r0-1?P1:P9);
    const set=(k,x,z,s,r=0)=>{x=Math.round(x);z=Math.round(z);const q=REACH[k]?REACH[k][s]:3;for(let i=-q;i<=q;i+=2)for(let j=-q;j<=q;j+=2)if(solid(x+i,z+j)||wet(x+i,z+j))return false;if(things.some(([a,e,r2])=>Math.max(Math.abs(a-x),Math.abs(e-z))<q+r2-1))return false;add({t:'deco',k,g:1,x,y:0,z,s,r,th:m});things.push([x,z,q]);return true};
    set('carousel',cx,cz,big?2:1);add({t:'deco',k:'parkgate',g:1,x:cx,y:0,z:b[3]-2,s:big?2:1,r:0,th:m});things.push([cx,b[3]-2,3]);
    const X=w*.27,Z=d*.27,S=big?2:w>80?1:0;set('coaster',cx-X-1,cz-Z,S,0);set('ferris',cx+X,cz-Z,big?2:1,0);set('circus',cx-X,cz+Z,S,1);set('droptower',cx+w*.16,cz+d*.17,S,0);set('balloon',cx+X+6,cz+Z+4,big?2:1);set('parkgate',cx,b[1]+5,0,2);
    for(let i=0;i<8;i++){const a=i/8*6.283+.39,x=cx+Math.cos(a)*(r0+3),z=cz+Math.sin(a)*(r0+3);thing(m,pick(['stall','icecream','stall','bench']),x,z,0,Math.abs(Math.cos(a))>Math.abs(Math.sin(a))?(Math.cos(a)>0?3:1):(Math.sin(a)>0?2:0),2)}
    for(let z=cz+r0+5;z<b[3]-6;z+=7)for(const e of[-1,1])thing(m,LAMPS[m],cx+e*5,z,0,0,1);for(let x=b[0]+9;x<b[2]-8;x+=9)for(const e of[-1,1])thing(m,LAMPS[m],x,cz+e*4,0,0,1);
    const pal=styles(m);for(let n=0,t=0;n<(big?6:3)&&t<500;t++){const x=ri(b[0]+3,b[2]-9),z=ri(cz+4,b[3]-10);if(free(x,z,5,5,1,b)&&rooms(0,x,z,[[0,0,1,pick(pal)]]))n++}
    for(let x=b[0]+1;x<b[2];x++)for(const z of[b[1]+1,b[3]-2])if(Math.abs(x-cx)>7&&!at(x,z)&&!solid(x,z))town.lines.set(K(x,z),6+256*m);for(let z=b[1]+1;z<b[3]-1;z++)for(const x of[b[0]+1,b[2]-1])if(!at(x,z)&&!solid(x,z))town.lines.set(K(x,z),6+256*m);
    scatter([b[0]+3,b[1]+3,b[2]-3,b[3]-4],m,['stall','bench','hedge','garden','icecream','umbrella'],Math.round(w/8),2);scatter([b[0]+3,b[1]+3,b[2]-3,b[3]-4],m,['tree','tree','balloon'].slice(0,2),Math.round(w*d/480),2);
  };
}
/* ---------- More small places: a railway between two villages, a vineyard, ruins, a caravan stop, a ski village ---------- */
function smallPlaces(c){
  const {town,put,at,pick,ri,R,on,land,wet,solid,taken,things,thing,rooms,styles,scatter,add,BLOCK,free,road=isRoad}=c,K=(x,z)=>x+','+z,mid=b=>[(b[0]+b[2])>>1,(b[1]+b[3])>>1,b[2]-b[0]+1,b[3]-b[1]+1];
  const lift=(x,z,h)=>{h=Math.round(Math.min(HMAX,h));if(!on(x,z)||solid(x,z)||taken.has(K(x,z))||wet(x,z)||town.rock.has(K(x,z)))return;if(h>land(x,z)){town.height.set(K(x,z),h);if(at(x,z))town.paths.delete(K(x,z));town.lines.delete(K(x,z))}};
  const it=(k,x,z,s,r,th,rad)=>{add({t:'deco',k,g:1,x,y:0,z,s,r,th});things.push([x,z,rad])};
  const lay=(x,z,v)=>{if(on(x,z)&&!wet(x,z)&&!solid(x,z)&&!taken.has(K(x,z))&&!road(at(x,z)))put(x,z,v)};
  BLOCK.railway=(b,th)=>{
    const[cx,cz,w,d]=mid(b),seed=ri(1,9e4),vw=Math.round(w*.36),j=Math.round(d*.07)+2,s=w>=170?1:0,L=[4,6][s],ax=b[0]+Math.round(vw*.52),bx=b[2]-Math.round(vw*.52),z1=cz+j,z2=cz-j;
    // low hills between the two villages, for the line to climb over
    for(let x=b[0]+vw+2;x<=b[2]-vw-2;x++)for(let z=b[1];z<=b[3];z++){const e=Math.min(1,(x-b[0]-vw-2)/14,(b[2]-vw-2-x)/14),h=(blur(x,z,19,seed)-.42)*22*e;if(h>=1)lift(x,z,Math.min(8,h))}
    const pts=[[ax-L-5,z1],[cx,z1],[cx,z2],[bx+L+5,z2]],near=[];for(let i=0;i<3;i++){let[x,z]=pts[i];const[a,e]=pts[i+1];for(;;){near.push([x,z]);if(x===a&&z===e)break;x+=Math.sign(a-x);if(x===a)z+=Math.sign(e-z)}}
    near.forEach(([x,z],n)=>{for(let u=-2;u<3;u++)for(let v=-2;v<3;v++)taken.add(K(x+u,z+v));if(n%4===0)things.push([x,z,2])});
    for(const[x,z]of[[ax,z1],[bx,z2]]){for(let u=-L-2;u<=L+2;u++)for(let v=-7;v<=0;v++)taken.add(K(x+u,z+v));for(let u=-L;u<=L;u+=4)things.push([x+u,z-4,3])}
    BLOCK.village([b[0],b[1],b[0]+vw,b[3]],th);BLOCK.village([b[2]-vw,b[1],b[2],b[3]],th);
    add({t:'deco',k:'rails',g:1,x:pts[0][0],y:0,z:pts[0][1],s:0,r:0,th,pts});for(const[x,z]of[[ax,z1],[bx,z2]]){add({t:'deco',k:'station',g:1,x,y:0,z,s,r:0,th});for(let v=-12;v<-6;v++)for(let u=-1;u<2;u++)if(!at(x+u,z+v)&&!wet(x+u,z+v)&&!solid(x+u,z+v)&&on(x+u,z+v))put(x+u,z+v,th*100+2)}
    scatter([b[0]+vw+3,b[1]+2,b[2]-vw-3,b[3]-2],th,TREES[th],Math.round(w*d/420),2);
  };
  BLOCK.vineyard=(b,th)=>{
    const[cx,cz,w,d]=mid(b),pal=styles(th),seed=ri(1,9e4),rx=w*.48,rz=d*.48,T=th*100+3,top=w>=90?8:w>=70?6:4;
    for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++){const q=Math.hypot((x-cx)/rx,(z-cz)/rz)+(blur(x,z,13,seed)-.5)*.12;if(q<1)lift(x,z,Math.min(top,Math.floor((1-q)*1.25*top/2)*2))} // broad terraces, two blocks each
    for(let z=cz+4;z<=b[3];z++)for(let u=-1;u<2;u++){lay(cx+u,z,T)}for(let x=b[0]+6;x<=b[2]-6;x++)for(let u=0;u<2;u++)lay(x,cz+3+u,T);
    const home=[[0,0,2],[1,0,2],[2,0,1],[0,1,1]].map(q=>[...q,pal[0]]);rooms(w>80?1:0,cx-(w>80?17:12),cz-(w>80?15:10),home);thing(th,'barn',cx+13,cz-6,w>80?1:0,0,w>80?7:5);thing(th,'winepress',cx+3,cz-2,w>80?1:0,0,3);thing(th,'kegs',cx-4,cz+1,0,0,2);thing(th,'well',cx+4,cz+8,0,0,2);
    for(let z=b[1]+2;z<=b[3]-2;z+=3)for(let x0=b[0]+2;x0<b[2]-7;x0++)for(const L of[2,1,0]){const m=[3,5,7][L],x=x0+m;if(x+m>b[2]-1)continue;let ok=true;const h=land(x,z);for(let u=-m;u<=m&&ok;u++)if(land(x+u,z)!==h||at(x+u,z)||taken.has(K(x+u,z))||wet(x+u,z)||solid(x+u,z)||!on(x+u,z))ok=false;if(ok&&things.some(([a,c,r])=>Math.abs(a-x)<=r+m&&Math.abs(c-z)<=r+1&&r>1))ok=false;if(ok){add({t:'deco',k:'vines',g:1,x,y:0,z,s:L,r:0,th});for(const e of[-m+1,0,m-1])things.push([x+e,z,1]);x0+=2*m+1;break}}
    for(let n=0;n<8;n++)thing(th,'pine',cx+(n%2?5:-5),cz+10+Math.floor(n/2)*6,1,0,1);const v2=[[0,0,1],[1,0,1]].map(q=>[...q,pal[1%pal.length]]);for(let t=0,n=0;t<200&&n<2;t++){const x=ri(b[0]+2,b[2]-14),z=ri(b[3]-16,b[3]-8);if(free(x,z,10,5,1,b)&&rooms(0,x,z,v2))n++}scatter(b,th,['haystack','cart','crates','bench'],6,2);
  };
  BLOCK.ruins=(b,th)=>{
    const[cx,cz,w,d]=mid(b),seed=ri(1,9e4),pal=styles(th),big=w>=84;
    for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++){const h=(blur(x,z,15,seed)-.6)*9*Math.min(1,Math.abs(x-cx)/18);if(h>=1&&Math.hypot((x-cx)/w,(z-cz)/d)<.48)lift(x,z,Math.min(3,h))}
    for(let z=b[1]+18;z<=b[3];z++)for(let u=-2;u<3;u++)if(rnd(cx+u,1,z,320)<.78)lay(cx+u,z,2);for(let x=b[0]+6;x<=b[2]-6;x++)for(let u=-1;u<2;u++)if(rnd(x,2,cz+u,320)<.66)lay(x,cz+u,2);
    const flat=(x,z,q)=>{for(let i=-q;i<=q;i++)for(let j=-q;j<=q;j++)if(on(x+i,z+j)&&!wet(x+i,z+j)&&!solid(x+i,z+j))town.height.delete(K(x+i,z+j))},set=(k,x,z,s,r,q)=>{x=Math.round(x);z=Math.round(z);if(things.some(([a,e,p])=>Math.max(Math.abs(a-x),Math.abs(e-z))<=p+q-1))return;for(let i=-q;i<=q;i++)for(let j=-q;j<=q;j++)if(solid(x+i,z+j)||wet(x+i,z+j))return;flat(x,z,q);it(k,x,z,s,r,th,q)};
    set('temple',cx,b[1]+(big?14:11),big?1:0,0,big?11:8);set('arena',cx-w*.27,cz+d*.2,big?1:0,0,big?10:7);set('obelisk',cx+9,cz-7,1,0,2);set('statue',cx-9,cz-7,1,0,2);
    // the people who dig here
    const hx=b[2]-14,hz=b[3]-15;flat(hx+4,hz-3,11);if(free(hx,hz,10,5,1,b))rooms(0,hx,hz,[[0,0,1],[1,0,1]].map(q=>[...q,pal[pal.length>5?5:0]]));if(free(hx,hz-12,5,10,1,b))rooms(0,hx,hz-12,[[0,0,1],[0,1,1]].map(q=>[...q,pal[pal.length>5?5:0]]));
    for(const[k,x,z,r]of[['tent',b[2]-22,b[3]-8,1],['fire',b[2]-19,b[3]-17,0],['crates',b[2]-26,b[3]-16,0],['cart',b[2]-17,b[3]-24,1],['tent',b[2]-24,b[3]-25,1]])thing(th,k,x,z,0,r,2);
    for(let n=0,t=0;n<(big?16:9)&&t<600;t++){const s=ri(0,big?2:1);if(thing(th,'ruin',ri(b[0]+8,b[2]-8),ri(b[1]+8,b[3]-8),s,ri(0,3),REACH.ruin[s]))n++}for(let z=b[1]+30;z<b[3]-4;z+=9)for(const e of[-1,1])thing(th,pick(['ruin','ruin','obelisk']),cx+e*7,z,0,ri(0,3),3);
    scatter(b,th,['tree','tree','tree','rocks'],Math.round(w*d/170),2);
  };
  BLOCK.caravan=(b,th)=>{
    const[cx,cz,w,d]=mid(b),pal=styles(th),seed=ri(1,9e4),m=w>=74?1:0;
    // the inn: rooms round a courtyard, with a way in at the front
    const S=5,n=m?5:4,x0=cx-((n*S)>>1),z0=b[1]+5,cells=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((!i||!j||i===n-1||j===n-1)&&!(j===n-1&&i===(n>>1)))cells.push([i,j,(!i||i===n-1)&&(!j||j===n-1)?2:1,pal[0]]);rooms(0,x0,z0,cells);things.push([cx,z0+((n*S)>>1),(n*S)>>1]);
    const X=x0+(n>>1)*S+2,F=z0+n*S,Q=th*100+8;add({t:'deco',k:'well',g:1,x:X-(n%2?0:2),y:0,z:z0+((n*S)>>1),s:0,r:0,th});
    for(let z=z0+S;z<=b[3];z++)for(let u=-1;u<2;u++)lay(X+u,z,Q);const oz=F+Math.round((b[3]-F)*.45);it('oasis',X-Math.round(w*.2),oz,m,0,th,m?6:5);
    for(let x=b[0]+4;x<=b[2]-4;x++)for(let u=-1;u<2;u++)lay(x,oz+u+Math.round(d*.16),Q);for(const[u,v,s,r]of[[.2,.02,m,0],[.3,.14,0,1],[-.33,.2,0,0]])thing(th,'camel',cx+w*u,oz+d*v,s,r,s?6:4);
    for(let i=0;i<6;i++)thing(th,'tent',X+(i%2?1:-1)*(9+Math.floor(i/2)*8),b[3]-5,0,2,3);for(let i=0;i<4;i++)thing(th,pick(['rug','stall','rug']),X+(i%2?6:-6),F+4+Math.floor(i/2)*7,0,i%2?3:1,2);thing(th,'fire',X+9,oz+4,0,0,2);
    for(let t=0,q=0;t<200&&q<3;t++){const x=ri(b[0]+2,b[2]-8),z=ri(F-10,b[3]-8);if(free(x,z,5,5,1,b)&&rooms(0,x,z,[[0,0,ri(1,2),pick(pal)]]))q++}for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++)if(!at(x,z)&&Math.hypot((x-cx)/(w*.52),(z-cz)/(d*.52))+(blur(x,z,8,seed)-.5)*.3<1)lay(x,z,308);scatter(b,th,['palm','palm','cactus','crates','rug'],Math.round(w*d/210),2);
  };
  BLOCK.ski=(b,th)=>{
    const[cx,cz,w,d]=mid(b),pal=styles(th),seed=ri(1,9e4),mz=b[1]+Math.round(d*.27),H=Math.min(44,Math.round(w*.32)),rx=w*.5,rz=d*.34,lx=cx+Math.round(w*.12),big=w>=100;
    for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++){const q=Math.hypot((x-cx)/rx,(z-mz)/rz)+(blur(x,z,14,seed)-.5)*.3;if(q<1){const run=Math.min(1,Math.abs(x-(cx-w*.1-Math.sin(z/9)*5))/6);lift(x,z,H*Math.pow(1-q,1.15)*(.9+.1*run)+(blur(x,z,5,seed+1)-.5)*2.4*run)}}
    let foot=b[3];while(foot>mz&&land(lx,foot-1)<1)foot--;const z0=Math.min(b[3]-6,foot+4),z1=mz+3;for(let z=z1-3;z<=z0+3;z++)for(let u=-4;u<=4;u++)taken.add(K(lx+u,z));for(let z=z1;z<=z0;z+=5)things.push([lx,z,4]);
    for(let z=foot+6;z<=b[3];z++)for(let u=-1;u<2;u++)lay(cx+u,z,th*100+2);for(let x=b[0]+5;x<=b[2]-5;x++)for(let u=-1;u<2;u++)lay(x,foot+7+u,th*100+2);
    thing(th,'rink',cx-w*.25,(foot+b[3])/2+6,big?1:0,0,big?8:6);thing(th,'firepit',cx+7,foot+13,0,0,2);thing(th,'bellpost',cx-6,foot+12,0,0,2);
    for(let t=0,n=0;t<700&&n<(big?12:7);t++){const s=R()<.3?0:1,m=pick([[[0,0,2]],[[0,0,2],[1,0,1]],[[0,0,2],[1,0,2]],[[0,0,1]]]),S=SIZES[s].S,mw=m.length,x=ri(b[0]+2,b[2]-mw*S-2),z=ri(foot-2,b[3]-S-2);if(free(x,z,mw*S,S,2,b)&&rooms(s,x,z,m.map(q=>[...q,pal[n%Math.min(4,pal.length)]])))n++}
    if(z0-z1>14)add({t:'deco',k:'skilift',g:1,x:lx,y:0,z:z0,s:0,r:0,th,pts:[[lx,z0],[lx,z1]]});
    for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++)if(!at(x,z)&&(land(x,z)>0||Math.hypot((x-cx)/(w*.52),(z-cz)/(d*.52))+(blur(x,z,8,seed+3)-.5)*.2<1)&&on(x,z)&&!wet(x,z)&&!solid(x,z))put(x,z,620);
    for(let t=0,n=Math.round(w*d/110);t<1500&&n>0;t++){const x=ri(b[0]+2,b[2]-2),z=ri(b[1]+2,b[3]-2),run=Math.abs(x-(cx-w*.1-Math.sin(z/9)*5));if(land(x,z)>0&&run<7)continue;if(at(x,z)===620&&thing(th,'pine',x,z,ri(0,2),0,2))n--}scatter([b[0]+3,foot+2,b[2]-3,b[3]-3],th,['snowman','sled','woodpile','bench','lamp'],10,2);
  };
}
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
/* ---------- Building on your own land: reads a schematic of a piece of the world ---------- */
async function gunzip(u8){if(u8[0]!==0x1f||u8[1]!==0x8b)return u8;return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}
function readNbt(u8){
  const v=new DataView(u8.buffer,u8.byteOffset,u8.byteLength),td=new TextDecoder();let p=0;const str=()=>{const n=v.getUint16(p);p+=2;const s=td.decode(u8.subarray(p,p+n));p+=n;return s};
  const size=()=>{const n=v.getInt32(p);p+=4;if(n<0||n>u8.length)throw Error('broken');return n};
  const val=(t,deep)=>{if(deep>64)throw Error('broken');let r;switch(t){case 1:return v.getInt8(p++);case 2:r=v.getInt16(p);p+=2;return r;case 3:r=v.getInt32(p);p+=4;return r;case 4:p+=8;return{at:p-8};case 5:p+=4;return 0;case 6:p+=8;return 0;
    case 7:{const n=size();r=u8.subarray(p,p+n);p+=n;return r}case 8:return str();case 9:{const e=u8[p++],n=size();r=[];for(let i=0;i<n;i++)r.push(e?val(e,deep+1):0);return r}
    case 10:{r={};for(;;){const e=u8[p++];if(!e)return r;const k=str();r[k]=val(e,deep+1)}}case 11:{const n=size();r=new Int32Array(n);for(let i=0;i<n;i++,p+=4)r[i]=v.getInt32(p);return r}case 12:{const n=size();r=new Uint32Array(n*2);for(let i=0;i<n;i++,p+=8){r[i*2]=v.getUint32(p+4);r[i*2+1]=v.getUint32(p)}return r}}throw Error('broken')};
  if(u8[p++]!==10)throw Error('broken');str();return val(10,0);
}
const bare=s=>String(s).replace(/^minecraft:/,'').replace(/\[.*/,'');
const OLDID={1:'stone',2:'grass_block',3:'dirt',4:'cobblestone',7:'bedrock',8:'water',9:'water',10:'lava',11:'lava',12:'sand',13:'gravel',14:'gold_ore',15:'iron_ore',16:'coal_ore',24:'sandstone',48:'mossy_cobblestone',49:'obsidian',56:'diamond_ore',73:'redstone_ore',78:'snow',79:'ice',80:'snow_block',82:'clay',87:'netherrack',88:'soul_sand',97:'stone',110:'mycelium',121:'end_stone',129:'emerald_ore',159:'terracotta',172:'terracotta',174:'packed_ice',179:'red_sandstone',208:'dirt_path',60:'farmland',0:'air'};
async function readSchematic(bytes){ // {w,h,l, ids, names} and, when the file says so, where it was cut from
  let n=readNbt(await gunzip(bytes));if(n.Schematic&&n.Schematic.Width!==undefined)n=n.Schematic;const cells=(w,h,l)=>{if(!(w>0&&h>0&&l>0)||w*h*l>1.6e8)throw Error('big');return w*h*l};
  if(n.Regions){ // Litematica: one box or more, blocks packed into long numbers
    const rs=Object.values(n.Regions).map(r=>{const P0=r.Position,S=r.Size,f=a=>S[a]<0?P0[a]+S[a]+1:P0[a];return{r,x:f('x'),y:f('y'),z:f('z'),w:Math.abs(S.x),h:Math.abs(S.y),l:Math.abs(S.z)}});if(!rs.length)throw Error('broken');
    const lo=k=>Math.min(...rs.map(r=>r[k])),hi=(k,s)=>Math.max(...rs.map(r=>r[k]+r[s])),X=lo('x'),Y=lo('y'),Z=lo('z'),w=hi('x','w')-X,h=hi('y','h')-Y,l=hi('z','l')-Z,ids=new Uint16Array(cells(w,h,l)),names=['air'];
    for(const q of rs){const pal=q.r.BlockStatePalette.map(e=>{const k=bare(e.Name),wet=e.Properties&&e.Properties.waterlogged==='true';names.push(wet?'water':k);return names.length-1}),bits=Math.max(2,32-Math.clz32(pal.length-1)),d=q.r.BlockStates,mask=2**bits-1,N=q.w*q.h*q.l;if(d.length*32<N*bits)throw Error('broken');
      for(let i=0,b=0;i<N;i++,b+=bits){const j=b>>>5,s=b&31;let v=d[j]>>>s;if(s+bits>32)v|=d[j+1]<<(32-s);v=(v&mask)>>>0;const x=i%q.w,z=Math.floor(i/q.w)%q.l,y=Math.floor(i/(q.w*q.l));ids[(q.x-X+x)+w*((q.z-Z+z)+l*(q.y-Y+y))]=pal[v]||0}}
    return{w,h,l,ids,names,min:null,origin:null};
  }
  const u=k=>n[k]&65535,w=u('Width'),h=u('Height'),l=u('Length');const N=cells(w,h,l),ids=new Uint16Array(N),M=n.Metadata||{},O=n.Offset?[...n.Offset]:null;
  if(n.Materials!==undefined||n.Blocks instanceof Uint8Array){ // the old numbered format
    const names=[],B8=n.Blocks,more=n.AddBlocks;if(!B8||B8.length<N)throw Error('broken');for(let i=0;i<4096;i++)names[i]=OLDID[i]||((i===17||i===162)?'oak_log':(i===18||i===161)?'oak_leaves':[6,31,32,37,38,39,40,59,83,106,175].includes(i)?'fern':'planks');for(let i=0;i<N;i++)ids[i]=B8[i]|(more?((i&1?more[i>>1]>>4:more[i>>1])&15)<<8:0);
    const min=n.WEOriginX!==undefined?[n.WEOriginX,n.WEOriginY,n.WEOriginZ]:null;return{w,h,l,ids,names,min,origin:min&&n.WEOffsetX!==undefined?min.map((v,i)=>v-n['WEOffset'+'XYZ'[i]]):min};
  }
  const v3=n.Blocks&&n.Blocks.Palette,pal=v3?n.Blocks.Palette:n.Palette,data=v3?n.Blocks.Data:n.BlockData;if(!pal||!data)throw Error('broken');const names=['air'],map=[];for(const k in pal){names.push(/waterlogged=true/.test(k)?'water':bare(k));map[pal[k]]=names.length-1}
  let i=0,p=0;while(p<data.length&&i<N){let v=0,s=0,b;do{b=data[p++];v|=(b&127)<<s;s+=7}while(b&128&&s<35);ids[i++]=map[v]||0}if(i<N)throw Error('broken');
  if(v3){const o=M.WorldEdit&&M.WorldEdit.Origin;return{w,h,l,ids,names,min:o&&O?O.map((v,i)=>v+o[i]):null,origin:o?[...o]:null}}
  const we=M.WEOffsetX!==undefined?['X','Y','Z'].map(a=>M['WEOffset'+a]):null;return{w,h,l,ids,names,min:O,origin:O&&we?O.map((v,i)=>v-we[i]):O};
}
// which blocks are the land itself, and what they look like here
const LANDLOOK=n=>{
  if(n==='water'||/^(seagrass|tall_seagrass|kelp|kelp_plant|bubble_column)$/.test(n))return'water';if(n==='lava')return'lava';
  if(/^(grass_block|moss_block|pale_moss_block)$/.test(n))return'grass_block';if(/^(dirt|coarse_dirt|gravel|sand|clay|andesite|stone|cobblestone|mossy_cobblestone|sandstone|red_sandstone|terracotta|calcite|snow_block|magma_block)$/.test(n))return n;
  if(/^(podzol|mycelium|dirt_path|rooted_dirt|farmland|soul_soil|mud|muddy_mangrove_roots)$/.test(n))return'coarse_dirt';if(n==='red_sand')return'red_sandstone';if(/_terracotta$/.test(n)&&!/glazed/.test(n))return n;if(/^(powder_snow)$/.test(n))return'snow_block';if(/^(ice|packed_ice|blue_ice|frosted_ice)$/.test(n))return'light_blue_concrete';
  if(/^(granite|diorite|tuff|dripstone_block|bedrock|smooth_basalt|end_stone|.*_ore|infested_stone)$/.test(n))return n==='diorite'?'polished_diorite':n==='granite'?'terracotta':n==='end_stone'?'sandstone':'stone';if(/^(deepslate|basalt|blackstone|obsidian|cobbled_deepslate|netherrack|crimson_nylium|warped_nylium|soul_sand|magma)$/.test(n))return'andesite';return null};
const RLE={pack(a){const o=[];for(let i=0;i<a.length;){let n=1;while(n<255&&a[i+n]===a[i])n++;o.push(n,a[i]);i+=n}let s='';for(let i=0;i<o.length;i+=8192)s+=String.fromCharCode(...o.slice(i,i+8192));return btoa(s)},open(s,n){const b=atob(s),a=new Uint8Array(n);let k=0;for(let i=0;i+1<b.length&&k<n;i+=2){a.fill(b.charCodeAt(i+1),k,k+b.charCodeAt(i));k+=b.charCodeAt(i)}if(k<n)throw Error('broken');return a}};
function landOf(s){ // height, kind and top block of every column
  const w=Math.min(WS,s.w),l=Math.min(WS,s.l),cx=(s.w-w)>>1,cz=(s.l-l)>>1,A=s.w*s.l,look=s.names.map(LANDLOOK),snow=s.names.map(n=>n==='snow'),Y=new Int16Array(w*l).fill(-1),k=new Uint8Array(w*l),t=new Uint8Array(w*l),pal=[],other=new Set();let lo=1e9,hi=-1,found=0,trees=0;
  for(let z=0;z<l;z++)for(let x=0;x<w;x++){const i=x+w*z;let sn=false,blocked=0;for(let y=s.h-1;y>=0;y--){const id=s.ids[x+cx+s.w*(z+cz)+A*y],q=look[id];if(snow[id]){sn=true;continue}if(!q){if(id&&s.names[id]!=='air'&&!/^(cave_air|void_air|.*(grass|fern|flower|tulip|bush|sapling|vine|mushroom|leaf_litter|petals|poppy|dandelion|daisy|allium|bluet|orchid|cornflower|lily.*|sugar_cane|roots))$/.test(s.names[id]))blocked=1;continue}
      Y[i]=y;k[i]=q==='water'?4:q==='lava'?18:0;const n=sn&&!k[i]?'snow_block':k[i]?'stone':q;let j=pal.indexOf(n);if(j<0){j=pal.length;pal.push(n)}t[i]=j;lo=Math.min(lo,y);hi=Math.max(hi,y);found++;break}trees+=blocked}
  if(!found)throw Error('noland');const base=Math.max(lo,hi-HMAX),h=new Uint8Array(w*l);let low=0;for(let i=0;i<h.length;i++){h[i]=Math.max(0,Y[i]-base);if(Y[i]>=0&&Y[i]<base)low++;if(Y[i]<0){let j=pal.indexOf('grass_block');if(j<0){j=pal.length;pal.push('grass_block')}t[i]=j}}
  return{w,l,x:(WS-w)>>1,z:(WS-l)>>1,at:s.min?[s.min[0]+cx,s.min[1]+base+1,s.min[2]+cz]:null,org:s.origin||null,pal,h,k,t,cut:s.w>w||s.l>l,low,trees};
}
const landSave=W=>({w:W.w,l:W.l,x:W.x,z:W.z,at:W.at,org:W.org,pal:W.pal,h:RLE.pack(W.h),k:RLE.pack(W.k),t:RLE.pack(W.t)});
function landOpen(o){const int=Number.isInteger,three=a=>a===null||Array.isArray(a)&&a.length===3&&a.every(int);if(!o||!int(o.w)||!int(o.l)||!int(o.x)||!int(o.z)||o.w<1||o.l<1||o.x<0||o.z<0||o.x+o.w>WS||o.z+o.l>WS||!three(o.at)||!three(o.org)||!Array.isArray(o.pal)||o.pal.length>200)throw Error('broken');
  const n=o.w*o.l,W={w:o.w,l:o.l,x:o.x,z:o.z,at:o.at,org:o.org,pal:o.pal.map(p=>LANDLOOK(String(p))||'stone'),h:RLE.open(o.h,n),k:RLE.open(o.k,n),t:RLE.open(o.t,n)};for(let i=0;i<n;i++){if(W.h[i]>HMAX)W.h[i]=HMAX;if(W.k[i]!==4&&W.k[i]!==18)W.k[i]=0;if(W.t[i]>=W.pal.length)W.t[i]=0}return W}
const landIx=(W,x,z)=>{x-=W.x;z-=W.z;return x<0||z<0||x>=W.w||z>=W.l?-1:x+W.w*z};
const landMaps=W=>W.maps||(W.maps=(()=>{const height=new Map(),paths=new Map();for(let z=0;z<W.l;z++)for(let x=0;x<W.w;x++){const i=x+W.w*z,k=(x+W.x)+','+(z+W.z);if(W.h[i])height.set(k,W.h[i]);if(W.k[i])paths.set(k,W.k[i])}return{height,paths}})());
// a town on such land only remembers what differs from it
const landDiff=(now,was)=>{const o=[];for(const[k,v]of now)if(was.get(k)!==v)o.push([k,v]);for(const k of was.keys())if(!now.has(k))o.push([k,null]);return o};
const landJoin=(was,list)=>{const m=new Map(was);for(const[k,v]of list)if(v===null)m.delete(k);else m.set(k,v);return m};
/* ---------- 4. File formats ---------- */
class W{ // big-endian NBT writer
  constructor(){this.b=new Uint8Array(1<<16);this.v=new DataView(this.b.buffer);this.n=0}
  room(k){if(this.n+k>this.b.length){const b=new Uint8Array(Math.max(this.b.length*2,this.n+k));b.set(this.b);this.b=b;this.v=new DataView(b.buffer)}}
  u1(x){this.room(1);this.b[this.n++]=x}
  s2(x){this.room(2);this.v.setInt16(this.n,x);this.n+=2}
  i4(x){this.room(4);this.v.setInt32(this.n,x);this.n+=4}
  l8(x){this.i4(Math.floor(x/4294967296));this.i4(x>>>0===x?x|0:(x%4294967296)|0)}
  str(s){const e=new TextEncoder().encode(s);this.s2(e.length);this.raw(e)}
  raw(a){this.room(a.length);this.b.set(a,this.n);this.n+=a.length}
  val([t,x]){
    if(t===1)this.u1(x);else if(t===2)this.s2(x);else if(t===3)this.i4(x);else if(t===4)this.l8(x);
    else if(t===7){this.i4(x.length);this.raw(x)}else if(t===8)this.str(x);
    else if(t===9){this.u1(x.length?x[0][0]:10);this.i4(x.length);x.forEach(e=>this.val(e))}
    else if(t===10){for(const k in x){this.u1(x[k][0]);this.str(k);this.val(x[k])}this.u1(0)}
    else if(t===11){this.i4(x.length);x.forEach(e=>this.i4(e))}
    else if(t===12){this.i4(x.length/8);this.raw(x)}
  }
}
const Sh=x=>[2,x<<16>>16],In=x=>[3,x],Lo=x=>[4,x],BA=x=>[7,x],Str=x=>[8,x],Li=x=>[9,x],Co=x=>[10,x],IA=x=>[11,x],LA=x=>[12,x];
async function gz(name,root){const w=new W();w.u1(10);w.str(name);w.val(Co(root));return new Uint8Array(await new Response(new Blob([w.b.subarray(0,w.n)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer())}
function crop(g,ground,only){ // only: the numbers of the things to keep, when one building is wanted
  if(g.world&&ground&&!only)return cropLand(g);let a=[1e9,1e9,1e9],b=[-1,-1,-1],count=0;const {vox}=g;
  for(const t of g.tc)for(const i of t){if(!vox[i])continue;const x=i%DX,z=Math.floor(i/DX)%DZ,y=Math.floor(i/(DX*DZ));if(only?!only.has(g.own[i]):!ground&&g.ents[g.own[i]].ground)continue;count++;a=[Math.min(a[0],x),Math.min(a[1],y),Math.min(a[2],z)];b=[Math.max(b[0],x),Math.max(b[1],y),Math.max(b[2],z)]}
  if(!count)return null;
  const w=b[0]-a[0]+1,h=b[1]-a[1]+1,l=b[2]-a[2]+1,data=new Uint16Array(w*h*l);let n=0;
  for(let y=0;y<h;y++)for(let z=0;z<l;z++)for(let x=0;x<w;x++){const i=x+a[0]+DX*(z+a[2]+DZ*(y+a[1]));data[n++]=only&&!only.has(g.own[i])?0:vox[i]}
  return withSigns({w,h,l,data,count,dy:a[1]-YB,x:a[0],y:a[1],z:a[2]},g);
}
// what is written on the signs, with where they stand in the box
function withSigns(c,g){c.signs=[];const {w,l,data}=c;for(let i=0;i<data.length;i++)if(data[i]&&REG[data[i]].kind==='sign'){const x=i%w,z=Math.floor(i/w)%l,y=Math.floor(i/(w*l)),t=signOf(g.ents[g.own[x+c.x+DX*(z+c.z+DZ*(y+c.y))]]);if(t)c.signs.push({x,y,z,t})}return c}
function signData(t,old){ // the text the way the chosen version keeps it
  const l=[...['','','',''].map((_,i)=>t.length>2?t[i]||'':t[i-1]||'')],json=s=>JSON.stringify({text:s});if(old||DATAV<3463)return Object.fromEntries(l.map((s,i)=>['Text'+(i+1),Str(json(s))]));
  const face=m=>Co({messages:Li(m.map(s=>Str(DATAV>=4325?s:json(s)))),color:Str('black'),has_glowing_text:[1,0]});return{front_text:face(l),back_text:face(['','','','']),is_waxed:[1,0]};
}
// earth that nobody will ever see: leaves a shell round hills and caves, so that nobody has to place their insides
const EARTH=/^(stone|dirt|coarse_dirt|gravel|sand|sandstone|red_sandstone|clay|andesite|snow_block|terracotta|cobblestone|mossy_cobblestone|deepslate|cobbled_deepslate|grass_block|end_stone)$/;
function hollowOut(c,g){
  const {w,h,l,data}=c,A=w*l,full=[],hard=v=>full[v]??(full[v]=!!v&&REG[v].kind==='cube'&&!/glass|_leaves$/.test(REG[v].name)),falls=v=>/^(sand|red_sand|gravel)$/.test(REG[v].name),earth=[],out=[];
  for(let y=0;y<h-1;y++)for(let z=1;z<l-1;z++)for(let x=1;x<w-1;x++){const i=x+w*(z+l*y),v=data[i];if(!v||!(earth[v]??(earth[v]=EARTH.test(REG[v].name))))continue;const e=g.ents[g.own[x+c.x+DX*(z+c.z+DZ*(y+c.y))]];if(!e||!e.ground)continue;
    if(hard(data[i+1])&&hard(data[i-1])&&hard(data[i+w])&&hard(data[i-w])&&hard(data[i+A])&&!falls(data[i+A])&&(y===0||hard(data[i-A])))out.push(i)}
  for(const i of out)data[i]=0;c.count-=out.length;c.saved=out.length;return c;
}
// what has to be in the chest for a block: one bed for its two halves, two slabs for a double one
const handL=[],inHand=id=>handL[id]??(handL[id]=(b=>{const n=b.name,p=b.p;
  if(b.kind==='door'&&p.half==='upper'||b.kind==='bed'&&p.part==='foot'||b.kind==='plant'&&p.half==='upper')return[];
  if(b.kind==='slab'&&p.type==='double')return[[n,2]];if(n==='water'&&+p.level>0)return[];if(n==='water'||n==='lava')return[[n+'_bucket',1]];if(n==='seagrass')return[['seagrass',1]];if(n==='kelp_plant')return[['kelp',1]];if(n==='piston_head')return[];if(n==='bubble_column')return[['water_bucket',1]];if(n==='redstone_wire')return[['redstone',1]];if(n==='redstone_wall_torch')return[['redstone_torch',1]];if(b.kind==='sign')return[[n.replace('wall_',''),1]];
  if(b.kind==='pot'&&n!=='flower_pot')return[['flower_pot',1],[n.slice(7),1]];if(n==='farmland')return[['dirt',1]];if(n==='wheat')return[['wheat_seeds',1]];if(n==='potatoes')return[['potato',1]];if(n==='carrots')return[['carrot',1]];
  return[[n,1]]})(REG[id]));
const shopping=(data,from=0,to=data.length)=>{const by=[],m=new Map();for(let i=from;i<to;i++)if(data[i])by[data[i]]=(by[data[i]]||0)+1;by.forEach((k,v)=>{for(const[n,q]of inHand(v))m.set(n,(m.get(n)||0)+q*k)});return[...m].sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1))};
let DATAV=5141; // data version of the chosen Minecraft version
const LITEV=()=>DATAV>=3837?7:DATAV>=2860?6:5;
function paletteOf(data){const map=new Map([[0,0]]),pal=[0],ids=new Uint16Array(data.length);data.forEach((v,i)=>{let k=map.get(v);if(k===undefined){k=pal.length;map.set(v,k);pal.push(v)}ids[i]=k});return{pal,ids}}
function cropLand(g){ // on the player's own land only what changed is written, so the world round it stays as it is
  const {vox,own,town,world:W}=g,LY=LAYER,K=[],D=[];let a=[1e9,1e9,1e9],b=[-1,-1,-1];const seen=new Map(),grow3=i=>{const x=i%DX,z=Math.floor(i/DX)%DZ,y=Math.floor(i/LY);if(x<a[0])a[0]=x;if(y<a[1])a[1]=y;if(z<a[2])a[2]=z;if(x>b[0])b[0]=x;if(y>b[1])b[1]=y;if(z>b[2])b[2]=z};
  const from=k=>{ // lowest layer that counts in a column of land: 999 when nothing there was touched
    let v=seen.get(k);if(v===undefined){const x=k%DX-P,z=Math.floor(k/DX)-P,n=landIx(W,x,z);if(n<0)v=-99;else{const h=g.ht(x,z),p=(town.paths.get(x+','+z)||0),t=p%100;v=h===W.h[n]&&p===W.k[n]&&!town.rock.has(x+','+z)&&!town.sea.has(x+','+z)&&!wildOf(town,x,z)&&!town.banks.has(x+','+z)?999:Math.min(h,W.h[n])-(t===4||t===18?5:1)}seen.set(k,v)}return v};
  for(const l of g.tc)for(const i of l){if(!vox[i])continue;if(g.ents[own[i]].ground&&Math.floor(i/LY)-YB<from(i%LY)&&!((town.wild.size||town.banks.size||town.land)&&Math.floor(i/LY)-YB>=g.ht(i%DX-P,Math.floor(i/DX)%DZ-P)))continue;K.push(i);grow3(i)}
  for(let z=0;z<W.l;z++)for(let x=0;x<W.w;x++){const h0=W.h[x+W.w*z],h=g.ht(x+W.x,z+W.z);let i=x+W.x+P+DX*(z+W.z+P)+YB*LY;for(let y=0;y<h0;y++,i+=LY)if(!vox[i]&&(own[i]!==NONE||y>=h)){D.push(i);grow3(i)}}
  if(town.edits)for(const[k,v]of town.edits)if(v==='air'){const[x,y,z]=k.split(',').map(Number),i=ix(x,y,z);if(y<0&&landIx(W,x,z)>=0&&!vox[i]){D.push(i);grow3(i)}}
  if(!K.length&&!D.length)return null;const w=b[0]-a[0]+1,h=b[1]-a[1]+1,l=b[2]-a[2]+1,data=new Uint16Array(w*h*l),at=i=>i%DX-a[0]+w*(Math.floor(i/DX)%DZ-a[2]+l*(Math.floor(i/LY)-a[1]));for(const i of K)data[at(i)]=vox[i];
  return withSigns({w,h,l,data,count:K.length,dy:a[1]-YB,x:a[0],y:a[1],z:a[2],digs:D.map(at),min:W.at&&[W.at[0]+a[0]-P-W.x,W.at[1]+a[1]-YB,W.at[2]+a[2]-P-W.z],org:W.org},g);
}
// earth that is in the way is written as slime blocks, because pasting without air leaves it standing
const withDigs=c=>{if(!c.digs||!c.digs.length)return c;const data=c.data.slice(),s=B('slime_block');for(const i of c.digs)data[i]=s;return{...c,data}};
const spot0=c=>{const m=c.min||[0,0,0],o=c.min&&c.org?m.map((v,i)=>v-c.org[i]):[2,c.dy,2];return{m,o}};
function toSchem(c,name){
  c=withDigs(c);const {m:at0,o:off}=spot0(c);
  const {pal,ids}=paletteOf(c.data),buf=new Uint8Array(ids.length*2+8);let m=0;for(let v of ids){while(v>127){buf[m++]=v&127|128;v>>=7}buf[m++]=v}const out=buf.subarray(0,m);
  const p={};pal.forEach((id,i)=>p[REG[id].key]=In(i));
  return gz('Schematic',{Version:In(2),DataVersion:In(DATAV),Metadata:Co({Name:Str(name),WEOffsetX:In(off[0]),WEOffsetY:In(off[1]),WEOffsetZ:In(off[2])}),Width:Sh(c.w),Height:Sh(c.h),Length:Sh(c.l),Offset:IA(at0),PaletteMax:In(pal.length),Palette:Co(p),BlockData:BA(out),BlockEntities:Li((c.signs||[]).map(s=>Co({Id:Str('minecraft:sign'),Pos:IA([s.x,s.y,s.z]),...signData(s.t)}))),Entities:Li([])});
}
function toLitematic(c,name){
  const {pal,ids}=paletteOf(c.data),bits=Math.max(2,Math.ceil(Math.log2(pal.length))),longs=Math.ceil(ids.length*bits/64),le=new Uint8Array(longs*8);
  let o=0;for(const v of ids)for(let b=0;b<bits;b++,o++)if(v>>b&1)le[o>>3]|=1<<(o&7);
  for(let i=0;i<le.length;i+=8)le.subarray(i,i+8).reverse();
  const xyz=(x,y,z)=>Co({x:In(x),y:In(y),z:In(z)}),now=Date.now();
  return gz('',{MinecraftDataVersion:In(DATAV),Version:In(LITEV()),SubVersion:In(1),Metadata:Co({Name:Str(name),Author:Str('Gablewick'),Description:Str('Built with Gablewick'),RegionCount:In(1),TotalVolume:In(c.data.length),TotalBlocks:In(c.count),TimeCreated:Lo(now),TimeModified:Lo(now),EnclosingSize:xyz(c.w,c.h,c.l)}),
    Regions:Co({[name]:Co({Position:xyz(0,0,0),Size:xyz(c.w,c.h,c.l),BlockStatePalette:Li(pal.map(id=>{const b=REG[id],q={Name:Str('minecraft:'+b.name)},ks=Object.keys(b.p);if(ks.length)q.Properties=Co(Object.fromEntries(ks.map(k=>[k,Str(b.p[k])])));return Co(q)})),BlockStates:LA(le),Entities:Li([]),TileEntities:Li((c.signs||[]).map(s=>Co({id:Str('minecraft:sign'),x:In(s.x),y:In(s.y),z:In(s.z),...signData(s.t)}))),PendingBlockTicks:Li([]),PendingFluidTicks:Li([])})})});
}
function toSchematic(c){
  c=withDigs(c);const {m:at0,o:off}=spot0(c);
  const b=new Uint8Array(c.data.length),d=new Uint8Array(c.data.length),L=[];c.data.forEach((v,i)=>{const q=L[v]||(L[v]=legacy(v));b[i]=q[0];d[i]=q[1]});
  return gz('Schematic',{Width:Sh(c.w),Height:Sh(c.h),Length:Sh(c.l),Materials:Str('Alpha'),Blocks:BA(b),Data:BA(d),Entities:Li([]),TileEntities:Li((c.signs||[]).map(s=>Co({id:Str('minecraft:sign'),x:In(s.x),y:In(s.y),z:In(s.z),...signData(s.t,true)}))),WEOffsetX:In(off[0]),WEOffsetY:In(off[1]),WEOffsetZ:In(off[2]),WEOriginX:In(at0[0]),WEOriginY:In(at0[1]),WEOriginZ:In(at0[2])});
}
function zip(files){ // schematics are compressed already; small: the same data made smaller
  const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^n>>>1:n>>>1;return n>>>0}),crc=a=>{let c=-1;for(const x of a)c=T[(c^x)&255]^c>>>8;return~c>>>0};
  const parts=[],cen=[];let off=0,cl=0;
  for(const f of files){
    const n=new TextEncoder().encode(f.name),c=crc(f.data),body=f.small||f.data,mk=(sig,len,o)=>{const h=new Uint8Array(len+n.length),v=new DataView(h.buffer);v.setUint32(0,sig,true);let p=4;if(o>=0){v.setUint16(p,20,true);p+=2}v.setUint16(p,20,true);v.setUint16(p+2,2048,true);v.setUint16(p+4,f.small?8:0,true);v.setUint16(p+8,33,true);v.setUint32(p+10,c,true);v.setUint32(p+14,body.length,true);v.setUint32(p+18,f.data.length,true);v.setUint16(p+22,n.length,true);if(o>=0)v.setUint32(42,o,true);h.set(n,len);return h};
    const h=mk(0x04034b50,30,-1),e=mk(0x02014b50,46,off);parts.push(h,body);cen.push(e);cl+=e.length;off+=h.length+body.length;
  }
  const e=new Uint8Array(22),v=new DataView(e.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,cl,true);v.setUint32(16,off,true);
  return new Blob([...parts,...cen,e]);
}
/* ---------- A datapack that builds the town in the world ----------
   The town is cut into squares of land. Each square is loaded, built from the bottom up, and let go again: first
   everything that stands by itself, then water, then what hangs on something, and last what moves.              */
const PACKS=[[5141,[129,0],9999],[4671,[94,1],9999],[4189,[61,0],70],[3700,[26,0],44],[3465,[15,0],44],[3337,[12,0],14],[2975,[9,0],14],[2586,[6,0],14]]; // data version, its number for packs, and the last one that still reads them
const PACKSQ=48, PACKSTEP=240, AIRID=65535;
const packTurn=b=>{const k=b.kind,n=b.name;if(k==='water'||k==='lava')return 2;if(['door','bed','ladder','button','lever','lantern','carpet','plant','rail','sign','vine','wire','bell','lily_pad','sugar_cane','crop','kelp','cactus','bamboo','relay','torch'].includes(k))return 3;if(k==='piston'||n==='observer')return 4;return 1};
const packName=s=>{const n=String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9_]+/g,'_').replace(/^_+|_+$/g,'').slice(0,24).replace(/_+$/,'');return n&&n!=='minecraft'?n:'my_town'};
// air that has to be cleared: inside the houses, and wherever the player's own land was dug away
function packAir(c,g){
  const {w,h,l,data}=c,out=new Uint16Array(data);if(c.digs){for(const i of c.digs)if(!out[i])out[i]=AIRID}
  for(let z=0;z<l;z++)for(let x=0;x<w;x++){let lo=-1,hi=-1;for(let y=0;y<h;y++){if(!data[x+w*(z+l*y)])continue;const e=g.ents[g.own[x+c.x+DX*(z+c.z+DZ*(y+c.y))]];if(e&&e.ground)continue;if(lo<0)lo=y;hi=y}
    if(lo<0)continue;lo=Math.max(0,Math.min(lo,g.ht(x+c.x-P,z+c.z-P)-c.dy));for(let y=lo;y<=hi;y++){const i=x+w*(z+l*y);if(!out[i])out[i]=AIRID}}
  return out;
}
// the fewest boxes that hold every block of one square, in the order they have to be placed
function packBoxes(data,w,h,l,x0,z0,x1,z1,done){
  const turns=[[],[],[],[],[]],at=(x,y,z)=>x+w*(z+l*y);
  for(let y=0;y<h;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
    const i=at(x,y,z),v=data[i];if(!v||done[i])continue;if(v!==AIRID&&REG[v].kind==='sign'){done[i]=1;continue}
    let a=x,b=z,c=y;while(a<x1&&data[at(a+1,y,z)]===v&&!done[at(a+1,y,z)])a++;
    more:while(b<z1){for(let q=x;q<=a;q++){const j=at(q,y,b+1);if(data[j]!==v||done[j])break more}b++}
    const t=v===AIRID?0:packTurn(REG[v]),tall=t<2?y+11:y;up:while(c<h-1&&c<tall){for(let r=z;r<=b;r++)for(let q=x;q<=a;q++){const j=at(q,c+1,r);if(data[j]!==v||done[j])break up}c++}
    for(let e=y;e<=c;e++)for(let r=z;r<=b;r++)for(let q=x;q<=a;q++)done[at(q,e,r)]=1;turns[t].push([x,y,z,a,c,b,v]);
  }
  return turns;
}
const packText=(v,s)=>v>=4325?JSON.stringify(s):"'"+JSON.stringify({text:s}).replace(/\\/g,'\\\\').replace(/'/g,"\\'")+"'";
function packSign(v,t){const l=t.length>2?[0,1,2,3].map(i=>t[i]||''):['',t[0]||'',t[1]||'',''];return v<3463?'{'+l.map((s,i)=>'Text'+(i+1)+':'+packText(v,s)).join(',')+'}':'{front_text:{messages:['+l.map(s=>packText(v,s)).join(',')+']}}'}
function packFiles(c,g,title,dv){ // every file of the pack, as text
  const spec=PACKS.find(p=>p[0]<=dv)||PACKS.at(-1),[major,minor]=spec[1],T=packName(title),FN=major>=45?'function':'functions',strict=dv>=4325?' strict':'',O='gablewick',K='#'+T+'.',files=new Map(),fn=(n,l)=>files.set(`data/${T}/${FN}/${n}.mcfunction`,l.join('\n')+'\n'),run=n=>`function ${T}:${n}`;
  const {w,h,l}=c,fixed=c.min||null,off=fixed||[2,c.dy,2],X=v=>fixed?String(v+off[0]):'~'+(v+off[0]||''),Y=v=>fixed?String(v+off[1]):'~'+(v+off[1]||''),Z=v=>fixed?String(v+off[2]):'~'+(v+off[2]||''),pos=(x,y,z)=>X(x)+' '+Y(y)+' '+Z(z);
  const MARK=`@e[type=armor_stand,tag=${O}_${T},limit=1]`,name=v=>v===AIRID?'air':REG[v].key.slice(10);
  const say=(parts,who='@a')=>`tellraw ${who} `+JSON.stringify([{text:'[Gablewick] ',color:'gold'},...parts.map(p=>typeof p==='string'?{text:p,color:'white'}:{text:'['+p[0]+']',color:p[2]||'green',...(dv>=4325?{click_event:{action:'run_command',command:'/'+run(p[1])}}:{clickEvent:{action:'run_command',value:'/'+run(p[1])}})})]);
  const data=packAir(c,g),done=new Uint8Array(data.length),steps=[],squares=[];let count=0;
  for(let z0=0;z0<l;z0+=PACKSQ)for(let x0=0;x0<w;x0+=PACKSQ){
    const x1=Math.min(w,x0+PACKSQ)-1,z1=Math.min(l,z0+PACKSQ)-1,cmd=[];packBoxes(data,w,h,l,x0,z0,x1,z1,done).forEach((boxes,t)=>{
      boxes.sort((a,b)=>a[1]-b[1]);const lines=boxes.map(([x,y,z,a,b,d,v])=>x===a&&y===b&&z===d?`setblock ${pos(x,y,z)} ${name(v)}${strict}`:`fill ${pos(x,y,z)} ${pos(a,b,d)} ${name(v)}${strict}`);
      if(t===3)for(const s of c.signs||[])if(s.x>=x0&&s.x<=x1&&s.z>=z0&&s.z<=z1)lines.push(`setblock ${pos(s.x,s.y,s.z)} ${name(c.data[s.x+w*(s.z+l*s.y)])}${packSign(dv,s.t)}${strict}`);cmd.push(...lines)});
    if(!cmd.length)continue;count+=cmd.length;const area=`${X(x0)} ${Z(z0)} ${X(x1)} ${Z(z1)}`;squares.push(area);
    // wait until the game has loaded this square; a look at a block that is not loaded fails
    const look=[],row=(a,b)=>{const o=[];for(let i=a;i<b;i+=16)o.push(i);o.push(b);return o};for(const a of row(x0,x1))for(const b of row(z0,z1))look.push(`execute unless block ${X(a)} ${fixed?String(Math.max(0,off[1])):'~'} ${Z(b)} structure_void run scoreboard players add ${K}ok ${O} 1`);
    steps.push([`forceload add ${area}`,`scoreboard players set ${K}ok ${O} 0`,...look,`execute unless score ${K}ok ${O} matches ${look.length} run scoreboard players remove ${K}at ${O} 1`]);
    for(let i=0;i<cmd.length;i+=PACKSTEP)steps.push(cmd.slice(i,i+PACKSTEP));steps.push([`forceload remove ${area}`,...(fixed?[]:['forceload add ~ ~'])]);
  }
  const N=steps.length;steps.forEach((s,i)=>fn('step/'+(i+1),s));
  const PER=50;for(let i=0;i<N;i+=PER)fn('part/'+i/PER,steps.slice(i,i+PER).map((_,k)=>`execute if score ${K}now ${O} matches ${i+k+1} run ${run('step/'+(i+k+1))}`));
  const parts=Math.ceil(N/PER),every=[[1,1],[2,4],[3,12]],bar=T+':progress',quiet=n=>`bossbar remove ${bar}`;
  fn('load',[`scoreboard objectives add ${O} dummy`,`execute unless score ${K}go ${O} matches 0..9 run scoreboard players set ${K}go ${O} 0`,`execute unless score ${K}speed ${O} matches 1..3 run scoreboard players set ${K}speed ${O} 2`,
    say([title+' is ready. '+(fixed?'It goes back to the place it was copied from. ':'Stand where you want it, then press '),['Start','start']])]);
  fn('start',[`execute if score ${K}go ${O} matches 1..2 run `+say(['It is being built already. ',['Pause','pause'],' ',['Stop','stop','red']],'@s'),`execute if score ${K}go ${O} matches 0 run ${run('mark')}`]);
  const edge=[];if(!fixed)for(const[a,b,n]of[[0,0,w],[0,l,w]])for(let i=0,s=Math.max(2,Math.ceil(n/40));i<=n;i+=s)edge.push([a+i,b]);if(!fixed)for(const[a,b,n]of[[0,0,l],[w,0,l]])for(let i=0,s=Math.max(2,Math.ceil(n/40));i<=n;i+=s)edge.push([a,b+i]);
  fn('mark',[...(fixed?[]:[`kill ${MARK}`,`execute align xyz run summon armor_stand ~ ~ ~ {Marker:1b,Invisible:1b,NoGravity:1b,Invulnerable:1b,Tags:["${O}_${T}"]}`,`execute at ${MARK} run forceload add ~ ~`,`scoreboard players set ${K}edge ${O} 90`,`schedule function ${T}:edge 1t`]),
    say([`${title} takes ${w} by ${l} blocks and is ${h} high. ${fixed?`It goes to ${off.join(' ')}.`:'The sparks show where: it starts beside you, towards the south-east.'} What stands there now is replaced, so copy your world first. `,['Build it','build'],' ',['Cancel','stop','red']])]);
  if(!fixed){fn('edge',[`scoreboard players remove ${K}edge ${O} 1`,`execute if score ${K}go ${O} matches 0 if score ${K}edge ${O} matches 1.. at ${MARK} run ${run('sparks')}`,`execute if score ${K}go ${O} matches 0 if score ${K}edge ${O} matches 1.. run schedule function ${T}:edge 10t`]);fn('sparks',edge.map(([a,b])=>`particle end_rod ${X(a)} ~1.5 ${Z(b)} 0 0.6 0 0 3 force`))}
  fn('build',fixed?[`execute if score ${K}go ${O} matches 0 run ${run('begin')}`]:[`execute if score ${K}go ${O} matches 0 unless entity ${MARK} run `+say(['Stand where you want it, then press ',['Start','start']],'@s'),`execute if score ${K}go ${O} matches 0 if entity ${MARK} run ${run('begin')}`]);
  const showBar=[`bossbar add ${bar} ${JSON.stringify(title)}`,`bossbar set ${bar} color green`,`bossbar set ${bar} max ${N}`,`bossbar set ${bar} value 0`,`bossbar set ${bar} players @a`];
  fn('begin',[`scoreboard players set ${K}at ${O} 0`,`scoreboard players set ${K}go ${O} 1`,...showBar,say(['Building. ',['Pause','pause'],' ',['Faster','faster'],' ',['Slower','slower'],' ',['Stop','stop','red']]),`schedule function ${T}:loop 1t`]);
  fn('loop',[`execute if score ${K}go ${O} matches 1 ${fixed?'in overworld ':`at ${MARK} `}run ${run('next')}`,...every.map(([s,t])=>`execute if score ${K}go ${O} matches 1 if score ${K}speed ${O} matches ${s} run schedule function ${T}:loop ${t}t`)]);
  fn('next',[`scoreboard players add ${K}at ${O} 1`,`scoreboard players operation ${K}now ${O} = ${K}at ${O}`,...Array.from({length:parts},(_,i)=>`execute if score ${K}now ${O} matches ${i*PER+1}..${Math.min(N,i*PER+PER)} run ${run('part/'+i)}`),`execute store result bossbar ${bar} value run scoreboard players get ${K}at ${O}`,`bossbar set ${bar} players @a`,`execute if score ${K}now ${O} matches ${N+1}.. run ${run('done')}`]);
  fn('pause',[`execute if score ${K}go ${O} matches 1 run `+say(['Paused. ',['Go on','go'],' ',['Stop','stop','red']]),`execute if score ${K}go ${O} matches 1 run scoreboard players set ${K}go ${O} 2`]);
  fn('go',[`execute if score ${K}go ${O} matches 2 run schedule function ${T}:loop 1t`,`execute if score ${K}go ${O} matches 2 run scoreboard players set ${K}go ${O} 1`]);
  fn('faster',[`execute if score ${K}speed ${O} matches 2.. run scoreboard players remove ${K}speed ${O} 1`]);fn('slower',[`execute if score ${K}speed ${O} matches ..2 run scoreboard players add ${K}speed ${O} 1`]);
  const letGo=[...(fixed?squares.map(a=>'execute in overworld run forceload remove '+a):squares.map(a=>`execute at ${MARK} run forceload remove ${a}`).concat([`execute at ${MARK} run forceload remove ~ ~`,`kill ${MARK}`])),`scoreboard players set ${K}go ${O} 0`,quiet()];
  fn('done',[say([title+' is finished.']),...letGo]);fn('stop',[say(['Stopped. What is built stays. ',['Start again','start']]),...letGo]);
  const desc=title+', built with Gablewick',max=spec[2];files.set('pack.mcmeta',JSON.stringify({pack:major>=82?{description:desc,min_format:[major,minor],max_format:max}:{pack_format:major,description:desc,...(major>=15?{supported_formats:{min_inclusive:major,max_inclusive:max},min_format:major,max_format:max}:{})}},null,1)+'\n');
  files.set(`data/minecraft/tags/${FN}/load.json`,JSON.stringify({values:[T+':load']})+'\n');
  const V=VERSIONS.find(v=>v.dv<=dv).n.split(' ')[0];files.set('How to use.txt',[title+' - a town that builds itself, made with Gablewick for Minecraft '+V,'','1. Make a copy of your world. The town replaces whatever stands in its place.','2. Put this zip file, as it is, into the datapacks folder of the world: saves/<world>/datapacks','3. Open the world with cheats allowed, or type /reload if it is open already.',fixed?'4. Press Start in the chat. The town goes back to the place the land was copied from.':'4. Stand where the town should begin and press Start in the chat, or type /'+run('start'),'5. Press Build it.','','To take the datapack away afterwards, delete the zip file. The town stays.',''].join('\r\n'));
  return{files,steps:N,commands:count,slug:T,area:[w,h,l]};
}
const packSeconds=p=>Math.round(p.steps*.2);
async function deflate(u){return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer())}
async function toDatapack(c,g,title,dv=DATAV){const p=packFiles(c,g,title,dv),out=[];for(const[name,text]of p.files){const data=new TextEncoder().encode(text);out.push({name,data,small:data.length>300?await deflate(data):null})}return{...p,data:new Uint8Array(await zip(out).arrayBuffer())}}
