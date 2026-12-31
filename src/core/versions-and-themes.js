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
