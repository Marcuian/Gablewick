  // ---- more surprises
  function farApart(q,r){for(const e of byKey.values())if(!(e===q||e.l===q.l&&e.x===q.x&&e.z===q.z||Math.max(e.X-(q.X+q.S),q.X-(e.X+e.S),e.Z-(q.Z+q.S),q.Z-(e.Z+e.S))>=r))return false;return true}
  function room(q,dx,dy,dz){return byKey.get(q.l+':'+(q.x+dx)+','+(q.y+dy)+','+(q.z+dz))}
  function sails(q,d){ // a mill on a hilltop
    const {M,Y,H,S,m,o}=q,[hx,hz]=at(q,d,M,2),cy=Y+H-2,R=Math.min(S+1,cy-ht(hx,hz)-3);if(R<3)return false;
    const tech=m.t===1||m.t===5,arm=m.t===1?B('white_concrete'):m.t===5?neon(m.neon):B('dark_oak_fence'),cl=m.t===1?0:m.t===5?0:B(m.t===3?'orange_wool':'white_wool');
    const[ax,az]=at(q,d,M,1);over(ax,cy,az,tech?B('smooth_quartz'):log('dark_oak_log',d&1?'x':'z'),o);over(hx,cy,hz,tech?B('smooth_quartz'):log('dark_oak_log',d&1?'x':'z'),o);
    for(const[u,v,su,sv]of[[1,0,0,1],[0,1,-1,0],[-1,0,0,-1],[0,-1,1,0]])for(let k=1;k<=R;k++){if(m.t===1&&u===0&&v===-1)continue;for(let w=0;w<(k>1&&cl?S>5?3:2:1);w++){const[x,z]=at(q,d,M+u*k+su*w,2);if(!cellAt(x,cy+v*k+sv*w,z))over(x,cy+v*k+sv*w,z,w?cl:arm,o)}}
    return true;
  }
  function moreSurprises(){
    buildLinks();secrets();
    for(const q of rooms){
      const {S,H,M,m,X,Y,Z,o}=q,T=Y+H,t=m.t,slim=[0,1,2,3].every(d=>!nb(q,d));
      let base=q,floors=1;while(room(base,0,-1,0)){base=room(base,0,-1,0);floors++}
      if(q.up===0&&slim&&base.g){
        // a mill, turbine or shrine on top of a hill
        const cx=X+M,cz=Z+M,drops=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].filter(([a,b])=>Math.min(ht(cx+a*12,cz+b*12),ht(cx+a*17,cz+b*17))<=base.lo-3).length;
        if(floors>=2&&drops>=6&&farApart(q,10)){
          if(t===2){const d=[2,1,0,3].find(k=>doors.has(base.o*4+k))??2,[x,z]=at(base,d,M,6);if(ht(x,z)>=base.Y-3&&!wet(x,z)){buildDeco({x,y:0,g:1,z,k:'torii',s:1,r:d&1,th:2},o);for(const a of[-3,3]){const[u,v]=at(base,d,M+a,4);buildDeco({x:u,y:0,g:1,z:v,k:'toro',s:1,r:0,th:2},o)}finds.add('Hilltop shrine')}}
          else for(const d of[2,1,3,0])if(!doors.has(q.o*4+d)&&!forced.has(q.o*4+d)&&sails(q,d)){finds.add(t===1?'Wind turbine':t===5?'Neon turbine':'Windmill');break}
        }
        // a house on its own: something to live from
        if(floors<=2&&!base.wet&&base.g&&farApart(q,24)){
          const free=[2,1,3,0].find(d=>{if(doors.has(base.o*4+d)||nb(base,d))return false;for(let a=-1;a<=S;a++)for(let k=2;k<=S+1;k++){const[x,z]=at(base,d,a,k);if(!inWorld(x,z)||ht(x,z)!==base.Y||wet(x,z)||town.paths.has(x+','+z)||cellAt(x,base.Y,z)||surf.has(x+','+z)||town.lines.has(x+','+z))return false}return true});
          if(free!==undefined){
            const D=S>5?S:S+1,p=(a,k,r,id)=>{const[x,z]=at(base,free,a,k);if(r<0)set(x,base.Y+r,z,id,GR);else over(x,base.Y+r,z,id,o)};
            if(m.castle){const[x,z]=at(base,free,M,4);buildDeco({x,y:0,g:1,z,k:'graves',s:S>5?1:0,r:0,th:0},o);finds.add('Old graveyard')}
            else if(t===1){const[x,z]=at(base,free,M,S>5?5:4);buildDeco({x,y:0,g:1,z,k:'pool',s:S>7?1:0,r:free&1,th:1},o);finds.add('Private pool')}
            else if(t===5){for(let a=0;a<S;a++)for(let k=3;k<=D;k+=2){p(a,k,0,B('iron_bars'));p(a,k,1,B('daylight_detector'))}finds.add('Solar farm')}
            else{
              for(let a=-1;a<=S;a++)for(let k=2;k<=D+1;k++){const rim=a===-1||a===S||k===2||k===D+1;if(rim){if(!(k===2&&a===M))p(a,k,0,B(t===2?'cherry_fence':t===3?'acacia_fence':t===4?'birch_fence':'spruce_fence'))}
                else if(k%3===1)p(a,k,-1,B('water'));else{p(a,k,-1,B('farmland',{moisture:'7'}));p(a,k,0,B(['wheat','carrots','potatoes'][(a+k*2)%3],{age:'7'}))}}
              const[x,z]=at(base,free,S-1,3);set(x,base.Y-1,z,B('grass_block'),GR);over(x,base.Y,z,B('spruce_fence'),o);over(x,base.Y+1,z,B('hay_block',{axis:'y'}),o);over(x,base.Y+2,z,B('carved_pumpkin',{facing:DIRN[free]}),o);finds.add('Cottage garden')}
          }
        }
        // alone in the water: a walkway all round
        if(base.g&&[0,1,2,3].every(d=>[1,3,5].every(k=>wet(...at(base,d,M,k))))){
          for(let i=-2;i<S+2;i++)for(let k=-2;k<S+2;k++){if(i>=0&&k>=0&&i<S&&k<S)continue;const x=X+i,z=Z+k,by=base.Y,rim=i===-2||k===-2||i===S+1||k===S+1,cor=(i===-2||i===S+1)&&(k===-2||k===S+1),gap=Math.abs(i-M)<2||Math.abs(k-M)<2;
            for(const r of[1,2,3])if(['fence','stairs'].includes(kindAt(x,by+r,z))&&!cellAt(x,by+r,z))over(x,by+r,z,0,o);over(x,by,z,B(t===1?'smooth_quartz':t===5?'gray_concrete':t===2?'mangrove_planks':t===4?'birch_planks':'spruce_planks'),o);
            if(cor){down(x,by-1,z,()=>beam(m),o);over(x,by+1,z,beam(m),o);over(x,by+2,z,B('lantern',{hanging:'false'}),o)}else if(rim&&!gap)over(x,by+1,z,B(t===1?'glass_pane':t===5?'iron_bars':'dark_oak_fence'),o)}
          const[bx,bz]=at(base,1,M,6);buildBoat(bx,ht(bx,bz),bz,0,1,o);finds.add('Lake house');
        }
        if(floors>=8)skyVisitor(q,T);
        const rk=town.rock.size?town.rock.get(cx+','+cz)||0:0;
        if(rk>0&&rk%100-T>5){let y=rk%100-1;const len=Math.min(6,rk%100-T-4);for(let r=0;r<len;r++)over(cx,y-r,cz,B('iron_bars'),o);for(let i=-1;i<2;i++)for(let k=-1;k<2;k++)if(!i||!k)over(cx+i,y-len,cz+k,B(i||k?'gold_block':'shroomlight'),o);finds.add('Under the mountain')}
        if(rk<0){for(const[a,b]of[[1,1],[-2,0],[0,-2],[2,-1]]){const v=town.rock.get((cx+a)+','+(cz+b))||0;if(v>=0)continue;const n=2+Math.floor(rnd(cx+a,1,cz+b,214)*4);for(let r=1;r<=n;r++)add(cx+a,-v-r,cz+b,r===n?B('lantern',{hanging:'true'}):B('spruce_fence'),o)}finds.add('House in the clouds')}
      }
      // a square tower, two rooms wide and four floors high: turrets on its corners
      if(q.up===0&&q.y>=3&&[[1,0],[0,1],[1,1]].every(([a,b])=>{const r=room(q,a,0,b);return r&&r.c===q.c&&r.up===0})&&!nb(q,3)&&!nb(q,0)&&!C(q.l,q.x+2,q.y,q.z)&&!C(q.l,q.x+2,q.y,q.z+1)&&!C(q.l,q.x,q.y,q.z+2)&&!C(q.l,q.x+1,q.y,q.z+2)){
        const W=2*S-1,rf=m.castle?'stone_brick':m.roof,wallB=(x,y,z)=>m.castle?mixAt(SB,x,y,z):m.mix?mixAt(m.mix,x,y,z):B(m.wall);
        for(const[cx,cz,sx,sz]of[[X,Z,-1,-1],[X+W,Z,1,-1],[X,Z+W,-1,1],[X+W,Z+W,1,1]]){
          const px=cx+sx,pz=cz+sz;for(let i=-1;i<2;i++)for(let k=-1;k<2;k++){const x=px+i,z=pz+k,side=!i||!k;for(let y=Y-1;y<=T+2;y++){if(cellAt(x,y,z)||(y<Y&&!side))continue;over(x,y,z,y===Y+2&&side&&(i||k)?B(m.look==='cyber'?m.neon+'_stained_glass':'glass_pane'):y<Y?stairs(m.castle?'stone_brick':m.trim,i?(i>0?3:1):k>0?0:2,'top'):wallB(x,y,z),o)}
            for(let r=0;r<3;r++)if(Math.max(Math.abs(i),Math.abs(k))<2-r||r===0)over(x,T+3+r,z,i||k?stairs(rf,i&&(!k||true)?(i>0?3:1):k>0?0:2):B(FULL[rf]||'stone_bricks'),o)}
          over(px,T+4,pz,B(FULL[rf]||'stone_bricks'),o);over(px,T+5,pz,B(m.look==='cyber'?'lightning_rod':'dark_oak_fence',m.look==='cyber'?{facing:'up'}:{}),o);
        }finds.add('Corner turrets');
      }
    }
  }
  function skyVisitor(q,T){
    const {X,Z,S,M,m,o}=q,t=m.t,put=(x,y,z,id)=>{if(inb(x,y,z)&&!cellAt(x,y,z))set(x,y,z,id,o)};
    if(m.castle){ // a dragon has settled on the battlements
      const x=X+M,z=Z+M,y=T+4,g=B('green_concrete'),l=B('lime_concrete'),w=B('green_wool');for(let r=1;r<4;r++)for(const[a,b]of[[-1,-1],[-1,1],[2,-1],[2,1]])put(x+a,T+r,z+b,g);
      for(let i=-3;i<=3;i++)for(let k=-1;k<2;k++){put(x+i,y,z+k,Math.abs(k)?g:l);if(Math.abs(i)<3)put(x+i,y+1,z+k,g)}for(let i=0;i<6;i++)put(x-4-i,y+(i>3?1:0),z,g);
      for(let i=0;i<4;i++){put(x+3+(i>>1),y+1+i,z,g);if(i)put(x+2+(i>>1),y+2+i,z,B('orange_concrete'))}for(let i=4;i<8;i++)for(let k=i<6?-1:0;k<=(i<6?1:0);k++){put(x+i,y+5,z+k,g);if(i<7)put(x+i,y+6,z+k,g)}for(const k of[-1,1])put(x+5,y+6,z+k,B('yellow_concrete'));put(x+8,y+5,z,B('orange_stained_glass'));put(x+9,y+5,z,B('yellow_stained_glass'));
      for(const s of[-1,1])for(let e=2;e<9;e++)for(let i=-2+(e>>2);i<=2-(e>>1)+1;i++)put(x+i,y+1+(e<6?e>>1:5-(e>>1)+1),z+s*e,i===2-(e>>1)+1?g:w);finds.add('A dragon');
    }else if(t===6){longship((a,b,c,id)=>put(X+M+a,T+S+4+b,Z+S+7+c,id),8);finds.add('Flying longship')
    }else if(t===8){ // a hammer the size of a house, hanging over its anvil
      const x=X+M,z=Z+M,y=T+S+3;for(let i=-3;i<=3;i++)for(let k=-1;k<2;k++)for(let r=0;r<3;r++)put(x+i,y+4+r,z+k,B(Math.abs(i)===3||Math.abs(i)===1?'gold_block':'iron_block'));for(let r=7;r<15;r++)put(x,y+r,z,B(r%3?'dark_oak_planks':'gold_block'));put(x,y+15,z,B('sea_lantern'));for(let i=-2;i<3;i++)for(let k=-1;k<2;k++){put(x+i,y,z+k,B('polished_andesite'));if(Math.abs(i)<2)put(x+i,y-1,z+k,B('iron_block'))}for(let n=0;n<7;n++)put(x+Math.round(Math.cos(n*.9)*3),y+1+n%3,z+Math.round(Math.sin(n*.9)*3),B('orange_stained_glass'));finds.add('Hammer of the deep')
    }else if(t===9){ // a bird of fire
      const x=X+M,z=Z+M+S,y=T+S+4,c=['red_wool','orange_wool','yellow_wool'];for(let i=-3;i<=3;i++)for(let k=-1;k<2;k++)if(Math.abs(i)+Math.abs(k)<4)put(x+i,y,z+k,B(c[k?0:1]));for(let r=1;r<3;r++)put(x+3+(r>1?1:0),y+r,z,B(c[1]));put(x+5,y+2,z,B('gold_block'));put(x+4,y+3,z,B(c[0]));for(const s of[-1,1])for(let e=2;e<9;e++)for(let i=-2;i<=1-(e>>3);i++)put(x+i-(e>>2),y+Math.round(Math.sin(e/8*2)*4),z+s*e,B(c[i===-2?2:i<0?1:0]));for(let i=4;i<11;i++)for(const k of[-1,0,1])if(!k||i%2)put(x-i,y-Math.round((i-4)*.6)+(k?0:1),z+k*(i>>2),B(c[(i+k+3)%3]));finds.add('Phoenix')
    }else if(t===7){airship((a,b,c,id)=>put(X+M+a,T+3+b,Z+S+7+c,id),4,12,(i,j)=>B(Math.abs(j)<1?'orange_wool':'brown_wool'),o);finds.add('Airship')
    }else if(t===0||t===4){ // hot-air balloon
      const x=X+S+7,z=Z+M,y=T+4,R=4,c=t===4?['yellow_wool','orange_wool']:['red_wool','white_wool'];
      for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)for(let k=-R;k<=R;k++){const d=Math.hypot(i,j*.85,k);if(d<=R+.3&&d>R-.9&&j>-R)put(x+i,y+6+j,z+k,B(c[Math.floor((Math.atan2(k,i)+Math.PI)/(Math.PI/4))%2]))}
      for(let i=-1;i<2;i++)for(let k=-1;k<2;k++){put(x+i,y-2,z+k,B('spruce_planks'));if(i||k)put(x+i,y-1,z+k,B('spruce_fence'));if(i&&k)for(let r=0;r<4;r++)put(x+i,y+r,z+k,B('spruce_fence'))}put(x,y+1,z,B('campfire',{facing:'north',lit:'true',signal_fire:'false'}));put(x,y,z,B('dark_oak_fence'));finds.add('Hot-air balloon');
    }else if(t===1){ // still growing: a tower crane
      const x=X+1,z=Z+1,c=B('yellow_concrete');for(let r=1;r<=9;r++)put(x,T+r,z,r%3?B('iron_bars'):c);for(let i=-4;i<=12;i++)put(x+i,T+10,z,i%3?B('iron_bars'):c);put(x,T+11,z,c);for(let i=-4;i<-1;i++)put(x+i,T+9,z,B('gray_concrete'));for(let r=4;r<10;r++)put(x+10,T+r,z,B('iron_bars'));for(let i=-1;i<2;i++)put(x+10+i,T+3,z,B('light_gray_concrete'));finds.add('Tower crane');
    }else if(t===2){ // paper lanterns drifting up
      for(let n=0;n<14;n++){const a=n*2.4,r=S+2+(n%4)*2,x=X+M+Math.round(Math.cos(a)*r),z=Z+M+Math.round(Math.sin(a)*r),y=T-6+Math.round(n*1.6);put(x,y,z,B('ochre_froglight',{axis:'y'}));put(x,y+1,z,slab('mangrove'))}finds.add('Sky lanterns');
    }else if(t===3){const x=X+S+4,z=Z+M,y=T+2;for(let i=-3;i<=3;i++)for(let k=-2;k<=2;k++)put(x+i,y+(Math.abs(i)===3?1:0),z+k,B(Math.abs(k)===2||Math.abs(i)===3?'yellow_wool':(i+k)%2?'red_wool':'purple_wool'));put(x+1,y+1,z,B('lantern',{hanging:'false'}));put(x-1,y+1,z,B('potted_cactus'));finds.add('Flying carpet')}
    else{for(let n=0;n<4;n++){const x=X+M+[S+3,-S-4,2,-3][n],z=Z+M+[1,-2,S+4,-S-5][n],y=T-8+n*5,c=['cyan','magenta','yellow','lime'][n];for(let i=-2;i<3;i++)for(let k=-1;k<2;k++){put(x+i,y,z+k,B(Math.abs(i)===2&&k?'gray_concrete':'black_concrete'));if(Math.abs(i)<2)put(x+i,y+1,z+k,neon(i>0?'light_blue':'black'));if(k)put(x+i,y-1,z+k,Math.abs(i)<2?neon(c):0)}put(x+3,y,z,neon('white'));put(x-3,y,z,neon('red'))}finds.add('Sky traffic')}
  }
  function glowReal(){ // coloured glass gives no light in the game, so invisible light blocks stand next to the neon
    const id=B('light',{level:'15'}),cells=[];
    const maybe=[];for(const i of touched){const v=vox[i];if(!(maybe[v]??(maybe[v]=/_concrete$|_stained_glass(_pane)?$/.test(REG[v].name)?1:0)))continue;const n=REG[v].name;const tubeL=/^(purple|cyan|lime|orange|magenta|yellow|red|light_blue)_concrete$/.test(n);if(!tubeL&&!n.endsWith('_stained_glass')&&!n.endsWith('_stained_glass_pane')||n[0]==='b'&&n[1]==='l'&&n[2]==='a')continue;const e=ents[own[i]],th=e?.m?e.m.t:e?.item?.th;if(th===5||!tubeL&&th===6&&!n.startsWith('white'))cells.push(i)}
    const grid2=new Map(),gk=(x,y,z)=>(x>>2)+','+(y>>2)+','+(z>>2);
    for(const i of cells){const x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/(DX*DZ))-YB;let ok=false;
      for(let a=-1;a<2&&!ok;a++)for(let b=-1;b<2&&!ok;b++)for(let c=-1;c<2&&!ok;c++)for(const l of grid2.get(gk(x+a*4,y+b*4,z+c*4))||[])if(Math.abs(l[0]-x)+Math.abs(l[1]-y)+Math.abs(l[2]-z)<4){ok=true;break}
      if(ok)continue;const spots=[...DV.map(([a,b])=>[x+a,y,z+b]),[x,y+1,z],[x,y-1,z]].filter(([a,b,c])=>inb(a,b,c)&&!get(a,b,c)&&b>=ht(a,c)).sort((p,q)=>(cellAt(...q)?1:0)-(cellAt(...p)?1:0));
      if(!spots.length)continue;const s=spots[0],k=gk(...s);set(...s,id,own[i]);if(!grid2.has(k))grid2.set(k,[]);grid2.get(k).push(s)}
  }
