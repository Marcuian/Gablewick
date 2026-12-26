  // ---- links between buildings: town gates, crossings, skywalks, corner balconies, cable cars, tunnels, arcades
  function look(m){return{mat:m.castle?'stone_brick':FULL[m.trim]?m.trim:'stone_brick',full:B(FULL[m.castle?'stone_brick':m.trim]||'stone_bricks'),rail:m.castle?B('stone_bricks'):m.look==='modern'?B('glass_pane'):m.look==='cyber'?B(m.neon+'_stained_glass_pane'):m.look==='desert'?B('sandstone_wall'):m.look==='steam'?B('iron_bars'):B(m.t===4?'birch_fence':'dark_oak_fence'),lamp:B(m.lamp||'lantern',m.lamp?(m.lamp.endsWith('froglight')?{axis:'y'}:{}):{hanging:'true'}),glass:m.look==='cyber'?m.neon2:m.look==='modern'?'light_blue':'white'}}
  function alone(q){return[0,1,2,3].every(d=>!nb(q,d))}
  function claim(q,d){return!forced.has(q.o*4+d)}
  function planGates(){
    const near=new Map(), link=(q,d,e)=>{for(const[r,k,s]of[[q,d,e],[e,opp(d),q]]){if(!near.has(r))near.set(r,{});near.get(r)[k]=s}};
    for(const q of rooms)for(const d of[1,2]){
      if(nb(q,d))continue; const[a,b]=DV[d]; let n=2;while(n<9&&!C(q.l,q.x+a*n,q.y,q.z+b*n))n++; const e=room(q,a*n,0,b*n); if(!e)continue;
      const open=(y0,y1)=>{for(let i=1;i<n;i++)for(let y=y0;y<=y1;y++)if(C(q.l,q.x+a*i,q.y+y,q.z+b*i))return false;return true}, pair=[q,e];
      // towers of three floors or more, up to three spaces apart
      if(q.y===1&&n<=4&&open(-1,1)&&pair.every(r=>alone(r)&&room(r,0,-1,0)?.g&&room(r,0,1,0))){gates.push([q,e,d,n]);link(q,d,e);gateAt.add(q.o+'|'+d);forced.set(q.o*4+d,q.M);forced.set(e.o*4+opp(d),e.M)}
      // tall buildings: a glazed corridor on the fourth floor, once per facing pair of walls
      if(q.y===3&&n<=3&&open(-1,1)&&q.m.t===e.m.t&&claim(q,d)&&claim(e,opp(d))){const s=d===1?0:3,[u,v]=DV[s];if(!(room(q,u,0,v)&&room(e,u,0,v))){links.push(['sky',q,e,d,n]);gateAt.add(q.o+'|'+d);forced.set(q.o*4+d,q.M);forced.set(e.o*4+opp(d),e.M)}}
      // small houses of one style in line: a tunnel
      if(q.y===0&&(n===4||n===5)&&q.c===e.c&&q.g&&e.g&&!q.wet&&!e.wet&&pair.every(r=>alone(r)&&C(r.l,r.x,2,r.z)===0))links.push(['tunnel',q,e,d,n]);
      // two terraces facing each other across a lane: a glazed roof over the lane
      if(q.g&&e.g&&n===2){const s=d===1?2:1,[u,v]=DV[s],ok=i=>{const r=room(q,u*i,0,v*i),w=room(e,u*i,0,v*i);return r?.g&&w?.g&&!C(q.l,q.x+u*i+a,q.y,q.z+v*i+b)};if(!ok(-1)){let k=1;while(ok(k))k++;if(k>=3)links.push(['arcade',q,e,d,k])}}
    }
    // houses that only touch at a corner share a balcony
    for(const q of rooms)if(q.y===1)for(const[a,b]of[[1,1],[-1,1]]){
      const e=room(q,a,0,b);if(!e||e.m.t!==q.m.t)continue;
      for(const[r,s,i,k]of[[q,e,a,b],[e,q,-a,-b]]){const d1=i>0?1:3,d2=k>0?0:2;if([-1,0,1].some(y=>C(r.l,r.x+i,r.y+y,r.z))||!claim(r,d1)||!claim(s,d2))continue;links.push(['corner',r,s,i,k]);forced.set(r.o*4+d1,r.M);forced.set(s.o*4+d2,s.M);break}
    }
    // three towers in an L, or four in a square: walkways meet in the middle
    const done=new Set();
    for(const[r,ns]of near)for(const dx of[1,3])for(const dz of[0,2]){
      const A=ns[dx],D=ns[dz];if(!A||!D)continue;const F=near.get(A)?.[dz],four=!!F&&near.get(D)?.[dx]===F, sx=Math.sign(A.x-r.x),sz=Math.sign(D.z-r.z),key=(r.x+A.x)+','+(r.z+D.z);
      let clear=true;for(let i=r.x+sx;i!==A.x;i+=sx)for(let k=r.z+sz;k!==D.z;k+=sz)for(const y of[0,1,2])if(C(r.l,i,y,k))clear=false;
      if(!clear||done.has(key))continue; if(!four&&C(r.l,A.x,1,D.z))continue; done.add(key);links.push(['cross',r,A,D,four]);
    }
    // two lone towers further apart: a cable between them
    const tops=[...byKey.values()].filter(q=>q.up===0&&q.y>=2&&alone(q)&&room(q,0,-1,0)).sort((a,b)=>a.X-b.X||a.Z-b.Z||a.Y-b.Y), at2=new Map(tops.map(q=>[q.l+':'+q.x+','+q.z,q])), used=new Set();
    for(const q of tops)for(const d of[1,2]){const[a,b]=DV[d];if(used.has(q))continue;for(let n=5;n<=12;n++){const e=at2.get(q.l+':'+(q.x+a*n)+','+(q.z+b*n));if(e){if(!used.has(e)){links.push(['cable',q,e,d,n]);used.add(q).add(e)}break}}}
  }
  function planBoxes(){ // every link by name, with the ground it covers
    const l=[];for(const[k,...a]of[...gates.map(g=>['gate',...g]),...links]){const b=noBox(),n=[k];for(const q of a)if(q&&q.cell){grow(b,q.X,q.Z,q.X+q.S,q.Z+q.S);n.push(q.key)}else n.push(q);if(k==='arcade'){const q=a[0],s=q.S*a[3];grow(b,q.X,q.Z,q.X+(a[2]===1?q.S:s),q.Z+(a[2]===1?s:q.S))}l.push([n.join('|'),b])}
    const o=part&&[rx0,rz0,rx1,rz1];return part?l.filter(e=>hits(e[1],o)):l;
  }
  function townGate(q,e,d,n){
    const {S,M,Y,m,o}=q,{mat,full,rail,lamp}=look(m),L=S*(n-1),neonish=m.look==='cyber';
    for(let k=1;k<=L;k++)for(let a=M-2;a<=M+2;a++){
      const[x,z]=at(q,d,a,k),edge=Math.abs(a-M)===2;if(cellAt(x,Y,z))continue;for(let r=1;r<4;r++)over(x,Y+r,z,0,o);gateFloor.add(x+','+z);
      over(x,Y,z,full,o);if(edge){over(x,Y+1,z,rail,o);if(m.castle&&k&1)over(x,Y+2,z,B('stone_bricks'),o)}
      const end=k===1?opp(d):k===L?d:-1;if(end>=0){over(x,Y-1,z,full,o);over(x,Y-2,z,stairs(mat,end,'top'),o)}else if(k===2||k===L-1)over(x,Y-1,z,stairs(mat,k===2?opp(d):d,'top'),o);
      if(m.castle&&n===2&&edge&&k>1&&k<S)over(x,Y-1,z,k===2||k===S-1?stairs(mat,k===2?opp(d):d,'top'):B('iron_bars'),o);
      if(n>2&&edge&&k%S===0&&k<L)down(x,Y-1,z,()=>full,o); // long bridges stand on piers
      const g=ht(x,z);if(!wet(x,z)&&!pathAt(x,z)&&!edge&&g<Y-3)set(x,g-1,z,B('gravel'),GR);
    }
    const[x,z]=at(q,d,M,(L+1)>>1);add(x,Y-1,z,lamp,o);finds.add('Town gate');
  }
  function crossing(r,A,D,four){
    const {S,M,Y,m,o}=r,{mat,full,rail,lamp}=look(m),mid=(p,q)=>Math.floor((p+q)/2)+M,cx=mid(r.X,A.X),cz=mid(r.Z,D.Z),R=S>5?3:2,cells=new Set(),K=(x,z)=>x+','+z;
    for(let i=-R;i<=R;i++)for(let k=-R;k<=R;k++)if(R<3||Math.abs(i)+Math.abs(k)<6)cells.add(K(cx+i,cz+k));
    const arms=[[0,r.Z+M],[1,r.X+M]];if(four)arms.push([0,D.Z+M],[1,A.X+M]);
    for(const[ax,from]of arms){const to=ax?cx:cz,s=Math.sign(to-from);for(let t=from+s*2;t!==to;t+=s)for(let w=-2;w<=2;w++){const x=ax?t:cx+w,z=ax?cz+w:t;if(t===from+s*2){if(Math.abs(w)<2)for(const y of[1,2])over(x,Y+y,z,0,o)}else cells.add(K(x,z))}}
    for(const c of cells){if(gateFloor.has(c))continue;const[x,z]=num(c);if(cellAt(x,Y,z))continue;for(let y=1;y<4;y++)over(x,Y+y,z,0,o);over(x,Y,z,full,o);const side=DV.findIndex(([a,b])=>!cells.has(K(x+a,z+b))&&!gateFloor.has(K(x+a,z+b)));if(side>=0){over(x,Y+1,z,rail,o);add(x,Y-1,z,stairs(mat,opp(side),'top'),o)}}
    for(const[a,b]of[[0,0],...DV]){down(cx+a,Y-1,cz+b,()=>full,o)}
    // a pavilion over the meeting point
    const roof=FULL[m.roof]?m.roof:mat,post=m.castle?B('cobblestone_wall'):m.look==='modern'||m.look==='cyber'?B('iron_bars'):B(m.look==='desert'?'acacia_fence':'dark_oak_fence');
    for(const i of[-1,1])for(const k of[-1,1])for(let y=1;y<4;y++)over(cx+i*2,Y+y,cz+k*2,post,o);
    for(let i=-3;i<4;i++)for(let k=-3;k<4;k++){const e=Math.max(Math.abs(i),Math.abs(k)),f=Math.abs(i)>=Math.abs(k)?(i>0?3:1):k>0?0:2;over(cx+i,Y+4+3-e,cz+k,e?stairs(roof,f):B(FULL[roof]),o);if(e<3)add(cx+i,Y+3+3-e,cz+k,B(FULL[roof]),o)}
    over(cx,Y+4,cz,B(FULL[roof]),o);over(cx,Y+3,cz,lamp,o);finds.add(four?'Four-tower crossing':'Three-tower crossing');
  }
  function skywalk(q,e,d,n){
    const {S,H,M,Y,m,o}=q,{mat,full,lamp,glass}=look(m),L=S*(n-1),pane=B(m.t===0||m.t===4?'glass_pane':m.castle?'iron_bars':glass+'_stained_glass_pane'),top=Math.min(4,H-1);
    for(let k=1;k<=L;k++)for(let a=M-2;a<=M+2;a++){
      const[x,z]=at(q,d,a,k),w=Math.abs(a-M),rib=k===1||k===L||k%4===0;if(cellAt(x,Y,z))continue;
      over(x,Y,z,w<2?B(m.floor||'spruce_planks'):full,o);for(let r=1;r<top;r++)over(x,Y+r,z,w<2?0:rib?full:pane,o);over(x,Y+top,z,w===2?stairs(mat,(a<M)===(d===1)?2:0,'bottom'):full,o);
      if(w===2&&d===2)over(x,Y+top,z,stairs(mat,a<M?1:3),o);if(w<2)add(x,Y-1,z,slab(mat,'top'),o);
    }
    for(let k=3;k<L;k+=4){const[x,z]=at(q,d,M,k);over(x,Y+top-1,z,lamp,o)}finds.add('Skywalk');
  }
  function cornerBalcony(q,e,a,b){
    const {S,M,Y,m,o}=q,{mat,full,rail,lamp}=look(m),X=q.X+a*S;
    for(let i=0;i<S;i++)for(let k=0;k<S;k++){const u=a>0?i:S-1-i,v=b>0?S-1-k:k,s=u+v,x=X+i,z=q.Z+k;if(s>M+1)continue;for(let r=1;r<4;r++)over(x,Y+r,z,0,o);over(x,Y,z,full,o);if(s===M+1)over(x,Y+1,z,rail,o);else if(s===M)add(x,Y-1,z,slab(mat,'top'),o)}
    const u=(M+1)>>1,x=X+(a>0?u:S-1-u),v=M+1-u,z=q.Z+(b>0?S-1-v:v);down(x,Y-1,z,()=>beam(m),o);over(x,Y+2,z,B('lantern',{hanging:'false'}),o);finds.add('Corner balcony');
  }
  function cable(q,e,d,n){
    const {S,M,m,o}=q,{full}=look(m),L=S*(n-1),y0=q.Y+q.H-2,y1=e.Y+e.H-2,line=[];
    for(let k=1;k<=L;k++){const t=(k-1)/(L-1),[x,z]=at(q,d,M,k),y=Math.round(y0+(y1-y0)*t-Math.sin(Math.PI*t)*Math.min(5,L/9));if(cellAt(x,y,z)||cellAt(x,y-5,z)||y-6<ht(x,z))return;line.push([x,y,z])}
    const rope=B(m.t===1||m.t===5?'iron_bars':'dark_oak_fence');line.forEach(([x,y,z],i)=>{const p=line[i-1]?.[1]??y;for(let r=Math.min(y,p);r<=Math.max(y,p);r++)over(x,r,z,rope,o)});
    for(const[r,k]of[[q,d],[e,opp(d)]])for(const w of[-1,0,1]){const[x,z]=at(r,k,r.M+w,1);over(x,r.Y+r.H-1,z,full,r.o);if(w)over(x,r.Y+r.H-2,z,full,r.o)}
    const[cx,cy,cz]=line[Math.floor(L*.38)],col=[0,'red','red','orange','yellow','black','blue','orange','yellow','cyan','red','magenta'][m.t]||'red';over(cx,cy-1,cz,B('iron_bars'),o);
    for(let i=-1;i<2;i++)for(let k=-1;k<2;k++){over(cx+i,cy-2,cz+k,B((m.t===5?'black':col)+'_concrete'),o);over(cx+i,cy-5,cz+k,B((m.t===5?'gray':'white')+'_concrete'),o);for(const r of[3,4])over(cx+i,cy-r,cz+k,i&&k?B(m.t===5?'magenta_stained_glass':col+'_concrete'):i||k?B(m.t===5?'cyan_stained_glass_pane':'glass_pane'):0,o)}
    finds.add('Cable car');
  }
  function tunnel(q,e,d,n){ // under the meadow: only seen in the game
    const {S,M,Y,o}=q,L=S*(n-1);if(Y-5<-YB)return; let a=0;
    for(const t of[S-2,1,M+1,M-1]){let ok=true;for(const[r,k]of[[q,d],[e,opp(d)]]){const[x,z]=at(r,k,t,-1);if(kindAt(x,Y+1,z)!=='air'||kindAt(x,Y+2,z)!=='air')ok=false}if(ok){a=t;break}}
    if(!a)return;for(let k=1;k<=L;k++){const[x,z]=at(q,d,a,k);if(ht(x,z)!==Y||wet(x,z))return}
    const s=a===1?-1:1,face=d&1?(s>0?0:2):(s>0?3:1); // the ladder hangs on the side wall
    for(let k=-1;k<=L+2;k++)for(const w of[-1,0,1]){const[x,z]=at(q,d,a+w,k);for(let r=5;r>=2;r--)set(x,Y-r,z,w||r===5||r===2?mix(COB,x,Y-r,z):0,o);if(!w&&k>2&&k<L&&k%6===0)set(x,Y-3,z,B('lantern',{hanging:'true'}),o)}
    for(const k of[-2,L+3])for(const w of[-1,0,1])for(let r=5;r>=2;r--){const[x,z]=at(q,d,a+w,k);set(x,Y-r,z,B('cobblestone'),o)}
    for(const[k,r0]of[[-1,q],[L+2,e]]){const[x,z]=at(q,d,a,k),[u,v]=at(q,d,a+s,k);for(let r=4;r>=1;r--){set(u,Y-r,v,B('cobblestone'),r0.o);set(x,Y-r,z,B('ladder',{facing:DIRN[face]}),r0.o)}set(x,Y,z,B('spruce_trapdoor',{facing:DIRN[face],half:'top',open:'false'}),r0.o);hatch.add(x+','+Y+','+z)}
    finds.add('Secret tunnel');
  }
  function arcade(q,e,d,n){
    const {S,H,Y,m,o}=q,{full,lamp,glass}=look(m),T=Y+H,f=d===1?1:2; // at() runs on past the first house
    for(let a=0;a<n*S;a++)for(let k=1;k<=S;k++){const[x,z]=at(q,d,a,k),r=Math.min(k-1,S-k,2),rib=a%S===0||a===n*S-1;add(x,T+r,z,rib?full:m.look==='desert'?B((a>>1)&1?'white_wool':'orange_wool'):B((m.t===5&&a%3===0?m.neon:glass)+'_stained_glass'),o);if(rib&&k===(S+1)>>1){add(x,T+r-1,z,lamp,o)}if(r&&k-1<=2)add(x,T+r-1,z,rib?full:0,o)}
    finds.add('Arcade');
  }
  function buildLinks(){for(const g of gates)townGate(...g);const F={sky:skywalk,corner:cornerBalcony,cable,tunnel,arcade,cross:crossing};for(const[k,...a]of links)F[k](...a)}
  // ---- more secrets
  function clearRoof(q){const T=q.Y+q.H;for(let i=-1;i<=q.S;i++)for(let k=-1;k<=q.S;k++)for(let y=T-1;y<=T+q.S+8;y++)if(inb(q.X+i,y,q.Z+k)&&own[ix(q.X+i,y,q.Z+k)]===q.o&&!cellAt(q.X+i,y,q.Z+k))set(q.X+i,y,q.Z+k,0,q.o)}
  function secrets(){
    for(const q of rooms){
      const {S,H,M,m,X,Y,Z,o}=q,T=Y+H; if(q.up!==0||!alone(q)){
        if(!q.g&&!C(q.l,q.x,q.y-1,q.z)&&wet(X+M,Z+M))for(const d of[0,1])if(nb(q,d,-1)&&nb(q,opp(d),-1)&&Y-ht(X+M,Z+M)>3){buildBoat(X+M,ht(X+M,Z+M),Z+M,d?0:1,0,o);add(X+M,Y-1,Z+M,B('lantern',{hanging:'true'}),o);finds.add('Water gate')}
        continue}
      if(q.g&&[0,1,2,3].filter(d=>ht(...at(q,d,M,1))>=T-1).length>=2){ // dug into a hillside: the hill grows over it
        clearRoof(q);for(let i=0;i<S;i++)for(let k=0;k<S;k++){const e=Math.min(i,k,S-1-i,S-1-k),h=e>1?2:e;for(let r=0;r<=h;r++)over(X+i,T+r,Z+k,B(r===h?'grass_block':'dirt'),o);const p=rnd(X+i,T,Z+k,190);if(p<.4)over(X+i,T+h+1,Z+k,B(PLANTS[Math.floor(p*14)%6]),o)}
        for(let r=0;r<4;r++)over(X+1,T+r,Z+1,B(r<3?'bricks':'flower_pot'),o);finds.add('Hillside burrow');continue;
      }
      let base=q,floors=1;while(room(base,0,-1,0)){base=room(base,0,-1,0);floors++}
      if(base.g&&(floors===3||floors===4)&&[0,1,2,3].every(d=>[1,3,5].every(k=>wet(...at(base,d,M,k))))){ // a tower alone in the water
        clearRoof(q);for(let r=base,n=0;r&&n<floors;n++,r=room(r,0,1,0))for(let y=0;y<H;y++)for(let i=0;i<S;i++)for(let k=0;k<S;k++){const b=REG[get(X+i,r.Y+y,Z+k)];if((i%(S-1)===0||k%(S-1)===0)&&b.kind==='cube')set(X+i,r.Y+y,Z+k,B(n&1?'red_concrete':'white_concrete'),r.o)}
        for(let i=-1;i<=S;i++)for(let k=-1;k<=S;k++){const cor=(i<0||i===S)&&(k<0||k===S);if(cor)continue;if(kindAt(X+i,T,Z+k)!=='ladder')over(X+i,T,Z+k,B('stone_bricks'),o);if(i<0||k<0||i===S||k===S)over(X+i,T+1,Z+k,B('iron_bars'),o)}
        for(let i=-2;i<=2;i++)for(let k=-2;k<=2;k++){const e=Math.max(Math.abs(i),Math.abs(k)),x=X+M+i,z=Z+M+k;if(e<2)for(let r=1;r<4;r++)over(x,T+r,z,!i&&!k?B('sea_lantern'):i&&k?B('red_concrete'):B('yellow_stained_glass'),o);over(x,T+4,z,e===2?slab('red_nether_brick'):B('red_nether_bricks'),o);if(e<2)over(x,T+5,z,e?slab('red_nether_brick'):B('red_nether_bricks'),o)}
        over(X+M,T+6,Z+M,B('lightning_rod',{facing:'up'}),o);finds.add('Lighthouse');
      }
    }
  }
