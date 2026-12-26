  // ---- cloth of awnings and stalls; in the neon theme a thin dark roof with a lit strip along its edge
  function drape(x,y,z,colour,striped,edge,o){
    if(SK!==5){over(x,y,z,B(striped?colour:'white_wool'),o);return}
    over(x,y,z,slab('polished_blackstone_brick','top'),o);if(edge)over(x,y+1,z,B(NEONCLOTH[colour]+'_stained_glass_pane'),o);
  }
  // ---- rooms of different sizes become one house
  function joinRooms(){
    const done=new Set();
    for(const q of rooms)for(let d=0;d<4;d++){
      if(nb(q,d)!==-1)continue; const meet=new Map();
      for(let a=1;a<q.S-1;a++){const[x,z]=at(q,d,a,1),[ix2,iz2]=at(q,d,a,2),seenE=new Set();for(let y=q.Y;y<q.Y+q.H;y++){const o=cellAt(x,y,z);if(!o||seenE.has(o))continue;seenE.add(o);const e=ents[o];if(e.l===q.l||cellAt(ix2,Math.max(q.Y,e.Y)+1,iz2)!==o)continue;
        const i=d&1?z-e.Z:x-e.X;if(i<1||i>e.S-2)continue;if(!meet.has(o))meet.set(o,[]);meet.get(o).push(a)}}
      for(const[o,cols]of meet){
        const e=ents[o],key=Math.min(o,q.o)+'|'+Math.max(o,q.o),df=e.Y-q.Y; if(done.has(key)||Math.abs(df)>2)continue; done.add(key);
        const lo=Math.max(q.Y,e.Y),hi=Math.min(q.Y+q.H,e.Y+e.H)-1; if(hi-lo<2)continue; // needs head height on both sides
        const same=e.c===q.c, mid=cols[cols.length>>1], span=same?cols:[mid];
        for(const a of span){
          // from the neighbour's inside, through both walls, to ours
          const inside=[at(q,d,a,2),at(q,d,a,1),at(q,d,a,0),at(q,d,a,-1)], own2=[o,o,q.o,q.o], top=Math.max(lo+2,same?hi-1:0);
          for(const k of[1,2]){const[x,z]=inside[k];for(let y=lo+1;y<=top;y++)set(x,y,z,0,own2[k])}
          if(df){ // a step or two inside the opening
            const up=df>0?d:opp(d),order=df>0?[3,2]:[0,1],m=q.m,base=Math.min(q.Y,e.Y),n=Math.abs(df),wood=STID[m.trim]!==undefined||SINCE[m.trim+'_stairs']?m.trim:'spruce';
            for(let s=0;s<n;s++){const k=order[2-n+s],[x,z]=inside[k];for(let y=base+1;y<=base+s;y++)set(x,y,z,B(m.floor||'spruce_planks'),own2[k]);set(x,base+1+s,z,stairs(wood,up),own2[k]);for(let y=base+2+s;y<=base+3+s;y++)if(y<hi+1&&kindAt(x,y,z)!=='air'&&k!==0&&k!==3)set(x,y,z,0,own2[k])}
          }
        }
        finds.add(same?'Joined house':'Shared doorway');
      }
    }
  }
  function joinFloors(){ // a room of another size on top: a ladder on a post leads up into it
    const done=new Set();
    for(const e of rooms){
      if(e.g||e.Y<4||done.has(e.o))continue; let best=null;
      for(let i=1;i<e.S-1&&!best;i++)for(let k=1;k<e.S-1&&!best;k++){
        const x=e.X+i,z=e.Z+k,o=cellAt(x,e.Y-1,z),q=ents[o]; if(!o||!q.cell||q.l===e.l||q.Y+q.H!==e.Y)continue;
        const a=x-q.X,b=z-q.Z; if(a<1||b<1||a>q.S-2||b>q.S-2||kindAt(x,e.Y+1,z)!=='air'||(i===e.M&&k===e.M))continue;
        for(let d=0;d<4;d++){const p=x+DV[d][0],r=z+DV[d][1],u=p-q.X,w=r-q.Z;if(cellAt(p,e.Y-1,r)!==o||cellAt(p,e.Y,r)!==e.o||(u===q.M&&w===q.M))continue;let ok=!DV.some(([g,h])=>[q.Y+1,e.Y+1].some(y=>kindAt(x+g,y,z+h)==='door'||kindAt(p+g,y,r+h)==='door'));for(let y=q.Y+1;y<e.Y;y++)if(kindAt(x,y,z)!=='air'||(kindAt(p,y,r)!=='air'&&!cube(get(p,y,r))))ok=false;if(ok){best=[x,z,d,p,r,q];break}}
      }
      if(!best)continue; done.add(e.o);const[x,z,d,p,r,q]=best;
      for(let y=q.Y+1;y<e.Y;y++)if(!cube(get(p,y,r)))set(p,y,r,beam(q.m),q.o);
      for(let y=q.Y+1;y<=e.Y;y++)set(x,y,z,B('ladder',{facing:DIRN[opp(d)]}),y<e.Y?q.o:e.o); finds.add('Linked floors');
    }
  }
  // ---- surprises: designs that only certain arrangements bring out
  function grandDoors(){ // a straight terrace of four or more: the middle house gets a portico
    for(const q of rooms){
      if(!q.g)continue;for(const ax of[0,1]){
        const f=ax?2:1,b=opp(f),s=ax?1:2,same=(r,d)=>nb(r,d)===r.c; if(same(q,b)||same(q,s)||same(q,opp(s)))continue;
        const row=[q];for(let r=q;same(r,f);){r=byKey.get(r.l+':'+(r.x+DV[f][0])+','+r.y+','+(r.z+DV[f][1]));if(same(r,s)||same(r,opp(s))){row.length=0;break}row.push(r)}
        if(row.length<4)continue; const c=row[row.length>>1];
        for(const d of[s,opp(s)]){const[x,z]=at(c,d,c.M,1),[x2,z2]=at(c,d,c.M,2);if(nb(c,d)||wet(x,z)||wet(x2,z2)||standAt(x,z)>c.Y||c.Y-standAt(x,z)>2||surf.has(x+','+z)||shelter.has(c.o*4+d))continue;doors.add(c.o*4+d);grand.set(c.o*4+d,c);break}
      }
    }
  }
  function portico(q,d){
    const {S,H,M,m,Y,o}=q,w=S>5?2:1,f=opp(d),mat=FULL[m.trim]?m.trim:'stone_brick',pil=m.look==='cyber'?neon(m.neon):m.t===1?B('quartz_pillar',{axis:'y'}):m.castle?B('stone_bricks'):beam(m);
    for(let a=M-w-1;a<=M+w+1;a++)for(const k of[1,2,3]){
      const[x,z]=at(q,d,a,k); if(cellAt(x,Y+1,z))continue; const g=ht(x,z);
      if(k<3){for(let r=1;r<H-1;r++)over(x,Y+r,z,0,o);over(x,Y,z,B(FULL[mat]),o);for(let y=Y-1;y>=g;y--)over(x,y,z,B(FULL[mat]),o);over(x,Y+H-1,z,B(FULL[mat]),o);const rise=w+1-Math.abs(a-M);for(let r=0;r<rise;r++)if(!cellAt(x,Y+H+r,z))over(x,Y+H+r,z,r===rise-1&&a!==M?stairs(mat,d&1?(a<M?2:0):(a<M?1:3)):B(FULL[mat]),o)}
      else for(let r=0;Y-r>=g;r++){const[x3,z3]=at(q,d,a,3+r);if(!cellAt(x3,Y-r,z3)&&Y-r>=ht(x3,z3))over(x3,Y-r,z3,stairs(mat,f),o)}
    }
    for(const a of w>1?[M-w-1,M-1,M+1,M+w+1]:[M-2,M+2]){const[x,z]=at(q,d,a,2);if(cellAt(x,Y+1,z))continue;for(let r=1;r<H-1;r++)over(x,Y+r,z,pil,o)}
    const[x,z]=at(q,d,M,2);add(x,Y+H-2,z,B('lantern',{hanging:'true'}),o);const[u,v]=at(q,d,M,2);over(u,Y+H+w+1,v,B(m.t===5?'verdant_froglight':'gold_block',m.t===5?{axis:'y'}:{}),o);
    finds.add('Grand entrance');
  }
  function surprises(){
    for(const[k,q]of grand)portico(q,k&3);
    const lone=q=>[0,1,2,3].every(d=>!nb(q,d)), crown=new Set(); // one crowning piece per building, nearest its middle
    for(const g of groups){const c=g.filter(q=>q.up===0&&[0,1,2,3].every(d=>nb(q,d)===q.c&&nb(q,d,1)<=0));if(!c.length)continue;const ax=g.reduce((s,q)=>s+q.x,0)/g.length,az=g.reduce((s,q)=>s+q.z,0)/g.length;c.sort((a,b)=>Math.hypot(a.x-ax,a.z-az)-Math.hypot(b.x-ax,b.z-az));crown.add(c[0])}
    for(const q of rooms){
      const {S,H,M,m,X,Y,Z,o}=q,T=Y+H;
      // 1. a slim tower of five storeys or more
      if(q.up===0&&q.y>=4&&[0,1,2].every(k=>{const r=byKey.get(q.l+':'+q.x+','+(q.y-k)+','+q.z);return r&&lone(r)})){
        if(m.castle){for(const[a,b]of[[0,0],[S-1,0],[0,S-1],[S-1,S-1]]){set(X+a,T+1,Z+b,B('stone_bricks'),o);set(X+a,T+2,Z+b,B('campfire',{facing:'north',lit:'true',signal_fire:'true'}),o)}finds.add('Beacon tower')}
        else if(m.t===6)northernLights(q,T);
        else if(m.t===8){ // a ring of runes that burns all night
          for(let i=-2;i<S+2;i++)for(let k=-2;k<S+2;k++){const e=Math.hypot(i-M,k-M);if(e<=M+2.4&&e>M+1.3)add(X+i,Y+2,Z+k,B((i+k*3+20)%4===0?'sea_lantern':'gold_block'),o)}for(const[a,b]of[[0,0],[S-1,0],[0,S-1],[S-1,S-1]]){let y=T;while(get(X+a,y,Z+b)&&y<T+12)y++;over(X+a,y,Z+b,B('gold_block'),o);over(X+a,y+1,Z+b,B('campfire',{facing:'north',lit:'true',signal_fire:'true'}),o)}finds.add('Rune beacon')}
        else if(m.t===9){ // a star held in a crown of branches
          let y=T+S+6;while(y>T&&!get(X+M,y,Z+M))y--;for(let r=1;r<5;r++)set(X+M,y+r,Z+M,B('birch_fence'),o);for(const[a,b]of DV)for(let r=0;r<5;r++){const e=Math.round(Math.sin((r+.6)/5*3.1)*2.4);add(X+M+a*e,y+3+r,Z+M+b*e,LEAF('birch'),o)}set(X+M,y+5,Z+M,B('sea_lantern'),o);for(const[a,b]of DV)over(X+M+a,y+5,Z+M+b,B('white_stained_glass'),o);over(X+M,y+6,Z+M,B('white_stained_glass'),o);finds.add('Star lantern')}
        else if(m.t===10)soulBeacon(q,T);else if(m.t===11)voidSpire(q,T);
        else if(!m.look){ // clock faces below an open belfry
          const c=byKey.get(q.l+':'+q.x+','+(q.y-1)+','+q.z),R=S>5?2:1,cy=c.Y+2;
          for(let d=0;d<4;d++){
            for(let a=-R-1;a<=R+1;a++)for(let b=-R;b<=R;b++)for(const k of[1,2]){const[x1,z1]=at(c,d,M+a,k);if(cy+b<T)over(x1,cy+b,z1,0,o)}
            for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++){if(R>1&&Math.abs(a)+Math.abs(b)===4)continue;const rim=R>1&&Math.max(Math.abs(a),Math.abs(b))===R,[x,z]=at(c,d,M+a,1),hand=!a&&b>=0||!b&&a>0;over(x,cy+b,z,B(rim?'gold_block':hand?'black_concrete':'smooth_quartz'),c.o)}
            for(let a=1;a<S-1;a++)for(let r=1;r<H-1;r++){const[x,z]=at(q,d,a,0),[x1,z1]=at(q,d,a,1);if(r<3)over(x1,Y+r,z1,0,o);set(x,Y+r,z,r===1?B('dark_oak_fence'):r===H-2&&(a===1||a===S-2)?stairs(m.trim,d&1?(a===1?0:2):(a===1?3:1),'top'):0,o)}
          }
          set(X+M,Y+H-1,Z+M,B('dark_oak_planks'),o);set(X+M,Y+H-2,Z+M,B('bell',{attachment:'ceiling',facing:'north',powered:'false'}),o);finds.add('Clock tower');
        }else if(m.look==='modern'){
          for(let i=0;i<S;i++)for(let k=0;k<S;k++){for(let r=1;r<4;r++)if(get(X+i,T+r,Z+k)&&i&&k&&i<S-1&&k<S-1)set(X+i,T+r,Z+k,0,o);const e=Math.hypot(i-M,k-M);set(X+i,T,Z+k,B(Math.round(e)===M?'yellow_concrete':Math.abs(i-M)===1&&Math.abs(k-M)<2||i===M&&k===M?'white_concrete':'gray_concrete'),o)}
          for(const a of[0,S-1])for(const b of[0,S-1])set(X+a,T+1,Z+b,B('red_stained_glass'),o);finds.add('Helipad');
        }else if(m.look==='japanese'){
          let y=T+S+2;while(y>T&&!get(X+M,y,Z+M))y--;for(let r=1;r<=6;r++)set(X+M,y+r,Z+M,r===6?B('gold_block'):B('lightning_rod',{facing:'up'}),o);for(const r of[2,4])for(const[a,b]of DV)add(X+M+a,y+r,Z+M+b,slab('waxed_cut_copper'),o);finds.add('Golden pagoda');
        }else if(m.look==='desert'){
          for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++)if((i<0||k<0||i===S||k===S)){over(X+i,Y,Z+k,B(m.band),o);over(X+i,Y+1,Z+k,B('acacia_fence'),o);add(X+i,Y-1,Z+k,stairs(m.trim,k<0?2:k===S?0:i<0?1:3,'top'),o)}
          let y=T+S+4;while(y>T&&!get(X+M,y,Z+M))y--;for(const r of[1,2])set(X+M,y+r,Z+M,B(r===2?'gold_block':'acacia_fence'),o);finds.add('Minaret');
        }else if(m.look==='steam'){
          const c=byKey.get(q.l+':'+q.x+','+(q.y-1)+','+q.z),G2=S>5?2:1,cy=c.Y+2;for(let d=0;d<4;d++){for(let a=-G2-1;a<=G2+1;a++)for(let b=-G2-1;b<=G2+1;b++){const[x1,z1]=at(c,d,M+a,1);over(x1,cy+b,z1,0,o)}gearAt((a,b,id)=>{const[x1,z1]=at(c,d,M+a,1);over(x1,cy+b,z1,id,o)},G2,B(m.metal),B('gold_block'))}
          for(let r=1;r<6;r++)for(const i of[1,S-2]){over(X+i,T+r,Z+1,B(r===5?m.metal:'bricks'),o)}for(const i of[1,S-2])over(X+i,T+6,Z+1,B('campfire',{facing:'north',lit:'true',signal_fire:'true'}),o);finds.add('Clockwork tower');
        }else{
          const R=M+2.4;for(let i=-3;i<S+3;i++)for(let k=-3;k<S+3;k++){const e=Math.hypot(i-M,k-M);if(e<=R+.5&&e>R-.6)for(const[y,c]of[[Y+2,m.neon],[Y-2,m.neon2]])add(X+i,y,Z+k,neon(c),o)}
          for(let r=1;r<14;r++)set(X+M,T+r,Z+M,r===1?B('sea_lantern'):neon(r%3?m.neon2:'white'),o);finds.add('Neon halo');
        }
      }
      // 2. a room with neighbours on all four sides, open to the sky: a cupola over the crossing
      if(crown.has(q)){
        let y=T+S+6;while(y>=T&&!get(X+M,y,Z+M))y--; const full3=[[1,1],[1,-1],[-1,1],[-1,-1]].every(([a,b])=>C(q.l,q.x+a,q.y,q.z+b)===q.c);
        if(q.flat&&full3){for(let i=0;i<S;i++)for(let k=0;k<S;k++){const e=Math.min(i,k,S-1-i,S-1-k);for(let r=1;r<5;r++)if(get(X+i,T+r,Z+k)&&!cellAt(X+i,T+r,Z+k))set(X+i,T+r,Z+k,0,o);if(kindAt(X+i,T,Z+k)!=='ladder')set(X+i,T,Z+k,e?0:B(m.castle?'stone_bricks':m.wall),o);set(X+i,T+1+e,Z+k,e===M?B('sea_lantern'):m.look==='cyber'?neon(e%2?m.neon:m.neon2):B('light_blue_stained_glass'),o)}finds.add('Glass atrium')}
        else{const rf=FULL[m.roof]||'stone_bricks',post=m.look==='cyber'?B('iron_bars'):m.look==='desert'?B('acacia_fence'):m.look==='modern'?B('iron_bars'):B('dark_oak_fence');
          for(let i=-1;i<2;i++)for(let k=-1;k<2;k++){let b=y;while(b>=T&&!get(X+M+i,b,Z+M+k)){set(X+M+i,b,Z+M+k,B(m.wall),o);b--}set(X+M+i,y+1,Z+M+k,B(m.wall),o);if(i&&k)for(const r of[2,3])set(X+M+i,y+r,Z+M+k,post,o);set(X+M+i,y+4,Z+M+k,i||k?slab(m.roof):B(rf),o)}
          set(X+M,y+3,Z+M,B('lantern',{hanging:'true'}),o);set(X+M,y+5,Z+M,slab(m.roof),o);set(X+M,y+6,Z+M,B('lightning_rod',{facing:'up'}),o);finds.add('Cupola')}
      }
      // 3. two upper floors facing each other across a lane
      if(q.y>=1&&q.y<4)for(const d of[1,2]){
        if(nb(q,d)||nb(q,d,-1)||gateAt.has(q.o+'|'+d))continue;const e=byKey.get(q.l+':'+(q.x+2*DV[d][0])+','+q.y+','+(q.z+2*DV[d][1]));if(!e||rnd(q.X,Y,q.Z+d,170)>.85)continue;const t=m.t,y=Y+H-2;
        let ok=true;for(let k=1;k<=S;k++){const[x,z]=at(q,d,M,k);if(cellAt(x,y,z)||cellAt(x,y+1,z))ok=false}if(!ok||surf.has(at(q,d,M,1)+''))continue;
        const cols=['red','yellow','light_blue','lime','orange','white'];
        for(let k=1;k<=S;k++){const[x,z]=at(q,d,M,k),h=rnd(x,y,z,171);
          if(t===3){for(const a of[-1,0,1]){const[p,r]=at(q,d,M+a,k);over(p,y+1,r,B(a?'white_wool':k&1?'orange_wool':'cyan_wool'),o)}}
          else if(t===5){over(x,y+1,z,B((k&1?m.neon:m.neon2)+'_stained_glass_pane'),o)}
          else{over(x,y+1,z,B(t===1||t===11?'iron_bars':t===2?'spruce_fence':t===10?'nether_brick_fence':'dark_oak_fence'),o);if(t===2||t===1||t>5){if(k%2===0)over(x,y,z,B(t===1?'sea_lantern':'lantern',t===1?{}:{hanging:'true'}),o)}else if(k>1&&k<S&&h<.8)over(x,y,z,B(cols[Math.floor(h*7.4)%6]+'_stained_glass_pane'),o)}
        }
        finds.add(t===0||t===4?'Washing line':t===3?'Shaded lane':'Lights over the lane');
      }
      // 4. a gateway: a room arching over a road
      if(!q.g&&!C(q.l,q.x,q.y-1,q.z))for(const d of[0,1])if(nb(q,d,-1)&&nb(q,opp(d),-1)){
        let road=false;for(let a=0;a<S;a++)if(pathAt(X+a,Z+M)||pathAt(X+M,Z+a))road=true;if(!road)continue;
        add(X+M,Y-1,Z+M,B('lantern',{hanging:'true'}),o);
        for(const s of[cw(d),ccw(d)])for(const a of[M-1,M,M+1]){const[x,z]=at(q,s,a,0);if(m.castle){for(const r of[1,2])add(x,Y-r,z,B('iron_bars'),o)}else if(a!==M){const[x1,z1]=at(q,s,a,1);add(x1,Y,z1,m.look==='cyber'?neon(m.neon):B('red_wool'),o);add(x1,Y-1,z1,B(m.look==='cyber'?m.neon2+'_stained_glass_pane':'red_wool'),o)}}
        finds.add('Gateway');
      }
    }
  }
  function treehouse(q){ // a single room high in the air grows a trunk instead of stilts
    const {X,Y,Z,S,M,m,o}=q,r=S>5?1:0,tech=m.t===1||m.t===5,cx=X+M,cz=Z+M,g=ht(cx,cz),bark=tech?0:m.t===10?'crimson_stem':m.t===11?'purpur_pillar':m.t===2?'cherry_log':m.t===3?'acacia_log':'oak_log',lf=m.t===2?'cherry':m.t===3?'acacia':'oak';
    for(let i=-r;i<=r;i++)for(let k=-r;k<=r;k++)if(!r||Math.abs(i)+Math.abs(k)<2)down(cx+i,Y-1,cz+k,(a,y,b)=>tech?((y-g)%5===3?(m.t===5?neon(m.neon):B('sea_lantern')):B(m.wall)):log(bark),o);
    if(!tech){
      for(const[a,b]of DV){for(let e=r+1;e<=M+1;e++)add(cx+a*e,Y-1-(e<M?1:0),cz+b*e,log(bark,a?'x':'z'),o);for(let y=0;y<2+r;y++)add(cx+a*(r+1),g+y,cz+b*(r+1),log(bark),o);add(cx+a*(r+2),g,cz+b*(r+2),log(bark,a?'x':'z'),o)}
      for(let i=-M-3;i<=M+3;i++)for(let k=-M-3;k<=M+3;k++)for(let y=-3;y<=3;y++){const e=Math.max(Math.abs(i),Math.abs(k)),h=rnd(cx+i,Y+y,cz+k,172);if(e<M&&y<-1&&h<.35||e>=M&&h<.62-(e-M)*.13-Math.abs(y+1)*.09)add(cx+i,Y+y-1,cz+k,m.t===10?B(h<.06?'shroomlight':'nether_wart_block'):m.t===11?B(h<.3?'purple_stained_glass':'magenta_stained_glass'):LEAF(lf),o)}
    }else for(let i=-M;i<=M;i++)for(let k=-M;k<=M;k++)if(Math.abs(i)+Math.abs(k)<=M)add(cx+i,Y-1,cz+k,B(m.wall),o);
    const lx=cx+r+1;let y0=ht(lx,cz);for(let y=y0;y<=Y;y++){if(!isOp(get(lx-1,y,cz))&&y<Y)continue;if(y<Y)over(lx,y,cz,B('ladder',{facing:'east'}),o);else set(lx,y,cz,B('ladder',{facing:'east'}),o)}
    finds.add(tech?'Tower on a stem':'Tree house');
  }
