  // ---- town walls: over hill and water, with towers, and a gate wherever a road goes through
  function buildWall(it,o){
    skin(0);
    const K=WALLS[it.th||0],s=it.s,hw=WALLHW[s],HW=WALLH[s],line=wallLine(it),{N,cols,corners,point,near}=line,TR0=TOWERR[s],wrap=i=>it.c?((i%N)+N)%N:Math.max(0,Math.min(N-1,i)),low=TOP-14;
    if(N<4)return;const mid=[...Array(N)],G0=new Int16Array(N).fill(-99),road=new Uint8Array(N),damp=new Uint8Array(N),all=[...cols.values()];
    for(const c of all){if(c.D>hw+.35)continue;const h=ht(c.x,c.z);if(h>G0[c.i])G0[c.i]=h;if(c.D<.71){const t=town.paths.get(c.x+','+c.z)||0,k=t%100;if(t!==4&&k&&k!==8&&(k<15||k===19||k===20))road[c.i]=1;if(t===4)damp[c.i]=1}}
    for(let i=0;i<N;i++)if(G0[i]<-9)G0[i]=G0[wrap(i-1)]>-9?G0[wrap(i-1)]:ht(...point(i));
    // gates: stretches of road across the wall, or the one that was asked for
    const gates=[];if(it.gate!==undefined)for(let i=-1;i<2;i++)road[wrap(it.gate+i)]=1;
    for(let i=0;i<N;i++){if(!road[i]||it.c&&i===0&&road[N-1]&&!road.every(v=>v))continue;let b=i;while(b-i<N&&(it.c||b+1<N)&&(road[wrap(b+1)]||road[wrap(b+2)]&&(it.c||b+2<N)))b++;const n=b-i+1;if(n<15&&(it.c||i>1&&b<N-2))gates.push({a:i,b,n,mid:(i+b)>>1});if(b>=N)break;i=b}
    const span=(i,g)=>{for(const e of it.c?[0,N,-N]:[0]){if(i+e>=g.a&&i+e<=g.b)return 0;}return Math.min(...(it.c?[0,N,-N]:[0]).map(e=>Math.max(g.a-(i+e),(i+e)-g.b)))};
    // towers: on every corner and end, and along the longer stretches
    const towers=[];for(const c of corners)if(!towers.some(t=>Math.hypot(t.x-c.x,t.z-c.z)<TR0*2+4))towers.push({...c,big:true});
    const far=(i,j)=>{const d=Math.abs(i-j);return it.c?Math.min(d,N-d):d},stops=towers.map(t=>t.i).sort((a,b)=>a-b);
    const runs=stops.length?stops.map((a,n)=>[a,n+1<stops.length?stops[n+1]:it.c?stops[0]+N:a]):[[0,N]],step=[24,28,34][s];
    for(const[a,b]of runs){const k=Math.max(stops.length?0:3,Math.round((b-a)/step)-(stops.length?1:0)),n=stops.length?k+1:k;for(let j=stops.length?1:0;j<n&&k>0;j++){const w=Math.round(a+(b-a)*j/n);
      for(const e of[0,1,-1,2,-2,3,-3,5,-5,7,-7,9,-9]){const i=wrap(w+e);if(damp[i]||gates.some(g=>span(i,g)<TR0+(s?5:3))||towers.some(t=>far(t.i,i)<TR0*2+4))continue;const[x,z]=point(i);towers.push({x,z,i,big:!stops.length});break}}}
    const hall=t=>{const h=ht(t.x,t.z);for(let i=-TR0;i<=TR0;i++)for(let k=-TR0;k<=TR0;k++)if(cellAt(t.x+i,h+1,t.z+k)||!inWorld(t.x+i,t.z+k))return true;return false},up=towers.filter(t=>!hall(t));
    // the height of the walk: never less than it should be over the ground, and rising one step at a time
    const T=new Int16Array(N),rise=src=>{for(let i=0;i<N;i++){let v=-99;for(let e=-16;e<=16;e++){const j=i+e;if(!it.c&&(j<0||j>=N))continue;v=Math.max(v,src[wrap(j)]-Math.abs(e))}T[i]=Math.min(low,v)}};
    const T0=G0.map(h=>h+HW);rise(T0);for(let n=0;n<2;n++){const t1=T.slice();for(const t of up){let v=0;for(let e=-TR0-1;e<=TR0+1;e++)v=Math.max(v,t1[wrap(t.i+e)]);for(let e=-TR0-1;e<=TR0+1;e++)t1[wrap(t.i+e)]=v}rise(t1)}
    const tone=(l,x,y,z)=>{const r=rnd(x,y,z,9);return B(l.find(m=>r<=m[0])[1])},toDir=(a,b)=>Math.abs(a)>Math.abs(b)?(a>0?1:3):(b>0?2:0);
    const inward=c=>{const[a,b]=[c.x-(c.g.a+c.g.u*Math.max(0,Math.min(c.g.l,(c.x-c.g.a)*c.g.u+(c.z-c.g.b)*c.g.w))),c.z-(c.g.b+c.g.w*Math.max(0,Math.min(c.g.l,(c.x-c.g.a)*c.g.u+(c.z-c.g.b)*c.g.w)))];return toDir(-a,-b)};
    const base=K.high||2,lamp=K.lamp?B(K.lamp,K.lamp.endsWith('froglight')?{axis:'y'}:{}):LOW,wetRun=new Int16Array(N).fill(-1);for(let i=0,n=0;i<N;i++){n=damp[i]?n+1:0;if(damp[i])wetRun[i]=n-1}
    for(const c of all){
      const {x,z,i,d,D}=c;if(!inWorld(x,z))continue;const g=ht(x,z),t=T[i],w=!!wet(x,z),rim=D>hw-.7,out=it.c?d>0:true,arch=damp[i]&&wetRun[i]%7>1;
      if(D<=hw+.35){
        const y0=arch&&w?Math.min(g+3,t-2):g;if(w&&!arch)down(x,g-1,z,(a,b,e)=>tone(K.base,a,b,e),o);
        if(K.logs&&rim&&out){const tip=t+1+(rnd(x,1,z,642)<.5?1:0);for(let y=y0;y<=tip;y++)over(x,y,z,log(K.logs),o);over(x,tip+1,z,B('spruce_fence'),o);continue}
        for(let y=y0;y<t;y++)over(x,y,z,y===t-1?B(K.walk):y-g<base?tone(K.base,x,y,z):y===t-2&&K.band&&rim?B(K.band):tone(K.m,x,y,z),o);
        if(rim&&out){over(x,t,z,B(K.par),o);if(K.cap)over(x,t+1,z,slab(K.cap),o);else if(!K.plain&&i%4<2)over(x,t+1,z,B(K.par),o)}
        else if(rim){over(x,t,z,B(K.rail),o);if(i%12===6)over(x,K.lamp?t:t+1,z,lamp,o)}
        else if(i%12===6&&!it.c&&D<.5&&hw>1)over(x,t-1,z,B(K.lamp||'glowstone')===0?0:lamp===LOW?B('jack_o_lantern',{facing:'south'}):lamp,o);
        if(!rim)for(const e of[1,-1]){const n=wrap(i+e);if(n!==i&&T[n]===t+1){over(x,t,z,stairs(K.trim,toDir(c.g.u*e,c.g.w*e)),o);break}} // steps where the walk climbs
      }else if(D<=hw+1.3){
        if(s&&!K.logs&&out&&get(x,t-1,z)===0)add(x,t-1,z,stairs(K.trim,inward(c),'top'),o);
        if(!w&&!K.logs&&!town.paths.has(x+','+z)&&!surf.has(x+','+z))add(x,g,z,stairs(FULL[K.trim]&&K.base!==COB&&K.base!==SB?K.trim:'cobblestone',inward(c)),o);
        if(s&&out&&!K.logs&&i%24>10&&i%24<13&&!gates.some(q=>span(i,q)<5))for(let r=2;r<5;r++)add(x,t-r,z,B(r===4&&i%24===12?'white_wool':K.flag),o);
      }
    }
    for(const q of gates){ // two stout turrets, and later the way through
      if(!s)continue;for(const c of all){if(c.d<hw-.7||c.D>hw+2.35||cellAt(c.x,ht(c.x,c.z),c.z)||wet(c.x,c.z))continue;const e=span(c.i,q);if(e<1||e>3||!inWorld(c.x,c.z))continue;const t=T[c.i]+2;for(let y=ht(c.x,c.z);y<t;y++)over(c.x,y,c.z,y===t-3&&K.band?B(K.band):y-ht(c.x,c.z)<base?tone(K.base,c.x,y,c.z):K.logs?log(K.logs):tone(K.m,c.x,y,c.z),o);
        if(e===2){if(c.D>hw+1.3)over(c.x,t,c.z,B(K.rail),o);else if(c.D>hw+.3)over(c.x,t,c.z,B(K.par),o)}else over(c.x,t,c.z,B(K.par),o);if(e===2&&c.D>hw+1.3)over(c.x,t+1,c.z,lamp,o)}
    }
    for(const t of up)wallTower(t);
    for(const q of gates){
      const oh=Math.min(HW-2,q.n<4?3:q.n<6?4:5+(s>1&&q.n>7?1:0));
      for(const c of all){if(span(c.i,q)>0||c.D>hw+2.35)continue;const{x,z}=c,g=ht(x,z),top=Math.min(g+oh,T[c.i]-1),edge=q.n>2&&(it.c?far(c.i,wrap(q.a))===0||far(c.i,wrap(q.b))===0:c.i===q.a||c.i===q.b),mine=y=>inb(x,y,z)&&own[ix(x,y,z)]===o;
        for(let y=g;y<top;y++)if(mine(y))over(x,y,z,0,o);if(c.D>hw+.35)continue;
        if(edge&&oh>3&&mine(top)){const e=far(c.i,wrap(q.a))===0?-1:1;over(x,top-1,z,stairs(K.trim,toDir(c.g.u*e,c.g.w*e),'top'),o)}
        else if(oh>3&&q.n>2&&c.d>hw-.7&&mine(top))over(x,top-1,z,B('iron_bars'),o);
        if(c.D<.5&&far(c.i,wrap(q.mid))===0&&mine(top)){if(K.lamp)over(x,top,z,lamp,o);else over(x,top-1,z,B('lantern',{hanging:'true'}),o)}}
      gateSteps(q);finds.add('Gate in the wall');
    }
    if(it.c){let n=0;for(const e of byKey.values())if(e.y===0&&!e.up<0||e.y===0)if(near(e.X+e.M,e.Z+e.M).d<0)n++;if(n>=12)finds.add('Walled town')}

    function gateSteps(q){ // a stair up to the walk, against the inside of the wall
      if(K.logs&&!s)return;for(const e of[1,-1]){const from=e>0?q.b+3:q.a-3,run=[];let ok=true,y=T[wrap(from)]-1;
        for(let k=0;k<HW+9&&ok;k++){const j=from+k*e;if(!it.c&&(j<1||j>=N-1)){ok=false;break}const i=wrap(j),[px,pz,g]=point(i);if(Math.max(Math.abs(g.u),Math.abs(g.w))<.98||T[i]!==T[wrap(from)]||up.some(t=>far(t.i,i)<TR0+2)){ok=false;break}
          // which side is the inside
          const nx=Math.round(-g.w),nz=Math.round(g.u),sg=near(px+nx*3,pz+nz*3).d<0?1:-1,C2=[1,2].map(r=>[px+nx*sg*(hw+r),pz+nz*sg*(hw+r)]);
          if(C2.some(([x,z])=>!inWorld(x,z)||wet(x,z)||cellAt(x,ht(x,z),z)||cellAt(x,y,z)||town.paths.has(x+','+z)&&isRoad(town.paths.get(x+','+z)))){ok=false;break}
          const h=Math.max(...C2.map(p=>ht(...p)));run.push({C2,y,g,px:px+nx*sg*hw,pz:pz+nz*sg*hw});if(y<=h)break;y--;if(k===HW+8)ok=false}
        if(!ok||run.length<3)continue;
        run.forEach((r,k)=>{for(const[x,z]of r.C2){for(let b=ht(x,z);b<r.y;b++)over(x,b,z,tone(K.base,x,b,z),o);over(x,r.y,z,stairs(K.logs?'spruce':FULL[K.trim]?K.trim:'stone_brick',toDir(-r.g.u*e,-r.g.w*e)),o);for(let b=1;b<4;b++)if(own[ix(x,r.y+b,z)]===o)over(x,r.y+b,z,0,o)}});
        // a landing in front of the first step, and a gap in the rail
        const[a]=run,b0=wrap(from-e),[lx,lz,g]=point(b0),nx=Math.round(-g.w),nz=Math.round(g.u),sg=near(lx+nx*3,lz+nz*3).d<0?1:-1,t=T[wrap(from)];for(const r of[1,2]){const x=lx+nx*sg*(hw+r),z=lz+nz*sg*(hw+r);if(cellAt(x,t-1,z)||!inWorld(x,z))continue;for(let b=ht(x,z);b<t;b++)over(x,b,z,b===t-1?B(K.walk):tone(K.base,x,b,z),o);if(!get(x,t,z)&&r===2)over(x,t,z,B(K.rail),o)}
        for(const y of[t,t+1])over(lx+nx*sg*hw,y,lz+nz*sg*hw,0,o);return}
    }
    function wallTower(t){
      const R=TR0,{x:cx,z:cz}=t,FT=T[t.i],lift=[4,5,6][s],TT=FT+lift,ring=(i,j)=>K.sq?Math.max(Math.abs(i),Math.abs(j))-R:Math.hypot(i,j)<=R-.6?-1:Math.hypot(i,j)<=R+.4?0:1,roof=t.big?K.roof:K.roof==='flat'?'flat':'battle';
      let gf=0,damp0=wet(cx,cz);for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)if(ring(i,j)<0)gf=Math.max(gf,ht(cx+i,cz+j));
      const put=(i,y,j,id)=>over(cx+i,y,cz+j,id,o),skinAt=(x,y,z,g)=>y-g<base+1?tone(K.base,x,y,z):y===TT-2&&K.band?B(K.band):K.logs?log(K.logs):tone(K.m,x,y,z);
      for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){const e=ring(i,j),x=cx+i,z=cz+j;if(e>0)continue;const g=ht(x,z);
        if(!e){if(wet(x,z))down(x,g-1,z,(a,b,c)=>tone(K.base,a,b,c),o);for(let y=g;y<TT;y++)put(i,y,j,skinAt(x,y,z,g))}
        else{for(let y=g-1;y<gf;y++)put(i,y,j,B(y===gf-1?K.floor:'cobblestone'));if(wet(x,z))put(i,g-1,j,B(K.floor));for(let y=gf;y<TT;y++)put(i,y,j,y===FT-1||y===TT-1?B(K.floor):0)}}
      // which sides meet the wall, and which are free for a door
      const free=[],inner=[];for(let d=0;d<4;d++){const[a,b]=DV[d];let hit=false;for(const k of[R,R+1,R+2]){const c=cols.get((cx+a*k)+','+(cz+b*k));if(c&&c.D<=hw+.4)hit=true}if(hit)continue;free.push(d);const x=cx+a*(R+1),z=cz+b*(R+1),q=near(cx+a*(R+3),cz+b*(R+3));if((!it.c||q.d<0)&&inWorld(x,z)&&!wet(x,z)&&!cellAt(x,gf,z)&&ht(x,z)<=gf&&gf-ht(x,z)<4)inner.push(d)}
      const dd=damp0?undefined:it.c||!inner.length?inner[0]:inner.find(d=>near(cx+DV[d][0]*(R+3),cz+DV[d][1]*(R+3)).d<0)??inner[0],dl=free.find(d=>d===opp(dd??9))??free.find(d=>d!==dd);
      if(dd!==undefined){const[a,b]=DV[dd];put(a*R,gf,b*R,B(K.door+'_door',{facing:DIRN[opp(dd)],half:'lower',hinge:'left',open:'false'}));put(a*R,gf+1,b*R,B(K.door+'_door',{facing:DIRN[opp(dd)],half:'upper',hinge:'left',open:'false'}));
        for(let k=1;k<5;k++){const x=cx+a*(R+k),z=cz+b*(R+k),h=ht(x,z);if(cellAt(x,gf,z))break;for(const y of[gf-k+1,gf-k+2])if(y>=h&&own[ix(x,y,z)]===o)over(x,y,z,0,o);if(h>gf-k)break;for(let y=h;y<gf-k;y++)over(x,y,z,tone(K.base,x,y,z),o);over(x,gf-k,z,stairs('cobblestone',opp(dd)),o)}}
      // slits, and openings onto the walk
      for(let d=0;d<4;d++)if(free.includes(d)){const[a,b]=DV[d];put(a*R,FT+1,b*R,B(K.lamp?'glass_pane':'iron_bars'));if(d!==dd&&d!==dl&&FT-gf>5)put(a*R,gf+2,b*R,B(K.lamp?'glass_pane':'iron_bars'))}
      for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)if(!ring(i,j)){const c=cols.get((cx+i)+','+(cz+j));if(c&&c.D<.71&&far(c.i,t.i)>0)for(const y of[FT,FT+1])put(i,y,j,0)}
      for(const c of all)if(c.D<=hw-.7&&far(c.i,t.i)<=R+2&&far(c.i,t.i)>0&&ring(c.x-cx,c.z-cz)>0)for(const y of[FT,FT+1])if(own[ix(c.x,y,c.z)]===o&&T[c.i]<=y)over(c.x,y,c.z,0,o);
      if(dl!==undefined){const[a,b]=DV[dl],k=R-1;for(let y=damp0?FT:gf;y<(roof==='battle'||roof==='flat'?TT:FT);y++)put(a*k,y,b*k,B('ladder',{facing:DIRN[opp(dl)]}))}
      const hang=y=>K.lamp?put(0,y+1,0,lamp):put(0,y,0,B('lantern',{hanging:'true'}));if(FT-gf>2)hang(FT-2);hang(TT-2);
      if(opt.furn!==false&&R>2&&!damp0){const c=K.sq?R-1:R-2,l=[[-c,-c],[c,-c],[c,c],[-c,c]].filter(([i,j])=>!get(cx+i,gf,cz+j)&&(dl===undefined||Math.abs(i-DV[dl][0]*(R-1))+Math.abs(j-DV[dl][1]*(R-1))>1));l.slice(0,3).forEach(([i,j],n)=>put(i,gf,j,n===0?KEG:n===1?CHEST(DIRN[i<0?1:3]):B('crafting_table')));if(l[0])put(l[0][0],gf+1,l[0][1],KEG)}
      // the top
      const edge=(i,j)=>i===0&&j===0?2:toDir(-i,-j),R1=R+1;
      if(roof==='battle'||roof==='flat'){
        for(let i=-R1;i<=R1;i++)for(let j=-R1;j<=R1;j++){const e=ring(i,j),x=cx+i,z=cz+j;if(!inWorld(x,z)||cellAt(x,TT,z))continue;
          if(!e){put(i,TT,j,B(K.par));if(!K.plain&&(K.sq?((i+j)&1)===(R&1?0:0):((i*3+j*5)&1)===0))put(i,TT+1,j,B(K.par));else if(K.plain)put(i,TT+1,j,B(K.rail))}
          else if(e>0&&(K.sq?Math.max(Math.abs(i),Math.abs(j))===R1&&Math.abs(i)+Math.abs(j)<R1*2:Math.hypot(i,j)<=R1+.4))if(!get(x,TT-1,z))put(i,TT-1,j,stairs(K.trim,edge(i,j),'top'))}
        if(K.lamp)put(0,TT,0,lamp);else for(let y=0;y<5;y++)put(0,TT+y,0,B(y?'spruce_fence':K.rail));if(!K.lamp)for(const a of[1,2,3])for(const y of[3,4])if(a<3||y===4)put(a,TT+y,0,B(K.flag));if(!K.lamp&&R>2){put(R-1,TT,K.sq?R-1:0,KEG);put(R-1,TT+1,K.sq?R-1:0,LOW)}
      }else if(roof==='pyr'){const E=R1+(K.wide?1:0),steep=K.rm==='dark_oak'?2:1,m=K.rm;
        for(let i=-E;i<=E;i++)for(let j=-E;j<=E;j++){const a=Math.max(Math.abs(i),Math.abs(j)),k=E-a,x=cx+i,z=cz+j;if(cellAt(x,TT,z))continue;const f=Math.abs(i)>Math.abs(j)?(i<0?1:3):(j<0?2:0),y=TT-1+k*steep+(steep>1&&k?-1:0);
          if(a===0){put(0,y-1,0,B(FULL[m]));put(0,y,0,B(FULL[m]));put(0,y+1,0,B('dark_oak_fence'));put(0,y+2,0,B('dark_oak_fence'));continue}
          if(k===0&&!get(x,y,z)||k>0){if(steep>1&&k){put(i,y,j,B(FULL[m]));put(i,y+1,j,stairs(m,f))}else put(i,y,j,stairs(m,f))}}
        put(0,TT,0,LOW);if(!get(cx,TT-1,cz))put(0,TT-1,0,B(K.floor));
      }else{const tall=roof==='cone'?(K.tall?3:2):1,H2=roof==='cone'?R1*tall+1:R+2;
        for(let k=0;k<=H2;k++){const r=roof==='cone'?R1*(1-k/(H2+.6))+.35:Math.sqrt(Math.max(0,(R+.5)**2-(k*(R+.5)/(H2+.2))**2))+.1,r2=roof==='cone'?R1*(1-(k+1)/(H2+.6))+.35:k===H2?-1:Math.sqrt(Math.max(0,(R+.5)**2-((k+1)*(R+.5)/(H2+.2))**2))+.1;
          for(let i=-R1;i<=R1;i++)for(let j=-R1;j<=R1;j++){const h=Math.hypot(i,j);if(h<=r&&(h>r2-.9||k===H2)&&!cellAt(cx+i,TT+k,cz+j))put(i,TT+k,j,B(K.rm))}}
        put(0,TT+H2+1,0,B('dark_oak_fence'));put(0,TT+H2+2,0,B(K.th===7?'lightning_rod':'dark_oak_fence',K.th===7?{facing:'up'}:{}));if(!get(cx,TT,cz))put(0,TT,0,LOW)}
    }
  }
