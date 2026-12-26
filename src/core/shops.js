  // ---- shops: a sign beside the door, a bracket with something on it, and goods on the step
  function shopFronts(){
    const seen=new Set(),kinds=new Map(),free=i=>!i||['plant','button'].includes(REG[i].kind)||REG[i].name.endsWith('_leaves');
    const hangs=new Set();for(const g of groups){const l=g.filter(q=>q.job&&q.g);if(l.length)hangs.add((l.find(q=>[0,1,2,3].some(d=>doors.has(q.o*4+d)||forced.has(q.o*4+d)))||l[0]).key)}
    for(const q of rooms){
      if(!q.job||!JOBS[q.job]||!q.g)continue;const {M,S,Y,H,o,m}=q,wood=SIGNWOOD[m.t],J=JOBS[q.job];
      const ds=[2,1,0,3].filter(d=>doors.has(o*4+d)||forced.has(o*4+d));let hung=!hangs.has(q.key);
      for(const d of ds.length?ds:[2,1,0,3].filter(d=>nb(q,d)===0)){
        const D=forced.has(o*4+d)?forced.get(o*4+d):ds.length?M:-9,look=(a,r)=>{const[x,z]=at(q,d,a,1),[bx,bz]=at(q,d,a,0);return inWorld(x,z)&&!cellAt(x,Y+r,z)&&!wet(x,z)&&free(get(x,Y+r,z))&&cube(get(bx,Y+r,bz))&&isOp(get(bx,Y+r,bz))?[x,z]:null};
        // the sign: next to the door, at eye level
        let p=null,r=2;if(D<0){for(const a of[M,M-1,M+1])for(const e of[2,1,3])if(!p){p=look(a,e);r=e}}else for(const[a,e]of[[D-1,2],[D+1,2],[D-1,3],[D+1,3],[D-2,2],[D+2,2],[D,3],[D,4]])if(!p&&a>=0&&a<S&&e<H){p=look(a,e);r=e}
        if(!p)continue;over(p[0],Y+r,p[1],B(wood+'_wall_sign',{facing:DIRN[d]}),o);if(hung)continue;hung=true;kinds.set(q.job,q);
        // the bracket, over the head of anyone who walks past
        const icon=B(...(J.icon==='barrel'?['barrel',{facing:DIRN[d],open:'false'}]:J.icon==='hay_block'?['hay_block',{axis:d&1?'x':'z'}]:J.icon==='furnace'?['furnace',{facing:DIRN[d],lit:'false'}]:[J.icon]));
        for(const a of D<0?[1,S-2]:[D+2,D-2,S-1,0]){if(a<0||a>=S)continue;const[bx,bz]=at(q,d,a,0),[x1,z1]=at(q,d,a,1),[x2,z2]=at(q,d,a,2),y=Y+Math.min(4,H-1);
          if(standAt(x2,z2)>y-3||!isOp(get(bx,y,bz))||[[x1,y,z1],[x2,y,z2],[x2,y-1,z2]].some(([x,e,z])=>!inWorld(x,z)||cellAt(x,e,z)||get(x,e,z)&&!free(get(x,e,z))))continue;
          const F=B(m.t===1||m.t===5||m.t===7?'iron_bars':'dark_oak_fence');over(x1,y,z1,F,o);over(x2,y,z2,F,o);over(x2,y-1,z2,icon,o);break}
        // goods beside the door, where there is level ground
        if(D>=0)for(const a of[D-2,D+2]){if(a<0||a>=S)continue;const[x,z]=at(q,d,a,1);if(get(x,Y,z)||cellAt(x,Y,z)||standAt(x,z)!==Y||town.paths.has(x+','+z)||wet(x,z))continue;
          const g={tavern:KEG,bakery:B('hay_block',{axis:'y'}),smithy:a<D?B('anvil',{facing:DIRN[cw(d)]}):KEG,library:B('bookshelf'),shop:KEG,butcher:KEG,tailor:B(['red_wool','blue_wool','yellow_wool'][a%3]),bowyer:B('hay_block',{axis:'y'}),mapmaker:KEG,mason:B('stone_bricks'),healer:LEAF(),school:B('bookshelf')}[q.job];over(x,Y,z,g,o);if(g===KEG&&rnd(x,Y,z,641)<.7)over(x,Y+1,z,B('potted_dandelion'),o)}
      }
      // three trades side by side make a street of shops
      if(!seen.has(q.key)){seen.add(q.key);const near=new Set([q.job]);for(const e of byKey.values()){const j=town.jobs.get(e.key);if(j&&Math.max(e.X-(q.X+q.S),q.X-(e.X+e.S),e.Z-(q.Z+q.S),q.Z-(e.Z+e.S))<14)near.add(j)}if(near.size>=5)finds.add('Market quarter')}
    }
  }
