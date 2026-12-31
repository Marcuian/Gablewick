// the level that stairs, bridges and decks attach to: an upper floor, a flat roof, or the edge of a deck
const quarter=(b,h)=>{const u=h[0]-(b[0]+b[2])/2,v=h[2]-(b[1]+b[3])/2,w=(b[2]-b[0])/2,l=(b[3]-b[1])/2;return Math.abs(u)/w>Math.abs(v)/l?(u>0?1:3):(v>0?2:0)};
function attach(q,f,h){
  const d=f<4?f:quarter([q.X,q.Z,q.X+q.S,q.Z+q.S],h), cell=(q,Y,deck)=>{const[x,z]=G.at(q,d,q.M,1);return{q,d,Y,deck,x,z,id:q.key+d+Y,link:deck?{deck:q.key,decks:[q.key],doors:[]}:{doors:[{k:q.key,d}]}}};
  if(f===4&&q.flat)return cell(q,q.Y+q.H,true);
  if(!q.g)return cell(q,q.Y); if(q.flat)return cell(q,q.Y+q.H,true);
  const up=G.byKey.get(q.l+':'+q.x+','+(q.y+1)+','+q.z);return up?cell(up,up.Y):q.Y>G.standAt(...G.at(q,d,q.M,1))?cell(q,q.Y):null;
}
function attachDeck(it,h){const b=[it.x0,it.z0,it.x1+1,it.z1+1],d=quarter(b,h),x=d===1?it.x1+1:d===3?it.x0-1:Math.max(it.x0+1,Math.min(it.x1-1,Math.floor(h[0]))),z=d===2?it.z1+1:d===0?it.z0-1:Math.max(it.z0+1,Math.min(it.z1-1,Math.floor(h[2])));return{d,Y:it.y,x,z,id:'deck'+it.id+d,link:{doors:[],needs:[it.id]},plate:true}}
const anchor=hit=>!hit?null:hit.ent?.cell?attach(hit.ent,faceOf(hit.ent,hit.h),hit.h):hit.ent?.item?.t==='deck'?attachDeck(hit.ent.item,hit.h):null;
const towerThere=a=>a.deck&&!G.flatAt(...((p)=>[p[0],a.Y,p[1]])(G.at(a.q,a.d,a.q.M,0)));
function boxAround(pts,side,j0,j1,y0,y1){const xs=[],zs=[];for(const[x,z]of pts)for(const j of[j0,j1]){xs.push(x+DV[side][0]*j);zs.push(z+DV[side][1]*j)}const X=Math.min(...xs),Z=Math.min(...zs);return[X,y0,Z,Math.max(...xs)-X+1,Math.max(1,y1-y0),Math.max(...zs)-Z+1]}
const onMap=(x,z)=>x>=0&&z>=0&&x<WS&&z<WS;

