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
