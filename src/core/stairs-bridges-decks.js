  function buildStairs(it,o){
    if(linked(it))return; if(it.deck&&!byKey.has(it.deck))return;
    if(it.v===6)return buildHelix(it,o);if(it.v===7)return buildCorner(it,o);if(it.v===11)return buildLadder(it,o);if(it.v===12)return waterLift(it,o);
    const {x,z,Y,run,side,v}=it, st=v>=1&&v<=3, [ux,uz]=DV[run], [vx,vz]=DV[side];
    if(v===4)return buildSpiral(it,o);
    if(v===10){for(const e of[run,opp(run)])buildStairs({...it,v:5,plain:1,both:false,nocap:1,run:e,x:it.lx+DV[e][0]*2,z:it.lz+DV[e][1]*2},o);return}
    const mat=st?'spruce':'stone_brick', body=(a,b,c)=>st?B('spruce_planks'):mix(SB,a,b,c), rail=st?'spruce_fence':'cobblestone_wall', P0=(i,j)=>[x+ux*i+vx*j,z+uz*i+vz*j];
    const clear=(bx,by,bz)=>{for(let r=1;r<=3;r++)over(bx,by+r,bz,0,o)};
    const prop=(bx,by,bz)=>down(bx,by,bz,(a,b,c)=>st?log('spruce_log'):mix(SB,a,b,c),o);
    if(v===3){ // zigzag: two lanes with landings, for tall walls
      const w=it.w,J=2*w+1,F=5; let cur=Y,dir=1,go=true;
      const flat=(i0,i1,j0,j1,by,capI)=>{for(let i=Math.min(i0,i1);i<=Math.max(i0,i1);i++)for(let j=j0;j<=j1;j++){const[a,b]=P0(i,j);if(cellAt(a,by,b))continue;over(a,by,b,body(),o);clear(a,by,b);if(j===J||i===capI)over(a,by+1,b,B(rail),o);if((j===J&&(i===i0||i===capI))||(j===j0&&i===capI))prop(a,by-1,b)}};
      flat(-3,-1,0,w,Y,-3);{const[a,b]=P0(-1,w),[c,d]=P0(-2,w);over(a,Y+1,b,B(rail),o);over(c,Y+1,d,B(rail),o);const[e,f]=P0(-3,w);prop(e,Y-1,f)}
      for(let f=0;f<24&&go;f++){
        const j0=dir>0?0:w+1;
        for(let s=0;s<F;s++){
          const i=dir>0?s:F-1-s,[cx,cz]=P0(i,j0); if(cur<standAt(cx,cz)){go=false;break}
          for(let j=j0;j<j0+w;j++){const[a,b]=P0(i,j);over(a,cur,b,stairs(mat,dir>0?opp(run):run),o);clear(a,cur,b);if(cur>standAt(a,b))add(a,cur-1,b,stairs(mat,dir>0?run:opp(run),'top'),o)}
          for(const j of dir>0?[w]:[w,J]){const[a,b]=P0(i,j);over(a,cur,b,body(),o);over(a,cur+1,b,B(rail),o);if(j===J&&s%4===0)prop(a,cur-1,b)}
          cur--;
        }
        if(!go)break; const[lx,lz]=P0(dir>0?F:-1,w); if(cur<standAt(lx,lz)){go=false;break}
        if(dir>0)flat(F,F+w-1+(w<2?1:0),0,J,cur,F+w-1+(w<2?1:0));else flat(-1,-w-(w<2?1:0),0,J,cur,-w-(w<2?1:0));
        dir=-dir;
      }
      return;
    }
    // straight flights
    const total=Y-standAt(...P0(0,it.both?0:it.j0)), rest=v===5&&total>=5?total>>1:-1; let cur=Y,steps=0;
    const col=(i,by,kind)=>{
      for(let j=it.j0;j<=it.j1;j++){
        const[bx,bz]=P0(i,j),edge=j===it.j1||(it.both&&j===it.j0); if(cellAt(bx,by,bz))continue;
        over(bx,by,bz,kind||edge?body(bx,by,bz):stairs(mat,opp(run)),o); clear(bx,by,bz);
        const cap=i===-it.land&&!it.both&&!it.nocap;
        if(edge||cap){const post=v===5&&edge&&((i+30)%3===0);over(bx,by+1,bz,post?mix(SB,bx,by+5,bz):B(rail),o);if(post)over(bx,by+2,bz,(i+30)%6===0?B('lantern',{hanging:'false'}):B('cobblestone_wall'),o)}
        if(!st&&(v===5||by-standAt(bx,bz)<9))down(bx,by-1,bz,(a,b,c)=>mix(SB,a,b,c),o);
        else{if(!kind&&by>standAt(bx,bz)&&!edge)add(bx,by-1,bz,stairs(mat,run,'top'),o);if((i+30)%4===0&&(st?edge:true))prop(bx,by-1,bz)}
        if(v===2){ // a tiled roof that follows the slope
          if(edge&&(i+30)%3===0){over(bx,by+2,bz,B('dark_oak_fence'),o);over(bx,by+3,bz,B('dark_oak_fence'),o)}
          if(!cellAt(bx,by+4,bz))over(bx,by+4,bz,kind?slab('dark_oak'):stairs(worn('dark_oak',bx,by,bz),opp(run)),o);
        }
      }
      if(v===2)for(const j of it.both?[it.j0-1,it.j1+1]:[it.j1+1]){const[a,b]=P0(i,j);if(!cellAt(a,by+4,b))add(a,by+4,b,kind?slab('spruce'):stairs('spruce',opp(run)),o)}
    };
    for(let i=-it.land;i<0;i++)col(i,Y,1);
    for(let i=0;i<90;i++){
      const[cx,cz]=P0(i,it.both?0:it.j0),g=standAt(cx,cz);
      if(cur<g){if(wet(cx,cz)&&!surf.has(cx+','+cz)&&cur===g-1)col(i,cur,0); // the last step dips into the water
        for(let j=it.j0;j<=it.j1;j++){const[a,b]=P0(i,j);for(let r=0;r<3;r++)over(a,g+r,b,0,o)}break}
      if(steps===rest&&rest>0){for(let k=0;k<3;k++)col(i+k,cur,1);i+=2;steps++;continue}
      col(i,cur,0);cur--;steps++;
    }
  }
  function buildSpiral(it,o){ // a stair turret standing against the wall
    const {x,z,Y,side:d}=it, [ux,uz]=DV[d], [vx,vz]=DV[cw(d)], Q=(u,v)=>[x+ux*u+vx*v,z+uz*u+vz*v], b=standAt(x,z), dv=cw(d);
    const ring=[[-1,0],[-1,1],[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1]];
    for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++){
      const a=Math.abs(u),c=Math.abs(v),[bx,bz]=Q(u,v); if(a===2&&c===2)continue; const wall=a===2||c===2;
      down(bx,b-1,bz,(p,q,r)=>mix(SB,p,q,r),o); if(!cellAt(bx,b-1,bz)&&(wall||wet(x,z)))over(bx,b-1,bz,B('stone_bricks'),o);
      for(let y=b;y<=Y+4;y++)over(bx,y,bz,wall?((!u||!v)&&(y-b)%4===2&&y<Y-1&&u!==-2?B('iron_bars'):mix(SB,bx,y,bz)):!u&&!v?mix(SB,bx,y+3,bz):0,o);
    }
    let k=1; over(...Q(-1,0).toSpliced(1,0,Y),B('stone_bricks'),o);
    for(;Y-k+1>=b;k++){const p=ring[k%8],q=ring[(k-1)%8],[bx,bz]=Q(...p),du=q[0]-p[0],f=du?(du>0?d:opp(d)):(q[1]>p[1]?dv:opp(dv));over(bx,Y-k+1,bz,stairs('stone_brick',f),o)}
    for(let y=1;y<3;y++){const[a,c]=Q(-2,0);over(a,Y+y,c,0,o)}
    for(let e=k;e<k+4;e++){const p=ring[e%8];if(p[0]&&p[1]||p[0]<0)continue;const[a,c]=Q(p[0]*2,p[1]*2),[a3,c3]=Q(p[0]*3,p[1]*3);for(const y of[0,1])over(a,b+y,c,0,o);for(const y of[0,1,2])over(a3,b+y,c3,y===2?B('lantern',{hanging:'true'}):0,o);over(a3,b+3,c3,stairs('stone_brick',p[0]?opp(d):p[1]>0?opp(dv):dv),o);break}
    {const[a,c]=Q(0,-1),[e,f]=Q(0,1);over(a,Y+4,c,B('dark_oak_planks'),o);over(a,Y+3,c,B('lantern',{hanging:'true'}),o)}
    for(let r=3;r>=0;r--)for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++){
      if(Math.max(Math.abs(u),Math.abs(v))!==r||(r===3&&Math.abs(u)===3&&Math.abs(v)===3))continue;const[a,c]=Q(u,v);
      for(const q of[0,1]){const y=Y+5+(3-r)*2+q-(r===3?1:0);if(r===3&&!q)continue;over(a,y,c,r&&q?stairs(worn('dark_oak',a,y,c),Math.abs(u)===r?(u<0?d:opp(d)):(v<0?dv:opp(dv))):B('dark_oak_planks'),o)}
    }
    for(const q of[13,14])over(x,Y+q,z,B('dark_oak_fence'),o);
  }
  function linked(it){return(it.doors||[]).some(e=>!byKey.has(e.k))||(it.decks||[]).some(k=>!byKey.has(k))||(it.needs||[]).some(i=>!town.items.some(j=>j.id===i))}
  function cutwater(bx,bz,out,o){ // a pointed footing that parts the current
    const h=ht(bx,bz);if(!wet(bx,bz))return;over(bx,h-1,bz,B('stone_bricks'),o);over(bx,h,bz,stairs('stone_brick',opp(out)),o);
  }
  function buildBridge(it,o){
    const {x,z,d,n,hw,v}=it, prof=bridgeProfile(it); if(!prof||linked(it))return;
    const timber=[1,2,3,4,6].includes(v), [ux,uz]=DV[d], ax=cw(d), [vx,vz]=DV[ax], mat=timber?'spruce':'stone_brick', c=(n-1)/2, peak=Math.max(...prof.map(p=>p.by)), g0=it.g0||it.y0<0, g1=it.g1||it.y1<0;
    const Q=(i,j)=>[x+ux*i+vx*j,z+uz*i+vz*j], hump=g0&&g1&&it.y0===it.y1&&v!==3&&v!==6&&prof.some(p=>p.st), spans=Math.max(1,Math.round(n/9)), sl=n/spans, base=it.y0+1;
    const flats=prof.map((p,i)=>p.st?-1:i).filter(i=>i>=0), joins=(bx,bz,by)=>surf.get(bx+','+bz)===by, road=(bx,bz)=>{const t=town.paths.get(bx+','+bz);return t&&t!==4};
    // drawbridge: which part lifts
    const L=v===4?Math.max(2,Math.min([4,5,6][it.s],flats.length-3)):0, leaf=v===4?flats[Math.max(1,(flats.length-L)>>1)]:-1, up=v===4&&it.open;
    const gates=v===5&&flats.length>4?(flats.length>=13?[flats[1],flats[flats.length-3]]:[flats[(flats.length>>1)-1]]):[];
    for(let i=0;i<n;i++){
      const {by,st,half}=prof[i], lifted=up&&i>=leaf&&i<leaf+L;
      for(let j=-hw;j<=hw;j++){
        const[bx,bz]=Q(i,j),edge=Math.abs(j)===hw,body=r=>timber?B(edge?'dark_oak_planks':'spruce_planks'):v===9?B(RUIN.find(m=>rnd(bx,r,bz,9)<=m[0])[1]):mix(SB,bx,r+3+ht(bx,bz),bz), deck=joins(bx,bz,by);
        for(let r=1;r<=3;r++)over(bx,by+r,bz,0,o);
        if(lifted)continue; if(deck)continue;
        if(v===3){ // rope bridge
          if(st){over(bx,by,bz,edge?B('dark_oak_planks'):stairs('spruce',st>0?d:opp(d)),o);if(edge)over(bx,by+1,bz,B('spruce_fence'),o);if(by>standAt(bx,bz))down(bx,by-1,bz,()=>B('spruce_planks'),o);continue}
          over(bx,by,bz,edge?B('spruce_fence'):slab((i*7+j*3+99)%11===0?'dark_oak':'spruce',half?'bottom':'top'),o);if(edge)over(bx,by+1,bz,B('spruce_fence'),o);
          if(edge&&(i===0||i===n-1||prof[i-1]?.st||prof[i+1]?.st)){for(let r=0;r<4;r++)over(bx,by+r,bz,log('dark_oak_log'),o);over(bx,by+4,bz,B('lantern',{hanging:'false'}),o);down(bx,by-1,bz,()=>log('dark_oak_log'),o)}
          continue;
        }
        if(v===6){ // plank walk: low, no rails
          over(bx,by,bz,st&&!half?stairs('spruce',st>0?d:opp(d)):slab((i+j*2+99)%7===0?'dark_oak':'spruce',half?'bottom':'top'),o);
          if(edge&&i%4===1){down(bx,by-1,bz,()=>log('spruce_log'),o);const[a,b]=Q(i,j+Math.sign(j));if(!cellAt(a,by,b)&&!road(a,b))down(a,by+1,b,()=>log('spruce_log'),o)}
          continue;
        }
        over(bx,by,bz,st&&!edge?stairs(mat,st>0?d:opp(d)):body(by),o);
        if(st&&by>standAt(bx,bz)&&!edge)over(bx,by-1,bz,timber?stairs(mat,st>0?opp(d):d,'top'):body(by-1),o);
        if(edge){
          const lamp=i%6===3||(n<7&&i===n>>1), postRow=i%4===0||i===n-1;
          if(v===5){over(bx,by+1,bz,body(by+5),o);if(i&1)over(bx,by+2,bz,body(by+6),o)}
          else if(v>=7){parapet(v,bx,by,bz,i,o)}
          else{
            over(bx,by+1,bz,timber?B(v===2&&postRow?'dark_oak_fence':'spruce_fence'):lamp||i%3===0?mix(SB,bx,by+5+ht(bx,bz),bz):B('cobblestone_wall'),o);
            if(v!==2&&lamp){if(timber)over(bx,by+2,bz,B('spruce_fence'),o);over(bx,by+(timber?3:2),bz,B('lantern',{hanging:'false'}),o)}
            if(v===2&&postRow)for(const r of[2,3])over(bx,by+r,bz,B('dark_oak_fence'),o);
          }
        }
        // what holds it up
        const foot=ht(bx,bz), out=j<0?opp(ax):ax;
        if(!timber&&hump){for(let r=by-1;r>=foot-(wet(bx,bz)?2:0);r--){const a=(i-c)/Math.max(1,c-1.5),b=(r-base+.6)/Math.max(.8,peak-base-.4);if(r<base?Math.abs(a)>1:a*a+b*b>1){over(bx,r,bz,body(r),o);if(edge&&r===foot&&wet(bx,bz)&&Math.abs(a)<1.35){const[p,q]=Q(i,j+Math.sign(j));cutwater(p,q,out,o)}}}}
        else if(!timber){
          const s=Math.min(spans-1,Math.floor(i/sl)),t=(i+.5-s*sl)/sl*2-1,drop=Math.round(3.4*(1-Math.sqrt(Math.max(0,1-t*t))));
          for(let r=1;r<=drop&&by-r>=foot;r++)add(bx,by-r,bz,body(by-r),o);
          const pier=(s>0&&Math.floor(s*sl)===i)||(s<spans-1&&Math.floor((s+1)*sl)-1===i);
          if(pier&&!road(bx,bz)){down(bx,by-1,bz,(a,r)=>body(r),o);if(edge){const[p,q]=Q(i,j+Math.sign(j));cutwater(p,q,out,o)}} // roads underneath stay open
          if(!j&&!pier&&Math.abs(t)<.13&&by-foot>4&&!cellAt(bx,by-1,bz))add(bx,by-1,bz,B('lantern',{hanging:'true'}),o);
        }else if(edge&&i>0&&i<n-1&&(i%5===2||(v===4&&(i===leaf-1||i===leaf+L)))&&by>foot&&!road(bx,bz)&&!(i>=leaf&&i<leaf+L)){
          down(bx,by-1,bz,()=>log('spruce_log'),o);
          for(const s of[-1,1]){const p=prof[i+s];if(p&&p.by===by)add(bx+ux*s,by-1,bz+uz*s,stairs('dark_oak',s>0?opp(d):d,'top'),o)}
        }
      }
      if(v===2)for(let j=-hw-1;j<=hw+1;j++){const[bx,bz]=Q(i,j),r=by+3+(hw+1-Math.abs(j)),e=i===0||i===n-1?'spruce':'dark_oak';over(bx,r,bz,j===0?slab(e):stairs(worn(e,bx,r,bz),j<0?ax:opp(ax)),o)}
    }
    if(v===8)for(let i=2;i<n-2;i++)if(i%12<6)for(let j=-hw;j<=hw;j++)if(Math.abs(j)>hw-2&&j){const[a,b]=Q(i,j),y=Math.max(prof[i].by,prof[Math.floor(i/12)*12+3<n?Math.floor(i/12)*12+3:i].by)+3;drape(a,y,b,Math.floor(i/12)&1?'blue_wool':'red_wool',i&1,Math.abs(j)===hw,o)}
    if(v===4){ // the frame that lifts the leaf
      const i=leaf-1,by=prof[Math.max(0,i)].by;
      for(const j of[-hw,hw]){const[a,b]=Q(i,j);for(let r=1;r<=5;r++)over(a,by+r,b,log('dark_oak_log'),o);for(let k=1;k<=(up?1:Math.min(4,L-1));k++){const[e,f]=Q(i+k,j);over(e,by+5-k+(up?1:0),f,B('iron_bars'),o)}const[e,f]=Q(i-1,j);add(e,by+4,f,stairs('dark_oak',d),o)}
      for(let j=-hw;j<=hw;j++){const[a,b]=Q(i,j);over(a,by+6,b,j===-hw||j===hw?B('dark_oak_planks'):slab('dark_oak'),o);if(!j)over(a,by+5,b,B('dark_oak_planks'),o);if(up)for(let r=0;r<L;r++){const[e,f]=Q(leaf,j);over(e,by+1+r,f,B((r===0||r===L-1||Math.abs(j)===hw)?'dark_oak_planks':'spruce_planks'),o)}}
    }
    for(const g of gates)for(const i of[g,g+1]){
      const by=prof[i].by;
      for(let j=-hw-1;j<=hw+1;j++){const[bx,bz]=Q(i,j),side=Math.abs(j)>=hw;
        for(let r=side?1:4;r<=6;r++)over(bx,by+r,bz,mix(SB,bx,by+r+4,bz),o);if((i+j)&1)over(bx,by+7,bz,B('stone_bricks'),o);
        if(Math.abs(j)===hw+1){over(bx,by,bz,B('stone_bricks'),o);for(let r=1;r<3;r++)add(bx,by-r,bz,r===1?B('stone_bricks'):stairs('stone_brick',j<0?ax:opp(ax),'top'),o)}
        if(Math.abs(j)===hw-1&&hw>1)over(bx,by+3,bz,stairs('stone_brick',j<0?opp(ax):ax,'top'),o);if(!j)over(bx,by+3,bz,i===g&&[-2,-1,1,2].every(k=>!prof[i+k]?.st)?B('lantern',{hanging:'true'}):0,o)}
    }
    // the road runs up to the bridge, and the way on and off is kept clear
    for(const[e,s,g,y]of[[-1,-1,g0,it.y0],[n,1,g1,it.y1]])if(g)for(let j=1-hw;j<hw;j++)for(let k=0;k<3;k++){
      const[a,b]=Q(e+s*k,j),h=ht(a,b);if(!inWorld(a,b)||cellAt(a,h-1,b)||surf.has(a+','+b))continue;
      if(!k)for(let r=0;r<3;r++)over(a,Math.max(h,y+1)+r,b,0,o);
      if(!wet(a,b)&&!road(a,b)&&h===y+1&&(k<2||rnd(a,1,b,60)<.6))set(a,h-1,b,B(timber?(rnd(a,2,b,60)<.6?'coarse_dirt':'gravel'):(rnd(a,2,b,60)<.6?'cobblestone':'gravel')),GR);
    }
  }
  function buildBoat(x,y,z,r,s,o){
    const [ux,uz]=DV[r&1?1:2],[vx,vz]=DV[r&1?2:1],L=[1,2,3][s],w=s>1?1:0,fu=r&1?1:2,fv=r&1?2:1;
    const free=(a,b)=>!cellAt(a,y,b)&&(!get(a,y,b)||kindAt(a,y,b)==='lily_pad'||kindAt(a,y,b)==='plant'),pt=(i,j)=>[x+ux*i+vx*j,z+uz*i+vz*j];
    for(let i=-L-1;i<=L+1;i++)for(let j=-w-1;j<=w+1;j++)if((Math.abs(i)<=L||Math.abs(j)<=w)&&!free(...pt(i,j)))return false;
    for(let i=-L-1;i<=L+1;i++)for(let j=-w-1;j<=w+1;j++){const[a,b]=pt(i,j),end=Math.abs(i)===L+1,sd=Math.abs(j)===w+1;if(end&&sd)continue;
      over(a,y,b,end?stairs('spruce',i<0?opp(fu):fu):sd?B('spruce_trapdoor',{facing:DIRN[j<0?opp(fv):fv],half:'bottom',open:'true'}):slab('dark_oak'),o)}
    if(s){for(let q=0;q<=2+s*2;q++)over(x,y+q,z,q?B('spruce_fence'):B('dark_oak_planks'),o);for(let q=2;q<2+s*2;q++)for(let i=1;i<=L-(q-2>>1);i++){const[a,b]=pt(i,0);over(a,y+q,b,B(q&1?'white_wool':'red_wool'),o)}}
    const[a,b]=pt(-L,0);over(a,y+1,b,B(s?'barrel':'lantern',s?{facing:'up',open:'false'}:{hanging:'false'}),o);if(!s)over(a,y,b,B('spruce_planks'),o);
    return true;
  }
  function buildDeck(it,o){
    if((it.doors||[]).some(e=>!byKey.has(e.k)))return; const {x0,z0,x1,z1,y,v,s}=it, quay=v===2||v===5, round=v===4,cx0=(x0+x1)/2,cz0=(z0+z1)/2,rx=(x1-x0)/2+.35,rz=(z1-z0)/2+.35,inR=(x,z)=>x>=x0&&x<=x1&&z>=z0&&z<=z1&&(!round||Math.hypot((x-cx0)/rx,(z-cz0)/rz)<=1||DV.some(([a,b])=>cellAt(x+a,y+1,z+b)));
    const others=decks.filter(t=>t!==it), joined=(x,z)=>others.some(t=>t.y===y&&deckHas(t,x,z)), below=(x,z)=>others.reduce((m,t)=>t.y<y&&t.y>m&&deckHas(t,x,z)?t.y:m,-99), above=(x,z)=>others.some(t=>t.y>y&&t.y<y+4&&deckHas(t,x,z)), mine=(x,z)=>!others.some(t=>t.y===y&&t.id<it.id&&deckHas(t,x,z)), has=(x,z)=>inR(x,z)&&mine(x,z)&&!above(x,z)&&!cellAt(x,y,z)&&!cellAt(x,y+1,z)&&ht(x,z)<=y+3;
    const big=x1-x0>3&&z1-z0>3;
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
      if(!has(x,z))continue; const e=!DV.every(([a,b])=>inR(x+a,z+b)||joined(x+a,z+b));
      over(x,y,z,quay?(e?B('stone_bricks'):mix(COB,x,y+4+ht(x,z),z)):v===3?slab('spruce'):B(e&&big?'dark_oak_planks':rnd(x>>2,y,z,61)<.12?'dark_oak_planks':'spruce_planks'),o);
      for(let r=1;r<=3;r++)over(x,y+r,z,0,o);surf.set(x+','+z,y);
      if(quay)down(x,y-1,z,(a,b,c)=>mix(SB,a,b,c),o);
      else if(v===3){if((x+z)%3===0&&wet(x,z))over(x,y-1,z,B('barrel',{facing:'up',open:'false'}),o)}
      else{
        // close to a house wall a raised deck is carried on brackets; further out it stands on posts
        let wall=-1,near=9;for(let q=0;q<4;q++)for(let k=1;k<4;k++)if(cellAt(x+DV[q][0]*k,y-1,z+DV[q][1]*k)){if(k<near){near=k;wall=q}break}
        const high=y-ht(x,z)>3,px=(x-x0)%4===0||x===x1,pz=(z-z0)%4===0||z===z1;
        if(high&&near===1&&((wall&1?z:x)%3===0)){add(x,y-1,z,log('spruce_log',wall&1?'x':'z'),o);add(x,y-2,z,stairs('spruce',wall,'top'),o)}
        else if(high&&near===2&&((wall&1?z:x)%3===0))add(x,y-1,z,stairs('spruce',wall,'top'),o);
        else if(round?e&&(x+z)%4===0||(x===Math.round(cx0)&&z===Math.round(cz0)):px&&pz&&!(high&&near<4))down(x,y-1,z,()=>log('spruce_log'),o);
      }
    }
    if(v===5&&big)for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){ // garden terrace: planted corners and a tree
      if(!has(x,z))continue;const a=Math.min(x-x0,x1-x),b=Math.min(z-z0,z1-z),h=rnd(x,y,z,100);if(a+b<=2&&a<2&&b<2&&!DV.some(([p,q])=>cellAt(x+p,y+1,z+q))){over(x,y+1,z,B('grass_block'),o);over(x,y+2,z,a+b===0&&s?LEAF():B(PLANTS[Math.floor(h*6)]),o)}
    }
    if(v===6&&big){ // fishing dock: drying racks and nets
      const along=x1-x0>=z1-z0,c=along?z0+1:x0+1;for(let a=(along?x0:z0)+1;a<=(along?x1:z1)-1;a++){const x=along?a:c,z=along?c:a;if(!has(x,z)||DV.some(([p,q])=>cellAt(x+p,y+1,z+q)))continue;const k=(a-(along?x0:z0)-1)%4;if(k===0)for(const r of[1,2,3])over(x,y+r,z,B('spruce_fence'),o);else if(k<3){over(x,y+3,z,B('spruce_fence'),o);over(x,y+2,z,B('iron_bars'),o)}}
      const X=x1-1,Z=z1-1;if(has(X,Z)){over(X,y+1,Z,B('barrel',{facing:'up',open:'false'}),o);over(X-1,y+1,Z,B('barrel',{facing:'up',open:'false'}),o);over(X,y+2,Z,B('barrel',{facing:'north',open:'false'}),o)}
    }
    if(round){for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)if(inR(x,z)&&has(x,z))for(let d=0;d<4;d++){const X=x+DV[d][0],Z=z+DV[d][1];if(inR(X,Z)||cellAt(X,y,Z)||joined(X,Z)||above(X,Z))continue;const lo=below(X,Z),dry=lo>-99||!wet(X,Z),drop=lo>-99?y-lo:y+1-ht(X,Z);if(dry&&drop===1)add(X,y,Z,stairs('spruce',opp(d)),o);else if((!dry||drop>1)&&!(X===Math.round(cx0)||Z===Math.round(cz0)))over(x,y+1,z,B('spruce_fence'),o)}
      if(s){const X=Math.round(cx0),Z=Math.round(cz0);if(has(X,Z)){for(let q=1;q<=4;q++)over(X,y+q,Z,B('dark_oak_fence'),o);for(const[a,b]of DV){over(X+a,y+4,Z+b,B('dark_oak_fence'),o);over(X+a,y+3,Z+b,B('lantern',{hanging:'true'}),o)}}}}
    let ladder=round; const runs=[];
    for(let d=0;d<4;d++){
      const len=d&1?z1-z0+1:x1-x0+1; let run=0;
      for(let a=0;a<=len;a++){
        const x=d===1?x1:d===3?x0:x0+a, z=d===2?z1:d===0?z0:z0+a, X=x+DV[d][0], Z=z+DV[d][1], lo=below(X,Z), w=a<len&&has(x,z)&&wet(X,Z)&&!cellAt(X,y,Z)&&!joined(X,Z)&&lo<-9&&!above(X,Z);
        if(w&&[1,2,3].every(k=>wet(x+DV[d][0]*k,z+DV[d][1]*k)&&!cellAt(x+DV[d][0]*k,y,z+DV[d][1]*k)&&!joined(x+DV[d][0]*k,z+DV[d][1]*k)&&below(x+DV[d][0]*k,z+DV[d][1]*k)<-9&&!above(x+DV[d][0]*k,z+DV[d][1]*k)))run++;else{if(run>4)runs.push({d,end:a-1,run});run=0}
        if(round||a===len||!has(x,z)||cellAt(X,y,Z)||joined(X,Z)||above(X,Z)||!inWorld(X,Z))continue; const h=ht(X,Z), drop=lo>-99?y-lo:y+1-h, rail=()=>over(x,y+1,z,B(quay?'cobblestone_wall':'spruce_fence'),o);
        if(!w){if(drop===1)add(X,y,Z,stairs(quay?'stone_brick':'spruce',opp(d)),o);else if(drop>1)rail();continue}
        if(v===1||drop>2){if(!(a===len>>1&&!ladder))rail()}
        if(a===len>>1&&!ladder&&drop<8){ladder=true;if(v===3)over(x,y,z,B('spruce_planks'),o);for(let q=y;q>=h;q--){if(q<y)over(x,q,z,quay?B('stone_bricks'):log('spruce_log'),o);add(X,q,Z,B('ladder',{facing:DIRN[d]}),o)}}
        else if(a%4===(len>6?1:0)&&v!==1&&drop<=2){if(quay)over(x,y+1,z,B('cobblestone_wall'),o);else{down(X,y+1,Z,()=>log('spruce_log'),o);if(a%8<4)add(X,y+2,Z,B('lantern',{hanging:'false'}),o)}}
      }
    }
    // boats tie up along open water
    if(y-ht(x0,z0)<3)moor.push(()=>{skin(it.th);let c=0;runs.sort((a,b)=>b.run-a.run);for(const r of runs)for(let k=0;k<Math.floor(r.run/9)+1&&c<=s;k++){
      const bl=Math.min(s,r.run>=9?2:1), a=r.end-Math.floor(r.run/2)+(r.run>=18?(k?5:-5):r.run>8?2:0), x=r.d===1?x1:r.d===3?x0:x0+a, z=r.d===2?z1:r.d===0?z0:z0+a, off=bl>1?4:3, bx=x+DV[r.d][0]*off, bz=z+DV[r.d][1]*off;
      if(wet(bx,bz)&&buildBoat(bx,ht(bx,bz),bz,r.d&1?0:1,bl,o))c++}});
    if(big&&!(it.doors||[]).length){ // cargo, and a crane on a stone quay
      if(v>3)return;const r=runs[0], bar=B('barrel',{facing:'up',open:'false'}); const cx=rnd(x0,1,z0,62)<.5?x0+1:x1-1,cz=rnd(x0,2,z0,62)<.5?z0+1:z1-1;
      if(has(cx,cz)&&wet(x0,z0)|wet(x1,z1)|wet(x0,z1)|wet(x1,z0)){over(cx,y+1,cz,bar,o);if(s)over(cx,y+2,cz,B('barrel',{facing:'north',open:'false'}),o)}
      if(quay&&r&&s){const a=Math.max(1,r.end-r.run+2),x=r.d===1?x1-1:r.d===3?x0+1:x0+a,z=r.d===2?z1-1:r.d===0?z0+1:z0+a,[dx,dz]=DV[r.d];if(has(x,z)){for(let q=1;q<=5;q++)over(x,y+q,z,log('dark_oak_log'),o);for(let k=1;k<=4;k++)over(x+dx*k,y+5,z+dz*k,B('dark_oak_fence'),o);over(x+dx,y+4,z+dz,stairs('dark_oak',opp(r.d),'top'),o);for(const q of[4,3])over(x+dx*4,y+q,z+dz*4,B('iron_bars'),o);over(x+dx*4,y+2,z+dz*4,B('hay_block',{axis:'y'}),o)}}
    }
  }
  // canopies: worked out together, so that neighbours join up and turn corners
  function buildCanopy(it,o){
    const {v,s}=it, cloth=CLOTH[v], post=(x,y,z,m)=>down(x,y,z,()=>B(m||(v===2||v===5?'dark_oak_fence':'spruce_fence')),o), wool=(x,z)=>B((x+z)&1?cloth:'white_wool');
    if(it.k){
      const q=byKey.get(it.k),d=it.d; if(!q||linked(it))return; const D=[2,3,4][s],S=q.S,by=q.Y+3, M=q.M, span=wallSpan(q,d,D);
      if(at(q,d,M,1).concat().length&&(cellAt(at(q,d,M,1)[0],by,at(q,d,M,1)[1])||ht(...at(q,d,M,1))>=by-1))return;
      const mid=at(q,d,M,D),air=by-standAt(...mid)>8, has=(x,z)=>awnings.has(x+','+z+','+by)||roofs.at(x,z)===by;
      for(const[x,z,a,k]of span){
        if(cellAt(x,by,z)||ht(x,z)>=by)continue; const put=id=>{if(k>1||kindAt(x,by,z)!=='cube')over(x,by,z,id,o)}, u=d&1?z:x;
        for(const r of[1,2])if(k>1&&k<D&&['fence','lantern'].includes(kindAt(x,by-r,z)))over(x,by-r,z,0,o);
        if(cloth)drape(x,by,z,cloth,u&1,k===D||!has(x+(d&1?0:1),z+(d&1?1:0))&&!cellAt(x+(d&1?0:1),by,z+(d&1?1:0))||!has(x-(d&1?0:1),z-(d&1?1:0))&&!cellAt(x-(d&1?0:1),by,z-(d&1?1:0)),o);
        else if(v===2)put(slab(worn('dark_oak',x,by,z),k<=D/2?'top':'bottom'));
        else if(v===5){put(k===D?slab('spruce','top'):B('hay_block',{axis:d&1?'x':'z'}))}
        else if(v===6){put(k===1||k===D||((d&1?z:x)&3)===0?B('dark_oak_fence'):0);if(k<D&&((x+z)&3)===0&&get(x,by,z))add(x,by-1,z,B('lantern',{hanging:'true'}),o)}
        else{put(u%2===0||k===D?slab('spruce','top'):rnd(x,by,z,63)<.6?LEAF():0);if(rnd(x,by+1,z,63)<.45)add(x,by+1,z,LEAF(),o);if(k===D&&rnd(x,by-1,z,64)<.3)add(x,by-1,z,LEAF(),o)}
        // posts only where the canopy really ends, never between neighbours or against a wall
        const ends=DV.filter(([p,r])=>!has(x+p,z+r)&&!cellAt(x+p,by,z+r)).length, corner=k===D&&(ends>1||(S>8&&a===M+2));
        if(corner&&!air&&!DV.some(([p,r])=>cellAt(x+p,by-1,z+r)))post(x,by-1,z);
        if(air&&k===1&&(a===0||a===S-1))add(x,by-1,z,stairs('spruce',opp(d),'top'),o);
        if(k===1&&(a===1||a===S-2)&&v!==6)add(x,by-1,z,B('lantern',{hanging:'true'}),o);
      }
      // the wall underneath joins in: a woodpile and bench under shingles, sacks under thatch
      const p=(a,k,r,id)=>{const[x,z]=at(q,d,a,k),h=standAt(x,z);if(h===q.Y||h===q.Y+1)add(x,h+r,z,id,o)}, dr=doors.has(q.o*4+d)||forced.has(q.o*4+d);
      if(v===2&&!air){for(const a of S>5?[1,2]:[1])p(a,1,0,stairs('spruce',opp(d)));for(const r of[0,1])p(S-2,1,r,log('spruce_log',d&1?'x':'z'))}
      if(v===5&&!air){p(1,1,0,B('hay_block',{axis:'y'}));p(1,1,1,B('barrel',{facing:'up',open:'false'}))}
      if(cloth&&!air&&!dr&&D>2){const e=D-1;for(const a of S>5?[1,S-2]:[1])p(a,e,0,B('barrel',{facing:'up',open:'false'}));p(1,e,1,B('potted_poppy'))}
      return;
    }
    const {x0,z0,x1,z1,y}=it,h=[3,4,5][s],W=x1-x0,D=z1-z0,top=y+h;
    // does one side lean on a house? then the roof climbs towards that wall
    let lean=-1,most=.5;for(let d=0;d<4;d++){const n=d&1?D+1:W+1;let c=0;for(let a=0;a<n;a++){const X=d===1?x1+1:d===3?x0-1:x0+a,Z=d===2?z1+1:d===0?z0-1:z0+a;if(cellAt(X,top,Z)||cellAt(X,top-1,Z))c++}if(c/n>most){most=c/n;lean=d}}
    const out=(x,z)=>lean===0?z1-z:lean===2?z-z0:lean===1?x-x0:x1-x, open=(x,z)=>x>=x0&&x<=x1&&z>=z0&&z<=z1&&!cellAt(x,top,z);
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
      if(!open(x,z))continue;
      const e=Math.min(x-x0,x1-x,z-z0,z1-z), long=W>=D, t=long?Math.min(z-z0,z1-z):Math.min(x-x0,x1-x), slope=v===2||v===5, up=cloth&&SK===5?0:lean>=0?(slope?Math.min(out(x,z),4):cloth?Math.min(out(x,z)>>1,2):0):cloth?Math.min(e,2):slope?t:0, by=top+up; if(cellAt(x,by,z))continue;
      const f=lean>=0?lean:long?(z-z0<z1-z?2:0):(x-x0<x1-x?1:3), ridge=lean>=0?out(x,z)>4:long?z-z0===z1-z:x-x0===x1-x;
      if(cloth)drape(x,by,z,cloth,((lean>=0?lean&1:!long)?z:x)&1,DV.some(([a,b])=>!open(x+a,z+b)&&!cellAt(x+a,by,z+b)),o);
      else if(v===2){over(x,by,z,ridge?slab('dark_oak'):stairs(worn('dark_oak',x,by,z),f),o);const g=lean>=0?(lean&1?z===z0||z===z1:x===x0||x===x1):long?x===x0||x===x1:z===z0||z===z1;if(g)for(let r=top;r<by;r++)over(x,r,z,B('spruce_planks'),o)}
      else if(v===5){over(x,by,z,B('hay_block',{axis:f&1?'x':'z'}),o)}
      else if(v===6){const beam=e===0||((x-x0)%4===0&&(z-z0)%2===0);if(beam)over(x,by,z,B('dark_oak_fence'),o);if(beam&&(x+z)%3===0)add(x,by-1,z,B('lantern',{hanging:'true'}),o)}
      else{const beam=((long?x-x0:z-z0)%2===0)||e===0;over(x,by,z,beam?slab('spruce','top'):rnd(x,by,z,63)<.6?LEAF():0,o);if(rnd(x,by+1,z,63)<.4)add(x,by+1,z,LEAF(),o);if(e===0&&rnd(x,by-1,z,64)<.22)add(x,by-1,z,LEAF(),o)}
      const wall=DV.findIndex(([a,b])=>cellAt(x+a,top-1,z+b)), px=x===x0||x===x1||(W>8&&(x-x0)%6===0),pz=z===z0||z===z1||(D>8&&(z-z0)%6===0);
      if(wall>=0){if((x+z)%3===0)add(x,by-1,z,stairs('spruce',wall,'top'),o)} // held by the wall, not by a post
      else if(px&&pz&&e===0)post(x,top-1,z);
    }
    if(v!==6){const cx=(x0+x1)>>1,cz=(z0+z1)>>1;for(let q=top+4;q>=top;q--)if(get(cx,q,cz)&&!get(cx,q-1,cz)&&!cellAt(cx,q-1,cz)){add(cx,q-1,cz,B('lantern',{hanging:'true'}),o);break}}
  }
