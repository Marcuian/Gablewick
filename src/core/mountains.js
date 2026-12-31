/* ---------- Mountains ----------
   A ridge follows the line that was drawn, a peak stands where it was clicked. Houses, streets and water keep their place:
   the ground beside them rises gently */
function raiseCells(town,lines,W,H,look,solid){ // lines: points [x, z, how high 0..1]
  const C=CRAGS[look],cells=new Map(),K=(x,z)=>x+','+z,at=k=>town.height.get(k)||0,D=Math.ceil(W*1.35)+1;
  lines.forEach(([cx,cz,f],i)=>{for(let x=Math.floor(cx-D);x<=cx+D;x++)for(let z=Math.floor(cz-D);z<=cz+D;z++){if(x<1||z<1||x>=WS-1||z>=WS-1)continue;const e=Math.hypot(x-cx,z-cz);if(e>D)continue;const k=K(x,z),c=cells.get(k);if(!c||e/(.55+f*.45)<c[0]/(.55+c[1]*.45))cells.set(k,[e,f,x,z])}});
  // how far each spot is from something that must stay
  const stay=new Map(),q=[];for(const[k,[,,x,z]]of cells){const p=town.paths.get(k);if(p!==undefined&&p!==20||town.rock.has(k)||town.sea.has(k)||town.lines.has(k)||solid(x,z)){stay.set(k,0);q.push([x,z])}}
  for(const[x,z]of q){const d=stay.get(K(x,z));if(d>9)continue;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=K(x+a,z+b);if(cells.has(k)&&!stay.has(k)){stay.set(k,d+1);q.push([x+a,z+b])}}}
  const raw=new Map();let n=0,most=0;
  for(const[k,[e,f,x,z]]of cells){const s=stay.get(k);if(s===0)continue;const big=waterRand(x,z,W*.62,51)-.5,mid=waterRand(x,z,W*.27+2,52)-.5,fine=waterRand(x,z,3.2,53)-.5,w=W*(.72+f*.28)*(1+big*.5),t=e/w;if(t>=1.12)continue;const top=H*(.5+f*.5);let h;
    if(C.shape==='hill')h=top*.52*(.5+.5*Math.cos(Math.PI*Math.min(1,t)))*(1+mid*.5);
    else if(C.shape==='peak')h=top*Math.pow(Math.max(0,1-t),1.18)*(1+mid*.55)+top*.1*Math.max(0,1-t)*Math.abs(waterRand(x,z,W*.4,54)*2-1)+fine*1.6;
    else if(C.shape==='cliff'){const u=t+mid*.22;h=u<.62?top*(.86+mid*.18+big*.2):u<.72?top*(.86-(u-.62)*5.2):u<.98?top*.32*(1-(u-.72)/.26)+fine*1.4:0}
    else if(C.shape==='mesa'){const u=t+mid*.2+fine*.05;h=u<.42?top*(1+big*.1):u<.5?top*.82:u<.66?top*.56:u<.74?top*.42:u<.98?top*.26*(1-(u-.74)/.24):0;h=u<.42?Math.round(h/2)*2:h}
    else{const g=waterRand(x,z,W*.21+2.4,55),sp=Math.max(0,g-.42)/.58;h=top*Math.max(0,1-t*.9)*(.28+1.05*Math.pow(sp,.8))+fine*2}
    if(s!==undefined&&s<9)h*=Math.pow(s/9,1.25);h=Math.round(h);if(h<1)continue;raw.set(k,h)}
  for(const[k,h]of raw){const old=at(k),v=Math.min(HMAX,old<4?old+h:Math.max(old,Math.min(old+h,Math.round(old*.45)+h)));if(v<=old)continue;town.height.set(k,v);town.banks.set(k,100+look);n++;most=Math.max(most,v)}
  // no crumbs: bits that hang off the foot of the mountain go
  {const seen=new Set(),bits=[];for(const k0 of raw.keys()){if(seen.has(k0)||town.banks.get(k0)!==100+look)continue;const l=[k0];seen.add(k0);for(const k of l){const c=cells.get(k);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q2=K(c[2]+a,c[3]+b);if(raw.has(q2)&&!seen.has(q2)){seen.add(q2);l.push(q2)}}}bits.push(l)}
   for(const l of bits)if(l.length<14)for(const k of l){town.height.delete(k);town.banks.delete(k);raw.delete(k)}}
  // no needles: a column that stands more than 3 above all its neighbours comes down
  if(C.shape!=='mesa')for(let pass=0;pass<2;pass++)for(const k of raw.keys()){const c=cells.get(k),v=at(k);let m=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])m=Math.max(m,at(K(c[2]+a,c[3]+b)));if(v>m+2)town.height.set(k,m+2)}
  town.items=town.items.filter(i=>i.t!=='deco'||i.pts||!Number.isInteger(i.x)||!raw.has(K(i.x,i.z))||raw.get(K(i.x,i.z))<3);
  return{n,most};
}
function raiseRidge(town,pts,W,H,look,solid=()=>false){
  let l=pts.map(p=>[...p]);for(let n=0;n<2;n++){const t=[l[0]];for(let i=0;i+1<l.length;i++){const[a,b]=l[i],[c,d]=l[i+1];t.push([a*.75+c*.25,b*.75+d*.25],[a*.25+c*.75,b*.25+d*.75])}t.push(l.at(-1));l=t}
  const S=[];let L=0;for(let i=0;i+1<l.length;i++){const[a,b]=l[i],[c,d]=l[i+1],q=Math.hypot(c-a,d-b),n=Math.max(1,Math.round(q/2));L+=q;for(let j=0;j<n;j++)S.push([a+(c-a)*j/n,b+(d-b)*j/n])}S.push(l.at(-1));if(L>420)return{n:0,why:'That range is too long. Draw it in two parts.'};
  const N=S.length,s0=Math.floor(S[0][0]*3+S[0][1]*5);return raiseCells(town,S.map(([x,z],i)=>[x+(waterRand(i,s0,9,56)-.5)*W*.5,z+(waterRand(i,s0,9,57)-.5)*W*.5,Math.min(1,(.34+Math.min(i,N-1-i)*2/W*.55))*(.62+waterRand(i,s0,W*.42,58)*.55)].map((v,j)=>j===2?Math.min(1,v):v)),W,H,look,solid);
}
function raisePeak(town,x,z,W,H,look,solid=()=>false){
  const C=CRAGS[look],r=raiseCells(town,[[x,z,1]],W*1.12,H,look,solid);if(!r.n||!C.crater||r.most<9)return r;
  const R=Math.max(2,Math.round(W*.24)),K=(a,b)=>a+','+b,hs=[],g=k=>town.height.get(k)||0;for(let a=-R-1;a<=R+1;a++)for(let b=-R-1;b<=R+1;b++){const d=Math.hypot(a,b);if(d>R&&d<=R+1.3)hs.push(g(K(x+a,z+b)))}hs.sort((a,b)=>a-b);const L=Math.max(2,hs[Math.floor(hs.length*.3)]-2);
  for(let a=-R-2;a<=R+2;a++)for(let b=-R-2;b<=R+2;b++){const d=Math.hypot(a,b),k=K(x+a,z+b);if(solid(x+a,z+b)||town.banks.get(k)!==100+look)continue;if(d<=R){town.height.set(k,L);town.paths.set(k,18);town.banks.delete(k)}else if(d<=R+1.5)town.height.set(k,Math.max(L+1,Math.min(HMAX,g(k))))}
  return{...r,lava:true};
}
function levelMountain(town,x,z){ // takes a mountain away again, the whole of it
  const k0=x+','+z,v=town.banks.get(k0);if(!(v>100))return 0;const seen=new Set([k0]),l=[[x,z]];for(const[a,b]of l)for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+c)+','+(b+d),w=town.banks.get(k);if(!seen.has(k)&&(w===v||town.paths.get(k)===18)){seen.add(k);l.push([a+c,b+d])}}
  let lo=99;for(const[a,b]of l)for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+c)+','+(b+d);if(!seen.has(k))lo=Math.min(lo,town.height.get(k)||0)}if(lo>98)lo=0;
  for(const k of seen){town.banks.delete(k);if(town.paths.get(k)===18)town.paths.delete(k);if((town.height.get(k)||0)>lo){if(lo)town.height.set(k,lo);else town.height.delete(k)}}
  return seen.size;
}
