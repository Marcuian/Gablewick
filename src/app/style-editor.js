/* ---------- 21. Your own styles ---------- */
const OWNKEY='gablewick-styles', ownTile=(kind,v,ax=2)=>{const n=blockOfPart(kind,v);return TI[n]!==undefined?TI[n]:tileFor(REG[B(n,/_log$|_stem$|pillar$/.test(n)?{axis:'y'}:{})],ax)};
const tint=i=>{const t=TILES[i];let r=0,g=0,b=0;for(let k=0;k<1024;k+=4){r+=t[k];g+=t[k+1];b+=t[k+2]}return`rgb(${r>>8},${g>>8},${b>>8})`};
const roofPart=s=>s.look==='modern'?['cube',s.top]:s.look==='desert'?['cube',s.dome]:s.look==='cyber'?['glow',s.neon]:s.look==='steam'?['cube',s.metal]:['family',s.roof];
function ownColours(){STYLES.forEach((s,i)=>{if(i>=OWN0&&s?.mine)s.css=[tint(ownTile(...roofPart(s))),tint(ownTile('cube',s.wall))]})}
function keepOwn(){ownColours();try{localStorage.setItem(OWNKEY,JSON.stringify(STYLES.slice(OWN0).filter(s=>s?.mine).map(s=>s.mine)))}catch{}}
function usedOwn(){const used=new Set(town.cells.values());if(paint>=OWN0)used.add(paint);return[...used].filter(i=>i>=OWN0&&STYLES[i]?.mine).map(i=>[i,STYLES[i].mine])}
try{for(const d of JSON.parse(localStorage.getItem(OWNKEY))||[])addOwn(d)}catch{}
ownColours();
const ed={at:0,like:1,parts:{},slot:'wall'};
const edStyle=()=>ownStyle({like:ed.like,name:$('ownname').value,parts:ed.parts});
function drawOwn(){ // the front of a small house, drawn with the chosen blocks
  const s=edStyle(),c=$('ownpic'),d=c.getContext('2d'),u=24,W=11,H=11;c.width=W*u;c.height=H*u;d.imageSmoothingEnabled=false;d.fillStyle='#bfdfe2';d.fillRect(0,0,c.width,c.height);
  const put=(x,y,i,w=1,h=1,k=0)=>{d.save();d.beginPath();d.rect(x*u,(H-y-h)*u,w*u,h*u);d.clip();for(let a=0;a<w;a++)for(let b=0;b<Math.ceil(h);b++)d.drawImage(tileOf(i),(x+a)*u,(H-y-b-1)*u,u,u);if(k){d.fillStyle=`rgba(0,0,0,${k})`;d.fillRect(x*u,(H-y-h)*u,w*u,h*u)}d.restore()},t=(kind,v)=>ownTile(kind,v);
  put(0,0,TI.grass_side,W,1);const wall=t('cube',s.wall),frame=t('beam',s.frame||s.wall),base=t('cube',s.base[0][1]),trim=t('family',s.trim),second=s.accent?t('cube',s.accent):s.panel?t('cube',s.panel):s.band?t('cube',s.band):s.metal?t('cube',s.metal):0,glass=TI.glass_pane,x0=2,w=7;
  for(let y=1;y<8;y++)for(let x=x0;x<x0+w;x++){const edge=x===x0||x===x0+w-1,mid=x===x0+3;let i=y<4?base:wall;if(edge&&(s.look!=='modern'))i=frame;if(second&&!edge&&(s.look==='desert'?y===7:s.look==='steam'?y===4:x===x0+3&&y>4))i=second;if(!edge&&!mid&&(y===2||y===3||y===5||y===6)&&(x===x0+1||x===x0+5))i=glass;put(x,y,i)}
  put(x0+3,1,TI[s.door+'_door']??TI.spruce_door,1,2);put(x0-1,4,trim,w+2,.5,.12);
  if(s.neon){put(x0,4,t('glow',s.neon),w,.5);put(x0-1,4,t('glow',s.neon2),1,3)}
  if(s.look==='modern'||s.look==='cyber'){put(x0-1,8,trim,w+2,.5);put(x0,8.5,t('cube',s.top||s.wall),w,.3)}
  else if(s.look==='desert'){put(x0,8,trim,w,.6);put(x0+2,8.5,t('cube',s.dome),3,1);put(x0+3,9.4,t('cube',s.dome),1,.4)}
  else{const r=t('family',s.look==='steam'?s.trim:s.roof);for(let k=0;k<2;k++){put(x0-1+k*2,8+k,r,w+2-k*4,1);put(x0-1+k*2,8+k,trim,1,1,.1);put(x0+w-k*2,8+k,trim,1,1,.1)}}
}
const niceOf=(kind,v)=>nice(kind==='family'?FULL[v]:kind==='door'?v+'_door':kind==='glow'?v:v);
const tileButton=(kind,v)=>{const b=document.createElement('button'),c=document.createElement('canvas');b.type='button';c.width=c.height=16;c.getContext('2d').drawImage(tileOf(ownTile(kind,v)),0,0);b.append(c);b.title=niceOf(kind,v);b.setAttribute('aria-label',b.title);return b};
function showOwn(){
  const s=STYLES[ed.like],parts=partsOf(s);if(!parts.some(p=>p[0]===ed.slot))ed.slot='wall';for(const[k,,l]of parts)if(!OWNLIST[l].includes(ed.parts[k]))ed.parts[k]=ownDef(ed.like,'').parts[k];
  $('ownparts').replaceChildren(...parts.map(([k,n,l])=>{const b=tileButton(l,ed.parts[k]),t=document.createElement('span'),m=document.createElement('small');t.textContent=n;m.textContent=niceOf(l,ed.parts[k]);t.append(m);b.append(t);b.setAttribute('role','radio');b.setAttribute('aria-checked',k===ed.slot);b.onclick=()=>{ed.slot=k;showOwn()};return b}));
  const[,n,l]=parts.find(p=>p[0]===ed.slot);$('ownfor').textContent='Blocks for '+n.toLowerCase();
  $('ownblocks').replaceChildren(...OWNLIST[l].map(v=>{const b=tileButton(l,v);b.setAttribute('role','radio');b.setAttribute('aria-checked',v===ed.parts[ed.slot]);b.onclick=()=>{ed.parts[ed.slot]=v;showOwn()};return b}));
  $('ownlike').value=ed.like;$('owndel').hidden=!ed.at;$('ownsave').textContent=ed.at?'Save changes':'Save style';$('owntitle').textContent=ed.at?'Change your style':'New style';
  const use=ed.at?[...town.cells.values()].filter(v=>v===ed.at).length:0;$('ownmsg').textContent=use?`${many(use,'room')} in this town will change too.`:'';drawOwn();
}
function openStyle(){
  const s=STYLES[paint];if(s?.mine){ed.at=paint;ed.like=s.mine.like;ed.parts={...s.mine.parts};$('ownname').value=s.name}else{ed.at=0;ed.like=canCopy(s)?paint:STYLES.findIndex(q=>canCopy(q)&&q.t===theme);ed.parts={...ownDef(ed.like,'').parts};$('ownname').value='My '+STYLES[ed.like].name.toLowerCase()}
  $('owncode').value='';showOwn();$('styledlg').showModal();
}
$('ownlike').replaceChildren(...THEMES.map((n,t)=>{const g=document.createElement('optgroup');g.label=n;STYLES.forEach((s,i)=>{if(s?.t===t&&canCopy(s))g.append(new Option(s.name,i))});return g}));
$('ownlike').onchange=()=>{const old=partsOf(STYLES[ed.like]),was=ownDef(ed.like,'').parts;ed.like=+$('ownlike').value;const next={...ownDef(ed.like,'').parts};for(const[k]of old)if(k in next&&ed.parts[k]!==was[k])next[k]=ed.parts[k];ed.parts=next;showOwn()}; // what was picked by hand is kept
$('ownsave').onclick=()=>{const d=ownDef(ed.like,$('ownname').value,ed.parts),i=addOwn(d,ed.at);if(!i){$('ownmsg').textContent='There is no room for more styles. Delete one first.';return}keepOwn();setTheme(STYLES[i].t);paint=i;$('styledlg').close();if(ed.at&&[...town.cells.values()].includes(i)){quiet=true;rebuild(true);quiet=false}strip();ui();store();if(tool!=='build'&&tool!=='paint'&&tool!=='landmark')setTool('build');notice(`“${STYLES[i].name}” is ready. The next piece uses it.`)};
$('owndel').onclick=()=>{const i=ed.at;if([...town.cells.values()].includes(i)){$('ownmsg').textContent='This town still uses it. Paint those rooms in another style first.';return}delete STYLES[i];keepOwn();paint=STYLES.findIndex(q=>q&&q.t===theme);$('styledlg').close();strip();ui();store();notice('Style deleted.')};
$('ownclose').onclick=()=>$('styledlg').close();
$('owncopy').onclick=async()=>{const c=ownCode(ownDef(ed.like,$('ownname').value,ed.parts));$('owncode').value=c;$('owncode').select();try{await navigator.clipboard.writeText(c);$('ownmsg').textContent='Copied. Send it to a friend, who can paste it here.'}catch{$('ownmsg').textContent='Copy the line below and send it to a friend.'}};
$('owncode').oninput=()=>{const t=$('owncode').value;if(!t.trim())return;const d=readCode(t);if(!d){$('ownmsg').textContent='That is not a Gablewick style.';return}ed.at=0;ed.like=d.like;ed.parts={...d.parts};$('ownname').value=d.name;showOwn();$('ownmsg').textContent='Style read. Press Save style to keep it.'};
