/* Height of a bridge along its length: by = block level, st = step up or down, half = lower slab.
   y0 and y1 are the levels of the surfaces it joins; g0 and g1 say which ends rest on open ground. Null: too short. */
function bridgeProfile({n,y0,y1,s,v,g0,g1}){
  g0=g0||y0<0;g1=g1||y1<0; const o=[], df=y1-y0, k=Math.abs(df);
  if(v===3){ // rope: short ramps up to the posts, then a sagging span in half-block steps
    const r0=g0?(n>11?2:1):0,r1=g1?(n>11?2:1):0,a=y0+r0,b=y1+r1,m=n-r0-r1; if(m<4||Math.abs(b-a)>m/2)return null;
    const sag=Math.min([1.5,2.5,3.5][s],m/7,g0||g1?1.5:9);
    for(let i=0;i<r0;i++)o.push({by:y0+1+i,st:1});
    for(let i=0;i<m;i++){const t=(i+.5)/m,h=Math.round(2*(a+(b-a)*t-sag*4*t*(1-t)))/2,f=h!==Math.floor(h);o.push({by:f?Math.floor(h)+1:h,st:0,half:f})}
    for(let i=r1-1;i>=0;i--)o.push({by:y1+1+i,st:-1});return o;
  }
  if(v===6&&!df&&g0&&g1){for(let i=0;i<n;i++)o.push({by:y0+1,st:0,half:true});return n>1?o:null}
  if(g0&&g1&&!df){const r=Math.min(Math.floor((n-1)/3),v===4?2:[3,4,6][s]);if(r<1)return null;const b=y0+1;for(let i=0;i<n;i++)o.push(i<r?{by:b+i,st:1}:n-1-i<r?{by:b+n-1-i,st:-1}:{by:b+r-1,st:0});return o}
  if(n<k+(g0||g1?1:2))return null; let h=y0; const at=g0&&g1?(df>0?0:n-k):g1?n-k:g0?0:Math.floor((n-k)/2);
  for(let i=0;i<n;i++){if(i>=at&&i<at+k){if(df>0){h++;o.push({by:h,st:1})}else{o.push({by:h,st:-1});h--}}else o.push({by:h,st:0})}
  return o;
}
