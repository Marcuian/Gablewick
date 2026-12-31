/* ---------- Rivers and lakes ----------
   A river follows the line that was drawn, flows down with the land and drops over falls where it gets steep.
   A lake fills the ground at its lowest edge. Both shape the banks, so that the water never stands above the land beside it */
const waterRand=(x,z,s,k)=>{const a=Math.floor(x/s),b=Math.floor(z/s),u=x/s-a,v=z/s-b,f=t=>t*t*(3-2*t),A=f(u),C=f(v);return(rnd(a,k,b,840)*(1-A)+rnd(a+1,k,b,840)*A)*(1-C)+(rnd(a,k,b+1,840)*(1-A)+rnd(a+1,k,b+1,840)*A)*C};
function layShore(town,cells,look,solid){ // cells: "x,z" -> [distance outside the water, level]
  const K=(x,z)=>x+','+z,H=k=>town.height.get(k)||0,W=RIVERS[look],skip=(x,z,k)=>solid(x,z)||town.rock.has(k)||town.sea.has(k),put=(k,h)=>{h=Math.max(0,Math.min(HMAX,h));if(h)town.height.set(k,h);else town.height.delete(k)},wet=new Map();let n=0,roads=0;
  for(const[k,[e,L]]of cells){if(e>0)continue;const[x,z]=k.split(',').map(Number);if(x<2||z<2||x>=WS-2||z>=WS-2||skip(x,z,k))continue;const p=town.paths.get(k);if(p!==undefined&&p!==4)roads++;town.paths.set(k,4);town.lines.delete(k);put(k,L);town.banks.set(k,look);wet.set(k,L);n++}
  if(!n)return{n:0,roads};
  for(const[k,[e,L]]of cells){if(wet.has(k)||e<=-99)continue;const[x,z]=k.split(',').map(Number);if(x<0||z<0||x>=WS||z>=WS||skip(x,z,k)||town.paths.get(k)===4)continue;const h=H(k),flat=W.wall?2:1.2,hi=L+Math.ceil(Math.max(0,e-flat)*1.15),lo=e<=2.2?L:L-Math.floor((e-2.2)*.75),v=Math.max(lo,Math.min(hi,h));if(v!==h)put(k,v);
    if(e<=(W.wall?1.05:1.3+waterRand(x,z,5,3)*3.4)&&!town.paths.has(k))town.banks.set(k,look)}
  // nothing beside the water may lie lower than the water
  for(const[k,L]of wet){const[x,z]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const q=K(x+a,z+b);if(town.paths.get(q)===4){if(!wet.has(q)&&(a===0||b===0)&&H(q)<L-3)continue;continue}if(!skip(x+a,z+b,q)&&H(q)<L)put(q,L)}}
  town.items=town.items.filter(i=>{if(i.t!=='deco'||i.pts||!Number.isInteger(i.x))return true;const c=cells.get(K(i.x,i.z));return!c||c[0]>1.2||!wet.size});
  return{n,roads};
}
function carveRiver(town,pts,R,look,solid=()=>false){
  const W=RIVERS[look];let l=pts.map(p=>[p[0]+.5,p[1]+.5]);
  if(l.length>2){const t=[l[0]];for(const p of l.slice(1,-1))if(Math.hypot(p[0]-t.at(-1)[0],p[1]-t.at(-1)[1])>=R*1.3)t.push(p);t.push(l.at(-1));l=t}
  for(let n=0;n<3;n++){const t=[l[0]];for(let i=0;i+1<l.length;i++){const[a,b]=l[i],[c,d]=l[i+1];t.push([a*.75+c*.25,b*.75+d*.25],[a*.25+c*.75,b*.25+d*.75])}t.push(l.at(-1));l=t}
  let S=[];for(let i=0;i+1<l.length;i++){const[a,b]=l[i],[c,d]=l[i+1],n=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)));for(let j=0;j<n;j++)S.push([a+(c-a)*j/n,b+(d-b)*j/n])}S.push(l.at(-1));
  if(S.length>700)return{n:0,why:'That river is too long. Draw it in two parts.'};
  if(!W.wall){const N=S.length,am=Math.min(R*.9+1.5,N*.09);S=S.map(([x,z],i)=>{const a=S[Math.max(0,i-3)],b=S[Math.min(N-1,i+3)],dx=b[0]-a[0],dz=b[1]-a[1],q=Math.hypot(dx,dz)||1,t=Math.min(1,i/14,(N-1-i)/14),o=(waterRand(i,Math.floor(S[0][0])+Math.floor(S[0][1])*7,13,5)-.5)*2*am*t;return[x-dz/q*o,z+dx/q*o]})}
  const top=(x,z)=>{const k=Math.floor(x)+','+Math.floor(z);return town.height.get(k)||0},N=S.length;let g=S.map(([x,z])=>{const l=[top(x,z),top(x+R*.6,z),top(x-R*.6,z),top(x,z+R*.6),top(x,z-R*.6)].sort((a,b)=>a-b);return l[1]});
  const avg=l=>l.reduce((s,v)=>s+v,0)/l.length;if(avg(g.slice(-6))>avg(g.slice(0,6))){S.reverse();g.reverse()}
  // the level: never up, and in steps, so that the drops become falls
  const B2=7,L=new Array(N);let run=g[0];for(let i=0;i<N;i+=B2){run=Math.min(run,...g.slice(i,i+B2+2));for(let j=i;j<Math.min(N,i+B2);j++)L[j]=run}
  const cells=new Map(),D=R+15,wd=S.map((p,i)=>W.wall?R:Math.max(1.2,R*(.78+waterRand(i,3,9,6)*.62)+(L[i]<(L[i-3]??L[i])?1.4:0)));
  S.forEach(([cx,cz],i)=>{for(let x=Math.floor(cx-D);x<=cx+D;x++)for(let z=Math.floor(cz-D);z<=cz+D;z++){const e=Math.hypot(x+.5-cx,z+.5-cz)-wd[i];if(e>13)continue;const k=x+','+z,c=cells.get(k);if(!c||e<c[0])cells.set(k,[e,L[i]])}});
  let falls=0;for(let i=1;i<N;i++)if(L[i]<L[i-1]-1)falls++;
  return{...layShore(town,cells,look,solid),falls};
}
function digLake(town,x0,z0,R,look,solid=()=>false){
  const W=RIVERS[look],hs=[],cells=new Map(),D=R*1.35+14;const edge=a=>W.wall?R:R*(.74+waterRand(Math.cos(a)*3+x0,Math.sin(a)*3+z0,1.7,7)*.52);
  for(let a=0;a<64;a++){const t=a/64*6.2832,r=edge(t);hs.push(town.height.get(Math.round(x0+Math.cos(t)*r)+','+Math.round(z0+Math.sin(t)*r))||0)}hs.sort((a,b)=>a-b);const L=hs[6];if(hs[57]-hs[6]>16)return{n:0,why:'That is too steep for a lake. Try a smaller one, or flatten the ground with Terrain.'};
  const isle=R>9&&!W.wall&&rnd(x0,1,z0,841)<.6,ia=rnd(x0,2,z0,841)*6.28,ix0=x0+Math.cos(ia)*R*.3,iz0=z0+Math.sin(ia)*R*.3,ir=R*.17+rnd(x0,3,z0,841)*1.5;
  for(let x=Math.floor(x0-D);x<=x0+D;x++)for(let z=Math.floor(z0-D);z<=z0+D;z++){const d=W.wall?Math.max(Math.abs(x-x0),Math.abs(z-z0)*1.35):Math.hypot(x-x0,z-z0);let e=d-edge(Math.atan2(z-z0,x-x0));if(isle)e=Math.max(e,ir+waterRand(x,z,3,8)*1.5-Math.hypot(x-ix0,z-iz0));if(e<13)cells.set(x+','+z,[e,L])}
  return{...layShore(town,cells,look,solid),falls:0};
}
function dryOut(town,x,z){ // fills in the water that was clicked, with its banks
  const seen=new Set([x+','+z]),l=[[x,z]];if(!town.banks.has(x+','+z))return 0;for(const[a,b]of l)for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+c)+','+(b+d);if(!seen.has(k)&&town.banks.has(k)){seen.add(k);l.push([a+c,b+d])}}
  for(const k of seen){if(town.paths.get(k)===4)town.paths.delete(k);town.banks.delete(k)}return seen.size;
}
// water that a new town made for itself gets banks as well
function dressBanks(town,look,sure=()=>true){
  for(const[k,t]of[...town.paths])if(t===4&&!town.banks.has(k)&&sure(k)){town.banks.set(k,look);const[x,z]=k.split(',').map(Number),w=RIVERS[look].wall?1:2;for(let a=-w;a<=w;a++)for(let b=-w;b<=w;b++){const q=(x+a)+','+(z+b);if(town.paths.has(q)||town.banks.has(q)||Math.hypot(a,b)>w*.6+waterRand(x+a,z+b,5,3)*w*.7)continue;town.banks.set(q,look)}}
}
