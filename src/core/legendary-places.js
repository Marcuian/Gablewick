/* ---------- Places out of old stories ----------
   Mountains are heights, caves are entries in town.rock (see the generator), so everything here can be reshaped by hand afterwards. */
const blur=(x,z,s,k)=>{const X=Math.floor(x/s),Z=Math.floor(z/s),u=x/s-X,v=z/s-Z,a=u*u*(3-2*u),b=v*v*(3-2*v),q=(i,j)=>rnd(X+i,k,Z+j,300);return(q(0,0)*(1-a)+q(1,0)*a)*(1-b)+(q(0,1)*(1-a)+q(1,1)*a)*b};
function legends(c){ // c: the helpers of the city planner
  const {town,put,at,pick,ri,R,on,land,wet,solid,taken,things,thing,rooms,styles,scatter,street,add,BLOCK,free}=c, K=(x,z)=>x+','+z;
  const lift=(x,z,h)=>{h=Math.round(Math.min(HMAX,h));if(!on(x,z)||solid(x,z)||taken.has(K(x,z))||wet(x,z)||town.rock.has(K(x,z)))return;if(h>land(x,z)){town.height.set(K(x,z),h);if(at(x,z))town.paths.delete(K(x,z));town.lines.delete(K(x,z))}};
  // a ragged mountain; cut(x,z) may shave it back to a cliff
  const mountain=(cx,cz,rx,rz,H,seed,cut)=>{const m=Math.ceil(Math.max(rx,rz)*1.25);for(let x=cx-m;x<=cx+m;x++)for(let z=cz-m;z<=cz+m;z++){const d=Math.hypot((x-cx)/rx,(z-cz)/rz)+(blur(x,z,17,seed)-.5)*.42+(blur(x,z,7,seed+1)-.5)*.13;if(d>=1)continue;let h=H*Math.pow(1-d,.82)*(.82+blur(x,z,11,seed+2)*.4);h=Math.round(h/2.4)*2.4+(blur(x,z,4,seed+3)-.5)*2;if(cut)h=cut(x,z,h);if(h>=1)lift(x,z,h)}};
  // takes the rock away between a floor and a ceiling; where too little would be left on top it is open to the sky
  const carve=(x,z,lo,f=0)=>{const k=K(x,z);if(!on(x,z)||solid(x,z))return;lo=Math.round(lo);const v=town.rock.get(k)||0;if(v<0)return;if(v>0){if(lo>v%100){const hi=Math.floor(v/100);if(hi>lo+1)town.rock.set(k,lo+100*hi);else town.rock.delete(k)}return}const h=land(x,z);if(h<=f)return;f?town.height.set(k,f):town.height.delete(k);if(h>lo+1)town.rock.set(k,lo+100*h)};
  const chamber=(cx,cz,rx,rz,hi,seed,edge=4)=>{const m=Math.ceil(Math.max(rx,rz)*1.2);for(let x=cx-m;x<=cx+m;x++)for(let z=cz-m;z<=cz+m;z++){const d=Math.hypot((x-cx)/rx,(z-cz)/rz)+(blur(x,z,6,seed)-.5)*.26;if(d<1)carve(x,z,Math.max(edge,hi*Math.sqrt(1-d*d)*(.88+blur(x,z,5,seed+1)*.24)))}};
  // a tunnel with a railway down the middle
  const tunnel=pts=>{const cells=[];for(let i=0;i+1<pts.length;i++){let[x,z]=pts[i];const[a,b]=pts[i+1];cells.push([x,z]);while(x!==a||z!==b){if(x!==a&&(Math.abs(a-x)>=Math.abs(b-z)||z===b))x+=Math.sign(a-x);else z+=Math.sign(b-z);cells.push([x,z])}}
    for(const[x,z]of cells)for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)carve(x+i,z+j,3+(rnd(x+i,7,z+j,301)<.3?1:0));for(const[x,z]of cells)if(on(x,z)&&!wet(x,z)&&!taken.has(K(x,z))&&!isRoad(at(x,z))&&at(x,z)%100!==12)put(x,z,19);return cells};
  const flatRoute=(x0,z0,x1,z1)=>R()<.5?[[x0,z0],[x1,z0],[x1,z1]]:[[x0,z0],[x0,z1],[x1,z1]];
  const cavern=(k,th,x,z,s,rad)=>{for(let i=-rad;i<=rad;i++)for(let j=-rad;j<=rad;j++)if(!(town.rock.get(K(x+i,z+j))>0))return false;return thing(th,k,x,z,s,ri(0,3),rad)};
  const mid=b=>[(b[0]+b[2])>>1,(b[1]+b[3])>>1,b[2]-b[0]+1,b[3]-b[1]+1];
  const woods=(b,th,n,list=TREES[th])=>{for(let t=0;t<n*6&&n>0;t++){const x=ri(b[0]+3,b[2]-3),z=ri(b[1]+3,b[3]-3);if(land(x,z)<22&&!at(x,z)&&thing(th,pick(list),x,z,ri(0,1),0,2))n--}};

  BLOCK.mine=(b,th)=>{ // a hill full of tunnels, a head frame, spoil and the miners' cabins
    const[cx,cz,w,d]=mid(b),seed=ri(1,9e4),zf=b[1]+Math.round(d*.62),mx=cx,mz=b[1]+Math.round(d*.34),rx=w*.47,rz=d*.36,dw=th===9?0:th;
    mountain(mx,mz,rx,rz,Math.min(46,w*.46),seed,(x,z,h)=>z>zf-2-blur(x,3,8,seed)*4?0:h<6?h:h);
    const gx=cx+ri(-6,6),end=b[3]-2,hall=[mx+ri(-4,4),mz],R0=Math.min(13,w*.13);
    chamber(hall[0],hall[1],R0,R0*.85,14,seed+5);const main=tunnel([[gx,end],[gx,zf-2],[gx,hall[1]+4],[hall[0],hall[1]+4]]);
    const seams=[];for(const[u,v]of[[-.68,.1],[.68,-.05],[-.35,-.55],[.4,-.6]]){const x=Math.round(mx+u*rx*.86),z=Math.round(mz+v*rz*.86);if(land(x,z)<9)continue;chamber(x,z,ri(5,7),ri(5,7),ri(7,9),seed+x);tunnel(flatRoute(hall[0],hall[1],x,z));seams.push([x,z])}
    // the crystal cave lies at the end of one seam, a pool shines in the great one
    for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++)if(Math.hypot(x,z)<3.3&&at(hall[0]-5+x,hall[1]-4+z)===undefined&&town.rock.get(K(hall[0]-5+x,hall[1]-4+z))>0)put(hall[0]-5+x,hall[1]-4+z,4);
    seams.forEach(([x,z],i)=>{for(let n=0,t=0;n<(i?2:5)&&t<40;t++)if(cavern(i===1?'bones':i===2?'kegs':'crystal',8,x+ri(-5,5),z+ri(-5,5),i?0:ri(0,1),i?1:2))n++;for(let t=0;t<20;t++)if(cavern('brazier',8,x+ri(-4,4),z+ri(-4,4),0,1))break});
    for(let n=0,t=0;n<5&&t<60;t++)if(cavern(pick(['crystal','minecart','brazier','crystal']),8,hall[0]+ri(-9,9),hall[1]+ri(-8,8),0,2))n++;
    for(const e of[-1,1])thing(8,'brazier',gx+e*4,zf+2,1,0,1);
    const s=w>84?1:0,q=REACH.minehead[s];for(const e of R()<.5?[-1,1]:[1,-1])if(thing(8,'minehead',gx+e*(q+7),zf+q+4,s,0,q))break;
    const pal=styles(dw);for(let n=0,t=0;n<Math.round(w/16)&&t<240;t++){const m=pick([[[0,0,1]],[[0,0,1],[1,0,1]],[[0,0,2]]]),S=SIZES[ri(0,1)].S,sz=S===5?0:1,W=(m.length>1?2:1)*S,x=ri(b[0]+1,b[2]-W-1),z=ri(zf+3,b[3]-S-1);if(free(x,z,W,S,2,b)&&rooms(sz,x,z,m.map(e=>[...e,pick(pal)]).map((e,i,l)=>[e[0],e[1],e[2],l[0][3]])))n++}
    for(let n=4;n--;){const x=gx+ri(-24,24),z=ri(zf+6,b[3]-4);if(Math.abs(x-gx)>5&&!at(x,z)&&free(x-3,z-3,7,7,1,b)){for(let i=-3;i<4;i++)for(let j=-3;j<4;j++){const h=Math.round(3.3-Math.hypot(i,j));if(h>0)lift(x+i,z+j,h)}for(let i=-3;i<4;i++)for(let j=-3;j<4;j++)if(land(x+i,z+j))put(x+i,z+j,th*100+1)}}
    scatter([b[0],zf+3,b[2],b[3]],8,['kegs','crates','minecart','anvil','fire','cart'],Math.round(w/14),2);woods(b,8,Math.round(w*d/420),['pine','pine','rocks']);
  };
  BLOCK.hold=(b,th)=>{ // a city inside a mountain: a gate between giants, a pillared street, fire in the floor and a king at the end of it
    const[cx,cz,w,d]=mid(b),dw=th===0||th===9?8:th,seed=ri(1,9e4),zf=b[1]+Math.round(d*.74),mz=b[1]+Math.round(d*.42),big=w>=150,hx=Math.round(w*.31),z0=b[1]+Math.round(d*.15),z1=zf-Math.round(d*.1),gw=big?5:3,gh=big?15:9,hi=Math.min(42,Math.round(w*.23));
    mountain(cx,mz,w*.52,d*.5,Math.min(HMAX,w*.46),seed,(x,z,h)=>{const e=Math.abs(x-cx);if(z>=zf)return e>w*.25?Math.min(h,(e-w*.25)*2.2-(z-zf)*.8):0;if(e>gw+5&&z>zf-1-blur(x,5,7,seed)*4)return 0;return e<w*.25&&z>zf-16?Math.max(h,hi*(1.05-(e/(w*.25))**3*.45)+blur(x,z,7,seed)*9-3):h});
    const top=(x,z)=>{const u=Math.abs(x-cx)/hx,v=z<(z0+z1)/2?(((z0+z1)/2-z)/((z1-z0)/2)):((z-(z0+z1)/2)/((z1-z0)/2)),n=(blur(x,z,8,seed+9)-.5)*.16;if(u+n>1||v+n>1)return 0;return Math.max(9,hi*Math.pow(1-Math.max(0,u+n)**2.6,.5)*Math.pow(1-Math.max(0,v+n)**6,.4))};
    for(let x=cx-hx-4;x<=cx+hx+4;x++)for(let z=z0-4;z<=z1+4;z++){const t=top(x,z);if(t)carve(x,z,Math.min(t,land(x,z)-3))}
    for(let z=z1-3;z<=zf+3;z++)for(let x=cx-gw;x<=cx+gw;x++)carve(x,z,gh);
    // two falls of fire beside the gate
    if(big)for(const e of[-1,1]){const X=cx+e*(gw+10);let Z=zf+2;while(Z>zf-12&&!land(X,Z))Z--;const t=Math.min(land(X,Z),land(X+1,Z),land(X,Z-3)||99);if(t>12)for(const i of[0,1]){for(let q=0;q<4;q++){town.height.set(K(X+i,Z-q),t);put(X+i,Z-q,18)}for(let q=1;q<=5;q++)if(!land(X+i,Z+q))put(X+i,Z+q,18);for(let j=2;j<6;j++)for(let u=-1;u<3;u++)if(!land(X+u,Z+j)&&on(X+u,Z+j))put(X+u,Z+j,18)}}
    const avenue=big?3:2,G=avenue+3;street(cx,z0+Math.round(d*.17),cx,b[3]-2,avenue,dw,false);
    // cross streets and houses on both sides; roofs stay clear of the rock
    const back=z0+Math.round(d*.17),lane=big?1:1,rows=[];for(let z=z1-Math.round((z1-back)*.16);z>back+16;z-=big?33:27)rows.push(z);for(const z of rows)street(cx-hx+9,z,cx+hx-9,z,lane,dw,false);
    // two rivers of fire run along the walls
    if(big)for(const e of[-1,1])for(let z=back-4;z<z1-6;z++)for(let q=0;q<3;q++){const x=cx+e*(hx-5-Math.round(blur(z,0,14,seed+e)*4)-q);if(town.rock.get(K(x,z))>0&&!at(x,z)&&!taken.has(K(x,z)))put(x,z,18)}
    for(let z=back+8;z<z1-2;z+=big?11:9)for(const e of[-1,1])cavern('pillar',8,cx+e*(G+2),z,big?2:1,big?3:2);
    const pal=styles(dw),fits=(x,z,S,H)=>{for(let i=-2;i<S+2;i++)for(let j=-2;j<S+2;j++){const k=K(x+i,z+j),v=town.rock.get(k)||0;if(v<=0||taken.has(k)||at(x+i,z+j)||v%100<H)return false}for(const[a,c2,r]of things)if(a+r>=x-1&&a-r<=x+S&&c2+r>=z-1&&c2-r<=z+S)return false;return true};
    for(let t=0,n=0;n<(big?64:26)&&t<2600;t++){const s=R()<.25?0:R()<.75?1:2,{S,H}=SIZES[s],x=ri(cx-hx+3,cx+hx-S-3),z=ri(z0+3,z1-S-3);let f=0;while(f<6&&fits(x,z,S,(f+1)*H+S+1))f++;if(!f)continue;const c1=pick(pal);if(rooms(s,x,z,[[0,0,Math.max(1,ri(Math.ceil(f/2),f)),c1]]))n++}
    // the king's hall, and what he guards
    const K0=big?2:1,S=SIZES[K0].S,kz=z0+Math.round(d*.04)+2,bul=dw===8?pal[pal.length-1]:pal[0];rooms(K0,cx-S-(S>>1),kz,[[0,0,2,bul],[1,0,3,bul],[2,0,2,bul],[1,1,1,bul]]);
    for(const e of[-1,1]){cavern('dwarf',8,cx+e*(G+9),back+4,big?1:0,big?5:3);thing(8,'dwarf',cx+e*(gw+(big?24:10)),zf+(big?11:7),big?2:1,0,big?10:5);thing(8,'brazier',cx+e*(G+2),b[3]-6,2,0,1);thing(8,'brazier',cx+e*(G+2),zf+14,1,0,1)}
    add({t:'deco',k:'greatgate',g:1,x:cx,y:0,z:zf,s:big?2:1,r:0,th:8});things.push([cx,zf,gw+4]);
    for(let t=0;t<60;t++)if(cavern('greatforge',8,cx+pick([-1,1])*ri(16,hx-10),ri(back,z1-10),0,6))break;
    for(let n=0,t=0;n<(big?34:14)&&t<500;t++)if(cavern(pick(['brazier','kegs','anvil','crystal','minecart','brazier','stall','brazier']),8,ri(cx-hx,cx+hx),ri(z0,z1),0,2))n++;
    // a mine tunnel leads deeper in
    const e=pick([-1,1]),tz=rows[rows.length>>1]??mz,tx=cx+e*Math.round(w*.43);if(land(tx,tz)>12){tunnel([[cx+e*(hx-6),tz+6],[tx,tz+6]]);chamber(tx,tz+6,6,6,9,seed+77);for(let n=0,t=0;n<4&&t<40;t++)if(cavern('crystal',8,tx+ri(-5,5),tz+6+ri(-5,5),1,2))n++}
    woods(b,8,Math.round(w*d/600),['pine','pine','rocks']);
  };
  BLOCK.elven=(b,th)=>{ // great trees with walks slung between them, and lights below
    const[cx,cz,w,d]=mid(b),el=th===0||th===8?9:th,seed=ri(1,9e4),big=w>=100;for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++){const e=Math.min(x-b[0],b[2]-x,z-b[1],b[3]-z);if(blur(x,z,23,seed)+(blur(x,z,5,seed+1)-.5)*.12-Math.max(0,18-e)*.02>.78&&e>4&&!wet(x,z)&&!solid(x,z)&&Math.hypot(x-cx,z-cz)>16)put(x,z,4)}
    const trees=[],P=[8,13,19],W=[5.6,7.8,10.1],plant=(x,z,s)=>{const r=[7,9,11][s];if(trees.some(t=>Math.hypot(t.x-x,t.z-z)<(big?27:20)))return;for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)if(at(x+i,z+j)===4)town.paths.delete(K(x+i,z+j));if(thing(9,'greattree',x,z,s,0,r))trees.push({x,z,s})};
    const s0=big?1:0,step=big?34:26;plant(cx,cz,big?2:1);for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const x=cx+i*step+((j&1)?step>>1:0)+ri(-3,3),z=cz+Math.round(j*step*.87)+ri(-3,3);if((i||j)&&x>b[0]+13&&x<b[2]-13&&z>b[1]+13&&z<b[3]-13)plant(x,z,s0)}
    // rope walks from tree to tree, at the height of the platforms
    const done=new Set();for(const a of trees)trees.filter(t=>t!==a).sort((p,q)=>Math.hypot(p.x-a.x,p.z-a.z)-Math.hypot(q.x-a.x,q.z-a.z)).slice(0,3).forEach(c2=>{const key=[trees.indexOf(a),trees.indexOf(c2)].sort().join();const L=Math.hypot(c2.x-a.x,c2.z-a.z);if(done.has(key)||L>step*1.35)return;done.add(key);const u=(c2.x-a.x)/L,v=(c2.z-a.z)/L,p=[Math.round(a.x+u*(W[a.s]-1)),Math.round(a.z+v*(W[a.s]-1))],q=[Math.round(c2.x-u*(W[c2.s]-1)),Math.round(c2.z-v*(W[c2.s]-1))],it={t:'bridge',v:3,x:p[0],z:p[1],pts:[p,q],y0:P[a.s],y1:P[c2.s],g0:0,g1:0,s:0,w:1,doors:[],th:el};if(trackCols(it))add(it)});
    // houses: some on the ground, some up in the air, where they grow a trunk of their own
    const pal=styles(el);for(let n=0,t=0;n<Math.round(w*d/1300)&&t<500;t++){const s=ri(0,1),{S,H}=SIZES[s],x=ri(b[0]+3,b[2]-S-3),z=ri(b[1]+3,b[3]-S-3);if(!free(x,z,S,S,4,b))continue;if(R()<.45){const id=`g${s}_${x}_0_${z}`,y=s?2:3;town.lats[id]={s,ox:x,oy:0,oz:z};town.cells.set(`${id}:0,${y},0`,pick(pal));for(let i=-3;i<S+3;i++)for(let j=-3;j<S+3;j++)taken.add(K(x+i,z+j))}else rooms(s,x,z,[[0,0,ri(1,2),pick(pal)]]);n++}
    if(w>84){for(let t=0;t<80;t++){const x=ri(b[0]+10,b[2]-10),z=ri(b[1]+10,b[3]-10);if(thing(9,'wizard',x,z,1,0,7))break}for(let t=0;t<60;t++)if(thing(9,'portal',ri(b[0]+8,b[2]-8),ri(b[1]+8,b[3]-8),0,0,4))break}
    scatter(b,9,['moonwell'],Math.max(1,Math.round(w*d/5000)),3,1);scatter(b,9,['mushroom','mushroom','glowtree','leafarch','garden'],Math.round(w*d/260),2);scatter(b,9,['mushroom','glowtree'],Math.round(w*d/900),4,1);woods(b,9,Math.round(w*d/260),['tree','tree','glowtree']);
  };
  BLOCK.sky=(b,th)=>{ // islands in the air, tied together with rope, water falling off the edge
    const[cx,cz,w,d]=mid(b),seed=ri(1,9e4),isles=[],make=(x,z,r,h)=>{if(isles.some(i=>Math.hypot(i.x-x,i.z-z)<i.r+r+5)||x-r<b[0]||x+r>b[2]||z-r<b[1]||z+r>b[3])return false;const m=Math.ceil(r*1.3);
      for(let i=-m;i<=m;i++)for(let j=-m;j<=m;j++){const X=x+i,Z=z+j,e=Math.hypot(i,j)/r+(blur(X,Z,6,seed)-.5)*.34;if(e>=1||!on(X,Z)||solid(X,Z)||taken.has(K(X,Z)))continue;const deep=Math.pow(1-e,.72)*r*1.05*(.7+blur(X,Z,4,seed+1)*.6)+2;town.paths.delete(K(X,Z));town.height.set(K(X,Z),h);town.rock.set(K(X,Z),-Math.max(4,Math.round(h-deep)))}
      isles.push({x,z,r,h});return true};
    const big=Math.min(w,d),R1=Math.round(big*.17);make(cx,cz,R1,Math.min(46,30+Math.round(big*.09)));for(let t=0;t<900&&isles.length<Math.max(4,Math.round(w*d/1900));t++){const r=ri(7,Math.max(9,Math.round(R1*.72)));make(ri(b[0]+r,b[2]-r),ri(b[1]+r,b[3]-r),r,ri(24,48))}
    const pal=styles(th),main=isles[0];
    const link=(a,c2)=>{const L=Math.hypot(c2.x-a.x,c2.z-a.z),u=(c2.x-a.x)/L,v=(c2.z-a.z)/L,edge=(i,s)=>{let q=i.r*1.3;while(q>1&&!(town.rock.get(K(Math.round(i.x+u*s*q),Math.round(i.z+v*s*q)))<0))q-=.5;q-=2;return[Math.round(i.x+u*s*q),Math.round(i.z+v*s*q)]},p=edge(a,1),q=edge(c2,-1),it={t:'bridge',v:3,x:p[0],z:p[1],pts:[p,q],y0:a.h-1,y1:c2.h-1,g0:1,g1:1,s:0,w:1,doors:[],th};if(Math.hypot(q[0]-p[0],q[1]-p[1])<70&&trackCols(it)){for(const e of[p,q])for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)taken.add(K(e[0]+i,e[1]+j));add(it);return true}return false};
    const inn=[main],out=isles.slice(1);while(out.length){let best=null;for(const a of inn)for(const c2 of out){const L=Math.hypot(a.x-c2.x,a.z-c2.z)-a.r-c2.r+Math.abs(a.h-c2.h)*.4;if(!best||L<best[0])best=[L,a,c2]}if(!link(best[1],best[2])){let ok=false;for(const a of inn)if(a!==best[1]&&link(a,best[2])){ok=true;break}}inn.push(best[2]);out.splice(out.indexOf(best[2]),1)}
    // a spring on the main island runs over the edge into a pool
    isles.slice(0,isles.length>4?2:1).forEach((m,n)=>{const a=2.2+n*2.4;let last=null;for(let q=m.r*.35;q<m.r*1.5;q+=.4){const X=Math.round(m.x+Math.cos(a)*q),Z=Math.round(m.z+Math.sin(a)*q);if(town.rock.get(K(X,Z))<0){for(const[i,j]of[[0,0],[1,0],[0,1]])if(town.rock.get(K(X+i,Z+j))<0&&!taken.has(K(X+i,Z+j)))put(X+i,Z+j,4)}else{last=[X,Z];break}}if(last)for(let i=-5;i<6;i++)for(let j=-5;j<6;j++)if(Math.hypot(i,j)<4.6+blur(i,j,3,seed)&&!(town.rock.get(K(last[0]+i,last[1]+j))<0)&&on(last[0]+i,last[1]+j)&&!solid(last[0]+i,last[1]+j))put(last[0]+i,last[1]+j,4)});
    for(const i of isles){const m=i===main;for(let n=0,t=0;n<(m?Math.round(i.r*.42):i.r>11?3:1)&&t<160;t++){const s=i.r<10?0:m&&!n?1:ri(0,1),{S}=SIZES[s],x=i.x+ri(-i.r,i.r-S),z=i.z+ri(-i.r,i.r-S);let ok=true;for(let a=-1;a<=S&&ok;a++)for(let e=-1;e<=S;e++)if(!(town.rock.get(K(x+a,z+e))<0)||taken.has(K(x+a,z+e))||at(x+a,z+e)){ok=false;break}if(ok&&rooms(s,x,z,[[0,0,m&&!n?4:ri(1,2),pick(pal)]])){n++;for(let a=-2;a<S+2;a++)for(let e=-2;e<S+2;e++)taken.add(K(x+a,z+e))}}
      const box=[i.x-i.r,i.z-i.r,i.x+i.r,i.z+i.r];for(let n=Math.round(i.r*i.r/42),t=0;n>0&&t<80;t++){const x=ri(box[0],box[2]),z=ri(box[1],box[3]);if([[0,0],[2,0],[-2,0],[0,2],[0,-2]].every(([a,e])=>town.rock.get(K(x+a,z+e))<0)&&thing(th,pick([...TREES[th],...TREES[th],...YARD[th],LAMPS[th]]),x,z,0,0,1))n--}}
    woods(b,th,Math.round(w*d/900));
  };
  BLOCK.lair=(b,th)=>{ // a burning mountain with something asleep in it
    const[cx,cz,w,d]=mid(b),seed=ri(1,9e4),mz=b[1]+Math.round(d*.44),r=Math.min(w*.5,d*.46),H=Math.min(HMAX,w*.52),cr=Math.max(5,Math.round(w*.075)),zf=mz+Math.round(r*.98);
    mountain(cx,mz,r,r,H,seed,(x,z,h)=>{const q=Math.hypot(x-cx,z-mz),rm=H*.74;const lim=rm+(q<cr+4?2:2-(q-cr-4)*(rm+2)/(r-cr-4)*.92)+(blur(x,z,5,seed)-.5)*4;return q<r*.4?lim:Math.min(h*1.25,lim)});
    // the crater, and one stream that finds its way down
    const rim=Math.round(H*.7);for(let x=cx-cr-1;x<=cx+cr+1;x++)for(let z=mz-cr-1;z<=mz+cr+1;z++)if(Math.hypot(x-cx,z-mz)<cr+.4){town.height.set(K(x,z),rim);put(x,z,18)}
    let x=cx+cr*.7,z=mz+cr*.7,ang=.9;for(let n=0,h=rim;n<r*1.6;n++){x+=Math.cos(ang);z+=Math.sin(ang);ang=.9+(blur(n,1,9,seed)-.5)*1.5;for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]]){const X=Math.round(x)+i,Z=Math.round(z)+j;if(!on(X,Z)||at(X,Z)===4||solid(X,Z))continue;const q=land(X,Z);h=Math.min(h,Math.max(1,q||1));if(q>=1){town.height.set(K(X,Z),Math.min(q,h));put(X,Z,18)}}if(!land(Math.round(x),Math.round(z)))break}
    // its hall, right under the fire
    const lx=cx-Math.round(r*.12),lz=mz+Math.round(r*.42),hall=Math.round(r*.3),s=w>=130?2:w>=96?1:0,rd=REACH.dragon[s]-1;const lim=Math.max(12,Math.round([12,17,25][s]));
    for(let i=-hall-3;i<=hall+3;i++)for(let j=-hall-3;j<=hall+3;j++){const q=Math.hypot(i,j)/hall+(blur(lx+i,lz+j,6,seed+4)-.5)*.2;if(q<1&&at(lx+i,lz+j)!==18){const k=K(lx+i,lz+j);carve(lx+i,lz+j,Math.max(5,Math.min(lim*Math.sqrt(1-q*q)+3,land(lx+i,lz+j)-3)))}}
    for(let Z=lz+hall-3;Z<=b[3]-2;Z++)for(let i=-3;i<=3;i++){const X=lx+i+Math.round(Math.sin(Z/7)*1.6);if(at(X,Z)!==18)carve(X,Z,Math.abs(i)>2?5:7);if(Math.abs(i)<2&&!at(X,Z)&&!solid(X,Z)&&on(X,Z)&&!land(X,Z))put(X,Z,1)}
    for(let q=s;q>=0;q--)if((()=>{for(let e=0;e<30;e++)if(cavernish(lx+ri(-2,2),lz+ri(-3,2),q))return true;return false})())break;
    function cavernish(X,Z,q){const v=REACH.dragon[q]-(q?3:1);for(let i=-v;i<=v;i+=2)for(let j=-v;j<=v;j+=2)if(Math.hypot(i,j)<v&&!(town.rock.get(K(X+i,Z+j))>0))return false;add({t:'deco',k:'dragon',g:1,x:X,y:0,z:Z,s:q,r:0,th:8});things.push([X,Z,v]);return true}
    for(let n=0,t=0;n<9&&t<140;t++)if(cavern(pick(['bones','brazier','crystal','bones','kegs']),8,lx+ri(-hall,hall),lz+ri(-hall,hall),0,2))n++;
    // what is left of those who came before, and a camp of those who have not learnt
    const f=[b[0]+3,zf+2,b[2]-3,b[3]-3];if(f[3]-f[1]>9){scatter(f,8,['bones','bones','rocks','graves'],Math.round(w/12),3,1);const q=[Math.max(f[0],b[2]-38),f[1],f[2],f[3]];scatter(q,0,['tent','tent','fire','crates','cart','banner'],6,2)}
    woods([b[0],zf,b[2],b[3]],8,Math.round(w/8),['rocks','pine']);
  };
  BLOCK.burrows=(b,th)=>{ // green hills with round doors in them
    const[cx,cz,w,d]=mid(b),pal=styles(th),seed=ri(1,9e4),lanes=[];
    for(let x=b[0]+1;x<=b[2]-1;x++){const z=Math.round(cz+Math.sin(x/15+seed%7)*d*.12);lanes.push([x,z]);for(let j=-1;j<2;j++)if(!wet(x,z+j)&&!solid(x,z+j))put(x,z+j,th*100+3)}
    for(let t=0,n=0;n<Math.round(w*d/520)&&t<500;t++){const s=R()<.6?0:1,{S,H}=SIZES[s],two=0,W=S*(1+two),x=ri(b[0]+7,b[2]-W-7),z=ri(b[1]+7,b[3]-S-7),up=z>lanes[Math.min(lanes.length-1,Math.max(0,x-b[0]-1))][1];if(!free(x-5,z-5,W+10,S+10,0,b))continue;
      // the hill leans over the house on every side but the one that faces the lane
      for(let i=-8;i<W+8;i++)for(let j=-8;j<S+8;j++){const X=x+i,Z=z+j,ox=Math.max(-i,i-W+1,0),oz=Math.max(-j,j-S+1,0),front=up?j<0:j>=S,e=Math.hypot(ox,oz)+(blur(X,Z,5,seed)-.5)*2;if(front&&ox<2)continue;const h=Math.round((H+1.6)*Math.cos(Math.min(1,e/8.5)*1.57));if(h>0&&(!front||ox>=2)&&!(i>=0&&i<W&&j>=0&&j<S))lift(X,Z,h)}
      if(rooms(s,x,z,two?[[0,0,1,pick(pal)],[1,0,1,pal[0]]].map((q,i,l)=>[q[0],q[1],q[2],l[0][3]]):[[0,0,1,pick(pal)]])){n++;for(let i=-6;i<W+6;i++)for(let j=-6;j<S+6;j++)taken.add(K(x+i,z+j));const px=x+(S>>1),q=lanes[Math.min(lanes.length-1,Math.max(0,px-b[0]-1))][1];for(let Z=up?z-1:z+S;up?Z>q:Z<q;Z+=up?-1:1)if(!land(px,Z)&&!wet(px,Z)&&on(px,Z)&&!at(px,Z))put(px,Z,th*100+3)}}
    thing(th,'tree',cx,cz+ri(9,12),2,0,4);for(let t=0,n=Math.round(w*d/2600);t<90&&n>0;t++){const W=ri(8,13),D=ri(8,12),X=ri(b[0]+1,b[2]-W-1),Z=ri(b[1]+1,b[3]-D-1);if(c.field(X,Z,X+W,Z+D,th))n--}
    scatter(b,th,['garden','bench','garden','woodpile',LAMPS[th],'kegs'],Math.round(w*d/420),2);scatter(b,th,TREES[th],Math.round(w*d/420),2);
  };
}
