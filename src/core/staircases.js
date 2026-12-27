  // ---- staircases: up along one wall, round a corner and along the next, with an opening in the floor above
  function flight(q,cn,flip){ // cells counted from the corner cn; flip swaps the two walls
    const {S,H}=q,n=H-2,hiX=cn===1||cn===2,hiZ=cn>1,w=(u,v)=>{const a=1+u,b=1+v,[i,k]=flip?[b,a]:[a,b];return[hiX?S-1-i:i,hiZ?S-1-k:k]};
    const steps=[];for(let h=1;h<=n;h++)steps.push([...w(0,n-h+1),h,1]);steps.push([...w(0,0),n,0],[...w(1,0),n+1,2],[...w(2,0),n+2,2]);
    return{steps,entry:w(0,n+1),exit:w(3,0),hole:[w(0,2),w(0,1),w(0,0),w(1,0)],rail:[w(1,1),w(1,2)],wall:flip?(hiZ?2:0):(hiX?1:3),wall2:flip?(hiX?1:3):(hiZ?2:0)};
  }
  function planFlights(){
    for(const g of [...groups].sort((a,b)=>a[0].Y-b[0].Y)){
      const c=g[0].c;let best=null;if(g[0].S<7)continue;
      for(const q of g){if(q.pass||q.up!==c||q.f.round||byKey.get(q.l+':'+q.x+','+(q.y+1)+','+q.z)?.f.round)continue;const low=arrivals.get(q.key),used=low?new Set([...low.hole,low.exit,...low.rail,low.top].map(String)):null;
        for(let cn=0;cn<4;cn++)for(const flip of[false,true]){const f=flight(q,cn,flip);if(nb(q,f.wall)===c||nb(q,f.wall,1)===c)continue;
          if(used&&[...f.steps.map(s=>[s[0],s[1]]),f.entry].some(p=>used.has(p+'')))continue;
          let ok=true;for(const[i,k,h]of f.steps.slice(0,q.H-2)){const x=q.X+i+DV[f.wall][0],z=q.Z+k+DV[f.wall][1];if(h<3&&['door','air','stairs'].includes(kindAt(x,q.Y+1,z)))ok=false}{const[x,z]=at(q,f.wall,q.M,0);if(['door','air','stairs'].includes(kindAt(x,q.Y+q.H+1,z)))ok=false}if(!ok)continue;
          const sc=(nb(q,f.wall2)===c?0:4)+(low?1:0)+rnd(q.X+cn,q.Y,q.Z+(flip?1:0),411);if(!best||sc>best[0])best=[sc,q,f]}}
      if(best){const[,q,f]=best,up=byKey.get(q.l+':'+q.x+','+(q.y+1)+','+q.z);flights.set(q.key,f);f.top=f.steps[f.steps.length-1].slice(0,2);if(up)arrivals.set(up.key,f)}
    }
  }
  function buildFlight(q,f){
    const [wd,fence]=q.m.castle?['stone_brick','cobblestone_wall']:FLIGHT[q.m.t]||FLIGHT[0],up=byKey.get(q.l+':'+q.x+','+(q.y+1)+','+q.z),Y=q.Y;
    for(const[i,k]of f.hole)set(q.X+i,Y+q.H,q.Z+k,0,up.o);
    f.steps.forEach(([i,k,h,t],n)=>{const x=q.X+i,z=q.Z+k,o=h===q.H?up.o:q.o,to=f.steps[n+1]||[f.exit[0],f.exit[1]],a=to[0]-i,b=to[1]-k;set(x,Y+h,z,t?stairs(wd,a>0?1:a<0?3:b>0?2:0):B(FULL[wd]),o)});
    for(const[i,k]of f.rail)if(kindAt(q.X+i,Y+q.H+1,q.Z+k)==='air')set(q.X+i,Y+q.H+1,q.Z+k,B(fence),up.o);
  }