// ---- free directions
const lineItem=(base,pts,y0,y1,extra={})=>{const it={...base,x:pts[0][0],z:pts[0][1],pts:pts.map(p=>p.map(Math.round)),y0,y1,s:size,...extra};return it};
function checkTrack(it,far='Too steep for that distance. Drag further out.'){
  const tr=trackCols(it);if(!tr)return{why:far};const xs=[],zs=[],ys=[];
  for(const c of tr.cols){if(!onMap(c.x,c.z))return{why:'That runs off the edge of the map.'};if(it.t==='stairs'&&c.by<G.standAt(c.x,c.z)-1)continue;if(Math.abs(c.p)<.8)for(let r=0;r<3;r++)if(G.cellAt(c.x,c.by+r,c.z))return{why:'A building is in the way.'};xs.push(c.x);zs.push(c.z);ys.push(c.by)}
  const T=trackLine(it.pts),H=trackHeight(it,T.L),line=[];it.pts.forEach(([x,z],i)=>{const s=i<T.seg.length?T.seg[i].s:T.L;line.push([x+.5,H(s)+1.6,z+.5])});
  return{item:it,line,box:[Math.min(...xs),Math.min(...ys),Math.min(...zs),Math.max(...xs)-Math.min(...xs)+1,Math.max(...ys)-Math.min(...ys)+2,Math.max(...zs)-Math.min(...zs)+1]};
}
// a flight that leaves the wall and runs towards any point, bending on the way if asked
function stairTrack(base,a,to,w){
  const [dx,dz]=DV[a.d],sx=a.x+dx,sz=a.z+dz; let ground=G.standAt(a.x,a.z);
  for(let pass=0;pass<4;pass++){
    const need=(a.Y-ground+1)/.72,pts=to(need,sx,sz);const e=pts.at(-1).map(Math.round);if(!onMap(...e))return{why:'That runs off the edge of the map.'};
    const g=G.standAt(e[0],e[1]);if(g===ground||pass===3)return checkTrack(lineItem(base,[[a.x,a.z],...pts],a.Y,Math.min(g,a.Y-1)-1,{f0:2,w}));ground=Math.min(g,a.Y-1);
  }
}
function stairTarget(hit,to){
  let a; to=to&&dragged(hit,to)?to:null; const own=hit?.ent?.item?.t==='stairs'?hit.ent.item:null;
  if(own&&own.src){const s=own.src;if(s.k){const q=G.byKey.get(s.k);if(q){const[x,z]=G.at(q,s.d,q.M,1);a={q,d:s.d,Y:own.Y,deck:s.deck,x,z,id:own.at,link:own.link}}}else{const dk=town.items.find(i=>i.id===own.needs?.[0]);if(dk)a={d:s.d,Y:own.Y,x:s.x,z:s.z,id:own.at,link:own.link}}}
  else a=anchor(hit);
  if(!a)return{why:hit?.ent?.cell?'This house has no upper floor to climb to.':'Point at a wall upstairs, a castle roof or the edge of a raised deck.'};
  const {d,Y,x:lx,z:lz}=a,v=variant.stairs,w=[2,3,4][size],hw=v===5?[2,3,4][size]:[1,1,2][size],opts=[];
  if(G.cellAt(lx,Y,lz))return{why:'There is a building right behind this wall.'}; if(towerThere(a))return{why:'A tower stands on that edge of the roof.'};
  if(Y<G.standAt(lx,lz))return{why:'The ground is already level with this floor.'};
  const old=town.items.find(i=>i.t==='stairs'&&i.at===a.id), src=a.q?{k:a.q.key,d,deck:a.deck}:{d,x:lx,z:lz};
  const base={t:'stairs',v,Y,at:a.id,src,link:a.link,...a.link}, free=(x,z,y0,y1)=>{if(!onMap(x,z))return false;for(let y=y0;y<=y1;y++)if(G.cellAt(x,y,z))return false;return true};
  const nextHand=old&&old.v===v&&old.s===size?((old.turnNo||0)+1):old?.turnNo||0, W=[1,1.7,2.5][size];
  if(to&&v!==4&&v!==6&&v!==11&&v!==12){ // dragged: any direction
    const p=spotOf(to),t=stairTrack(base,a,(need,x,z)=>{const l=Math.max(1,Math.hypot(p.x-x,p.z-z)),k=Math.max(need,l)/l;return[[x,z],[x+(p.x-x)*k,z+(p.z-z)*k]]},W);return t.item?{...t,old}:t}
  if(v===8||v===9){let last;for(let k=0;k<2;k++){const no=nextHand+k,sg=no%2?-1:1,[ox,oz]=DV[d],[tx,tz]=DV[cw(d)].map(q=>q*sg);
    const t=stairTrack(base,a,(need,x,z)=>{if(v===8)return[[x,z],[x+(ox+tx)*need*.7071,z+(oz+tz)*need*.7071]];
      const r=need/(Math.PI/2),pts=[];for(let i=0;i<=9;i++){const q=i/9*Math.PI/2;pts.push([x+ox*r*Math.sin(q)+tx*r*(1-Math.cos(q)),z+oz*r*Math.sin(q)+tz*r*(1-Math.cos(q))])}return pts},W);
    if(t.item){t.item.turnNo=no;return{...t,old}}last=t}return last}
  if(v===6){const r=[1.6,2.6,3.5][size],o=Math.ceil(r+1),x=lx+DV[d][0]*o,z=lz+DV[d][1]*o;for(let i=-o;i<=o;i++)for(let j=-o;j<=o;j++)if(Math.hypot(i,j)<=r+1&&!free(x+i,z+j,Math.min(Y,G.ht(Math.max(0,Math.min(WS-1,x+i)),Math.max(0,Math.min(WS-1,z+j)))),Y+3))return{why:'No room for a spiral here. Try a smaller size.'};
    return{item:{...base,x,z,r,side:d,s:size,turnNo:nextHand,hand:nextHand%2?-1:1},old,box:[x-o,G.standAt(x,z),z-o,2*o+1,Y+2-G.standAt(x,z),2*o+1]}}
  if(v===12){const g=Math.min(Y-2,G.standAt(lx+DV[d][0]*2,lz+DV[d][1]*2));if(Y-G.standAt(lx+DV[d][0]*2,lz+DV[d][1]*2)<3)return{why:'A lift needs at least three blocks to climb.'};for(let k=0;k<4;k++)for(let j=-1;j<2;j++)if(!free(lx+DV[d][0]*k+DV[cw(d)][0]*j,lz+DV[d][1]*k+DV[cw(d)][1]*j,g,Y+3))return{why:'No room for a lift here.'};return{item:{...base,x:lx,z:lz,side:d,s:size},old,box:boxAround([[lx,lz],[lx+DV[d][0]*3,lz+DV[d][1]*3]],cw(d),-1,1,g,Y+2)}}
  if(v===11){for(let k=0;k<3;k++)for(let j=-1;j<2;j++)if(!free(lx+DV[d][0]*k+DV[cw(d)][0]*j,lz+DV[d][1]*k+DV[cw(d)][1]*j,G.ht(lx,lz),Y+2))return{why:'No room for a ladder here.'};return{item:{...base,x:lx,z:lz,side:d,s:size},old,box:boxAround([[lx,lz],[lx+DV[d][0]*2,lz+DV[d][1]*2]],cw(d),-1,1,G.standAt(lx,lz),Y+2)}}
  if(v===7||v===10){
    const hw=[1,2,2][size],tot=Y-G.standAt(lx,lz),opt=[];
    if(v===10){const w=[2,3,4][size];let ok=true;for(let i=-Y-4;i<=Y+4&&ok;i++){if(Math.abs(i)>tot+4)continue;for(let j=0;j<=w&&ok;j++)ok=free(lx+DV[cw(d)][0]*i+DV[d][0]*j,lz+DV[cw(d)][1]*i+DV[d][1]*j,Math.max(0,Y-Math.max(0,Math.abs(i)-2)),Y+2)}
      if(ok)opt.push({...base,x:lx,z:lz,lx,lz,run:cw(d),side:d,j0:0,j1:w,land:3,s:size})}
    else for(const t of[cw(d),ccw(d)]){const n1=Math.ceil(tot/2),n2=tot-n1+2;let ok=true;for(let i=0;i<=n1+2*hw+1&&ok;i++)for(let j=-hw;j<=hw&&ok;j++)ok=free(lx+DV[d][0]*i+DV[t][0]*j,lz+DV[d][1]*i+DV[t][1]*j,G.standAt(lx,lz),Y+2);
      for(let i=0;i<=n2&&ok;i++)for(let j=-hw;j<=hw&&ok;j++)ok=free(lx+DV[d][0]*(1+n1+hw+j)+DV[t][0]*(hw+1+i),lz+DV[d][1]*(1+n1+hw+j)+DV[t][1]*(hw+1+i),0,Y+2);if(ok)opt.push({...base,x:lx,z:lz,d,turn:t,hw,s:size,box:1})}
    if(!opt.length)return{why:'No room for these stairs here. Clear some ground, or try another kind.'};
    const it={...opt[nextHand%opt.length],turnNo:nextHand};delete it.box;const e=v===10?[[lx-DV[cw(d)][0]*(tot+2),lz-DV[cw(d)][1]*(tot+2)],[lx+DV[cw(d)][0]*(tot+2),lz+DV[cw(d)][1]*(tot+2)]]:[[lx,lz],[lx+DV[d][0]*(tot/2+hw*2+1|0),lz+DV[d][1]*(tot/2+hw*2+1|0)]];
    return{item:it,old,box:v===10?boxAround(e,d,0,it.j1,G.standAt(lx,lz),Y+1):boxAround(e,it.turn,-hw,hw+(tot>>1)+2,G.standAt(lx,lz),Y+1)}}
  if(v===4){const x=lx+DV[d][0]*2,z=lz+DV[d][1]*2;let ok=true;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(Math.abs(i)+Math.abs(j)<4&&!free(x+i,z+j,Math.min(Y,G.standAt(x,z)),Y+8))ok=false;
    return ok?{item:{...base,x,z,side:d,run:d,j0:0,j1:0},old,box:[x-2,G.standAt(x,z),z-2,5,Y+6-G.standAt(x,z),5]}:{why:'No room for a stair turret here.'}}
  for(const run of v===3?[cw(d),ccw(d)]:v===5?[d,cw(d),ccw(d)]:[cw(d),ccw(d),d]){
    const out=run===d,zw=[1,2,2][size],it=out?{x:lx+DV[d][0],z:lz+DV[d][1],run,side:cw(d),j0:-hw,j1:hw,both:true,land:1}:{x:lx+DV[run][0]*2,z:lz+DV[run][1]*2,run,side:d,j0:0,j1:v===3?2*zw+1:v===5?w+1:w,land:3,w:zw};
    if(!out&&v<3)it.j1=w-1; let ok=true,len=v===3?5+zw:Y+3+(v===5?3:0);
    for(let i=-it.land;i<=len&&ok;i++){const top=v===3||i<0?Y:Math.max(0,Y-i+(v===5?3:0)),cx=it.x+DV[run][0]*i,cz=it.z+DV[run][1]*i;if(i>=0&&top<G.standAt(cx,cz)-1){len=i;break}
      for(let j=it.j0;j<=it.j1&&ok;j++)ok=free(cx+DV[it.side][0]*j,cz+DV[it.side][1]*j,G.ht(cx+DV[it.side][0]*j,cz+DV[it.side][1]*j),top+2)}
    if(ok)opts.push({...base,...it,len});
  }
  if(!opts.length)return{why:'No room for these stairs here. Clear some ground, or try another kind.'};
  const same=old&&old.v===v&&old.s===size, n=old?Math.max(0,opts.findIndex(o=>o.run===old.run)+(same?1:0))%opts.length:0, it={...opts[n],s:size};
  return{item:it,old,box:boxAround([[it.x-DV[it.run][0]*it.land,it.z-DV[it.run][1]*it.land],[it.x+DV[it.run][0]*it.len,it.z+DV[it.run][1]*it.len]],it.side,it.j0,it.j1,G.standAt(lx,lz),Y+1)};
}

