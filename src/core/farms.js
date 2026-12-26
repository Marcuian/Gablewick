  // ---- farms that work. Machines are laid out along i, with the picking side towards the front
  function farmPiece(k,h){
    const {p,F,AX,s,x,y,z,o,r}=h,away=(a,b,c,id)=>{const q=REG[id];if(r&&q.p.axis&&q.p.axis!=='y')id=B(q.name,{...q.p,axis:AX(q.p.axis)});if(r&&q.p.facing&&DIRN.includes(q.p.facing))id=B(q.name,{...q.p,facing:DIRN[F(DIRN.indexOf(q.p.facing))]});p(a,b,c,id)},raw=(a,b,c,id)=>{const k0=SK;SK=0;away(a,b,c,id);SK=k0}; // raw: never recoloured
    const foot=(a,c,d,f,id)=>{for(let i=a;i<=d;i++)for(let j=c;j<=f;j++){const[X,Z]=spot(x,z,r,i,j);if(cellAt(X,y-1,Z))continue;over(X,y-1,Z,typeof id==='function'?id(i,j):id,o);down(X,y-2,Z,()=>B('cobblestone'),o)}},jit=(a,b,c)=>rnd(x+a,y+b,z+c,550);
    const PL=B('spruce_planks'),LG=log('spruce_log'),FE=B('spruce_fence'),lit=B('lantern',{hanging:'true'}),HOP=f=>B('hopper',{facing:f,enabled:'true'}),BIN=B('barrel',{facing:'up',open:'false'}),HAY=a=>B('hay_block',{axis:a});
    // a shed roof: rows of stairs from both long sides up to a ridge
    const gable=(x0,x1,z0,z1,q)=>{const n=(z1-z0+3)>>1;for(let e=0;e<n;e++)for(let i=x0-1;i<=x1+1;i++){const a=z0-1+e,b=z1+1-e;if(a===b)p(i,q+e,a,slab('dark_oak'));else{away(i,q+e,a,stairs('dark_oak',2));away(i,q+e,b,stairs('dark_oak',0))}if(i===x0||i===x1)for(let j=a+1;j<b;j++)p(i,q+e,j,PL)}};
    switch(k){
      case'pen':{const A=[4,6,9][s],C0=[3,4,6][s];
        for(let i=-A;i<=A;i++)for(let j=-C0;j<=C0;j++){const[X,Z]=spot(x,z,r,i,j),rim=Math.abs(i)===A||Math.abs(j)===C0;if(cellAt(X,y-1,Z)||wet(X,Z))continue;if(!rim)over(X,y-1,Z,B(jit(i,0,j)<.24?'coarse_dirt':'grass_block'),o);if(rim){p(i,0,j,FE);if((i+A)%4===0&&(j===-C0||j===C0)||Math.abs(i)===A&&(j+C0)%4===0&&jit(i,1,j)<.6)p(i,1,j,FE)}}
        raw(1,0,C0,B(GATEWOOD[h.th]+'_fence_gate',{facing:'south',in_wall:'false',open:'false',powered:'false'}));for(const i of[0,2]){p(i,1,C0,FE);p(i,2,C0,B('lantern',{hanging:'false'}))}
        const w=[1,2,3][s];for(let i=-w-1;i<=w+1;i++)for(let j=-C0+1;j<=-C0+2+(s>0);j++)away(i,3,j,j===-C0+1?B('dark_oak_planks'):slab('dark_oak'));for(let i=-w-1;i<=w+1;i++)for(let q=0;q<3;q++)if(Math.abs(i)===w+1)p(i,q,-C0+1,LG),p(i,q,-C0+2+(s>0),q<3?FE:0);else p(i,q,-C0+1,PL);
        away(-w,0,-C0+2,HAY('x'));p(w,0,-C0+2,HAY('y'));if(s)p(w,1,-C0+2,HAY('y'));p(0,2,-C0+2,lit);
        const t=[-A+2,C0-2];for(let e=0;e<2+s;e++){const[X,Z]=spot(x,z,r,t[0]+e,t[1]);if(!cellAt(X,y-1,Z)&&!wet(X,Z)&&ht(X,Z)===y){set(X,y-1,Z,B('water'),o);set(X,y-2,Z,B('stone'),o)}}break}
      case'coop':{ // hens stand on hoppers; whatever they lay runs to the chest
        const w=[1,2,3][s];foot(-w-1,-1,w+1,1,B('cobblestone'));for(let i=-w-1;i<=w+1;i++)for(let j=-1;j<=1;j++)for(let q=0;q<5;q++)p(i,q,j,0);
        for(let i=-w-1;i<=w+1;i++){for(const j of[-1,0,1])if(!(j===1&&Math.abs(i)<=w))p(i,0,j,B('cobblestone'));for(let q=1;q<4;q++){const e=Math.abs(i)===w+1;p(i,q,-1,e?LG:PL);if(e){p(i,q,0,PL);p(i,q,1,q<2?0:FE)}}}
        for(let i=-w;i<=w;i++){raw(i,1,0,HOP(i<w?'east':'south'));raw(i,2,1,B('iron_bars'));raw(i,3,1,B('iron_bars'));if(i<w)p(i,1,1,PL);p(i,4,0,i===-w?0:PL);p(i,4,-1,PL);p(i,4,1,PL);if(i<w)p(i,0,1,PL)}
        p(w,0,1,B('cobblestone'));raw(w,1,1,B('chest',{facing:'south',type:'single'}));for(const j of[-1,0,1])for(const e of[-w-1,w+1])p(e,4,j,PL);away(-w,4,0,B('spruce_trapdoor',{facing:'south',half:'top',open:'false'}));
        for(let i=-w-2;i<=w+2;i++){away(i,4,-2,stairs('dark_oak',2));away(i,4,2,stairs('dark_oak',0));away(i,5,-1,stairs('dark_oak',2));away(i,5,1,stairs('dark_oak',0));if(i!==-w)p(i,5,0,i<-w?slab('dark_oak'):slab('dark_oak'))}p(-w-1,3,2,0);for(const e of[-w-1,w+1])p(e,3,2,lit);
        p(-w-2,0,0,HAY('y'));if(s)away(w+2,0,0,HAY('x'));for(let q=1;q<5;q++)away(-w,q,-2,B('ladder',{facing:'north'}));away(-w,4,-2,B('ladder',{facing:'north'}));finds.add('Egg coop');break}
      case'canefarm':{ // an observer sees the cane grow, and a piston breaks it into the water
        const L=[4,7,7][s],two=s>1,c=i=>i-(L>>1),AN=B('polished_andesite'),GL=B('light_blue_stained_glass'),wall=(i,q)=>q===0?B('cobblestone'):(c(i)+20)%4===0?LG:PL,b0=two?-4:-1;foot(c(-1),b0,c(L+1),4,B('cobblestone'));
        for(let i=-1;i<=L+1;i++)for(let j=b0;j<=4;j++)for(let q=0;q<7;q++)p(c(i),q,j,0);
        for(let i=-1;i<=L+1;i++){const end0=i===-1||i===L+1,on=i>=0&&i<L;
          p(c(i),0,0,i===L?0:B('stone'));if(i>=0&&i<=L)raw(c(i),1,0,B('water',{level:String(i)}));if(end0)for(let q=1;q<6;q++)p(c(i),q,0,q===1&&i===L+1?0:PL);
          for(const e of two?[1,-1]:[1]){const f=e>0?'north':'south',b=e>0?'south':'north';
            p(c(i),0,e,B('stone'));raw(c(i),1,e,on?B('sand'):AN);if(on)raw(c(i),2,e,B('sugar_cane',{age:'0'}));else for(let q=2;q<6;q++)p(c(i),q,e,PL);
            for(const q of[0,1,2])p(c(i),q,2*e,PL);if(on){raw(c(i),3,2*e,B('piston',{extended:'false',facing:f}));raw(c(i),4,2*e,B('observer',{facing:f,powered:'false'}))}else for(const q of[3,4,5])p(c(i),q,2*e,PL);p(c(i),5,2*e,on?0:PL);
            for(const q of[0,1,2])p(c(i),q,3*e,PL);raw(c(i),3,3*e,on?AN:PL);if(!on)for(const q of[4,5])p(c(i),q,3*e,PL);for(let q=0;q<6;q++)p(c(i),q,4*e,q===4&&on&&i%2?GL:wall(i,q))}
          if(!two)for(let q=0;q<6;q++)p(c(i),q,-1,q===0?B('cobblestone'):q===1?PL:on?GL:LG);if(i%3===1){for(let j=b0+1;j<4;j++)p(c(i),6,j,log('spruce_log',AX('z')));p(c(i),5,0,lit)}}
        gable(c(-1),c(L+1),b0,4,6);
        for(const e of two?[1,-1]:[1]){const dust=[];for(let i=0;i<L;i++)dust.push([...(([a,b])=>[a,y+4,b])(spot(x,z,r,c(i),3*e))]);const k0=SK;SK=0;wiring(dust,[],o);SK=k0}
        raw(c(L),0,0,HOP('east'));raw(c(L+1),0,0,B('chest',{facing:'east',type:'single'}));raw(c(L+1),1,0,GL);for(const j of[b0,4])p(c(L+2),3,j,B('lantern',{hanging:'true'})),p(c(L+2),4,j,FE);finds.add('Sugar cane farm');break}
      case'smelter':{ // each furnace has a bin for ore on top, one for coal behind it, and they all empty into one chest
        const n=[2,3,5][s],c=i=>i-(n>>1),BR=B('bricks');foot(c(-1),-1,c(n),2,B('cobblestone'));for(let i=-1;i<=n;i++)for(let j=-1;j<=2;j++)for(let q=0;q<7;q++)p(c(i),q,j,0);
        for(let i=0;i<n;i++){p(c(i),0,0,B('cobblestone'));raw(c(i),1,0,HOP('east'));raw(c(i),2,0,B('furnace',{facing:'south',lit:'false'}));raw(c(i),3,0,HOP('down'));raw(c(i),4,0,BIN);raw(c(i),2,-1,HOP('south'));raw(c(i),3,-1,BIN);p(c(i),0,-1,BR);p(c(i),1,-1,BR);p(c(i),0,1,BR);p(c(i),1,1,slab('brick','top'))}
        p(c(n),0,0,B('cobblestone'));raw(c(n),1,0,B('chest',{facing:'south',type:'single'}));for(const j of[-1])for(let q=0;q<6;q++)p(c(n),q,j,q<5?LG:0);for(let q=0;q<6;q++){p(c(-1),q,0,q<5?BR:0);p(c(-1),q,-1,q<5?BR:0)}
        for(let q=0;q<5;q++){p(c(-1),q,2,q?FE:B('cobblestone'));p(c(n),q,2,q?FE:B('cobblestone'))}for(let i=-1;i<=n;i++)for(let j=-1;j<=2;j++)p(c(i),6,j,j===-1||j===2?slab('dark_oak'):B('dark_oak_planks'));for(let i=-1;i<=n;i++)if(i===-1||i===n)for(const j of[-1,0,1,2])p(c(i),5,j,B('dark_oak_planks'));
        for(let q=5;q<9+s;q++)p(c(-1),q,0,BR);p(c(-1),9+s,0,B('campfire',{facing:'north',lit:'true',signal_fire:'true'}));p(c(n-1),5,1,lit);if(n>2)p(c(0),5,1,lit);p(c(n),0,1,BIN);finds.add('Furnace house');break}
      case'sorter':{ // one slice for each kind of item: a filter hopper, and a comparator that opens the hopper under it when an item has come in
        const n=[4,6,9][s],c=i=>i-(n>>1),ST=B('stone_bricks'),REP=B('repeater',{delay:'1',facing:'north',locked:'false',powered:'false'}),CMP=B('comparator',{facing:'south',mode:'compare',powered:'false'}),TOR=B('redstone_wall_torch',{facing:'south',lit:'true'}),LOCK=B('hopper',{facing:'south',enabled:'false'}),cel=B('barrel',{facing:'south',open:'false'});foot(c(-1),-4,c(n+1),3,B('cobblestone'));
        for(let i=-1;i<=n+1;i++)for(let j=-4;j<=3;j++)for(let q=0;q<8;q++)p(c(i),q,j,0);const dust=[],D=(a,b,e)=>{const[X,Z]=spot(x,z,r,a,e);dust.push([X,y+b,Z])};
        for(let i=0;i<n;i++){const a=c(i);p(a,0,-3,ST);D(a,1,-3);raw(a,0,-2,REP);p(a,1,-2,ST);D(a,2,-2);p(a,0,-1,ST);p(a,1,-1,ST);raw(a,2,-1,CMP);raw(a,0,0,TOR);raw(a,1,0,LOCK);raw(a,2,0,HOP('north'));raw(a,3,0,HOP('east'));p(a,0,1,PL);raw(a,1,1,cel);p(a,4,0,i?slab('spruce'):0)}
        raw(c(0),4,0,B('chest',{facing:'south',type:'single'}));for(let q=0;q<3;q++)p(c(n),q,0,q?PL:LG);raw(c(n),3,0,B('chest',{facing:'south',type:'single'}));p(c(n),0,1,PL);p(c(n),1,1,B('lantern',{hanging:'false'}));
        const k0=SK;SK=0;wiring(dust,[],o);SK=k0;
        for(let i=-1;i<=n+1;i++){const e=i===-1||i===n+1;for(let q=0;q<6;q++)p(c(i),q,-4,q===0?B('cobblestone'):e||i%3===2&&q<5?LG:PL);if(e)for(let j=-3;j<=2;j++)for(let q=0;q<6;q++)if(j<1||j===2&&q<6)p(c(i),q,j,j===2?LG:q===0?B('cobblestone'):PL);if(!e)for(const j of[2])p(c(i),5,j,log('spruce_log',AX('x')))}
        for(const i of[1,n-1])p(c(i),4,2,lit);gable(c(-1),c(n+1),-4,2,6);away(c(0),0,2,stairs('spruce',0));break}
      case'wheatfarm':{ // a farmer sows, and a dispenser with a bucket of water washes the ripe wheat into hoppers
        const n=s+1,W=6*n,c=i=>i-(W>>1),CB=(i,j)=>B(jit(i,0,j)<.8?'cobblestone':'mossy_cobblestone'),DIS=B('dispenser',{facing:'south',triggered:'false'});foot(c(-1),-4,c(W+1),5,B('cobblestone'));
        for(let i=-1;i<=W+1;i++)for(let j=-4;j<=5;j++)for(let q=0;q<6;q++)p(c(i),q,j,0);
        for(let i=0;i<=W;i++)for(let j=-3;j<=4;j++){const a=c(i),rim=i%6===0||j===-3||j===4;if(rim){p(a,0,j,CB(i,j));if(i%6===0&&j>-3&&j<4)raw(a,-1,j,B('water'));if(j===-3||j===4||i===0||i===W)p(a,1,j,FE);continue}
          const u=i%6;if(j===-2)p(a,-1,j,PL);else if(j<3){raw(a,-1,j,B('farmland',{moisture:'7'}));raw(a,0,j,B('wheat',{age:'7'}))}else raw(a,-1,j,HOP(u<5?'east':'south'))}
        for(let e=0;e<n;e++){const m=c(e*6+3),h=c(e*6+5);raw(m,0,-3,DIS);p(m,1,-3,slab('stone_brick'));raw(m,0,-4,B('stone_button',{face:'wall',facing:'north',powered:'false'}));raw(h,0,4,B('light_blue_stained_glass'));raw(h,-1,4,B('chest',{facing:'south',type:'single'}));p(h,-1,5,0);p(h,-2,5,B('cobblestone'));away(h-1,-1,5,stairs('cobblestone',3));p(m,1,4,B('composter',{level:'0'}))}
        raw(c(W),1,0,B('spruce_fence_gate',{facing:'east',in_wall:'false',open:'false',powered:'false'}));away(c(W+1),0,0,stairs('cobblestone',3));if(n>1)for(let e=1;e<n;e++)for(const j of[-2,-1,1,2,3])p(c(e*6),1,j,0);
        for(const i of[0,W])for(const j of[-3,4]){for(let q=1;q<4;q++)p(c(i),q,j,LG);p(c(i),4,j,B('lantern',{hanging:'false'}))}for(let e=1;e<n;e++){p(c(e*6),2,-3,FE);p(c(e*6),3,-3,B('lantern',{hanging:'false'}));p(c(e*6),2,4,FE);p(c(e*6),3,4,B('lantern',{hanging:'false'}))}break}
      case'hiddenstairs':hiddenStairs(h,{away,raw,gable,foot,jit});break;
      case'carttower':cartTower(h,{away,raw,foot});break;
    }
  }
