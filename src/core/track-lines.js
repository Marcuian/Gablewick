/* ---------- Tracks: bridges and stairs that follow any line, at any angle ----------
   it.pts is a list of [x,z] block columns. trackCols lists every column the piece covers, with
   s = distance along the line, p = distance to its side, q = walking level in half blocks. */
function trackLine(pts){
  const seg=[];let L=0;for(let i=0;i+1<pts.length;i++){const[a,b]=pts[i],[c,d]=pts[i+1],l=Math.hypot(c-a,d-b);if(l>.01){seg.push({a,b,u:(c-a)/l,w:(d-b)/l,l,s:L});L+=l}}
  return{L,seg,near(x,z){let best=null;seg.forEach((g,i)=>{const r=(x-g.a)*g.u+(z-g.b)*g.w;if((i===0&&r<-.55)||(i===seg.length-1&&r>g.l+.55))return;const t=Math.max(0,Math.min(g.l,r)),dx=x-g.a-g.u*t,dz=z-g.b-g.w*t,d=Math.hypot(dx,dz);if(!best||d<best.d-.001)best={d,s:g.s+t,p:(Math.sign(Math.round((dx*-g.w+dz*g.u)*1e6))||1)*d,g}});
    const A=seg[0],Z=seg[seg.length-1]; // nothing behind the start or past the end
    if(best&&best.s<2&&(x-A.a)*A.u+(z-A.b)*A.w<-.55)return null;if(best&&best.s>L-2&&(x-Z.a)*Z.u+(z-Z.b)*Z.w>Z.l+.55)return null;return best}};
}
const TRACK_W=[1,1.7,2.7];
function trackHeight(it,L){
  const {y0,y1,g0,g1,v,s:sz}=it,f0=it.f0||0,f1=it.f1||0,run=Math.max(.1,L-f0-f1),dy=y1-y0; if(Math.abs(dy)/run>.86)return null;
  if(it.t==='stairs')return s=>y0+dy*Math.max(0,Math.min(1,(s-f0)/run));
  const both=g0&&g1,lift=v===6?(f0||f1?0:.5):v===3?(both?1.5:0):both?[2,3,4.5][sz]:0,sag=v===3?Math.min([1.5,2.5,3.5][sz],run/7,both?1:9):0;
  return s=>{const t=Math.max(0,Math.min(1,(s-f0)/run));return y0+dy*t+(both||v===6?Math.min(lift,.5+s*.5,.5+(L-s)*.5):0)-sag*4*t*(1-t)};
}
function trackCols(it){
  const T=trackLine(it.pts),H=trackHeight(it,T.L); if(!H||T.L<3||T.L>170)return null;
  const R=it.w??TRACK_W[it.s],W=R+1.05,xs=it.pts.map(p=>p[0]),zs=it.pts.map(p=>p[1]),out=[];
  for(let x=Math.floor(Math.min(...xs)-W);x<=Math.max(...xs)+W;x++)for(let z=Math.floor(Math.min(...zs)-W);z<=Math.max(...zs)+W;z++){
    const n=T.near(x,z);if(!n||n.d>W)continue;const q=Math.round(H(n.s)*2)/2,half=q!==Math.floor(q);out.push({x,z,s:n.s,p:n.p,edge:n.d>R,half,by:half?Math.floor(q)+1:q,g:n.g});
  }
  return{cols:out,L:T.L,W,R};
}
