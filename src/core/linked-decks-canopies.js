  // ---- decks and each other: steps between levels, gangways across small gaps
  function linkDecks(){
    const BK=globalBlock;
    const done=new Set();
    for(const A of decks)for(let d=0;d<4;d++){
      skin(A.th);const o=deckOwner.get(A),quay=A.v===2||A.v===5,[dx,dz]=DV[d],[sx,sz]=DV[cw(d)],len=d&1?A.z1-A.z0+1:A.x1-A.x0+1, meets=new Map();
      for(let a=0;a<len;a++){
        let x=d===1?A.x1:d===3?A.x0:A.x0+a,z=d===2?A.z1:d===0?A.z0:A.z0+a;for(let k=0;k<len&&!deckHas(A,x,z);k++){x-=dx;z-=dz} // round decks curve inwards
        if(surf.get(x+','+z)!==A.y)continue;
        for(let g=1;g<=6;g++){const X=x+dx*g,Z=z+dz*g;if(cellAt(X,A.y,Z)||cellAt(X,A.y+1,Z)||ht(X,Z)>A.y+1)break;if(deckHas(A,X,Z))break;
          const B=decks.find(t=>t!==A&&deckHas(t,X,Z)&&surf.get(X+','+Z)===t.y&&Math.abs(t.y-A.y)<=7);if(B){const k=B.id+'|'+(g>1);if(!meets.has(k))meets.set(k,{B,l:[]});meets.get(k).l.push([x,z,g]);break}}
      }
      for(const{B,l}of meets.values()){
        const df=A.y-B.y,m=l[l.length>>1],g=m[2],pair=Math.min(A.id,B.id)+'|'+Math.max(A.id,B.id),wide=l.length>4?1:0; if(done.has(pair))continue;
        const row=l.filter(e=>Math.abs((d&1?e[1]-m[1]:e[0]-m[0]))<=wide&&e[2]===g);
        if(g===1){ // touching
          if(df<2)continue; done.add(pair);
          let room=true;for(let k=1;k<=df;k++)if(surf.get((m[0]+dx*k)+','+(m[1]+dz*k))!==B.y)room=false;
          for(const[x,z]of row){over(x,A.y+1,z,0,o);
            if(room)for(let k=0;k<df;k++){const X=x+dx*(k+1),Z=z+dz*(k+1),by=A.y-k;over(X,by,Z,stairs(quay?'stone_brick':'spruce',opp(d)),o);for(let r=1;r<=3;r++)over(X,by+r,Z,0,o);for(let q=by-1;q>B.y;q--)over(X,q,Z,quay?mix(SB,X,q,Z):BK('spruce_planks'),o)}}
          if(!room){const[x,z]=m;for(let q=B.y+1;q<=A.y;q++){if(q<A.y)over(x,q,z,log('spruce_log'),o);over(x+dx,q,z+dz,BK('ladder',{facing:DIRN[d]}),o)}}
        }else if(g>1&&Math.abs(df)<=1){ // a gap: lay a gangway, or a boardwalk where the ground is dry
          done.add(pair); const hi=Math.max(A.y,B.y);
          for(const[x,z]of row){
            for(const[X,Z,Y]of[[x,z,A.y],[x+dx*g,z+dz*g,B.y]])over(X,Y+1,Z,0,o);
            for(let k=1;k<g;k++){const X=x+dx*k,Z=z+dz*k,dry=!wet(X,Z)&&ht(X,Z)>=hi,e=d&1?z-m[1]:x-m[0];
              if(dry){over(X,ht(X,Z),Z,0,o);set(X,ht(X,Z)-1,Z,BK('spruce_planks'),GR);continue}
              const low=df>0?k>=g/2:df<0?k<g/2:false; over(X,hi,Z,df?slab('spruce',low?'bottom':'top'):slab((X+Z)%5===0?'dark_oak':'spruce','top'),o);for(let r=1;r<=3;r++)over(X,hi+r,Z,0,o);surf.set(X+','+Z,hi);
              if(g>3&&k===g>>1&&Math.abs(e)===wide)down(X,hi-1,Z,()=>log('spruce_log'),o);
            }
          }
          if(g>2)for(const s of[-1,1])for(let k=1;k<g;k++){const X=m[0]+dx*k+sx*s*(wide+1),Z=m[1]+dz*k+sz*s*(wide+1);if(wet(X,Z)||hi-ht(X,Z)>1){if(!get(X,hi,Z)&&!cellAt(X,hi,Z)){add(X,hi,Z,slab('dark_oak','top'),o);add(X,hi+1,Z,BK('spruce_fence'),o)}}}
        }
      }
    }
  }
  // ---- canopies and each other
  function canopyLayout(){
    const all=town.items.filter(i=>i.t==='canopy'), free=all.filter(i=>!i.k), H=[3,4,5], par=new Map(free.map(i=>[i,i])), root=i=>{while(par.get(i)!==i)i=par.get(i);return i}, top=new Map(free.map(i=>[i,i.y+H[i.s]]));
    const gap=(a,b)=>[Math.max(a.x0-b.x1,b.x0-a.x1),Math.max(a.z0-b.z1,b.z0-a.z1)];
    for(const a of free)for(const b of free)if(a.id<b.id&&Math.abs(top.get(a)-top.get(b))<=2){const[g,h]=gap(a,b);if(g<=1&&h<=1&&g+h<2)par.set(root(b),root(a))}
    const groups=new Map();for(const i of free){const r=root(i);if(!groups.has(r))groups.set(r,[]);groups.get(r).push(i)}
    const joint=new Map(), cover=new Map();
    const near=(x,z,t)=>{for(const[a,b]of DV)for(const e of[0,1,-1,2,-2])if(awnings.has((x+a)+','+(z+b)+','+(t+e)))return t+e;return null};
    for(const g of groups.values()){
      g.sort((a,b)=>a.id-b.id);let T=Math.max(...g.map(i=>top.get(i))),aw=null;const U=new Map();
      for(const i of g)for(let x=i.x0;x<=i.x1;x++)for(let z=i.z0;z<=i.z1;z++){if(aw===null&&(x===i.x0||x===i.x1||z===i.z0||z===i.z1))aw=near(x,z,top.get(i))}
      if(g.length===1&&aw===null){for(let x=g[0].x0;x<=g[0].x1;x++)for(let z=g[0].z0;z<=g[0].z1;z++)if(!cellAt(x,T,z))cover.set(x+','+z,{by:T,g:g[0].id,i:g[0]});continue}
      if(aw!==null)T=aw; // hang at the height of the awning it meets
      for(const i of g)for(let x=i.x0;x<=i.x1;x++)for(let z=i.z0;z<=i.z1;z++)if(!U.has(x+','+z)&&!cellAt(x,T,z)&&!awnings.has(x+','+z+','+T))U.set(x+','+z,i);
      // distance from the open edge of the whole shape: that is what the roof climbs by
      const D=new Map();let q=[];const k=(x,z)=>x+','+z;
      for(const c of U.keys()){const[x,z]=num(c);if(DV.some(([a,b])=>!U.has(k(x+a,z+b))&&!cellAt(x+a,T,z+b))||[[1,1],[1,-1],[-1,1],[-1,-1]].some(([a,b])=>!U.has(k(x+a,z+b))&&!cellAt(x+a,T,z+b))){D.set(c,0);q.push(c)}}
      while(q.length){const n=[];for(const c of q){const[x,z]=num(c);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const e=k(x+a,z+b);if(U.has(e)&&!D.has(e)){D.set(e,D.get(c)+1);n.push(e)}}}q=n}
      const kinds=new Set(g.map(i=>i.v)), slope=v=>v===2||v===5, mixed=kinds.size>1&&![...kinds].every(v=>[0,1,4].includes(v));
      for(const i of g)joint.set(i,{T,U,D,cap:mixed?2:[...kinds].every(slope)?4:2});
      for(const[c,i]of U)cover.set(c,{by:T,g:g[0].id,i});
    }
    for(const i of all)if(i.k){const q=byKey.get(i.k);if(q)for(const[x,z]of wallSpan(q,i.d,[2,3,4][i.s])){const c=x+','+z;if(!cellAt(x,q.Y+3,z)&&!cover.has(c))cover.set(c,{by:q.Y+3,g:'w'+i.id,i})}}
    return{joint,cover,at:(x,z)=>{const c=cover.get(x+','+z);return c&&!c.i.k?c.by:undefined}};
  }
  function buildJoined(it,o){ // one member of a group: draws its own cells under the shared roof
    const {T,U,D,cap}=roofs.joint.get(it),{v}=it,cloth=CLOTH[v],k=(x,z)=>x+','+z,lift=c=>SK===5&&cloth?0:Math.min(D.get(c)??0,cap),long=it.x1-it.x0>=it.z1-it.z0;
    for(const[c,own2]of U){
      if(own2!==it)continue; const[x,z]=num(c),up=lift(c),by=T+up; if(cellAt(x,by,z))continue;
      const inside=(a,b)=>U.has(k(x+a,z+b)), wallAt=(a,b)=>cellAt(x+a,T-1,z+b)||cellAt(x+a,T,z+b), awn=(a,b)=>awnings.has(k(x+a,z+b)+','+T), open=(a,b)=>!inside(a,b)&&!wallAt(a,b)&&!awn(a,b);
      const seam=DV.some(([a,b])=>{const n=U.get(k(x+a,z+b));return n&&n.v!==v&&n.id<it.id}), f=DV.findIndex(([a,b])=>inside(a,b)&&lift(k(x+a,z+b))>up);
      if(seam&&!(cloth&&DV.every(([a,b])=>{const n=U.get(k(x+a,z+b));return!n||CLOTH[n.v]})))over(x,by,z,B('dark_oak_planks'),o); // a beam where two kinds of roof meet
      else if(cloth)drape(x,by,z,cloth,(long?x:z)&1,DV.some(([a,b])=>open(a,b)),o);
      else if(v===2)over(x,by,z,f<0?slab('dark_oak'):stairs(worn('dark_oak',x,by,z),f),o);
      else if(v===5)over(x,by,z,B('hay_block',{axis:f>=0&&f&1?'x':'z'}),o);
      else if(v===6){if(up===0||(x+z)%3===0){over(x,T,z,B('dark_oak_fence'),o);if((x+z)%3===0)add(x,T-1,z,B('lantern',{hanging:'true'}),o)}}
      else{over(x,T,z,(long?x:z)%2===0||up===0?slab('spruce','top'):rnd(x,by,z,63)<.6?LEAF():0,o);if(rnd(x,by+1,z,63)<.4)add(x,T+1,z,LEAF(),o)}
      if(up>0&&v!==3&&v!==6&&DV.some(([a,b])=>{const n=k(x+a,z+b);return U.has(n)&&lift(n)<up-1}))over(x,by-1,z,B('dark_oak_planks'),o);
      // shared posts: only on the corners of the whole shape, and along its open sides
      const ox=open(1,0)||open(-1,0),oz=open(0,1)||open(0,-1),inner=!ox&&!oz&&[[1,1],[1,-1],[-1,1],[-1,-1]].some(([a,b])=>open(a,b)&&inside(a,0)&&inside(0,b)), wall=DV.findIndex(([a,b])=>cellAt(x+a,T-1,z+b));
      if(wall>=0){if((x+z)%3===0)add(x,by-1,z,stairs('spruce',wall,'top'),o)}
      else if((ox&&oz)||inner||(ox&&z%7===0&&open(ox&&open(1,0)?1:-1,1)&&open(open(1,0)?1:-1,-1))||(oz&&x%7===0&&open(1,open(0,1)?1:-1)&&open(-1,open(0,1)?1:-1)))down(x,by-1,z,()=>B(v===2||v===5?'dark_oak_fence':'spruce_fence'),o);
    }
    const cx=(it.x0+it.x1)>>1,cz=(it.z0+it.z1)>>1;if(v!==6&&U.get(k(cx,cz))===it){const y=T+lift(k(cx,cz))-1;if(get(cx,y+1,cz))add(cx,y,cz,B('lantern',{hanging:'true'}),o)}
  }
  function seating(it,o){ // a canopy over a deck becomes somewhere to sit
    if(it.k||it.x1-it.x0<4||it.z1-it.z0<4||it.v===6)return; const cx=(it.x0+it.x1)>>1,cz=(it.z0+it.z1)>>1,y=surf.get(cx+','+cz); if(y===undefined||y+1!==it.y)return;
    const long=it.x1-it.x0>=it.z1-it.z0,n=(long?it.x1-it.x0:it.z1-it.z0)>7?1:0;for(let a=-n;a<=n;a++)for(let b=-1;b<2;b++)if(surf.get((long?cx+a:cx+b)+','+(long?cz+b:cz+a))!==y||get(long?cx+a:cx+b,y+1,long?cz+b:cz+a))return;
    for(let a=-n;a<=n;a++){const p=b=>long?[cx+a,cz+b]:[cx+b,cz+a],[x,z]=p(0);over(x,y+1,z,slab('dark_oak','top'),o);if(a===0)over(x,y+2,z,B('potted_poppy'),o);for(const b of[-1,1]){const[X,Z]=p(b);over(X,y+1,Z,stairs('spruce',long?(b<0?0:2):(b<0?3:1)),o)}}
  }
  function strings(){ // canopies that face each other across a lane are joined by strings of lanterns
    const pairs=new Map();
    for(const[c,A]of roofs.cover){const[x,z]=num(c);for(const d of[1,2]){const[dx,dz]=DV[d];if(roofs.cover.has((x+dx)+','+(z+dz)))continue;
      for(let g=2;g<=8;g++){const X=x+dx*g,Z=z+dz*g,E=roofs.cover.get(X+','+Z);if(cellAt(X,A.by,Z))break;if(!E)continue;if(E.g!==A.g&&Math.abs(E.by-A.by)<=1&&g>2){const k=[A.g,E.g].sort().join('|')+d;if(!pairs.has(k))pairs.set(k,[]);pairs.get(k).push({x,z,d,g,y:Math.max(A.by,E.by),i:A.i})}break}}}
    for(const l of pairs.values()){l.sort((a,b)=>a.x+a.z-b.x-b.z);const m=l.length>>1;l.forEach((e,n)=>{if((n-m)%5)return;const o=canopyOwner.get(e.i),[dx,dz]=DV[e.d];skin(e.i.th);
      for(let k=1;k<e.g;k++)if(get(e.x+dx*k,e.y,e.z+dz*k)||cellAt(e.x+dx*k,e.y,e.z+dz*k))return;
      for(let k=1;k<e.g;k++){add(e.x+dx*k,e.y,e.z+dz*k,B('dark_oak_fence'),o);if(k&1^(e.g&1))add(e.x+dx*k,e.y-1,e.z+dz*k,B('lantern',{hanging:'true'}),o)}})}
  }
