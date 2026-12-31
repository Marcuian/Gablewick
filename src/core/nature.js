  // ---- natural land: other ground, trees that keep clear of houses and roads, and what grows between them
  const wildTrees=new Map(); // leaves and trunks -> the tree they belong to, for the seasons
  function nature(){
    if(!town.wild.size&&!town.land)return;const [x0,z0,x1,z1]=[Math.max(0,rx0),Math.max(0,rz0),Math.min(WS-1,rx1),Math.min(WS-1,rz1)],GB=B('grass_block'),V=(x,z,s,k)=>{const a=Math.floor(x/s),b=Math.floor(z/s),u=x/s-a,v=z/s-b,f=t=>t*t*(3-2*t),A=f(u),C2=f(v);return(rnd(a,k,b,622)*(1-A)+rnd(a+1,k,b,622)*A)*(1-C2)+(rnd(a,k,b+1,622)*(1-A)+rnd(a+1,k,b+1,622)*A)*C2};
    const open=(x,z)=>{if(!inWorld(x,z)||wet(x,z))return false;const k=x+','+z,h=ht(x,z);if(town.paths.has(k)||town.banks.has(k)||town.sea.has(k)||(town.rock.get(k)||0)>0||surf.has(k)||cellAt(x,h,z)||cellAt(x,h-1,z)||get(x,h,z))return false;const g=get(x,h-1,z);return!g||REG[g].name==='grass_block'};
    const land=[];for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const k=wildOf(town,x,z);if(k&&open(x,z))land.push(x,z,k)}
    if(!land.length)return;
    const pool=(x,z,h)=>V(x,z,5,9)>.7&&DV.every(([a,b])=>inWorld(x+a,z+b)&&ht(x+a,z+b)>=h&&!wet(x+a,z+b)&&wildOf(town,x+a,z+b)===6);
    for(let n=0;n<land.length;n+=3){const x=land[n],z=land[n+1],k=land[n+2],h=ht(x,z),v=V(x,z,6,k),r=rnd(x,h,z,623);let id=GB;
      if(k===1)id=v>.74?B('coarse_dirt'):v<.2?B('moss_block'):GB;else if(k===4||k===7){id=B(k===7&&v>.8?'gravel':'sand');if(!get(x,h-2,z)||h>1)set(x,h-2,z,B('sandstone'),GR)}else if(k===5)id=B('grass_block',{snowy:'true'});
      else if(k===6){if(pool(x,z,h)){set(x,h-2,z,B('clay'),GR);set(x,h-1,z,B('water'),GR);continue}id=v>.7?B('coarse_dirt'):v<.3?B('moss_block'):GB}else if(k===8)id=v>.6?B('moss_block'):GB;else if(k===9)id=v>.58?B('coarse_dirt'):GB;
      else if(k===10)id=v>.42?B(r<.55?'stone':r<.8?'andesite':r<.94?'cobblestone':'mossy_cobblestone'):v>.36?B('gravel'):GB;
      set(x,h-1,z,id,GR)}
    // trees stand on a loose grid, so that two never share a spot
    const N=5,DENS=[0,.36,.32,.03,.16,.3,.17,.05,.4,.07,.07];
    const roomFor=(x,z,h,tall)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!inWorld(x+a,z+b)||Math.abs(ht(x+a,z+b)-h)>2||wet(x+a,z+b)||town.paths.has((x+a)+','+(z+b)))return false;for(const e of[0,1])if(get(x+a,Math.max(h,ht(x+a,z+b))+e,z+b))return false}
      for(let y=h;y<h+tall;y++)if(get(x,y,z))return false;for(let a=-3;a<4;a+=1)for(let b=-3;b<4;b+=1)for(const e of[1,4,8])if(cellAt(x+a,h+e,z+b))return false;return true};
    for(let gz=Math.floor((z0-7)/N);gz<=Math.floor((z1+7)/N);gz++)for(let gx=Math.floor((x0-7)/N);gx<=Math.floor((x1+7)/N);gx++){
      const p=rnd(gx,1,gz,624),x=gx*N+Math.floor(rnd(gx,2,gz,624)*3),z=gz*N+Math.floor(rnd(gx,3,gz,624)*3);if(!inWorld(x,z))continue;const k=wildOf(town,x,z);if(!k||p>DENS[k])continue;const h=ht(x,z);if(!open2(x,z)||!inR(x,z))continue;
      const q=rnd(gx,4,gz,624),tree=(kind,s,th=0)=>{if(!roomFor(x,z,h,kind==='pine'?[7,10,14][s]:kind==='palm'?7:[6,9,11][s]))return;const l=touched.length;buildDeco({k:kind,x,y:0,z,g:1,s,r:Math.floor(q*4),th},GR);skin(0);if(town.season){const e={x,z,k:'tree'};for(let i=l;i<touched.length;i++)wildTrees.set(touched[i],e)}return true};
      if(k===1)q<.62?tree('tree',q<.4?0:1):q<.82?tree('tree',0,1):tree('pine',q<.92?0:1);else if(k===2)tree('tree',q<.7?0:1,1);else if(k===3)tree('tree',q<.6?1:0,q<.3?1:0);else if(k===5)tree('pine',q<.4?0:q<.85?1:2);else if(k===7)tree('palm',q<.6?0:1,4);else if(k===9)tree('tree',q<.5?0:1,3);
      else if(k===6){if(tree('tree',q<.6?0:1))for(let d=0;d<4;d++)if(rnd(x+d,5,z,625)<.6)for(let y=1;y<4;y++)add(x-DV[d][0],h+y,z-DV[d][1],B('vine',{[DIRN[d]]:'true'}),GR)}
      else if(k===10)q<.5?tree('pine',0):roomFor(x,z,h,3)&&buildDeco({k:'rocks',x,y:0,z,g:1,s:q<.8?0:1,r:0,th:0},GR);
      else if(k===4){const n=1+Math.floor(q*3);if(roomFor(x,z,h,3)&&DV.every(([a,b])=>ht(x+a,z+b)<=h))for(let y=0;y<n;y++)add(x,h+y,z,B('cactus',{age:'0'}),GR)}
      else if(k===8){const H=7+Math.floor(q*7),J=log('jungle_log'),L=LEAF('jungle'),l=touched.length;if(!roomFor(x,z,h,H+2))continue;for(const[y0,R]of[[H-2,2.6],[H-1,3.1],[H,2.4],[H+1,1.4]])for(let a=-3;a<4;a++)for(let b=-3;b<4;b++)if(Math.hypot(a,b)<R+rnd(x+a,y0,z+b,626)*.7-.3)add(x+a,h+y0,z+b,L,GR);
        for(let y=0;y<H;y++)over(x,h+y,z,J,GR);for(let d=0;d<4;d++){const n=Math.floor(rnd(x,d,z,627)*6);for(let y=H-3;y>H-3-n&&y>0;y--)add(x-DV[d][0],h+y,z-DV[d][1],B('vine',{[DIRN[d]]:'true'}),GR)}if(town.season)for(let i=l;i<touched.length;i++)wildTrees.set(touched[i],{x,z,k:'tree'})}
    }
    // the small things
    const SNOW=B('snow',{layers:'1'}),FERN=B('fern'),F=n=>B(PLANTS[1+((n%5)+5)%5]);
    for(let n=0;n<land.length;n+=3){const x=land[n],z=land[n+1],k=land[n+2],h=ht(x,z);if(get(x,h,z))continue;const g=REG[get(x,h-1,z)],r=rnd(x,h,z,628),put=id=>add(x,h,z,id,GR);
      if(k===5){if(isOp(get(x,h-1,z)))put(SNOW);continue}if(g.name==='water'){if(r<.22)put(B('lily_pad'));continue}
      if(k===7){if(r<.25&&DV.some(([a,b])=>wet(x+a,z+b)&&ht(x+a,z+b)===h)){const t=1+Math.floor(r*12);for(let y=0;y<t;y++)add(x,h+y,z,B('sugar_cane',{age:'0'}),GR)}continue}
      if(g.name!=='grass_block')continue;const kind=Math.floor(V(x,z,9,20+k)*9);
      if(k===1){if(r<.13)put(FERN);else if(r<.15)put(F(kind))}else if(k===2){if(r<.06)put(FERN);else if(r<.15)put(F(kind))}else if(k===3){if(r<.3)put(F(kind+(r<.05?1:0)));else if(r<.36)put(FERN)}else if(k===6){if(r<.13)put(FERN)}
      else if(k===8){if(r<.24)put(FERN);else if(r<.27&&V(x,z,7,30)>.55)for(let y=0,t=4+Math.floor(r*37);y<t;y++)add(x,h+y,z,B('bamboo',{age:'1',leaves:y>t-3?'large':'none',stage:'0'}),GR);else if(r<.29)put(F(kind))}else if(k===9){if(r<.1)put(FERN)}else if(k===10&&r<.05)put(r<.02?F(kind):FERN)}
  }
  // ground a tree can stand on, after the soil was laid
  function open2(x,z){const h=ht(x,z),k=x+','+z;if(wet(x,z)||town.paths.has(k)||town.banks.has(k)||town.sea.has(k)||(town.rock.get(k)||0)>0||surf.has(k)||cellAt(x,h,z)||cellAt(x,h-1,z)||get(x,h,z))return false;return/^(air|grass_block|moss_block|coarse_dirt|sand|stone|andesite|gravel|cobblestone)$/.test(REG[get(x,h-1,z)].name)}
