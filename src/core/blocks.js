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

