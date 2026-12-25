  // a ride that works: rails all the way round, powered ones on redstone where the cart needs a push
  function coaster(h,away,foot,box){
    const {p,F,s,x,y,z,o,r}=h,a=[8,12,16][s],b=[5,8,11][s],T=[8,14,20][s],cells=[];
    for(let i=-a;i<a;i++)cells.push([i,b]);for(let j=b;j>-b;j--)cells.push([a,j]);for(let i=a;i>-a;i--)cells.push([i,-b]);for(let j=-b;j<b;j++)cells.push([-a,j]);
    const N=cells.length,corner=n=>{const c=cells[(n+N)%N];return Math.abs(c[0])===a&&Math.abs(c[1])===b},H=new Array(N).fill(2),s1=2*a,s2=s1+2*b,s3=s2+2*a;
    // the first side is the station, the second climbs, the third falls and rises, the last comes home
    let v=2;const run=(from,to,goal)=>{for(let n=from+2;n<to-1;n++){const g=goal((n-from-2)/(to-from-4),v);if(g>v)v++;else if(g<v)v--;H[n]=v}for(let n=to-1;n<to+2;n++)H[n%N]=v;H[from]=H[(from-1+N)%N];H[from+1]=H[from]};
    const top=Math.min(T,2+2*b-4);v=2;run(s1,s2,()=>top);const peak=v;run(s2,s3,t=>t<.42?2:t<.5?v:t<.74?Math.min(peak-2,8):t<.78?v:Math.max(2,peak>>2)+1);run(s3,N,()=>2);if(H[N-1]!==2)for(let n=N-1,q=2;n>s3&&H[n]>q;n--)H[n]=q++;
    for(let n=1;n<N-1;n++)if(H[n]<H[n-1]&&H[n]<H[n+1]){H[n+1]=H[n];for(let m=n+1;m<N-1&&H[m+1]>H[m]+1;m++)H[m+1]=H[m]+1} // the bottom of a dip is two rails long
    const D=(u,w)=>DIRN[F(u>0?1:u<0?3:w>0?2:0)],sort2=(e,f)=>(['north','south'].includes(e)?e+'_'+f:f+'_'+e);
    cells.forEach(([i,j],n)=>{const c=cells[(n+N-1)%N],d=cells[(n+1)%N],q=H[n],qp=H[(n+N-1)%N],qn=H[(n+1)%N],dp=D(c[0]-i,c[1]-j),dn=D(d[0]-i,d[1]-j);let shape;
      if(corner(n))shape=sort2(dp,dn);else if(qn>q)shape='ascending_'+dn;else if(qp>q)shape='ascending_'+dp;else shape=dn==='north'||dn==='south'?'north_south':'east_west';
      const pw=!corner(n)&&(qn>q?n%2===0:n%6===3);p(i,q-1,j,B(pw?'redstone_block':'red_concrete'));p(i,q,j,pw?B('powered_rail',{shape,powered:'true'}):B('rail',{shape}));for(let u=1;u<3;u++)p(i,q+u,j,0);
      if(n%4===0||corner(n))for(let u=q-2;u>=0;u--)p(i,u,j,B(u===q-2||u%5===4?'white_concrete':'birch_fence'))});
    // the station
    for(let i=-4;i<=4;i++)for(let j=b+1;j<=b+3;j++){p(i,1,j,B('spruce_planks'));for(let u=2;u<5;u++)p(i,u,j,0);p(i,0,j,B('white_concrete'));if(Math.abs(i)%4===0&&j===b+3)for(let u=2;u<5;u++)p(i,u,j,B('birch_fence'))}for(let i=-5;i<=5;i++)for(let j=b-1;j<=b+4;j++)p(i,5,j,B(((i+20)>>1)&1?'yellow_wool':'red_wool'));for(const i of[-4,4])for(let u=0;u<5;u++)p(i,u,b-1,B('birch_fence'));for(const i of[-3,0,3])p(i,4,b+2,B('lantern',{hanging:'true'}));for(let i=-1;i<2;i++)for(const e of[0,1])away(i,1-e,b+4+e,stairs('spruce',0));for(let i=-1;i<2;i++)p(i,0,b+4,B('spruce_planks'));
  }
