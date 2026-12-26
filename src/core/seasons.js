  // ---- the time of year: blossom, coloured leaves, or snow. town.season: 'spring', 'autumn', 'winter', or nothing for summer
  const TREEISH=new Set(['tree','glowtree','bonsai','bench','vines','greattree','leafarch','oasis','garden']), EVERGREEN=/^(spruce|jungle)_leaves$/;
  function aroundTown(cb){ // every column of open ground within a few steps of something built, each once
    const seen=new Uint8Array(WS*WS),R=5,ring=(x0,z0,x1,z1)=>{x0=Math.max(0,rx0,x0);z0=Math.max(0,rz0,z0);x1=Math.min(WS-1,rx1,x1);z1=Math.min(WS-1,rz1,z1);for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const i=x+WS*z;if(!seen[i]){seen[i]=1;cb(x,z)}}};
    for(const q of rooms)ring(q.X-R,q.Z-R,q.X+q.S-1+R,q.Z+q.S-1+R);for(const it of items){if(it.k==='boat'||it.t!=='deco'||it.pts)continue;const r=(REACH[it.k]?.[it.s]||2)+3;ring(it.x-r,it.z-r,it.x+r,it.z+r)}
    for(const[k]of near(town.paths,2)){const[x,z]=num(k);ring(x-2,z-2,x+2,z+2)}
    if(town.wild.size||town.land)for(let z=Math.max(0,rz0);z<=Math.min(WS-1,rz1);z++)for(let x=Math.max(0,rx0);x<=Math.min(WS-1,rx1);x++)if(!seen[x+WS*z]&&wildOf(town,x,z))ring(x,z,x,z);
    if(town.height.size)for(let z=Math.max(0,rz0);z<=Math.min(WS-1,rz1);z++)for(let x=Math.max(0,rx0);x<=Math.min(WS-1,rx1);x++)if(HT[x+WS*z]&&!seen[x+WS*z])ring(x,z,x,z);
  }
  function seasons(){
    const Q=town.season;if(!Q)return;const treeOf=i=>{const w=wildTrees.get(i);if(w&&own[i]===1+CHUNKS[i%LAYER])return w;const e=ents[own[i]]?.item;return e&&e.t==='deco'&&TREEISH.has(e.k)?e:null},AIR=0;
    if(Q==='spring'||Q==='autumn'){
      const HUE=[['orange_wool','yellow_wool'],['yellow_wool','orange_wool'],['red_wool','orange_wool'],['orange_wool','brown_wool'],['yellow_wool','lime_wool']],BLOOM=LEAF('cherry'),L=touched.length;
      for(let n=0;n<L;n++){const i=touched[n],v=vox[i];if(!v||!REG[v].name.endsWith('_leaves')||EVERGREEN.test(REG[v].name))continue;const e=treeOf(i);if(!e)continue;const x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/LAYER)-YB;if(!inR(x,z))continue;const w=rnd(e.x,7,e.z,500);
        if(Q==='spring'){if(w<.55)vox[i]=BLOOM;continue}if(w>.93&&REG[v].name!=='cherry_leaves')continue;const h=HUE[Math.floor(w*5.37)%5],r=rnd(x>>1,y,z>>1,501);vox[i]=B(r<.72?h[0]:h[1])}
      const litter=[0,1,2].map(n=>B('leaf_litter',{facing:DIRN[n],segment_amount:String(n+2)}));
      aroundTown((x,z)=>{if(wet(x,z)||town.paths.has(x+','+z)||cellAt(x,ht(x,z),z))return;const h=ht(x,z),g=get(x,h-1,z),r=rnd(x,h,z,502);if(get(x,h,z)||g&&REG[g].name!=='grass_block')return;
        if(Q==='spring'){if(r<.1){if(!g)set(x,h-1,z,B('grass_block'),GR);set(x,h,z,B(PLANTS[1+Math.floor(rnd(x>>2,1,z>>2,503)*5)]),GR)}}
        else{let under=false;for(let y=h+2;y<h+14&&!under;y++){const v=get(x,y,z);if(v&&/_wool$|_leaves$/.test(REG[v].name)&&treeOf(ix(x,y,z)))under=true}if(r<(under?.62:.07))set(x,h,z,litter[Math.floor(r*997)%3],GR);if(!g&&get(x,h,z))set(x,h-1,z,B('grass_block'),GR)}});
      if(Q==='autumn')for(const[k,t]of paths)if(t%100===17){const[x,z]=num(k),h=ht(x,z);if(rnd(x,2,z,504)<.16&&get(x,h,z)&&REG[get(x,h,z)].name==='potatoes'){set(x,h,z,B('pumpkin'),GR);set(x,h-1,z,B('dirt'),GR)}}
      return;
    }
    // winter: bare branches, white roofs, a thin cover on everything flat, ice along the banks
    const SNOW=B('snow',{layers:'1'}),L=touched.length,warm=new Set(),WHITE={stairs:'smooth_quartz_stairs',slab:'smooth_quartz_slab'};
    for(let n=0;n<L;n++){const i=touched[n],v=vox[i];if(!v)continue;const b=REG[v];if(b.kind==='plant'||b.kind==='crop'||b.name==='lily_pad'||b.name==='sugar_cane'){vox[i]=AIR;continue}
      if(b.name.endsWith('_leaves')&&!EVERGREEN.test(b.name)&&treeOf(i)&&(b.name==='cherry_leaves'||rnd(i%DX>>1,Math.floor(i/LAYER)>>1,Math.floor(i/DX)%DZ>>1,505)<.62)){vox[i]=AIR;continue}
      if(shine(v)>9)warm.add(i)}
    for(const[k,v]of near(town.lights,4)){const[x,z]=num(k);for(const e of v.split(' ')){const y=parseInt(e)+(e.endsWith('p')?1:0);if(inb(x,y,z))warm.add(ix(x,y,z))}}
    const near3=(x,y,z)=>{if(!warm.size)return false;for(let a=-3;a<4;a++)for(let c=-3;c<4;c++){const m=3-Math.abs(a)-Math.abs(c);for(let e=-m;e<=m;e++)if(inb(x+a,y+e,z+c)&&warm.has(ix(x+a,y+e,z+c)))return true}return false}; // snow melts beside a lantern
    for(const[k,t]of paths){if(t===4){const[x,z]=num(k),h=ht(x,z);if(!inWorld(x,z))continue;let bank=false;for(const[a,b]of[...DV,[1,1],[1,-1],[-1,1],[-1,-1],[2,0],[-2,0],[0,2],[0,-2]])if(!wet(x+a,z+b)&&(Math.abs(a)+Math.abs(b)<2||rnd(x+a,3,z+b,506)<.6))bank=true;const i=ix(x,h-1,z);if(bank&&vox[i]&&REG[vox[i]].name==='water'&&ht(x,z)===h&&DV.every(([a,b])=>!wet(x+a,z+b)||ht(x+a,z+b)===h))vox[i]=B('packed_ice')}
      else if(t%100>14&&t%100<18){const[x,z]=num(k),h=ht(x,z),i=ix(x,h-1,z);if(vox[i]&&REG[vox[i]].kind==='farmland')vox[i]=B('coarse_dirt')}}
    const top=new Map();for(let n=0;n<touched.length;n++){const i=touched[n];if(!vox[i])continue;const k=i%LAYER,y=Math.floor(i/LAYER),o=top.get(k);if(o===undefined||y>o)top.set(k,y)}
    const lay=(x,y,z,o)=>{if(!near3(x,y,z)&&inb(x,y,z)&&!get(x,y,z)&&!cellAt(x,y,z))set(x,y,z,SNOW,o)};
    aroundTown((x,z)=>{const h=ht(x,z),k=x+P+DX*(z+P);if(wet(x,z)||town.paths.has(x+','+z)||(top.get(k)??-1)>=h+YB||cellAt(x,h,z))return;const g=get(x,h-1,z);if(g&&!isOp(g))return;if(!g||REG[g].name==='grass_block'){if(near3(x,h,z))return;set(x,h-1,z,B('grass_block',{snowy:'true'}),GR)}lay(x,h,z,GR);top.delete(k)});
    for(const[k,Y]of top){const x=k%DX-P,z=Math.floor(k/DX)-P,y=Y-YB,i=k+Y*LAYER;if(!inR(x,z)||y<ht(x,z)-1)continue;const b=REG[vox[i]],o=own[i],road=y===ht(x,z)-1&&town.paths.has(x+','+z)&&town.paths.get(x+','+z)%100<15;if(road||b.kind==='water'||shine(vox[i])||b.name==='packed_ice')continue;
      if((b.kind==='stairs'&&b.p.half==='bottom'||b.kind==='slab'&&b.p.type==='bottom')&&y>ht(x,z)+1){if(rnd(x>>1,y>>1,z>>1,507)<.8)vox[i]=b.kind==='stairs'?B(WHITE.stairs,{facing:b.p.facing,half:'bottom'}):B(WHITE.slab,{type:'bottom'});continue}
      if(b.kind==='cube'&&!/glass$/.test(b.name)||b.kind==='slab'&&b.p.type==='top'||b.kind==='stairs'&&b.p.half==='top')lay(x,y+1,z,o||GR)}
  }
