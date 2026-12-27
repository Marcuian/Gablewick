/* ---------- Natural land, and shapes that are chosen by hand ---------- */
const WILDS=['','Forest','Birch wood','Flower meadow','Desert','Snowy forest','Swamp','Beach','Jungle','Savanna','Stony hills'];
// town.wild holds what was painted, 0 for ground that was cleared; town.land fills a whole stretch round a new place
function wildOf(town,x,z){const v=town.wild.get(x+','+z);if(v!==undefined)return v;const L=town.land;if(!L)return 0;const a=(x-L.x)/L.r,b=(z-L.z)/L.r,d=Math.hypot(a,b);return d<.86||d<1&&d+rnd(x>>2,3,z>>2,620)*.14<1?L.k:0}
/* The shape of a room, as a few words: r round, h hipped roof, f flat roof, ax az which way the ridge runs,
   b0 to b3 a balcony on that side, w0 to w3 a bay window, c0 to c3 a chimney in that corner, p no chimney of its own,
   j0 to j3 an upper floor that sticks out, g0 to g3 a wing against the ground floor, tx tz a passage right through, dp dr plain or rich detail */
const FORMWORD=/^(r|h|f|ax|az|p|tx|tz|dp|dr|[bwcjg][0-3])$/, formMemo=new Map(), newForm=()=>({round:false,roof:'',b:new Set(),w:new Set(),c:new Set(),j:new Set(),g:new Set(),t:'',d:'',p:false}), PLAINFORM=newForm();
function formOf(s){if(!s)return PLAINFORM;let f=formMemo.get(s);if(!f){f=newForm();for(const e of s.split(' ')){if(e==='r')f.round=true;else if(e==='p')f.p=true;else if(e==='h'||e==='f')f.roof=e;else if(e[0]==='a')f.roof=e[1];else if(e[0]==='t')f.t=e[1];else if(e[0]==='d')f.d=e[1];else f[e[0]].add(+e[1])}formMemo.set(s,f)}return f}
const goodForm=s=>typeof s==='string'&&s.length>0&&s.length<90&&s.split(' ').every(e=>FORMWORD.test(e));
const formText=f=>[f.round?'r':'',f.roof==='x'||f.roof==='z'?'a'+f.roof:f.roof,...['b','w','c','j','g'].flatMap(k=>[...f[k]].sort().map(n=>k+n)),f.t?'t'+f.t:'',f.d?'d'+f.d:'',f.p?'p':''].filter(Boolean).join(' ');
const copyForm=f=>({round:f.round,roof:f.roof,b:new Set(f.b),w:new Set(f.w),c:new Set(f.c),j:new Set(f.j),g:new Set(f.g),t:f.t,d:f.d,p:f.p});
function turnForm(s){ // a quarter turn, like the building it belongs to
  if(!s)return s;const f=copyForm(formOf(s)),up=l=>new Set([...l].map(d=>(d+1)&3));f.b=up(f.b);f.w=up(f.w);f.j=up(f.j);f.g=up(f.g);f.t=f.t==='x'?'z':f.t==='z'?'x':'';f.roof=f.roof==='x'?'z':f.roof==='z'?'x':f.roof;f.c=new Set([...f.c].map(n=>[1,3,0,2][n]));return formText(f);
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
