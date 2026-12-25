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
