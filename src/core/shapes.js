  // ---- shapes chosen by hand: round corners, bay windows, hipped roofs and chimneys
  function roundCorners(q){return[0,1,2,3].filter(n=>!nb(q,n&1?1:3)&&!nb(q,n&2?2:0))}
  function corner(q,n){return(u,v)=>[q.X+(n&1?q.S-1-u:u),q.Z+(n&2?q.S-1-v:v)]}
  function roundRooms(){
    for(const q of rooms){q.cuts=null;if(!q.f.round)continue;q.cuts=[];const {S,H,Y,o}=q,m=S===5?0:S===7?1:2,low=byKey.get(q.l+':'+q.x+','+(q.y-1)+','+q.z),shelf=low&&low.c===q.c&&!low.f.round;
      for(const n of roundCorners(q)){const P0=corner(q,n),post=[];for(let r=0;r<H;r++)post.push(get(...((p)=>[p[0],Y+r,p[1]])(P0(0,0)))||B(q.m.wall));
        for(const[u,v]of CUT[S]){const[x,z]=P0(u,v);q.cuts.push([x-q.X,z-q.Z]);for(let r=0;r<H;r++)set(x,Y+r,z,r===0&&shelf?B(FULL[q.m.castle?'stone_brick':q.m.trim]||'stone_bricks'):0,o)}
        for(const[u,v]of FILL[S]){const[x,z]=P0(u,v);for(let r=0;r<H;r++)set(x,Y+r,z,post[r],o)}
        for(let u=-2;u<=m;u++)for(let v=-2;v<=m;v++)if(u<0||v<0){const[x,z]=P0(u,v);for(let y=Y-1;y<=Y+H;y++)if(inb(x,y,z)&&get(x,y,z)&&own[ix(x,y,z)]===o&&!cellAt(x,y,z))set(x,y,z,0,o)}}}
  }
  // the edge of a flat roof follows the round wall
  function roundTops(){
    for(const q of rooms){if(!q.f.round||q.up!==0||!q.flat)continue;const {S,o}=q,T=q.Y+q.H,m=S===5?0:S===7?1:2;for(const n of roundCorners(q)){const P0=corner(q,n),a=P0(m+1,-1),b=P0(m+1,0),out=!!get(a[0],T,a[1]),src=out?a:b,col=[];for(let y=T-1;y<T+4;y++)col.push(get(src[0],y,src[1]));
      for(let u=-2;u<=m;u++)for(let v=-2;v<=m;v++)if(u<0||v<0||CUT[S].some(c=>c[0]===u&&c[1]===v)){const[x,z]=P0(u,v);for(let y=T-1;y<T+5;y++)if(get(x,y,z)&&own[ix(x,y,z)]===o&&(y>=T||!cellAt(x,y,z)))set(x,y,z,0,o)}
      if(out)for(const[u,v]of RIM[S]){const[x,z]=P0(u,v);for(let y=T;y<T+4;y++)if(col[y-T+1])set(x,y,z,REG[col[y-T+1]].kind==='stairs'?B('stone_bricks'):col[y-T+1],o)}
      else for(const[u,v]of FILL[S].length?FILL[S]:[]){const[x,z]=P0(u,v);for(let y=T+1;y<T+4;y++)if(col[y-T+1])set(x,y,z,col[y-T+1],o)}}}
  }
  function coneRoof(q){ // a pointed roof over a round room
    const {S,M,o,m}=q,T=q.Y+q.H,rf=m.roof||m.trim,R=S/2+.75,top=d=>d>R?-9:Math.round((R-d)*(S>7?1.45:1.65))-1,full=B(FULL[rf]||'stone_bricks'),H1=(i,k)=>top(Math.hypot(i-M,k-M));
    for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){const h=H1(i,k),x=q.X+i,z=q.Z+k,ins=i>=0&&k>=0&&i<S&&k<S;if(h<-1||cellAt(x,T+Math.max(0,h),z)||!ins&&cellAt(x,T-1,z))continue;let lo=h;for(const[a,b]of DV)lo=Math.min(lo,Math.max(-1,H1(i+a,k+b)));
      for(let r=Math.max(ins?0:-1,Math.min(h,lo+1));r<h;r++)if(!cellAt(x,T+r,z))set(x,T+r,z,full,o);const a=i-M,b=k-M;if(!a&&!b){set(x,T+h,z,full,o);for(const r of[1,2])set(x,T+h+r,z,B('dark_oak_fence'),o)}else if(!cellAt(x,T+h,z))set(x,T+h,z,stairs(rf,Math.abs(a)>=Math.abs(b)?(a>0?3:1):b>0?0:2),o)}
  }
  function bayWindows(){
    for(const q of rooms)for(const d of q.f.w){const {S,M,H,Y,o,m}=q,w=S>7?2:1,e=o*4+d,f=opp(d);if(nb(q,d)!==0||doors.has(e)||forced.has(e)||q.f.b.has(d))continue;let ok=true,low=0;
      for(let a=M-w;a<=M+w;a++){const[x,z]=at(q,d,a,1);if(!inWorld(x,z)||cellAt(x,Y,z)||cellAt(x,Y+H-1,z)||surf.has(x+','+z)||ht(x,z)>Y+1)ok=false;if(q.g){if(wet(x,z)||Y-ht(x,z)>4)ok=false;low=Math.min(low,ht(x,z)-Y)}}if(!ok)continue;
      const tr=m.castle?'stone_brick':m.trim,fr=B(FULL[tr]||m.wall),pane=B(m.pane||(m.castle?'iron_bars':'glass_pane')),wall=m.castle?B('stone_bricks'):B(m.wall);
      for(let a=M-w-1;a<=M+w+1;a++)for(const k of[1,2])for(let r=-1;r<H;r++){const[x,z]=at(q,d,a,k);if(inb(x,Y+r,z)&&get(x,Y+r,z)&&own[ix(x,Y+r,z)]===o&&!cellAt(x,Y+r,z))set(x,Y+r,z,0,o)}
      for(let a=M-w;a<=M+w;a++){const[x,z]=at(q,d,a,1),[ix0,iz0]=at(q,d,a,0);for(let r=q.g?low:0;r<H;r++)set(x,Y+r,z,r<0?mix(m.castle?SB:m.base,x,Y+r,z):r===0?(q.g?mix(m.castle?SB:m.base,x,Y,z):fr):r===1?wall:r<H-1?pane:stairs(tr,f),o);if(!q.g)add(x,Y-1,z,stairs(tr,f,'top'),o);for(let r=2;r<H-1;r++)set(ix0,Y+r,iz0,0,o);set(ix0,Y+1,iz0,fr,o)}
    }
  }
  // roof with no gables: it rises from every edge, round the corner of an L as well. Fills the same maps as the others
  function hipRoof(tops,T,L,S,hm,eaves,free){
    const has=new Map(tops.map(q=>[q.x+','+q.z,q])),room=(x,z)=>has.get(Math.floor((x-L.ox)/S)+','+Math.floor((z-L.oz)/S)),cap=9,h=new Map(),hOf=(x,z)=>{const k=x+','+z;let v=h.get(k);if(v===undefined){v=-1;if(room(x,z))out:for(v=0;v<cap;v++)for(let a=-v-1;a<=v+1;a++)for(let b=-v-1;b<=v+1;b++)if(Math.max(Math.abs(a),Math.abs(b))===v+1&&!room(x+a,z+b))break out;h.set(k,v)}return v};
    const way=(x,z,v)=>{for(let d=0;d<4;d++)if(hOf(x+DV[d][0],z+DV[d][1])>v)return d;for(let a=-1;a<2;a+=2)for(let b=-1;b<2;b+=2)if(hOf(x+a,z+b)>v)return b>0?2:0;return-1};
    const seen=new Set();for(const q of tops)for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){const bx=q.X+i,bz=q.Z+k,key=bx+','+bz;if(seen.has(key))continue;seen.add(key);const v=hOf(bx,bz),r=room(bx,bz);if(!r&&!free(bx,bz,T))continue;const e={bx,bz,h:v,f:way(bx,bz,v),rake:false,spire:false,steep:false,crest:9,out:0,inside:!!r,o:(r||q).o};
      if(r)hm.set(key,e);else if(!hm.has(key)&&!eaves.has(key))eaves.set(key,e)}
  }
  function handChimneys(){
    for(const q of rooms){if(!q.f.c.size||q.up!==0)continue;const {S,o,m}=q,T=q.Y+q.H,stack=m.t===10?'polished_blackstone_bricks':m.metal||(m.wall==='bricks'?'cobblestone':m.t===1||m.t===5?'smooth_quartz':m.t===11?'end_stone_bricks':m.t===3?'smooth_sandstone':'bricks');let peak=T;
      for(let i=0;i<S;i++)for(let k=0;k<S;k++)for(let y=T+S*2+4;y>peak;y--)if(get(q.X+i,y,q.Z+k)&&REG[get(q.X+i,y,q.Z+k)].kind!=='fence'){peak=y;break}
      for(const n of q.f.c){const e=S>7?2:1,x=q.X+(n&1?S-1-e:e),z=q.Z+(n&2?S-1-e:e);let y=T+S*2+4;while(y>=T-1&&!get(x,y,z))y--;if(y<T-1||cellAt(x,T,z))continue;const from=Math.max(T,y),hi=Math.max(from+2,Math.min(peak+1,from+4));let ok=true;for(let r=from;r<=hi+1;r++)if(cellAt(x,r,z))ok=false;if(!ok)continue;(q.smoke=q.smoke||[]).push({x,z,y:from,id:stack});for(let r=from;r<=hi;r++)set(x,r,z,B(stack),o);set(x,hi+1,z,B('flower_pot'),o)}}
  }
