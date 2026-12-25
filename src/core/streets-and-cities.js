/* ---------- Streets, districts and whole cities ----------
   Everything here only writes to the plan of the town (cells, paths, items); generate() turns it into blocks.
   Path types: 11 roadway, 12 pavement, 13 painted line, 14 zebra stripe.                                   */
const REACH={barn:[5,7,9],chapel:[8,10,14],greenhouse:[4,6,9],teahouse:[5,6,8],pyramid:[7,10,15],ferris:[7,10,14],lighthouse:[2,3,4],reactor:[4,5,7],stave:[4,5,6],factory:[7,9,12],airdock:[3,3,3],clockhall:[5,5,6]};
const ROADS=[ // per theme: roadway, its odd stones, pavement, painted line
  ['cobblestone','andesite','stone_bricks','polished_andesite'],['gray_concrete','gray_concrete','smooth_stone','white_concrete'],['polished_andesite','andesite','stone_bricks','polished_diorite'],['smooth_sandstone','sandstone','cut_sandstone','orange_terracotta'],
  ['stone_bricks','andesite','smooth_sandstone','quartz_block'],['black_concrete','black_concrete','gray_concrete','magenta_concrete'],['andesite','cobblestone','spruce_planks','polished_andesite'],['bricks','bricks','polished_andesite','waxed_cut_copper']];
const isRoad=t=>{t=(t||0)%100;return t===11||t===13||t===14}, WALKW=[1,2,2]; // pavement beside narrow, middling and wide roads
const LAMPS=['lamp','streetlight','toro','lamp','lamp','streetlight','lamp','steamlamp'], TREES=[['tree','pine'],['tree'],['tree','bamboo'],['palm','palm','cactus'],['palm','tree'],['tree','pylon'],['pine'],['tree']], YARD=[['well','garden','bench','haystack','woodpile'],['pool','sunbed','hedge','bench'],['toro','koi','bonsai','zen'],['cactus','rug','oasis'],['umbrella','crates','bench'],['vending','hologram'],['firepit','woodpile','dryrack'],['pipes','crates','boiler']];
const SQUARE=[['stall','stall','cart','bench','crates'],['sculpture','bench','hedge'],['toro','bonsai','bench'],['stall','rug','tent'],['stall','icecream','bench'],['noodles','vending','neonsign'],['firepit','sled','stall'],['clockpost','gears','stall']], STAR=[['fountain','statue'],['fountain','sculpture'],['fountain','torii'],['oasis','obelisk'],['fountain'],['hologram','fountain'],['runestone','firepit'],['gears','statue']];
const MARKS=[['chapel'],['greenhouse'],['teahouse'],['pyramid'],['ferris'],['reactor'],['stave'],['clockhall','factory']];
const DISTRICT=[['houses','Houses'],['town','Town'],['centre','City centre'],['high','High-rise'],['works','Workshops'],['square','Square'],['park','Park']];
/* city(town,{R,theme,add,solid}) returns the tools that draw on a town.
   R: random numbers, add: puts an item in the town, solid(x,z): is something already standing here? */
