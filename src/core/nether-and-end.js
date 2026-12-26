  // ---- houses of the Nether (dark halls with pointed windows) and of the End (pale towers with purple bands)
  function outerSide(q,d,e){
    const {m,x,y,z,Y,S,H,o,g,sd}=q,{M,n,door,openAir,balcony,bury,shore,base,f,ax,deck,shop,onDeck,roofed,end}=e,nether=m.look==='nether',R=(a,b,c,k)=>rnd(a+sd,b,c,k),v=R(x,y*7+d,z,1),v2=R(x,y*3+d,z,2);
    const out=(a,r,id,k=1)=>{const[bx,bz]=at(q,d,a,k);add(bx,Y+r,bz,id,o)},top=H-2,live=openAir&&!door&&!balcony,isDoor=door||balcony,w=S>5?2:1,pane=B(m.pane),low=base(M),rng=[end[0]?-1:0,S+(end[1]?1:0)];
    const along=a=>{const[x0,z0]=at(q,d,a,0),[x1,z1]=at(q,d,a<M?a-1:a+1,0);return DV.findIndex(([u,w])=>u===x1-x0&&w===z1-z0)};
    const arch=(a,r,h)=>{const off=Math.abs(a-M);return off<w&&r>=1&&r<=h?(r===h&&off===w-1&&w>1?stairs(m.trim,along(a),'top'):pane):0};
    const block=(a,r,bx,by,bz)=>{
      const off=Math.abs(a-M);if(isDoor&&a===M&&(r===1||r===2))return B(m.door+'_door',{facing:DIRN[f],half:r===1?'lower':'upper',hinge:'left',open:'false'});
      if(shop&&off<w&&r>0&&r<4)return r===1?B(m.floor):r===2?0:B(m.wall);
      if(nether){
        if(g&&(r===0||bury>r))return mixAt(m.base,bx,by,bz);if(r===0||r===H-1)return beam(m,ax);if(isDoor)return off===1&&r<3?B(m.accent):off===2&&S>7?beam(m):B(m.wall);if(!live)return a%3===0?beam(m):B(m.wall);
        if(v<.42)return S>5?((a===2||a===S-3)&&r>=2&&r<=top?pane:a===M?beam(m):B(m.wall)):a===M&&r>=1&&r<=top?pane:B(m.wall); // a pair of narrow windows
        if(v<.76)return arch(a,r,top)||(off===w&&r<=top?B(m.accent):B(m.wall)); // one tall arch
        return off===w&&S>5&&r>=2&&r<=top?pane:B(m.wall);
      }
      if(g&&r===0)return mixAt(m.base,bx,by,bz);if(bury>r)return B(m.wall);if(r===0||r===H-1)return B(m.band);if(isDoor)return off===1?(r<3?beam(m):B(m.wall)):B(m.wall);if(!live)return S>5&&(a===2||a===S-3)?beam(m):B(m.wall);
      if(v<.5)return S>5&&(a===2||a===S-3)?beam(m):off<w&&r<=top?pane:B(m.wall); // tall glass between pillars
      if(v<.78)return off+Math.abs(r-2)<2?pane:off<2&&r<4&&S>5?beam(m):B(m.wall); // a round window
      return S>5&&(a===2||a===S-3)&&r>=2&&r<=top?pane:B(m.wall);
    };
    for(let a=1;a<S-1;a++)for(let r=0;r<H;r++){const[bx,bz]=at(q,d,a,0);set(bx,Y+r,bz,block(a,r,bx,Y+r,bz),o)}
    if(!openAir)return;
    if(door&&!deck&&!shore)doorSteps(q,d,M,m.trim,m.base);else if(door&&!deck){for(const a of[M-1,M,M+1])for(const k of[1,2])out(a,0,B(m.floor),k)}
    if(balcony){const rail=B(nether?'nether_brick_fence':'iron_bars');for(let a=M-2;a<=M+2;a++)for(const k of[1,2]){out(a,0,slab(m.trim,'top'),k);if(k===2||a===M-2||a===M+2)out(a,1,rail,k)}for(const a of[M-2,M+2])out(a,-1,stairs(m.trim,f,'top'))}
    if(!g&&!balcony){for(let a=rng[0];a<rng[1];a++)out(a,0,slab(m.trim,'bottom'));for(const a of S<7?[0,S-1]:[0,M,S-1])out(a,-1,stairs(m.trim,f,'top'))}
    if(nether){
      if(g)for(const a of[0,S-1])if(end[a?1:0]){const b=base(a);if(b===null||b>0)continue;for(let r=b;r<H-1;r++)out(a,r,r<1?mixAt(m.base,a,r,d):B('polished_blackstone_brick_wall'));out(a,H-1,slab(m.trim))} // buttresses
      if(door&&!roofed){for(const a of[M-1,M,M+1])out(a,3,a===M?B(m.accent):stairs(m.trim,f));for(const a of[M-1,M+1])out(a,2,B('soul_lantern',{hanging:'true'}))}
      if(live&&v>=.76){out(M,1,slab(m.trim,'top'));out(M,2,v2<.6?B('soul_lantern',{hanging:'false'}):B('shroomlight'))} // a light in a niche
      if(g&&!door&&low!==null&&low<=0&&!onDeck){if(v2<.22)out(1,low,B('basalt',{axis:'y'})),out(1,low+1,B('basalt',{axis:'y'})),out(2,low,B('basalt',{axis:'y'}));else if(v2<.4){out(S-2,low,B('nether_wart_block'));out(S-3,low,slab('nether_brick'))}else if(v2<.5)out(S-2,low,KEG)}
    }else{
      const rod=B('end_rod',{facing:'up'}),hangRod=B('end_rod',{facing:'down'});
      if(door&&!roofed){for(const a of[M-1,M,M+1]){out(a,3,slab(m.trim,'bottom'));out(a,3,slab(m.trim,'bottom'),2)}for(const a of[M-1,M+1])out(a,2,hangRod)}
      if(live&&v>=.78)out(M,2,B('end_rod',{facing:DIRN[d]}));
      if(live&&!g&&v2<.3&&S>5){const a=v<.5?1:S-2;out(a,H-1,slab(m.trim,'top'));for(let r=1;r<H-1;r++)out(a,r,B(r%2?'magenta_wool':'purple_wool'))} // a banner
      if(g&&!door&&low!==null&&low<=0&&!onDeck&&v2>.6){out(1,low,B('end_stone_brick_wall'));out(1,low+1,rod);if(v2>.8&&S>5)out(S-2,low,B('amethyst_block'))}
    }
    if(onDeck&&!door&&!shop){out(1,1,KEG);out(S-2,1,KEG)}
  }
  function outerTop(flats,T){ // the flared tops of the End; a Nether hall only has one under a building of another size
    const m=flats[0].m,N=m.look==='nether',band=B(N?m.wall:m.band),post=N?B('polished_blackstone_brick_wall'):B(m.frame,{axis:'y'}),tip=N?B('soul_lantern',{hanging:'false'}):B('end_rod',{facing:'up'}),low=B(N?'nether_brick_fence':'end_stone_brick_wall'),S=flats[0].S,M=S>>1,mine=(x,z)=>{const o=cellAt(x,T-1,z);return o&&ents[o].c===flats[0].c&&ents[o].flat&&ents[o].Y+ents[o].H===T};
    for(const q of flats){
      const o=q.o,p=rnd(q.X,T,q.Z,131),put=(i,r,k,id)=>{const x=q.X+i,z=q.Z+k;if(!cellAt(x,T+r,z)&&(r===0||kindAt(x,T+r,z)==='air'))set(x,T+r,z,id,o)},lad=(i,k)=>kindAt(q.X+i,T,q.Z+k)==='ladder';
      for(let i=0;i<S;i++)for(let k=0;k<S;k++)if(!lad(i,k))put(i,0,k,B(m.floor));
      for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){const x=q.X+i,z=q.Z+k,ins=i>=0&&k>=0&&i<S&&k<S;if(ins||cellAt(x,T-1,z)||cellAt(x,T,z))continue;const f=k<0?2:k===S?0:i<0?1:3,cor=(i<0||i===S)&&(k<0||k===S);
        add(x,T-1,z,stairs(m.trim,f,'top'),o);add(x,T,z,band,o);if(cor){add(x,T+1,z,post,o);add(x,T+2,z,tip,o)}else add(x,T+1,z,(x+z)&1?slab(m.trim):low,o)}
      if(q.up!==0||N)continue;const lone=[0,1,2,3].every(d=>!nb(q,d)),clear=(a,b)=>!lad(a,b)&&kindAt(q.X+a,T+1,q.Z+b)==='air';
      if(!clear(M,M))continue;
      if(p<.34){const h=(lone?4:2)+(S>5?1:0);for(let r=1;r<=h;r++)put(M,r,M,B(m.frame,{axis:'y'}));for(const[a,b]of DV){put(M+a,1,M+b,stairs(m.trim,DV.findIndex(([u,w])=>u===-a&&w===-b)));if(S>5)put(M+a,h,M+b,B('end_rod',{facing:DIRN[DV.findIndex(([u,w])=>u===a&&w===b)]}))}put(M,h+1,M,B(m.band));put(M,h+2,M,B('end_rod',{facing:'up'}))} // a spire
      else if(p<.58&&S>5){for(const[i,k,h]of[[M,M,3],[M+1,M,2],[M,M-1,1],[M-1,M+1,1]])if(clear(i,k))for(let r=1;r<=h;r++)put(i,r,k,B(r===h?'purple_stained_glass':'amethyst_block'))} // crystals
      else if(p<.78&&S>5){for(let i=M-1;i<=M+1;i++)for(let k=M-1;k<=M+1;k++)if(clear(i,k)&&i!==M|k!==M)put(i,1,k,slab(m.trim));put(M,1,M,B('sea_lantern'));put(M,2,M,B('magenta_stained_glass'))}
      else{put(M,1,M,B(m.band));for(const[a,b]of DV)put(M+a,1,M+b,stairs(m.trim,DV.findIndex(([u,w])=>u===-a&&w===-b)));put(M,2,M,B('end_rod',{facing:'up'}))}
    }
  }
  function crownOf(q){let y=q.Y+q.H+q.S*2+4;while(y>q.Y+q.H&&!get(q.X+q.M,y,q.Z+q.M))y--;return y};
  function soulBeacon(q,T){ // blue fire on a crown of basalt
    const {X,Z,S,M,o}=q,y=crownOf(q);for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){const cor=(i<0||i===S)&&(k<0||k===S);if(!cor)continue;for(let r=-3;r<S+1;r++)add(X+i,T+r,Z+k,B(r===S?'gold_block':'polished_basalt',r===S?{}:{axis:'y'}),o);add(X+i,T+S+1,Z+k,B('soul_campfire',{facing:'north',lit:'true',signal_fire:'false'}),o)}
    add(X+M,y+1,Z+M,B('soul_sand'),o);for(const[a,b]of DV)add(X+M+a,y+1,Z+M+b,stairs('nether_brick',DV.findIndex(([u,w])=>u===-a&&w===-b)),o);add(X+M,y+2,Z+M,B('soul_campfire',{facing:'north',lit:'true',signal_fire:'true'}),o);finds.add('Soul beacon');
  }
  function voidSpire(q,T){ // a crystal in an iron cage, high over the roof
    const {X,Z,S,M,o}=q;for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++)for(let r=1;r<S+10;r++)if(own[ix(X+i,T+r,Z+k)]===o&&!cellAt(X+i,T+r,Z+k)&&i>=0&&k>=0&&i<S&&k<S)set(X+i,T+r,Z+k,0,o);
    const cx=X+M,cz=Z+M;for(let r=1;r<=S;r++)for(let i=-1;i<2;i++)for(let k=-1;k<2;k++)if(!i||!k||r<3)set(cx+i,T+r,cz+k,B('obsidian'),o);const b=T+S;
    for(let i=-1;i<2;i++)for(let k=-1;k<2;k++)for(let r=1;r<5;r++)if(i||k)over(cx+i,b+r,cz+k,r===4||i&&k?B('iron_bars'):0,o);over(cx,b+4,cz,B('iron_bars'),o);over(cx,b+1,cz,B('amethyst_block'),o);over(cx,b+2,cz,B('sea_lantern'),o);over(cx,b+3,cz,B('magenta_stained_glass'),o);
    for(const[a,c]of DV)for(let r=2;r<S;r+=2)over(cx+a*2,T+r,cz+c*2,B('end_rod',{facing:DIRN[DV.findIndex(([u,w])=>u===a&&w===c)]}),o);finds.add('Void spire');
  }
  function strangeVisitor(q,T,put){
    const {X,Z,S,M,m}=q;
    if(m.t===10){ // a piece of the Nether that has drifted off, with fire on it
      const x=X+M,z=Z+M+S+3,y=T+S+3,R=4;for(let i=-R-1;i<=R+1;i++)for(let k=-R-1;k<=R+1;k++){const d=Math.hypot(i,k)+rnd(x+i,1,z+k,540)*1.2;if(d>R+.4)continue;const h=Math.round((R-d)*1.3+rnd(x+i,2,z+k,540)*2);for(let r=0;r<=h;r++)put(x+i,y-r,z+k,B(r&&rnd(x+i,r,z+k,541)<.12?'magma_block':rnd(x+i,r,z+k,541)>.9?'blackstone':'netherrack'));if(d<1.7){put(x+i,y,z+k,B('lava'));put(x+i,y-1,z+k,B('magma_block'));put(x+i,y-2,z+k,B('netherrack'))}else if(d>2.6&&d<3.4&&rnd(x+i,3,z+k,540)<.3)for(let r=1;r<3+rnd(x+i,4,z+k,540)*3;r++)put(x+i,y+r,z+k,B('basalt',{axis:'y'}))}
      const fx=x-2,fz=z-2;for(let r=1;r<6;r++)put(fx,y+r,fz,log('crimson_stem'));for(let i=-2;i<3;i++)for(let k=-2;k<3;k++)for(let r=5;r<8;r++)if(Math.abs(i)+Math.abs(k)<=(r===7?1:r===6?3:3)&&(r>5||Math.max(Math.abs(i),Math.abs(k))===2))put(fx+i,y+r,fz+k,B((i+k+r)%5===0?'shroomlight':'nether_wart_block'));finds.add('Burning isle');
    }else{ // a comet, with its tail behind it
      const x=X+M+2,z=Z+M,y=T+S+7;for(let i=-3;i<4;i++)for(let j=-3;j<4;j++)for(let k=-3;k<4;k++){const d=Math.hypot(i,j,k);if(d<=2.6&&d>1.4)put(x+i,y+j,z+k,B(rnd(x+i,y+j,z+k,542)<.3?'sea_lantern':rnd(x+i,y+j,z+k,543)<.5?'amethyst_block':'magenta_stained_glass'));else if(d<=1.4)put(x+i,y+j,z+k,B('amethyst_block'))}
      for(let n=1;n<13;n++){const w=n<4?2:n<8?1:0;for(let j=-w;j<=w;j++)for(let k=-w;k<=w;k++)if(Math.abs(j)+Math.abs(k)<=w)put(x-2-n,y+j+Math.round(n*n*.045),z+k,B(['magenta','purple','pink','light_blue'][(n+Math.abs(j)+Math.abs(k))%4]+'_stained_glass'))}finds.add('Comet');
    }
  }
  function strangeGarden(q,base,d,D){ // beside a house on its own
    const {S,M,m,o}=q,nether=m.t===10,p=(a,k,r,id)=>{const[x,z]=at(base,d,a,k);if(r<0)set(x,base.Y+r,z,id,GR);else over(x,base.Y+r,z,id,o)};
    for(let a=-1;a<=S;a++)for(let k=2;k<=D+1;k++){const rim=a===-1||a===S||k===2||k===D+1;
      if(rim){if(!(k===2&&a===M))p(a,k,0,B(nether?'nether_brick_fence':'end_stone_brick_wall'));if((a===-1||a===S)&&(k===2||k===D+1))p(a,k,1,nether?B('soul_lantern',{hanging:'false'}):B('end_rod',{facing:'up'}))}
      else if(nether){p(a,k,-1,B('soul_sand'));if(a!==M)p(a,k,0,B('nether_wart',{age:'3'}))}
      else{p(a,k,-1,B('end_stone'));const r=rnd(a,base.X,k+base.Z,544);if(a!==M&&r<.3){p(a,k,0,B(r<.1?'amethyst_block':r<.2?'end_stone':'obsidian'));if(r<.16)p(a,k,1,B(r<.1?'purple_stained_glass':'end_stone_brick_wall'))}}}
  }
