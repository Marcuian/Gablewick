  // ---- blocks set by hand come last, and stay whatever is built round them
  const byHand=[];
  function handmade(){
    if(!town.edits||!town.edits.size)return;const HO=idOf('byhand',{key:'byhand',hand:true});
    for(const[k,v]of town.edits){const a=k.split(','),x=+a[0],y=+a[1],z=+a[2];if(!inR(x,z)||!inb(x,y,z))continue;
      const i=ix(x,y,z),was=own[i],mine=o=>o!==NONE&&ents[o]&&!ents[o].ground&&!ents[o].hand;let o=mine(was)?was:0; // it belongs to the house or bridge it is part of, or touches
      if(!o)for(const[p,q,r]of[[0,-1,0],[0,0,-1],[1,0,0],[0,0,1],[-1,0,0],[0,1,0]])if(inb(x+p,y+q,z+r)){const j=ix(x+p,y+q,z+r);if(vox[j]&&mine(own[j])){o=own[j];break}}
      if(was===NONE)touched.push(i);vox[i]=keyId(v);own[i]=o||HO;byHand.push(i,vox[i])}
  }
