/* ---------- 22. Your own land ---------- */
$('sland').onclick=()=>$('file').click();
async function readLand(f){ // starts a new town on a piece of the player's world
  $('load').textContent='Reading your land…';$('load').hidden=false;
  try{
    const s=await readSchematic(new Uint8Array(await f.arrayBuffer())),W=landOf(s),m=landMaps(W),fresh=!!$('setup').dataset.first&&$('setup').open;
    if(fresh){undo=[];redo=[];setVersion(+$('sver').value);setTheme(setupTheme)}else mark();
    town=newTown();town.world=W;town.height=new Map(m.height);town.paths=new Map(m.paths);if($('setup').open)$('setup').close();
    const hi=W.h.reduce((a,b)=>Math.max(a,b),0);Object.assign(view,{t:.7,p:.65,d:Math.max(70,Math.min(620,Math.max(W.w,W.l)*1.25)),x:0,y:Math.min(30,hi/2),z:0});quiet=true;refresh();quiet=false;$('nm').value=f.name.replace(/\.\w+$/,'').slice(0,40)||'my town';
    const n=[`Your land is ready: ${W.w} by ${W.l} blocks.`];if(W.cut)n.push('Only the middle fits on the map.');if(W.low)n.push('The deepest valleys are shown shallower.');if(W.trees>W.w*W.l*.02)n.push('Trees and buildings on it are not shown.');notice(n.join(' '));noteStay(n.join(' '));
  }catch(e){const t=e.message==='noland'?'There is no land in that file, only air or buildings.':e.message==='big'?'That schematic is too big to open. Copy a smaller piece.':'That file could not be read. Use a .schem, .schematic or .litematic file.';if($('setup').open)$('setup').close();notice(t);noteStay(t)}
  $('load').hidden=true;
}
function noteStay(t){clearTimeout(noteT);$('hint').textContent=t;noteT=setTimeout(()=>$('hint').textContent=HINT[tool],12000)}
function landText(){
  const W=town.world,h=$('landhelp');$('landname').textContent=W?'Include the land you changed':'Include land, water and paths';$('landsay').textContent=W?'Land you left alone is never written':'Hills, lakes and what lies under the houses';h.hidden=!W;if(!W)return;
  const c=cropLand(G),d=c?.digs.length||0,p=[W.at?'To put it back in the same place: //schem load '+fname()+', then //paste -a -o -s':'This file does not say where it came from, so stand where you copied it and use //paste -a -s'];
  if(d)p.push(`${num1(d)} blocks of earth are in the way. They arrive as slime blocks. Clear them with: //replace slime_block air`);if(c?.min)p.push(`In Litematica, set the placement to ${c.min.join(', ')}.`);h.replaceChildren(...p.map(t=>{const e=document.createElement('span');e.textContent=t+(/[.]$/.test(t)?'':'.');e.style.display='block';return e}));
}
