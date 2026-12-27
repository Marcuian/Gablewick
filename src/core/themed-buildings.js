  // ---- buildings of the other themes
  function mixAt(t,x,y,z){const r=rnd(x,y,z,9);return B(t.find(m=>r<=m[0])[1])}
  function neon(c){return B(c==='white'?'sea_lantern':c+'_concrete')}
  function beam(m,ax='y'){return propKind(m.frame)==='log'?log(m.frame,ax):B(m.frame)}
  function doorSteps(q,d,M,sm,fill){const Y=q.Y,f=opp(d);for(let k=0;k<9;k++){const[bx,bz]=at(q,d,M,1+k);if(Y-k<standAt(bx,bz))break;for(const a of k||Y>standAt(...at(q,d,M,1))?[M-1,M,M+1]:[M]){const[cx,cz]=at(q,d,a,1+k);if(Y-k<standAt(cx,cz))continue;add(cx,Y-k,cz,stairs(sm,f),q.o);for(let by=Y-k-1;by>=standAt(cx,cz);by--)add(cx,by,cz,mixAt(fill,cx,by,cz),q.o)}}}
  function themeShell(q){
    const {m,x,y,z,l,c,X,Y,Z,S,H,o,g}=q,T=m.look,above=q.up;
    for(let i=0;i<S;i++)for(let k=0;k<S;k++)set(X+i,Y,Z+k,B(m.floor),o);
    for(let i=0;i<4;i++){
      const dx=i===0||i===3?-1:1, dz=i<2?-1:1, a=C(l,x+dx,y,z)===c, b=C(l,x,y,z+dz)===c, e=C(l,x+dx,y,z+dz)===c; if(a&&b&&e)continue;
      const px=X+(dx<0?0:S-1), pz=Z+(dz<0?0:S-1), post=a===b||(a?dx<0:dz<0), ax=a?'x':'z';
      for(let r=0;r<H;r++){let id;
        if(T==='modern')id=B(m.wall);
        else if(T==='japanese')id=g&&r===0?mixAt(SB,px,Y,pz):post?beam(m):r===0||r===H-1?beam(m,ax):B(m.wall);
        else if(T==='nether')id=g&&r===0?mixAt(m.base,px,Y,pz):post?beam(m):r===0||r===H-1?beam(m,ax):B(m.wall);
        else if(T==='end')id=r===0||r===H-1?B(m.band):post?beam(m):B(m.wall);
        else if(T==='steam')id=r===0||r===H-1?B(m.metal):g&&r===1?B('polished_andesite'):log(m.frame);
        else if(T==='desert')id=r===H-1?B(m.band):mixAt(m.mix,px,Y+r,pz);
        else id=post&&!a&&!b&&(i+x+z)%2===0&&r>0&&r<H-1?neon(m.neon):B(r===0?m.frame:m.wall);
        set(px,Y+r,pz,id,o)}
    }
  }
  function themeSide(q,d,e){
    if(q.m.look==='nether'||q.m.look==='end')return outerSide(q,d,e);
    const {m,x,y,z,Y,S,H,o,g,sd}=q,{M,n,door,openAir,balcony,bury,shore,base,f,ax,deck,shop,onDeck,roofed,end}=e,T=m.look,R=(a,b,c,k)=>rnd(a+sd,b,c,k),v=R(x,y*7+d,z,1),v2=R(x,y*3+d,z,2);
    const out=(a,r,id,k=1)=>{const[bx,bz]=at(q,d,a,k);add(bx,Y+r,bz,id,o)}, top=H-2, live=openAir&&!door&&!balcony, isDoor=door||balcony;
    const along=a=>{const[x0,z0]=at(q,d,a,0),[x1,z1]=at(q,d,a<M?a-1:a+1,0);return DV.findIndex(([u,w])=>u===x1-x0&&w===z1-z0)}; // direction along the wall, away from its middle
    const pane=T==='modern'?B(m.glazed?'light_blue_stained_glass':'glass_pane'):0;
    const block=(a,r,bx,by,bz)=>{
      if(isDoor&&a===M&&(r===1||r===2))return B(m.door+'_door',{facing:DIRN[f],half:r===1?'lower':'upper',hinge:'left',open:'false'});
      if(shop&&Math.abs(a-M)<(S<7?1:2)&&r>0&&r<4)return r===1?B(T==='cyber'?m.panel:m.floor):r===2?0:B(m.wall);
      if(T==='modern'){
        if(r===0||r===H-1||bury>r)return B(m.wall); if(isDoor)return Math.abs(a-M)===1||m.glazed?pane:B(v2<.5?m.accent:m.wall); if(!live)return B(m.wall);
        if(m.glazed)return a===M&&S>5&&r<H-1&&v<.3?B(m.wall):pane; if(v<.42)return pane; if(v<.66)return r>=2?pane:B(m.wall); if(v<.86)return a<=M?B(m.accent):a===M+1&&S>5?B(m.wall):pane; return a%2?B(m.accent):r>=2&&r<=top&&a===M?pane:B(m.wall);
      }
      if(T==='japanese'){
        if(g&&(r===0||bury>r))return mixAt(SB,bx,by,bz); if(r===0||r===H-1)return beam(m,ax); const paper=B('white_stained_glass_pane');
        if(isDoor)return Math.abs(a-M)===1?paper:S>7&&Math.abs(a-M)===2?beam(m):B(m.wall); if(!live)return a===M?beam(m):B(m.wall);
        if(v<.5)return S>5&&a===M?beam(m):r===1&&v2<.5?B('spruce_planks'):paper; if(v<.75)return Math.abs(a-M)<2&&r>=2&&r<=Math.min(3,top)?(a===M?paper:B('dark_oak_fence')):B(m.wall); return S>5&&(a===2||a===S-3)?beam(m):a===M&&r>=2&&r<=top?paper:B(m.wall);
      }
      if(T==='desert'){
        const w=mixAt(m.mix,bx,by,bz); if(r===H-1)return B(m.band); if(!live||bury>r)return w;
        if(v<.45&&S>5&&Math.abs(a-M)<2&&r>=2&&r<=Math.max(3,top))return a===M?(r===Math.max(3,top)?slab(m.trim,'top'):B('acacia_fence')):r===Math.max(3,top)?stairs(m.trim,(a<M)===(d===0||d===2)?3:1,'top'):B('acacia_fence');
        if(v<.8&&(S>5?a===2||a===S-3:a===M)&&r>=2&&r<=Math.min(3,top))return B('acacia_fence'); return w;
      }
      if(T==='steam'){
        const off=Math.abs(a-M),w=S>5?2:1,rib=S>7&&(a===1||a===S-2); if(r===H-1)return B(a%3===1?m.alt:m.metal); if(r===0)return B(g?'polished_andesite':m.metal);
        if(isDoor)return off===1?(r>2?stairs(m.trim,along(a),'top'):B('glass_pane')):off===2&&S>7?B(m.metal):rib?log(m.frame):B(m.wall); if(!live||bury>r)return a%3===0?log(m.frame):B(m.wall);
        if(v<.32)return off<w&&r<=top?(r===top&&off===1?stairs(m.trim,along(a),'top'):B('glass_pane')):off===w?B(r===2?m.alt:m.metal):B(m.wall); // a tall arched window
        if(v<.5)return r>=2&&r<=top?((a-M)&1&&S>5?log(m.frame):B('glass_pane')):B(r===1?'polished_andesite':m.metal); // a row of workshop windows
        if(v<.66){const d=Math.max(off,Math.abs(r-2));return S>5&&H>4?(off+Math.abs(r-2)<2?B('glass_pane'):d<=1?stairs(m.trim,along(a),r>2?'top':'bottom'):rib?log(m.frame):B(m.wall)):off===0?B(r===2?'glass_pane':m.metal):B(m.wall)} // a porthole
        if(v<.8)return r>=2&&r<=top&&(S>5?a===2||a===S-3:a===M)?B('glass_pane'):r===1&&S>5?log(m.frame,ax):B(m.wall);
        return rib?log(m.frame):S>5&&off===2?B('polished_andesite'):B(m.wall);
      }
      // cyberpunk
      if(r===0)return B((y&1)&&openAir?m.frame:m.frame); if(isDoor)return Math.abs(a-M)===1?B(r>0&&r<=top?m.neon2+'_stained_glass_pane':m.frame):B(m.wall); if(!live||bury>r)return B(a%3===0?m.panel:m.wall);
      // one tint per window, set in a dark frame, with light tubes only as an accent
      const tint=[m.neon,m.neon2,'light_blue','gray','black'][Math.floor(R(x,y*11+d,z,120)*5)],gl=B(tint+'_stained_glass_pane'),tube=neon(m.neon),w=S>5?2:1,off=Math.abs(a-M);
      if(v<.36)return r>=2&&r<=top?(S>7&&off===2?B(m.frame):gl):B(r===1?m.panel:m.frame); // a ribbon along the whole wall
      if(v<.62)return off<w&&r>=1&&r<=top?(S>5||r>1?gl:B(m.panel)):off===w&&S>5?B(m.frame):B(r===H-1?m.frame:m.wall); // a tall bay
      if(v<.84)return r===top&&S>4?(off<=w?tube:B(m.frame)):r>=2&&r<top&&off<w?gl:B(off===w?m.frame:m.panel); // a window under a light tube
      return off===w&&S>5&&r>=2&&r<=top?gl:B(a%3===0?m.panel:m.wall);
    };
    for(let a=1;a<S-1;a++)for(let r=0;r<H;r++){const[bx,bz]=at(q,d,a,0);set(bx,Y+r,bz,block(a,r,bx,Y+r,bz),o)}
    if(T==='desert'&&live&&v<.45&&S>5&&d&1)for(const a of[M-1,M+1]){const[bx,bz]=at(q,d,a,0);set(bx,Y+Math.max(3,top),bz,stairs(m.trim,a<M?0:2,'top'),o)}
    if(!openAir)return; const low=base(M), rng=[end[0]?-1:0,S+(end[1]?1:0)];
    if(door&&!deck&&!shore)doorSteps(q,d,M,T==='japanese'?'stone_brick':m.trim,m.base);
    else if(door&&!deck){for(const a of[M-1,M,M+1])for(const k of[1,2])out(a,0,B(m.floor),k)}
    const railId=T==='modern'?B('glass_pane'):T==='japanese'?B(m.trim+'_fence'):T==='desert'?B('acacia_fence'):B('iron_bars');
    if(balcony){for(let a=M-2;a<=M+2;a++)for(const k of[1,2]){out(a,0,slab(m.trim==='mangrove'?'mangrove':m.trim,'top'),k);if(k===2||a===M-2||a===M+2)out(a,1,railId,k)}for(const a of[M-2,M+2])out(a,-1,stairs(m.trim,f,'top'))}
    if(onDeck&&!door&&!shop){out(1,1,LEAF());out(S-2,1,LEAF())}
    if(T==='modern'){
      if(!g&&!balcony&&v2<.6)for(let a=rng[0];a<rng[1];a++)out(a,0,slab(m.trim,'bottom'));
      if(door&&!roofed){for(const a of[M-1,M,M+1])for(const k of[1,2])out(a,3,slab(m.trim,'bottom'),k);out(M+1,2,B('end_rod',{facing:'down'}))}
      if(g&&!door&&low!==null&&low<=0&&v2>.45&&!onDeck)for(let a=1;a<S-1;a++)if(base(a)===low)out(a,low,LEAF());
      if(live&&v>=.86)out(M,H-1,B('sea_lantern'));
    }else if(T==='japanese'){
      if(g&&!onDeck)for(let a=rng[0];a<rng[1];a++){if(door&&a===M)continue;const b=base(a);if(b!==null&&b<=0){out(a,0,slab('spruce','top'));if(b<0)out(a,b,B('cobblestone_wall'))}}
      if(!roofed)for(const a of S>5?[1,S-2]:[M])if(R(x+a,d,z,121)<.5)out(a,H-2,B('lantern',{hanging:'true'}));
      if(q.up){ // a skirt of roof between the storeys: this is what makes a pagoda
        for(let a=(end[0]?-1:0);a<S+(end[1]?1:0);a++)out(a,H,stairs(m.roof,f));
        for(let a=(end[0]?-2:0);a<S+(end[1]?2:0);a++)out(a,H-1,stairs(m.roof,f),2);
        for(const e2 of[0,1])if(end[e2])out(e2?S+1:-2,H,slab(m.roof),2);
      }else for(const a of S>5?[1,S-2]:[M])out(a,H-1,B('dark_oak_fence'));
      if(door&&v2<.5&&g&&low!==null&&low<=0){out(M-2,Math.min(0,low)+(low<0?0:1),LEAF())}
    }else if(T==='desert'){
      if(!roofed)for(let a=1;a<S-1;a+=2)out(a,H-1,B(m.frame,{axis:d&1?'x':'z'}));
      if(door&&!roofed){const c=['orange_wool','cyan_wool','red_wool','yellow_wool'][Math.floor(v2*4)];for(const a of[M-1,M,M+1])out(a,3,B(a===M?'white_wool':c));out(M+1,2,B('lantern',{hanging:'true'}))}
      if(!g&&live&&!q.up===false&&v>.8&&S>5)for(const a of[M-1,M,M+1]){out(a,0,slab('acacia','top'));for(const r of[1,2])out(a,r,B(r===1?'acacia_trapdoor':'acacia_fence',r===1?{facing:DIRN[d],half:'bottom',open:'true'}:{}));out(a,3,slab('acacia'))}
      if(g&&!door&&low!==null&&low<=0&&v2<.4){out(1,low,B('barrel',{facing:'up',open:'false'}));out(2,low,B('potted_cactus'))}
    }else if(T==='steam'){
      const rod=B('lightning_rod',{facing:'up'}),lie=B('lightning_rod',{facing:d&1?'south':'east'}),btn=B('stone_button',{face:'wall',facing:DIRN[d],powered:'false'}),bottom=g?Math.min(0,low??0):0;
      if(!g&&!balcony)for(let a=rng[0];a<rng[1];a++)out(a,0,slab(m.trim,'bottom'));
      for(let a=1;a<S-1;a+=2)if(!(door||balcony)||Math.abs(a-M)>1)out(a,H-1,stairs(m.trim,f,'top')); // brackets under the cornice
      if(door&&!roofed){for(const a of[M-1,M,M+1])out(a,3,stairs(m.trim,f));for(const a of[M-1,M+1])out(a,2,B('lantern',{hanging:'true'}));if(H>4)out(M,4,B('gold_block'))}
      if(balcony)for(const a of[M-2,M+2])out(a,2,B('lantern',{hanging:'false'}),2);
      if(live&&v>=.8&&H>4){ // a blank wall gets machinery
        if(v2<.3&&S>5){gearAt((a,b,id)=>out(M+a,2+b,id),1,B(m.metal),B('iron_block'));out(M+2,H-2,B(m.alt));out(M-2,1,B(m.alt))}
        else if(v2<.55){for(let a=-1;a<2;a++)for(const r of[1,2,3])out(M+a,r,B(a||r!==2?(a&&r!==2?m.metal:m.alt):'white_concrete'));out(M,2,btn,2);out(M,4,rod);out(M,0,rod)} // a pressure gauge
        else if(v2<.8&&S>5){for(let a=-1;a<2;a++){out(M+a,2,B(a?m.metal:m.alt));out(M+a,3,B(a?m.alt:m.metal))}for(const a of[-1,1]){out(M+a,1,stairs(m.trim,f,'top'));for(let r=4;r<H;r++)out(M+a,r,rod)}out(M,1,B('campfire',{facing:DIRN[d],lit:'true',signal_fire:'false'}))} // a boiler on the wall
        else for(let a=-1;a<2;a++)for(const r of[2,3])out(M+a,r,B('iron_trapdoor',{facing:DIRN[d],half:r===2?'bottom':'top',open:'true'})); // a vent
      }else if(live&&v2<.55){ // pipes with valves, and a run across the top
        const a=v<.5?S-2:1,s=a===1?1:-1;for(let r=bottom;r<H-1;r++)out(a,r,r===2||r===H-2?B(m.alt):rod);if(v2<.3&&S>5&&H>5){for(let k=1;k<S-3;k++)out(a+s*k,H-2,lie);out(a+s*(S-3),H-2,B(m.alt))}out(a,2,btn,2);
      }else if(live&&!g&&q.up===0&&v2>.72){ // a hoist under the roof
        for(const k of[1,2])out(M,H-1,B('stripped_spruce_log',{axis:ax==='x'?'z':'x'}),k);for(let r=2;r<H-1;r++)out(M,r,B('iron_bars'),2);out(M,1,B('barrel',{facing:'up',open:'false'}),2);
      }
      if(g&&!door&&low!==null&&low<=0&&v2>.55){out(1,low,B('barrel',{facing:'up',open:'false'}));out(2,low,B(m.metal));out(2,low+1,rod);if(S>7){out(3,low,B(m.alt));out(S-2,low,B('barrel',{facing:DIRN[d],open:'false'}))}}
    }else{
      if(!g&&!balcony)for(let a=rng[0];a<rng[1];a++)out(a,0,(y&1)?slab(m.trim,'bottom'):v2<.5?slab(m.trim,'top'):0);
      if(door&&!roofed)for(const a of[M-1,M,M+1])out(a,3,a===M?neon(m.neon2):neon(m.neon));
      if(live&&!g&&v2<.34){const a=v<.5?1:S-2;for(let r=0;r<H-1;r++){out(a,r,B('iron_bars'));out(a,r,r%2?neon(m.neon):neon(m.neon2),2)}} // a vertical sign
      else if(live&&v2<.56){const a=S-2;out(a,1,B('light_gray_concrete'));out(a,2,B('iron_trapdoor',{facing:DIRN[d],half:'bottom',open:'false'}))} // air conditioner
      else if(live&&v2<.8){const a=v<.5?1:S-2;for(let r=g?Math.min(0,low??0):0;r<H;r++)out(a,r,B('lightning_rod',{facing:'up'}))} // pipework
      if(g&&!door&&low!==null&&low<=0&&v2>.8){out(1,low,B('purple_concrete'));out(1,low+1,neon(m.neon));out(2,low,B('waxed_cut_copper'))}
    }
  }
  function themeTop(flats,T){ // flat roofs
    if(['end','nether'].includes(flats[0].m.look))return outerTop(flats,T);
    const m=flats[0].m,L=m.look,S=flats[0].S,M=S>>1, mine=(x,z)=>{const o=cellAt(x,T-1,z);return o&&ents[o].c===flats[0].c&&ents[o].flat&&ents[o].Y+ents[o].H===T};
    for(const q of flats){
      const o=q.o,R=k=>rnd(q.X,T,q.Z,k),put=(i,r,k,id)=>{const x=q.X+i,z=q.Z+k;if(!cellAt(x,T+r,z)&&(r===0||kindAt(x,T+r,z)==='air'))set(x,T+r,z,id,o)}, lad=(i,k)=>kindAt(q.X+i,T,q.Z+k)==='ladder';
      for(let i=0;i<S;i++)for(let k=0;k<S;k++)if(!lad(i,k))put(i,0,k,B(L==='desert'||L==='japanese'?m.floor:L==='modern'?m.top:L==='steam'?'dark_oak_planks':(i+k)%4===0?m.panel:m.frame));
      const edge=(i,k)=>DV.some(([a,b])=>!mine(q.X+i+a,q.Z+k+b)&&!cellAt(q.X+i+a,T,q.Z+k+b)), cor=(i,k)=>DV.filter(([a,b])=>!mine(q.X+i+a,q.Z+k+b)).length>1;
      const glassRail=R(130)<.55;
      for(let i=0;i<S;i++)for(let k=0;k<S;k++)if(edge(i,k)){
        if(L==='japanese')put(i,1,k,B(m.trim+'_fence'));
        else if(L==='modern')put(i,1,k,glassRail?B('glass_pane'):slab(m.trim));
        else if(L==='desert'){put(i,1,k,B(m.wall));if(cor(i,k)){put(i,2,k,B(m.wall));put(i,3,k,slab(m.trim))}else if((q.X+i+q.Z+k)&1)put(i,2,k,slab(m.trim))}
        else if(L==='steam'){const d=DV.findIndex(([a,b])=>!mine(q.X+i+a,q.Z+k+b));put(i,1,k,d<0?B(m.metal):stairs(m.trim,opp(d)));if(cor(i,k)){put(i,1,k,B(m.metal));put(i,2,k,B('lightning_rod',{facing:'up'}))}else put(i,2,k,B('iron_bars'))} // a low mansard edge
        else{put(i,1,k,cor(i,k)?B(m.wall):B('iron_bars'));if(cor(i,k))put(i,2,k,neon(m.neon))}
      }
      if(q.up!==0||L==='japanese')continue; const p=R(131), lone=[0,1,2,3].every(d=>!nb(q,d)), clear=(a,b)=>!lad(a,b)&&kindAt(q.X+a,T+1,q.Z+b)==='air';
      if(L==='modern'){
        if(p<.25&&S>5){for(const i of[2,3,4])for(const k of[2,4]){if(clear(i,k)){put(i,1,k,slab(m.trim));put(i,2,k,B('daylight_detector'))}}}
        else if(p<.45){put(M,1,M,B('iron_block'));put(M+1,1,M,B('light_gray_concrete'));put(M,2,M,B('iron_trapdoor',{facing:'north',half:'bottom',open:'false'}))}
        else if(p<.62){for(let k=1;k<S-1;k++)if(clear(S-2,k)){put(S-2,1,k,B(k%2?'grass_block':'smooth_quartz'));if(k%2)put(S-2,2,k,LEAF())}}
        else if(p<.78&&S>5){for(let i=M-1;i<=M+1;i++)for(let k=M-1;k<=M+1;k++){put(i,0,k,B('water'));set(q.X+i,T-1,q.Z+k,B('light_blue_stained_glass'),o)}}
        else if(p<.9)put(M,0,M,B('light_blue_stained_glass'));
      }else if(L==='desert'){
        if(p<.32&&S>5){for(const i of[M-1,M+1])for(const k of[M-1,M+1])for(const r of[1,2])put(i,r,k,B('acacia_fence'));for(let i=M-1;i<=M+1;i++)for(let k=M-1;k<=M+1;k++)put(i,3,k,B(i&1?'orange_wool':'white_wool'));put(M,1,M,B('red_carpet'))}
        else if(p<.6){put(M,1,M,B('barrel',{facing:'up',open:'false'}));put(M,2,M,B('potted_cactus'));put(M+1,1,M,B('hay_block',{axis:'y'}))}
        else if(p<.75)for(let i=M-1;i<=M+1;i++)put(i,1,M,B('orange_carpet'));
      }else if(L==='steam'){
        const smoke=B('campfire',{facing:'north',lit:'true',signal_fire:lone?'true':'false'}),stack=(i,k,h)=>{for(let r=1;r<=h;r++)put(i,r,k,B(r===h||r===2?m.metal:'bricks'));put(i,h+1,k,smoke)}, all=(a,b,c,d)=>{for(let i=a;i<=c;i++)for(let k=b;k<=d;k++)if(!clear(i,k))return false;return true};
        if(p<.3){const h=(lone?5:3)+(S>5?1:0),a=M+(lad(M,M)?1:0);stack(a,M,h);if(S>5){stack(a,M+2<S-1?M+2:M+1,h-2);for(let k=M+1;k<M+2;k++)put(a,2,k,B('lightning_rod',{facing:'south'}))}}
        else if(p<.5&&S>5&&all(M-2,M-2,M+2,M+2)){ // a glass dome on copper ribs
          for(let i=-2;i<3;i++)for(let k=-2;k<3;k++){const d=Math.hypot(i,k);if(d>2.4)continue;const e=Math.max(Math.abs(i),Math.abs(k)),h=e===2?1:e===1?2:3;for(let r=h;r>=(e===2?1:h);r--)put(M+i,r,M+k,!i||!k?B(m.metal):B('yellow_stained_glass'));if(e===2)put(M+i,2,M+k,!i||!k?stairs(m.trim,Math.abs(i)>Math.abs(k)?(i>0?3:1):k>0?0:2):0)}
          for(const i of[-1,1])for(const k of[-1,1])put(M+i,1,M+k,B('yellow_stained_glass'));put(M,4,M,B('lightning_rod',{facing:'up'}))}
        else if(p<.66&&S>5&&all(M-1,M-1,M+1,M+1)){for(const i of[M-1,M+1])for(const k of[M-1,M+1])for(const r of[1,2])put(i,r,k,B('iron_bars'));for(let i=M-1;i<=M+1;i++)for(let k=M-1;k<=M+1;k++){for(const r of[3,4,5])put(i,r,k,B(r===4?m.alt:'spruce_planks'));put(i,6,k,slab(m.trim))}put(M,2,M,B('lightning_rod',{facing:'up'}));put(M,1,M,B('lightning_rod',{facing:'up'}))} // water tank
        else if(p<.8){put(M,1,M,B('polished_andesite'));put(M,2,M,B('iron_bars'));put(M,3,M,B(m.metal));for(const[a,b,e]of[[1,0,0],[-1,0,0],[0,1,1],[0,-1,1]])for(const w of[1,2])if(S>5||w<2)put(M+a*w,3,M+b*w,slab(e?'dark_oak':m.trim,'top'));put(M,4,M,B('lightning_rod',{facing:'up'}))} // a wind rotor
        else if(p<.9&&S>5){put(M,1,M,B('polished_andesite'));put(M,2,M,B(m.metal));for(let e=0;e<3;e++)put(M+e,3+(e>>1),M,B(e===2?m.alt:m.metal));put(M+3,4,M,B('light_blue_concrete'));put(M-1,2,M,B('lantern',{hanging:'false'}));put(M-1,1,M,stairs('dark_oak',3))} // a telescope
        else{put(M,1,M,B(m.metal));put(M+1,1,M,B(m.alt));put(M-1,1,M,B(m.alt));put(M,2,M,B('lightning_rod',{facing:'up'}));put(M+1,2,M,smoke)}
      }else{
        const h=lone?S+3:3;
        if(p<.35){for(let r=1;r<=h;r++)put(M,r,M,r>h-2?B('lightning_rod',{facing:'up'}):B('iron_bars'));for(const[a,b]of DV)put(M+a,h-2,M+b,B('iron_bars'));put(M,h+1,M,neon('red'))}
        else if(p<.55){for(let i=1;i<S-1;i++)for(let r=2;r<=4;r++)put(i,r,M,r===2||r===4||i===1||i===S-2?B('black_concrete'):neon((i+r)%2?m.neon:m.neon2));put(1,1,M,B('iron_bars'));put(S-2,1,M,B('iron_bars'))} // billboard
        else if(p<.72){for(let i=M-1;i<=M;i++)for(let k=M-1;k<=M;k++)for(const r of[1,2,3])put(i,r,k,B(r===2?'waxed_cut_copper':'light_gray_concrete'))}
        else if(p<.86&&S>5)for(let i=M-2;i<=M+2;i++)for(let k=M-2;k<=M+2;k++){const e=Math.max(Math.abs(i-M),Math.abs(k-M));put(i,0,k,e===2?B((i+k)%2?'black_concrete':'verdant_froglight',(i+k)%2?{}:{axis:'y'}):e===1&&k!==M||k===M&&i===M?B('yellow_concrete'):B('black_concrete'))}
        else{put(M,1,M,B('light_gray_concrete'));put(M,2,M,B('iron_trapdoor',{facing:'north',half:'bottom',open:'false'}))}
      }
    }
    if(L!=='desert')for(const q of flats)for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){if(i>=0&&i<S&&k>=0&&k<S)continue;const x=q.X+i,z=q.Z+k;if(!cellAt(x,T-1,z)&&!cellAt(x,T,z))add(x,T,z,L==='modern'?slab(m.trim,'top'):slab(m.trim,'bottom'),q.o)}
  }
  function dome(q){
    const T=q.Y+q.H,{S,m,o}=q,M=S>>1,R=M+.45, hi=q.y>=2?1.35:1;
    for(let i=0;i<S;i++)for(let k=0;k<S;k++){const e=Math.min(i,k,S-1-i,S-1-k)===0,d=Math.hypot(i-M,k-M),x=q.X+i,z=q.Z+k;
      if(d>R-.2){set(x,T,z,B(m.floor),o);if(e){add(x,T+1,z,B(m.wall),o);if((i===0||i===S-1)&&(k===0||k===S-1)){add(x,T+2,z,B(m.wall),o);add(x,T+3,z,slab(m.trim),o)}}continue}
      if(d>R-1.2)set(x,T,z,B(m.band),o);
      const h=Math.sqrt(Math.max(0,R*R-d*d))*hi, lower=Math.sqrt(Math.max(0,R*R-(d+1)*(d+1)))*hi;for(let y=Math.max(1,Math.floor(lower));y<=Math.round(h);y++)add(x,T+y,z,B(m.dome),o)}
    const t=T+Math.round(R*hi);for(const y of[1,2])add(q.X+M,t+y,q.Z+M,y===1?B('gold_block'):B('end_rod',{facing:'up'}),o);
  }
  function curvedRoof(tops,T,L,H0rects){ // shallow eaves that sweep up at the corners, steep towards the ridge
    const {m,S}=tops[0],set2=new Map(tops.map(q=>[q.x+','+q.z,q])),hm=new Map();
    for(const[x0,z0,x1,z1]of H0rects){
      const X0=L.ox+x0*S,X1=L.ox+x1*S+S-1,Z0=L.oz+z0*S,Z1=L.oz+z1*S+S-1;
      for(let x=X0-2;x<=X1+2;x++)for(let z=Z0-2;z<=Z1+2;z++){
        const l=x-X0,r=X1-x,u=z-Z0,w=Z1-z,t=Math.min(l,r,u,w),f=t===u?2:t===w?0:t===l?1:3,flat=(t===u&&t===w)||(t===l&&t===r&&t<=u&&t<=w),tip=Math.min(l,r)<0&&Math.min(u,w)<0?Math.min(l,r)+Math.min(u,w):0;
        const cx=Math.floor((x-L.ox)/S),cz=Math.floor((z-L.oz)/S);if(t<0&&!set2.has(cx+','+cz)&&(cellAt(x,T-1,z)||cellAt(x,T,z)))continue;
        const k=x+','+z,old=hm.get(k);if(!old||t>old.t){const e=set2.get(Math.min(Math.max(cx,x0),x1)+','+Math.min(Math.max(cz,z0),z1));hm.set(k,{x,z,t,f,flat,tip,o:e.o})}
      }
    }
    for(const{x,z,t,f,flat,tip,o}of hm.values()){
      const put=(y,id)=>{if(!cellAt(x,y,z)&&(t>=0||!get(x,y,z)))set(x,y,z,id,o)};
      if(t===-2){put(T-1,slab(m.roof,'top'));if(tip<=-3)put(T,slab(m.roof));if(tip===-4){put(T,B(FULL[m.roof]));put(T+1,slab(m.roof))}}
      else if(t===-1)put(T,slab(m.roof));
      else if(t===0)put(T,B(FULL[m.roof]));
      else{put(T+t,flat?B(FULL[m.roof]):stairs(worn(m.roof,x,T+t,z),f));if(flat)put(T+t+1,slab(m.trim))}
    }
    for(const q of tops){const M=S>>1,e=hm.get((q.X+M)+','+(q.Z+M));if(e&&e.flat&&[0,1,2,3].every(d=>!nb(q,d))){for(const r of[1,2])set(q.X+M,T+e.t+r,q.Z+M,r===1?B('gold_block'):B('lightning_rod',{facing:'up'}),q.o)}}
  }
  function themedDeco(k,h){
    if(FARMS.has(k))return farmPiece(k,h);
    if(FANTASY.has(k))return fantasyDeco(k,h);if(NORTH.has(k))return northDeco(k,h);
    const {p,F,AX,s,x,y,z,o,r}=h, FE=n=>B(n+'_fence'), lampBlock=h.th===5?B('pearlescent_froglight',{axis:'y'}):B('sea_lantern'), box=(a,b,c,d,e,f,id)=>{for(let i=a;i<=d;i++)for(let j=b;j<=e;j++)for(let q=c;q<=f;q++)p(i,j,q,typeof id==='function'?id(i,j,q):id)};
    switch(k){
      // modern
      case'pool':{const w=[2,3,4][s],e=[1,2,3][s];for(let i=-w-1;i<=w+1;i++)for(let j=-e-1;j<=e+1;j++){const rim=Math.abs(i)>w||Math.abs(j)>e;const[a,b]=spot(x,z,r,i,j);if(cellAt(a,y-1,b))continue;set(a,y-1,b,B(rim?'smooth_quartz':'water'),o);if(!rim&&y<=ht(a,b)+1)set(a,y-2,b,B('light_blue_concrete'),o);over(a,y,b,0,o)}p(-w-1,0,0,B('ladder',{facing:DIRN[F(1)]}));p(w+1,0,-1,slab('smooth_quartz'));p(w+1,0,1,LEAF());break}
      case'sunbed':for(let n=0;n<=s;n++){const i=n*3;p(i,0,0,stairs('smooth_quartz',F(0)));p(i,0,1,slab('smooth_quartz'));p(i,0,2,slab('smooth_quartz'));if(n<s||!s){for(const q of[0,1,2])p(i+1,q,0,B('iron_bars'));for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)p(i+1+a,3,b,slab(a||b?'smooth_quartz':'smooth_quartz'))}}break;
      case'streetlight':{const h2=[4,5,7][s];for(let q=0;q<h2;q++)p(0,q,0,B(q?'iron_bars':'gray_concrete'));for(let a=0;a<=1+(s>1);a++)p(a,h2,0,slab('polished_andesite'));p(1+(s>1),h2-1,0,B('sea_lantern'));break}
      case'car':{const c=['red','light_blue','white','yellow'][Math.floor(rnd(x,1,z,140)*4)]+'_concrete',L=2+(s>1);for(const i of[-L+1,L-1])for(const j of[0,2])p(i,0,j,B('black_concrete'));box(-L,1,0,L,1,2,B(c));box(-L+1,2,0,L-2,2,2,(i,j,q)=>B('light_gray_stained_glass'));box(-L+1,3,0,L-2,3,2,slab('smooth_quartz'));for(const j of[0,2]){p(L,1,j,B('sea_lantern'));p(-L,1,j,B('red_stained_glass'))}break}
      case'sculpture':{const n=[2,3,5][s];p(0,0,0,B('light_gray_concrete'));for(let q=1;q<=n;q++){p(q%2?0:1,q,0,B('smooth_quartz'));p(q%2?1:0,q,q%3-1,B('orange_concrete'))}break}
      case'hedge':{const n=1+s;box(-n,0,0,n,0,0,B('smooth_quartz'));box(-n,1,0,n,1+(s>1),0,LEAF());break}
      // japanese
      case'torii':{const w=[1,2,3][s],h2=[3,4,6][s];for(const i of[-w,w])for(let q=0;q<h2;q++)p(i,q,0,q?B('mangrove_log',{axis:'y'}):B('polished_blackstone_bricks'));for(let i=-w-1;i<=w+1;i++){p(i,h2,0,B('mangrove_planks'));p(i,h2+1,0,slab('polished_blackstone_brick'))}for(const i of[-w-1,w+1]){p(i+Math.sign(i),h2+1,0,slab('polished_blackstone_brick','top'))}for(let i=-w+1;i<w;i++)p(i,h2-2+(s?0:1),0,s?B('mangrove_planks'):0);if(s)p(0,h2-1,0,B('mangrove_fence'));break}
      case'toro':p(0,0,0,B('stone_brick_wall'));for(let q=1;q<=s;q++)p(0,q,0,B('stone_brick_wall'));p(0,s+1,0,B('lantern',{hanging:'false'}));p(0,s+2,0,slab('stone_brick'));if(s>0)p(0,s+3,0,B('stone_brick_wall'));break;
      case'koi':{const w=[2,3,4][s];for(let i=-w-1;i<=w+1;i++)for(let j=-w;j<=w;j++){const d=Math.hypot(i/(w+1),j/w)+rnd(x+i,2,z+j,141)*.2;if(d>1.15)continue;const[a,b]=spot(x,z,r,i,j);if(cellAt(a,y-1,b))continue;if(d>.85){over(a,y,b,rnd(a,1,b,142)<.5?slab('stone_brick'):B('andesite'),o)}else{set(a,y-1,b,B('water'),o);if(!get(a,y-2,b))set(a,y-2,b,B('gravel'),o);over(a,y,b,rnd(a,3,b,143)<.18?B('lily_pad'):0,o)}}break}
      case'zen':{const w=[2,3,4][s];for(let i=-w;i<=w;i++)for(let j=-w+1;j<=w-1;j++){const[a,b]=spot(x,z,r,i,j);if(cellAt(a,y-1,b))continue;const e=Math.abs(i)===w||Math.abs(j)===w-1;set(a,y-1,b,B(e?'stone_bricks':(j&1)?'sand':'smooth_sandstone'),o)}p(-1,0,0,B('stone'));p(-1,1,0,s?B('andesite'):0);p(1,0,1,B('mossy_cobblestone'));if(s)p(0,0,-1,LEAF());break}
      case'bamboo':{const n=[3,7,14][s];for(let i=0;i<n;i++){const a=Math.round((rnd(x+i,1,z,144)-.5)*(3+s*2)),b=Math.round((rnd(x,i,z,145)-.5)*(3+s*2)),h2=3+Math.floor(rnd(x+a,2,z+b,146)*(3+s*2));for(let q=0;q<h2;q++)p(a,q,b,B('bamboo',{age:'1',leaves:q>h2-3?'large':'none',stage:'0'}))}break}
      case'bonsai':p(0,0,0,B('smooth_stone'));p(0,1,0,B('cherry_fence'));for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(!s?(!a&&!b):rnd(x+a,1,z+b,147)<.8)p(a,2,b,LEAF('cherry'));if(s)p(0,3,0,LEAF('cherry'));break;
      // desert and seaside
      case'palm':{const h2=[4,6,9][s];let a=0;for(let q=0;q<h2;q++){if(q>h2*.45&&q%2===0)a++;const[X,Z]=spot(x,z,r,Math.min(a,2),0);over(X,y+q,Z,log(h.th===3?'acacia_log':'jungle_log'),o)}const c=Math.min(a,2),n=[2,3,3][s];for(const[u,w]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]])for(let q=1;q<=n-(u&&w?1:0);q++)p(c+u*q,h2-(q>1?q-1:0),w*q,LEAF('jungle'));p(c,h2,0,LEAF('jungle'));break}
      case'cactus':{const n=[1,3,6][s];for(let i=0;i<n;i++){const a=i?Math.round((rnd(x+i,1,z,148)-.5)*(4+s*2)):0,b=i?Math.round((rnd(x,i,z,149)-.5)*(4+s*2)):0;if((a+b)&1&&i)continue;const[X,Z]=spot(x,z,r,a,b);if(cellAt(X,y,Z)||DV.some(([u,w])=>get(X+u,y,Z+w)||get(X+u,y+1,Z+w))||get(X,y,Z))continue;set(X,y-1,Z,B('sand'),o);for(let q=0;q<1+Math.floor(rnd(X,2,Z,150)*3);q++)if(!DV.some(([u,w])=>get(X+u,y+q,Z+w)))over(X,y+q,Z,B('cactus',{age:'0'}),o)}break}
      case'tent':{const w=[2,3,4][s];for(let i=-w;i<=w;i++)for(let j=-w+1;j<=w-1;j++){const q=w-Math.abs(i);p(i,q,j,B((j+9)%2?'orange_wool':'white_wool'));if(j===-w+1&&q>1)for(let t=1;t<q;t++)p(i,t,j,B('white_wool'))}for(let i=-w+2;i<=w-2;i++)for(let j=-w+2;j<w-1;j++)p(i,0,j,B((i+j)&1?'red_carpet':'orange_carpet'));p(0,w-1,0,B('lantern',{hanging:'true'}));break}
      case'oasis':{const w=[2,4,5][s];for(let i=-w-1;i<=w+1;i++)for(let j=-w-1;j<=w+1;j++){const d=Math.hypot(i,j)+rnd(x+i,1,z+j,151);const[a,b]=spot(x,z,r,i,j);if(d>w+1.2||cellAt(a,y-1,b)||ht(a,b)!==y)continue;if(d<w-.4){set(a,y-1,b,B('water'),o);set(a,y-2,b,B('sand'),o)}else{set(a,y-1,b,B(rnd(a,2,b,152)<.5?'sand':'grass_block'),o);if(rnd(a,3,b,153)<.25&&REG[get(a,y-1,b)].name==='grass_block')add(a,y,b,B('fern'),o)}}themedDeco('palm',{...h,p:(a,b,c,id)=>p(a+w,b,c,id),x:spot(x,z,r,w,0)[0],z:spot(x,z,r,w,0)[1],s:Math.min(1,s)});break}
      case'rug':{const w=1+s;for(let i=-w;i<=w;i++)for(let j=-1;j<=1;j++)p(i,0,j,B(Math.abs(i)===w?'yellow_carpet':j?'red_carpet':'orange_carpet'));p(-w,0,-2,B('barrel',{facing:'up',open:'false'}));p(-w,1,-2,B('potted_cactus'));p(w,0,-2,B('hay_block',{axis:'y'}));p(0,0,-2,B('flower_pot'));break}
      case'obelisk':{const n=[3,5,9][s];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)p(i,0,j,i||j?slab('smooth_sandstone'):B('cut_sandstone'));for(let q=1;q<=n;q++)p(0,q,0,B(q%3===0?'cut_sandstone':'smooth_sandstone'));p(0,n+1,0,B('gold_block'));break}
      case'umbrella':{const c=['red','yellow','light_blue','orange'][Math.floor(rnd(x,1,z,154)*4)]+'_wool',w=1+(s>0);for(let q=0;q<3;q++)p(0,q,0,FE('birch'));for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++)if(Math.abs(i)+Math.abs(j)<=w+(s>1)+ (w<2?1:0))p(i,Math.abs(i)+Math.abs(j)<2?3:s?2:3,j,B((i+j)&1?'white_wool':c));p(1,0,1,slab('birch'));p(1,0,2,slab('birch'));if(s)p(-1,0,1,slab('birch')),p(-1,0,2,slab('birch'));break}
      case'lighthouse':{const n=[7,11,17][s],w=[1,2,3][s];for(let q=0;q<n;q++){const e=q<n*.5?w:Math.max(1,w-1);for(let i=-e;i<=e;i++)for(let j=-e;j<=e;j++){const d=Math.hypot(i,j);if(d>e+.35)continue;const rim=d>e-.75;p(i,q,j,rim?B(Math.floor(q/3)%2?'red_concrete':'white_concrete'):0)}}const e=Math.max(1,w-1)+1;for(let i=-e;i<=e;i++)for(let j=-e;j<=e;j++){const d=Math.hypot(i,j);if(d<=e+.35){p(i,n,j,B('smooth_quartz'));if(d>e-.8)p(i,n+1,j,B('iron_bars'));p(i,n+4,j,d<e-.6?B('red_concrete'):slab('red_nether_brick'))}}for(const q of[1,2,3])for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)p(i,n+q,j,i||j?(Math.abs(i)+Math.abs(j)===2||s>1?B('glass_pane'):B('glass_pane')):B('sea_lantern'));p(0,n+5,0,B('lightning_rod',{facing:'up'}));for(const q of[0,1])p(0,q,w,B('birch_door',{facing:DIRN[F(0)],half:q?'upper':'lower',hinge:'left',open:'false'}));break}
      case'icecream':{box(-1,0,0,1,0,0,B('white_concrete'));box(-1,1,0,1,1,0,(i)=>B(i?'pink_concrete':'light_blue_concrete'));for(const i of[-1,1])for(const q of[2])p(i,q,0,FE('birch'));for(let i=-1-(s>0);i<=1+(s>0);i++)for(const j of[-1,0,1])p(i,3,j,B((i+9)%2?'white_wool':'pink_wool'));if(s)p(0,4,0,B('white_concrete')),p(0,5,0,B('pink_wool'));break}
      case'surf':for(let n=0;n<=s+1;n++){const c=['red','yellow','light_blue','lime','orange'][n%5]+'_concrete';for(const q of[0,1,2])p(n,q,0,B(q===1?'white_concrete':c))}p(-1,0,0,FE('birch'));p(-1,1,0,FE('birch'));p(s+2,0,0,FE('birch'));p(s+2,1,0,FE('birch'));break;
      // cyberpunk
      case'neonsign':{const h2=[4,6,9][s],c=['magenta','cyan','lime','orange'][Math.floor(rnd(x,1,z,155)*4)];for(let q=0;q<h2+2;q++)p(0,q,0,B(q<1?'polished_blackstone_bricks':'iron_bars'));for(let q=2;q<h2+2;q++)for(let i=1;i<=1+(s>0);i++)p(i,q,0,(q+i)%3===0?B('black_concrete'):neon(q%2?c:'white'));break}
      case'hologram':{const n=[1,2,3][s];for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)if(Math.hypot(i,j)<=n+.3)p(i,0,j,B(Math.hypot(i,j)>n-.7?'black_concrete':'sea_lantern'));for(let q=2;q<=2+n*2;q++)for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const d=Math.hypot(i,j,q-2-n);if(d<=n+.2&&d>n-.8)p(i,q,j,B(((i+j+q)%2?'cyan':'light_blue')+'_stained_glass'))}break}
      case'vending':for(let n=0;n<=s;n++){const c=['magenta','cyan','lime'][n%3];p(n,0,0,B(c+'_concrete'));p(n,1,0,neon(c));p(n,2,0,slab('polished_blackstone_brick'))}break;
      case'hovercar':{const c=['cyan','magenta','yellow'][Math.floor(rnd(x,1,z,156)*3)],L=2+(s>1);box(-L,2,0,L,2,2,B('gray_concrete'));box(-L+1,1,0,L-1,1,2,(i,j,q)=>q===1?0:neon(c));box(-L+1,3,0,L-1,3,2,(i)=>neon(i>0?'light_blue':'black'));p(L+1,2,1,neon('white'));p(-L-1,2,0,neon('red'));p(-L-1,2,2,neon('red'));break}
      case'noodles':{const w=1+s;box(-w,0,0,w,0,0,B('black_concrete'));box(-w,1,0,w,1,0,slab('deepslate_tile'));for(const i of[-w,w])for(let q=0;q<4;q++)p(i,q,-2,B('iron_bars'));box(-w,4,-2,w,4,1,(i)=>neon((i+9)%2?'red':'orange'));box(-w,0,-3,w,3,-3,B('purple_concrete'));for(let i=-w+1;i<w;i++)p(i,3,1,B('lantern',{hanging:'true'}));for(let i=-w;i<=w;i++)p(i,0,2,slab('polished_blackstone_brick'));p(0,5,1,neon('magenta'));break}
      case'pylon':{const n=[4,7,11][s];p(0,0,0,B('polished_blackstone_bricks'));for(let q=1;q<=n;q++)p(0,q,0,q%3===0?B('ochre_froglight',{axis:'y'}):B('deepslate_tile_wall'));for(const[a,b]of[[1,0],[-1,0]])for(let e=1;e<=1+s;e++)p(a*e,n-1,b*e,B('iron_bars'));p(0,n+1,0,B('lightning_rod',{facing:'up'}));break}
    }
  }
