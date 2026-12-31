  // ---- what grows and lies along rivers and lakes that were given a look
  const seaKind=k=>{const v=town.banks.get(k);return v?RIVERS[v]:null};
  function pickOf2(l,r){for(const e of l)if(r<=e[0])return e[1];return l.at(-1)[1]}
  function shores(){
    if(!town.banks.size)return;const l=near(town.banks,0),K=(x,z)=>x+','+z,N=5;
    // boulders sit on a loose grid. How high one stands at this column, or 0
    const rockAt=(x,z,W,v)=>{let h=0,id='';for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const gx=Math.floor(x/N)+a,gz=Math.floor(z/N)+b;if(rnd(gx,v,gz,842)>W.r)continue;const cx=gx*N+rnd(gx,1,gz,843)*N,cz=gz*N+rnd(gx,2,gz,843)*N,R=.7+rnd(gx,3,gz,843)*1.5,d=Math.hypot(x+.5-cx,z+.5-cz);if(d<R){const q=1+(R-d>1&&R>1.5?1:0);if(q>h){h=q;id=W.rock[Math.floor(rnd(gx,4,gz,843)*W.rock.length)]}}}return[h,id]};
    for(const[k,v]of l){const[x,z]=num(k),W=RIVERS[v],h=ht(x,z),r=rnd(x,h,z,844),r2=rnd(x,h,z,845),c=waterRand(x,z,6,v+10);if(!inWorld(x,z))continue;
      if(wet(x,z)){const y=h-1;if(REG[get(x,y,z)].name!=='water')continue;let bot=y;while(bot>-YB+1&&REG[get(x,bot-1,z)].name==='water')bot--;let shore=false,fall=false;for(const[a,b]of DV){if(!wet(x+a,z+b))shore=true;else if(ht(x+a,z+b)!==h)fall=true}
        if(W.wall){if(!shore&&!fall&&r<W.weed&&bot<=y)set(x,bot,z,B('seagrass'),GR);if(!get(x,h,z)&&!shore&&!fall&&r2<W.lily)add(x,h,z,B('lily_pad'),GR);continue}
        const[rh,id]=rockAt(x,z,W,v);if(rh&&!fall&&!cellAt(x,h,z)&&!get(x,h,z)&&rnd(Math.floor(x/N),9,Math.floor(z/N),843)<(W.inRock||.35)){for(let q=bot;q<h+(rh>1?1:0);q++)set(x,q,z,B(id),GR);continue}
        if(W.ice&&!fall&&(shore?c>.32:c>1-W.ice)){set(x,y,z,B('ice'),GR);continue}
        if(W.step&&!fall&&!get(x,h,z)&&(x+z*2)%7===0&&c>.45&&r<.5){for(let q=bot;q<h;q++)set(x,q,z,B(r2<.5?'stone':'andesite'),GR);continue}
        if(!fall&&c>.4&&r<W.weed*2&&bot<=y&&!get(x,h,z)){set(x,bot,z,B('seagrass'),GR);continue}
        if(!fall&&!get(x,h,z)&&waterRand(x,z,5,40)>.5&&r2<W.lily*2)add(x,h,z,B('lily_pad'),GR);continue}
      if(town.paths.has(k)||town.lines.has(k)||(town.rock.get(k)||0)>0||surf.has(k)||cellAt(x,h,z)||cellAt(x,h-1,z))continue;
      let wd=9;for(let q=1;q<6&&wd>8;q++)for(const[a,b]of[[q,0],[-q,0],[0,q],[0,-q],[q,q],[q,-q],[-q,q],[-q,-q]])if(wet(x+a,z+b)){wd=q;break}if(wd>8)continue; // the water was filled in again
      const g=REG[get(x,h-1,z)].name;if(g!=='grass_block'&&g!=='air'&&g!=='dirt'&&g!=='stone'&&g!=='andesite'&&g!=='cobblestone'&&g!=='snow_block')continue;if(get(x,h,z))continue;
      const by=DV.some(([a,b])=>wet(x+a,z+b)&&ht(x+a,z+b)===h);
      if(W.wall){let low=h;for(const[a,b]of DV)if(wet(x+a,z+b))low=Math.min(low,ht(x+a,z+b));const M=q=>B(W.mixed&&rnd(x,q,z,846)<.45?rnd(x,q,z,847)<.5?'stone_bricks':rnd(x,q,z,848)<.5?'cracked_stone_bricks':'mossy_cobblestone':W.wall[0]);for(let q=low-4;q<h;q++)if(q>-YB)set(x,q,z,M(q),GR);
        const even=(x*3+z*5)%11===0;if(W.lamp&&even&&wd===1){add(x,h,z,B('stone_brick_wall'),GR);add(x,h+1,z,B(W.lamp,{hanging:'false'}),GR)}else if(W.mixed){if(r<W.fern*.4)add(x,h,z,B(W.wall[1]+'_slab',{type:'bottom'}),GR)}continue}
      const soil=pickOf2(W.soil,Math.min(1,c*.8+rnd(x,1,z,846)*.35-.06));let low=h;for(const[a,b]of DV)low=Math.min(low,ht(x+a,z+b));set(x,h-1,z,B(soil),GR);if(/^(sand|gravel)$/.test(soil))set(x,h-2,z,B(soil==='sand'?'sandstone':'stone'),GR);if(h-low>1&&/^(sand|gravel)$/.test(soil))set(x,h-1,z,B(W.rock[0]),GR);
      const[rh,id]=rockAt(x,z,W,v);if(rh){set(x,h-1,z,B(id),GR);for(let q=0;q<rh-(r<.3&&rh>1?1:0);q++)add(x,h+q,z,q===rh-1&&r2<.3&&/^(stone|andesite|cobblestone|mossy_cobblestone|sandstone)$/.test(id)?slab(id):B(id),GR);continue}
      const green=/grass_block|moss_block|coarse_dirt/.test(soil),can=x>1&&z>1;
      if(by&&/^(sand|grass_block|coarse_dirt|moss_block)$/.test(soil)&&c>.35&&r<W.cane*1.6){const t=1+Math.floor(r2*3);for(let q=0;q<t;q++)add(x,h+q,z,B('sugar_cane',{age:'0'}),GR);continue}
      if(!can)continue;const gx=Math.floor(x/4),gz=Math.floor(z/4),bx=gx*4+Math.floor(rnd(gx,5,gz,849)*4),bz=gz*4+Math.floor(rnd(gx,6,gz,849)*4),br=rnd(gx,7,gz,849);
      if(br<W.bush){const d=Math.abs(x-bx)+Math.abs(z-bz);if(!d||d===1&&rnd(x,2,z,850)<.6){add(x,h,z,LEAF(W.leaf),GR);if(!d&&rnd(x,3,z,850)<.35)add(x,h+1,z,LEAF(W.leaf),GR);continue}}
      if(!green)continue;if(W.bamboo&&r<W.bamboo&&waterRand(x,z,7,30)>.5){for(let q=0,t=4+Math.floor(r2*5);q<t;q++)add(x,h+q,z,B('bamboo',{age:'1',leaves:q>t-3?'large':'none',stage:'0'}),GR);continue}
      if(r<W.fl){if(soil!=='coarse_dirt'||r<.03)add(x,h,z,B(PLANTS[1+Math.floor(waterRand(x,z,8,20)*4.99)]),GR)}else if(r<W.fl+W.fern)add(x,h,z,B('fern'),GR)}
    // a fallen trunk here and there, and palms at the lagoon
    for(let gz=Math.floor((rz0-6)/19);gz<=Math.floor((rz1+6)/19);gz++)for(let gx=Math.floor((rx0-6)/19);gx<=Math.floor((rx1+6)/19);gx++){const x=gx*19+3+Math.floor(rnd(gx,1,gz,851)*13),z=gz*19+3+Math.floor(rnd(gx,2,gz,851)*13);if(!inWorld(x,z)||!inR(x,z))continue;const W=seaKind(K(x,z));if(!W||wet(x,z)||town.paths.has(K(x,z)))continue;const h=ht(x,z),ax=rnd(gx,3,gz,851)<.5;
      if(W.log){let ok=true;for(let e=-2;e<3&&ok;e++){const X=ax?x+e:x,Z=ax?z:z+e;if(wet(X,Z)||ht(X,Z)!==h||cellAt(X,h,Z)||get(X,h,Z)&&!/^(fern|poppy|dandelion|allium|azure_bluet|oxeye_daisy)$/.test(REG[get(X,h,Z)].name)||town.paths.has(K(X,Z))||surf.has(K(X,Z)))ok=false}if(ok)for(let e=-2;e<3;e++)set(ax?x+e:x,h,ax?z:z+e,log(rnd(gx,4,gz,851)<.5?'spruce_log':'dark_oak_log',ax?'x':'z'),GR)}
      else if(W.palm&&rnd(gx,5,gz,851)<.6){let ok=!get(x,h,z)&&h===Math.max(...DV.map(([a,b])=>ht(x+a,z+b)));for(let a=-3;a<4&&ok;a++)for(let b=-3;b<4;b++)if(cellAt(x+a,h+1,z+b)||cellAt(x+a,h+6,z+b)){ok=false;break}if(ok){buildDeco({k:'palm',x,y:0,z,g:1,s:rnd(gx,6,gz,851)<.5?0:1,r:Math.floor(rnd(gx,7,gz,851)*4),th:4},GR);skin(0)}}}
  }
