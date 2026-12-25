  // ---- furniture: every room gets a job, and each quarter of it a piece that suits the theme
  function interiors(){
    const PAL=[
      {wood:'spruce',fence:'spruce_fence',rug:['red','green','brown'],bed:['red','green','white'],top:'dark_oak_slab',box:'barrel',stone:'bricks',plant:['potted_poppy','potted_dandelion']},
      {wood:'quartz',fence:'iron_bars',rug:['light_gray','white','gray'],bed:['white','light_gray','light_blue'],top:'smooth_quartz_slab',box:'smooth_quartz',stone:'smooth_quartz',plant:['potted_cactus','potted_azure_bluet']},
      {wood:'spruce',fence:'dark_oak_fence',rug:['green','lime','white'],bed:['white','red','pink'],top:'dark_oak_slab',box:'bamboo_planks',stone:'stone_bricks',plant:['potted_allium','potted_azure_bluet']},
      {wood:'acacia',fence:'acacia_fence',rug:['orange','red','cyan'],bed:['orange','cyan','yellow'],top:'acacia_slab',box:'barrel',stone:'smooth_sandstone',plant:['potted_cactus','potted_cactus']},
      {wood:'birch',fence:'birch_fence',rug:['light_blue','white','yellow'],bed:['light_blue','yellow','white'],top:'birch_slab',box:'barrel',stone:'bricks',plant:['potted_oxeye_daisy','potted_allium']},
      {wood:'polished_blackstone_brick',fence:'iron_bars',rug:['purple','black','magenta'],bed:['black','purple','cyan'],top:'polished_blackstone_brick_slab',box:'gray_concrete',stone:'black_concrete',plant:['potted_cactus','potted_allium']},
      {wood:'spruce',fence:'spruce_fence',rug:['light_blue','white','gray'],bed:['light_blue','white','blue'],top:'dark_oak_slab',box:'barrel',stone:'cobblestone',plant:['potted_azure_bluet','potted_poppy']},
      {wood:'dark_oak',fence:'iron_bars',rug:['brown','orange','red'],bed:['brown','orange','red'],top:'waxed_cut_copper_slab',box:'barrel',stone:'bricks',plant:['potted_cactus','potted_dandelion']},
      {wood:'dark_oak',fence:'dark_oak_fence',rug:['red','orange','black'],bed:['red','orange','gray'],top:'polished_blackstone_brick_slab',box:'barrel',stone:'deepslate_tiles',plant:['potted_dandelion','potted_dandelion']},
      {wood:'birch',fence:'birch_fence',rug:['cyan','lime','purple'],bed:['cyan','lime','purple'],top:'birch_slab',box:'bookshelf',stone:'smooth_quartz',plant:['potted_allium','potted_azure_bluet']}];
    const hoard=new Set(), house=new Map(), seat=new Set(); // one throne per castle, one colour scheme per building
    for(const g of groups){const a=g[0],ax=g.reduce((s,q)=>s+q.x,0)/g.length,az=g.reduce((s,q)=>s+q.z,0)/g.length,h=g.filter(q=>q.g&&q.m.castle&&[0,1,2,3].every(d=>nb(q,d)===q.c)).sort((u,v)=>Math.hypot(u.x-ax,u.z-az)-Math.hypot(v.x-ax,v.z-az))[0];if(h)seat.add(h);for(const q of g)house.set(q,rnd(a.X,a.Y,a.Z,189))}
    for(const q of rooms){
      const {S,H,M,m,X,Y,Z,o,c}=q,t=m.t,pal=PAL[t],pick=(a,k)=>a[Math.floor(rnd(X,Y,Z,k)*a.length)%a.length],scheme=(a,k)=>a[Math.floor(house.get(q)*997+k)%a.length],inner=(i,k)=>i>0&&k>0&&i<S-1&&k<S-1,keep=new Set([M+','+M]);
      const path=(i,k)=>{const si=Math.sign(M-i),sk=Math.sign(M-k),K=[];for(let a=i;a!==M;a+=si)K.push([a,k]);for(let b=k;b!==M;b+=sk)K.push([M,b]);for(const[a,b]of K)keep.add(a+','+b)}; // leaves a way to the middle
      const loc=(d,a,v)=>{const[x,z]=at(q,d,a,v);return[x-X,z-Z]};
      for(let d=0;d<4;d++){if(nb(q,d)===c){path(...loc(d,M,-1));continue}for(let a=1;a<S-1;a++){const[x,z]=at(q,d,a,0),k=kindAt(x,Y+1,z);if(k==='door'||k==='air'||k==='stairs'){path(...loc(d,a,-1));path(...loc(d,a,-2))}}}
      for(let i=1;i<S-1;i++)for(let k=1;k<S-1;k++){const f=kindAt(X+i,Y,Z+k),b=kindAt(X+i,Y+1,Z+k);if(f==='ladder'||f==='trapdoor'||f==='air'||b==='ladder'||b==='stairs'||kindAt(X+i,Y+H-1,Z+k)==='ladder'){path(i,k);if(f==='ladder'||b==='ladder')for(const[a,c2]of DV)keep.add((i+a)+','+(k+c2))}}
      {const f=flights.get(q.key),a=arrivals.get(q.key);if(f){path(...f.entry);for(const[i,k]of f.steps)keep.add(i+','+k)}if(a){path(...a.exit);path(...a.top);for(const[i,k]of a.hole)keep.add(i+','+k)}}
      const glassy=(x,y,z)=>DV.some(([a,b])=>{const n=REG[get(x+a,y,z+b)];return n.kind==='pane'||n.name.endsWith('_stained_glass')});
      const free=(i,k)=>inner(i,k)&&!keep.has(i+','+k)&&!get(X+i,Y+1,Z+k)&&!!get(X+i,Y,Z+k);
      const hall=[0,1,2,3].every(d=>nb(q,d)===c), vault=hall&&q.up===c&&!q.g&&!hoard.has(house.get(q));
      if(vault){hoard.add(house.get(q));finds.add('Treasure hoard')}
      const upper=!q.g, castle=!!m.castle, seed=Math.floor(rnd(X,Y,Z,180)*12);
      const jobs=vault?['gold','gold','chest','gold']:seat.has(q)?['rack','chest','rack','chest']:hall&&q.g?['table',rnd(X,Y,Z,191)<.3?'hearth':'table','table',rnd(X,Y,Z,192)<.4?'shelf':'table']:(t===7||t===8)&&!castle&&q.g&&rnd(X,Y,Z,193)<.7?['machine','bed','work','table']:castle?(q.g?['store','bed','rack','work']:['bed','chest','shelf','table']):!upper?(q.up===0||rnd(X,3,Z,181)<.75?(q.up===0?['bed','work','kitchen','table']:['bed','work','table','kitchen']):['work','counter','bed','store']):t===7&&rnd(X,Y,Z,193)<.6?(q.g?['machine','bed','work','kitchen']:['machine','desk','bed','shelf']):(t===1||t===5)&&q.y>1&&rnd(X,Y,Z,182)<.55?['desk','desk','shelf','sofa']:q.y>2&&rnd(X,Y,Z,183)<.4?['shelf','store','desk','chest']:['bed','shelf','bath','desk'];
      let slept=false,worked=false;const trade=()=>{const l=[f=>B('composter',{level:'0'}),f=>B('blast_furnace',{facing:DIRN[f],lit:'false'}),f=>B('smoker',{facing:DIRN[f],lit:'false'}),()=>B('cartography_table'),()=>B('fletching_table'),()=>B('smithing_table'),f=>B('loom',{facing:DIRN[f]}),f=>B('lectern',{facing:DIRN[f],has_book:'false',powered:'false'}),f=>B('stonecutter',{facing:DIRN[f]}),f=>B('grindstone',{face:'floor',facing:DIRN[f]})];return l[Math.floor(rnd(X,5,Z,194)*l.length)%l.length]};
      const order=[0,1,2,3];if(seed&1)order.reverse();let j=0,n=M-1;
      for(const cn of order){
        const hiX=cn===1||cn===2,hiZ=cn>1,dx=hiX?1:3,dz=hiZ?2:0,wx=nb(q,dx)!==c,wz=nb(q,dz)!==c;
        if(!wx&&!wz&&!hall)continue; const d=wx&&(!wz||(seed>>cn)&1)?dx:dz,hi=d&1?hiZ:hiX,back=d,front=opp(d),side=d&1?(hiZ?2:0):(hiX?1:3); // side: towards the corner
        const P=(u,v)=>loc(d,hi?S-2-u:1+u,-(1+v)), can=(u,v)=>free(...P(u,v)), mine=new Set();
        const put=(u,v,r,id)=>{const[i,k]=P(u,v),key=i+','+k;if(r>H-2||!inner(i,k)||(!mine.has(key)&&!free(i,k)))return false;const x=X+i,y=Y+r,z=Z+k;if(get(x,y,z)||(r>1&&(!get(x,y-1,z)&&r!==3)))return false;if(r>1&&cube(id)&&glassy(x,y,z))return false;mine.add(key);set(x,y,z,id,o);return true};
        const ch=(u,v,f)=>put(u,v,1,stairs(pal.wood,f)),sl=(u,v,r=1,ty='top')=>put(u,v,r,B(pal.top,{type:ty})),table=(u,v)=>{if(put(u,v,1,B(pal.fence)))put(u,v,2,B(scheme(pal.rug,0)+'_carpet'))},box=(u,v,r=1,f='up')=>put(u,v,r,pal.box==='barrel'?B('barrel',{facing:f,open:'false'}):B(pal.box)),pot=(u,v,r)=>put(u,v,r,B(pick(pal.plant,185+u))),lamp=(u,v,r)=>put(u,v,r,t===1?B('sea_lantern'):t===5?B('pearlescent_froglight',{axis:'y'}):B('lantern',{hanging:'false'}));
        const bed=(u1,v1,u2,v2,f)=>{if(!can(u1,v1)||!can(u2,v2))return false;const b=scheme(pal.bed,1)+'_bed';put(u1,v1,1,B(b,{facing:DIRN[f],part:'head'}));put(u2,v2,1,B(b,{facing:DIRN[f],part:'foot'}));return true};
        let job=jobs[(j++)%4];
        if(job==='bed'){
          if(!(n>1&&bed(0,0,0,1,back))&&!bed(0,0,1,0,side)&&!bed(0,0,0,1,back))job='chest';
          else{if(n>2)bed(1,0,1,1,back);if(box(n>2?2:1,0))lamp(n>2?2:1,0,2)}
        }
        if(job==='bed')slept=true;
        if(job==='work'){const w=trade();if(put(0,0,1,w(front)))worked=true;if(n>1){box(1,0);if(n>2)ch(0,1,back);else pot(1,0,2)}}
        if(job==='kitchen'){put(0,0,1,B('furnace',{facing:DIRN[front],lit:'false'}));put(1,0,1,n>1?B('crafting_table'):B(pal.stone));put(2,0,1,B('cauldron'));if(n>1)put(0,1,1,t===1||t===5?B('smooth_quartz'):B('barrel',{facing:'up',open:'false'}));pot(0,1,2)}
        else if(job==='hearth'&&t!==1&&t!==5&&t!==3){put(0,0,1,B('campfire',{facing:DIRN[front],lit:'true',signal_fire:'false'}));for(let r=3;r<H-1;r++)put(0,0,r,B(pal.stone));if(put(1,0,1,B(pal.stone)))for(let r=2;r<H-1;r++)put(1,0,r,B(pal.stone));if(n>1)ch(0,2,front)}
        else if(job==='hearth'||job==='sofa'){for(let u=0;u<Math.max(1,n);u++)ch(u,0,back);if(n>1&&t===1){put(0,2,1,B('black_concrete'));}else if(n>1)sl(1,2);if(n===2&&t!==1)pot(0,1,1)}
        else if(job==='table'){if(n===1)table(0,0);else{const e=n>2?1:0;table(e,e);ch(e+1,e,opp(side));ch(e,e+1,front);if(e){ch(0,1,side);ch(1,0,back)}}}
        else if(job==='shelf'){for(let u=0;u<Math.max(1,n);u++)if(put(u,0,1,B('bookshelf')))for(let r=2;r<Math.min(4,H-1);r++)if(rnd(X+u,Y+r,Z+cn,187)<.8)put(u,0,r,B('bookshelf'));if(n>2)ch(0,2,side)}
        else if(job==='desk'){sl(0,0);if(t===5)put(0,0,2,B(m.neon2+'_stained_glass_pane'));else if(t===1)put(0,0,2,B('black_stained_glass_pane'));else pot(0,0,2);if(n>1){ch(0,1,front);sl(1,0)}if(n>2){sl(2,0);lamp(2,0,2)}}
        else if(job==='bath'){put(0,0,1,B('cauldron'));if(n>1){put(1,0,1,B('smooth_quartz'));pot(1,0,2);put(0,1,1,B((t===3?'cyan':'white')+'_carpet'))}}
        else if(job==='counter'){for(let u=0;u<n;u++)sl(u,n>1?1:0);for(let u=0;u<n&&n>1;u++)box(u,0,1);pot(0,n>1?1:0,2)}
        else if(job==='store'){box(0,0);box(0,0,2);box(1,0);if(n>1)box(0,1);if(n>2){put(2,0,1,B('hay_block',{axis:'y'}))}}
        else if(job==='hay'){put(0,0,1,B('hay_block',{axis:'y'}));put(0,0,2,B('hay_block',{axis:'y'}));put(1,0,1,B('hay_block',{axis:'y'}))}
        else if(job==='rack'){for(let u=0;u<n;u++){put(u,0,1,u&1?B('crafting_table'):B('iron_block'));put(u,0,2,B('iron_bars'))}}
        else if(job==='chest'){put(0,0,1,B('chest',{facing:DIRN[front],type:'single'}));if(n>1){box(1,0);lamp(1,0,2)}}
        else if(job==='machine'){put(0,0,1,B('furnace',{facing:DIRN[front],lit:'false'}));put(0,0,2,B(m.metal||'bricks'));for(let r=3;r<H-1;r++)put(0,0,r,B('lightning_rod',{facing:'up'}));put(1,0,1,B(m.alt||'polished_blackstone_bricks'));put(1,0,2,n>1?B('lightning_rod',{facing:'up'}):0);put(2,0,1,B(m.metal||'iron_block'));lamp(2,0,2);if(n>1){put(0,1,1,B('crafting_table'));put(0,2,1,B('barrel',{facing:'up',open:'false'}))}}
        else if(job==='gold'){for(let u=0;u<n;u++)for(let v=0;v<n-u;v++)for(let r=1;r<=Math.max(1,n-u-v);r++)put(u,v,r,B('gold_block'))}
      }
      if(q.g&&!vault&&!(hall&&!castle)&&!seat.has(q)){ // a villager needs a bed and a place to work on the ground floor
        const wall=(i,k)=>+(i===1||i===S-2)+(k===1||k===S-2),l=[];for(let i=1;i<S-1;i++)for(let k=1;k<S-1;k++)if(free(i,k)&&wall(i,k))l.push([i,k]);l.sort((a,b)=>wall(...b)-wall(...a));
        if(!slept)for(const[i,k]of l){const d=DV.findIndex(([a,b])=>free(i+a,k+b)&&wall(i+a,k+b));if(d<0)continue;const b=scheme(pal.bed,1)+'_bed',f=DIRN[opp(d)];set(X+i,Y+1,Z+k,B(b,{facing:f,part:'head'}),o);set(X+i+DV[d][0],Y+1,Z+k+DV[d][1],B(b,{facing:f,part:'foot'}),o);break}
        if(!worked)for(const[i,k]of l)if(free(i,k)){set(X+i,Y+1,Z+k,trade()(i===1?1:i===S-2?3:k===1?2:0),o);break}
      }
      if(seat.has(q)){ // a throne in the middle of the great keep
        finds.add('Throne room');
      }else if(hall&&q.g&&!castle)finds.add('Great hall');
      if(S>5&&!castle&&t!==1||seat.has(q)){const r1=S>7||hall?2:1,cl=castle?'red':scheme(pal.rug,0);for(let i=-r1;i<=r1;i++)for(let k=-r1;k<=r1;k++){const x=X+M+i,z=Z+M+k;if(inner(M+i,M+k)&&!get(x,Y+1,z)&&cube(get(x,Y,z)))set(x,Y+1,z,B((Math.max(Math.abs(i),Math.abs(k))===r1&&r1>1?scheme(pal.rug,1):cl)+'_carpet'),o)}}
      if(seat.has(q)){const x=X+M,z=Z+M;for(const[i,k,id]of[[0,0,stairs('quartz',0)],[-1,0,B('gold_block')],[1,0,B('gold_block')],[0,-1,B('red_wool')]])set(x+i,Y+1,z+k,id,o);set(x,Y+2,z-1,B('red_wool'),o);for(const i of[-1,1])set(x+i,Y+2,z,B('lantern',{hanging:'false'}),o)}
    }
  }
