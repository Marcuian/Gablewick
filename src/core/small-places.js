/* ---------- More small places: a railway between two villages, a vineyard, ruins, a caravan stop, a ski village ---------- */
function smallPlaces(c){
  const {town,put,at,pick,ri,R,on,land,wet,solid,taken,things,thing,rooms,styles,scatter,add,BLOCK,free,road=isRoad}=c,K=(x,z)=>x+','+z,mid=b=>[(b[0]+b[2])>>1,(b[1]+b[3])>>1,b[2]-b[0]+1,b[3]-b[1]+1];
  const lift=(x,z,h)=>{h=Math.round(Math.min(HMAX,h));if(!on(x,z)||solid(x,z)||taken.has(K(x,z))||wet(x,z)||town.rock.has(K(x,z)))return;if(h>land(x,z)){town.height.set(K(x,z),h);if(at(x,z))town.paths.delete(K(x,z));town.lines.delete(K(x,z))}};
  const it=(k,x,z,s,r,th,rad)=>{add({t:'deco',k,g:1,x,y:0,z,s,r,th});things.push([x,z,rad])};
  const lay=(x,z,v)=>{if(on(x,z)&&!wet(x,z)&&!solid(x,z)&&!taken.has(K(x,z))&&!road(at(x,z)))put(x,z,v)};
  BLOCK.railway=(b,th)=>{
    const[cx,cz,w,d]=mid(b),seed=ri(1,9e4),vw=Math.round(w*.36),j=Math.round(d*.07)+2,s=w>=170?1:0,L=[4,6][s],ax=b[0]+Math.round(vw*.52),bx=b[2]-Math.round(vw*.52),z1=cz+j,z2=cz-j;
    // low hills between the two villages, for the line to climb over
    for(let x=b[0]+vw+2;x<=b[2]-vw-2;x++)for(let z=b[1];z<=b[3];z++){const e=Math.min(1,(x-b[0]-vw-2)/14,(b[2]-vw-2-x)/14),h=(blur(x,z,19,seed)-.42)*22*e;if(h>=1)lift(x,z,Math.min(8,h))}
    const pts=[[ax-L-5,z1],[cx,z1],[cx,z2],[bx+L+5,z2]],near=[];for(let i=0;i<3;i++){let[x,z]=pts[i];const[a,e]=pts[i+1];for(;;){near.push([x,z]);if(x===a&&z===e)break;x+=Math.sign(a-x);if(x===a)z+=Math.sign(e-z)}}
    near.forEach(([x,z],n)=>{for(let u=-2;u<3;u++)for(let v=-2;v<3;v++)taken.add(K(x+u,z+v));if(n%4===0)things.push([x,z,2])});
    for(const[x,z]of[[ax,z1],[bx,z2]]){for(let u=-L-2;u<=L+2;u++)for(let v=-7;v<=0;v++)taken.add(K(x+u,z+v));for(let u=-L;u<=L;u+=4)things.push([x+u,z-4,3])}
    BLOCK.village([b[0],b[1],b[0]+vw,b[3]],th);BLOCK.village([b[2]-vw,b[1],b[2],b[3]],th);
    add({t:'deco',k:'rails',g:1,x:pts[0][0],y:0,z:pts[0][1],s:0,r:0,th,pts});for(const[x,z]of[[ax,z1],[bx,z2]]){add({t:'deco',k:'station',g:1,x,y:0,z,s,r:0,th});for(let v=-12;v<-6;v++)for(let u=-1;u<2;u++)if(!at(x+u,z+v)&&!wet(x+u,z+v)&&!solid(x+u,z+v)&&on(x+u,z+v))put(x+u,z+v,th*100+2)}
    scatter([b[0]+vw+3,b[1]+2,b[2]-vw-3,b[3]-2],th,TREES[th],Math.round(w*d/420),2);
  };
  BLOCK.vineyard=(b,th)=>{
    const[cx,cz,w,d]=mid(b),pal=styles(th),seed=ri(1,9e4),rx=w*.48,rz=d*.48,T=th*100+3,top=w>=90?8:w>=70?6:4;
    for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++){const q=Math.hypot((x-cx)/rx,(z-cz)/rz)+(blur(x,z,13,seed)-.5)*.12;if(q<1)lift(x,z,Math.min(top,Math.floor((1-q)*1.25*top/2)*2))} // broad terraces, two blocks each
    for(let z=cz+4;z<=b[3];z++)for(let u=-1;u<2;u++){lay(cx+u,z,T)}for(let x=b[0]+6;x<=b[2]-6;x++)for(let u=0;u<2;u++)lay(x,cz+3+u,T);
    const home=[[0,0,2],[1,0,2],[2,0,1],[0,1,1]].map(q=>[...q,pal[0]]);rooms(w>80?1:0,cx-(w>80?17:12),cz-(w>80?15:10),home);thing(th,'barn',cx+13,cz-6,w>80?1:0,0,w>80?7:5);thing(th,'winepress',cx+3,cz-2,w>80?1:0,0,3);thing(th,'kegs',cx-4,cz+1,0,0,2);thing(th,'well',cx+4,cz+8,0,0,2);
    for(let z=b[1]+2;z<=b[3]-2;z+=3)for(let x0=b[0]+2;x0<b[2]-7;x0++)for(const L of[2,1,0]){const m=[3,5,7][L],x=x0+m;if(x+m>b[2]-1)continue;let ok=true;const h=land(x,z);for(let u=-m;u<=m&&ok;u++)if(land(x+u,z)!==h||at(x+u,z)||taken.has(K(x+u,z))||wet(x+u,z)||solid(x+u,z)||!on(x+u,z))ok=false;if(ok&&things.some(([a,c,r])=>Math.abs(a-x)<=r+m&&Math.abs(c-z)<=r+1&&r>1))ok=false;if(ok){add({t:'deco',k:'vines',g:1,x,y:0,z,s:L,r:0,th});for(const e of[-m+1,0,m-1])things.push([x+e,z,1]);x0+=2*m+1;break}}
    for(let n=0;n<8;n++)thing(th,'pine',cx+(n%2?5:-5),cz+10+Math.floor(n/2)*6,1,0,1);const v2=[[0,0,1],[1,0,1]].map(q=>[...q,pal[1%pal.length]]);for(let t=0,n=0;t<200&&n<2;t++){const x=ri(b[0]+2,b[2]-14),z=ri(b[3]-16,b[3]-8);if(free(x,z,10,5,1,b)&&rooms(0,x,z,v2))n++}scatter(b,th,['haystack','cart','crates','bench'],6,2);
  };
  BLOCK.ruins=(b,th)=>{
    const[cx,cz,w,d]=mid(b),seed=ri(1,9e4),pal=styles(th),big=w>=84;
    for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++){const h=(blur(x,z,15,seed)-.6)*9*Math.min(1,Math.abs(x-cx)/18);if(h>=1&&Math.hypot((x-cx)/w,(z-cz)/d)<.48)lift(x,z,Math.min(3,h))}
    for(let z=b[1]+18;z<=b[3];z++)for(let u=-2;u<3;u++)if(rnd(cx+u,1,z,320)<.78)lay(cx+u,z,2);for(let x=b[0]+6;x<=b[2]-6;x++)for(let u=-1;u<2;u++)if(rnd(x,2,cz+u,320)<.66)lay(x,cz+u,2);
    const flat=(x,z,q)=>{for(let i=-q;i<=q;i++)for(let j=-q;j<=q;j++)if(on(x+i,z+j)&&!wet(x+i,z+j)&&!solid(x+i,z+j))town.height.delete(K(x+i,z+j))},set=(k,x,z,s,r,q)=>{x=Math.round(x);z=Math.round(z);if(things.some(([a,e,p])=>Math.max(Math.abs(a-x),Math.abs(e-z))<=p+q-1))return;for(let i=-q;i<=q;i++)for(let j=-q;j<=q;j++)if(solid(x+i,z+j)||wet(x+i,z+j))return;flat(x,z,q);it(k,x,z,s,r,th,q)};
    set('temple',cx,b[1]+(big?14:11),big?1:0,0,big?11:8);set('arena',cx-w*.27,cz+d*.2,big?1:0,0,big?10:7);set('obelisk',cx+9,cz-7,1,0,2);set('statue',cx-9,cz-7,1,0,2);
    // the people who dig here
    const hx=b[2]-14,hz=b[3]-15;flat(hx+4,hz-3,11);if(free(hx,hz,10,5,1,b))rooms(0,hx,hz,[[0,0,1],[1,0,1]].map(q=>[...q,pal[pal.length>5?5:0]]));if(free(hx,hz-12,5,10,1,b))rooms(0,hx,hz-12,[[0,0,1],[0,1,1]].map(q=>[...q,pal[pal.length>5?5:0]]));
    for(const[k,x,z,r]of[['tent',b[2]-22,b[3]-8,1],['fire',b[2]-19,b[3]-17,0],['crates',b[2]-26,b[3]-16,0],['cart',b[2]-17,b[3]-24,1],['tent',b[2]-24,b[3]-25,1]])thing(th,k,x,z,0,r,2);
    for(let n=0,t=0;n<(big?16:9)&&t<600;t++){const s=ri(0,big?2:1);if(thing(th,'ruin',ri(b[0]+8,b[2]-8),ri(b[1]+8,b[3]-8),s,ri(0,3),REACH.ruin[s]))n++}for(let z=b[1]+30;z<b[3]-4;z+=9)for(const e of[-1,1])thing(th,pick(['ruin','ruin','obelisk']),cx+e*7,z,0,ri(0,3),3);
    scatter(b,th,['tree','tree','tree','rocks'],Math.round(w*d/170),2);
  };
  BLOCK.caravan=(b,th)=>{
    const[cx,cz,w,d]=mid(b),pal=styles(th),seed=ri(1,9e4),m=w>=74?1:0;
    // the inn: rooms round a courtyard, with a way in at the front
    const S=5,n=m?5:4,x0=cx-((n*S)>>1),z0=b[1]+5,cells=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((!i||!j||i===n-1||j===n-1)&&!(j===n-1&&i===(n>>1)))cells.push([i,j,(!i||i===n-1)&&(!j||j===n-1)?2:1,pal[0]]);rooms(0,x0,z0,cells);things.push([cx,z0+((n*S)>>1),(n*S)>>1]);
    const X=x0+(n>>1)*S+2,F=z0+n*S,Q=th*100+8;add({t:'deco',k:'well',g:1,x:X-(n%2?0:2),y:0,z:z0+((n*S)>>1),s:0,r:0,th});
    for(let z=z0+S;z<=b[3];z++)for(let u=-1;u<2;u++)lay(X+u,z,Q);const oz=F+Math.round((b[3]-F)*.45);it('oasis',X-Math.round(w*.2),oz,m,0,th,m?6:5);
    for(let x=b[0]+4;x<=b[2]-4;x++)for(let u=-1;u<2;u++)lay(x,oz+u+Math.round(d*.16),Q);for(const[u,v,s,r]of[[.2,.02,m,0],[.3,.14,0,1],[-.33,.2,0,0]])thing(th,'camel',cx+w*u,oz+d*v,s,r,s?6:4);
    for(let i=0;i<6;i++)thing(th,'tent',X+(i%2?1:-1)*(9+Math.floor(i/2)*8),b[3]-5,0,2,3);for(let i=0;i<4;i++)thing(th,pick(['rug','stall','rug']),X+(i%2?6:-6),F+4+Math.floor(i/2)*7,0,i%2?3:1,2);thing(th,'fire',X+9,oz+4,0,0,2);
    for(let t=0,q=0;t<200&&q<3;t++){const x=ri(b[0]+2,b[2]-8),z=ri(F-10,b[3]-8);if(free(x,z,5,5,1,b)&&rooms(0,x,z,[[0,0,ri(1,2),pick(pal)]]))q++}for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++)if(!at(x,z)&&Math.hypot((x-cx)/(w*.52),(z-cz)/(d*.52))+(blur(x,z,8,seed)-.5)*.3<1)lay(x,z,308);scatter(b,th,['palm','palm','cactus','crates','rug'],Math.round(w*d/210),2);
  };
  BLOCK.ski=(b,th)=>{
    const[cx,cz,w,d]=mid(b),pal=styles(th),seed=ri(1,9e4),mz=b[1]+Math.round(d*.27),H=Math.min(44,Math.round(w*.32)),rx=w*.5,rz=d*.34,lx=cx+Math.round(w*.12),big=w>=100;
    for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++){const q=Math.hypot((x-cx)/rx,(z-mz)/rz)+(blur(x,z,14,seed)-.5)*.3;if(q<1){const run=Math.min(1,Math.abs(x-(cx-w*.1-Math.sin(z/9)*5))/6);lift(x,z,H*Math.pow(1-q,1.15)*(.9+.1*run)+(blur(x,z,5,seed+1)-.5)*2.4*run)}}
    let foot=b[3];while(foot>mz&&land(lx,foot-1)<1)foot--;const z0=Math.min(b[3]-6,foot+4),z1=mz+3;for(let z=z1-3;z<=z0+3;z++)for(let u=-4;u<=4;u++)taken.add(K(lx+u,z));for(let z=z1;z<=z0;z+=5)things.push([lx,z,4]);
    for(let z=foot+6;z<=b[3];z++)for(let u=-1;u<2;u++)lay(cx+u,z,th*100+2);for(let x=b[0]+5;x<=b[2]-5;x++)for(let u=-1;u<2;u++)lay(x,foot+7+u,th*100+2);
    thing(th,'rink',cx-w*.25,(foot+b[3])/2+6,big?1:0,0,big?8:6);thing(th,'firepit',cx+7,foot+13,0,0,2);thing(th,'bellpost',cx-6,foot+12,0,0,2);
    for(let t=0,n=0;t<700&&n<(big?12:7);t++){const s=R()<.3?0:1,m=pick([[[0,0,2]],[[0,0,2],[1,0,1]],[[0,0,2],[1,0,2]],[[0,0,1]]]),S=SIZES[s].S,mw=m.length,x=ri(b[0]+2,b[2]-mw*S-2),z=ri(foot-2,b[3]-S-2);if(free(x,z,mw*S,S,2,b)&&rooms(s,x,z,m.map(q=>[...q,pal[n%Math.min(4,pal.length)]])))n++}
    if(z0-z1>14)add({t:'deco',k:'skilift',g:1,x:lx,y:0,z:z0,s:0,r:0,th,pts:[[lx,z0],[lx,z1]]});
    for(let x=b[0];x<=b[2];x++)for(let z=b[1];z<=b[3];z++)if(!at(x,z)&&(land(x,z)>0||Math.hypot((x-cx)/(w*.52),(z-cz)/(d*.52))+(blur(x,z,8,seed+3)-.5)*.2<1)&&on(x,z)&&!wet(x,z)&&!solid(x,z))put(x,z,620);
    for(let t=0,n=Math.round(w*d/110);t<1500&&n>0;t++){const x=ri(b[0]+2,b[2]-2),z=ri(b[1]+2,b[3]-2),run=Math.abs(x-(cx-w*.1-Math.sin(z/9)*5));if(land(x,z)>0&&run<7)continue;if(at(x,z)===620&&thing(th,'pine',x,z,ri(0,2),0,2))n--}scatter([b[0]+3,foot+2,b[2]-3,b[3]-3],th,['snowman','sled','woodpile','bench','lamp'],10,2);
  };
}
