  // ---- tunnels: where a street runs under a hill it gets walls, a ceiling and a gate of stone
  function tunnels(){
    if(!town.rock.size)return;const RD=k=>{const t=town.paths.get(k);return!!t&&t%100>10&&t%100<15};
    for(const[k]of paths){const v=town.rock.get(k)||0;if(v<=0||!RD(k))continue;const[x,z]=num(k),h=ht(x,z),lo=v%100;if(!inWorld(x,z)||lo-h>9)continue;if(!cellAt(x,lo,z)&&get(x,lo,z))set(x,lo,z,mix(SB,x,lo,z),GR);
      for(let d=0;d<4;d++){const X=x+DV[d][0],Z=z+DV[d][1],n=X+','+Z,r=town.rock.get(n)||0;if(!inWorld(X,Z))continue;if(RD(n)&&r<=0&&Math.abs(ht(X,Z)-h)<2){over(X,lo,Z,stairs('stone_brick',opp(d),'top'),GR);for(let y=lo+1;y<lo+3;y++)if(get(x,y,z)&&!cellAt(x,y,z))set(x,y,z,mix(SB,x,y,z),GR)}
        else if(!RD(n)&&(r<=0?ht(X,Z)>h:true))for(let y=h;y<=lo;y++)if(!cellAt(X,y,Z)&&(r<=0?y<ht(X,Z):y>=r%100))set(X,y,Z,mix(SB,X,y,Z),GR)}
      if((x+z*3)%7===0&&DV.some(([a,b])=>!RD((x+a)+','+(z+b))&&get(x+a,h+3,z+b)&&(town.rock.get((x+a)+','+(z+b))||0)<=0))add(x,lo-1,z,B('lantern',{hanging:'true'}),GR)}
  }
  function roadSign(it,o){ // a post with the name of the street on both sides
    const {x,z,r}=it,y=standAt(x,z),wd=SIGNWOOD[it.th||0],d=(r+2)&3;over(x,y,z,B('cobblestone_wall'),o);over(x,y+1,z,B('dark_oak_fence'),o);over(x,y+2,z,B('dark_oak_planks'),o);over(x,y+3,z,B('lantern',{hanging:'false'}),o);
    skin(0);for(const e of[d,opp(d)])over(x+DV[e][0],y+2,z+DV[e][1],B(wd+'_wall_sign',{facing:DIRN[e]}),o);
  }
