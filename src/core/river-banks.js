  // ---- what grows and lies along rivers and lakes that were given a look
  const seaKind=k=>{const v=town.banks.get(k);return v&&v<100?RIVERS[v]:null};
  function pickOf2(l,r){for(const e of l)if(r<=e[0])return e[1];return l.at(-1)[1]}
  function shores(){
    if(!town.banks.size)return;const l=[...near(town.banks,0)].filter(e=>e[1]<100),K=(x,z)=>x+','+z,N=5;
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
  // ---- a mill wheel that was asked for: it hangs in the water beside a ground floor wall
  function millWheels(){
    for(const q of rooms)for(const d of q.f.m){const{S,M,H,Y,o,m}=q,e=o*4+d,wr=S>5?3:2;if(!q.g||nb(q,d)!==0||doors.has(e)||forced.has(e)||q.f.round||q.pass)continue;
      const c=[];for(let a=-wr;a<=wr;a++)c.push(at(q,d,M+a,1));const w0=at(q,d,M,1);if(!wet(...w0)||c.filter(p=>wet(...p)).length<wr*2-1||c.some(p=>cellAt(p[0],Y,p[1])||cellAt(p[0],Y+4,p[1])))continue;
      const cy=ht(...w0)+wr-2,ax=d&1?'x':'z',up=byKey.get(`${q.l}:${q.x},${q.y+1},${q.z}`),A=m.look==='steam'?['waxed_cut_copper','waxed_oxidized_cut_copper']:m.t===5||m.t===1?['smooth_quartz','light_gray_concrete']:m.t===10?['crimson_planks','nether_bricks']:m.t===11?['purpur_block','end_stone_bricks']:['dark_oak_planks','spruce_planks'],sp=m.look==='steam'||m.t===5||m.t===1?'iron_bars':m.t===10?'nether_brick_fence':'spruce_fence';
      for(const r of[q,up])if(r)for(let a=0;a<S;a++)for(let k=1;k<3;k++)for(let y=0;y<r.H;y++){const[x,z]=at(r,d,a,k);if(r.Y+y<=cy+wr+1&&get(x,r.Y+y,z)&&own[ix(x,r.Y+y,z)]===r.o&&!cellAt(x,r.Y+y,z)&&REG[get(x,r.Y+y,z)].name!=='water')set(x,r.Y+y,z,0,r.o)}
      for(let a=-wr;a<=wr;a++)for(let b=-wr;b<=wr;b++){const h=Math.hypot(a,b),[x,z]=c[a+wr],y=cy+b,floor=wet(x,z)?-99:ht(x,z);if(y<floor)continue;let id=0;if(!a&&!b)id=log('dark_oak_log',ax);else if(Math.round(h)===wr)id=B(A[(a+b)&1]);else if(h<wr&&(!a||!b))id=B(sp);if(id)over(x,y,z,id,o);else if(h<wr&&y>=ht(x,z))over(x,y,z,0,o)}
      const[x2,z2]=at(q,d,M,2);if(!cellAt(x2,cy,z2))over(x2,cy,z2,log('dark_oak_log',ax),o);for(const a of[-1,0,1]){const[x,z]=at(q,d,M+a,0);if(cy-Y>0&&cy-Y<H&&a===0)set(x,cy,z,log('dark_oak_log',ax),o)}
      (q.built=q.built||new Set()).add(d);if(up)(up.built=up.built||new Set()).add(d);q.wheel=true;finds.add('Water mill')}
  }
  // ---- the rock, snow and trees of a mountain that was given a look
  function crags(){
    if(!town.banks.size)return;const l=[...near(town.banks,0)].filter(e=>e[1]>100);if(!l.length)return;const peakOf=(x,z)=>{let m=0;for(let a=-20;a<=20;a+=5)for(let b=-20;b<=20;b+=5)m=Math.max(m,ht(x+a,z+b));return m};
    const spots=[];for(const[k,v]of l){const[x,z]=num(k),C2=CRAGS[v-100],h=ht(x,z);if(!inWorld(x,z)||h<1||town.paths.has(k)||(town.rock.get(k)||0)>0||cellAt(x,h-1,z))continue;let low=h,hi=h;for(const[a,b]of DV){const e=ht(x+a,z+b);low=Math.min(low,e);hi=Math.max(hi,e)}
      const c=waterRand(x,z,5,61),band=Math.floor((waterRand(x,z,22,62)-.5)*4),stone=(y)=>{if(C2.bands)return C2.bands[((y+band)%C2.bands.length+C2.bands.length)%C2.bands.length];const r=waterRand(x+y*1.7,z-y*1.3,3.4,63)*.7+rnd(x,y,z,870)*.3;return pickOf2(C2.rock,Math.min(1,Math.max(0,(r-.18)*1.55)))};
      const drop=h-low,steep=drop>=C2.steep,cold=C2.snow!==undefined&&h>8&&h>C2.snow*56+(waterRand(x,z,9,64)-.5)*14;let top=steep?stone(h-1):cold?'snow_block':C2.scree&&drop===C2.steep-1&&c>.62?C2.scree:C2.top;if(/^(red_sand|sand|gravel)$/.test(top)&&drop>1)top=stone(h-1);
      for(let y=Math.max(0,Math.min(low,h-3));y<h;y++){if(cellAt(x,y,z)||!get(x,y,z)||!ents[own[ix(x,y,z)]]?.ground)continue;const d=h-1-y;set(x,y,z,B(d===0?top:!steep&&d<3&&/grass_block|coarse_dirt/.test(top)&&drop<2?'dirt':cold&&d===1&&drop<3&&C2.top==='snow_block'?'snow_block':stone(y)),GR)}
      if(steep||get(x,h,z)||surf.has(k)||cellAt(x,h,z))continue;const r=rnd(x,h,z,871);
      if(cold){if(r<.25&&hi>h&&/grass|snow/.test(top))add(x,h,z,B('snow',{layers:'1'}),GR);continue}
      if(C2.cactus&&r<C2.cactus&&/sand/.test(top)&&low===h&&hi===h&&DV.every(([a,b])=>!get(x+a,h,z+b))){for(let y=0,t=1+Math.floor(rnd(x,2,z,871)*3);y<t;y++)add(x,h+y,z,B('cactus',{age:'0'}),GR);continue}
      if(/grass_block|moss_block|coarse_dirt/.test(top)){spots.push(k);if(r<C2.plant)add(x,h,z,C2.flower&&r<C2.plant*.5?B(PLANTS[1+Math.floor(waterRand(x,z,8,65)*4.99)]):B('fern'),GR);else if(C2.vine&&r<C2.plant+C2.vine)add(x,h,z,LEAF('jungle'),GR)}}
    // trees on a loose grid, where the slope can hold them
    const N=6,has=new Set(spots);for(let gz=Math.floor((rz0-7)/N);gz<=Math.floor((rz1+7)/N);gz++)for(let gx=Math.floor((rx0-7)/N);gx<=Math.floor((rx1+7)/N);gx++){const x=gx*N+Math.floor(rnd(gx,1,gz,872)*4),z=gz*N+Math.floor(rnd(gx,2,gz,872)*4),k=x+','+z;if(!has.has(k)||!inR(x,z))continue;const C2=CRAGS[town.banks.get(k)-100],h=ht(x,z);if(!C2?.tree||rnd(gx,3,gz,872)>C2.grow)continue;
      const g=REG[get(x,h-1,z)].name;if(!/^(grass_block|dirt|coarse_dirt|moss_block)$/.test(g))continue;let ok=true;for(let a=-1;a<2&&ok;a++)for(let b=-1;b<2;b++)if(Math.abs(ht(x+a,z+b)-h)>2||wet(x+a,z+b)||town.paths.has((x+a)+','+(z+b))){ok=false;break}for(let a=-3;a<4&&ok;a++)for(let b=-3;b<4;b++)if(cellAt(x+a,h+1,z+b)||cellAt(x+a,h+5,z+b)||cellAt(x+a,h+9,z+b)){ok=false;break}
      for(let y=h+1;y<h+8&&ok;y++)if(get(x,y,z))ok=false;if(!ok)continue;const b0=get(x,h,z);if(b0&&!/^(fern|poppy|dandelion|allium|azure_bluet|oxeye_daisy|snow)$/.test(REG[b0].name))continue;if(b0)set(x,h,z,0,GR);const q=rnd(gx,4,gz,872),n0=touched.length;buildDeco({k:C2.tree,x,y:0,z,g:1,s:C2.tree==='pine'?(q<.35?0:q<.8?1:2):q<.6?0:1,r:Math.floor(q*4),th:0},GR);skin(0);if(town.season){const e={x,z,k:'tree'};for(let i=n0;i<touched.length;i++)wildTrees.set(touched[i],e)}}
  }
