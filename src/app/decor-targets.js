function decorTarget(hit){
  const k=variant.decor; if(!hit)return null; const base={t:'deco',k,s:size,r:turn};
  if(hit.ground){if(k==='ivy')return{why:'Ivy needs a wall. Click the side of a building.'};if(k==='boat'&&!G.wet(hit.x,hit.z))return{why:'Boats go on water. Paint some with Terrain or Path first.'};const y=G.standAt(hit.x,hit.z);return{item:{...base,g:1,x:hit.x,y,z:hit.z},box:[hit.x,y,hit.z,1,2,1]}}
  const q=hit.ent,f=q.cell?faceOf(q,hit.h):-1;
  if(q.cell&&f<4&&f>=0&&WALLY[k]){const a=Math.max(0,Math.min(q.S-1,Math.floor(f&1?hit.h[2]-q.Z:hit.h[0]-q.X))),[x,z]=G.at(q,f,a,1),y=Math.max(q.Y+1,Math.min(q.Y+q.H-1,Math.floor(hit.h[1])));if(G.cellAt(x,y,z))return null;return{item:{...base,x,y,z,wall:f},box:[x,y,z,1,1,1]}}
  if(hit.ax===1&&hit.sgn>0&&k!=='ivy'&&k!=='boat'){const[x,y,z]=hit.p;return G.cellAt(x,y+1,z)?null:{item:{...base,x,y:y+1,z},box:[x,y+1,z,1,2,1]}}
  return{why:k==='ivy'?'Ivy needs a wall.':k==='boat'?'Boats go on water.':'Place this on the ground, a deck or a flat roof.'};
}
