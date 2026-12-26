/* ---------- Road works ---------- */
/* Eases a street over the land: at most one step up in three blocks. Small rises are cut and filled, a hill that
   stands too high gets a tunnel. Works on the plan of the town, before the street is painted. */
function gradeRoad(town,[x0,z0,x1,z1],w,solid=()=>false){
  const ax=Math.abs(x1-x0)>=Math.abs(z1-z0),a0=Math.min(ax?x0:z0,ax?x1:z1),a1=Math.max(ax?x0:z0,ax?x1:z1),c=ax?z0:x0,W=w+WALKW[Math.min(2,w-1)],lo=a0-W,hi=a1+W,n=hi-lo+1,Q=(i,u)=>ax?[lo+i,c+u]:[c+u,lo+i],on=(x,z)=>x>=0&&z>=0&&x<WS&&z<WS,K=(x,z)=>x+','+z;
  const top=k=>{const v=town.rock.get(k)||0;return v>0?Math.floor(v/100):town.height.get(k)||0},g=[],pin=new Array(n).fill(false);
  for(let i=0;i<n;i++){let s=0,m=0,p=null;for(let u=-W;u<=W;u++){const[x,z]=Q(i,u);if(!on(x,z))continue;const k=K(x,z),t=town.paths.get(k);s+=t===4||isRoad(t)?town.height.get(k)||0:top(k);m++;if(t===4||isRoad(t)||solid(x,z)||(town.rock.get(k)||0)<0)p=town.height.get(k)||0}g[i]=p??(m?Math.round(s/m):0);pin[i]=p!==null}
  if(!g.some(v=>v!==g[0]))return 0;
  const L=g.slice(),U=g.slice(),slope=1/3;for(let i=1;i<n;i++){L[i]=Math.min(L[i],L[i-1]+slope);U[i]=Math.max(U[i],U[i-1]-slope)}for(let i=n-2;i>=0;i--){L[i]=Math.min(L[i],L[i+1]+slope);U[i]=Math.max(U[i],U[i+1]-slope)}
  let r=g.map((v,i)=>L[i]+(U[i]-L[i])*.22);for(let i=0;i<n;i++)if(pin[i])for(let j=0;j<n;j++){const e=Math.abs(i-j);r[j]=Math.max(g[i]-e*.75,Math.min(g[i]+e*.75,r[j]))}r=r.map(v=>Math.max(0,Math.round(v)));
  let dug=0;const under=new Set();
  for(let i=0;i<n;i++)for(let u=-W;u<=W;u++){const[x,z]=Q(i,u),k=K(x,z);if(!on(x,z)||pin[i]&&(town.paths.get(k)===4||isRoad(town.paths.get(k)))||solid(x,z)||town.rock.has(k))continue;const h=town.height.get(k)||0,y=r[i];if(town.paths.get(k)===4)continue;
    if(h-y>=8&&h<=HMAX){town.rock.set(k,y+5+100*h);under.add(k);dug++}y?town.height.set(k,y):town.height.delete(k)}
  // the banks beside it
  for(let i=0;i<n;i++)for(const s of[-1,1])for(let e=1;e<=8;e++){const[x,z]=Q(i,s*(W+e)),k=K(x,z);if(!on(x,z)||solid(x,z)||town.rock.has(k)||town.paths.has(k))break;if(under.has(K(...Q(i,s*W))))break;const h=town.height.get(k)||0,y=Math.max(r[i]-Math.ceil(e*1.3),Math.min(r[i]+Math.ceil(e*1.3),h));if(y===h)break;y?town.height.set(k,Math.max(0,y)):town.height.delete(k)}
  return dug;
}
const RING=[[4,8],[6,11],[8,14]]; // inner and outer edge of the roadway of a roundabout
function roundabout(town,cx,cz,s,th,{solid=()=>false,add=()=>{}}={}){
  const[ri,ro]=RING[s],W=ro+2,K=(x,z)=>x+','+z,on=(x,z)=>x>1&&z>1&&x<WS-2&&z<WS-2,hs=[];
  for(let a=-W;a<=W;a++)for(let b=-W;b<=W;b++){if(Math.hypot(a,b)>W+.4)continue;const x=cx+a,z=cz+b,k=K(x,z);if(!on(x,z))return'That runs off the edge of the map.';if(solid(x,z))return'A building is in the way.';if(town.paths.get(k)===4)return'There is water in the way.';if(town.rock.has(k))return'The ground is hollow there.';hs.push(town.height.get(k)||0)}
  hs.sort((a,b)=>a-b);const y=hs[hs.length>>1];if(hs.at(-1)-hs[0]>12)return'That is too steep. Flatten it with Terrain first.';const T=th*100;
  for(let a=-W-8;a<=W+8;a++)for(let b=-W-8;b<=W+8;b++){const d=Math.hypot(a,b),x=cx+a,z=cz+b,k=K(x,z);if(!on(x,z))continue;const h=town.height.get(k)||0;
    if(d>W+.4){if(d<=W+8&&!solid(x,z)&&!town.rock.has(k)&&town.paths.get(k)!==4){const e=Math.ceil((d-W)*(isRoad(town.paths.get(k))||(town.paths.get(k)||0)%100===12?.5:1.3)),v=Math.max(0,Math.max(y-e,Math.min(y+e,h)));if(v!==h)v?town.height.set(k,v):town.height.delete(k)}continue}
    y?town.height.set(k,y):town.height.delete(k);town.lines.delete(k);const was=town.paths.get(k);
    if(d<ri-.6)town.paths.delete(k);else if(d<ri+.4)town.paths.set(k,T+12);else if(d<=ro+.4){const m=(ri+ro)/2+.3,g=Math.atan2(b,a)/Math.PI*(s+4)*2;town.paths.set(k,T+(s>0&&Math.abs(d-m)<.55&&((Math.floor(g)%2)+2)%2?13:11))}else town.paths.set(k,isRoad(was)?T+11:T+12)}
  town.items=town.items.filter(i=>i.t!=='deco'||i.pts||!Number.isInteger(i.x)||Math.hypot(i.x-cx,i.z-cz)>W+1);
  add({t:'deco',k:STAR[th][0],g:1,x:cx,y:0,z:cz,s,r:0,th});return'';
}
function zebra(town,x,z,th){ // stripes across the street at this spot
  const at=(a,b)=>isRoad(town.paths.get(a+','+b));if(!at(x,z))return'Click on a street.';const run=d=>{let n=0;while(n<40&&at(x+DV[d][0]*(n+1),z+DV[d][1]*(n+1)))n++;return n},ns=run(0)+run(2),ew=run(1)+run(3);if(ns===ew)return'Click between two corners, not on a crossing.';const al=ew>ns,[p,q]=al?[0,2]:[3,1],from=-run(p),to=run(q);if(to-from>12)return'That is a square, not a street.';
  for(let e=-1;e<2;e++)for(let u=from;u<=to;u++){const X=al?x+e:x+u,Z=al?z+u:z+e;if(at(X,Z))town.paths.set(X+','+Z,(Math.floor(town.paths.get(X+','+Z)/100))*100+((u-from)%2?11:14))}return'';
}
