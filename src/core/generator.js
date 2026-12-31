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

//@@REGION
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
//@@ITEMS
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
