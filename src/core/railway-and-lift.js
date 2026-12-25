  // ---- a railway: it.pts are the corners. The line keeps to slopes a cart can climb, on ballast, banks or trestles
  function railCells(pts){const c=[];for(let i=0;i+1<pts.length;i++){let[x,z]=pts[i];const[a,b]=pts[i+1];if(!i)c.push([x,z]);while(x!==a||z!==b){if(x!==a)x+=Math.sign(a-x);else z+=Math.sign(b-z);c.push([x,z])}}return c}
  function railLine(pts){ // height of the rails in every cell
    const c=railCells(pts),N=c.length,H=c.map(([x,z])=>ht(x,z)+(wet(x,z)?2:0)),bend=n=>n>0&&n<N-1&&c[n-1][0]!==c[n+1][0]&&c[n-1][1]!==c[n+1][1];
    for(let t=0,again=true;again&&t<400;t++){again=false;const up=(n,v)=>{if(H[n]<v){H[n]=v;again=true}};for(let n=1;n<N;n++)up(n,H[n-1]-1);for(let n=N-2;n>=0;n--)up(n,H[n+1]-1);
      for(let n=0;n<N;n++){if(bend(n)){const m=Math.max(H[n-1],H[n],H[n+1]);for(const e of[-1,0,1])up(n+e,m)}else if(n>0&&n<N-1&&H[n]<H[n-1]&&H[n]<H[n+1])up(n,Math.min(H[n-1],H[n+1]))}up(1,H[0]);up(0,H[1]);up(N-2,H[N-1]);up(N-1,H[N-2])}
    return{c,H,bend};
  }
  function buildRails(it,o){
    const {c,H,bend}=railLine(it.pts),N=c.length,BALLAST=(x,z)=>B(rnd(x,2,z,70)<.75?'gravel':rnd(x,3,z,70)<.6?'andesite':'coarse_dirt'),dir=(a,b)=>DIRN[DV.findIndex(e=>e[0]===Math.sign(b[0]-a[0])&&e[1]===Math.sign(b[1]-a[1]))],pair=(e,f)=>['north','south'].includes(e)?e+'_'+f:f+'_'+e;
    c.forEach(([x,z],n)=>{
      const y=H[n],h=ht(x,z),w=wet(x,z),a=c[n-1],b=c[n+1],dp=a&&dir([x,z],a),dn=b&&dir([x,z],b),qp=a?H[n-1]:y,qn=b?H[n+1]:y,ns=(dn||dp)==='north'||(dn||dp)==='south',road=y===h&&isRoad(town.paths.get(x+','+z));if(cellAt(x,y,z)||cellAt(x,y-1,z))return;
      let shape;if(bend(n))shape=pair(dp,dn);else if(qn>y)shape='ascending_'+dn;else if(qp>y)shape='ascending_'+dp;else shape=ns?'north_south':'east_west';
      const climb=shape.startsWith('asc'),pw=!bend(n)&&!road&&(n<2||n>N-3||(climb?n%2===0:n%8===4)),sides=bend(n)?[]:ns?[[1,0],[-1,0]]:[[0,1],[0,-1]],high=y-h;
      for(let q=y;q<y+3;q++)if(get(x,q,z))over(x,q,z,0,o);
      if(high>2||w){over(x,y-1,z,pw?B('redstone_block'):B('spruce_planks'),o);for(const[u,v]of sides){if(get(x+u,y-1,z+v)&&!w)continue;over(x+u,y-1,z+v,slab('spruce','top'),o)}if(n%5===2){down(x,y-2,z,()=>log('spruce_log'),o);for(const[u,v]of sides){over(x+u,y-2,z+v,B('spruce_fence'),o);down(x+u,y-3,z+v,()=>B('spruce_fence'),o)}}}
      else{for(let q=h;q<y-1;q++)over(x,q,z,B('coarse_dirt'),o);if(pw)over(x,y-1,z,B('redstone_block'),o);else if(!road)over(x,y-1,z,BALLAST(x,z),o);
        for(const[u,v]of sides){const X=x+u,Z=z+v,g=ht(X,Z);if(wet(X,Z)||isRoad(town.paths.get(X+','+Z))||cellAt(X,g,Z))continue;for(let q=g;q<y-1;q++)over(X,q,Z,B('coarse_dirt'),o);if(g<=y)over(X,Math.max(g,y-1)-(g>=y?1:0),Z,BALLAST(X,Z),o)}}
      if(pw)over(x,y,z,B('powered_rail',{shape,powered:'true'}),o);else over(x,y,z,B('rail',{shape}),o);
    });
    for(const[e,f]of[[0,1],[N-1,N-2]]){const x=2*c[e][0]-c[f][0],z=2*c[e][1]-c[f][1],y=H[e];if(!inWorld(x,z)||wet(x,z)||cellAt(x,y,z)||ht(x,z)<y-1)continue;for(let q=ht(x,z);q<y;q++)over(x,q,z,B('coarse_dirt'),o);over(x,y,z,log('stripped_spruce_log',c[e][0]===c[f][0]?'x':'z'),o)}
  }
  // ---- a chair lift up a mountain side: two ropes on pylons
  function buildLift(it,o){
    const c=railCells(it.pts),N=c.length,alongZ=c[0][0]===c[1][0],H=c.map(([x,z])=>ht(x,z)+7),side=(n,k)=>alongZ?[c[n][0]+k,c[n][1]]:[c[n][0],c[n][1]+k],rope=B('dark_oak_fence');for(let n=1;n<N;n++)H[n]=Math.max(H[n],H[n-1]-1);for(let n=N-2;n>=0;n--)H[n]=Math.max(H[n],H[n+1]-1);
    const smooth=H.map((_,n)=>{let s=0,k=0;for(let e=-4;e<=4;e++)if(H[n+e]!==undefined){s+=H[n+e];k++}return Math.round(s/k)});
    for(let n=0;n<N;n++)for(const k of[-2,2]){const[x,z]=side(n,k),y=smooth[n],p=n?smooth[n-1]:y;for(let q=Math.min(y,p);q<=Math.max(y,p);q++)if(q===y||n)over(x,q,z,rope,o);if(n%9===(k>0?4:8)&&n>3&&n<N-4){over(x,y-1,z,B('spruce_fence'),o);over(x,y-2,z,B('spruce_fence'),o);over(x,y-3,z,slab('spruce'),o)}}
    for(let n=0;n<N;n+=n+13>N-1&&n<N-1?N-1-n:13){const y=smooth[n];for(let k=-2;k<=2;k++){const[x,z]=side(n,k);over(x,y+1,z,log('spruce_log',alongZ?'x':'z'),o)}const[x,z]=side(n,0);down(x,y,z,()=>log('spruce_log'),o)}
    for(const n of[0,N-1])for(let u=-2;u<=2;u++)for(let k=-3;k<=3;k++){const x=c[n][0]+(alongZ?k:u),z=c[n][1]+(alongZ?u:k),g=ht(x,z),y=ht(...c[n]);if(cellAt(x,y,z)||!inWorld(x,z))continue;for(let q=g;q<y;q++)over(x,q,z,B('cobblestone'),o);over(x,y-1,z,B('spruce_planks'),o)}
  }
