  function goods(x,y,z,o){const r=rnd(x,y,z,90);if(SK===5){over(x,y,z,slab('deepslate_tile','top'),o);if(r<.5)over(x,y+1,z,r<.25?B('end_rod',{facing:'up'}):B('potted_allium'),o);return}
    over(x,y,z,r<.4?B('barrel',{facing:'up',open:'false'}):r<.6?B('hay_block',{axis:'y'}):r<.8?B('potted_poppy'):B('potted_allium'),o)}
  // the parapet of the planted, market and ruined bridges; i counts along the bridge
  function parapet(v,x,by,z,i,o){
    if(v===7){const k=i%5;if(k===0){over(x,by+1,z,B('stone_bricks'),o);over(x,by+2,z,B('lantern',{hanging:'false'}),o)}else if(k===2||k===3){over(x,by+1,z,B('grass_block'),o);over(x,by+2,z,B(PLANTS[Math.floor(rnd(x,by,z,91)*6)]),o)}else over(x,by+1,z,LEAF(),o)}
    else if(v===8){if(i%6===0){for(const r of[1,2])over(x,by+r,z,B('spruce_fence'),o)}else if(i%6<5&&i%6>1)goods(x,by+1,z,o);else over(x,by+1,z,B('cobblestone_wall'),o)}
    else{const r=rnd(x,by,z,92);if(r<.3)over(x,by+1,z,B(r<.15?'mossy_stone_bricks':'cracked_stone_bricks'),o);else if(r<.5)over(x,by+1,z,B('cobblestone_wall'),o);else if(r<.62)over(x,by+1,z,LEAF(),o);if(r>.7&&by>standAt(x,z)+2)add(x,by-1,z,LEAF(),o)}
  }
  function buildTrack(it,o){
    const tr=trackCols(it); if(!tr||linked(it)||(it.deck&&!byKey.has(it.deck)))return; const {cols,L,R}=tr,{v,s}=it, bridge=it.t==='bridge';
    const timber=bridge?[1,2,3,4,6].includes(v):[1,2,3,6,8].includes(v), mb=bridge&&v===9?RUIN:SB, st=(x,y,z)=>B(mb.find(m=>rnd(x,y,z,9)<=m[0])[1]), full=(c,y,e)=>timber?B(e?'dark_oak_planks':'spruce_planks'):st(c.x,y,c.z);
    const spans=Math.max(1,Math.round(L/10)),sl=L/spans, road=(x,z)=>{const t=town.paths.get(x+','+z);return t&&t!==4};
    const leafL=bridge&&v===4?Math.min([4,5,6][s],L-6):0,leaf=(L-leafL)/2,up=leafL>0&&it.open, ends=[Math.min(3,L*.2),L-Math.min(3,L*.2)];
    for(const c of cols){
      const {x,z,by,edge,half,p}=c,foot=standAt(x,z),i=Math.round(c.s); if(!inWorld(x,z)||cellAt(x,by,z)||cellAt(x,by+1,z))continue;
      if(!bridge&&by<foot-(half?0:1))continue; if(!bridge&&by<foot&&!edge)continue; // the flight has reached the ground
      if(surf.get(x+','+z)===by&&!half)continue; const gone=up&&c.s>=leaf&&c.s<leaf+leafL;
      for(let r=1;r<=3;r++)over(x,by+r,z,0,o); if(gone){if(c.s<leaf+1&&!edge)for(let r=0;r<leafL;r++)over(x,by+1+r,z,B(r===0||r>=leafL-1?'dark_oak_planks':'spruce_planks'),o);if(c.s>=leaf+1||edge)continue}
      // walking surface
      if(edge)over(x,by,z,bridge&&v===3?B('spruce_fence'):bridge&&v===6?slab('spruce',half?'bottom':'top'):full(c,by,true),o);
      else over(x,by,z,half?slab(timber?((x*5+z*3)%11===0?'dark_oak':'spruce'):'stone_brick'):v===3&&bridge?slab('spruce','top'):full(c,by,false),o);
      if(!timber&&by>foot&&!edge)over(x,by-1,z,full(c,by-1),o);
      // rails
      if(edge){
        if(bridge&&v===3){over(x,by+1,z,B('spruce_fence'),o);if(ends.some(e=>Math.abs(c.s-e)<.8)){for(let r=0;r<4;r++)over(x,by+r,z,log('dark_oak_log'),o);if(by-foot<=9)down(x,by-1,z,()=>log('dark_oak_log'),o);over(x,by+4,z,B('lantern',{hanging:'false'}),o)}}
        else if(bridge&&v===5){over(x,by+1,z,full(c,by+1),o);if((x+z)&1)over(x,by+2,z,full(c,by+2),o)}
        else if(bridge&&v>=7)parapet(v,x,by,z,i,o);
        else if(!(bridge&&v===6)){const lamp=c.s%7<.75&&c.s>1;over(x,by+1,z,timber?B('spruce_fence'):lamp?full(c,by+5):B('cobblestone_wall'),o);if(lamp&&!(v===2)){if(timber)over(x,by+2,z,B('spruce_fence'),o);over(x,by+(timber?3:2),z,B('lantern',{hanging:'false'}),o)}
          if(v===2&&c.s%4<.9)for(const r of[2,3])over(x,by+r,z,B('dark_oak_fence'),o)}
      }
      // what carries it
      if(!bridge){ if(!timber){if(by-foot<14)down(x,by-1,z,(a,y,b)=>st(a,y,b),o)}else if(edge&&(c.s+1)%5<.9)down(x,by-1,z,()=>log('spruce_log'),o) }
      else if(timber){if(v!==3&&(edge||v===6)&&c.s>1.5&&c.s<L-1.5&&(c.s+2)%5<.9&&!road(x,z)&&!gone&&(v!==6||edge))down(x,by-1,z,()=>log('spruce_log'),o)}
      else{
        const k=Math.min(spans-1,Math.floor(c.s/sl)),t=(c.s-k*sl)/sl*2-1,drop=Math.round(3.6*(1-Math.sqrt(Math.max(0,1-t*t)))),pier=(k>0&&c.s-k*sl<1)||(k<spans-1&&(k+1)*sl-c.s<1);
        for(let r=1;r<=drop+1&&by-r>=foot;r++)add(x,by-r,z,full(c,by-r),o); if(pier&&!road(x,z)){down(x,by-1,z,(a,y,b)=>st(a,y,b),o);if(edge)for(const[a,b]of DV)if(wet(x+a,z+b)&&!road(x+a,z+b))add(x+a,ht(x+a,z+b),z+b,slab('stone_brick'),o)}
        if((c.s<2||c.s>L-2)&&by-foot<5)down(x,by-1,z,(a,y,b)=>st(a,y,b),o);
      }
    }
    if(bridge){
      const roof=(ry,c,id0,id1)=>{const h=Math.round(ry*2)/2,f=Math.floor(h);if(cellAt(c.x,f,c.z))return;over(c.x,f,c.z,B(id0),o);if(h>f)over(c.x,f+1,c.z,slab(id1),o)};
      if(v===2){const w=trackCols({...it,w:R+1});for(const c of w.cols)roof(c.by+4+(R+2.05-Math.abs(c.p))*.8,c,c.s<1||c.s>L-1?'spruce_planks':'dark_oak_planks',c.s<1||c.s>L-1?'spruce':'dark_oak')}
      if(v===8)for(const c of cols){const k=Math.round(c.s)%12;if(k<6&&Math.abs(c.p)>R-1.1&&c.s>2&&c.s<L-2&&!cellAt(c.x,c.by+3,c.z))drape(c.x,c.by+3,c.z,Math.floor(c.s/12)%2?'blue_wool':'red_wool',(c.x+c.z)&1,c.edge,o)}
      if(v===4)for(const c of cols)if(Math.abs(c.s-leaf+1)<.75){if(c.edge)for(let r=1;r<=5;r++)over(c.x,c.by+r,c.z,log('dark_oak_log'),o);over(c.x,c.by+6,c.z,B('dark_oak_planks'),o)}
        else if(c.edge&&!up)for(let k=1;k<4;k++)if(Math.abs(c.s-leaf-k+.5)<.5)over(c.x,c.by+5-k,c.z,B('iron_bars'),o);
      if(v===5&&L>9)for(const m of L>22?[4,L-4]:[L/2])for(const c of trackCols({...it,w:R+.6}).cols)if(Math.abs(c.s-m)<1.1){const side=Math.abs(c.p)>R-.2;for(let r=side?0:4;r<=6;r++)over(c.x,c.by+r,c.z,st(c.x,c.by+r,c.z),o);if((c.x+c.z)&1)over(c.x,c.by+7,c.z,B('stone_bricks'),o)}
    }
    // clear ground where it lands
    for(const c of cols)if(!c.edge&&(bridge?(c.s<1&&it.g0)||(c.s>L-1&&it.g1):c.s>L-1.5)){const f=standAt(c.x,c.z);for(let r=0;r<3;r++)if(f+r>c.by)over(c.x,f+r,c.z,0,o)}
  }
  function flight(it,o){ // one straight run of stair blocks: returns the level it reached
    const {x,z,run,side,j0,j1,rails,n,timber}=it,[ux,uz]=DV[run],[vx,vz]=DV[side],mat=timber?'spruce':'stone_brick';let cur=it.cur,i=0;
    for(;i<n;i++){
      const cx=x+ux*i,cz=z+uz*i,g=standAt(cx,cz);if(cur<g){for(let j=j0;j<=j1;j++)for(let r=0;r<3;r++)over(cx+vx*j,g+r,cz+vz*j,0,o);return{cur,i,done:true}}
      for(let j=j0;j<=j1;j++){const a=cx+vx*j,b=cz+vz*j,e=rails.includes(j);over(a,cur,b,e?(timber?B('dark_oak_planks'):mix(SB,a,cur,b)):stairs(mat,opp(run)),o);for(let r=1;r<=3;r++)over(a,cur+r,b,0,o);if(e)over(a,cur+1,b,B(timber?'spruce_fence':'cobblestone_wall'),o);
        if(!timber)down(a,cur-1,b,(p,q,r)=>mix(SB,p,q,r),o);else{if(!e&&cur>standAt(a,b))add(a,cur-1,b,stairs(mat,run,'top'),o);if(e&&i%4===1)down(a,cur-1,b,()=>log('spruce_log'),o)}}
      cur--;
    }
    return{cur,i,done:false};
  }
  function pad(x0,z0,x1,z1,y,open,timber,o){ // a landing; open(x,z,d) says which edges stay clear
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
      if(cellAt(x,y,z))continue;over(x,y,z,timber?B('spruce_planks'):mix(SB,x,y,z),o);for(let r=1;r<=3;r++)over(x,y+r,z,0,o);
      const e=[x===x1&&1,z===z1&&2,x===x0&&3,z===z0&&4].filter(Boolean).map(d=>d&3);if(e.some(d=>!open(x,z,d)&&!cellAt(x+DV[d][0],y+1,z+DV[d][1])))over(x,y+1,z,B(timber?'spruce_fence':'cobblestone_wall'),o);
      if(!timber)down(x,y-1,z,(a,b,c)=>mix(SB,a,b,c),o);else if((x===x0||x===x1)&&(z===z0||z===z1))down(x,y-1,z,()=>log('spruce_log'),o);
    }
  }
  function buildCorner(it,o){ // out from the wall, a landing, then a quarter turn
    const {x,z,Y,d,turn:t,hw}=it,[ux,uz]=DV[d],[tx,tz]=DV[t],total=Y-standAt(x+ux*(hw+4),z+uz*(hw+4)),n1=Math.max(1,Math.ceil(total/2));
    pad(Math.min(x-tx*hw,x+tx*hw)-Math.abs(ux)*0,Math.min(z-tz*hw,z+tz*hw),Math.max(x-tx*hw,x+tx*hw),Math.max(z-tz*hw,z+tz*hw),Y,(a,b,e)=>(e===d||e===opp(d))&&Math.abs((a-x)*tx+(b-z)*tz)<hw,false,o);
    const f=flight({x:x+ux,z:z+uz,run:d,side:t,j0:-hw,j1:hw,rails:[-hw,hw],n:n1,cur:Y},o);if(f.done)return;
    const cx=x+ux*(1+f.i+hw),cz=z+uz*(1+f.i+hw);
    pad(cx-hw,cz-hw,cx+hw,cz+hw,f.cur,(a,b,e)=>(e===opp(d)&&Math.abs((a-cx)*tx+(b-cz)*tz)<hw)||(e===t&&Math.abs((a-cx)*ux+(b-cz)*uz)<hw),false,o);
    {const[a,b]=[cx+ux*hw-tx*hw,cz+uz*hw-tz*hw];over(a,f.cur+1,b,B('stone_bricks'),o);over(a,f.cur+2,b,B('lantern',{hanging:'false'}),o)}
    flight({x:cx+tx*(hw+1),z:cz+tz*(hw+1),run:t,side:d,j0:-hw,j1:hw,rails:[-hw,hw],n:60,cur:f.cur},o);
  }
  function buildHelix(it,o){ // an open spiral around a mast
    const {x,z,Y,side:d,r:R}=it,b=standAt(x,z),a0=Math.atan2(-DV[d][1],-DV[d][0]),hand=it.hand||1,rise=R<2?8:7;
    for(let q=Y+3;q>=b;q--)over(x,q,z,log('dark_oak_log'),o);over(x,Y+4,z,B('lantern',{hanging:'false'}),o);down(x,b-1,z,()=>log('dark_oak_log'),o);
    // landing from the door to the mast
    const W=Math.ceil(R+1);for(let k=0;k<=W;k++)for(let j=-1;j<=1;j++){const px=x-DV[d][0]*k+DV[cw(d)][0]*j,pz=z-DV[d][1]*k+DV[cw(d)][1]*j;if(k===0||(k===1&&hand*j>0)||cellAt(px,Y,pz))continue;over(px,Y,pz,B('spruce_planks'),o);for(let r=1;r<=3;r++)over(px,Y+r,pz,0,o)}
    const top=new Set();for(let k=1;k<=W;k++)for(let j=-1;j<=1;j++)if(!(k===1&&hand*j>0))top.add((x-DV[d][0]*k+DV[cw(d)][0]*j)+','+(z-DV[d][1]*k+DV[cw(d)][1]*j));
    const cells=[];for(let i=-W-1;i<=W+1;i++)for(let j=-W-1;j<=W+1;j++){const h=Math.hypot(i,j);if(h<.5||h>R+1.05)continue;let a=(Math.atan2(j,i)-a0)*hand;while(a<-.01)a+=2*Math.PI;while(a>=2*Math.PI-.01)a-=2*Math.PI;cells.push([i,j,h,a])}
    for(const pass of[0,1])for(const[i,j,h,a]of cells){const px=x+i,pz=z+j,rail=h>R;
      for(let t=0;t<14;t++){
        const y=Y-(t+a/(2*Math.PI))*rise,q=Math.round(y*2)/2,half=q!==Math.floor(q),by=half?Math.floor(q)+1:q;if(by<b-(half?0:1)||by<b)break;if(cellAt(px,by,pz)||(top.has(px+','+pz)&&by>Y-3.5))continue;
        if(!pass){if(rail)continue;over(px,by,pz,half?slab('spruce'):B('spruce_planks'),o);for(let r=1;r<3;r++)if(!get(px,by+r,pz)||REG[get(px,by+r,pz)].name.includes('leaves'))over(px,by+r,pz,0,o)}
        else if(rail&&by>b+1&&!get(px,by,pz)){over(px,by,pz,B('dark_oak_planks'),o);if(!get(px,by+1,pz))over(px,by+1,pz,B('spruce_fence'),o)}
      }}
    for(let k=2;k<=W;k++)for(const j of[-1,1]){const px=x-DV[d][0]*k+DV[cw(d)][0]*j,pz=z-DV[d][1]*k+DV[cw(d)][1]*j;if(!cellAt(px,Y+1,pz)&&k>R+.5)over(px,Y+1,pz,B('spruce_fence'),o)}
  }
  function buildLadder(it,o){ // a hoist platform with a ladder down its post
    const {x,z,Y,side:d}=it,[dx,dz]=DV[d],[vx,vz]=DV[cw(d)];
    for(let k=0;k<2;k++)for(let j=-1;j<=1;j++){const a=x+dx*k+vx*j,b=z+dz*k+vz*j;if(cellAt(a,Y,b))continue;over(a,Y,b,B('spruce_planks'),o);for(let r=1;r<=3;r++)over(a,Y+r,b,0,o);if(j&&k){over(a,Y+1,b,B('spruce_fence'),o);down(a,Y-1,b,()=>log('spruce_log'),o)}}
    const a=x+dx,b=z+dz,e=a+dx,f=b+dz;for(let y=Y-1;y>=standAt(a,b);y--)over(a,y,b,log('spruce_log'),o);for(let y=Y;y>=standAt(e,f);y--)over(e,y,f,B('ladder',{facing:DIRN[d]}),o);
    for(let r=1;r<=3;r++)over(e,Y+r,f,0,o);
    const p=x+vx+dx,q=z+vz+dz;for(let r=1;r<5;r++)over(p,Y+r,q,r<2?B('spruce_fence'):log('dark_oak_log'),o);for(let k=1;k<3;k++)over(p+dx*k,Y+4,q+dz*k,B('dark_oak_fence'),o);for(let r=1;r<4;r++)over(p+dx*2,Y+r,q+dz*2,B('iron_bars'),o);over(p+dx*2,Y,q+dz*2,B('barrel',{facing:'up',open:'false'}),o);
  }
