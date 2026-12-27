  // ---- the last hand on every house: posts that stand out from the wall, window frames, porches, planted balconies, lean-tos.
  // Runs when everything else stands, and only uses the air that is left, so that no stairs, bridge, sign or canopy loses its place
  function dressUp(){
    const WAY=new Set(['stairs','bridge','deck','wall']),SOFT=new Set(['button','stairs','slab']),SHUT={dark_oak:'dark_oak',spruce:'spruce'};
    const way=(x,y,z)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let r=-3;r<2;r++){const v=get(x+a,y+r,z+b);if(!v)continue;if(REG[v].kind==='door'&&(!a||!b))return true;const it=ents[own[ix(x+a,y+r,z+b)]]?.item;if(it&&(WAY.has(it.t)||it.pts))return true}return false};
    for(const q of rooms){
      const {x,y,z,m,o,Y,S,H,M,g,sd}=q;if(q.f.round||q.f.p&&!g)continue;
      const T=m.look||'',R=(a,b,c,k)=>rnd(a+sd,b,c,k),wood=!T&&!m.castle,stone=!!m.castle||!T&&g&&!!q.up,trim=m.castle?'stone_brick':m.trim,ground=m.castle?SB:m.base,green=!['cyber','nether','end'].includes(T),wall=B(m.wall);
      for(let d=0;d<4;d++){
        if(nb(q,d)!==0)continue;const f=opp(d),[wx,wz]=at(q,d,M,1);if(!inWorld(wx,wz)||ht(wx,wz)-Y>=3||!g&&nb(q,d,-1))continue;
        const door=doors.has(o*4+d)||forced.has(o*4+d),bal=q.bal&&q.bal.has(d),end=[0,1].map(e=>nb(q,(d&1)?(e?2:0):(e?1:3))!==q.c),v=R(x,y*9+d,z,801),v2=R(x,y*5+d,z,802),low=a=>{const p=at(q,d,a,1);return wet(...p)?null:standAt(...p)-Y};
        const free=(a,r,k=1)=>{const[bx,bz]=at(q,d,a,k);return inWorld(bx,bz)&&inb(bx,Y+r,bz)&&!get(bx,Y+r,bz)&&!cellAt(bx,Y+r,bz)&&Y+r>=ht(bx,bz)},out=(a,r,id,k=1)=>{const[bx,bz]=at(q,d,a,k);if(!inWorld(bx,bz)||Y+r<ht(bx,bz))return false;if(get(bx,Y+r,bz)||cellAt(bx,Y+r,bz))return false;set(bx,Y+r,bz,id,o);return true};
        const mine=(a,r,k=1)=>{const[bx,bz]=at(q,d,a,k);return inb(bx,Y+r,bz)&&!!get(bx,Y+r,bz)&&own[ix(bx,Y+r,bz)]===o&&!cellAt(bx,Y+r,bz)},swap=(a,r,id,k=1)=>{const[bx,bz]=at(q,d,a,k);set(bx,Y+r,bz,id,o)},back=(a,r)=>get(...((p)=>[p[0],Y+r,p[1]])(at(q,d,a,0)));
        const lo=d&1?2:1,hi=d&1?0:3; // the way up along the wall, from either end
        // ---- posts at the corners, and between the houses of a terrace
        if(!stone&&(S>7&&wood||(d&1)===(q.c&1)))for(const a of[0,S-1]){ // on small houses only the two long sides, so that the wall between stays wide
          if(!end[a?1:0]&&a)continue;const[px,pz]=at(q,d,a,1);if(!inWorld(px,pz)||cellAt(px,Y,pz)||cellAt(px,Y+H-1,pz)||surf.has(px+','+pz)||way(px,Y+1,pz)||way(px,Y+H-1,pz))continue;
          const b0=g?low(a):0;if(b0===null||b0>1)continue;if(T==='modern'&&(a?1:0)!==(rnd(q.X,d,q.Z,803)<.5?1:0))continue;if(T==='desert'&&!g||T==='modern'&&!g&&!get(px,Y-1,pz))continue; // a fin runs up from the ground
          let top=b0;while(top<H&&(free(a,top)||mine(a,top)&&(SOFT.has(kindAt(px,Y+top,pz))||REG[get(px,Y+top,pz)].name.endsWith('_leaves'))&&!(top>=H-(q.up?1:2)&&kindAt(px,Y+top,pz)==='stairs')))top++;if(top-b0<2)continue;
          for(let r=b0;r<top;r++){let id;
            if(T==='desert'){if(r>2)break;id=r===2?stairs(m.trim,f):mixAt(m.mix,px,Y+r,pz)}
            else if(T==='modern')id=B(m.accent);
            else if(T==='steam')id=r===top-1||r===b0&&!g?B(m.metal):g&&r<=0?B('polished_andesite'):log(m.frame);
            else if(T==='cyber')id=B(r===1?m.panel:m.frame);
            else id=g&&r<=(wood?0:-1)?mix(ground,px,Y+r,pz):beam(m);
            swap(a,r,id)}
          if(wood&&g&&v2<.4&&top>3&&(a===0)===(v<.5)&&free(a,3,2)&&free(a,2,2)&&!way(...((p)=>[p[0],Y+2,p[1]])(at(q,d,a,2)))&&(low(a)??9)<=0){out(a,3,B('dark_oak_fence'),2);out(a,2,B('lantern',{hanging:'true'}),2)}
        }
        // ---- corner stones in the grass
        if(g&&(wood||m.castle)&&end[1]&&d%2===0)for(const a of[-1,S]){if(!end[a<0?0:1])continue;const[bx,bz]=at(q,d,a,1),h=standAt(bx,bz);if(!inWorld(bx,bz)||wet(bx,bz)||surf.has(bx+','+bz)||town.paths.has(bx+','+bz)||h>Y+1||h<Y-3||way(bx,h+1,bz)||R(bx,1,bz,804)>.72)continue;if(!get(bx,h,bz)&&!cellAt(bx,h,bz))set(bx,h,bz,R(bx,2,bz,804)<.45?slab('cobblestone'):mix(ground,bx,h,bz),o)}
        // ---- windows get a hood, a sill and sometimes shutters
        const pane=(a,r)=>{const b=REG[back(a,r)];return b.kind==='pane'||b.name.endsWith('_stained_glass')||b.name==='glass'},cols=[];
        for(let a=1;a<S-1;a++){let lo2=-1,hi2=-1;for(let r=1;r<H;r++)if(pane(a,r)){if(lo2<0)lo2=r;hi2=r}if(lo2>0)cols.push([a,lo2,hi2])}
        const lit=new Set(cols.map(c=>c[0]));
        if(!door&&!bal)for(const[a,r0,r1]of cols){
          if(r1+1<H&&!m.glazed&&T!=='end'&&T!=='steam')out(a,r1+1,T==='modern'||T==='cyber'?slab(trim,'top'):T==='japanese'?slab(m.roof):stairs(trim,f,'top'));
          const pots=(!T||T==='modern')&&v2<.35&&free(a,r0),low1=r0<2||T==='end'||T==='steam'?false:out(a,r0-1,slab(trim==='stone_brick'&&wood?'spruce':trim,pots?'top':'bottom')); // a flat sill, so that nothing can stand on it
          if(low1&&pots&&(!T||(a-M)%2===0))out(a,r0,B(['potted_azure_bluet','potted_poppy','potted_allium','potted_dandelion'][Math.floor(R(x+a,y,z+d,805)*4)]));
          if((wood||T==='steam')&&!m.castle&&v<.55&&(low1&&!pots||mine(a,r0))&&!lit.has(a-1)&&!lit.has(a+1)&&r1-r0>0)for(const e of[a-1,a+1])if(e>0&&e<S-1)for(let r=r0;r<=r1;r++)if(isOp(back(e,r)))out(e,r,B((T==='steam'?'dark_oak':m.shutter||'spruce')+'_trapdoor',{facing:DIRN[d],half:'bottom',open:'true'}));
        }
        // ---- a balcony is lived on: green at the corners, a lantern, and often a little roof on posts
        if(bal){
          const rail=REG[get(...((p)=>[p[0],Y+1,p[1]])(at(q,d,M,2)))],roofed=v<.6&&S>5&&T!=='modern'&&T!=='cyber',top=H-2;
          let ok=roofed;if(ok)for(let a=M-3;a<=M+3&&ok;a++)if(!free(a,top,2)||Math.abs(a-M)===2&&!free(a,2,2))ok=false;
          if(ok&&rail.kind!=='air'){const rf=m.roof&&m.look!=='desert'?m.roof:trim;for(const a of[M-2,M+2])for(let r=2;r<top;r++)out(a,r,B(T==='nether'?'nether_brick_fence':T==='steam'||T==='end'?'iron_bars':'dark_oak_fence'),2);
            for(let a=M-3;a<=M+3;a++){out(a,top,stairs(rf,f),2);out(a,H-1,stairs(rf,f))}if(top>2)out(M-1,top-1,B(T==='nether'?'soul_lantern':'lantern',{hanging:'true'}),2)}
          if(green)for(const a of[M-2,M+2]){if(!ok&&mine(a,1,2)&&free(a,2,2))swap(a,1,LEAF(),2);else if(ok)out(a+(a<M?-1:1),1,LEAF(),2)&&swap(a+(a<M?-1:1),0,slab(trim==='stone_brick'?'spruce':trim,'top'),2);if(R(x+a,y,z+d,806)<.45&&free(a,0,3)){out(a,0,LEAF(),3);if(R(x+a,y,z+d,807)<.3)out(a,-1,LEAF(),3)}}
          if(!ok&&rail.kind!=='air'&&rail.kind!=='pane'&&mine(M+1,1,2))out(M+1,2,B(T==='nether'?'soul_lantern':'lantern',{hanging:'false'}),2);
        }
        // ---- a gable over the front door
        if(door&&g&&wood&&S>5&&H>4&&!forced.has(o*4+d)&&mine(M,3,1)&&mine(M,3,2)&&[M-1,M,M+1].every(a=>free(a,4,2)&&(free(a,4)||mine(a,4)))){
          for(const k of[1,2]){if(free(M-1,4,k))out(M-1,4,stairs(m.roof,lo),k);if(free(M+1,4,k))out(M+1,4,stairs(m.roof,hi),k);if(free(M,4,k))out(M,4,B(FULL[m.roof]||FULL[trim]||'stone_bricks'),k);out(M-2,3,stairs(m.roof,lo),k);out(M+2,3,stairs(m.roof,hi),k)}
          if(free(M,5,2)&&!q.up)out(M,5,slab(m.roof),2)}
        // ---- a blank wall is a place to lean things against
        if(!door&&!bal&&!cols.length&&S>5){
          const a0=1,a1=S-2;let flat=g&&H>4;
          for(let a=a0;a<=a1&&flat;a++)for(const k of[1,2,3]){const[bx,bz]=at(q,d,a,k),key=bx+','+bz;if(!inWorld(bx,bz)||wet(bx,bz)||surf.has(key)||town.paths.has(key)||town.lines.has(key)||standAt(bx,bz)!==Y||cellAt(bx,Y,bz)||cellAt(bx,Y+3,bz)){flat=false;break}if(k===3)continue;for(let r=0;r<4;r++)if(!free(a,r,k)&&!(k===1&&mine(a,r)&&['stairs','cube','slab'].includes(kindAt(bx,Y+r,bz)))){flat=false;break}}
          if(flat&&!way(...((p)=>[p[0],Y+1,p[1]])(at(q,d,M,2)))&&T!=='cyber'&&T!=='end'&&T!=='modern'){ // a lean-to with the winter's wood
            const post=T==='steam'||T==='nether'||T==='japanese'?beam(m):m.castle?log('spruce_log'):beam(m),rf=T==='desert'?'acacia':m.castle?'spruce':m.roof||trim,ax=d&1?'z':'x',KEGU=B('barrel',{facing:'up',open:'false'}),KEGD=B('barrel',{facing:DIRN[d],open:'false'});
            for(let a=a0;a<=a1;a++)for(let r=0;r<4;r++)if(mine(a,r))swap(a,r,0);
            for(const a of[a0,a1])for(const r of[0,1])out(a,r,post,2);
            for(let a=a0-1;a<=a1+1;a++){out(a,3,stairs(rf,f));out(a,2,stairs(rf,f),2)}
            out(M,2,B(T==='nether'?'soul_lantern':'lantern',{hanging:'true'})); // under the high side of the roof
            const goods=[KEGU,KEGD,log('spruce_log',ax),log('spruce_log',ax),B('hay_block',{axis:'y'}),B('crafting_table')];
            for(let a=a0;a<=a1;a++){const e=R(x*S+a,d,z*S,808);if(e<.16)continue;out(a,0,goods[Math.floor(e*7.1)%6]);if(R(x*S+a,d,z*S,809)<.5)out(a,1,goods[Math.floor(e*13)%4])}
          }else if(green&&T!=='desert'&&v2<.6){ // or something climbs up it
            const c=v<.5?M-1:M+1,h=Math.min(H-1,3+Math.floor(v*2));for(const a of[c-1,c,c+1]){const n=a===c?h:h-1-Math.floor(R(x+a,y,z+d,810)*2),b0=g?low(a):1;if(b0===null)continue;for(let r=Math.max(b0,g?-3:1);r<n;r++)if(isOp(back(a,r)))out(a,r,LEAF())}
            if(!g)for(const a of[c-1,c,c+1])out(a,0,slab(trim==='stone_brick'?'spruce':trim,'top'))
          }
        }
        // ---- a ledge where the gable starts
        if(!q.up&&!q.flat&&(wood||T==='nether')&&S>4)for(let a=0;a<S;a++){const[bx,bz]=at(q,d,a,0),[cx,cz]=at(q,d,a,1);if(isOp(get(bx,Y+H,bz))&&!cellAt(cx,Y+H,cz)&&!cellAt(cx,Y+H-1,cz)&&!get(cx,Y+H,cz)&&own[ix(bx,Y+H,bz)]===o&&kindAt(bx,Y+H,bz)==='cube'){out(a,H,slab(trim));if(a===M&&S>5&&pane(M,H+1)&&green&&v<.4)out(a,H+1,B(v<.2?'potted_poppy':'potted_azure_bluet'))}}
      }
    }
  }