function city(town,{R=Math.random,add,solid=()=>false}){
  const P2=town.paths,at=(x,z)=>P2.get(x+','+z),put=(x,z,v)=>P2.set(x+','+z,v),pick=a=>a[Math.floor(R()*a.length)],ri=(a,b)=>a+Math.floor(R()*(b-a+1)),land=(x,z)=>town.height.get(x+','+z)||0,on=(x,z)=>x>=0&&z>=0&&x<WS&&z<WS,wet=(x,z)=>at(x,z)===4;
  const ofTheme=[];const styles=t=>ofTheme[t]??=STYLES.map((q,i)=>q&&q.t===t?i:0).filter(Boolean);
  const things=[]; // [x,z,r] of what was put down, so that nothing stands on top of anything else
  const thing=(th,k,x,z,s=0,r=0,rad=2)=>{x=Math.round(x);z=Math.round(z);if(!on(x-rad,z-rad)||!on(x+rad,z+rad))return false;for(const[a,b,c]of things)if(Math.max(Math.abs(a-x),Math.abs(b-z))<=c+rad)return false;
    const y=land(x,z);for(let i=-rad;i<=rad;i++)for(let j=-rad;j<=rad;j++)if(solid(x+i,z+j)||taken.has((x+i)+','+(z+j))||wet(x+i,z+j)||Math.abs(land(x+i,z+j)-y)>1||rad>0&&isRoad(at(x+i,z+j)))return false;things.push([x,z,rad]);add({t:'deco',k,g:1,x,y:0,z,s,r,th});return true};
  const taken=new Set(); // columns under new buildings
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
    for(let a=a0;a<=a1;a++)if(mid(a)){let b=a;while(b+1<=a1&&mid(b+1))b++;const s=a-4,e=b+4,n=e-s+1,[x,z]=Q(s,0);
      if(s>=a0-W&&e<=a1+W&&n<140){const s2=Math.min(2,w-1),v=n<16?pick([0,0,1]):pick([0,0,0,7]),it={t:'bridge',v,x,z,d:ax?1:2,n,y0:land(x,z)-1,y1:land(...Q(e,0))-1,g0:1,g1:1,hw:[1,2,3][s2],s:s2,doors:[],th};if(on(...Q(e,0))&&bridgeProfile(it))add(it)}a=b}
    if(lamps)for(let a=a0+w+pw+3,n=0;a<a1-w-pw-2;a+=w>2?11:13,n++)for(const u of w>1?[-w-pw,w+pw]:[n&1?-w-1:w+1]){const[x,z]=Q(a,u);if(at(x,z)%100===12)thing(th,LAMPS[th],x,z,0,ax?0:1,0)}
  }
  function rooms(s,X,Z,cells){ // cells: [x, z, floors, style]; leaves out what does not fit
    const {S,H}=SIZES[s],l=`g${s}_${X}_`,by=new Map();let n=0;
    for(const[x,z,f,c]of cells){let y=0,ok=true;const bx=X+x*S,bz=Z+z*S;for(let i=0;i<S&&ok;i++)for(let k=0;k<S;k++){const a=bx+i,b=bz+k;if(!on(a,b)||wet(a,b)||solid(a,b)||taken.has(a+','+b)||isRoad(at(a,b))){ok=false;break}y=Math.max(y,land(a,b))}if(ok)by.set(x+','+z,[x,z,f,c,y])}
    if(!by.size)return 0;const Y=Math.max(...[...by.values()].map(q=>q[4])),id=l+Y+'_'+Z;town.lats[id]={s,ox:X,oy:Y,oz:Z};
    for(const[x,z,f,c]of by.values()){for(let y=0;y<f&&Y+(y+1)*H<=TOP-8;y++){town.cells.set(`${id}:${x},${y},${z}`,c);n++}for(let i=0;i<S;i++)for(let k=0;k<S;k++){const q=(X+x*S+i)+','+(Z+z*S+k);taken.add(q);if(P2.has(q))P2.delete(q)}}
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
      for(const[i,k]of[[-1,-1],[1,-1],[-1,1],[1,1]])thing(th,LAMPS[th],cx+i*(((b[2]-b[0])>>1)-2),cz+k*(((b[3]-b[1])>>1)-2),0,0,1);scatter(b,th,SQUARE[th],Math.min(9,Math.round(r*r/40)+2),2)},
    park(b,th){
      const w=b[2]-b[0]+1,d=b[3]-b[1]+1,cx=b[0]+w/2,cz=b[1]+d/2,T=th*100+(th===6?3:1);
      if(w>18&&d>18){const px=cx+(R()-.5)*w*.3,pz=cz+(R()-.5)*d*.3,rx=Math.min(11,w*.22),rz=Math.min(11,d*.22);for(let x=b[0]+3;x<=b[2]-3;x++)for(let z=b[1]+3;z<=b[3]-3;z++)if(Math.hypot((x-px)/rx,(z-pz)/rz)<.9+rnd(x>>1,2,z>>1,81)*.16&&on(x,z)&&!solid(x,z)&&!taken.has(x+','+z)&&!land(x,z))put(x,z,4)}
      for(let i=0;i<=Math.max(w,d);i++){const t=i/Math.max(w,d);for(const[x,z]of[[b[0]+t*(w-1),cz+Math.sin(t*6.3)*d*.32],[cx+Math.sin(t*6.3+1)*w*.32,b[1]+t*(d-1)]])for(const[a,c]of[[0,0],[1,0],[0,1]]){const X=Math.round(x)+a,Z=Math.round(z)+c;if(X<=b[2]&&Z<=b[3]&&on(X,Z)&&!wet(X,Z)&&!solid(X,Z)&&!isRoad(at(X,Z)))put(X,Z,T)}}
      const free=(k,x,z,s,rad)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(at(Math.round(x)+i,Math.round(z)+j))return;thing(th,k,x,z,s,ri(0,3),rad)};
      for(let n=Math.round(w*d/70);n--;)free(pick(TREES[th]),ri(b[0]+2,b[2]-2),ri(b[1]+2,b[3]-2),R()<.3&&w>24?1:0,2);for(let n=Math.round(w*d/260)+1;n--;)free(pick(['bench','garden','bench',LAMPS[th],...YARD[th]]),ri(b[0]+2,b[2]-2),ri(b[1]+2,b[3]-2),0,2)},
  };
  const TARGET={houses:[40,30],town:[34,28],centre:[40,34],high:[44,36],works:[60,40],square:[999,999],park:[999,999]};
  // splits a piece of land into blocks with streets between them, then fills every block
  function district(b,kind,th,w=1){ // b: the land inside the surrounding streets
    const g=w+WALKW[Math.min(2,w-1)],cut=(b,n)=>{const W=b[2]-b[0]+1,D=b[3]-b[1]+1,[m]=TARGET[kind],lo=TARGET[kind][1]*.62;
      const alongX=W>=D,L=alongX?W:D;if(n<7&&L>m*1.25&&(L-2*g-1)/2>=lo*.8){const c=(alongX?b[0]:b[1])+Math.round(L*(.5+(R()-.5)*(L>m*2?.3:.1)));if(alongX)street(c,b[1]-1,c,b[3]+1,w,th);else street(b[0]-1,c,b[2]+1,c,w,th);
        const A=alongX?[b[0],b[1],c-g-1,b[3]]:[b[0],b[1],b[2],c-g-1],B=alongX?[c+g+1,b[1],b[2],b[3]]:[b[0],c+g+1,b[2],b[3]];return[...cut(A,n+1),...cut(B,n+1)]}return[b]};
    const blocks=cut(b,0);blocks.forEach((q,i)=>{let k=kind;if(blocks.length>4&&kind!=='park'&&kind!=='square'&&kind!=='works'){const r=R();if(r<.07)k='park';else if(r<.11)k='square'}BLOCK[k](q,th)});return blocks.length;
  }
  /* a whole city: avenues first, then what lies between them, dense in the middle and thinning out */
  function whole({size=1,themes=[0],river=true}){
    const span=[210,330,450][size],o=(WS-span)>>1,e=o+span-1,mid=WS/2,at1=[],cuts=ax=>{const l=[o+4];const step=[64,74,82][size];while(l[l.length-1]+step*1.4<e-4)l.push(l[l.length-1]+step+ri(-8,8));l.push(e-4);return l},xs=cuts(0),zs=cuts(1),mixed=themes.length>1;
    if(river){const ax=R()<.5,off=(R()-.5)*span*.4,wob=ri(16,30),ph=R()*6,wd=[6,7,9][size];for(let a=0;a<WS;a++){const c=mid+off+Math.sin(a/WS*7+ph)*wob+Math.sin(a/WS*17+ph)*5;for(let u=-wd-1;u<=wd+1;u++){const k=Math.round(c+u),x=ax?a:k,z=ax?k:a;if(on(x,z)&&Math.abs(u)<=wd+rnd(a>>2,1,u>0?1:0,88)*1.5)put(x,z,4)}}}
    const nx=xs.length-1,nz=zs.length-1,far=(i,j)=>Math.hypot((xs[i]+xs[i+1])/2-mid,(zs[j]+zs[j+1])/2-mid)/(span/2),live=(i,j)=>i>=0&&j>=0&&i<nx&&j<nz&&far(i,j)<1.12;
    const W=i=>i===0||i===nx?1:2,main=Math.round(nx/2),mainZ=Math.round(nz/2),wide=(i,m,n)=>i===m?3:i===0||i===n?1:2;
    let d0=0;const zone=[],ts=themes.slice().sort(()=>R()-.5);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)if(live(i,j)){const th=mixed?ts[(Math.floor(i/Math.max(1,nx/2.6))+3*Math.floor(j/Math.max(1,nz/2.6)))%ts.length]:themes[0];zone.push({i,j,e:far(i,j),th})}
    zone.sort((a,b)=>a.e-b.e);const thAt=(i,j)=>zone.find(q=>q.i===i&&q.j===j)?.th;
    // avenues, in whole runs, along every side of a piece that is lived in
    for(let i=0;i<=nx;i++)for(let j=0;j<nz;j++)if(live(i-1,j)||live(i,j)){let k=j;while(k+1<nz&&(live(i-1,k+1)||live(i,k+1)))k++;street(xs[i],zs[j],xs[i],zs[k+1],wide(i,main,nx),thAt(i,(j+k)>>1)??thAt(i-1,(j+k)>>1)??themes[0]);j=k}
    for(let j=0;j<=nz;j++)for(let i=0;i<nx;i++)if(live(i,j-1)||live(i,j)){let k=i;while(k+1<nx&&(live(k+1,j-1)||live(k+1,j)))k++;street(xs[i],zs[j],xs[k+1],zs[j],wide(j,mainZ,nz),thAt((i+k)>>1,j)??thAt((i+k)>>1,j-1)??themes[0]);i=k}
    const G2=w=>w+WALKW[Math.min(2,w-1)]+1;
    zone.forEach((q,n)=>{const b=[xs[q.i]+G2(wide(q.i,main,nx)),zs[q.j]+G2(wide(q.j,mainZ,nz)),xs[q.i+1]-G2(wide(q.i+1,main,nx)),zs[q.j+1]-G2(wide(q.j+1,mainZ,nz))],r=R(),tallTown=q.th===1||q.th===5||q.th===7;
      const kind=n===0?'square':n===2?'park':q.e<.4?(tallTown?'high':'centre'):q.e<.66?(r<.1?'park':r<.55?'centre':tallTown&&r<.75?'high':'town'):q.e<.92?(r<.12?'works':r<.2?'park':r<.8?'town':'houses'):r<.1?'park':r<.2?'works':'houses';
      if(n===0){ // the square is the middle of the first piece, with proud buildings round it
        const w=b[2]-b[0]+1,d=b[3]-b[1]+1,m=[b[0]+Math.round(w*.27),b[1]+Math.round(d*.27),b[2]-Math.round(w*.27),b[3]-Math.round(d*.27)],g=4;
        street(m[0]-3,b[1]-1,m[0]-3,b[3]+1,1,q.th,false);street(m[2]+3,b[1]-1,m[2]+3,b[3]+1,1,q.th,false);street(m[0]-3,m[1]-3,m[2]+3,m[1]-3,1,q.th,false);street(m[0]-3,m[3]+3,m[2]+3,m[3]+3,1,q.th,false);BLOCK.square(m,q.th);
        const k=tallTown?'high':'centre';for(const c of[[b[0],b[1],m[0]-g-2,b[3]],[m[2]+g+2,b[1],b[2],b[3]],[m[0]-1,b[1],m[2]+1,m[1]-g-2],[m[0]-1,m[3]+g+2,m[2]+1,b[3]]])BLOCK[k](c,q.th)}
      else district(b,kind,q.th,1)});
    // countryside round about
    for(let n=[60,90,70][size];n--;){const x=ri(6,WS-7),z=ri(6,WS-7),e2=Math.hypot(x-mid,z-mid)/(span/2);if(e2>1.02&&!at(x,z)){const th=themes[0];thing(th,pick(TREES[th]),x,z,ri(0,2),0,4)}}
    return zone.length;
  }
  return{street,district,whole,block:BLOCK,rooms,taken};
}
