/* ---------- A datapack that builds the town in the world ----------
   The town is cut into squares of land. Each square is loaded, built from the bottom up, and let go again: first
   everything that stands by itself, then water, then what hangs on something, and last what moves.              */
const PACKS=[[5141,[129,0],9999],[4671,[94,1],9999],[4189,[61,0],70],[3700,[26,0],44],[3465,[15,0],44],[3337,[12,0],14],[2975,[9,0],14],[2586,[6,0],14]]; // data version, its number for packs, and the last one that still reads them
const PACKSQ=48, PACKSTEP=240, AIRID=65535;
const packTurn=b=>{const k=b.kind,n=b.name;if(k==='water'||k==='lava')return 2;if(['door','bed','ladder','button','lever','lantern','carpet','plant','rail','sign','vine','wire','bell','lily_pad','sugar_cane','crop','kelp','cactus','bamboo','relay','torch'].includes(k))return 3;if(k==='piston'||n==='observer')return 4;return 1};
const packName=s=>{const n=String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9_]+/g,'_').replace(/^_+|_+$/g,'').slice(0,24).replace(/_+$/,'');return n&&n!=='minecraft'?n:'my_town'};
// air that has to be cleared: inside the houses, and wherever the player's own land was dug away
function packAir(c,g){
  const {w,h,l,data}=c,out=new Uint16Array(data);if(c.digs){for(const i of c.digs)if(!out[i])out[i]=AIRID}
  for(let z=0;z<l;z++)for(let x=0;x<w;x++){let lo=-1,hi=-1;for(let y=0;y<h;y++){if(!data[x+w*(z+l*y)])continue;const e=g.ents[g.own[x+c.x+DX*(z+c.z+DZ*(y+c.y))]];if(e&&e.ground)continue;if(lo<0)lo=y;hi=y}
    if(lo<0)continue;lo=Math.max(0,Math.min(lo,g.ht(x+c.x-P,z+c.z-P)-c.dy));for(let y=lo;y<=hi;y++){const i=x+w*(z+l*y);if(!out[i])out[i]=AIRID}}
  return out;
}
// the fewest boxes that hold every block of one square, in the order they have to be placed
function packBoxes(data,w,h,l,x0,z0,x1,z1,done){
  const turns=[[],[],[],[],[]],at=(x,y,z)=>x+w*(z+l*y);
  for(let y=0;y<h;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
    const i=at(x,y,z),v=data[i];if(!v||done[i])continue;if(v!==AIRID&&REG[v].kind==='sign'){done[i]=1;continue}
    let a=x,b=z,c=y;while(a<x1&&data[at(a+1,y,z)]===v&&!done[at(a+1,y,z)])a++;
    more:while(b<z1){for(let q=x;q<=a;q++){const j=at(q,y,b+1);if(data[j]!==v||done[j])break more}b++}
    const t=v===AIRID?0:packTurn(REG[v]),tall=t<2?y+11:y;up:while(c<h-1&&c<tall){for(let r=z;r<=b;r++)for(let q=x;q<=a;q++){const j=at(q,c+1,r);if(data[j]!==v||done[j])break up}c++}
    for(let e=y;e<=c;e++)for(let r=z;r<=b;r++)for(let q=x;q<=a;q++)done[at(q,e,r)]=1;turns[t].push([x,y,z,a,c,b,v]);
  }
  return turns;
}
const packText=(v,s)=>v>=4325?JSON.stringify(s):"'"+JSON.stringify({text:s}).replace(/\\/g,'\\\\').replace(/'/g,"\\'")+"'";
function packSign(v,t){const l=t.length>2?[0,1,2,3].map(i=>t[i]||''):['',t[0]||'',t[1]||'',''];return v<3463?'{'+l.map((s,i)=>'Text'+(i+1)+':'+packText(v,s)).join(',')+'}':'{front_text:{messages:['+l.map(s=>packText(v,s)).join(',')+']}}'}
function packFiles(c,g,title,dv){ // every file of the pack, as text
  const spec=PACKS.find(p=>p[0]<=dv)||PACKS.at(-1),[major,minor]=spec[1],T=packName(title),FN=major>=45?'function':'functions',strict=dv>=4325?' strict':'',O='gablewick',K='#'+T+'.',files=new Map(),fn=(n,l)=>files.set(`data/${T}/${FN}/${n}.mcfunction`,l.join('\n')+'\n'),run=n=>`function ${T}:${n}`;
  const {w,h,l}=c,fixed=c.min||null,off=fixed||[2,c.dy,2],X=v=>fixed?String(v+off[0]):'~'+(v+off[0]||''),Y=v=>fixed?String(v+off[1]):'~'+(v+off[1]||''),Z=v=>fixed?String(v+off[2]):'~'+(v+off[2]||''),pos=(x,y,z)=>X(x)+' '+Y(y)+' '+Z(z);
  const MARK=`@e[type=armor_stand,tag=${O}_${T},limit=1]`,name=v=>v===AIRID?'air':REG[v].key.slice(10);
  const say=(parts,who='@a')=>`tellraw ${who} `+JSON.stringify([{text:'[Gablewick] ',color:'gold'},...parts.map(p=>typeof p==='string'?{text:p,color:'white'}:{text:'['+p[0]+']',color:p[2]||'green',...(dv>=4325?{click_event:{action:'run_command',command:'/'+run(p[1])}}:{clickEvent:{action:'run_command',value:'/'+run(p[1])}})})]);
  const data=packAir(c,g),done=new Uint8Array(data.length),steps=[],squares=[];let count=0;
  for(let z0=0;z0<l;z0+=PACKSQ)for(let x0=0;x0<w;x0+=PACKSQ){
    const x1=Math.min(w,x0+PACKSQ)-1,z1=Math.min(l,z0+PACKSQ)-1,cmd=[];packBoxes(data,w,h,l,x0,z0,x1,z1,done).forEach((boxes,t)=>{
      boxes.sort((a,b)=>a[1]-b[1]);const lines=boxes.map(([x,y,z,a,b,d,v])=>x===a&&y===b&&z===d?`setblock ${pos(x,y,z)} ${name(v)}${strict}`:`fill ${pos(x,y,z)} ${pos(a,b,d)} ${name(v)}${strict}`);
      if(t===3)for(const s of c.signs||[])if(s.x>=x0&&s.x<=x1&&s.z>=z0&&s.z<=z1)lines.push(`setblock ${pos(s.x,s.y,s.z)} ${name(c.data[s.x+w*(s.z+l*s.y)])}${packSign(dv,s.t)}${strict}`);cmd.push(...lines)});
    if(!cmd.length)continue;count+=cmd.length;const area=`${X(x0)} ${Z(z0)} ${X(x1)} ${Z(z1)}`;squares.push(area);
    // wait until the game has loaded this square; a look at a block that is not loaded fails
    const look=[],row=(a,b)=>{const o=[];for(let i=a;i<b;i+=16)o.push(i);o.push(b);return o};for(const a of row(x0,x1))for(const b of row(z0,z1))look.push(`execute unless block ${X(a)} ${fixed?String(Math.max(0,off[1])):'~'} ${Z(b)} structure_void run scoreboard players add ${K}ok ${O} 1`);
    steps.push([`forceload add ${area}`,`scoreboard players set ${K}ok ${O} 0`,...look,`execute unless score ${K}ok ${O} matches ${look.length} run scoreboard players remove ${K}at ${O} 1`]);
    for(let i=0;i<cmd.length;i+=PACKSTEP)steps.push(cmd.slice(i,i+PACKSTEP));steps.push([`forceload remove ${area}`,...(fixed?[]:['forceload add ~ ~'])]);
  }
  const N=steps.length;steps.forEach((s,i)=>fn('step/'+(i+1),s));
  const PER=50;for(let i=0;i<N;i+=PER)fn('part/'+i/PER,steps.slice(i,i+PER).map((_,k)=>`execute if score ${K}now ${O} matches ${i+k+1} run ${run('step/'+(i+k+1))}`));
  const parts=Math.ceil(N/PER),every=[[1,1],[2,4],[3,12]],bar=T+':progress',quiet=n=>`bossbar remove ${bar}`;
  fn('load',[`scoreboard objectives add ${O} dummy`,`execute unless score ${K}go ${O} matches 0..9 run scoreboard players set ${K}go ${O} 0`,`execute unless score ${K}speed ${O} matches 1..3 run scoreboard players set ${K}speed ${O} 2`,
    say([title+' is ready. '+(fixed?'It goes back to the place it was copied from. ':'Stand where you want it, then press '),['Start','start']])]);
  fn('start',[`execute if score ${K}go ${O} matches 1..2 run `+say(['It is being built already. ',['Pause','pause'],' ',['Stop','stop','red']],'@s'),`execute if score ${K}go ${O} matches 0 run ${run('mark')}`]);
  const edge=[];if(!fixed)for(const[a,b,n]of[[0,0,w],[0,l,w]])for(let i=0,s=Math.max(2,Math.ceil(n/40));i<=n;i+=s)edge.push([a+i,b]);if(!fixed)for(const[a,b,n]of[[0,0,l],[w,0,l]])for(let i=0,s=Math.max(2,Math.ceil(n/40));i<=n;i+=s)edge.push([a,b+i]);
  fn('mark',[...(fixed?[]:[`kill ${MARK}`,`execute align xyz run summon armor_stand ~ ~ ~ {Marker:1b,Invisible:1b,NoGravity:1b,Invulnerable:1b,Tags:["${O}_${T}"]}`,`execute at ${MARK} run forceload add ~ ~`,`scoreboard players set ${K}edge ${O} 90`,`schedule function ${T}:edge 1t`]),
    say([`${title} takes ${w} by ${l} blocks and is ${h} high. ${fixed?`It goes to ${off.join(' ')}.`:'The sparks show where: it starts beside you, towards the south-east.'} What stands there now is replaced, so copy your world first. `,['Build it','build'],' ',['Cancel','stop','red']])]);
  if(!fixed){fn('edge',[`scoreboard players remove ${K}edge ${O} 1`,`execute if score ${K}go ${O} matches 0 if score ${K}edge ${O} matches 1.. at ${MARK} run ${run('sparks')}`,`execute if score ${K}go ${O} matches 0 if score ${K}edge ${O} matches 1.. run schedule function ${T}:edge 10t`]);fn('sparks',edge.map(([a,b])=>`particle end_rod ${X(a)} ~1.5 ${Z(b)} 0 0.6 0 0 3 force`))}
  fn('build',fixed?[`execute if score ${K}go ${O} matches 0 run ${run('begin')}`]:[`execute if score ${K}go ${O} matches 0 unless entity ${MARK} run `+say(['Stand where you want it, then press ',['Start','start']],'@s'),`execute if score ${K}go ${O} matches 0 if entity ${MARK} run ${run('begin')}`]);
  const showBar=[`bossbar add ${bar} ${JSON.stringify(title)}`,`bossbar set ${bar} color green`,`bossbar set ${bar} max ${N}`,`bossbar set ${bar} value 0`,`bossbar set ${bar} players @a`];
  fn('begin',[`scoreboard players set ${K}at ${O} 0`,`scoreboard players set ${K}go ${O} 1`,...showBar,say(['Building. ',['Pause','pause'],' ',['Faster','faster'],' ',['Slower','slower'],' ',['Stop','stop','red']]),`schedule function ${T}:loop 1t`]);
  fn('loop',[`execute if score ${K}go ${O} matches 1 ${fixed?'in overworld ':`at ${MARK} `}run ${run('next')}`,...every.map(([s,t])=>`execute if score ${K}go ${O} matches 1 if score ${K}speed ${O} matches ${s} run schedule function ${T}:loop ${t}t`)]);
  fn('next',[`scoreboard players add ${K}at ${O} 1`,`scoreboard players operation ${K}now ${O} = ${K}at ${O}`,...Array.from({length:parts},(_,i)=>`execute if score ${K}now ${O} matches ${i*PER+1}..${Math.min(N,i*PER+PER)} run ${run('part/'+i)}`),`execute store result bossbar ${bar} value run scoreboard players get ${K}at ${O}`,`bossbar set ${bar} players @a`,`execute if score ${K}now ${O} matches ${N+1}.. run ${run('done')}`]);
  fn('pause',[`execute if score ${K}go ${O} matches 1 run `+say(['Paused. ',['Go on','go'],' ',['Stop','stop','red']]),`execute if score ${K}go ${O} matches 1 run scoreboard players set ${K}go ${O} 2`]);
  fn('go',[`execute if score ${K}go ${O} matches 2 run schedule function ${T}:loop 1t`,`execute if score ${K}go ${O} matches 2 run scoreboard players set ${K}go ${O} 1`]);
  fn('faster',[`execute if score ${K}speed ${O} matches 2.. run scoreboard players remove ${K}speed ${O} 1`]);fn('slower',[`execute if score ${K}speed ${O} matches ..2 run scoreboard players add ${K}speed ${O} 1`]);
  const letGo=[...(fixed?squares.map(a=>'execute in overworld run forceload remove '+a):squares.map(a=>`execute at ${MARK} run forceload remove ${a}`).concat([`execute at ${MARK} run forceload remove ~ ~`,`kill ${MARK}`])),`scoreboard players set ${K}go ${O} 0`,quiet()];
  fn('done',[say([title+' is finished.']),...letGo]);fn('stop',[say(['Stopped. What is built stays. ',['Start again','start']]),...letGo]);
  const desc=title+', built with Gablewick',max=spec[2];files.set('pack.mcmeta',JSON.stringify({pack:major>=82?{description:desc,min_format:[major,minor],max_format:max}:{pack_format:major,description:desc,...(major>=15?{supported_formats:{min_inclusive:major,max_inclusive:max},min_format:major,max_format:max}:{})}},null,1)+'\n');
  files.set(`data/minecraft/tags/${FN}/load.json`,JSON.stringify({values:[T+':load']})+'\n');
  const V=VERSIONS.find(v=>v.dv<=dv).n.split(' ')[0];files.set('How to use.txt',[title+' - a town that builds itself, made with Gablewick for Minecraft '+V,'','1. Make a copy of your world. The town replaces whatever stands in its place.','2. Put this zip file, as it is, into the datapacks folder of the world: saves/<world>/datapacks','3. Open the world with cheats allowed, or type /reload if it is open already.',fixed?'4. Press Start in the chat. The town goes back to the place the land was copied from.':'4. Stand where the town should begin and press Start in the chat, or type /'+run('start'),'5. Press Build it.','','To take the datapack away afterwards, delete the zip file. The town stays.',''].join('\r\n'));
  return{files,steps:N,commands:count,slug:T,area:[w,h,l]};
}
const packSeconds=p=>Math.round(p.steps*.2);
async function deflate(u){return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer())}
async function toDatapack(c,g,title,dv=DATAV){const p=packFiles(c,g,title,dv),out=[];for(const[name,text]of p.files){const data=new TextEncoder().encode(text);out.push({name,data,small:data.length>300?await deflate(data):null})}return{...p,data:new Uint8Array(await zip(out).arrayBuffer())}}
