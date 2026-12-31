/* ---------- 5. Textures, drawn here pixel by pixel ---------- */
const TILES=[],TI={};
{
  let s=1;const r=()=>(s=Math.imul(s,48271)%2147483647,(s&0xffffff)/0xffffff);
  const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
  const tile=(name,fn)=>{s=name.split('').reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)&0x7fffff|1;const d=new Uint8Array(1024);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const c=fn(x,y);d.set([...c.slice(0,3).map(v=>Math.max(0,Math.min(255,v))),c.length>3?c[3]:255],(y*16+x)*4)}TI[name]=TILES.length;TILES.push(d)};
  const sh=(c,k)=>c.map(v=>v*k), n=(c,a)=>(k=>sh(c,k))(1+(r()-.5)*a);
  const flat=(name,c,a)=>{c=hex(c);tile(name,()=>n(c,a))};
  flat('quartz_block','#ece5da',.05);flat('yellow_terracotta','#c48b2d',.09);flat('pink_terracotta','#b05b58',.09);flat('light_blue_terracotta','#7c7699',.09);flat('gravel','#8d8680',.4);flat('red_wool','#b32b24',.14);flat('white_wool','#e6e3da',.07);flat('coarse_dirt','#7a5638',.3);flat('spruce_leaves','#3c5f3a',.5);flat('green_wool','#4c7a34',.13);flat('lime_terracotta','#6f7d3c',.09);flat('orange_terracotta','#a95a2b',.09);flat('carved_pumpkin','#d2801f',.14);flat('dirt','#80593a',.2);flat('stone','#7f8182',.12);flat('sand','#dccb95',.09);flat('clay','#9ba1ac',.05);flat('blue_wool','#34508f',.12);flat('lily_pad','#3f7d2e',.2);flat('sugar_cane','#8dbb5c',.25);flat('ember','#ff9a3c',.5);
  flat('oak_leaves','#4d7a2d',.6);flat('iron','#4b5054',.2);flat('fern','#5f9a3a',.35);flat('andesite','#87898a',.16);flat('stem','#4f8232',.2);flat('pot','#8b4a35',.15);flat('water','#3d6fc4',.12);
  flat('poppy','#d8322a',.1);flat('dandelion','#f3c92b',.1);flat('azure_bluet','#eef0e8',.05);flat('allium','#b57ce0',.1);flat('oxeye_daisy','#f4f2e4',.05);
  {const c=hex('#dccf9f');tile('cut_sandstone',(x,y)=>n(sh(c,y===0||y===15||x===0||x===15?.9:1),.06))}
  const plank=(name,c)=>{c=hex(c);const g=Array.from({length:16},()=>.9+r()*.2);tile(name,(x,y)=>{const b=y>>2,e=(y&3)===3,j=x===(b*7+3)%16;return n(sh(c,e||j?.68:g[(y*5+(x>>2))%16]),.1)})};
  plank('spruce_planks','#7d5a36');plank('dark_oak_planks','#4b3019');plank('oak_planks','#b08d56');plank('acacia_planks','#a85a34');plank('birch_planks','#cdbd85');
  const logs=(name,c,i)=>{c=hex(c);i=hex(i);const g=Array.from({length:16},()=>.75+r()*.5);tile(name,(x,y)=>n(sh(c,g[(x+(r()<.12?1:0))%16]),.16));tile(name+'_end',(x,y)=>{const q=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));return n(q>7?c:sh(i,(q|0)&1?.84:1),.1)})};
  logs('spruce_log','#4a3019','#8a6640');logs('oak_log','#6b5433','#b08d56');logs('dark_oak_log','#3c2a17','#5a3d22');
  {const c=hex('#80592f'),i=hex('#4a4a48');tile('barrel',(x,y)=>n(y===3||y===12?i:sh(c,x%4===3?.68:1),.1));tile('barrel_top',(x,y)=>{const q=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));return n(q>6?sh(c,.75):sh(c,x%4===3?.7:1.08),.08)})}
  {const c=hex('#c9a227'),b=hex('#8f3d24');tile('hay_block',(x,y)=>n(y===3||y===12?b:sh(c,x%3?1:.82),.16));tile('hay_block_end',(x,y)=>n(sh(c,Math.round(Math.hypot(x-7.5,y-7.5))%3?1:.78),.12))}
  const brick=(name,c,m,w,h,a)=>{c=hex(c);m=hex(m);const g=Array.from({length:64},()=>.88+r()*.24);tile(name,(x,y)=>{const row=y/h|0,o=x+(row&1?w/2:0);return y%h===h-1||o%w===w-1?n(m,.1):n(sh(c,g[row*8+((o%16)/w|0)]*(y%h===0?1.08:1)),a)})};
  brick('bricks','#a4553f','#b79c8c',8,4,.1);brick('nether_bricks','#4a2129','#241015',8,4,.15);brick('stone_bricks','#8d908f','#5f6263',16,8,.1);
  brick('end_stone_bricks','#dadc9e','#b7b87e',16,8,.05);brick('quartz_bricks','#ebe5dc','#cfc8bd',16,8,.02);
  {const sp=(k,a,b,p)=>{const A=hex(a),C=hex(b);tile(k,(x,y)=>n((x*7+y*11+(x*y)%5)%13<p?C:A,.12))};sp('blackstone','#2c262f','#3d3640',4);sp('netherrack','#6a2d2d','#8a4040',4);sp('nether_wart_block','#7a0a0b','#96201c',5);sp('warped_wart_block','#177a78','#1e9490',5);sp('end_stone','#dcdea0','#c3c587',4);sp('obsidian','#100b1a','#3a2559',2);sp('smooth_basalt','#48484e','#55555b',3);flat('nether_wart','#8e1a1e',.25);
   for(const[k,c]of[['basalt','#51525a'],['polished_basalt','#66676d']]){const A=hex(c);tile(k,(x,y)=>n(sh(A,x%5===1?.72:x%5===3?1.12:1),.1));tile(k+'_end',(x,y)=>n(sh(A,Math.max(Math.abs(x-7.5),Math.abs(y-7.5))>6?.8:1.05),.08))}
   const P=hex('#ab7dab');tile('purpur_pillar',(x,y)=>n(sh(P,x%4===0?.84:1.04),.05));tile('purpur_pillar_end',(x,y)=>n(sh(P,Math.max(Math.abs(x-7.5),Math.abs(y-7.5))%4<1?.82:1.02),.05));
   const f=hex('#3b3f45'),bl=hex('#5fe6ea');tile('soul_lantern',(x,y)=>x>5&&x<10&&y>1&&y<6?f:bl);flat('soul_ember','#3fc8d6',.3);flat('hopper','#46474b',.12);const st=hex('#6d6d6d');tile('observer',(x,y)=>n(x>3&&x<6&&y>4&&y<8||x>9&&x<12&&y>4&&y<8?hex('#c22a1e'):y>10&&y<13&&x>3&&x<12?sh(st,.6):sh(st,x<1||y<1||x>14||y>14?.7:1),.08))}
  flat('moss_block','#5a7030',.18);flat('red_sand','#bf6a24',.09);flat('oak_planks','#a88754',.1);for(const[k,c]of[['cracked_deepslate_tiles','#36373a'],['cracked_polished_blackstone_bricks','#312d36'],['cracked_nether_bricks','#43242c']])brick(k,c,'#141216',8,4,.3);{const w=hex('#7d5a36'),i=hex('#3a2817');tile('vine',(x,y)=>((x*5+y*3+(x*y)%7)%9)<4?n(hex('#4a7a24'),.3):[0,0,0,0]);tile('cobweb',(x,y)=>x===y||x===15-y||Math.abs(x-7.5)<1||Math.abs(y-7.5)<1||Math.abs(Math.hypot(x-7.5,y-7.5)-5)<.6?n(hex('#e8ecee'),.05):[0,0,0,0])}
  brick('mossy_stone_bricks','#7f8d6d','#515a45',16,8,.28);brick('cracked_stone_bricks','#838685','#505354',8,8,.24);
  const cob=(name,c,g)=>{c=hex(c);g=hex(g);const p=Array.from({length:11},()=>[r()*16,r()*16,.82+r()*.36]);tile(name,(x,y)=>{let a=99,b=99,k=1;for(const[px,py,q]of p){const dx=Math.min(Math.abs(x-px),16-Math.abs(x-px)),dy=Math.min(Math.abs(y-py),16-Math.abs(y-py)),d=Math.hypot(dx,dy);if(d<a){b=a;a=d;k=q}else if(d<b)b=d}return n(b-a<1?sh(c,.6):sh(k>1.06?g:c,k),.08)})};
  flat('granite','#956755',.2);cob('cobbled_deepslate','#4d4d50','#58585c');brick('deepslate_bricks','#464648','#2c2c2e',16,8,.14);cob('cobblestone','#858585','#8d8d8d');cob('mossy_cobblestone','#7e837a','#64814a');
  // the wider palette of the themes: name, colour, grain
  const HUE={white:'#cfd5d6',orange:'#e06101',magenta:'#a9309f',light_blue:'#2489c7',yellow:'#f1af15',lime:'#5ea918',pink:'#d6658f',gray:'#373a3e',light_gray:'#7d7d73',cyan:'#157788',purple:'#64209c',blue:'#2d2f8f',brown:'#60391f',green:'#495b24',red:'#8e2121',black:'#0c0d12'};
  const CLAY={white:'#d2b2a1',orange:'#a25426',magenta:'#96586d',light_blue:'#716d8a',yellow:'#ba8523',lime:'#687635',pink:'#a24e4f',gray:'#3a2a24',light_gray:'#876b62',cyan:'#575b5b',purple:'#764656',blue:'#4a3c5b',brown:'#4d3324',green:'#4c532a',red:'#8f3d2f',black:'#251610'};
  const GLASS={white:'#f4f8f8',orange:'#ff9a3d',magenta:'#ff55e8',light_blue:'#8fd2f2',yellow:'#fff04d',lime:'#a4ff3b',pink:'#ff9ac0',gray:'#5a6268',light_gray:'#aab4b8',cyan:'#35ecff',purple:'#b566ff',blue:'#5a6cff',brown:'#8a5a34',green:'#5a8a3a',red:'#ff4a4a',black:'#171a22'};
  for(const h in HUE){if(TI[h+'_concrete']===undefined)flat(h+'_concrete',HUE[h],.025);if(TI[h+'_terracotta']===undefined)flat(h+'_terracotta',CLAY[h],.07);if(TI[h+'_wool']===undefined)flat(h+'_wool',h==='white'?'#e6e3da':HUE[h],.12);const g=hex(GLASS[h]),d=sh(g,.62);tile(h+'_stained_glass',(x,y)=>x===0||y===0||x===15||y===15?d:n(g,.03))}
  plank('birch_planks','#c8b77a');plank('jungle_planks','#a17350');plank('cherry_planks','#e3b3ad');plank('bamboo_planks','#c4ad50');plank('mangrove_planks','#76352f');plank('crimson_planks','#6a344b');plank('warped_planks','#2b6963');plank('pale_oak_planks','#e4dad8');
  logs('birch_log','#d9d6cc','#c1b27a');logs('jungle_log','#57441b','#a17350');logs('acacia_log','#676157','#a85a34');logs('cherry_log','#38212b','#e3b3ad');logs('mangrove_log','#54432a','#76352f');logs('crimson_stem','#5d1a1e','#6a344b');logs('warped_stem','#3a2a4a','#2b6963');logs('pale_oak_log','#584d4b','#e4dad8');logs('stripped_spruce_log','#73593a','#8a6a42');logs('stripped_birch_log','#c6b27a','#d2c08c');
  for(const[k,c,a]of[['snow_block','#f3f8f8',.03],['chest','#a0702c',.14],['cauldron','#3f4144',.12],['ender_chest','#1f3436',.2],['farmland','#5a3a22',.2],['wheat','#d8b448',.2],['carrots','#4f9a2f',.25],['potatoes','#5f9f3a',.25],['cherry_leaves','#eab0cd',.18],['birch_leaves','#6d9a45',.45],['jungle_leaves','#3f8a2a',.45],['acacia_leaves','#6f8f33',.45],['smooth_sandstone','#dfd3a4',.03],['smooth_quartz','#ece6df',.02],['calcite','#dfe0dc',.05],['terracotta','#98603f',.07],['gold_block','#f6d23d',.08],['iron_block','#dcdcdc',.04],['copper_bars','#c0704f',.14],['pale','#ffffff',.01],['rod','#fbf6ea',.02],['lightning_rod','#c77a56',.1],['bamboo','#6f9a34',.18],['bamboo_leaf','#5f9a2f',.25],['cactus','#5a8a2f',.2],['smooth_stone','#9f9f9f',.05],['shroomlight','#f19a4b',.22],['glowstone','#e8b56a',.35],['prismarine','#639c90',.14]])flat(k,c,a);
  {const c=hex('#d9cb93'),e=hex('#cdbd82');tile('sandstone',(x,y)=>n(y<4?c:y===7||y===12?sh(e,.88):e,.05));const f=hex('#b9622a');tile('red_sandstone',(x,y)=>n(y===7||y===12?sh(f,.85):f,.06));tile('cut_red_sandstone',(x,y)=>n(sh(f,y===0||y===15||x===0||x===15?.86:1),.05))}
  for(const[k,a]of[['gold','#fcee4b'],['iron','#d8af93'],['coal','#2b2b2b'],['emerald','#17dd62'],['diamond','#5decf5'],['redstone','#e01212']]){const c=hex(a),st=hex('#7f7f7f');tile(k+'_ore',(x,y)=>((x*5+y*3)%11<2||(x+y*7)%13<1)&&x>1&&x<14&&y>1&&y<14?n(c,.15):n(st,.12))}
  {const a=hex('#d45a12'),b=hex('#ffb52e');tile('lava',(x,y)=>n(Math.sin(x*.8+Math.sin(y*.6)*2)+Math.sin(y*.9)>.7?b:a,.12));const c=hex('#3a1f1a');tile('magma_block',(x,y)=>n(Math.sin(x*1.3+y*.4)*Math.sin(y*1.1-x*.3)>.35?b:c,.2))}
  {const c=hex('#e3dfc9');tile('bone_block',(x,y)=>n(sh(c,x%5===0?.86:1),.05));tile('bone_block_end',(x,y)=>n(sh(c,Math.max(Math.abs(x-7.5),Math.abs(y-7.5))>6?.82:1),.05))}
  flat('packed_ice','#8fb4ef',.05);flat('ice','#a5c6f5',.04);tile('seagrass',(x,y)=>y>3&&((x+Math.round(Math.sin(y*.7)))%4<2)&&y>4+(x*5%7)?n(hex('#3f8f3a'),.25):[0,0,0,0]);tile('kelp',(x,y)=>Math.abs(x-7.5-Math.sin(y*.8)*2)<2.6||(y%4===1&&Math.abs(x-7.5)<6)?n(hex('#4f8a2c'),.2):[0,0,0,0]);
  {const c=hex('#8f6bd0');tile('amethyst_block',(x,y)=>n(sh(c,(x+y*2)%7<2?1.25:(x*3+y)%9<2?.75:1),.1))}
  flat('tube_coral_block','#3157c9',.25);flat('brain_coral_block','#cf5b9f',.25);flat('bubble_coral_block','#a51f9f',.25);flat('fire_coral_block','#a8252f',.25);flat('horn_coral_block','#d4c23c',.25);flat('redstone_block','#b01505',.12);flat('gold_rail','#d9a520',.1);
  flat('snow','#f6fafa',.03);flat('redstone_wire','#d01a0c',.15);flat('soul_sand','#53413a',.25);{const c=hex('#5a3a20'),l=hex('#c08040');tile('redstone_lamp',(x,y)=>n(x===0||y===0||x===15||y===15||(x+y)%8===7||(x-y+16)%8===0?c:l,.1))}for(const[k,c]of[['leaf_litter','#b5702c']]){const q=hex(c);tile(k,(x,y)=>((x*7+y*13+(x*y)%5)%9<4)?n(q,.35):[0,0,0,0])}flat('packed_ice','#8fb6f5',.07);flat('slime_block','#7cc36a',.12);flat('red_mushroom_block','#c02a22',.08);flat('brown_mushroom_block','#94704f',.1);flat('mushroom_stem','#cfc9b8',.06);flat('rail','#8a8a8a',.1);
  {const w=hex('#7a5a36'),d=hex('#4a3320'),st=hex('#6f7072'),ir=hex('#4a4a4c'),box=(x,y)=>x===0||y===0||x===15||y===15;
   tile('blast_furnace',(x,y)=>n(y>8&&x>3&&x<12?ir:y===6||y===2?ir:st,.1));tile('blast_furnace_side',(x,y)=>n(y%5===1?ir:st,.1));tile('smoker',(x,y)=>n(x<2||x>13?d:y>8&&x>3&&x<12?ir:st,.1));tile('smoker_side',(x,y)=>n(x<2||x>13?d:y<3?w:st,.1));
   tile('cartography_table',(x,y)=>n(x>2&&x<13&&y>2&&y<12?((x*3+y*5)%11<3?hex('#7fae6a'):hex('#e4d8b4')):d,.08));tile('fletching_table',(x,y)=>n((x+y)%9===0?hex('#d8c9a0'):x===y?hex('#9c9c9c'):hex('#cdb27e'),.08));tile('smithing_table',(x,y)=>n(y<5?hex('#3b3e4c'):box(x,y)?d:w,.1));tile('loom',(x,y)=>n(y>2&&y<11&&x>1&&x<14?((x%3)?hex('#dfd3b8'):hex('#b9a987')):w,.08));
   tile('jack_o_lantern',(x,y)=>n(y>9&&y<13&&x>2&&x<13&&(x+y)%5||y>4&&y<8&&(x>2&&x<6||x>9&&x<13)?hex('#ffd34a'):x%4===0?hex('#b8660f'):hex('#d87f1c'),.08));tile('pumpkin_side',(x,y)=>n(x%4===0?hex('#b8660f'):hex('#d87f1c'),.08))}
  {const c=hex('#c9cac8');tile('polished_diorite',(x,y)=>n(sh(c,x===0||y===0||x===15||y===15?.88:1),.07))}
  {const c=hex('#8c8f8f');tile('polished_andesite',(x,y)=>n(sh(c,x===0||y===0||x===15||y===15?.86:1),.06))}
  {const c=hex('#ebe5dc');tile('quartz_pillar',(x,y)=>n(sh(c,x%4===0?.88:1),.02));tile('quartz_pillar_end',(x,y)=>n(sh(c,Math.max(Math.abs(x-7.5),Math.abs(y-7.5))%3<1?.9:1),.02))}
  {const c=hex('#cfe6df'),d=hex('#8fc2b8');tile('sea_lantern',(x,y)=>x===0||y===0||x===15||y===15?d:n((x%5===2||y%5===2)?sh(c,.92):c,.05))}
  for(const[k,a,b]of[['pearlescent','#f6d3ee','#ffeefa'],['verdant','#bff2a4','#ecffd8'],['ochre','#f7d678','#fff6c8']]){const A=hex(a),C=hex(b);tile(k+'_froglight',(x,y)=>n(x<2||y<2||x>13||y>13?A:C,.04))}
  brick('deepslate_tiles','#3b3c40','#232428',8,8,.14);brick('polished_blackstone_bricks','#36323b','#1d1a21',16,8,.12);brick('red_nether_bricks','#5a1015','#2c0709',8,4,.14);brick('mud_bricks','#8d6b51','#6d5040',8,4,.1);brick('dark_prismarine','#335e4d','#244638',8,8,.12);brick('purpur_block','#ab7dab','#8c5f8c',8,8,.08);brick('prismarine_bricks','#64a596','#4a8276',8,8,.1);
  {const c=hex('#c26c4e'),d=hex('#4fa183');for(const[k,q]of[['waxed_cut_copper',c],['waxed_exposed_cut_copper',hex('#a5806a')],['waxed_weathered_cut_copper',hex('#6f9a78')],['waxed_oxidized_cut_copper',d]])tile(k,(x,y)=>n(sh(q,x%8===7||y%8===7?.78:x%8===0||y%8===0?1.08:1),.07))}
  {const a=hex('#63676b');tile('iron_bars',(x,y)=>n(sh(a,x%6===2?.7:1),.1))}
  {const w=hex('#a5814c'),k=['#8e2f2a','#2f5a8e','#3f7a3a','#c79a3a','#6a3f7a','#7a5a36'].map(hex);tile('bookshelf',(x,y)=>y%8<2||y===15?n(w,.08):y%8===7&&x%3===0?sh(w,.5):n(sh(k[(x*7+(y>>3)*5)%6],x%3===2?.7:1),.08));
   const c=hex('#8a5e34');tile('crafting_table',(x,y)=>n(x<1||y<1||x>14||y>14?sh(c,.6):x===8||y===8?sh(c,.72):sh(c,1.12),.08));
   {const s=hex('#7c7c7c');tile('furnace_plain',(x,y)=>n(sh(s,x<1||y<1||x>14||y>14?.75:1),.1));tile('dispenser',(x,y)=>Math.hypot(x-7.5,y-8)<3.2?n(hex('#2a2320'),.2):n(sh(s,x<1||y<1||x>14||y>14?.75:Math.hypot(x-7.5,y-8)<4.6?.6:1),.1))}
  tile('jukebox',(x,y)=>n(x<1||y<1||x>14||y>14?hex('#4a2f1f'):y>6&&y<9&&x>3&&x<12?hex('#1c120c'):hex('#7a4f34'),.1));{const ob=hex('#120d1c'),rd=hex('#a8231f'),di=hex('#5decf5');tile('enchanting_table',(x,y)=>(x<2||x>13)&&(y<2||y>13)?di:x<1||y<1||x>14||y>14?ob:Math.abs(x-7.5)+Math.abs(y-7.5)<4?hex('#d9cdb4'):n(rd,.1));tile('enchanting_side',(x,y)=>(x<2||x>13)&&y>3&&y<7?di:y>3&&y<7?n(rd,.1):n(ob,.3))}
   const s=hex('#7c7c7c');tile('furnace',(x,y)=>x>3&&x<12&&y>8&&y<14?n(hex('#2a2320'),.2):y===5&&x>2&&x<13?sh(s,.55):n(sh(s,x<1||y<1||x>14||y>14?.75:1),.1))}
  {const a=hex('#83745f'),b=hex('#d9cdb4');tile('daylight_detector',(x,y)=>x%5===0||y%5===0?a:n(hex('#3c5570'),.1))}
  {const c=hex('#cfcfcf');tile('iron_trapdoor',(x,y)=>x<2||y<2||x>13||y>13||y%4===1?c:sh(c,.6))}
  for(const[k,c]of[['birch','#d2c08c'],['acacia','#a85a34'],['dark_oak','#4b3019'],['cherry','#e3b3ad'],['bamboo','#c4ad50'],['mangrove','#76352f'],['warped','#2b8a80'],['crimson','#6a344b'],['pale_oak','#e4dad8'],['jungle','#a17350']]){const q=hex(c);tile(k+'_door',(x,y)=>n(sh(q,x===0||x===15?.75:y%8===7?.78:1),.07));tile(k+'_trapdoor',(x,y)=>n(sh(q,y%4===3?.62:x<2||x>13?.82:1.04),.06))}
  {const g=hex('#7ba94d');tile('grass_block',()=>n(g,.13));const e=hex('#80593a');tile('grass_side',(x,y)=>y<3+(x*7%5>2?1:0)?n(g,.13):n(e,.2));tile('grass_snow',(x,y)=>y<3+(x*7%5>2?1:0)?n(hex('#f6fafa'),.03):n(e,.2))}
  {const f=hex('#3c2a17'),g=hex('#a9d0d6'),g2=hex('#c8e4e4');tile('glass_pane',(x,y)=>x===0||x===15||y===0||y===15||x===7||x===8?f:n((x+y)%9<2?g2:g,.03))}
  {const a=hex('#3b3f45'),b=hex('#ffc861');tile('lantern',(x,y)=>x>5&&x<10&&y>1&&y<6?b:a)}
  {const c=hex('#7d5a36');tile('spruce_door',(x,y)=>n(sh(c,x%5===2?.7:x===5||x===10?.72:1),.1));tile('spruce_trapdoor',(x,y)=>n(sh(c,y%4===3?.55:x<2||x>13?.8:1.05),.08));tile('ladder',()=>n(hex('#9a7647'),.12))}
}
// iron bars have real gaps
{const d=TILES[TI.iron_bars];for(let y=0;y<16;y++)for(let x=0;x<16;x++)d[(y*16+x)*4+3]=x%6===1||x%6===2||y===0||y===15?255:0}
// see-through tiles: a firm frame round clear glass
for(const n in TI)if(n==='glass_pane'||n.endsWith('_stained_glass')){const d=TILES[TI[n]],mid=n==='glass_pane'?95:n[0]==='w'?205:n.startsWith('black')?190:n.startsWith('gray')?150:128;for(let y=0;y<16;y++)for(let x=0;x<16;x++){const e=x===0||y===0||x===15||y===15||(n==='glass_pane'&&(x===7||x===8));d[(y*16+x)*4+3]=e?245:mid}}
const PARTS=/_(stairs|slab|fence|fence_gate|wall)$/, WHOLE=b=>TI[b+'_planks']!==undefined&&b!=='brick'?b+'_planks':TI[b]!==undefined?b:TI[b+'s']!==undefined?b+'s':TI[b+'_block']!==undefined?b+'_block':'stone';
const tileMemo={};
const tileFor=(b,ax)=>{ // ax 0:x 1:y 2:z face normal axis
  const n=b.name,k=n+ax+(b.p.axis||'')+(b.p.snowy||'');if(tileMemo[k]!==undefined)return tileMemo[k]; let t=n;
  if(b.kind==='relay')t='smooth_stone';else if(b.kind==='torch')t='redstone_wire';else if(n==='dispenser'&&(ax===1||(ax===0)!==(b.p.facing==='east'||b.p.facing==='west')))t='furnace_plain';else if(b.kind==='sign')t=n.replace('_wall_sign','_planks');else if(b.kind==='anvil')t='iron';else if(b.kind==='stand')t='cobblestone';else if(n==='moss_carpet')t='moss_block';else if(PARTS.test(n))t=WHOLE(n.replace(PARTS,''));else if(n==='iron_bars')t='iron_bars';else if(n.endsWith('_carpet'))t=n.replace('_carpet','_wool');else if(n.endsWith('_glass_pane'))t=n.replace('_pane','');else if(n==='end_rod')t='rod';else if(n==='copper_lantern')t='lantern';
  else if((n==='blast_furnace'||n==='smoker')&&(ax===1||(ax===0)!==(b.p.facing==='east'||b.p.facing==='west')))t=n+'_side';else if(n==='jack_o_lantern'&&ax!==2)t='pumpkin_side';else if(n==='bubble_column')t='water';else if(n==='enchanting_table'&&ax!==1)t='enchanting_side';else if(n==='pumpkin')t='pumpkin_side';else if(n==='grass_block'&&ax!==1)t=b.p.snowy==='true'?'grass_snow':'grass_side';else if(n==='barrel'&&ax===1)t='barrel_top';else if(b.kind==='button')t='dark_oak_planks';
  else if(b.p.axis&&{x:0,y:1,z:2}[b.p.axis]===ax&&TI[n+'_end']!==undefined)t=n+'_end';
  if(TI[t]===undefined)(window.__miss=window.__miss||new Set()).add(t);
  return tileMemo[k]=TI[t]??TI.stone;
};

