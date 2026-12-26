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
