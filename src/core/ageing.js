  // ---- old age: worn stone, moss and vines, and for ruins a wall top that has come down
  const GREENERY=new Set(['tree','pine','palm','cactus','bamboo','bonsai','garden','rocks','glowtree','mushroom','greattree','vines','koi','oasis','kelp','coral','dragon','bones','camel','haystack','scarecrow','boat']);
  const ageOfItem=e=>e.t==='deco'&&GREENERY.has(e.k)?0:Math.max(e.age||0,e.t==='canopy'&&e.k?town.age.get(e.k)||0:0);
  function ageing(){
    if(!town.age.size&&!items.some(e=>e.age))return;
    const memo=[],ageOf=o=>memo[o]??(memo[o]=(e=>!e?0:e.cell?town.age.get(e.key)||0:e.item?ageOfItem(e.item):0)(ents[o])),list=[],worn3=[];
    for(const i of touched)if(vox[i]){const a=ageOf(own[i]);if(a){list.push(i);if(a===3)worn3.push(i)}}
    if(!list.length)return;const X=i=>i%DX-P,Z=i=>Math.floor(i/DX)%DZ-P,YY=i=>Math.floor(i/LAYER)-YB,AIR=0;
    const smooth=(x,z,s,k)=>{const a=Math.floor(x/s),b=Math.floor(z/s),u=x/s-a,v=z/s-b,f=t=>t*t*(3-2*t),A=f(u),C=f(v);return(rnd(a,k,b,710)*(1-A)+rnd(a+1,k,b,710)*A)*(1-C)+(rnd(a,k,b+1,710)*(1-A)+rnd(a+1,k,b+1,710)*A)*C};
    const SMALL=new Set(['pane','fence','carpet','pot','button','lantern','trapdoor','rod','wall','sign','slab','bell']);
    // ---- what has fallen down
    if(worn3.length){
      const guard=new Map(),frames=new Map(),frame=q=>{let f=frames.get(q.key);if(!f){let a=q,b=q;for(;;){const n=byKey.get(q.l+':'+q.x+','+(a.y-1)+','+q.z);if(!n||town.age.get(n.key)!==3)break;a=n}for(;;){const n=byKey.get(q.l+':'+q.x+','+(b.y+1)+','+q.z);if(!n||town.age.get(n.key)!==3)break;b=n}f=[a.Y,b.Y+b.H+(b.S>>1)];frames.set(q.key,f)}return f};
      // whatever newer things rest on or lean against stays up
      const holds=new Set(['stairs','bridge','deck','canopy','wall']);for(const i of touched){if(!vox[i]||ageOf(own[i])===3)continue;const e=ents[own[i]];if(!e||!(e.cell||e.item&&holds.has(e.item.t)))continue;const x=X(i),z=Z(i),y=YY(i);if(y<=ht(x,z)+1)continue;for(const[a,b]of[[0,0],...DV]){const k=(x+a)+','+(z+b);if((guard.get(k)??-1)<y+1)guard.set(k,y+1)}}
      const gone=[];for(const i of worn3){const e=ents[own[i]],x=X(i),z=Z(i),y=YY(i),b=REG[vox[i]],n=Math.max(0,Math.min(1,(smooth(x,z,6,1)*.7+smooth(x,z,3,2)*.3-.22)*1.9)),r=rnd(x,y,z,712);let f=null;
        if(e.cell)f=frame(e);else if(e.item.t==='wall'){const h=ht(x,z);f=[h,h+WALLH[e.item.s]+5]}
        const held=y<=(guard.get(x+','+z)??-99);
        if(f){if(!held&&y>f[0]+2+n*(f[1]-f[0]+1)){gone.push(i);continue}if(b.kind==='door'||b.kind==='bed'||b.kind==='carpet'||shine(vox[i])>0||b.kind==='pot'||b.kind==='rod'||b.kind==='chest'||b.kind==='pane'&&r<.75||b.kind==='sign'&&r<.5||b.kind==='trapdoor'&&r<.5||b.kind==='button'||e.cell&&/^(barrel|bookshelf|furnace|crafting_table|cauldron|composter|lectern|loom|smoker|blast_furnace|iron_block|gold_block|hay_block)$/.test(b.name)&&r<.6)gone.push(i)}
        else if(!held&&(rnd(x>>1,y>>1,z>>1,713)<.13||SMALL.has(b.kind)&&r<.3||shine(vox[i])>0))gone.push(i)}
      for(const i of gone)vox[i]=AIR;
      // and whatever hung on that comes down too
      const S=new Set();for(const i of worn3)if(vox[i])S.add(i);const q=[],D6=[1,-1,DX,-DX,LAYER,-LAYER];
      for(const i of S){const x=X(i),z=Z(i),y=YY(i);if(y<=ht(x,z)||x<=rx0||x>=rx1||z<=rz0||z>=rz1){q.push(i);continue}for(const d of D6){const v=vox[i+d];if(v&&!S.has(i+d)&&REG[v].kind!=='plant'&&REG[v].kind!=='water'){q.push(i);break}}}
      for(const i of q)S.delete(i);for(let n=0;n<q.length;n++)for(const d of D6)if(S.has(q[n]+d)){S.delete(q[n]+d);q.push(q[n]+d)}for(const i of S)vox[i]=AIR;
    }
    // ---- wear and moss, block by block
    for(const i of list){const v=vox[i];if(!v)continue;const o=own[i],a=ageOf(o),x=X(i),z=Z(i),y=YY(i),b=REG[v],e=ents[o],h=y-ht(x,z);
      if(a>1&&b.name.endsWith('_stained_glass')&&rnd(x,y,z,719)<.35){vox[i]=B('gray_stained_glass');continue}
      if(a===2&&b.kind==='pane'&&e.cell&&rnd(x,y,z,712)<.28){vox[i]=AIR;continue}
      if(a>1&&e.cell&&!e.m.castle&&b.name===e.m.wall&&!/planks|_log|sandstone|terracotta$|deepslate|blackstone|cobble|stone/.test(b.name)&&rnd(x>>1,y>>1,z>>1,716)<(a-1)*.1&&rnd(x,y,z,717)<.85){vox[i]=mix(e.m.base,x,y,z);continue} // plaster comes off
      const w=wearOf(v);if(!w[0]&&!w[1])continue;const patch=rnd(x>>1,y>>1,z>>1,715)<.5?1.6:.45,r=rnd(x,y,z,714),moss=[0,h<3?.1:.02,h<3?.36:.15,h<3?.42:.2][a]*patch,wear=[0,.14,.2,.3][a]*(/planks|spruce|oak|birch/.test(b.name)?.5:1)*patch;
      if(w[1]&&r<moss)vox[i]=w[1];else if(w[0]&&r>1-wear)vox[i]=w[0]}
    if(!list.some(i=>ageOf(own[i])>1))return;
    // ---- what grows on it
    const grow=new Map(),want=(j,id,p,o)=>{const g=grow.get(j);if(!g||p<g[1])grow.set(j,[id,p,o])},feet=new Map(),VINE=[0,1,2,3].map(d=>B('vine',{[DIRN[d]]:'true'}));
    for(const i of list){const v=vox[i],o=own[i],a=ageOf(o);if(!v||a<2)continue;const x=X(i),z=Z(i),y=YY(i),e=ents[o],big=e.cell||e.item.t==='wall'||e.item.t==='bridge';
      if(y<=ht(x,z)+2&&big){const k=x+P+DX*(z+P);if((feet.get(k)||0)<a)feet.set(k,a)}
      if(!isOp(v)||!big)continue;
      for(let d=0;d<4;d++){const[p,q]=DV[d],nx=x+p,nz=z+q,j=ix(nx,y,nz);if(!inWorld(nx,nz)||!inR(nx,nz)||vox[j]||cellAt(nx,y,nz)||y<ht(nx,nz)||surf.has(nx+','+nz))continue;
        if(rnd(nx>>1,d,nz>>1,718)>(a===2?.4:.46)||rnd(nx>>1,y>>2,nz>>1,720)>.62)continue;const h=y-ht(nx,nz);want(j,h>2&&rnd(nx,y,nz,721)<.16?LEAF():VINE[opp(d)],d,o)}
      const j=i+LAYER;if(!vox[j]&&!cellAt(x,y+1,z)&&rnd(x,y,z,722)<(a===2?.13:.2)&&rnd(x>>1,y,z>>1,723)<.6)want(j,B('moss_carpet'),9,o)}
    for(const[j,[id,,o]]of grow)if(!vox[j])set(X(j),YY(j),Z(j),id,o);
    for(const q of rooms){const a=town.age.get(q.key)||0;if(a<2)continue;const y=q.Y+q.H-1;for(const[i,k,p,r]of[[1,1,-1,-1],[q.S-2,1,1,-1],[1,q.S-2,-1,1],[q.S-2,q.S-2,1,1]]){const x=q.X+i,z=q.Z+k;if(!get(x,y,z)&&isOp(get(x+p,y,z))&&isOp(get(x,y,z+r))&&get(x,y+1,z)&&rnd(x,y,z,724)<.5)set(x,y,z,B('cobweb'),q.o)}
      if(a===3&&(q.g||q.y===0))for(let i=1;i<q.S-1;i++)for(let k=1;k<q.S-1;k++){const x=q.X+i,z=q.Z+k,r=rnd(x,q.Y,z,725);if(get(x,q.Y+1,z)||!isOp(get(x,q.Y,z)))continue;if(r<.16){set(x,q.Y,z,B('grass_block'),q.o);set(x,q.Y+1,z,B('fern'),q.o)}else if(r<.3)set(x,q.Y,z,B('moss_block'),q.o);else if(r<.42){skin(q.m.t);set(x,q.Y+1,z,r<.36?slab('cobblestone'):B(MOSS),q.o);skin(0)}}}
    // ---- and round its feet
    const ringed=new Map();for(const[k,a]of feet){const x=k%DX-P,z=Math.floor(k/DX)-P;for(let i=-a;i<=a;i++)for(let j=-a;j<=a;j++){const n=(x+i)+P+DX*(z+j+P);if(inWorld(x+i,z+j)&&(ringed.get(n)||0)<a)ringed.set(n,a)}}
    const FERN=B('fern'),SOD=B('grass_block'),MOSSY=B('moss_block');
    for(const[k,a]of ringed){const x=k%DX-P,z=Math.floor(k/DX)-P,h=ht(x,z);if(!inR(x,z)||wet(x,z)||town.paths.has(x+','+z)||surf.has(x+','+z)||cellAt(x,h,z)||get(x,h,z)||cellAt(x,h-1,z))continue;const g=get(x,h-1,z);if(g&&REG[g].name!=='grass_block')continue;const r=rnd(x,3,z,726);
      if(r<.14)set(x,h-1,z,MOSSY,GR);else if(r<.42){set(x,h-1,z,SOD,GR);set(x,h,z,FERN,GR)}else if(r<.47){set(x,h-1,z,SOD,GR);set(x,h,z,LEAF(),GR)}
      else if(a===3&&r>.86){set(x,h-1,z,SOD,GR);const n=rnd(x,4,z,727);set(x,h,z,n<.35?B(MOSS):n<.6?slab('cobblestone'):n<.85?stairs('cobblestone',Math.floor(n*97)&3):B('cobblestone_wall'),GR)}}
  }