/* ---------- 6. Shapes in sixteenths of a block ---------- */
const boxCache=[];
const side=(d,t)=>d===0?[0,0,0,16,16,t]:d===2?[0,0,16-t,16,16,16]:d===3?[0,0,0,t,16,16]:[16-t,0,0,16,16,16];
const meet=(a,b)=>[0,1,2].map(i=>Math.max(a[i],b[i])).concat([3,4,5].map(i=>Math.min(a[i],b[i])));
function boxes(id){
  if(boxCache[id])return boxCache[id];
  const b=REG[id],p=b.p,f=DIRN.indexOf(p.facing);let o=[];
  switch(b.kind){
    case'pumpkin':case'cube':o=[[0,0,0,16,16,16]];break;
    case'bell':o=[[5,4,5,11,11,11,TI.gold_block],[4,2,4,12,4,12,TI.gold_block],[7,11,7,9,16,9,TI.dark_oak_planks]];break;
    case'bed':{const c=TI[b.name.replace('_bed','_wool')],hd=p.part==='head';o=[[0,3,0,16,9,16,c]];if(hd){const q=side(f,6).slice();q[1]=9;q[4]=10;for(const i of[0,2])if(q[i]===0&&q[i+3]===16){q[i]=2;q[i+3]=14}o.push([...q,TI.white_wool])}const e=side(hd?f:opp(f),3).slice();e[1]=0;e[4]=3;o.push([...e,TI.oak_planks]);break}
    case'relay':{const s=(a,b)=>{const m={north:[a,b],south:[15-a,15-b],west:[b,15-a],east:[15-b,a]}[p.facing];o.push([m[0]-1,2,m[1]-1,m[0]+1.5,7,m[1]+1.5,TI.redstone_wire])};o=[[0,0,0,16,2,16]];if(b.name==='repeater'){s(7.5,12);s(7.5,6)}else{s(4,4);s(11,4);s(7.5,12)}break}
    case'torch':{const a=DV[opp(f)];o=[[7+a[0]*5,3,7+a[1]*5,9+a[0]*5,12,9+a[1]*5,TI.oak_planks],[6.5+a[0]*5,11,6.5+a[1]*5,9.5+a[0]*5,14,9.5+a[1]*5,TI.redstone_wire]];break}
    case'altar':o=[[0,0,0,16,12,16]];break;
    case'chest':o=[[1,0,1,15,10,15],[1,10,1,15,14,15,b.name==='chest'?TI.crafting_table:TI.obsidian],[7,7,0,9,11,16,TI.iron]];break;
    case'cauldron':o=[[0,3,0,16,16,2],[0,3,14,16,16,16],[0,3,2,2,16,14],[14,3,2,16,16,14],[2,3,2,14,12,14,TI.water],[0,0,0,3,3,3],[13,0,0,16,3,3],[0,0,13,3,3,16],[13,0,13,16,3,16]];break;
    case'rail':{const w=b.name==='powered_rail'?TI.redstone_block:TI.oak_planks??TI.spruce_planks,m=b.name==='powered_rail'?TI.gold_rail:TI.rail,sh=p.shape;if(sh.startsWith('asc')){const d=DIRN.indexOf(sh.slice(10));for(let e=0;e<4;e++){const u=(d===0||d===3)?3-e:e,lo=u*0+e*4,x0=[0,lo,0,12-lo][d],z0=[12-lo,0,lo,0][d],q=e*4;o.push(d&1?[x0,q,2,x0+4,q+3,14,w]:[2,q,z0,14,q+3,z0+4,w]);for(const a of[3,11])o.push(d&1?[x0,q+3,a,x0+4,q+4,a+2,m]:[a,q+3,z0,a+2,q+4,z0+4,m])}break}const ns=sh!=='east_west',c=sh.includes('_')&&!['north_south','east_west'].includes(sh);if(!c)for(const a of[1,6,11])o.push(ns?[2,0,a,14,1,a+3,w]:[a,0,2,a+3,1,14,w]);if(!c)for(const a of[3,11])o.push(ns?[a,1,0,a+2,2,16,m]:[0,1,a,16,2,a+2,m]);else{const s0=sh.startsWith('south'),e=sh.endsWith('east');o.push([3,0,3,13,1,13,w]);for(const a of[3,11]){o.push([a,1,s0?a:0,a+2,2,s0?16:a+2,m]);o.push([e?a:0,1,a,e?16:a+2,2,a+2,m])}}break}
    case'kelp':{const k=b.name==='seagrass'?TI.seagrass:TI.kelp;o=[[2,0,7.5,14,16,8.5,k],[7.5,0,2,8.5,16,14,k]]};break;
    case'lava':o=[[0,0,0,16,15.3,16]];break;
    case'composter':{const w=TI.spruce_planks;o=[[0,0,0,16,16,2],[0,0,14,16,16,16],[0,0,2,2,16,14],[14,0,2,16,16,14],[2,0,2,14,6,14,TI.dirt]].map(q=>q[6]===undefined?[...q,w]:q);break}
    case'lectern':{const w=TI.oak_planks??TI.spruce_planks,ns=p.facing==='north'||p.facing==='south';o=[[0,0,0,16,2,16,w],[4,2,4,12,12,12,TI.bookshelf],ns?[0,12,2,16,15,14,w]:[2,12,0,14,15,16,w]];break}
    case'grindstone':{const s=TI.stone??TI.andesite,ns=p.facing==='north'||p.facing==='south';o=ns?[[4,4,2,12,16,14,s],[2,0,6,4,12,10,TI.dark_oak_planks],[12,0,6,14,12,10,TI.dark_oak_planks]]:[[2,4,4,14,16,12,s],[6,0,2,10,12,4,TI.dark_oak_planks],[6,0,12,10,12,14,TI.dark_oak_planks]];break}
    case'stonecutter':{const ns=p.facing==='north'||p.facing==='south';o=[[0,0,0,16,9,16,TI.stone??TI.andesite],ns?[1,9,7,15,15,9,TI.iron]:[7,9,1,9,15,15,TI.iron]];break}
    case'farmland':o=[[0,0,0,16,15,16]];break;
    case'crop':{const c=TI[b.name];o=[[3,0,3,4,12,4,c],[11,0,4,12,13,5,c],[7,0,8,8,14,9,c],[4,0,11,5,12,12,c],[12,0,12,13,13,13,c]];break}
    case'carpet':o=[[0,0,0,16,b.name==='snow'?2:1,16]];break;
    case'wire':{const w=TI.redstone_wire,on=k=>p[k]!=='none';o=[[6,0,6,10,.6,10,w]];if(on('north'))o.push([7,0,0,9,.6,6,w]);if(on('south'))o.push([7,0,10,9,.6,16,w]);if(on('west'))o.push([0,0,7,6,.6,9,w]);if(on('east'))o.push([10,0,7,16,.6,9,w]);break}
    case'lever':{const c=TI.cobblestone,w=TI.oak_planks??TI.spruce_planks;if(p.face==='floor')o=[[5,0,4,11,3,12,c],p.powered==='true'?[7,3,9,9,11,11,w]:[7,3,5,9,11,7,w]];else{const u=p.powered==='true'?0:8,B0=side(opp(f),3).slice(),L=side(opp(f),10).slice(),i=f&1?2:0;B0[i]=5;B0[i+3]=11;B0[1]=4;B0[4]=12;L[i]=7;L[i+3]=9;L[1]=u===0?3:9;L[4]=u===0?6:12;o=[[...B0,c],[...L,w]]}break}
    case'piston':{const F6={up:[0,1,0],down:[0,-1,0],north:[0,0,-1],south:[0,0,1],east:[1,0,0],west:[-1,0,0]}[p.facing],ax=F6.findIndex(v=>v),sg=F6[ax],bx=(a,b,q)=>{const e=[0,0,0,16,16,16];for(let i=0;i<3;i++)if(i!==ax){e[i]=q;e[i+3]=16-q}const lo=sg>0?a:16-b,hi=sg>0?b:16-a;e[ax]=lo;e[ax+3]=hi;return e},st=TI.furnace_side??TI.cobblestone,wd=TI.oak_planks??TI.spruce_planks;if(b.name==='piston')o=[[...bx(0,12,0),st],[...bx(12,16,0),wd]];else if(b.name==='piston_head')o=[[...bx(12,16,0),wd],[...bx(0,12,6),wd]];else o=p.extended==='true'?[[...bx(0,12,0),st]]:[[...bx(0,12,0),st],[...bx(12,16,0),wd]];break}
    case'sign':{const q=side(opp(f),2).slice(),i=f&1?2:0,k=f&1?0:2,w=TI.dark_oak_planks;q[1]=4;q[4]=13;o=[q];for(const y of[6,8.4,10.8]){const e=q.slice();e[1]=y;e[4]=y+1;e[i]=y===8.4?4:3;e[i+3]=y===8.4?12:13;if(q[k]===0)e[k+3]=2.3;else e[k]=13.7;o.push([...e,w])}break}
    case'vine':for(let d=0;d<4;d++)if(p[DIRN[d]]==='true'){const q=side(d,1);o.push(q)}break;
    case'cobweb':o=[[0,0,7.8,16,16,8.2],[7.8,0,0,8.2,16,16]];break;
    case'anvil':{const ns=!(f&1),m=TI.iron_ore!==undefined?TI.gray_concrete:TI.iron;o=ns?[[2,0,2,14,4,14,m],[4,4,5,12,5,11,m],[6,5,4,10,10,12,m],[3,10,0,13,16,16,m]]:[[2,0,2,14,4,14,m],[5,4,4,11,5,12,m],[4,5,6,12,10,10,m],[0,10,3,16,16,13,m]];break}
    case'stand':o=[[1,0,5,7,2,11],[9,0,1,15,2,7],[9,0,9,15,2,15],[7,0,7,9,14,9,TI.ochre_froglight??TI.gold_block]];break;
    case'gate':{const ns=!(f&1),w=(a,b,c,d)=>o.push(ns?[a,b,7,c,d,9]:[7,b,a,9,d,c]);w(0,5,2,16);w(14,5,16,16);w(6,6,10,15);w(2,6,6,9);w(2,12,6,15);w(10,6,14,9);w(10,12,14,15);break}
    case'hopper':{const d=p.facing==='down'?[6,0,6,10,4,10]:p.facing==='north'?[6,4,0,10,8,6]:p.facing==='south'?[6,4,10,10,8,16]:p.facing==='east'?[10,4,6,16,8,10]:[0,4,6,6,8,10];o=[[0,10,0,16,16,2],[0,10,14,16,16,16],[0,10,2,2,16,14],[14,10,2,16,16,14],[2,10,2,14,11,14],[4,4,4,12,10,12],d];break}
    case'detector':o=[[0,0,0,16,6,16]];break;
    case'cactus':o=[[1,0,1,15,16,15]];break;
    case'bamboo':o=[[7,0,7,9,16,9]];if(p.leaves!=='none')o.push([2,8,7,14,14,8,TI.bamboo_leaf],[7,6,2,8,12,14,TI.bamboo_leaf]);break;
    case'rod':o=p.facing==='up'||p.facing==='down'?[[7,0,7,9,16,9],p.facing==='up'?[6,0,6,10,1,10]:[6,15,6,10,16,10]]:p.facing==='east'||p.facing==='west'?[[0,7,7,16,9,9]]:[[7,7,0,9,9,16]];break;
    case'water':o=[[0,0,0,16,p.level&&p.level!=='0'?Math.max(2,14.6-p.level*1.75):15.4,16]];break;
    case'slab':o=[p.type==='top'?[0,8,0,16,16,16]:[0,0,0,16,8,16]];break;
    case'stairs':{const top=p.half==='top',y=top?0:8,U=q=>{q=[...q];q[1]=y;q[4]=y+8;return q},F=side(f,8),L=side(ccw(f),8),R=side(cw(f),8),K=side(opp(f),8),s=p.shape||'straight';
      o=[top?[0,8,0,16,16,16]:[0,0,0,16,8,16]];
      if(s==='straight')o.push(U(F));else if(s==='outer_left')o.push(U(meet(F,L)));else if(s==='outer_right')o.push(U(meet(F,R)));else o.push(U(F),U(meet(K,s==='inner_left'?L:R)));break}
    case'door':o=[side(opp(f),3)];break;
    case'trapdoor':o=[p.open==='true'?side(opp(f),3):[0,p.half==='top'?13:0,0,16,p.half==='top'?16:3,16]];break;
    case'ladder':{const s=side(opp(f),2);for(const y of[2,6,10,14]){const q=[...s];q[1]=y-1;q[4]=y+1;o.push(q)}for(const e of[side(cw(f),3),side(ccw(f),3)])o.push(meet(s,e));break}
    case'pane':case'fence':case'wall':{const t=b.kind==='pane'?1:b.kind==='fence'?2:4;if(b.kind!=='pane')o.push([8-t,0,8-t,8+t,16,8+t]);let any=0;
      for(let d=0;d<4;d++){if(p[DIRN[d]]!=='true'&&p[DIRN[d]]!=='low')continue;any=1;const s=side(d,8-(b.kind==='pane'?0:t)),mk=(y0,y1,h)=>{const q=[...s];q[1]=y0;q[4]=y1;if(d&1){q[2]=8-h;q[5]=8+h}else{q[0]=8-h;q[3]=8+h}o.push(q)};
        if(b.kind==='pane')mk(0,16,1);else if(b.kind==='fence'){mk(6,9,1);mk(12,15,1)}else mk(0,14,3)}
      if(b.kind==='pane'){const on=k=>p[DIRN[k]]==='true';if(on(0)&&on(2)){o=o.filter(q=>q[3]-q[0]>2);o.push([7,0,0,9,16,16])}if(on(1)&&on(3)){o=o.filter(q=>q[5]-q[2]>2);o.push([0,0,7,16,16,9])}} // straight panes are one sheet, without a seam
      if(b.kind==='pane'&&!any)o.push([7,0,7,9,16,9]);break}
    case'lantern':o=p.hanging==='true'?[[5,1,5,11,8,11],[6,8,6,10,10,10],[7,10,7,9,16,9]]:[[5,0,5,11,7,11],[6,7,6,10,9,10]];break;
    case'lily_pad':o=[[1,0,1,15,1,15]];break;
    case'sugar_cane':o=[[3,0,4,5,16,6],[10,0,3,12,16,5],[6,0,10,8,16,12],[11,0,11,13,14,13]];break;
    case'campfire':{const EM=b.name==='soul_campfire'?TI.soul_ember:TI.ember;o=[[1,0,0,5,4,16,TI.spruce_log],[11,0,0,15,4,16,TI.spruce_log],[0,4,1,16,8,5,TI.spruce_log],[0,4,11,16,8,15,TI.spruce_log],[5,1,5,11,11,11,EM],[6,11,6,10,15,10,EM]];break}
    case'pot':o=[[5,0,5,11,6,11,TI.pot]];if(b.name!=='flower_pot')o.push([7,6,7,9,10,9,TI.stem],[5,10,5,11,14,11,TI[b.name.slice(7)]]);break;
    case'button':{const q=side(opp(f),2);q[1]=6;q[4]=10;if(f&1){q[2]=5;q[5]=11}else{q[0]=5;q[3]=11}o=[q];break}
    case'plant':o=b.name==='fern'?[[7,0,3,9,10,13],[3,0,7,13,8,9]]:[[7,0,7,9,7,9,TI.stem],[5,7,5,11,11,11,TI[b.name]]];break;
  }
  return boxCache[id]=o;
}

