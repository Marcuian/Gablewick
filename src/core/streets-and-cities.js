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
/* city(town,{R,theme,add,solid}) returns the tools that draw on a town.
   R: random numbers, add: puts an item in the town, solid(x,z): is something already standing here? */
function city(town,{R=Math.random,add,solid=()=>false,mine=false}){
  const P2=town.paths,at=(x,z)=>P2.get(x+','+z),put=(x,z,v)=>P2.set(x+','+z,v),pick=a=>a[Math.floor(R()*a.length)],ri=(a,b)=>a+Math.floor(R()*(b-a+1)),land=(x,z)=>town.height.get(x+','+z)||0,on=(x,z)=>x>=0&&z>=0&&x<WS&&z<WS,wet=(x,z)=>at(x,z)===4;
  const ofTheme=[];const styles=t=>ofTheme[t]??=(all=>{const own=mine?all.filter(i=>STYLES[i].mine):[];return own.length?own:all.filter(i=>!STYLES[i].mine)})(STYLES.map((q,i)=>q&&q.t===t?i:0).filter(Boolean));
  const things=[]; // [x,z,r] of what was put down, so that nothing stands on top of anything else
  const thing=(th,k,x,z,s=0,r=0,rad=2)=>{x=Math.round(x);z=Math.round(z);if(!on(x-rad,z-rad)||!on(x+rad,z+rad))return false;for(const[a,b,c]of things)if(Math.max(Math.abs(a-x),Math.abs(b-z))<=c+rad)return false;
    const y=land(x,z);for(let i=-rad;i<=rad;i++)for(let j=-rad;j<=rad;j++)if(solid(x+i,z+j)||taken.has((x+i)+','+(z+j))||wet(x+i,z+j)||Math.abs(land(x+i,z+j)-y)>1||rad>0&&isRoad(at(x+i,z+j)))return false;things.push([x,z,rad]);add({t:'deco',k,g:1,x,y:0,z,s,r,th});return true};
  let trades=0;const taken=new Set(); // columns under new buildings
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
      if(s>=a0-W&&e<=a1+W&&n<140){const s2=Math.min(2,w-1),v=n<16?pick([0,0,1]):pick([0,0,0,7]),it={t:'bridge',v,x,z,d:ax?1:2,n,y0:land(x,z)-1,y1:land(...Q(e,0))-1,g0:1,g1:1,hw:[1,2,3][s2],s:s2,doors:[],th};if(on(...Q(e,0))&&bridgeProfile(it))add(it)}a=b}
    if(lamps)for(let a=a0+w+pw+3,n=0;a<a1-w-pw-2;a+=w>2?11:13,n++)for(const u of w>1?[-w-pw,w+pw]:[n&1?-w-1:w+1]){const[x,z]=Q(a,u);if(at(x,z)%100===12)thing(th,LAMPS[th],x,z,0,ax?0:1,0)}
  }
  function rooms(s,X,Z,cells){ // cells: [x, z, floors, style]; leaves out what does not fit
    const {S,H}=SIZES[s],l=`g${s}_${X}_`,by=new Map();let n=0;
    for(const[x,z,f,c]of cells){let y=0,ok=true;const bx=X+x*S,bz=Z+z*S;for(let i=0;i<S&&ok;i++)for(let k=0;k<S;k++){const a=bx+i,b=bz+k;if(!on(a,b)||wet(a,b)||solid(a,b)||taken.has(a+','+b)||isRoad(at(a,b))){ok=false;break}y=Math.max(y,land(a,b))}if(ok)by.set(x+','+z,[x,z,f,c,y])}
    if(!by.size)return 0;const Y=Math.max(...[...by.values()].map(q=>q[4])),id=l+Y+'_'+Z;town.lats[id]={s,ox:X,oy:Y,oz:Z};
    for(const[x,z,f,c]of by.values()){for(let y=0;y<f&&Y+(y+1)*H<=TOP-8;y++){town.cells.set(`${id}:${x},${y},${z}`,c);n++}for(let i=0;i<S;i++)for(let k=0;k<S;k++){const q=(X+x*S+i)+','+(Z+z*S+k);taken.add(q);if(P2.has(q))P2.delete(q)}}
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
  BLOCK.village=(b,th)=>{ // two winding lanes, a green where they meet, houses along them and fields behind
    const w=b[2]-b[0]+1,d=b[3]-b[1]+1,cx=(b[0]+b[2])>>1,cz=(b[1]+b[3])>>1,T=th*100+(th===2||th===0||th===6?3:1),pal=styles(th),p1=R()*6,p2=R()*6,spots=[],f=(t,p)=>(Math.sin(t*5+p)-Math.sin(2.5+p));
    const lane=(n,pos,d0)=>{for(let i=0;i<n;i++){const[x,z]=pos(i/(n-1));spots.push([x,z]);for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){const X=x+u,Z=z+v;if(on(X,Z)&&!wet(X,Z)&&!solid(X,Z)&&!isRoad(at(X,Z)))put(X,Z,T)}}
      for(let i=0;i<n;i++){let[x,z]=pos(i/(n-1));if(!wet(x,z))continue;let j=i;while(j+1<n&&wet(...pos((j+1)/(n-1))))j++;const[X,Z]=pos((i+j)/2/(n-1)),L=j-i+9,s=[X-(d0===1?L>>1:0),Z-(d0===2?L>>1:0)],e=[s[0]+(d0===1?L-1:0),s[1]+(d0===2?L-1:0)],it={t:'bridge',v:pick([0,1,7]),x:s[0],z:s[1],d:d0,n:L,y0:land(...s)-1,y1:land(...e)-1,g0:1,g1:1,hw:1,s:0,doors:[],th};if(i&&j<n-1&&L<60&&!wet(...s)&&!wet(...e)&&bridgeProfile(it))add(it);i=j}};
    lane(w,t=>[b[0]+Math.round(t*(w-1)),Math.round(cz+f(t,p1)*d*.13)],1);lane(d,t=>[Math.round(cx+f(t,p2)*w*.13),b[1]+Math.round(t*(d-1))],2);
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
    if(kind==='river'){const ax=R()<.5,small=span<190,off=aside?(R()<.5?-1:1)*(h+16):(R()-.5)*span*(small?.5:.4),wob=aside?5:small?ri(6,12):ri(16,30),ph=R()*6,wd=span<130?4:span<250?6:span<400?7:9;for(let a=0;a<WS;a++){if(small&&Math.abs(a-mid)>h+70)continue;const c=mid+off+Math.sin(a/WS*7+ph)*wob+Math.sin(a/WS*17+ph)*5;for(let u=-wd-1;u<=wd+1;u++){const k=Math.round(c+u),x=ax?a:k,z=ax?k:a;if(on(x,z)&&Math.abs(u)<=wd+rnd(a>>2,1,u>0?1:0,88)*1.5)put(x,z,4)}}}
    else if(kind==='coast'){const lo=Math.max(0,Math.floor(mid-h-60)),hi=Math.min(WS-1,Math.ceil(mid+h+60)),z0=shore||mid+h+5;for(let x=lo;x<=hi;x++){const e=Math.min(x-lo,hi-x),f=z0+Math.sin(x/19)*2.4+rnd(x>>2,1,0,88)*1.5,g=Math.min(WS-1,z0+44,z0+6+e*1.6);for(let z=Math.round(f);z<=g;z++)put(x,z,4)}}
    else if(kind==='island'){const r=h+7,o=h+42;for(let x=0;x<WS;x++)for(let z=0;z<WS;z++){const u=Math.abs(x-mid),v=Math.abs(z-mid),q=Math.pow(u**5+v**5,.2)+Math.sin(Math.atan2(z-mid,x-mid)*9)*2+rnd(x>>2,1,z>>2,88)*1.6;if(q>r&&q<o){const e=q<r+1.8;if(!e)put(x,z,4);else put(x,z,8)}}}
  }
  function shoreline(kind,span,th,moat=false){ // piers where the land meets the sea
    const mid=WS/2,go=(x,z,d)=>{const[a,b]=DV[d];for(let n=0;n<WS/2;n++,x+=a,z+=b){if(!on(x+a*30,z+b*30))return;if(wet(x,z)&&wet(x+a*12,z+b*12)){pier(x,z,d,20,1,th);return}}},h=Math.round(moat?span/2+2:span*.44);
    if(kind==='coast'){for(let x=mid-h;x<=mid+h;x+=ri(22,30))go(Math.round(x),Math.round(mid+span/2+(moat?2:-6)),2);if(th!==1&&th!==5)thing(th,'lighthouse',mid+h+4,Math.round(mid+span/2),1,0,3)}
    if(kind==='island'){for(const[d,x,z]of[[2,mid,mid+h],[1,mid+h,mid],[0,mid,mid-h],[3,mid-h,mid]])for(const o of[-16,16])go(Math.round(x+(d&1?0:o)),Math.round(z+(d&1?o:0)),d)}
  }
  function place(kind,themes,water){ // anything a new map can start with
    let span=PLACES[kind][1];const mid=WS/2,th=themes[0];
    if(!OPEN.has(kind))return whole({span,themes,water});
    const h=span>>1,b=[mid-h,mid-h,mid+h,mid+h];waters(water,span,kind!=='village',kind==='harbour'?Math.round(mid-h+span*.46):0);if(kind==='harbour'&&water==='island')for(let x=b[0]+4;x<=b[2]-4;x++)for(let z=b[3];z<b[3]+13;z++)put(x,z,4);
    BLOCK[kind](b,th);if(kind!=='harbour')shoreline(water,span,th,kind==='castle');
    for(let n=water==='island'?0:h>60?56:34,t=0;n>0&&t<300;t++){const x=ri(mid-h-50,mid+h+50),z=ri(mid-h-50,mid+h+50);if((x<b[0]-3||x>b[2]+3||z<b[1]-3||z>b[3]+3)&&!at(x,z)&&land(x,z)===0&&thing(th,pick(TREES[th]),x,z,ri(0,2),0,4))n--}return 1;
  }
  /* a whole town or city: avenues first, then what lies between them, dense in the middle and thinning out */
  function whole({span=330,themes=[0],water='river'}){
    if(water==='coast'||water==='island')span=Math.min(span,WS-94);const size=span<250?0:span<390?1:2,little=span<190,o=(WS-span)>>1,e=o+span-1,mid=WS/2,cuts=()=>{const l=[o+4],step=little?46:[64,74,82][size];while(l[l.length-1]+step*1.4<e-4)l.push(l[l.length-1]+step+ri(-8,8)*(little?.4:1)|0);l.push(e-4);return l},xs=cuts(),zs=cuts(),mixed=themes.length>1;
    waters(water,span);
    const nx=xs.length-1,nz=zs.length-1,far=(i,j)=>Math.hypot((xs[i]+xs[i+1])/2-mid,(zs[j]+zs[j+1])/2-mid)/(span/2),live=(i,j)=>i>=0&&j>=0&&i<nx&&j<nz&&far(i,j)<1.12;
    const main=Math.round(nx/2),mainZ=Math.round(nz/2),wide=(i,m,n)=>little?(i===m?2:1):i===m?3:i===0||i===n?1:2;
    let d0=0;const zone=[],ts=themes.slice().sort(()=>R()-.5);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)if(live(i,j)){const th=mixed?ts[(Math.floor(i/Math.max(1,nx/2.6))+3*Math.floor(j/Math.max(1,nz/2.6)))%ts.length]:themes[0];zone.push({i,j,e:far(i,j),th})}
    zone.sort((a,b)=>a.e-b.e);const thAt=(i,j)=>zone.find(q=>q.i===i&&q.j===j)?.th;
    // avenues, in whole runs, along every side of a piece that is lived in
    for(let i=0;i<=nx;i++)for(let j=0;j<nz;j++)if(live(i-1,j)||live(i,j)){let k=j;while(k+1<nz&&(live(i-1,k+1)||live(i,k+1)))k++;street(xs[i],zs[j],xs[i],zs[k+1],wide(i,main,nx),thAt(i,(j+k)>>1)??thAt(i-1,(j+k)>>1)??themes[0]);j=k}
    for(let j=0;j<=nz;j++)for(let i=0;i<nx;i++)if(live(i,j-1)||live(i,j)){let k=i;while(k+1<nx&&(live(k+1,j-1)||live(k+1,j)))k++;street(xs[i],zs[j],xs[k+1],zs[j],wide(j,mainZ,nz),thAt((i+k)>>1,j)??thAt((i+k)>>1,j-1)??themes[0]);i=k}
    const G2=w=>w+WALKW[Math.min(2,w-1)]+1;
    zone.forEach((q,n)=>{const b=[xs[q.i]+G2(wide(q.i,main,nx)),zs[q.j]+G2(wide(q.j,mainZ,nz)),xs[q.i+1]-G2(wide(q.i+1,main,nx)),zs[q.j+1]-G2(wide(q.j+1,mainZ,nz))],r=R(),tallTown=q.th===1||q.th===5||q.th===7;
      const kind=n===0?'square':little?(n===3?'park':q.e<.62?'town':r<.6?'houses':'town'):n===2?'park':q.e<.4?(tallTown?'high':'centre'):q.e<.66?(r<.1?'park':r<.55?'centre':tallTown&&r<.75?'high':'town'):q.e<.92?(r<.12?'works':r<.2?'park':r<.8?'town':'houses'):r<.1?'park':r<.2?'works':'houses';
      if(n===0){ // the square is the middle of the first piece, with proud buildings round it
        const w=b[2]-b[0]+1,d=b[3]-b[1]+1,m=[b[0]+Math.round(w*.27),b[1]+Math.round(d*.27),b[2]-Math.round(w*.27),b[3]-Math.round(d*.27)],g=4;
        street(m[0]-3,b[1]-1,m[0]-3,b[3]+1,1,q.th,false);street(m[2]+3,b[1]-1,m[2]+3,b[3]+1,1,q.th,false);street(m[0]-3,m[1]-3,m[2]+3,m[1]-3,1,q.th,false);street(m[0]-3,m[3]+3,m[2]+3,m[3]+3,1,q.th,false);BLOCK.square(m,q.th);
        const k=little?'town':tallTown?'high':'centre';for(const c of[[b[0],b[1],m[0]-g-2,b[3]],[m[2]+g+2,b[1],b[2],b[3]],[m[0]-1,b[1],m[2]+1,m[1]-g-2],[m[0]-1,m[3]+g+2,m[2]+1,b[3]]])BLOCK[k](c,q.th)}
      else district(b,kind,q.th,1)});
    shoreline(water,span,themes[0]);
    // countryside round about
    for(let n=water==='island'?0:[60,90,70][size];n--;){const x=ri(6,WS-7),z=ri(6,WS-7),e2=Math.hypot(x-mid,z-mid)/(span/2);if(e2>1.02&&!at(x,z)){const th=themes[0];thing(th,pick(TREES[th]),x,z,ri(0,2),0,4)}}
    return zone.length;
  }
  return{street,district,whole,place,block:BLOCK,rooms,taken};
}
