  // ---- bigger shapes: a wing against the ground floor, an upper floor that sticks out, a passage right through the house
  function wallOf(m){return m.castle?B('stone_bricks'):B(m.wall)} function roofOf(m){return m.castle?'stone_brick':m.roof||m.trim} function trimOf(m){return m.castle?'stone_brick':m.trim}
  function clearProps(q,d,a0,a1,k1,r0,r1){for(let a=a0;a<=a1;a++)for(let k=1;k<=k1;k++)for(let r=r0;r<=r1;r++){const[x,z]=at(q,d,a,k);if(inb(x,q.Y+r,z)&&get(x,q.Y+r,z)&&own[ix(x,q.Y+r,z)]===q.o&&!cellAt(x,q.Y+r,z))set(x,q.Y+r,z,0,q.o)}}
  // which rooms can be a passage: open at both ends, on level ground, and with another way up for the floors above
  function planPassages(){
    for(const g of groups)for(const q of g){q.pass=false;if(!q.f.t||!q.g||q.f.round)continue;const ds=q.f.t==='x'?[1,3]:[0,2],c=q.c;
      if(g.some(r=>r.up===c)&&!g.some(r=>!r.f.t&&r.up===c))continue;
      if(ds.some(d=>{const n=nb(q,d),e=n===c&&byKey.get(q.l+':'+(q.x+DV[d][0])+','+q.y+','+(q.z+DV[d][1]));if(n)return!(e&&e.g&&e.f.t===q.f.t);const p=at(q,d,q.M,1);return!inWorld(...p)||wet(...p)||Math.abs(standAt(...p)-q.Y)>1||cellAt(p[0],q.Y+1,p[1])}))continue;q.pass=true}
  }
  function passages(){
    for(const q of rooms){if(!q.pass)continue;const{S,M,H,Y,o,m}=q,d=q.f.t==='x'?1:2,tr=trimOf(m),full=B(FULL[tr]||'stone_bricks'),plus=d&1?2:1,minus=d&1?0:3,S0=S-1;
      const p=(a,k,r,id)=>{const[x,z]=at(q,d,a,-k);set(x,Y+r,z,id,o)};q.built=q.built||new Set();
      for(const e of[d,opp(d)])if(nb(q,e)!==q.c){clearProps(q,e,M-2,M+2,3,-3,H-2);q.built.add(e)}
      for(let k=0;k<S;k++){for(let a=M-1;a<=M+1;a++)for(let r=0;r<H;r++)p(a,k,r,r===H-1?full:0);
        for(const s of[-1,1]){const side=nb(q,s<0?minus:plus)===q.c;for(let r=0;r<H;r++){const[x,z]=at(q,d,M+2*s,-k);set(x,Y+r,z,m.castle||r<2?mix(m.castle?SB:m.base,x,Y+r,z):wallOf(m),o);if(!side)for(let a=3;M+a*s>0&&M+a*s<S0;a++)p(M+a*s,k,r,wallOf(m))}}
        if(k===0||k===S0)for(const s of[-1,1])for(let r=0;r<H;r++)p(M+2*s,k,r,m.castle?mix(SB,q.X+k,Y+r,q.Z+s):r===0?mix(m.base,q.X+k,Y,q.Z+s):beam(m))}
      for(const k of[0,S0])for(const s of[-1,1])p(M+s,k,H-2,stairs(tr,s<0?minus:plus,'top')); // the corners of the arch
      for(let k=2;k<S0-1;k+=3)for(const s of[-1,1])p(M+s,k,H-2,stairs(tr,s<0?minus:plus,'top'));
      p(M,S>>1,H-2,B(m.t===10?'soul_lantern':'lantern',{hanging:'true'}));
      for(const s of[-1,1]){const side=s<0?minus:plus;if(nb(q,side)!==q.c)continue; // a door on either side, up one step
        for(const r of[1,2])p(M+2*s,M,r,B((m.door||'spruce')+'_door',{facing:DIRN[side],half:r===1?'lower':'upper',hinge:'left',open:'false'}));p(M+s,M,0,stairs(m.castle?'stone_brick':'cobblestone',side))}}
  }
  function wings(){
    if(!rooms.some(q=>q.f.g.size))return;
    const inWay=new Map(); // columns where something else stands
    for(const it of items)if(it.t==='deco'&&it.wall===undefined&&it.x!==undefined)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)inWay.set((it.x+a)+','+(it.z+b),1);
    for(const q of rooms)for(const d of q.f.g){const{S,M,H,Y,o,m}=q,e=o*4+d,f=opp(d);if(!q.g||nb(q,d)!==0||doors.has(e)||forced.has(e)||q.f.round||q.f.w.has(d)||q.pass&&(d&1)===(q.f.t==='x'?1:0))continue;
      const flat=!!m.flat||!!m.castle||!m.roof||m.look==='modern',R0=flat?4:q.up?Math.min(H,5):H-1,D=flat?(S>5?3:2):R0-2;if(D<2)continue;
      let ok=true,low=0;for(let a=-1;a<=S&&ok;a++)for(let k=1;k<=D+1;k++){const[x,z]=at(q,d,a,k),key=x+','+z,edge=a<0||a===S||k>D;if(!inWorld(x,z)||cellAt(x,Y,z)||cellAt(x,Y+3,z)||!edge&&(wet(x,z)||surf.has(key)||town.lines.has(key)||inWay.has(key)||pathAt(x,z)||ht(x,z)>Y||Y-ht(x,z)>3)){ok=false;break}if(!edge)low=Math.min(low,ht(x,z)-Y)}if(!ok)continue;
      const tr=trimOf(m),rf=roofOf(m),p=(a,k,r,id)=>{const[x,z]=at(q,d,a,k);set(x,Y+r,z,id,o)},base=(a,k,r)=>{const[x,z]=at(q,d,a,k);set(x,Y+r,z,mix(m.castle?SB:m.base,x,Y+r,z),o)},plus=d&1?2:1,minus=d&1?0:3,topAt=k=>flat?3:R0-k+1;
      clearProps(q,d,-1,S,D+1,-4,Math.min(H-1,R0));(q.built=q.built||new Set()).add(d);
      for(let a=0;a<S;a++)for(let k=1;k<=D;k++){const edge=k===D||a===0||a===S-1,cor=k===D&&(a===0||a===S-1),t=topAt(k);for(let r=low;r<0;r++)base(a,k,r);
        for(let r=0;r<t;r++){if(!edge){p(a,k,r,r?0:B(m.castle?'stone_bricks':m.floor||'spruce_planks'));continue}if(r<1||m.castle)base(a,k,r);else p(a,k,r,cor&&!m.castle?beam(m):wallOf(m))}
        p(a,k,t,flat?B(FULL[tr]||'stone_bricks'):stairs(worn(rf,at(q,d,a,k)[0],Y+t,at(q,d,a,k)[1]),f))}
      // the roof hangs over all round
      const over1=(a,k,r,id)=>{const[x,z]=at(q,d,a,k);if(inWorld(x,z)&&ht(x,z)<=Y+r&&!get(x,Y+r,z)&&!cellAt(x,Y+r,z))set(x,Y+r,z,id,o)};
      for(let a=-1;a<=S;a++)over1(a,D+1,flat?3:topAt(D+1),flat?slab(tr,'top'):stairs(rf,f));for(const a of[-1,S])for(let k=1;k<=D;k++)over1(a,k,topAt(k),flat?slab(tr,'top'):stairs(tr,f));
      if(m.castle)for(let a=0;a<S;a+=2)p(a,D,4,B('stone_brick_wall'));
      // windows, a wide way in from the house, and a few things inside
      const pane=B(m.castle?'iron_bars':m.pane||'glass_pane'),w=S>5?1:0;for(let a=M-w;a<=M+w;a++){p(a,D,2,pane);over1(a,D+1,1,slab(tr,'bottom'))}if(D>2)for(const a of[0,S-1])p(a,2,2,pane);
      for(let a=1;a<S-1;a++){const[x,z]=at(q,d,a,0);for(let r=1;r<H;r++){const b=REG[get(x,Y+r,z)];if(['pane','air','trapdoor'].includes(b.kind)||/glass/.test(b.name))set(x,Y+r,z,m.castle?B('stone_bricks'):wallOf(m),o)}}
      for(let a=M-w;a<=M+w;a++)for(const r of[1,2])p(a,0,r,0);
      p(M,1,topAt(1)-1,B(m.t===10?'soul_lantern':'lantern',{hanging:'true'}));
      const goods=[B('barrel',{facing:'up',open:'false'}),B('crafting_table'),B('barrel',{facing:DIRN[f],open:'false'}),B('bookshelf')];p(1,D-1,1,goods[Math.floor(rnd(q.X,d,q.Z,811)*4)]);p(S-2,D-1,1,goods[Math.floor(rnd(q.X,d,q.Z,812)*3)]);}
  }
  function jetties(){
    for(const q of rooms)for(const d of q.f.j){const{S,M,H,Y,o,m}=q,e=o*4+d,f=opp(d);if(q.g||nb(q,d)!==0||doors.has(e)||forced.has(e)||q.f.round||q.f.b.has(d)||q.f.w.has(d)||nb(q,d,-1))continue;
      let ok=true;for(let a=0;a<S;a++)for(const k of[1,2]){const[x,z]=at(q,d,a,k);if(!inWorld(x,z)||cellAt(x,Y,z)||cellAt(x,Y+H-1,z)||ht(x,z)>=Y)ok=false}if(!ok)continue;
      const tr=trimOf(m),top=q.up===0,take=(a,k,r)=>{const[x,z]=at(q,d,a,k);return get(x,Y+r,z)&&own[ix(x,Y+r,z)]===o&&!cellAt(x,Y+r,z)?get(x,Y+r,z):0},p=(a,k,r,id)=>{const[x,z]=at(q,d,a,k);set(x,Y+r,z,id,o)},keep=(a,r)=>top&&r===H-1; // the last row belongs to the roof
      const wall=[],props=[];for(let a=0;a<S;a++)for(let r=0;r<H;r++){wall.push([a,r,get(...((q0)=>[q0[0],Y+r,q0[1]])(at(q,d,a,0)))]);for(const k of[1,2])if(!keep(a,r)){const id=take(a,k,r);if(id){if(r)props.push([a,k+1,r,id]);p(a,k,r,0)}}}
      for(let a=0;a<S;a++){const id=take(a,1,-1);if(id)p(a,1,-1,0)}
      for(const[a,r,id]of wall){if(keep(a,r)&&take(a,1,r)){continue}p(a,1,r,r?id:m.castle?B('stone_bricks'):beam(m,d&1?'z':'x'))}
      for(const[a,k,r,id]of props)add(...((q0)=>[q0[0],Y+r,q0[1]])(at(q,d,a,k)),id,o);
      if(top&&take(M,1,H-1)&&REG[take(M,1,H-1)].kind==='stairs')for(let a=-1;a<=S;a++){const[x,z]=at(q,d,a,2);add(x,Y+H-2,z,stairs(roofOf(m),f),o)}
      for(let a=1;a<S-1;a++){const[x,z]=at(q,d,a,-1);let hold=false;for(let r=1;r<H;r++)if(kindAt(x,Y+r,z)==='ladder')hold=true;if(!hold)for(let r=1;r<H-1;r++)p(a,0,r,0)}
      for(let a=0;a<S;a+=S<7?2:S<9?3:2){const[x,z]=at(q,d,a,1);add(x,Y-1,z,stairs(tr,f,'top'),o)} // brackets
      for(const s of[-1,S]){const dd=d&1?(s<0?0:2):(s<0?3:1);if(q.f.j.has(dd)&&nb(q,dd)===0)for(let r=0;r<H-(top?1:0);r++){const[x,z]=at(q,d,s,1);add(x,Y+r,z,m.castle?B('stone_bricks'):beam(m),o)}} // the corner where two of them meet
      (q.built=q.built||new Set()).add(d)}
  }

  // a bit of canopy that lost the rest of itself to an upper floor that sticks out goes too
  function strays(){
    for(const r of rooms)if(r.f.j.size)for(let d=0;d<4;d++)for(let a=-2;a<r.S+2;a++)for(let k=1;k<5;k++){const[x,z]=at(r,d,a,k);if(!inR(x,z))continue;for(let y=r.Y;y<r.Y+r.H;y++){const v=get(x,y,z);if(!v||REG[v].kind!=='slab'||cellAt(x,y,z)&&cellAt(x,y,z)!==own[ix(x,y,z)])continue;let n=0;for(let i=-1;i<2&&!n;i++)for(let j=-1;j<2&&!n;j++)for(let q=-1;q<2;q++)if((i||j||q)&&get(x+i,y+q,z+j)){n=1;break}if(!n)set(x,y,z,0,own[ix(x,y,z)])}}
  }
