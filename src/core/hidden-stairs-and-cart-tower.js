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
