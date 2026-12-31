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
      {wood:'birch',fence:'birch_fence',rug:['cyan','lime','purple'],bed:['cyan','lime','purple'],top:'birch_slab',box:'bookshelf',stone:'smooth_quartz',plant:['potted_allium','potted_azure_bluet']},
      {wood:'crimson',fence:'nether_brick_fence',rug:['red','black','orange'],bed:['red','black','orange'],top:'nether_brick_slab',box:'barrel',stone:'nether_bricks',plant:['potted_cactus','potted_poppy']},
      {wood:'purpur',fence:'birch_fence',rug:['magenta','purple','white'],bed:['magenta','purple','black'],top:'purpur_slab',box:'barrel',stone:'end_stone_bricks',plant:['potted_allium','potted_allium']}];
    const hoard=new Set(), house=new Map(), seat=new Set(); // one throne per castle, one colour scheme per building
    for(const g of groups){const a=g[0],ax=g.reduce((s,q)=>s+q.x,0)/g.length,az=g.reduce((s,q)=>s+q.z,0)/g.length,h=g.filter(q=>q.g&&q.m.castle&&[0,1,2,3].every(d=>nb(q,d)===q.c)).sort((u,v)=>Math.hypot(u.x-ax,u.z-az)-Math.hypot(v.x-ax,v.z-az))[0];if(h)seat.add(h);for(const q of g)house.set(q,rnd(a.X,a.Y,a.Z,189))}
    const edge=[]; // rooms on the border of a partial rebuild keep the furniture they had
    for(const q of rooms){
      if(part&&q.furn&&!(kept(q.X,q.Z)&&kept(q.X+q.S-1,q.Z+q.S-1)))edge.push([q,q.furn,q.stuck,q.look]);
      q.furn=[];q.stuck=[];
      if(q.pass)continue;
      const {S,H,M,m,X,Y,Z,o,c}=q,t=m.t,pal=PAL[t],pick=(a,k)=>a[Math.floor(rnd(X,Y,Z,k)*a.length)%a.length],scheme=(a,k)=>a[Math.floor(house.get(q)*997+k)%a.length],spec=roomSpec(town.rooms.get(q.key)),lay=(x,y,z,id)=>{set(x,y,z,id,o);q.furn.push(x-X,y-Y,z-Z,get(x,y,z))},stop=(i,k)=>q.stuck.push(i+','+k),inner=(i,k)=>i>0&&k>0&&i<S-1&&k<S-1,keep=new Set([M+','+M]);
      q.look={wood:pal.wood,fence:pal.fence,rug:scheme(pal.rug,0),bed:scheme(pal.bed,1),top:pal.top,stone:pal.stone,plant:pal.plant[0]};
      const path=(i,k)=>{const si=Math.sign(M-i),sk=Math.sign(M-k),K=[];for(let a=i;a!==M;a+=si)K.push([a,k]);for(let b=k;b!==M;b+=sk)K.push([M,b]);for(const[a,b]of K)keep.add(a+','+b)}; // leaves a way to the middle
      const loc=(d,a,v)=>{const[x,z]=at(q,d,a,v);return[x-X,z-Z]};
      for(let d=0;d<4;d++){if(nb(q,d)===c){path(...loc(d,M,-1));continue}for(let a=1;a<S-1;a++){const[x,z]=at(q,d,a,0),k=kindAt(x,Y+1,z);if(k==='door'||k==='air'||k==='stairs'||k==='campfire'){path(...loc(d,a,-1));path(...loc(d,a,-2));stop(...loc(d,a,-1))}}}
      for(let i=1;i<S-1;i++)for(let k=1;k<S-1;k++){const f=kindAt(X+i,Y,Z+k),b=kindAt(X+i,Y+1,Z+k);if(b==='campfire')for(const[a,c2]of DV)keep.add((i+a)+','+(k+c2));if(f==='ladder'||f==='trapdoor'||f==='air'||b==='ladder'||b==='stairs'||kindAt(X+i,Y+H-1,Z+k)==='ladder'){path(i,k);stop(i,k);if(f==='ladder'||b==='ladder')for(const[a,c2]of DV)keep.add((i+a)+','+(k+c2))}}
      {const f=flights.get(q.key),a=arrivals.get(q.key);if(f){path(...f.entry);stop(...f.entry);for(const[i,k]of f.steps){keep.add(i+','+k);stop(i,k)}}if(a){path(...a.exit);path(...a.top);stop(...a.exit);stop(...a.top);for(const[i,k]of a.hole){keep.add(i+','+k);stop(i,k)}}}
      if(q.cuts)for(const[i,k]of q.cuts){keep.add(i+','+k);stop(i,k)}
      const glassy=(x,y,z)=>DV.some(([a,b])=>{const n=REG[get(x+a,y,z+b)];return n.kind==='pane'||n.name.endsWith('_stained_glass')});
      const free=(i,k)=>inner(i,k)&&!keep.has(i+','+k)&&!get(X+i,Y+1,Z+k)&&!!get(X+i,Y,Z+k);
      if(spec&&spec.plan){ // furnished by hand: a piece that no longer fits is left out
        const no=new Set(q.stuck);for(const[i,k,l]of spec.plan)if(l.every(([a,b,r])=>inner(i+a,k+b)&&r<H-1&&!no.has((i+a)+','+(k+b))&&!get(X+i+a,Y+r,Z+k+b)&&!!get(X+i+a,Y,Z+k+b)))for(const[a,b,r,key]of l)lay(X+i+a,Y+r,Z+k+b,keyId(key));continue}
      const hall=[0,1,2,3].every(d=>nb(q,d)===c), vault=!spec&&hall&&q.up===c&&!q.g&&!hoard.has(house.get(q));
      if(vault){hoard.add(house.get(q));finds.add('Treasure hoard')}
      const throne=seat.has(q)&&!spec, upper=!q.g, castle=!!m.castle, seed=Math.floor(rnd(X,Y,Z,180)*12);
      const jobs=vault?['gold','gold','chest','gold']:throne?['rack','chest','rack','chest']:hall&&q.g?['table',rnd(X,Y,Z,191)<.3?'hearth':'table','table',rnd(X,Y,Z,192)<.4?'shelf':'table']:(t===7||t===8)&&!castle&&q.g&&rnd(X,Y,Z,193)<.7?['machine','bed','work','table']:castle?(q.g?['store','bed','rack','work']:['bed','chest','shelf','table']):!upper?(q.up===0||rnd(X,3,Z,181)<.75?(q.up===0?['bed','work','kitchen','table']:['bed','work','table','kitchen']):['work','counter','bed','store']):t===7&&rnd(X,Y,Z,193)<.6?(q.g?['machine','bed','work','kitchen']:['machine','desk','bed','shelf']):(t===1||t===5)&&q.y>1&&rnd(X,Y,Z,182)<.55?['desk','desk','shelf','sofa']:q.y>2&&rnd(X,Y,Z,183)<.4?['shelf','store','desk','chest']:['bed','shelf','bath','desk'];
      const trade0=spec?null:JOBS[q.job],WJ=spec?spec.k==='empty'?'library':ROOMKINDS[spec.k].w||'library':q.job,lowest=!byKey.has(q.l+':'+q.x+','+(q.y-1)+','+q.z);if(spec)for(let n=0;n<4;n++)jobs[n]=ROOMKINDS[spec.k].l[n]||'none';if(trade0&&!vault&&!throne){const l=(q.g||lowest)?trade0.down:trade0.up;for(let n=0;n<4;n++)jobs[n]=l[(n+(S<7&&!lowest?seed:0))%4]}
      let slept=false,worked=false;const WB={tavern:f=>B('smoker',{facing:DIRN[f],lit:'false'}),bakery:()=>B('composter',{level:'0'}),smithy:f=>B('blast_furnace',{facing:DIRN[f],lit:'false'}),library:f=>B('lectern',{facing:DIRN[f],has_book:'false',powered:'false'}),shop:()=>KEG,butcher:f=>B('smoker',{facing:DIRN[f],lit:'false'}),tailor:f=>B('loom',{facing:DIRN[f]}),bowyer:()=>B('fletching_table'),mapmaker:()=>B('cartography_table'),mason:f=>B('stonecutter',{facing:DIRN[f]}),healer:()=>B('brewing_stand',{has_bottle_0:'false',has_bottle_1:'false',has_bottle_2:'false'})};WB.school=WB.library;
      const trade=()=>{if(trade0||spec)return WB[WJ];const l=[f=>B('composter',{level:'0'}),f=>B('blast_furnace',{facing:DIRN[f],lit:'false'}),f=>B('smoker',{facing:DIRN[f],lit:'false'}),()=>B('cartography_table'),()=>B('fletching_table'),()=>B('smithing_table'),f=>B('loom',{facing:DIRN[f]}),f=>B('lectern',{facing:DIRN[f],has_book:'false',powered:'false'}),f=>B('stonecutter',{facing:DIRN[f]}),f=>B('grindstone',{face:'floor',facing:DIRN[f]})];return l[Math.floor(rnd(X,5,Z,194)*l.length)%l.length]};
      const order=[0,1,2,3];if(seed&1)order.reverse();let j=0,n=M-1;
      for(const cn of order){
        const hiX=cn===1||cn===2,hiZ=cn>1,dx=hiX?1:3,dz=hiZ?2:0,wx=nb(q,dx)!==c,wz=nb(q,dz)!==c;
        if(!wx&&!wz&&!hall)continue; const d=wx&&(!wz||(seed>>cn)&1)?dx:dz,hi=d&1?hiZ:hiX,back=d,front=opp(d),side=d&1?(hiZ?2:0):(hiX?1:3); // side: towards the corner
        const P=(u,v)=>loc(d,hi?S-2-u:1+u,-(1+v)), can=(u,v)=>free(...P(u,v)), mine=new Set();
        const put=(u,v,r,id)=>{const[i,k]=P(u,v),key=i+','+k;if(r>H-2||!inner(i,k)||(!mine.has(key)&&!free(i,k)))return false;const x=X+i,y=Y+r,z=Z+k;if(get(x,y,z)||(r>1&&(!get(x,y-1,z)&&r!==3)))return false;if(r>1&&cube(id)&&glassy(x,y,z))return false;mine.add(key);lay(x,y,z,id);return true};
        const ch=(u,v,f)=>put(u,v,1,stairs(pal.wood,f)),sl=(u,v,r=1,ty='top')=>put(u,v,r,B(pal.top,{type:ty})),table=(u,v)=>{if(put(u,v,1,B(pal.fence)))put(u,v,2,B(scheme(pal.rug,0)+'_carpet'))},box=(u,v,r=1,f='up')=>put(u,v,r,pal.box==='barrel'?B('barrel',{facing:f,open:'false'}):B(pal.box)),pot=(u,v,r)=>put(u,v,r,B(pick(pal.plant,185+u))),lamp=(u,v,r)=>put(u,v,r,t===1?B('sea_lantern'):t===5?B('pearlescent_froglight',{axis:'y'}):B('lantern',{hanging:'false'}));
        const bed=(u1,v1,u2,v2,f)=>{if(!can(u1,v1)||!can(u2,v2))return false;const b=scheme(pal.bed,1)+'_bed';put(u1,v1,1,B(b,{facing:DIRN[f],part:'head'}));put(u2,v2,1,B(b,{facing:DIRN[f],part:'foot'}));return true};
        let job=jobs[(j++)%4];
        if(job==='bed'){
          if(!(n>1&&bed(0,0,0,1,back))&&!bed(0,0,1,0,side)&&!bed(0,0,0,1,back))job='chest';
          else{if(n>2)bed(1,0,1,1,back);if(box(n>2?2:1,0))lamp(n>2?2:1,0,2)}
        }
        if(job==='bed')slept=true;
        if(job==='work'){const w=trade();if(put(0,0,1,w(front)))worked=true;if(n>1){box(1,0);if(n>2)ch(0,1,back);else pot(1,0,2)}}
        const shopwork=(u,v)=>{if(put(u,v,1,WB[WJ](front)))worked=true},wool=n=>B(['red','blue','yellow','green','white','orange'][Math.floor(rnd(X+n,Y,Z+cn,195)*6)]+'_wool');
        if(job==='oven'){put(0,0,1,B('furnace',{facing:DIRN[front],lit:'false'}));put(0,0,2,B(pal.stone));for(let r=3;r<H-1;r++)put(0,0,r,B(pal.stone));if(n>1){shopwork(1,0);put(0,1,1,B(pal.stone))}if(n>2)box(2,0)}
        else if(job==='sacks'){put(0,0,1,B('hay_block',{axis:'y'}));if(n>1){put(1,0,1,B('hay_block',{axis:'y'}));put(0,0,2,B('hay_block',{axis:'x'}));put(0,1,1,B('crafting_table'))}}
        else if(job==='forge'){shopwork(0,0);for(let r=2;r<H-1;r++)put(0,0,r,B(pal.stone));if(n>1){put(1,0,1,B('cauldron'));put(0,1,1,B(pal.stone))}}
        else if(job==='anvil'){put(0,0,1,B('smithing_table'));if(n>1){put(1,1,1,B('anvil',{facing:DIRN[side]}));box(0,1)}}
        else if(job==='grind'){put(0,0,1,B('grindstone',{face:'floor',facing:DIRN[front]}));if(n>1)put(1,0,1,B('chest',{facing:DIRN[front],type:'single'}))}
        else if(job==='read'){shopwork(n>1?1:0,n>1?1:0);if(n>1){put(0,0,1,B('bookshelf'));put(0,0,2,B('bookshelf'));put(1,0,1,B('bookshelf'))}}
        else if(job==='bench'){for(let u=0;u<n;u++){if(n>1)ch(u,0,front);sl(u,n>1?1:0)}}
        else if(job==='goods'){if(q.job==='shop'&&!worked&&(q.g||lowest)&&rnd(X,cn,Z,196)<.6)shopwork(0,0);else put(0,0,1,wool(0));pot(0,0,2);if(n>1){put(1,0,1,B('bookshelf'));put(0,1,1,wool(1));put(1,0,2,wool(2))}}
        else if(job==='smoke'){shopwork(0,0);if(n>1){put(1,0,1,B('cauldron'));put(0,1,1,B('campfire',{facing:DIRN[front],lit:'true',signal_fire:'false'}))}}
        else if(job==='loom'){shopwork(0,0);if(n>1){put(1,0,1,wool(0));ch(0,1,back)}}
        else if(job==='cloth'){put(0,0,1,wool(1));if(n>1){put(1,0,1,wool(2));put(0,0,2,wool(3));put(0,1,1,B(scheme(pal.rug,1)+'_carpet'))}if(n>2)put(2,0,1,wool(4))}
        else if(job==='bows'){shopwork(0,0);if(n>1){box(1,0);put(1,0,2,B('iron_bars'))}}
        else if(job==='target'){put(0,0,1,B('hay_block',{axis:'y'}));put(0,0,2,B('red_wool'));if(n>2)put(0,2,1,B(pal.fence))}
        else if(job==='maps'){shopwork(0,0);if(n>1){sl(1,0);pot(1,0,2);ch(0,1,back)}}
        else if(job==='saw'){shopwork(0,0);if(n>1){put(1,0,1,B('stone_bricks'));put(0,1,1,B('polished_andesite'))}}
        else if(job==='stones'){const l=['stone_bricks','bricks','polished_andesite','smooth_sandstone','polished_diorite','deepslate_tiles'];for(const[u,v,r]of n>1?[[0,0,1],[1,0,1],[0,1,1],[0,0,2]]:[[0,0,1],[0,0,2]])put(u,v,r,B(l[Math.floor(rnd(X+u,r,Z+v*3+cn,197)*l.length)]))}
        else if(job==='brew'){sl(0,0);if(n>1){shopwork(1,0);put(0,1,1,B('cauldron'))}pot(0,0,2)}
        else if(job==='herbs'){box(0,0);pot(0,0,2);if(n>1){put(1,0,1,B('grass_block'));put(1,0,2,B(PLANTS[2+(cn%4)]));put(0,1,1,B('grass_block'));put(0,1,2,B('fern'))}}
        else if(job==='kitchen'){put(0,0,1,B('furnace',{facing:DIRN[front],lit:'false'}));put(1,0,1,n>1?B('crafting_table'):B(pal.stone));put(2,0,1,B('cauldron'));if(n>1)put(0,1,1,t===1||t===5?B('smooth_quartz'):B('barrel',{facing:'up',open:'false'}));pot(0,1,2)}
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
      if(!spec&&q.g&&!vault&&!(hall&&!castle)&&!throne){ // a villager needs a bed and a place to work on the ground floor
        const wall=(i,k)=>+(i===1||i===S-2)+(k===1||k===S-2),l=[];for(let i=1;i<S-1;i++)for(let k=1;k<S-1;k++)if(free(i,k)&&wall(i,k))l.push([i,k]);l.sort((a,b)=>wall(...b)-wall(...a));
        if(!slept&&!(trade0&&q.up===c))for(const[i,k]of l){const d=DV.findIndex(([a,b])=>free(i+a,k+b)&&wall(i+a,k+b));if(d<0)continue;const b=scheme(pal.bed,1)+'_bed',f=DIRN[opp(d)];lay(X+i,Y+1,Z+k,B(b,{facing:f,part:'head'}));lay(X+i+DV[d][0],Y+1,Z+k+DV[d][1],B(b,{facing:f,part:'foot'}));break}
        if(!worked)for(const[i,k]of l)if(free(i,k)){lay(X+i,Y+1,Z+k,trade()(i===1?1:i===S-2?3:k===1?2:0));worked=true;break}
        if(!worked&&trade0)for(let n=0;n<S*S&&!worked;n++){const i=n%S,k=(n/S)|0;if(!inner(i,k)||keep.has(i+','+k)||kindAt(X+i,Y+1,Z+k)!=='cube')continue;lay(X+i,Y+1,Z+k,trade()(i<M?1:3));worked=true} // no corner left: it takes the place of something else
      }
      if(spec&&spec.k==='enchanting'){ // the table in the middle, bookshelves two blocks away all round
        const no=new Set(q.stuck);if(!no.has(M+','+M)&&!get(X+M,Y+1,Z+M))lay(X+M,Y+1,Z+M,B('enchanting_table'));
        if(S>5){for(let a=-2;a<3;a++)for(let b=-2;b<3;b++)if(Math.max(Math.abs(a),Math.abs(b))===2&&free(M+a,M+b))for(let r=1;r<3;r++)if(!glassy(X+M+a,Y+r,Z+M+b)||r===1)lay(X+M+a,Y+r,Z+M+b,B('bookshelf'))}
        if(S===7){const corner=c=>[1,S-2].includes(c[0])&&[1,S-2].includes(c[1]),shut=q.stuck.map(e=>e.split(',').map(Number)).filter(corner);let n=0;for(let a=-2;a<3;a++)for(let b=-2;b<3;b++)if(Math.max(Math.abs(a),Math.abs(b))===2)for(let r=1;r<3;r++)if(REG[get(X+M+a,Y+r,Z+M+b)].name==='bookshelf')n++;
          for(let e=1;e<S-1&&n<15;e++)for(const[i,k]of[[e,1],[S-2,e],[e,S-2],[1,e]])if(n<15&&e!==M&&!no.has(i+','+k)&&!get(X+i,Y+1,Z+k)&&get(X+i,Y,Z+k)&&!shut.some(c=>Math.abs(c[0]-i)+Math.abs(c[1]-k)<2))for(let r=1;r<3;r++)if(!get(X+i,Y+r,Z+k)){lay(X+i,Y+r,Z+k,B('bookshelf'));n++}} // a narrow room: closer to the doors, never in front of them
        if(S<7)for(const[i,k]of[[1,1],[S-2,1],[1,S-2],[S-2,S-2]])if(free(i,k))lay(X+i,Y+1,Z+k,B('bookshelf'))}
      if(throne){ // a throne in the middle of the great keep
        finds.add('Throne room');
      }else if(hall&&q.g&&!castle)finds.add('Great hall');
      if(S>5&&!castle&&t!==1&&!(spec&&(spec.k==='empty'||spec.k==='enchanting'))||throne){const r1=S>7||hall?2:1,cl=castle?'red':scheme(pal.rug,0);for(let i=-r1;i<=r1;i++)for(let k=-r1;k<=r1;k++){const x=X+M+i,z=Z+M+k;if(inner(M+i,M+k)&&!get(x,Y+1,z)&&cube(get(x,Y,z)))lay(x,Y+1,z,B((Math.max(Math.abs(i),Math.abs(k))===r1&&r1>1?scheme(pal.rug,1):cl)+'_carpet'))}}
      if(throne){const x=X+M,z=Z+M;for(const[i,k,id]of[[0,0,stairs('quartz',0)],[-1,0,B('gold_block')],[1,0,B('gold_block')],[0,-1,B('red_wool')]])lay(x+i,Y+1,z+k,id);lay(x,Y+2,z-1,B('red_wool'));for(const i of[-1,1])lay(x+i,Y+2,z,B('lantern',{hanging:'false'}))}
    }
    for(const[q,f,k,l]of edge){q.furn=f;q.stuck=k;q.look=l}
  }