function bridgeItem(x,z,d,n,y0,y1,link,g0,g1,vv=variant.bridge,sz=size){
  const hw=vv===3?[1,1,2][sz]:vv===5||vv===8?[2,3,4][sz]:[1,2,3][sz],it={t:'bridge',v:vv,x,z,d,n,y0,y1,g0:g0?1:0,g1:g1?1:0,hw,s:sz,...link},prof=n<2||n>150?null:bridgeProfile(it); if(!prof)return{why:'Too short for that height. Drag further out.'};
  if(vv===4&&prof.filter(p=>!p.st).length<5)return{why:'A drawbridge needs a longer span.'};
  for(let i=0;i<n;i++)for(let j=-hw;j<=hw;j++){const bx=x+DV[d][0]*i+DV[cw(d)][0]*j,bz=z+DV[d][1]*i+DV[cw(d)][1]*j;if(!onMap(bx,bz))return{why:'That runs off the edge of the map.'};if(Math.abs(j)<hw)for(let r=0;r<3;r++)if(G.cellAt(bx,prof[i].by+r,bz))return{why:'A building is in the way.'}}
  const e=[x+DV[d][0]*(n-1),z+DV[d][1]*(n-1)],ys=prof.map(p=>p.by);return{item:it,box:boxAround([[x,z],e],cw(d),-hw,hw,Math.min(...ys),Math.max(...ys)+2)};
}
const bridgeW=v=>v===8||v===5?[1.7,2.2,3][size]:v===3?[1,1,1.7][size]:[1,1.7,2.7][size];
// clicking a finished piece with its own tool: restyle it, or work the drawbridge
function restyle(it){
  const kinds=PICKS[it.t].length, want=variant[it.t], sized=it.s===size&&(it.th||0)===theme;
  if(it.pts){if(it.v===want&&sized&&it.v===4)return{item:{...it,open:!it.open},old:it,say:it.open?'Drawbridge down.':'Drawbridge up.'};for(let k=it.v===want&&sized?1:0;k<=kinds;k++){const v=(want+k)%kinds,n=checkTrack({...it,v,s:size,th:theme,open:false,w:bridgeW(v)});if(n.item){variant.bridge=v;return{...n,old:it,say:PICKS.bridge[v][1]+'.'}}}return{why:'Nothing else fits this span.'}}
  if(it.t==='bridge'){
    if(it.v===want&&sized&&it.v===4)return{item:{...it,open:!it.open},old:it,say:it.open?'Drawbridge down.':'Drawbridge up.'};
    for(let k=it.v===want&&sized?1:0;k<=kinds;k++){const v=(want+k)%kinds,t=bridgeItem(it.x,it.z,it.d,it.n,it.y0,it.y1,{doors:it.doors,decks:it.decks,needs:it.needs},it.g0||it.y0<0,it.g1||it.y1<0,v,size);if(t.item){variant.bridge=v;return{...t,old:it,say:PICKS.bridge[v][1]+'.'}}}
    return{why:'Nothing else fits this span.'};
  }
  const v=it.v===want&&sized?(want+1)%kinds:want;variant[it.t]=v;return{item:{...it,v,s:size,th:theme},old:it,say:PICKS[it.t][v][1]+'.'};
}
function bridgeFrom(a,to){ // from an anchor: to a point, or on to the first building or deck opposite
  const {d,Y,x,z}=a,[dx,dz]=DV[d],{doors=[],decks=[],needs=[]}=a.link;
  if(towerThere(a))return{why:'A tower stands on that edge of the roof.'}; if(G.cellAt(x,Y,z))return{why:'There is a building right behind this wall.'};
  if(to){const n=(to.x-x)*dx+(to.z-z)*dz+1,ex=x+dx*(n-1),ez=z+dz*(n-1),lv=G.standAt(ex,ez)-1;return bridgeItem(x,z,d,n,Y,lv,{doors,decks,needs},0,1)}
  for(let i=0;i<90;i++){
    const cx=x+dx*i,cz=z+dz*i,seen=new Set(); let best=null; if(!onMap(cx,cz))break;
    for(let y=0;y<TOP;y++){const o=G.cellAt(cx,y,cz);if(o)seen.add(o)}
    for(const o of seen){const e=G.ents[o],sd=opp(d),lane=d&1?cz-e.Z:cx-e.X;
      if((!e.g||e.Y>G.ht(cx-dx,cz-dz))&&lane>0&&lane<e.S-1)(!best||Math.abs(e.Y-Y)<Math.abs(best.y-Y))&&(best={y:e.Y,e,door:{k:e.key,d:sd,a:lane}});
      if(e.flat&&G.flatAt(cx,e.Y+e.H,cz)&&(!best||Math.abs(e.Y+e.H-Y)<Math.abs(best.y-Y)))best={y:e.Y+e.H,e}}
    if(best&&i>1&&Math.abs(best.y-Y)<=i-2)return bridgeItem(x,z,d,i,Y,best.y,{doors:best.door?[...doors,best.door]:doors,decks:best.door?decks:[...decks,best.e.key],needs});
    const s=G.surf.get(cx+','+cz);if(s!==undefined&&i>3&&Math.abs(s-Y)<=Math.min(4,i-2)){const e=G.ents.find(e=>e.item?.t==='deck'&&e.item.y===s&&cx>=e.item.x0&&cx<=e.item.x1&&cz>=e.item.z0&&cz<=e.item.z1);if(e&&!needs.includes(e.item.id))return bridgeItem(x,z,d,i,Y,s,{doors,decks,needs:[...needs,e.item.id]})}
    if(G.ht(cx,cz)>Y&&i>3)return bridgeItem(x,z,d,i,Y,G.ht(cx,cz)-1<=Y?Y:Math.min(Y+i-3,G.ht(cx,cz)-1),{doors,decks,needs},0,0); // runs into a hillside
    if(G.cellAt(cx,Y,cz)||G.cellAt(cx,Y+1,cz))return{why:'A building is in the way.'};
  }
  return{why:'Nothing opposite to reach. Drag from here to a spot on the ground instead.'};
}
const spotOf=h=>!h?null:h.ground?{x:h.x,z:h.z,y:G.standAt(h.x,h.z)}:h.ax===1&&h.sgn>0?{x:h.p[0],z:h.p[2],y:h.p[1]+1}:{x:Math.floor(h.h[0]),z:Math.floor(h.h[2]),y:G.standAt(Math.max(0,Math.min(WS-1,Math.floor(h.h[0]))),Math.max(0,Math.min(WS-1,Math.floor(h.h[2]))))};
const heading=(p,q)=>{const u=q.x-p.x,v=q.z-p.z;return Math.abs(u)>Math.abs(v)?(u>0?1:3):(v>0?2:0)};
const dragged=(A,B)=>B&&Math.hypot(B.h[0]-A.h[0],B.h[2]-A.h[2])>=3;
const facing=(a,d)=>a.q?(()=>{const[x,z]=G.at(a.q,d,a.q.M,1);return{...a,d,x,z,link:a.deck?a.link:{doors:[{k:a.q.key,d}]}}})():a;
function spanWater(A){ // a click on the water: the shortest bridge across it
  const p=spotOf(A);if(!nearWater(G.wet,p.x,p.z,G.wet(p.x,p.z)?1:3))return null;const l=crossing(G.wet,G.standAt,(x,z)=>onMap(x,z)&&!G.cellAt(x,G.ht(x,z),z)&&!G.cellAt(x,G.ht(x,z)+2,z),p.x,p.z);if(!l||!l.length)return{why:'The far bank is too far away, or something stands on it.'};
  for(const[,a,b,d]of l){const y0=G.standAt(...a)-1,y1=G.standAt(...b)-1,t=d?bridgeItem(a[0],a[1],d,Math.abs(d===1?b[0]-a[0]:b[1]-a[1])+1,y0,y1,{doors:[]},1,1):checkTrack(lineItem({t:'bridge',v:variant.bridge,doors:[],decks:[],needs:[]},[a,b],y0,y1,{g0:1,g1:1,f0:0,f1:0,w:bridgeW(variant.bridge)}));if(t.item)return{...t,say:'Bridge built. Click it again for another kind.'}}
  return{why:'No bridge of this kind fits here. Try a smaller size, or another kind.'};
}
function bridgeTarget(A,B){
  if(!A)return{why:'Start on the ground, a wall or a deck.'}; const drag=dragged(A,B), a=anchor(A);
  if(!drag){if(A.ent?.item?.t==='bridge')return restyle(A.ent.item);if(!a&&A.ground){const t=spanWater(A);if(t)return t}return a?bridgeFrom(a):{why:A.ground?'Drag across the ground or water, or click a wall upstairs.':'Point at an upper floor, a castle roof or a deck.'}}
  if(A.ent?.cell&&!a)return{why:'This house has no upper floor to start from.'};
  const p=spotOf(A),q=spotOf(B);
  let b=B.ent!==A.ent?anchor(B):null; const mid=a=>({x:a.q.X+a.q.M,z:a.q.Z+a.q.M});
  const from=a?.q?facing(a,heading(mid(a),b?.q?mid(b):q)):null, onto=b?.q?facing(b,heading(mid(b),from?mid(from):p)):null;
  if(from&&(towerThere(from)||G.cellAt(from.x,from.Y,from.z))||onto&&(towerThere(onto)||G.cellAt(onto.x,onto.Y,onto.z)))return{why:'A building stands right behind that wall.'};
  // dead straight when the two ends line up, otherwise at whatever angle joins them
  const off=(u,t)=>Math.abs((u.d&1?t.z:t.x)-(u.d&1?u.z:u.x));
  if(from&&onto&&from.d===opp(onto.d)&&off(from,onto)<=onto.q.M-1){const t=bridgeFrom(from);if(t.item&&[...(t.item.doors||[]).map(e=>e.k),...(t.item.decks||[])].includes(onto.q.key))return t}
  if(from&&!onto&&off(from,q)<=1)return bridgeFrom(from,q); if(onto&&!from&&off(onto,p)<=1)return bridgeFrom(onto,p);
  {
    const e0=from?[from.x,from.z]:[p.x,p.z],e1=onto?[onto.x,onto.z]:[q.x,q.z],step=(u,k)=>[u.x+DV[u.d][0]*k,u.z+DV[u.d][1]*k];
    if(from||onto||Math.min(Math.abs(e1[0]-e0[0]),Math.abs(e1[1]-e0[1]))>1){
      const pts=[e0];if(from)pts.push(step(from,2));if(onto)pts.push(step(onto,2));pts.push(e1);const k={doors:[...(from?.link.doors||[]),...(onto?.link.doors||[])],decks:[...(from?.link.decks||[]),...(onto?.link.decks||[])],needs:[]};
      return checkTrack(lineItem({t:'bridge',v:variant.bridge,...k},pts,from?from.Y:p.y-1,onto?onto.Y:G.standAt(q.x,q.z)-1,{g0:from?0:1,g1:onto?0:1,f0:from?2:0,f1:onto?2:0,w:bridgeW(variant.bridge)}));
    }
  }
  const d=heading(p,q),n=Math.abs(d&1?q.x-p.x:q.z-p.z)+1,ex=p.x+DV[d][0]*(n-1),ez=p.z+DV[d][1]*(n-1);return bridgeItem(p.x,p.z,d,n,p.y-1,G.standAt(ex,ez)-1,{doors:[]},1,1);
}
const rectOf=(p,q,r)=>q?{x0:Math.min(p.x,q.x),z0:Math.min(p.z,q.z),x1:Math.max(p.x,q.x),z1:Math.max(p.z,q.z)}:{x0:p.x-r,z0:p.z-r,x1:p.x+r,z1:p.z+r};
function fitRect(r,min){for(const[a,b]of[['x0','x1'],['z0','z1']]){if(r[b]-r[a]<min)r[b]=r[a]+min;if(r[b]-r[a]>59)r[b]=r[a]+59;r[a]=Math.max(0,r[a]);r[b]=Math.min(WS-1,r[b])}return r}
function snapTo(r,y){ // close a gap of up to two blocks to a house, and report the house it meets
  let met=null;
  for(let d=0;d<4;d++)for(let g=0;g<=2;g++){const n=d&1?r.z1-r.z0+1:r.x1-r.x0+1;let c=0,e=null;for(let a=0;a<n;a++){const x=d===1?r.x1+1+g:d===3?r.x0-1-g:r.x0+a,z=d===2?r.z1+1+g:d===0?r.z0-1-g:r.z0+a;for(const h of[0,2,3]){const o=onMap(x,z)&&G.cellAt(x,y+h,z);if(o){c++;e=G.ents[o];break}}}
    if(c>=Math.min(3,n*.4)){if(d===0)r.z0-=g;if(d===1)r.x1+=g;if(d===2)r.z1+=g;if(d===3)r.x0-=g;met=met||e;break}}
  return met;
}
function snapPiece(r,kind,ok){ // close a gap of up to two blocks to another deck or canopy; returns it
  let met=null;for(const t of town.items){if(t.t!==kind||t.x0===undefined||!ok(t))continue;
    const gx=Math.max(r.x0-t.x1,t.x0-r.x1),gz=Math.max(r.z0-t.z1,t.z0-r.z1);
    if(gx>=1&&gx<=3&&gz<=0){if(r.x0>t.x1)r.x0=t.x1+1;else r.x1=t.x0-1;met=met||t}else if(gz>=1&&gz<=3&&gx<=0){if(r.z0>t.z1)r.z0=t.z1+1;else r.z1=t.z0-1;met=met||t}else if(gx<=0&&gz<=0)met=met||t}
  return met;
}
function deckTarget(A,B){
  if(!A)return null; const drag=dragged(A,B), it=A.ent?.item;
  if(!drag&&it?.t==='deck')return restyle(it);
  const done=(r,y,link)=>{fitRect(r,2);return{item:{t:'deck',v:variant.deck,s:size,y,...r,doors:[],...link},box:[r.x0,y,r.z0,r.x1-r.x0+1,1,r.z1-r.z0+1]}};
  if(A.ent?.cell){
    const f=faceOf(A.ent,A.h); if(f===4&&A.ent.flat)return{why:'That roof is already a deck.'}; const a={q:A.ent,d:f<4?f:quarter([A.ent.X,A.ent.Z,A.ent.X+A.ent.S,A.ent.Z+A.ent.S],A.h)};
    const q=a.q; let d=a.d; if(drag&&!(B.ent===A.ent))d=heading({x:q.X+q.M,z:q.Z+q.M},spotOf(B)); if(G.nb(q,d)>0)return{why:'That wall is inside the house.'};
    const n=[3,4,5][size],c=[G.at(q,d,0,1),G.at(q,d,q.S-1,drag?1:n)].map(([x,z])=>({x,z})); if(drag){const e=spotOf(B);c.push(e)}
    const r={x0:Math.min(...c.map(p=>p.x)),x1:Math.max(...c.map(p=>p.x)),z0:Math.min(...c.map(p=>p.z)),z1:Math.max(...c.map(p=>p.z))};
    if(d===1)r.x0=q.X+q.S;if(d===3)r.x1=q.X-1;if(d===2)r.z0=q.Z+q.S;if(d===0)r.z1=q.Z-1;return done(r,q.Y,{doors:[{k:q.key,d}]});
  }
  const p=spotOf(A),r=rectOf(p,drag?spotOf(B):null,[2,3,4][size]);let y=it?.t==='deck'?it.y:G.ht(p.x,p.z);
  const m=snapTo(r,y);if(m&&!it&&Math.abs(m.Y-y)<=3)y=m.Y; // level with the doorstep
  const n=snapPiece(r,'deck',t=>Math.abs(t.y-y)<=(m?0:2));if(n&&!m)y=n.y; // and level with the deck next to it
  return done(r,y,{});
}
function canopyTarget(A,B){
  if(!A)return null; const drag=dragged(A,B), it=A.ent?.item;
  if(!drag&&it?.t==='canopy')return restyle(it);
  if(A.ent?.cell&&faceOf(A.ent,A.h)<4){
    const q=A.ent,d=faceOf(q,A.h),n=[2,3,4][size]; if(G.nb(q,d))return{why:'There is no open air on that side.'};
    const old=town.items.find(i=>i.t==='canopy'&&i.k===q.key&&i.d===d); if(old&&!drag)return restyle(old);
    const a=G.at(q,d,0,1),b=G.at(q,d,q.S-1,n);return{item:{t:'canopy',v:variant.canopy,s:size,k:q.key,d,doors:[],x:a[0],z:a[1]},box:[Math.min(a[0],b[0]),q.Y+3,Math.min(a[1],b[1]),Math.abs(a[0]-b[0])+1,1,Math.abs(a[1]-b[1])+1]};
  }
  if(A.ent?.cell&&!A.ent.flat)return{why:'Click a wall, a deck or the ground.'};
  const p=spotOf(A);if(it?.t==='canopy')p.y=it.k?G.byKey.get(it.k).Y+1:it.y; // started on another canopy: stand beside it, not on top
  const r=rectOf(p,drag?spotOf(B):null,[2,3,4][size]);snapTo(r,p.y);snapPiece(r,'canopy',t=>Math.abs(t.y-p.y)<=2);fitRect(r,2);const h=[3,4,5][size];
  return{item:{t:'canopy',v:variant.canopy,s:size,y:p.y,...r},box:[r.x0,p.y,r.z0,r.x1-r.x0+1,h+1,r.z1-r.z0+1]};
}
