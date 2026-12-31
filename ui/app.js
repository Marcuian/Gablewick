{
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

/* ---------- 7. Scene ---------- */
const $=i=>document.getElementById(i), cv=$('view'), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true}), scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(32,1,1,3600);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const sun=new THREE.DirectionalLight('#fff',2), hemi=new THREE.HemisphereLight('#fff','#777',1.4);scene.add(sun,sun.target,hemi);
sun.castShadow=true;sun.shadow.mapSize.set(6000,6000);sun.shadow.bias=-.0006;sun.shadow.normalBias=.35;
const tex=new THREE.DataArrayTexture(new Uint8Array(TILES.length*1024),16,16,TILES.length);TILES.forEach((t,i)=>tex.image.data.set(t,i*1024));
tex.magFilter=THREE.NearestFilter;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.colorSpace=THREE.SRGBColorSpace;tex.needsUpdate=true;
const glow={value:0},mat=new THREE.MeshLambertMaterial(),glassMat=new THREE.MeshLambertMaterial({transparent:true,depthWrite:false}),glassDepth=new THREE.MeshBasicMaterial({colorWrite:false,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2}); // only the nearest sheet of glass is drawn
mat.onBeforeCompile=glassMat.onBeforeCompile=s=>{
  s.uniforms.tiles={value:tex};s.uniforms.glow=glow;s.uniforms.clock=clock;s.uniforms.popId=popU.id;s.uniforms.popC=popU.c;s.uniforms.popE=popU.e;
  s.vertexShader='attribute vec4 tl,ex;uniform float popId,popE;uniform vec3 popC;varying vec4 vT;varying vec3 vW;varying float vA;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvT=vec4(tl.xy/64.,tl.z,tl.w/100.);vA=ex.x/255.;if(popId>.5&&abs(ex.y-popId)<.5){float f=modelMatrix[0][0];vec3 o=modelMatrix[3].xyz,w=transformed*f+o;w=popC+(w-popC)*vec3(2.-popE,popE,2.-popE);transformed=(w-o)/f;}vW=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader='precision highp sampler2DArray;uniform sampler2DArray tiles;uniform float glow,clock;varying vec4 vT;varying vec3 vW;varying float vA;\n'+s.fragmentShader
    .replace('#include <map_fragment>','vec4 tc=texture(tiles,vec3(vT.xy,floor(vT.z+.5)));if(tc.a<.2)discard;diffuseColor*=tc;diffuseColor.rgb*=vA;if(abs(vT.z-'+TI.water+'.)<.5){vec2 q=floor(vW.xz*8.)/8.;float w=sin(q.x*.9+clock*1.1)*sin(q.y*.7-clock*.8)+.6*sin(q.x*2.3-q.y*1.7+clock*1.6);diffuseColor.rgb*=1.+.09*w;diffuseColor.rgb+=.10*step(1.18,w);diffuseColor.a=.66;}diffuseColor.a=mix(diffuseColor.a,.93,clamp(vT.w*glow*.7,0.,1.));')
    .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vT.w>1.99?(vT.w-2.)*glow*tc.rgb:vT.w*glow*vec3(1.,.55,.16)*(.35+tc.r);');
};
const GLOWS={redstone_lamp:2.6,jack_o_lantern:2.6,lava:3,magma_block:2.4,verdant_froglight:3,glass_pane:1,lantern:1.6,campfire:1.6,soul_lantern:1.8,soul_ember:2.2,sea_lantern:2.8,end_rod:2.8,glowstone:2.8,shroomlight:2.9,pearlescent_froglight:3,verdant_froglight:3,ochre_froglight:3,white_stained_glass_pane:1}, HALF=WS/2; // 2 and up: lit in the block's own colour
for(const h of HUES)GLOWS[h+'_stained_glass']=GLOWS[h+'_stained_glass_pane']=h==='black'?0:h==='light_blue'?2.35:2.9;GLOWS.white_stained_glass_pane=1;for(const h of HUES)if(GLOWS[h+'_stained_glass_pane']>2)GLOWS[h+'_stained_glass_pane']=2.5;GLOWS.gray_stained_glass_pane=GLOWS.black_stained_glass_pane=.55;
const clearId=[],seeThrough=id=>clearId[id]??(clearId[id]=/(^|_stained_)glass(_pane)?$|^water$|^bubble_column$/.test(REG[id].name));
const gc=document.createElement('canvas');gc.width=gc.height=128;
{const x=gc.getContext('2d');for(let i=0;i<64;i++)for(let j=0;j<64;j++){const v=rnd(i,1,j)*14;x.fillStyle=`rgb(${120+v},${163+v},${82+v*.6})`;x.fillRect(i*2,j*2,2,2)}}
const gt=new THREE.CanvasTexture(gc);gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.colorSpace=THREE.SRGBColorSpace;gt.magFilter=THREE.NearestFilter;gt.anisotropy=4;gt.repeat.set(6000/64,6000/64);
const lawn=new THREE.Mesh(new THREE.PlaneGeometry(6000,6000).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map:gt}));lawn.position.y=-.06;lawn.receiveShadow=true;scene.add(lawn);
const lawns={},LAWN={spring:[128,172,84,16],summer:[120,163,82,14],autumn:[150,152,78,18],winter:[240,245,246,7]};
function lawnLook(){const q=town.season||'summer';if(!lawns[q]){const [r,g,b,a]=LAWN[q],c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');for(let i=0;i<64;i++)for(let j=0;j<64;j++){const v=rnd(i,1,j)*a;x.fillStyle=`rgb(${r+v},${g+v},${b+v*.6})`;x.fillRect(i*2,j*2,2,2)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.NearestFilter;t.anisotropy=4;t.repeat.copy(gt.repeat);lawns[q]=t}
  if(lawn.material.map!==lawns[q]){for(const n of['grass_block','grass_side']){const k=TI[n],d=tex.image.data,[r,g,b]=LAWN[q],[r0,g0,b0]=LAWN.summer,src=TILES[k];for(let i=0;i<1024;i+=4){const green=src[i+1]>src[i]+8,at=k*1024+i;d[at]=green?Math.min(255,src[i]*r/r0):src[i];d[at+1]=green?Math.min(255,src[i+1]*g/g0):src[i+1];d[at+2]=green?Math.min(255,src[i+2]*b/b0):src[i+2]}}tex.needsUpdate=true;lawn.material.map=lawns[q];lawn.material.needsUpdate=true;grid.material.color.set(q==='winter'?'#8fa3ad':'#e9f3c2');flakes.visible=q==='winter'}}
const FLAKES=900,flakes=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({color:'#ffffff',size:2.4,sizeAttenuation:false,transparent:true,opacity:.85,depthWrite:false}));{const a=new Float32Array(FLAKES*3);for(let i=0;i<FLAKES;i++){a[i*3]=rnd(i,1,2,510);a[i*3+1]=rnd(i,2,2,510);a[i*3+2]=rnd(i,3,2,510)}flakes.userData.a=a;flakes.geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(FLAKES*3),3));flakes.frustumCulled=false;flakes.visible=false;scene.add(flakes)}
function snowfall(t){ // only while Motion is on; never exported
  if(!flakes.visible)return;const a=flakes.userData.a,p=flakes.geometry.attributes.position,R=Math.max(40,Math.min(160,view.d)),wrap=v=>v-Math.floor(v);for(let i=0;i<FLAKES;i++){const f=.05+a[i*3]*.04;p.setXYZ(i,view.x+(wrap(a[i*3]+Math.sin(t*.3+i)*.01)-.5)*R*1.6,wrap(a[i*3+1]-t*f)*R*.7,view.z+(wrap(a[i*3+2]+t*.006)-.5)*R*1.6)}p.needsUpdate=true}
const grid=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#e9f3c2',transparent:true,opacity:.22}));scene.add(grid);
const ghost=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1,1,1)),new THREE.LineBasicMaterial({color:'#fff'}));ghost.visible=false;scene.add(ghost);
const face=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.16,depthWrite:false}));face.visible=false;scene.add(face);

const trail=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#fff',depthTest:false}));trail.visible=false;trail.renderOrder=9;scene.add(trail);
let theme=0,ver=0,town=newTown(),size=1,paint=1,tool='build',G=null,undo=[],redo=[],night=false,hour=12,only=null,choosing=false,sound=true,cutY=1e9,turn=0,nid=1,age=0;
let variant={block:'add',nature:1,river:1,ridge:1,shape:'round',redstone:'sorter',shop:'tavern',wall:3,street:0,district:'town',terrain:0,stairs:0,bridge:0,path:1,deck:0,canopy:0,decor:'tree',landmark:'chapel'};
let walker=null,deep=false,clip=null,quiet=false,lastFinds=new Set(),justFound=false;const found=new Set();
let pops=null,dirty=true,span=70;
let view={t:.72,p:.5,d:200,x:-10,y:9,z:-6}; // turn, pitch, distance, target
const col=new THREE.Color();

const nice=n=>n.replace(/_/g,' ').replace(/^./,c=>c.toUpperCase());
const TUBE=/^(purple|cyan|lime|orange|magenta|yellow|red|light_blue)_concrete$/; // light tubes of the cyberpunk theme
const sameGlass=(b,id,ax)=>{if(!id)return false;if(b.kind==='water'&&REG[id].kind==='kelp')return true;if(!seeThrough(id))return false;const n=REG[id];return n.kind===b.kind&&(b.kind==='water'||b.kind==='cube'||ax!==1||['north','east','south','west'].every(k=>b.p[k]!=='true'||n.p[k]==='true'))};
/* ---------- Drawing the town, one square of land (24 by 24 blocks) at a time ----------
   Each square is one mesh of outsides, one of glass and, when you are close enough to look in, one of insides.
   Vertices are packed into 24 bytes, and every square shares one list of triangles.                         */
const FINE=32, groups=new Array(CN*CN).fill(null), dirtySq=new Set(), ENC=new Uint8Array(VOL); // ENC marks air that only the people indoors ever see
let quadIx=new THREE.BufferAttribute(new Uint32Array(0),1), inner0=new Set(), smokes=[], popN=0, entCache=new Map();
const popU={id:{value:0},c:{value:new THREE.Vector3()},e:{value:1}}, sqMid=c=>[(c%CN+.5)*CH-HALF,(Math.floor(c/CN)+.5)*CH-HALF];
function quadsFor(n){if(quadIx.count>=n*6)return quadIx;n=Math.max(65536,Math.ceil(n*1.4));const a=new Uint32Array(n*6);for(let i=0;i<n;i++)a.set([i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3],i*6);for(const g of groups)if(g)for(const m of g.list)if(m.geometry.index)m.geometry.setIndex(null);quadIx=new THREE.BufferAttribute(a,1);for(const g of groups)if(g)for(const m of g.list)m.geometry.setIndex(quadIx);return quadIx}
class Buf{ // grows as it fills and is used again for the next square
  constructor(){this.n=0;this.cap=4096;this.p=new Int16Array(this.cap*4);this.t=new Int16Array(this.cap*4);this.k=new Int8Array(this.cap*4);this.x=new Uint8Array(this.cap*4)}
  room(){if(this.n+4<=this.cap)return;this.cap*=2;for(const f of['p','t','k','x']){const a=new this[f].constructor(this.cap*4);a.set(this[f]);this[f]=a}}
}
const BUFS={out:new Buf(),glass:new Buf(),inside:new Buf(),back:new Buf()};
// what a block is for drawing: 1 hides its neighbours, 2 glass, 4 a whole cube, 8 air can pass
const SORT=[],sortOf=id=>SORT[id]??(SORT[id]=(b=>{const o=isOp(id),g=seeThrough(id);return(o&&!g?1:0)|(g?2:0)|(b.kind==='cube'?4:0)|(!id||!o&&!g&&!['door','stairs','slab'].includes(b.kind)?8:0)})(REG[id]));
const STEP=[1,DX*DZ,DX]; // one block along x, y and z
const ROOFY=new Uint8Array(LAYER); // how high the topmost block of each column stands
function closeIn(list){ // finds the air that is shut inside houses and attics: air from which no sky can be reached
  const {vox,occ,tc}=G,LY=LAYER,N6=[LY,-LY,1,-1,DX,-DX],mine=new Set(list),seen=[],q=[];
  if(list.length>200){ENC.fill(0);ROOFY.fill(0)}
  else for(const c of list){const x0=c%CN*CH+P,z0=Math.floor(c/CN)*CH+P;for(let z=z0;z<z0+CH;z++){ROOFY.fill(0,z*DX+x0,z*DX+x0+CH);for(let y=0;y<DY;y++){const i=y*LY+z*DX+x0;ENC.fill(0,i,i+CH)}}}
  for(const c of list)for(const i of tc[c])if(!(sortOf(vox[i])&8)){const k=i%LY,y=Math.floor(i/LY);if(y>ROOFY[k])ROOFY[k]=y}
  for(const c of list)for(const s of tc[c]){if(!occ[s]||ENC[s]||!(sortOf(vox[s])&8))continue;
    let open=false;q.length=0;q.push(s);ENC[s]=1;
    for(let n=0;n<q.length&&!open;n++){const i=q[n];if(Math.floor(i/LY)>ROOFY[i%LY]||n>6000){open=true;break}
      for(const d of N6){const j=i+d;if(j<0||j>=VOL||ENC[j]===1||!(sortOf(vox[j])&8))continue;if(ENC[j]===3||!mine.has(CHUNKS[j%LY])){open=true;break}ENC[j]=1;q.push(j)}}
    if(open)for(const i of q){ENC[i]=3;seen.push(i)}
  }
  for(const i of seen)ENC[i]=0;
  for(const c of list)for(const i of tc[c]){const s=sortOf(vox[i]);if(s&(1|2|4|8))continue;let shut=false,free=false;for(const d of N6){const j=i+d;if(sortOf(vox[j]||0)&8){if(ENC[j]===1)shut=true;else free=true}}if(shut&&!free)ENC[i]=2}
}
const DARK=()=>TI.window_dark??(TI.window_dark=TI.black_concrete??0);
function meshSquare(c,inside){ // inside: build only what is indoors
  const {vox,own,ents}=G,list=G.tc[c],cx=c%CN*CH,cz=Math.floor(c/CN)*CH;for(const k in BUFS)BUFS[k].n=0;
  const {out,glass,inside:inn,back}=BUFS,cap=cutY>=1e9?DY:cutY,LY=DX*DZ,top=(cap+YB)*LY,at=j=>j>=top?0:vox[j]||0,op=j=>j<top&&sortOf(vox[j]||0)&1;let lo=1e9,hi=-1e9;
  const buried=G.world?j=>{if(j<YB*LY||vox[j]||own[j]!==NONE)return false;const n=j%LY;return Math.floor(j/LY)-YB<G.ht(n%DX-P,Math.floor(n/DX)-P)}:null;
  const k=[0,0,0],ao=[1,1,1,1],V=[[0,0],[1,0],[1,1],[0,1]];
  for(const i of list){
    const id=vox[i];if(!id||i>=top)continue;const s=sortOf(id),i2=Math.floor(i/LY),y=i2-YB;
    if((s&4)&&op(i+1)&&op(i-1)&&op(i+LY)&&op(i-LY)&&op(i+DX)&&op(i-DX))continue;
    const b=REG[id],enc=ENC[i];if(inside&&enc===0&&!ENC[i+1]&&!ENC[i-1]&&!ENC[i+LY]&&!ENC[i-LY]&&!ENC[i+DX]&&!ENC[i-DX])continue;
    const x=i%DX-P,z=Math.floor(i/DX)%DZ-P;if(!deep&&(y<-1||y===-1&&b.name!=='water'&&s&4&&op(x+P+DX*(z+P+DZ*YB))))continue; // under the meadow: exported, never seen
    const o=own[i],ent=ents[o];if(ent.cell&&ent.Y>=cutY)continue;
    const clr=s&2,full=s&4,tubes=(ent.m?ent.m.t:ent.item?.th)===5,gl=Math.round(100*(tubes&&TUBE.test(b.name)?3.3:GLOWS[b.name]||0)*(b.kind!=='pane'||rnd(ent.cell?ent.X+ent.M:x>>3,y,ent.cell?ent.Z+ent.M:z>>3,12)<.8?1:.12)),pop=popOf.get(o)||0;
    if(y<lo)lo=y;if(y>hi)hi=y;
    const wetUp=b.kind==='water'&&['water','kelp'].includes(REG[at(i+LY)].kind);
    for(const q of boxes(id))for(let ax=0;ax<3;ax++)for(let sd=0;sd<2;sd++){
      if(wetUp&&ax===1&&sd)continue;
      const e=q[ax+sd*3],edge=e===(sd?16:0),j=i+(sd?STEP[ax]:-STEP[ax]);
      let hid=enc;if(edge){if(y===-YB+1&&ax===1&&!sd)continue;const n=at(j);if(buried&&buried(j))continue;if(op(j)||clr&&sameGlass(b,n,ax))continue;hid=j<top&&ENC[j]||enc===1||enc===2?1:0}
      if(clr&&!enc)hid=0;
      if(!inside&&clr&&edge&&ENC[j]===1)hid=0;
      if(!!hid!==!!inside)continue;
      const B0=inside?inn:clr?glass:out;B0.room();
      const u=(ax+1)%3,v=(ax+2)%3,ti=q[6]??tileFor(b,ax),rot=b.p.axis&&'xyz'.indexOf(b.p.axis)!==ax&&(ax===1?b.p.axis==='x':b.p.axis!=='y');
      if(full){const U=STEP[u],W=STEP[v];for(let n=0;n<4;n++){const a=V[n][0]?U:-U,d=V[n][1]?W:-W,A=op(j+a),C=op(j+d),D=op(j+a+d);ao[n]=A&&C?.49:1-.17*(A+C+D)}}else ao[0]=ao[1]=ao[2]=ao[3]=1;
      const st=ao[0]+ao[2]>ao[1]+ao[3]?0:1;
      for(let m=0;m<4;m++){
        const w=sd?(st+m)&3:(st+4-m)&3,[a,d]=V[w],n=B0.n*4;
        k[ax]=e;k[u]=q[u+a*3];k[v]=q[v+d*3];
        B0.p[n]=(x-cx)*FINE+k[0]*2;B0.p[n+1]=y*FINE+k[1]*2;B0.p[n+2]=(z-cz)*FINE+k[2]*2;B0.k[n]=B0.k[n+1]=B0.k[n+2]=0;B0.k[n+ax]=sd?127:-127;
        let uu=ax===0?k[2]:k[0],vv=ax===1?k[2]:16-k[1];if(rot){const t=uu;uu=vv;vv=t}
        B0.t[n]=uu*4;B0.t[n+1]=vv*4;B0.t[n+2]=ti;B0.t[n+3]=gl;B0.x[n]=ao[w]*255;B0.x[n+1]=pop;B0.n++;
      }
    }
    // a dim room behind every window, for when the real one is not drawn
    if(!inside&&clr)for(let ax=0;ax<3;ax++)for(let sd=0;sd<2;sd++){
      const j=i+(sd?STEP[ax]:-STEP[ax]);if(ENC[j]!==1||j>=top)continue;back.room();const u=(ax+1)%3,v=(ax+2)%3;
      for(let m=0;m<4;m++){const w=sd?3-m:m,n=back.n*4;k[ax]=sd?16:0;k[u]=V[w][0]*16;k[v]=V[w][1]*16;
        back.p[n]=(x-cx)*FINE+k[0]*2;back.p[n+1]=y*FINE+k[1]*2;back.p[n+2]=(z-cz)*FINE+k[2]*2;back.k[n]=back.k[n+1]=back.k[n+2]=0;back.k[n+ax]=sd?-127:127;back.t[n]=V[w][0]*64;back.t[n+1]=V[w][1]*64;back.t[n+2]=DARK();back.t[n+3]=0;back.x[n]=255;back.x[n+1]=pop;back.n++}
    }
  }
  let g=groups[c];
  if(!g){g=groups[c]={list:[],o:new THREE.Group()};const mk=(m,order,sh)=>{const e=new THREE.Mesh(new THREE.BufferGeometry(),m);e.castShadow=!!sh;e.receiveShadow=m!==glassDepth;e.renderOrder=order;e.visible=false;e.frustumCulled=true;g.o.add(e);g.list.push(e);return e};g.out=mk(mat,0,1);g.glass=mk(glassMat,2);g.depth=mk(glassDepth,1);g.back=mk(mat,0);g.inside=mk(mat,0);g.o.position.set(cx-HALF,0,cz-HALF);g.o.scale.setScalar(1/FINE);g.o.updateMatrixWorld(true);scene.add(g.o)}
  const put=(m,B)=>{const old=m.geometry;old.index=null;old.dispose();const ge=new THREE.BufferGeometry(),n=B.n;ge.userData.n=n;if(n){
      ge.setAttribute('position',new THREE.BufferAttribute(B.p.slice(0,n*4),4));ge.setAttribute('normal',new THREE.BufferAttribute(B.k.slice(0,n*4),4,true));ge.setAttribute('tl',new THREE.BufferAttribute(B.t.slice(0,n*4),4));ge.setAttribute('ex',new THREE.BufferAttribute(B.x.slice(0,n*4),4));
      ge.setIndex(quadsFor(n/4));ge.setDrawRange(0,n/4*6);const r=CH/2+4,h=(hi-lo+2)/2;ge.boundingSphere=new THREE.Sphere(new THREE.Vector3(CH/2,lo+h,CH/2).multiplyScalar(FINE),Math.hypot(r,r,h)*FINE)}m.geometry=ge;return n>0};
  if(inside)g.hasIn=put(g.inside,inn);
  else{g.out.visible=put(g.out,out);const v=put(g.glass,glass);if(v){g.depth.geometry=g.glass.geometry}g.glass.visible=g.depth.visible=v;g.hasBack=put(g.back,back);g.fresh=true}
}
const popOf=new Map(); // thing -> number of the wobble it takes part in
function seeInside(){ // indoors is only drawn where you can look in
  const all=walker||cutY<1e9||G.byKey.size<360,lim=walker?70:cutY<1e9?Math.max(150,view.d*1.1):all?1e9:150,p=walker?[walker.x-HALF,walker.z-HALF]:cutY<1e9?[view.x,view.z]:[cam.position.x,cam.position.z],y=all?0:cam.position.y,want=[];
  for(let c=0;c<groups.length;c++){const g=groups[c];if(!g||!g.fresh)continue;const[x,z]=sqMid(c),d=Math.hypot(x-p[0],z-p[1],Math.max(0,y-20)),near=d<lim+(g.seen?14:0);if(near&&g.stale!==false)want.push([d,c]);else{const on=near&&g.hasIn;if(g.inside.visible!==!!on||g.back.visible!==(!near&&g.hasBack)){g.inside.visible=!!on;g.back.visible=!near&&!!g.hasBack;dirty=true}}g.seen=near;
    if(!near&&g.hasIn&&d>lim*2.2){g.inside.geometry.index=null;g.inside.geometry.dispose();g.inside.geometry=new THREE.BufferGeometry();g.hasIn=false;g.stale=true}}
  return want.sort((a,b)=>a[0]-b[0]);
}
function work(ms){ // builds waiting squares, nearest first, for so many milliseconds
  const t0=performance.now();let n=0;
  if(dirtySq.size){const x=walker?walker.x-HALF:view.x,z=walker?walker.z-HALF:view.z,l=[...dirtySq].map(c=>{const[a,b]=sqMid(c);return[Math.hypot(a-x,b-z),c]}).sort((a,b)=>a[0]-b[0]);
    for(const[,c]of l){if(n&&performance.now()-t0>ms)break;dirtySq.delete(c);if(!G.tc[c].length&&!groups[c])continue;meshSquare(c,false);groups[c].stale=true;n++}}
  if(!dirtySq.size||n)for(const[,c]of seeInside()){if(n&&performance.now()-t0>ms)break;if(dirtySq.has(c))continue;const g=groups[c];meshSquare(c,true);g.stale=false;g.inside.visible=g.hasIn;g.back.visible=false;n++}
  if(n){R.shadowMap.needsUpdate=true;dirty=true}return n;
}
const flush=()=>{while(work(1e9));};
const OPTS=()=>({inside:$('o-inside').checked,furn:$('o-furn').checked,cheap:!!town.cheap,season:town.season||'',selflit:!!town.selflit,dv:VERSIONS[ver].dv});
function regen(fully){ // brings the blocks up to date with the plan of the town
  if(fully)G=null;G=update(town,OPTS(),G);entCache.clear();
  if(G.dirty)for(const c of G.dirty){dirtySq.add(c);freshSq.add(c)}else for(let c=0;c<CN*CN;c++){dirtySq.add(c);freshSq.add(c)}
}
const freshSq=new Set(), alive=k=>G.ids.has(k)&&!G.dead.some(i=>'i'+i.id===k);
function blocksOf(k,box){ // every block of one thing
  const o=G.ids.get(k),r=[];if(o===undefined)return r;const e=G.ents[o],b=box||(e.item?itemBox(e.item,town):[e.X-9,e.Z-9,e.X+e.S+9,e.Z+e.S+9]);
  for(let z=Math.max(0,Math.floor(b[1]/CH));z<=Math.min(CN-1,Math.floor(b[3]/CH));z++)for(let x=Math.max(0,Math.floor(b[0]/CH));x<=Math.min(CN-1,Math.floor(b[2]/CH));x++)for(const i of G.tc[x+CN*z])if(G.own[i]===o&&G.vox[i])r.push(i);return r;
}
function entBox(k){let b=entCache.get(k);if(b!==undefined)return b;const l=blocksOf(k);if(!l.length)b=null;else{const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const i of l)[i%DX-P,Math.floor(i/(DX*DZ))-YB,Math.floor(i/DX)%DZ-P].forEach((v,n)=>{lo[n]=Math.min(lo[n],v);hi[n]=Math.max(hi[n],v+1)});b=[...lo,hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2]]}entCache.set(k,b);return b}
function rebuild(all){
  tidyKeys();regen();if(all)for(let c=0;c<CN*CN;c++)if(G.tc[c].length||groups[c])dirtySq.add(c);
  if(!G.dirty)lastFinds=new Set(all||quiet?G.finds:[...G.finds].filter(f=>lastFinds.has(f)));
  const got=all||quiet?[]:[...G.got].filter(f=>!lastFinds.has(f));for(const f of G.got)lastFinds.add(f);justFound=got.length>0;
  if(got.length){const fresh=got.filter(f=>ALLDISC.includes(f)&&!found.has(f));for(const f of fresh)found.add(f);if(fresh.length)try{localStorage.setItem('gablewick-found',JSON.stringify([...found]))}catch{}
    notice('Found: '+(fresh[0]||got[0])+'!'+(fresh.length?` ${found.size} of ${ALLDISC.length} discovered.`:'')+(STORY[fresh[0]||got[0]]?' '+STORY[fresh[0]||got[0]]:''));setTimeout(()=>plop(true),130)}
  // things that no longer have any blocks (their house is gone) are dropped
  if(G.dead.length){const dead=new Set(G.dead.map(i=>i.id));town.items=town.items.filter(i=>!dead.has(i.id));for(const id of dead){SEEN.items.delete(id);const o=G.ids.get('i'+id);if(o!==undefined){G.ents[o]={key:'none'};G.ids.delete('i'+id)}}}
  if(freshSq.size){closeIn([...freshSq]);smokeAt(freshSq);freshSq.clear()}
  let s=0;for(let c=0;c<CN*CN;c++)if(G.tc[c].length){const[x,z]=sqMid(c);s=Math.max(s,Math.abs(x)+CH/2,Math.abs(z)+CH/2)}s=Math.max(40,s)+12;if(Math.abs(s-span)>4){span=s;shade()}
  lawnLook();seasonName();hideDark();folkSoon();dirty=true;store();ui();
}
function fitGrid(){
  const {S}=SIZES[size],n=Math.floor(WS/S),e=n*S-HALF,v=[];for(let i=0;i<=n;i++)v.push(i*S-HALF,0,-HALF,i*S-HALF,0,e,-HALF,0,i*S-HALF,e,0,i*S-HALF);
  grid.geometry.dispose();grid.geometry=new THREE.BufferGeometry();grid.geometry.setAttribute('position',new THREE.Float32BufferAttribute(v,3));dirty=true;
}
// the sky through the day: each row is an hour with its colours and light
const DAY=[ // hour, sky, sun, strength, light from above, light from below, its strength, lamps
 [0,'#1b2444','#8ea6ff',.75,'#4a5a96','#222a3a',1.05,1.3],[4.8,'#1f2a4e','#8ea6ff',.7,'#52629c','#262e40',1.05,1.3],[6,'#d9a79a','#ffbd8c',2.3,'#d3c4dc','#7d7a68',1.5,.45],[7.5,'#c9dbe0','#ffdcae',2.2,'#d2e2f4','#87935f',1.4,.08],
 [10,'#bfdfe2','#ffe9c4',2.7,'#d6ecff','#8b9a62',1.5,0],[15,'#bfdfe2','#ffe9c4',2.7,'#d6ecff','#8b9a62',1.5,0],[17.6,'#f0c391','#ffc07e',2.7,'#e6d3d8','#8c8764',1.5,.12],[19,'#d98a6c','#ffa066',2.5,'#c8a8cc','#6d6670',1.45,.7],[20.2,'#4a4470','#9a8ad8',.8,'#5f619e','#2a2e40',1.05,1.2],[21.5,'#1b2444','#8ea6ff',.75,'#4a5a96','#222a3a',1.05,1.3],[24,'#1b2444','#8ea6ff',.75,'#4a5a96','#222a3a',1.05,1.3]];
const cA=new THREE.Color(),cB=new THREE.Color(),mixC=(a,b,k)=>cA.set(a).lerp(cB.set(b),k).clone();
function sunAt(){ // low in the east at six, high at noon, low in the west by evening; the moon has its own place
  if(hour<5.4||hour>19.8)return[-.5,.9,.55]; const k=(hour-5.4)/14.4,a=Math.PI*k;return[Math.cos(a)*.95,.22+Math.sin(a)*.8,.5];
}
let shadeAt=null,glowDay=0;
function shade(){ // the sharp shadows follow the view, in steps, so a whole city need not share one picture
  const r=walker?90:Math.min(span*1.25,Math.max(60,view.d*.62+30)),q=r/5,x=r>=span*1.2?0:Math.round((walker?walker.x-HALF:view.x)/q)*q,z=r>=span*1.2?0:Math.round((walker?walker.z-HALF:view.z)/q)*q,d=sunAt();
  if(shadeAt&&Math.abs(shadeAt[0]-r)<r*.18&&shadeAt[1]===x&&shadeAt[2]===z&&shadeAt[3]===hour)return;shadeAt=[r,x,z,hour];
  const s=sun.shadow.camera,D=r*2+140;s.left=s.bottom=-r;s.right=s.top=r;s.near=5;s.far=D*2;s.updateProjectionMatrix();sun.target.position.set(x,0,z);sun.target.updateMatrixWorld();sun.position.set(...d).normalize().multiplyScalar(D).add(sun.target.position);sun.shadow.normalBias=Math.max(.15,r/260);R.shadowMap.needsUpdate=true;dirty=true;
}
function mood(){
  let i=1;while(DAY[i][0]<hour)i++;const a=DAY[i-1],b=DAY[i],k=(hour-a[0])/(b[0]-a[0]||1),L=n=>a[n]+(b[n]-a[n])*k,sky=mixC(a[1],b[1],k);night=hour<5.6||hour>=19.6;
  scene.background=sky;scene.fog=new THREE.Fog(sky,700,2400);sun.color.copy(mixC(a[2],b[2],k));sun.intensity=L(3);hemi.color.copy(mixC(a[4],b[4],k));hemi.groundColor.copy(mixC(a[5],b[5],k));hemi.intensity=L(6);glow.value=glowDay=L(7);
  cloudMat.color.copy(sky).lerp(cB.set(night?'#2c3764':'#ffffff'),night?.6:.8);stars.material.opacity=Math.max(0,Math.min(1,(glow.value-.7)*1.8));stars.visible=stars.material.opacity>0;puffMat.color.set(night?'#6d7390':'#e9e6e0');
  const d=sunAt(),q=new THREE.Vector3(...d).normalize();disc.userData.d=q;disc.material.color.set(night?'#e6ecff':'#fff3c9');disc.scale.setScalar(night?170:220);
  shade();document.body.classList.toggle('night',night);document.body.style.background='#'+sky.getHexString();$('night').setAttribute('aria-pressed',night);$('hour').value=hour;$('hourv').textContent=String(Math.floor(hour)).padStart(2,'0')+':'+(hour%1?'30':'00');R.shadowMap.needsUpdate=true;dirty=true;
}
// stars, a square sun and moon, and blocky clouds; clouds only show when you are down among the houses
const stars=(()=>{const v=[];for(let i=0;i<700;i++){const a=rnd(i,1,3)*6.283,h=.05+rnd(i,2,3)*.95,r=Math.sqrt(1-h*h);v.push(Math.cos(a)*r*2400,h*2400,Math.sin(a)*r*2400)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));const p=new THREE.Points(g,new THREE.PointsMaterial({color:'#dfe6ff',size:2.2,sizeAttenuation:false,transparent:true,fog:false,depthWrite:false}));p.frustumCulled=false;p.renderOrder=-3;scene.add(p);return p})();
const disc=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({fog:false,depthWrite:false,transparent:true}));disc.renderOrder=-2;disc.frustumCulled=false;scene.add(disc);
const cloudMat=new THREE.MeshBasicMaterial({transparent:true,opacity:.75,fog:false,depthWrite:false}),clouds=new THREE.Group();
for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),cloudMat);m.scale.set(36+rnd(i,1,9)*70,7,22+rnd(i,2,9)*46);m.position.set((rnd(i,3,9)-.5)*1100,150+rnd(i,4,9)*22,(rnd(i,5,9)-.5)*1100);clouds.add(m)}scene.add(clouds);
// smoke: little cubes that rise, drift and shrink above every open fire
const clock={value:0},PUFF=7,puffMat=new THREE.MeshLambertMaterial({transparent:true,opacity:.55,depthWrite:false});
puffMat.onBeforeCompile=s=>{s.uniforms.clock=clock;s.vertexShader='uniform float clock;attribute vec4 rise;\n'+s.vertexShader.replace('#include <begin_vertex>','float k=fract(clock*.085+rise.x);float grow=(.25+k*1.1)*smoothstep(0.,.12,k)*(1.-smoothstep(.65,1.,k));vec3 transformed=position*grow*rise.z+vec3(sin(k*5.+rise.x*20.)*.35+k*k*2.6,k*rise.y,cos(k*4.+rise.x*31.)*.35+k*.8);')};
let puffs=null;
const FIRE=[],isFire=id=>FIRE[id]??(FIRE[id]=REG[id].kind==='campfire');
function smokeAt(sq){
  for(const c of sq||G.tc.keys()){smokes[c]=null;for(const i of G.tc[c]){if(!isFire(G.vox[i]))continue;const x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/(DX*DZ))-YB;let open=true;for(let r=1;r<9&&open;r++)if(isOp(G.get(x,y+r,z)))open=false;if(open)(smokes[c]??=[]).push([x,y,z,REG[G.vox[i]].p.signal_fire==='true'?17:9])}}
  if(puffs){scene.remove(puffs);puffs.geometry.dispose();puffs.dispose();puffs=null}
  let src=smokes.flatMap(l=>l||[]).filter(e=>e[1]<cutY);if(src.length>260)src=src.map(e=>[Math.hypot(e[0]-HALF-view.x,e[2]-HALF-view.z),e]).sort((a,b)=>a[0]-b[0]).map(e=>e[1]);
  src.length=Math.min(src.length,260);if(!src.length)return;
  const g=new THREE.BoxGeometry(1,1,1),r=new Float32Array(src.length*PUFF*4),m=new THREE.Matrix4();puffs=new THREE.InstancedMesh(g,puffMat,src.length*PUFF);
  src.forEach(([x,y,z,h],n)=>{for(let k=0;k<PUFF;k++){const i=n*PUFF+k;puffs.setMatrixAt(i,m.makeTranslation(x+.5-HALF,y+.8,z+.5-HALF));r.set([k/PUFF+rnd(x,y,z,k)*.1,h,h>9?1.25:.85,0],i*4)}});
  g.setAttribute('rise',new THREE.InstancedBufferAttribute(r,4));puffs.frustumCulled=false;puffs.renderOrder=3;scene.add(puffs);
}
let motion=!still&&!window.__quiet,lastDraw=0;
function live(t){ // keeps the picture moving, at most thirty times a second
  if(motion&&!document.hidden&&t-lastDraw>32){clock.value=t/1000;people(t/1000);snowfall(t/1000);clouds.position.x=(t/1000*1.3)%300-150;dirty=true}
  if(!dirty)return;lastDraw=t;stars.position.copy(cam.position);disc.position.copy(disc.userData.d).multiplyScalar(2200).add(cam.position);disc.lookAt(cam.position);clouds.visible=cam.position.y<105;
}
function aim(){const v=view;v.p=Math.max(.06,Math.min(1.5,v.p));v.d=Math.max(20,Math.min(1150,v.d));v.x=Math.max(-HALF,Math.min(HALF,v.x));v.z=Math.max(-HALF,Math.min(HALF,v.z));v.y=Math.max(0,Math.min(80,v.y));
  if(walker)return;cam.position.set(v.x+v.d*Math.cos(v.p)*Math.sin(v.t),v.y+v.d*Math.sin(v.p),v.z+v.d*Math.cos(v.p)*Math.cos(v.t));cam.lookAt(v.x,v.y,v.z);if(shadeAt)shade();dirty=true}
function fit(){const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h;cam.fov=walker?(w<h?85:70):w<h?48:32;cam.updateProjectionMatrix();dirty=true}
let stale=false;
function frame(t){
  if(stale){stale=false;rebuild()}
  if(walker){walkFrame(t);shade()}
  {const v=walker?town.rock.get(Math.floor(walker.x)+','+Math.floor(walker.z))||0:0,g=v>0&&walker.y<v%100?Math.max(1.25,glowDay):glowDay;if(Math.abs(g-glow.value)>.01){glow.value+=(g-glow.value)*.12;dirty=true}} // lamps come up when you walk into a cave
  work(window.__quiet?1e9:dirtySq.size>30?60:16);
  if(pops){const k=(t-pops.t)/320;if(k>=1){popU.id.value=0;pops=null}else{popU.id.value=pops.n;popU.c.value.copy(pops.c);popU.e.value=1+Math.sin(k*Math.PI*2.2)*(1-k)*.16}dirty=true}
  live(t);if(dirty){dirty=false;R.render(scene,cam)}requestAnimationFrame(frame);
}

/* ---------- 8. Where does the pointer land? ---------- */
const ray=new THREE.Raycaster(),mp=new THREE.Vector2();
function pick(e){
  const b=cv.getBoundingClientRect();mp.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(mp,cam);
  const o=ray.ray.origin,d=ray.ray.direction,lo=[-P,-1,-P],hi=[WS+P,DY-1,WS+P],O=[o.x+HALF,o.y,o.z+HALF],D=[d.x,d.y,d.z];let t0=0,t1=1e9;
  for(let i=0;i<3;i++){const a=(lo[i]-O[i])/D[i],b=(hi[i]-O[i])/D[i];t0=Math.max(t0,Math.min(a,b));t1=Math.min(t1,Math.max(a,b))}
  if(t0>t1)return null;t0+=1e-4;
  const p=O.map((v,i)=>Math.floor(v+D[i]*t0)),st=D.map(v=>v>0?1:-1),dt=D.map(v=>Math.abs(1/v)),tm=D.map((v,i)=>((v>0?p[i]+1:p[i])-O[i])/v);let t=t0,ax=1;
  for(let n=0;n<2400&&t<=t1;n++){
    const h=O.map((v,i)=>v+D[i]*t);
    if(p[1]<0){const x=Math.floor(h[0]),z=Math.floor(h[2]);return x<0||z<0||x>=WS||z>=WS?null:{ground:true,h,x,z,b:[x,-1,z],ax:1,sgn:1}}
    if(p[1]<cutY&&REG[G.get(...p)].kind!=='air'){const ent=G.ents[G.own[G.ix(...p)]];if(!(ent.cell&&ent.Y>=cutY)){if(!ent.cell&&!ent.item)return p[0]<0||p[2]<0||p[0]>=WS||p[2]>=WS?null:{ground:true,h,x:p[0],z:p[2],ax,b:[...p],sgn:-st[ax],over:p[1]>=2+G.ht(p[0],p[2])};return{ent,h,p:[...p],ax,sgn:-st[ax]}}}
    const i=tm[0]<tm[1]?(tm[0]<tm[2]?0:2):tm[1]<tm[2]?1:2;p[i]+=st[i];t=tm[i];tm[i]+=dt[i];ax=i;
  }
  return null;
}
// which face of a room was meant: 0-3 a side, 4 the top, 5 the underside
function faceOf(q,h){if(h[1]>=q.Y+q.H-.01)return 4;if(h[1]<q.Y-.01)return 5;const u=h[0]-(q.X+q.S/2),v=h[2]-(q.Z+q.S/2);return Math.abs(u)>Math.abs(v)?(u>0?1:3):(v>0?2:0)}
const roomFree=(X,Y,Z,s)=>{const {S,H}=SIZES[s];if(X<0||Y<0||Z<0||X+S>WS||Z+S>WS||Y+H>TOP)return false;for(let y=0;y<H;y++)for(let z=0;z<S;z++)for(let x=0;x<S;x++)if(G.cellAt(X+x,Y+y,Z+z))return false;return true};
function gridFor(s,X,Y,Z){ // reuse a grid that lines up, otherwise start a new one here
  const {S,H}=SIZES[s];
  for(const l in town.lats){const L=town.lats[l];if(L.s===s&&(X-L.ox)%S===0&&(Y-L.oy)%H===0&&(Z-L.oz)%S===0)return{l,x:(X-L.ox)/S,y:(Y-L.oy)/H,z:(Z-L.oz)/S,X,Y,Z,s}}
  return{l:`g${s}_${X}_${Y}_${Z}`,lat:{s,ox:X,oy:Y,oz:Z},x:0,y:0,z:0,X,Y,Z,s};
}
const near=(v,o)=>o.reduce((a,b)=>Math.abs(b-v)<Math.abs(a-v)?b:a);
function roomTarget(hit){
  const {S,H}=SIZES[size]; let t;
  if(!hit||(hit.ent?.item&&hit.ent.item.t!=='deck'))return null;
  if(hit.ground){
    let l='s'+size,best=S*1.7,nq=null;
    for(const q of G.ents)if(q.cell&&q.S===S&&q.g){const d=Math.hypot(q.X+S/2-hit.h[0],q.Z+S/2-hit.h[2]);if(d<best){best=d;l=q.l;nq=q}}
    const L=town.lats[l];let X=L.ox+Math.floor((hit.x+.5-L.ox)/S)*S,Z=L.oz+Math.floor((hit.z+.5-L.oz)/S)*S;
    // floor level: sits into a slope, stands two blocks clear of water, or matches the neighbour
    const level=()=>{const hs=[];let w=0;for(let a=0;a<S;a++)for(let b=0;b<S;b++){hs.push(G.ht(X+a,Z+b));w+=G.wet(X+a,Z+b)}hs.sort((a,b)=>a-b);const y=hs[Math.floor(hs.length*.75)]+(w>S*S*.4?2:0);return nq&&nq.g&&Math.abs(nq.Y-y)<=2?nq.Y:y};
    let Y=level();
    if(!roomFree(X,Y,Z,size)){ // slide until it sits flush against whatever is in the way
      X=Math.round(hit.h[0]-S/2);Z=Math.round(hit.h[2]-S/2);
      for(let k=0;k<6;k++){let q=null;for(let y=0;y<H&&!q;y+=2)for(let z=0;z<S&&!q;z++)for(let x=0;x<S;x++){const o=G.cellAt(X+x,Y+y,Z+z);if(o){q=G.ents[o];break}}if(!q)break;
        const m=[[q.X-S-X,0],[q.X+q.S-X,0],[0,q.Z-S-Z],[0,q.Z+q.S-Z]].sort((a,b)=>Math.abs(a[0]+a[1])-Math.abs(b[0]+b[1]))[0];X+=m[0];Z+=m[1]}
      nq=null;Y=level();
    }
    t=gridFor(size,X,Y,Z);
  }else if(hit.ent.item){ // a room on a deck, floor level with the boards
    const k=hit.ent.item,Y=k.y;let X=Math.round(hit.h[0]-S/2),Z=Math.round(hit.h[2]-S/2),best=S;
    for(const q of G.ents)if(q.cell&&q.S===S&&(Y-q.Y)%H===0){const a=q.X+Math.round((X-q.X)/S)*S,b=q.Z+Math.round((Z-q.Z)/S)*S,d=Math.hypot(a-X,b-Z);if(Math.hypot(q.X-X,q.Z-Z)<S*1.6&&d<best&&roomFree(a,Y,b,size)){best=d;X=a;Z=b}}
    t=gridFor(size,X,Y,Z);
  }else{
    const q=hit.ent,f=faceOf(q,hit.h);
    if(q.S===S)t={l:q.l,x:q.x+(f<4?DV[f][0]:0),y:q.y+(f===4?1:f===5?-1:0),z:q.z+(f<4?DV[f][1]:0),s:size};
    else{ // another scale: line up with an edge or the middle of the face, whichever is closest
      const slot=(a,h)=>near(h-S/2,[a,a+(q.S-S)/2,a+q.S-S]);let X=slot(q.X,hit.h[0]),Z=slot(q.Z,hit.h[2]),Y=q.Y;
      if(f===4)Y=q.Y+q.H;else if(f===5)Y=q.Y-H;else if(f===0)Z=q.Z-S;else if(f===2)Z=q.Z+q.S;else if(f===1)X=q.X+q.S;else X=q.X-S;
      t=gridFor(size,X,Y,Z);
    }
  }
  const L=town.lats[t.l]||t.lat,b=boxOf(L,t.x,t.y,t.z);t.ok=roomFree(b.X,b.Y,b.Z,size);t.box=[b.X,b.Y,b.Z,S,H,S];return t;
}
// the level that stairs, bridges and decks attach to: an upper floor, a flat roof, or the edge of a deck
const quarter=(b,h)=>{const u=h[0]-(b[0]+b[2])/2,v=h[2]-(b[1]+b[3])/2,w=(b[2]-b[0])/2,l=(b[3]-b[1])/2;return Math.abs(u)/w>Math.abs(v)/l?(u>0?1:3):(v>0?2:0)};
function attach(q,f,h){
  const d=f<4?f:quarter([q.X,q.Z,q.X+q.S,q.Z+q.S],h), cell=(q,Y,deck)=>{const[x,z]=G.at(q,d,q.M,1);return{q,d,Y,deck,x,z,id:q.key+d+Y,link:deck?{deck:q.key,decks:[q.key],doors:[]}:{doors:[{k:q.key,d}]}}};
  if(f===4&&q.flat)return cell(q,q.Y+q.H,true);
  if(!q.g)return cell(q,q.Y); if(q.flat)return cell(q,q.Y+q.H,true);
  const up=G.byKey.get(q.l+':'+q.x+','+(q.y+1)+','+q.z);return up?cell(up,up.Y):q.Y>G.standAt(...G.at(q,d,q.M,1))?cell(q,q.Y):null;
}
function attachDeck(it,h){const b=[it.x0,it.z0,it.x1+1,it.z1+1],d=quarter(b,h),x=d===1?it.x1+1:d===3?it.x0-1:Math.max(it.x0+1,Math.min(it.x1-1,Math.floor(h[0]))),z=d===2?it.z1+1:d===0?it.z0-1:Math.max(it.z0+1,Math.min(it.z1-1,Math.floor(h[2])));return{d,Y:it.y,x,z,id:'deck'+it.id+d,link:{doors:[],needs:[it.id]},plate:true}}
const anchor=hit=>!hit?null:hit.ent?.cell?attach(hit.ent,faceOf(hit.ent,hit.h),hit.h):hit.ent?.item?.t==='deck'?attachDeck(hit.ent.item,hit.h):null;
const towerThere=a=>a.deck&&!G.flatAt(...((p)=>[p[0],a.Y,p[1]])(G.at(a.q,a.d,a.q.M,0)));
function boxAround(pts,side,j0,j1,y0,y1){const xs=[],zs=[];for(const[x,z]of pts)for(const j of[j0,j1]){xs.push(x+DV[side][0]*j);zs.push(z+DV[side][1]*j)}const X=Math.min(...xs),Z=Math.min(...zs);return[X,y0,Z,Math.max(...xs)-X+1,Math.max(1,y1-y0),Math.max(...zs)-Z+1]}
const onMap=(x,z)=>x>=0&&z>=0&&x<WS&&z<WS;

// ---- free directions
const lineItem=(base,pts,y0,y1,extra={})=>{const it={...base,x:pts[0][0],z:pts[0][1],pts:pts.map(p=>p.map(Math.round)),y0,y1,s:size,...extra};return it};
function checkTrack(it,far='Too steep for that distance. Drag further out.'){
  const tr=trackCols(it);if(!tr)return{why:far};const xs=[],zs=[],ys=[];
  for(const c of tr.cols){if(!onMap(c.x,c.z))return{why:'That runs off the edge of the map.'};if(it.t==='stairs'&&c.by<G.standAt(c.x,c.z)-1)continue;if(Math.abs(c.p)<.8)for(let r=0;r<3;r++)if(G.cellAt(c.x,c.by+r,c.z))return{why:'A building is in the way.'};xs.push(c.x);zs.push(c.z);ys.push(c.by)}
  const T=trackLine(it.pts),H=trackHeight(it,T.L),line=[];it.pts.forEach(([x,z],i)=>{const s=i<T.seg.length?T.seg[i].s:T.L;line.push([x+.5,H(s)+1.6,z+.5])});
  return{item:it,line,box:[Math.min(...xs),Math.min(...ys),Math.min(...zs),Math.max(...xs)-Math.min(...xs)+1,Math.max(...ys)-Math.min(...ys)+2,Math.max(...zs)-Math.min(...zs)+1]};
}
// a flight that leaves the wall and runs towards any point, bending on the way if asked
function stairTrack(base,a,to,w){
  const [dx,dz]=DV[a.d],sx=a.x+dx,sz=a.z+dz; let ground=G.standAt(a.x,a.z);
  for(let pass=0;pass<4;pass++){
    const need=(a.Y-ground+1)/.72,pts=to(need,sx,sz);const e=pts.at(-1).map(Math.round);if(!onMap(...e))return{why:'That runs off the edge of the map.'};
    const g=G.standAt(e[0],e[1]);if(g===ground||pass===3)return checkTrack(lineItem(base,[[a.x,a.z],...pts],a.Y,Math.min(g,a.Y-1)-1,{f0:2,w}));ground=Math.min(g,a.Y-1);
  }
}
function stairTarget(hit,to){
  let a; to=to&&dragged(hit,to)?to:null; const own=hit?.ent?.item?.t==='stairs'?hit.ent.item:null;
  if(own&&own.src){const s=own.src;if(s.k){const q=G.byKey.get(s.k);if(q){const[x,z]=G.at(q,s.d,q.M,1);a={q,d:s.d,Y:own.Y,deck:s.deck,x,z,id:own.at,link:own.link}}}else{const dk=town.items.find(i=>i.id===own.needs?.[0]);if(dk)a={d:s.d,Y:own.Y,x:s.x,z:s.z,id:own.at,link:own.link}}}
  else a=anchor(hit);
  if(!a)return{why:hit?.ent?.cell?'This house has no upper floor to climb to.':'Point at a wall upstairs, a castle roof or the edge of a raised deck.'};
  const {d,Y,x:lx,z:lz}=a,v=variant.stairs,w=[2,3,4][size],hw=v===5?[2,3,4][size]:[1,1,2][size],opts=[];
  if(G.cellAt(lx,Y,lz))return{why:'There is a building right behind this wall.'}; if(towerThere(a))return{why:'A tower stands on that edge of the roof.'};
  if(Y<G.standAt(lx,lz))return{why:'The ground is already level with this floor.'};
  const old=town.items.find(i=>i.t==='stairs'&&i.at===a.id), src=a.q?{k:a.q.key,d,deck:a.deck}:{d,x:lx,z:lz};
  const base={t:'stairs',v,Y,at:a.id,src,link:a.link,...a.link}, free=(x,z,y0,y1)=>{if(!onMap(x,z))return false;for(let y=y0;y<=y1;y++)if(G.cellAt(x,y,z))return false;return true};
  const nextHand=old&&old.v===v&&old.s===size?((old.turnNo||0)+1):old?.turnNo||0, W=[1,1.7,2.5][size];
  if(to&&v!==4&&v!==6&&v!==11&&v!==12){ // dragged: any direction
    const p=spotOf(to),t=stairTrack(base,a,(need,x,z)=>{const l=Math.max(1,Math.hypot(p.x-x,p.z-z)),k=Math.max(need,l)/l;return[[x,z],[x+(p.x-x)*k,z+(p.z-z)*k]]},W);return t.item?{...t,old}:t}
  if(v===8||v===9){let last;for(let k=0;k<2;k++){const no=nextHand+k,sg=no%2?-1:1,[ox,oz]=DV[d],[tx,tz]=DV[cw(d)].map(q=>q*sg);
    const t=stairTrack(base,a,(need,x,z)=>{if(v===8)return[[x,z],[x+(ox+tx)*need*.7071,z+(oz+tz)*need*.7071]];
      const r=need/(Math.PI/2),pts=[];for(let i=0;i<=9;i++){const q=i/9*Math.PI/2;pts.push([x+ox*r*Math.sin(q)+tx*r*(1-Math.cos(q)),z+oz*r*Math.sin(q)+tz*r*(1-Math.cos(q))])}return pts},W);
    if(t.item){t.item.turnNo=no;return{...t,old}}last=t}return last}
  if(v===6){const r=[1.6,2.6,3.5][size],o=Math.ceil(r+1),x=lx+DV[d][0]*o,z=lz+DV[d][1]*o;for(let i=-o;i<=o;i++)for(let j=-o;j<=o;j++)if(Math.hypot(i,j)<=r+1&&!free(x+i,z+j,Math.min(Y,G.ht(Math.max(0,Math.min(WS-1,x+i)),Math.max(0,Math.min(WS-1,z+j)))),Y+3))return{why:'No room for a spiral here. Try a smaller size.'};
    return{item:{...base,x,z,r,side:d,s:size,turnNo:nextHand,hand:nextHand%2?-1:1},old,box:[x-o,G.standAt(x,z),z-o,2*o+1,Y+2-G.standAt(x,z),2*o+1]}}
  if(v===12){const g=Math.min(Y-2,G.standAt(lx+DV[d][0]*2,lz+DV[d][1]*2));if(Y-G.standAt(lx+DV[d][0]*2,lz+DV[d][1]*2)<3)return{why:'A lift needs at least three blocks to climb.'};for(let k=0;k<4;k++)for(let j=-1;j<2;j++)if(!free(lx+DV[d][0]*k+DV[cw(d)][0]*j,lz+DV[d][1]*k+DV[cw(d)][1]*j,g,Y+3))return{why:'No room for a lift here.'};return{item:{...base,x:lx,z:lz,side:d,s:size},old,box:boxAround([[lx,lz],[lx+DV[d][0]*3,lz+DV[d][1]*3]],cw(d),-1,1,g,Y+2)}}
  if(v===11){for(let k=0;k<3;k++)for(let j=-1;j<2;j++)if(!free(lx+DV[d][0]*k+DV[cw(d)][0]*j,lz+DV[d][1]*k+DV[cw(d)][1]*j,G.ht(lx,lz),Y+2))return{why:'No room for a ladder here.'};return{item:{...base,x:lx,z:lz,side:d,s:size},old,box:boxAround([[lx,lz],[lx+DV[d][0]*2,lz+DV[d][1]*2]],cw(d),-1,1,G.standAt(lx,lz),Y+2)}}
  if(v===7||v===10){
    const hw=[1,2,2][size],tot=Y-G.standAt(lx,lz),opt=[];
    if(v===10){const w=[2,3,4][size];let ok=true;for(let i=-Y-4;i<=Y+4&&ok;i++){if(Math.abs(i)>tot+4)continue;for(let j=0;j<=w&&ok;j++)ok=free(lx+DV[cw(d)][0]*i+DV[d][0]*j,lz+DV[cw(d)][1]*i+DV[d][1]*j,Math.max(0,Y-Math.max(0,Math.abs(i)-2)),Y+2)}
      if(ok)opt.push({...base,x:lx,z:lz,lx,lz,run:cw(d),side:d,j0:0,j1:w,land:3,s:size})}
    else for(const t of[cw(d),ccw(d)]){const n1=Math.ceil(tot/2),n2=tot-n1+2;let ok=true;for(let i=0;i<=n1+2*hw+1&&ok;i++)for(let j=-hw;j<=hw&&ok;j++)ok=free(lx+DV[d][0]*i+DV[t][0]*j,lz+DV[d][1]*i+DV[t][1]*j,G.standAt(lx,lz),Y+2);
      for(let i=0;i<=n2&&ok;i++)for(let j=-hw;j<=hw&&ok;j++)ok=free(lx+DV[d][0]*(1+n1+hw+j)+DV[t][0]*(hw+1+i),lz+DV[d][1]*(1+n1+hw+j)+DV[t][1]*(hw+1+i),0,Y+2);if(ok)opt.push({...base,x:lx,z:lz,d,turn:t,hw,s:size,box:1})}
    if(!opt.length)return{why:'No room for these stairs here. Clear some ground, or try another kind.'};
    const it={...opt[nextHand%opt.length],turnNo:nextHand};delete it.box;const e=v===10?[[lx-DV[cw(d)][0]*(tot+2),lz-DV[cw(d)][1]*(tot+2)],[lx+DV[cw(d)][0]*(tot+2),lz+DV[cw(d)][1]*(tot+2)]]:[[lx,lz],[lx+DV[d][0]*(tot/2+hw*2+1|0),lz+DV[d][1]*(tot/2+hw*2+1|0)]];
    return{item:it,old,box:v===10?boxAround(e,d,0,it.j1,G.standAt(lx,lz),Y+1):boxAround(e,it.turn,-hw,hw+(tot>>1)+2,G.standAt(lx,lz),Y+1)}}
  if(v===4){const x=lx+DV[d][0]*2,z=lz+DV[d][1]*2;let ok=true;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(Math.abs(i)+Math.abs(j)<4&&!free(x+i,z+j,Math.min(Y,G.standAt(x,z)),Y+8))ok=false;
    return ok?{item:{...base,x,z,side:d,run:d,j0:0,j1:0},old,box:[x-2,G.standAt(x,z),z-2,5,Y+6-G.standAt(x,z),5]}:{why:'No room for a stair turret here.'}}
  for(const run of v===3?[cw(d),ccw(d)]:v===5?[d,cw(d),ccw(d)]:[cw(d),ccw(d),d]){
    const out=run===d,zw=[1,2,2][size],it=out?{x:lx+DV[d][0],z:lz+DV[d][1],run,side:cw(d),j0:-hw,j1:hw,both:true,land:1}:{x:lx+DV[run][0]*2,z:lz+DV[run][1]*2,run,side:d,j0:0,j1:v===3?2*zw+1:v===5?w+1:w,land:3,w:zw};
    if(!out&&v<3)it.j1=w-1; let ok=true,len=v===3?5+zw:Y+3+(v===5?3:0);
    for(let i=-it.land;i<=len&&ok;i++){const top=v===3||i<0?Y:Math.max(0,Y-i+(v===5?3:0)),cx=it.x+DV[run][0]*i,cz=it.z+DV[run][1]*i;if(i>=0&&top<G.standAt(cx,cz)-1){len=i;break}
      for(let j=it.j0;j<=it.j1&&ok;j++)ok=free(cx+DV[it.side][0]*j,cz+DV[it.side][1]*j,G.ht(cx+DV[it.side][0]*j,cz+DV[it.side][1]*j),top+2)}
    if(ok)opts.push({...base,...it,len});
  }
  if(!opts.length)return{why:'No room for these stairs here. Clear some ground, or try another kind.'};
  const same=old&&old.v===v&&old.s===size, n=old?Math.max(0,opts.findIndex(o=>o.run===old.run)+(same?1:0))%opts.length:0, it={...opts[n],s:size};
  return{item:it,old,box:boxAround([[it.x-DV[it.run][0]*it.land,it.z-DV[it.run][1]*it.land],[it.x+DV[it.run][0]*it.len,it.z+DV[it.run][1]*it.len]],it.side,it.j0,it.j1,G.standAt(lx,lz),Y+1)};
}

function bridgeItem(x,z,d,n,y0,y1,link,g0,g1,vv=variant.bridge,sz=size){
  const hw=vv===3?[1,1,2][sz]:vv===5||vv===8?[2,3,4][sz]:[1,2,3][sz],it={t:'bridge',v:vv,x,z,d,n,y0,y1,g0:g0?1:0,g1:g1?1:0,hw,s:sz,...link},prof=n<2||n>150?null:bridgeProfile(it); if(!prof)return{why:'Too short for that height. Drag further out.'};
  if(vv===4&&prof.filter(p=>!p.st).length<5)return{why:'A drawbridge needs a longer span.'};
  for(let i=0;i<n;i++)for(let j=-hw;j<=hw;j++){const bx=x+DV[d][0]*i+DV[cw(d)][0]*j,bz=z+DV[d][1]*i+DV[cw(d)][1]*j;if(!onMap(bx,bz))return{why:'That runs off the edge of the map.'};if(Math.abs(j)<hw)for(let r=0;r<3;r++)if(G.cellAt(bx,prof[i].by+r,bz))return{why:'A building is in the way.'}}
  const e=[x+DV[d][0]*(n-1),z+DV[d][1]*(n-1)],ys=prof.map(p=>p.by);return{item:it,box:boxAround([[x,z],e],cw(d),-hw,hw,Math.min(...ys),Math.max(...ys)+2)};
}
const bridgeW=v=>v===8||v===5?[1.7,2.2,3][size]:v===3?[1,1,1.7][size]:[1,1.7,2.7][size];
// clicking a finished piece with its own tool: restyle it, or work the drawbridge
function restyle(it){
  const kinds=PICKS[it.t].length, want=variant[it.t], sized=it.s===size&&(it.th||0)===theme;
  if(it.pts){if(it.v===want&&sized&&it.v===4)return{item:{...it,open:!it.open},old:it,say:it.open?'Drawbridge down.':'Drawbridge up.'};for(let k=it.v===want&&sized?1:0;k<=kinds;k++){const v=(want+k)%kinds,n=checkTrack({...it,v,s:size,th:theme,open:false,w:bridgeW(v)});if(n.item){variant.bridge=v;return{...n,old:it,say:PICKS.bridge[v][1]+'.'}}}return{why:'Nothing else fits this span.'}}
  if(it.t==='bridge'){
    if(it.v===want&&sized&&it.v===4)return{item:{...it,open:!it.open},old:it,say:it.open?'Drawbridge down.':'Drawbridge up.'};
    for(let k=it.v===want&&sized?1:0;k<=kinds;k++){const v=(want+k)%kinds,t=bridgeItem(it.x,it.z,it.d,it.n,it.y0,it.y1,{doors:it.doors,decks:it.decks,needs:it.needs},it.g0||it.y0<0,it.g1||it.y1<0,v,size);if(t.item){variant.bridge=v;return{...t,old:it,say:PICKS.bridge[v][1]+'.'}}}
    return{why:'Nothing else fits this span.'};
  }
  const v=it.v===want&&sized?(want+1)%kinds:want;variant[it.t]=v;return{item:{...it,v,s:size,th:theme},old:it,say:PICKS[it.t][v][1]+'.'};
}
function bridgeFrom(a,to){ // from an anchor: to a point, or on to the first building or deck opposite
  const {d,Y,x,z}=a,[dx,dz]=DV[d],{doors=[],decks=[],needs=[]}=a.link;
  if(towerThere(a))return{why:'A tower stands on that edge of the roof.'}; if(G.cellAt(x,Y,z))return{why:'There is a building right behind this wall.'};
  if(to){const n=(to.x-x)*dx+(to.z-z)*dz+1,ex=x+dx*(n-1),ez=z+dz*(n-1),lv=G.standAt(ex,ez)-1;return bridgeItem(x,z,d,n,Y,lv,{doors,decks,needs},0,1)}
  for(let i=0;i<90;i++){
    const cx=x+dx*i,cz=z+dz*i,seen=new Set(); let best=null; if(!onMap(cx,cz))break;
    for(let y=0;y<TOP;y++){const o=G.cellAt(cx,y,cz);if(o)seen.add(o)}
    for(const o of seen){const e=G.ents[o],sd=opp(d),lane=d&1?cz-e.Z:cx-e.X;
      if((!e.g||e.Y>G.ht(cx-dx,cz-dz))&&lane>0&&lane<e.S-1)(!best||Math.abs(e.Y-Y)<Math.abs(best.y-Y))&&(best={y:e.Y,e,door:{k:e.key,d:sd,a:lane}});
      if(e.flat&&G.flatAt(cx,e.Y+e.H,cz)&&(!best||Math.abs(e.Y+e.H-Y)<Math.abs(best.y-Y)))best={y:e.Y+e.H,e}}
    if(best&&i>1&&Math.abs(best.y-Y)<=i-2)return bridgeItem(x,z,d,i,Y,best.y,{doors:best.door?[...doors,best.door]:doors,decks:best.door?decks:[...decks,best.e.key],needs});
    const s=G.surf.get(cx+','+cz);if(s!==undefined&&i>3&&Math.abs(s-Y)<=Math.min(4,i-2)){const e=G.ents.find(e=>e.item?.t==='deck'&&e.item.y===s&&cx>=e.item.x0&&cx<=e.item.x1&&cz>=e.item.z0&&cz<=e.item.z1);if(e&&!needs.includes(e.item.id))return bridgeItem(x,z,d,i,Y,s,{doors,decks,needs:[...needs,e.item.id]})}
    if(G.ht(cx,cz)>Y&&i>3)return bridgeItem(x,z,d,i,Y,G.ht(cx,cz)-1<=Y?Y:Math.min(Y+i-3,G.ht(cx,cz)-1),{doors,decks,needs},0,0); // runs into a hillside
    if(G.cellAt(cx,Y,cz)||G.cellAt(cx,Y+1,cz))return{why:'A building is in the way.'};
  }
  return{why:'Nothing opposite to reach. Drag from here to a spot on the ground instead.'};
}
const spotOf=h=>!h?null:h.ground?{x:h.x,z:h.z,y:G.standAt(h.x,h.z)}:h.ax===1&&h.sgn>0?{x:h.p[0],z:h.p[2],y:h.p[1]+1}:{x:Math.floor(h.h[0]),z:Math.floor(h.h[2]),y:G.standAt(Math.max(0,Math.min(WS-1,Math.floor(h.h[0]))),Math.max(0,Math.min(WS-1,Math.floor(h.h[2]))))};
const heading=(p,q)=>{const u=q.x-p.x,v=q.z-p.z;return Math.abs(u)>Math.abs(v)?(u>0?1:3):(v>0?2:0)};
const dragged=(A,B)=>B&&Math.hypot(B.h[0]-A.h[0],B.h[2]-A.h[2])>=3;
const facing=(a,d)=>a.q?(()=>{const[x,z]=G.at(a.q,d,a.q.M,1);return{...a,d,x,z,link:a.deck?a.link:{doors:[{k:a.q.key,d}]}}})():a;
function spanWater(A){ // a click on the water: the shortest bridge across it
  const p=spotOf(A);if(!nearWater(G.wet,p.x,p.z,G.wet(p.x,p.z)?1:3))return null;const l=crossing(G.wet,G.standAt,(x,z)=>onMap(x,z)&&!G.cellAt(x,G.ht(x,z),z)&&!G.cellAt(x,G.ht(x,z)+2,z),p.x,p.z);if(!l||!l.length)return{why:'The far bank is too far away, or something stands on it.'};
  for(const[,a,b,d]of l){const y0=G.standAt(...a)-1,y1=G.standAt(...b)-1,t=d?bridgeItem(a[0],a[1],d,Math.abs(d===1?b[0]-a[0]:b[1]-a[1])+1,y0,y1,{doors:[]},1,1):checkTrack(lineItem({t:'bridge',v:variant.bridge,doors:[],decks:[],needs:[]},[a,b],y0,y1,{g0:1,g1:1,f0:0,f1:0,w:bridgeW(variant.bridge)}));if(t.item)return{...t,say:'Bridge built. Click it again for another kind.'}}
  return{why:'No bridge of this kind fits here. Try a smaller size, or another kind.'};
}
function bridgeTarget(A,B){
  if(!A)return{why:'Start on the ground, a wall or a deck.'}; const drag=dragged(A,B), a=anchor(A);
  if(!drag){if(A.ent?.item?.t==='bridge')return restyle(A.ent.item);if(!a&&A.ground){const t=spanWater(A);if(t)return t}return a?bridgeFrom(a):{why:A.ground?'Drag across the ground or water, or click a wall upstairs.':'Point at an upper floor, a castle roof or a deck.'}}
  if(A.ent?.cell&&!a)return{why:'This house has no upper floor to start from.'};
  const p=spotOf(A),q=spotOf(B);
  let b=B.ent!==A.ent?anchor(B):null; const mid=a=>({x:a.q.X+a.q.M,z:a.q.Z+a.q.M});
  const from=a?.q?facing(a,heading(mid(a),b?.q?mid(b):q)):null, onto=b?.q?facing(b,heading(mid(b),from?mid(from):p)):null;
  if(from&&(towerThere(from)||G.cellAt(from.x,from.Y,from.z))||onto&&(towerThere(onto)||G.cellAt(onto.x,onto.Y,onto.z)))return{why:'A building stands right behind that wall.'};
  // dead straight when the two ends line up, otherwise at whatever angle joins them
  const off=(u,t)=>Math.abs((u.d&1?t.z:t.x)-(u.d&1?u.z:u.x));
  if(from&&onto&&from.d===opp(onto.d)&&off(from,onto)<=onto.q.M-1){const t=bridgeFrom(from);if(t.item&&[...(t.item.doors||[]).map(e=>e.k),...(t.item.decks||[])].includes(onto.q.key))return t}
  if(from&&!onto&&off(from,q)<=1)return bridgeFrom(from,q); if(onto&&!from&&off(onto,p)<=1)return bridgeFrom(onto,p);
  {
    const e0=from?[from.x,from.z]:[p.x,p.z],e1=onto?[onto.x,onto.z]:[q.x,q.z],step=(u,k)=>[u.x+DV[u.d][0]*k,u.z+DV[u.d][1]*k];
    if(from||onto||Math.min(Math.abs(e1[0]-e0[0]),Math.abs(e1[1]-e0[1]))>1){
      const pts=[e0];if(from)pts.push(step(from,2));if(onto)pts.push(step(onto,2));pts.push(e1);const k={doors:[...(from?.link.doors||[]),...(onto?.link.doors||[])],decks:[...(from?.link.decks||[]),...(onto?.link.decks||[])],needs:[]};
      return checkTrack(lineItem({t:'bridge',v:variant.bridge,...k},pts,from?from.Y:p.y-1,onto?onto.Y:G.standAt(q.x,q.z)-1,{g0:from?0:1,g1:onto?0:1,f0:from?2:0,f1:onto?2:0,w:bridgeW(variant.bridge)}));
    }
  }
  const d=heading(p,q),n=Math.abs(d&1?q.x-p.x:q.z-p.z)+1,ex=p.x+DV[d][0]*(n-1),ez=p.z+DV[d][1]*(n-1);return bridgeItem(p.x,p.z,d,n,p.y-1,G.standAt(ex,ez)-1,{doors:[]},1,1);
}
const rectOf=(p,q,r)=>q?{x0:Math.min(p.x,q.x),z0:Math.min(p.z,q.z),x1:Math.max(p.x,q.x),z1:Math.max(p.z,q.z)}:{x0:p.x-r,z0:p.z-r,x1:p.x+r,z1:p.z+r};
function fitRect(r,min){for(const[a,b]of[['x0','x1'],['z0','z1']]){if(r[b]-r[a]<min)r[b]=r[a]+min;if(r[b]-r[a]>59)r[b]=r[a]+59;r[a]=Math.max(0,r[a]);r[b]=Math.min(WS-1,r[b])}return r}
function snapTo(r,y){ // close a gap of up to two blocks to a house, and report the house it meets
  let met=null;
  for(let d=0;d<4;d++)for(let g=0;g<=2;g++){const n=d&1?r.z1-r.z0+1:r.x1-r.x0+1;let c=0,e=null;for(let a=0;a<n;a++){const x=d===1?r.x1+1+g:d===3?r.x0-1-g:r.x0+a,z=d===2?r.z1+1+g:d===0?r.z0-1-g:r.z0+a;for(const h of[0,2,3]){const o=onMap(x,z)&&G.cellAt(x,y+h,z);if(o){c++;e=G.ents[o];break}}}
    if(c>=Math.min(3,n*.4)){if(d===0)r.z0-=g;if(d===1)r.x1+=g;if(d===2)r.z1+=g;if(d===3)r.x0-=g;met=met||e;break}}
  return met;
}
function snapPiece(r,kind,ok){ // close a gap of up to two blocks to another deck or canopy; returns it
  let met=null;for(const t of town.items){if(t.t!==kind||t.x0===undefined||!ok(t))continue;
    const gx=Math.max(r.x0-t.x1,t.x0-r.x1),gz=Math.max(r.z0-t.z1,t.z0-r.z1);
    if(gx>=1&&gx<=3&&gz<=0){if(r.x0>t.x1)r.x0=t.x1+1;else r.x1=t.x0-1;met=met||t}else if(gz>=1&&gz<=3&&gx<=0){if(r.z0>t.z1)r.z0=t.z1+1;else r.z1=t.z0-1;met=met||t}else if(gx<=0&&gz<=0)met=met||t}
  return met;
}
function deckTarget(A,B){
  if(!A)return null; const drag=dragged(A,B), it=A.ent?.item;
  if(!drag&&it?.t==='deck')return restyle(it);
  const done=(r,y,link)=>{fitRect(r,2);return{item:{t:'deck',v:variant.deck,s:size,y,...r,doors:[],...link},box:[r.x0,y,r.z0,r.x1-r.x0+1,1,r.z1-r.z0+1]}};
  if(A.ent?.cell){
    const f=faceOf(A.ent,A.h); if(f===4&&A.ent.flat)return{why:'That roof is already a deck.'}; const a={q:A.ent,d:f<4?f:quarter([A.ent.X,A.ent.Z,A.ent.X+A.ent.S,A.ent.Z+A.ent.S],A.h)};
    const q=a.q; let d=a.d; if(drag&&!(B.ent===A.ent))d=heading({x:q.X+q.M,z:q.Z+q.M},spotOf(B)); if(G.nb(q,d)>0)return{why:'That wall is inside the house.'};
    const n=[3,4,5][size],c=[G.at(q,d,0,1),G.at(q,d,q.S-1,drag?1:n)].map(([x,z])=>({x,z})); if(drag){const e=spotOf(B);c.push(e)}
    const r={x0:Math.min(...c.map(p=>p.x)),x1:Math.max(...c.map(p=>p.x)),z0:Math.min(...c.map(p=>p.z)),z1:Math.max(...c.map(p=>p.z))};
    if(d===1)r.x0=q.X+q.S;if(d===3)r.x1=q.X-1;if(d===2)r.z0=q.Z+q.S;if(d===0)r.z1=q.Z-1;return done(r,q.Y,{doors:[{k:q.key,d}]});
  }
  const p=spotOf(A),r=rectOf(p,drag?spotOf(B):null,[2,3,4][size]);let y=it?.t==='deck'?it.y:G.ht(p.x,p.z);
  const m=snapTo(r,y);if(m&&!it&&Math.abs(m.Y-y)<=3)y=m.Y; // level with the doorstep
  const n=snapPiece(r,'deck',t=>Math.abs(t.y-y)<=(m?0:2));if(n&&!m)y=n.y; // and level with the deck next to it
  return done(r,y,{});
}
function canopyTarget(A,B){
  if(!A)return null; const drag=dragged(A,B), it=A.ent?.item;
  if(!drag&&it?.t==='canopy')return restyle(it);
  if(A.ent?.cell&&faceOf(A.ent,A.h)<4){
    const q=A.ent,d=faceOf(q,A.h),n=[2,3,4][size]; if(G.nb(q,d))return{why:'There is no open air on that side.'};
    const old=town.items.find(i=>i.t==='canopy'&&i.k===q.key&&i.d===d); if(old&&!drag)return restyle(old);
    const a=G.at(q,d,0,1),b=G.at(q,d,q.S-1,n);return{item:{t:'canopy',v:variant.canopy,s:size,k:q.key,d,doors:[],x:a[0],z:a[1]},box:[Math.min(a[0],b[0]),q.Y+3,Math.min(a[1],b[1]),Math.abs(a[0]-b[0])+1,1,Math.abs(a[1]-b[1])+1]};
  }
  if(A.ent?.cell&&!A.ent.flat)return{why:'Click a wall, a deck or the ground.'};
  const p=spotOf(A);if(it?.t==='canopy')p.y=it.k?G.byKey.get(it.k).Y+1:it.y; // started on another canopy: stand beside it, not on top
  const r=rectOf(p,drag?spotOf(B):null,[2,3,4][size]);snapTo(r,p.y);snapPiece(r,'canopy',t=>Math.abs(t.y-p.y)<=2);fitRect(r,2);const h=[3,4,5][size];
  return{item:{t:'canopy',v:variant.canopy,s:size,y:p.y,...r},box:[r.x0,p.y,r.z0,r.x1-r.x0+1,h+1,r.z1-r.z0+1]};
}
const WALLY={ivy:1,banner:1,lantern:1};
function decorTarget(hit){
  const k=variant.decor; if(!hit)return null; const base={t:'deco',k,s:size,r:turn};
  if(hit.ground){if(k==='ivy')return{why:'Ivy needs a wall. Click the side of a building.'};if(k==='boat'&&!G.wet(hit.x,hit.z))return{why:'Boats go on water. Paint some with Terrain or Path first.'};const y=G.standAt(hit.x,hit.z);return{item:{...base,g:1,x:hit.x,y,z:hit.z},box:[hit.x,y,hit.z,1,2,1]}}
  const q=hit.ent,f=q.cell?faceOf(q,hit.h):-1;
  if(q.cell&&f<4&&f>=0&&WALLY[k]){const a=Math.max(0,Math.min(q.S-1,Math.floor(f&1?hit.h[2]-q.Z:hit.h[0]-q.X))),[x,z]=G.at(q,f,a,1),y=Math.max(q.Y+1,Math.min(q.Y+q.H-1,Math.floor(hit.h[1])));if(G.cellAt(x,y,z))return null;return{item:{...base,x,y,z,wall:f},box:[x,y,z,1,1,1]}}
  if(hit.ax===1&&hit.sgn>0&&k!=='ivy'&&k!=='boat'){const[x,y,z]=hit.p;return G.cellAt(x,y+1,z)?null:{item:{...base,x,y:y+1,z},box:[x,y+1,z,1,2,1]}}
  return{why:k==='ivy'?'Ivy needs a wall.':k==='boat'?'Boats go on water.':'Place this on the ground, a deck or a flat roof.'};
}

/* ---------- 9. Editing ---------- */
const WORLDS=[],worldNo=W=>{if(!W)return-1;let i=WORLDS.indexOf(W);if(i<0)i=WORLDS.push(W)-1;return i};
const snap=()=>JSON.stringify({world:worldNo(town.world),lats:town.lats,cells:[...town.cells],paths:town.world?landDiff(town.paths,landMaps(town.world).paths):[...town.paths],lines:[...town.lines],height:town.world?landDiff(town.height,landMaps(town.world).height):[...town.height],rock:[...town.rock],sea:[...town.sea],lights:[...town.lights],jobs:[...town.jobs],age:[...town.age],rooms:[...town.rooms],edits:[...town.edits],forms:[...town.forms],wild:[...town.wild],banks:[...town.banks],land:town.land,cheap:!!town.cheap,season:town.season||'',selflit:!!town.selflit,items:town.items,nid});
function load(j){const s=typeof j==='string'?JSON.parse(j):j;town={lats:{...newTown().lats,...s.lats},cells:new Map(s.cells),world:WORLDS[s.world]||null,paths:landJoin(WORLDS[s.world]?landMaps(WORLDS[s.world]).paths:[],s.paths),lines:new Map(s.lines),height:landJoin(WORLDS[s.world]?landMaps(WORLDS[s.world]).height:[],s.height||[]),rock:new Map(s.rock||[]),sea:new Map(s.sea||[]),lights:new Map(s.lights||[]),jobs:new Map(s.jobs||[]),age:new Map(s.age||[]),rooms:new Map(s.rooms||[]),edits:new Map(s.edits||[]),forms:new Map(s.forms||[]),wild:new Map(s.wild||[]),banks:new Map(s.banks||[]),land:s.land||null,cheap:!!s.cheap,season:s.season||'',selflit:!!s.selflit,items:s.items||[]};nid=s.nid||1}
const mark=()=>{undo.push(snap());let n=0;for(let i=undo.length-1;i>=0;i--){n+=undo[i].length;if(n>6e7||undo.length-i>120){undo.splice(0,i+1);break}};redo=[]};
function step(a,b){if(!a.length)return;b.push(snap());load(a.pop());quiet=true;rebuild();quiet=false}
function pop(...ks){ // makes new pieces spring up
  if(still)return;const b=[1e9,1e9,1e9,-1e9,-1e9];popN=popN%250+1;popOf.clear();for(const k of ks){const o=G.ids.get(k);if(o===undefined)continue;popOf.set(o,popN);const e=entBox(k);if(e){b[0]=Math.min(b[0],e[0]);b[1]=Math.min(b[1],e[1]);b[2]=Math.min(b[2],e[2]);b[3]=Math.max(b[3],e[0]+e[3]);b[4]=Math.max(b[4],e[2]+e[5])}}
  if(b[0]<1e9)pops={n:popN,t:performance.now(),c:new THREE.Vector3((b[0]+b[3])/2-HALF,b[1],(b[2]+b[4])/2-HALF)};
}
let ac;function plop(up){if(!sound)return;try{ac=ac||new AudioContext();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),f=up?300+Math.random()*160:170;o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(up?f*2.1:f*.5,t+.09);g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.17)}catch{}}
const HINT={ridge:'Drag to draw a mountain range, click for one mountain. Houses, streets and water keep their place. Right-click takes a mountain away.',river:'Drag to draw a river. It flows down with the land and makes waterfalls. Click for a lake. Bridges, mills and docks find their own place at the water. Right-click water to fill it in.',nature:'Drag to paint natural land, with its own ground, trees and plants. It keeps clear of houses and streets. Right-click clears it.',shape:'Click a house to change its shape. Balconies, bay windows and chimneys go where you click.',redstone:'Click the ground to place a machine that works in the game. The water lift goes on an upper wall.',block:'Click to place one block, right-click to take one away. It stays that way when you build nearby.',room:'Click a house to look into the room, choose what it is for and move the furniture.',shop:'Click a house to open a shop in it, with a sign, furniture and work for a villager.',wall:'Drag to build a town wall. Where a path crosses it, a gate opens. Click a wall to change its theme, size or age.',terrain:'Drag to shape the land. Land and Island make ground in the middle of water.',deck:'Drag out a deck on land or water, or click a wall. Decks that meet join up. Click a deck again to restyle it.',canopy:'Click a wall for an awning, or drag one out. Canopies that touch become one roof.',build:'Click to add a room. Some arrangements bring out surprises.',stairs:'Click a wall upstairs, a castle roof or a raised deck. Click again to turn it, or drag to send it in any direction.',bridge:'Click water for the shortest way across, click an upper wall to reach the building opposite, or drag between any two points. Click a bridge to change it.',path:'Drag across the ground to draw.',street:'Drag to lay a street. It eases over hills, tunnels through high ones and bridges water. The dial sets the width.',district:'Drag out an area to fill it, or click to drop one at its usual size. Areas with streets join on to the streets beside them.',decor:'Click to place. Press R to turn it.',landmark:'Click the ground to place a whole building. R turns it, and the dial sets its size.',copy:'Click a building to pick it up, then click the ground to place copies. A building can also be shared as a code.',paint:'Click a room to change its style and its age. Bridges, walls and other pieces take the age.',erase:'Click anything to remove it. Drag over paths to rub them out.'};
let noteT;const notice=t=>{$('hint').textContent=t;clearTimeout(noteT);noteT=setTimeout(()=>$('hint').textContent=HINT[tool],4200)};
function addItem(t){if(t.old)town.items=town.items.filter(i=>i!==t.old);const it={...t.item,id:nid++};if(it.th===undefined)it.th=theme;if(age&&!GREENKINDS.has(it.k))it.age=age;else if(!t.old)delete it.age;if(MARKLOOK[it.k]){if(det)it.dt=det;else if(!t.old)delete it.dt}town.items.push(it);return'i'+it.id}
function place(t){if(!t)return;if(t.why){notice(t.why);return}mark();const k=addItem(t);rebuild();if(!alive(k)){load(undo.pop());rebuild();notice('That does not fit there.');return}pop(k);plop(true);if(t.say&&!justFound)notice(t.say)}
function addRoom(t){if(!t||!t.ok){if(t)notice('No room there.');return}mark();if(t.lat)town.lats[t.l]=t.lat;const k=t.l+':'+t.x+','+t.y+','+t.z;town.cells.set(k,paint);settleRooms([k]);rebuild();pop(k);plop(true)}
const isLine=()=>tool==='path'&&variant.path>=5&&variant.path<8;
function brush(x,z,del){ // paints or rubs out ground around one column
  const w=del?size+1:isLine()?0:size;let c=false;
  for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++){if(w&&Math.hypot(i,j)>w+.4)continue;const a=x+i,b=z+j,k=a+','+b;if(a<0||b<0||a>=WS||b>=WS)continue;
    if(del){if(wildOf(town,a,b)){town.wild.delete(k);if(wildOf(town,a,b))town.wild.set(k,0);c=true}c=town.banks.get(k)<100&&town.banks.delete(k)||c;c=town.paths.delete(k)||c;c=town.lines.delete(k)||c}else if(isLine()){const v=variant.path+16*(size+(variant.path===5?1:0))+256*theme;if(town.lines.get(k)!==v){town.lines.set(k,v);c=true}}else{const v=variant.path===4||variant.path===8?variant.path:theme*100+variant.path;if(town.paths.get(k)!==v){town.paths.set(k,v);c=true}}}
  return c;
}
let stroke=null;
const eachIn=(x,z,r,fn)=>{for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const d=Math.hypot(i,j);if(d<=r+.3&&onMap(x+i,z+j))fn(x+i,z+j,d)}};
const TR=()=>variant.terrain>4?[2,4,7][size]:[4,7,11][size];
const topAt=(k,h)=>{const v=town.rock.get(k)||0;return v>0?Math.floor(v/100):h}; // the surface you see: over a cave that is the top of the rock
function shape(x,z){ // one touch of the terrain brush; a stroke never stacks up on itself
  const v=variant.terrain,r=v>7?[3,5,8][size]*(v===9?1.6:1)|0:TR(),b=stroke.base,at=(x,z)=>b.get(x+','+z)||0,put=(k,h)=>{h=Math.max(0,Math.min(HMAX,Math.round(h)));const c=town.rock.get(k)||0;
    if(c>0){const lo=c%100;if(Math.floor(c/100)!==h){if(h>lo)town.rock.set(k,lo+100*h);else town.rock.delete(k);stroke.changed=true}return}if(c<0&&h<=-c+1){town.rock.delete(k);h=0}
    if((town.height.get(k)||0)!==h){h?town.height.set(k,h):town.height.delete(k);stroke.changed=true}};
  if(stroke.level===undefined)stroke.level=v===8&&stroke.side!==undefined?stroke.side:at(x,z);
  if(v===8||v===9){eachIn(x,z,r,(X,Z,d)=>{const k=X+','+Z,t=1-(d/(r+.4))**2;if(t<=0)return;
    if(v===8){const f=stroke.level,h=topAt(k,town.height.get(k)||0),old=town.rock.get(k)||0;if(old<0||h<=f+1)return;const lo=Math.max(old>0?old%100:0,f+Math.max(3,Math.round([5,8,13][size]*Math.sqrt(t))));
      if(old>0&&(town.height.get(k)||0)<f)return;const o2=h>=lo+2;f?town.height.set(k,f):town.height.delete(k);o2?town.rock.set(k,lo+100*h):town.rock.delete(k);if(town.paths.get(k)===4)town.paths.delete(k);town.lines.delete(k);stroke.changed=true}
    else{if((town.height.get(k)||0)&&!(town.rock.get(k)<0)||town.paths.has(k)||G.cellAt(X,0,Z)||G.cellAt(X,3,Z))return;const L=[24,32,40][size],lo=L-1-Math.round(Math.sqrt(t)*r*.8*(.75+rnd(X>>1,2,Z>>1,75)*.5)),top=L+Math.round(t*[1,2,3][size]),was=town.rock.get(k)||0;const l2=was?Math.min(-was,lo):lo;town.height.set(k,Math.max(was?town.height.get(k):0,top));town.rock.set(k,-Math.max(2,l2));stroke.changed=true}});return}
  eachIn(x,z,r,(X,Z,d)=>{const k=X+','+Z,h=at(X,Z),e=.5+.5*Math.cos(Math.PI*Math.min(1,d/(r+.5)));
    if(v===0||v===1){const o=Math.max(stroke.off.get(k)||0,[2.4,3.6,5.6][size]*e);stroke.off.set(k,o);if(!v&&o>=.5&&town.paths.get(k)===4)town.paths.delete(k);put(k,h+(v?-o:o))}
    else if(v===2)put(k,stroke.level);
    else if(v===3){let t=0,n=0;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(onMap(X+i,Z+j)){t+=at(X+i,Z+j);n++}put(k,t/n)}
    else if(v===4){if(d<r-.8+rnd(X>>1,3,Z>>1,70)*1.6){put(k,Math.max(h,stroke.level+[4,5,6][size]));if(town.paths.get(k)===4)town.paths.delete(k)}}
    else if(v===6){if(d<r-.4+rnd(X>>1,5,Z>>1,72)*1.4&&town.paths.get(k)===4){town.paths.delete(k);stroke.changed=true;put(k,stroke.level)}}
    else if(v===7){const w=r+[2,3,4][size],n=d+rnd(X>>1,6,Z>>1,73)*1.6;if(n<r+.8){if(town.paths.get(k)===4||town.paths.get(k)===8)town.paths.delete(k);if(n>r-1)town.paths.set(k,8);const o=Math.max(stroke.off.get(k)||0,[2,3,5][size]*Math.max(0,.5+.5*Math.cos(Math.PI*Math.min(1,d/(r-.5)))));stroke.off.set(k,o);stroke.changed=true;put(k,Math.max(town.height.get(k)||0,stroke.level+o))}}
    else if(d<r-.4+rnd(X>>1,4,Z>>1,71)*1.2){put(k,stroke.level);town.lines.delete(k);if(town.paths.get(k)!==4){town.paths.set(k,4);stroke.changed=true}}});
}
function drawTo(hit,del){
  if(!hit)return;const x=hit.ground?hit.x:Math.max(0,Math.min(WS-1,Math.floor(hit.h[0]))),z=hit.ground?hit.z:Math.max(0,Math.min(WS-1,Math.floor(hit.h[2])));let c=false,[a,b]=stroke.last||[x,z];
  if(tool==='terrain'&&!del){if(!stroke.base){stroke.base=new Map(town.height);for(const[k,q]of town.rock)if(q>0)stroke.base.set(k,Math.floor(q/100));if(hit.h[1]<G.ht(x,z)||(town.rock.get(x+','+z)||0)>0||hit.ax!==1)stroke.side=Math.max(0,hit.ax!==1&&hit.ax!==undefined?Math.floor(hit.h[1]):G.ht(x,z));stroke.off=new Map()}const n=Math.max(1,Math.ceil(Math.hypot(x-a,z-b)/2));for(let i=stroke.last?1:n;i<=n;i++)shape(Math.round(a+(x-a)*i/n),Math.round(b+(z-b)*i/n));stroke.last=[x,z];if(stroke.changed)stale=true;return}
  if(tool==='nature'){const keep=variant.nature;if(del)variant.nature=0;const n=Math.max(1,Math.ceil(Math.hypot(x-a,z-b)/3));for(let i=stroke.last?1:n;i<=n;i++)c=sow(Math.round(a+(x-a)*i/n),Math.round(b+(z-b)*i/n))||c;variant.nature=keep;stroke.last=[x,z];if(c){stroke.changed=true;stale=true}return}
  c=brush(a,b,del)||c;while(a!==x||b!==z){if(Math.abs(x-a)>=Math.abs(z-b))a+=Math.sign(x-a);else b+=Math.sign(z-b);c=brush(a,b,del)||c}
  stroke.last=[x,z];if(c){stroke.changed=true;stale=true}
}
function erase(hit){
  if(handSet(hit)){blockAct(hit,'remove');return true}
  if(!hit||hit.ground)return false;mark();const e=hit.ent;dropEdits(G.ids.get(e.cell?e.key:'i'+e.item.id)??e.o);if(e.cell)town.cells.delete(e.key);else town.items=town.items.filter(i=>i!==e.item);rebuild();plop(false);return true;
}
const TWO={stairs:stairTarget,bridge:bridgeTarget,deck:deckTarget,canopy:canopyTarget}; // tools that take a click or a drag
function showLine(l,c){trail.visible=!!l;if(!l)return;ghost.visible=face.visible=false;trail.geometry.dispose();trail.geometry=new THREE.BufferGeometry().setFromPoints(l.map(p=>new THREE.Vector3(p[0]-HALF,p[1],p[2]-HALF)));trail.material.color.set(c)}
function showBox(b,c){trail.visible=false;ghost.visible=face.visible=!!b;dirty=true;if(!b)return;for(const m of[ghost,face]){m.position.set(b[0]+b[3]/2-HALF,b[1]+b[4]/2,b[2]+b[5]/2-HALF);m.scale.set(b[3]+.1,b[4]+.1,b[5]+.1)}ghost.material.color.set(c);face.material.color.set(c)}
function hover(e){
  const h=e&&pick(e);tell(h);if(!h)return showBox(null);const cellBox=q=>[q.X,q.Y,q.Z,q.S,q.H,q.S];
  if(tool==='build'){const t=roomTarget(h);return showBox(t?.box,t?.ok?'#ffffff':'#ff6a4d')}
  if(TWO[tool]){const own=h.ent?.item?.t===tool;if(!stroke&&own&&entBox(h.ent.key))return showBox(entBox(h.ent.key),'#ffd27a');
    const t=stroke?TWO[tool](stroke.from,h):(tool!=='bridge'&&tool!=='stairs')||!h.ground||tool==='bridge'&&G.wet(h.x,h.z)?TWO[tool](h):null;showBox(t?.box||(h.ground?[h.x,G.standAt(h.x,h.z),h.z,1,1,1]:null),t?.why?'#ff6a4d':'#ffffff');if(t?.line)showLine(t.line,'#ffffff');return}
  if(tool==='wall'){const p=AREA.wall.plan(stroke?stroke.from:h,stroke&&moved>=6?h:null);return p?AREA.wall.show(p):showBox(null)}
  if(tool==='river'&&!stroke&&isNaN(variant.river)){const t=waterside(h);showBox(t?.box||null,t?.why?'#ff6a4d':'#ffffff');if(t?.line)showLine(t.line,'#ffffff');return}
  if(AREA[tool]){const p=AREA[tool].plan(stroke?stroke.from:h,stroke?h:null);if(p&&(stroke||tool==='district'))AREA[tool].show(p);else{const g=groundOf(h);showBox([g.x-size-1,G.ht(g.x,g.z),g.z-size-1,2*size+3,.3,2*size+3],'#ffffff')}return}
  if(tool==='terrain'){const r=TR(),x=Math.floor(h.h[0]),z=Math.floor(h.h[2]);return showBox([x-r,G.ht(x,z),z-r,2*r+1,.4,2*r+1],'#ffffff')}
  if(tool==='block'){const t=blockPlan(h);return showBox(t?[...t.box,1,1,1]:null,t?.why?'#ff6a4d':variant.block==='remove'?'#ff6a4d':'#ffffff')}
  if(tool==='nature'){const r=NATR[size],x=Math.floor(h.h[0]),z=Math.floor(h.h[2]);return showBox([x-r,G.ht(x,z),z-r,2*r+1,.4,2*r+1],variant.nature?'#8fd26a':'#ff6a4d')}
  if(tool==='redstone'){const t=redTarget(h);return showBox(t?.box,t?.ok?'#ffffff':'#ff6a4d')}
  if(tool==='copy')return showBox(...copyBox(h));
  if(tool==='landmark'){const t=markTarget(h);return showBox(t?.box,t?.ok?'#ffffff':'#ff6a4d')}
  if(tool==='decor'){const t=decorTarget(h);return showBox(t?.box,'#ffffff')}
  if(tool==='path'||(tool==='erase'&&h.ground)){const w=tool==='erase'?size+1:isLine()?0:size,x=Math.floor(h.h[0]),z=Math.floor(h.h[2]);return showBox([x-w,G.ht(x,z),z-w,2*w+1,.3,2*w+1],tool==='erase'?'#ff6a4d':'#ffffff')}
  if(tool==='shop'&&h.ent?.cell){const l=houseRooms(h.ent),lo=k=>Math.min(...l.map(r=>r[k])),hi=(k,s)=>Math.max(...l.map(r=>r[k]+r[s]));return showBox([lo('X'),lo('Y'),lo('Z'),hi('X','S')-lo('X'),hi('Y','H')-lo('Y'),hi('Z','S')-lo('Z')],'#ffd27a')}
  if(h.ent?.cell)return showBox(cellBox(h.ent),tool==='erase'?'#ff6a4d':'#ffffff');
  showBox(tool==='erase'&&h.p?[...h.p,1,1,1]:null,'#ff6a4d');
}
function tell(h){ // names the block under the pointer
  const at=!h?null:h.p||tool==='block'&&h.b||[h.x,Math.max(-1,G.ht(h.x,h.z)-1),h.z];let id=at?G.get(...at):0;if(h?.ground&&h.h[1]>G.ht(h.x,h.z)+.02){const y=Math.floor(h.h[1]-.01);id=G.get(h.x,y,h.z)||id}
  const sign=id&&REG[id].kind==='sign'&&signOf(h.ent);$('blk').textContent=sign?'“'+sign.join(' ').trim()+'”':at?nice(id?REG[id].name:'grass_block'):'';$('blk').hidden=!at;
}
function act(e,del){
  if(choosing){const h=pick(e);if(!h?.ent?.cell){notice('Click a building.');return}only=oneBuilding(h.ent);choosing=false;notice(HINT[tool]||'');openExport();return}
  const h=pick(e);if(!h)return;
  if(tool==='block'){blockAct(h,del?'remove':variant.block);if(e.pointerType!=='touch')hover(e);return}
  if(tool==='ridge'&&del){const x=Math.floor(h.h[0]),z=Math.floor(h.h[2]);if(!(town.banks.get(x+','+z)>100)){notice('Right-click a mountain to take it away.');return}mark();levelMountain(town,x,z);rebuild();plop(false);return}
  if(tool==='river'&&del){const x=Math.floor(h.h[0]),z=Math.floor(h.h[2]);if(!(town.banks.get(x+','+z)<100)){notice('Right-click the water of a river or lake to fill it in.');return}mark();dryOut(town,x,z);rebuild();plop(false);return}
  if(tool==='nature'){if(!del)return;stroke={};const s=snap();drawTo(h,true);if(stroke.changed){undo.push(s);redo=[];plop(false)}stroke=null;return}
  if(del||tool==='erase'){if(!erase(h)&&h.ground){stroke={};const s=snap();drawTo(h,true);if(stroke.changed){undo.push(s);redo=[];plop(false)}stroke=null}}
  else if(h.over&&['build','decor','landmark','copy'].includes(tool))notice('There is a cave under here. Slide Cutaway down to build inside it.');
  else if(tool==='build')addRoom(roomTarget(h));
  else if(tool==='copy')copyAct(h);
  else if(tool==='landmark')markAct(h);
  else if(tool==='decor')place(decorTarget(h));
  else if(tool==='paint')paintOn(h);
  else if(tool==='shape')shapeAct(h);
  else if(tool==='redstone')redAct(h);
  else if(tool==='room'){if(h.ent?.cell)openRoom(h.ent);else notice('Click a house.')}
  else if(tool==='shop'){if(h.ent?.cell)openShop(h.ent);else notice('Click a house.')}
  if(e.pointerType!=='touch')hover(e);
}
const pts=new Map();let moved=0,pinch=null;
const pan=(dx,dy)=>{const k=view.d/innerHeight*.62,c=Math.cos(view.t),s=Math.sin(view.t);view.x-=(dx*c+dy*s)*k;view.z-=(-dx*s+dy*c)*k};
const draws=()=>!!AREA[tool]||tool==='path'||tool==='nature'||tool==='terrain'||tool==='erase'||!!TWO[tool];
cv.addEventListener('pointerdown',e=>{
  cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button});pinch=null;
  if(pts.size>1){if(stroke?.changed&&stroke.before){load(stroke.before);stale=true}stroke=null;moved=99;return}
  moved=0;stroke=null;
  if(e.button===0&&!e.shiftKey&&draws()){const h=pick(e);if(tool==='erase'&&!h?.ground)return;if(!h)return;stroke={from:h,before:snap()};if(tool==='path'||tool==='terrain'||tool==='nature')drawTo(h)}
});
cv.addEventListener('pointermove',e=>{
  const p=pts.get(e.pointerId);if(!p){if(e.pointerType!=='touch')hover(e);return}
  const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
  if(pts.size===2){const[a,b]=[...pts.values()],n={d:Math.hypot(a.x-b.x,a.y-b.y),a:Math.atan2(b.y-a.y,b.x-a.x),m:[(a.x+b.x)/2,(a.y+b.y)/2]};if(pinch){view.d*=pinch.d/n.d;let k=n.a-pinch.a;if(k>3)k-=2*Math.PI;if(k<-3)k+=2*Math.PI;view.t+=k;pan(n.m[0]-pinch.m[0],n.m[1]-pinch.m[1])}pinch=n;aim();return}
  if(stroke){if(TWO[tool]||AREA[tool])hover(e);else{drawTo(pick(e),tool==='erase');if(moved>6)hover(e)}return}
  if(moved<6)return;ghost.visible=face.visible=false;if(p.b===1||e.shiftKey)pan(dx,dy);else{view.t-=dx*.006;view.p+=dy*.005}aim();
});
const end=e=>{
  const p=pts.get(e.pointerId);if(!p)return;pts.delete(e.pointerId);pinch=null;const up=e.type==='pointerup';
  if(stroke&&!pts.size){const s=stroke;
    if(AREA[tool]){stroke=null;showBox(null);if(up){const p=AREA[tool].plan(s.from,moved<6?null:pick(e));if(p)AREA[tool].act(p);else notice(tool==='wall'?'Drag along the ground to build a wall.':'Drag further to lay a street.')}}
    else if(TWO[tool]){stroke=null;if(up){const t=TWO[tool](s.from,moved<6?null:pick(e));if(t&&!t.item&&!t.why)t.why='That does not fit there.';place(t);strip();ui()}if(e.pointerType!=='touch')hover(e)}
    else{if(up&&moved<6&&tool!=='terrain'&&tool!=='nature')drawTo(pick(e),tool==='erase');stroke=null;if(s.changed){undo.push(s.before);redo=[];plop(tool!=='erase')}}
    return}
  if(up&&moved<6&&!pts.size&&p.b!==1)act(e,p.b===2);else if(!pts.size)store();
};
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerleave',()=>{showBox(null);tell(null)});cv.addEventListener('wheel',e=>{e.preventDefault();view.d*=Math.exp(e.deltaY*(e.deltaMode?.03:.001));aim()},{passive:false});
const KEYT={y:'ridge',h:'river',n:'nature',a:'shape',q:'redstone',x:'block',m:'room',w:'wall',j:'shop',i:'district',u:'street',t:'terrain',b:'build',s:'stairs',g:'bridge',k:'deck',o:'canopy',p:'path',d:'decor',c:'paint',v:'copy',l:'landmark',e:'erase'};
const setTool=t=>{tool=t;stroke=null;showBox(null);grid.visible=t==='build';clearTimeout(noteT);$('hint').textContent=HINT[t];strip();ui()};
addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')||e.target.matches('input,select'))return;const k=e.key.toLowerCase(),cmd=e.ctrlKey||e.metaKey;
  if(cmd&&k==='z'){e.preventDefault();e.shiftKey?step(redo,undo):step(undo,redo)}else if(cmd&&k==='y'){e.preventDefault();step(redo,undo)}else if(cmd)return;
  else if(k>='1'&&k<='9'){const b=$('strip').querySelectorAll('[role=radio]')[k-1];if(b)b.click()}
  else if(k==='r'&&tool==='copy')turnClip();
  else if(k==='f')startWalk();
  else if(k==='r'){turn=(turn+1)&3;notice('Turned to face '+['south','west','north','east'][turn]+'.')}
  else if(k==='['||k===']')setSize(Math.max(0,Math.min(2,size+(k===']'?1:-1))));
  else if(KEYT[k])setTool(KEYT[k]);
  else if(k.startsWith('arrow')&&e.target===cv){if(k==='arrowleft')view.t-=.12;if(k==='arrowright')view.t+=.12;if(k==='arrowup')view.p+=.08;if(k==='arrowdown')view.p-=.08;aim()}
});

/* ---------- 10. Controls, saving, export ---------- */
const PICKS={ridge:CRAGS.slice(1).map((r,i)=>[i+1,r.n]),river:[...RIVERS.slice(1).map((r,i)=>[i+1,r.n]),['bridge','Bridge across'],['mill','Water mill'],['dock','Fishing dock']],nature:[...WILDS.slice(1).map((n,i)=>[i+1,n]),[0,'Clear']],shape:[['round','Round tower'],['hip','Hipped roof'],['turn','Turn the roof'],['terrace','Roof terrace'],['balcony','Balcony'],['bay','Bay window'],['curved','Curved roof'],['halfhip','Half-hipped roof'],['turret','Corner tower'],['chimney','Chimney'],['garden','Garden'],['wheel','Mill wheel'],['jetty','Upper floor out'],['wing','Side wing'],['passage','Passage'],['plain','Plain']],redstone:[['sorter','Item sorter'],['canefarm','Sugar cane farm'],['wheatfarm','Wheat farm'],['coop','Egg coop'],['smelter','Furnace house'],['hiddenstairs','Hidden stairs'],['library','Secret library'],['leverbridge','Working drawbridge'],['carttower','Cart tower'],['lift','Water lift']],block:[['add','Add'],['change','Swap'],['remove','Take away'],['take','Pick up from the town']],shop:[...JOBKEYS.map(k=>[k,JOBS[k].n]),['home','Home']],wall:[[3,'Round the houses'],[1,'Square'],[2,'Circle'],[0,'Straight']],street:[[0,'Road'],[5,'Road over the hills'],[2,'Roundabout'],[3,'Crossing'],[4,'Street sign'],[1,'Railway']],district:DISTRICT,terrain:[[0,'Raise'],[1,'Lower'],[2,'Flatten'],[3,'Smooth'],[4,'Cliff'],[5,'Water'],[6,'Land'],[7,'Island'],[8,'Cave'],[9,'Sky island']],stairs:[[0,'Stone'],[1,'Timber'],[2,'Covered'],[3,'Zigzag'],[4,'Turret'],[5,'Grand'],[6,'Spiral'],[7,'Corner'],[8,'Angled'],[9,'Curved'],[10,'Double'],[11,'Ladder']],bridge:[[0,'Stone arches'],[1,'Timber'],[2,'Covered'],[3,'Rope'],[4,'Drawbridge'],[5,'Fortified'],[6,'Plank walk'],[7,'Garden'],[8,'Market'],[9,'Ruined']],
  deck:[[0,'Timber'],[1,'Railed'],[2,'Stone quay'],[3,'Pontoon'],[4,'Round'],[5,'Garden terrace'],[6,'Fishing dock']],canopy:[[0,'Red cloth'],[1,'Blue cloth'],[2,'Shingle'],[3,'Pergola'],[4,'Green cloth'],[5,'Thatch'],[6,'Lantern strings']],path:[[1,'Gravel'],[2,'Cobble'],[3,'Dirt'],[9,'Paving'],[10,'Boardwalk'],[8,'Sand'],[4,'Stream'],[5,'Hedge'],[6,'Fence'],[7,'Low wall']],
  decor:[]};
const DECOR={all:[['tree','Tree'],['pine','Pine'],['lamp','Lamp post'],['lantern','Lantern'],['ivy','Ivy'],['banner','Banner'],['garden','Flower bed'],['fountain','Fountain'],['bench','Bench'],['boat','Boat'],['rocks','Rocks'],['bellpost','Village bell']],
  0:[['well','Well'],['stall','Market stall'],['cart','Hay cart'],['crates','Crates'],['vines','Vines'],['winepress','Wine press'],['fire','Campfire'],['haystack','Haystack'],['woodpile','Woodpile'],['statue','Statue'],['gate','Garden gate'],['scarecrow','Scarecrow'],['graves','Graves'],['ruin','Ruins']],
  1:[['pool','Pool'],['sunbed','Sunbeds'],['streetlight','Street light'],['car','Car'],['sculpture','Sculpture'],['hedge','Planter'],['balloon','Hot-air balloon']],
  2:[['torii','Torii gate'],['toro','Stone lantern'],['koi','Koi pond'],['zen','Zen garden'],['bamboo','Bamboo'],['bonsai','Bonsai'],['gate','Garden gate'],['well','Well']],
  3:[['palm','Palm'],['cactus','Cactus'],['tent','Tent'],['oasis','Oasis'],['rug','Rug seller'],['camel','Camels'],['obelisk','Obelisk'],['well','Well'],['stall','Market stall'],['fire','Campfire']],
  4:[['palm','Palm'],['umbrella','Beach umbrella'],['lighthouse','Lighthouse'],['icecream','Ice cream cart'],['surf','Surfboards'],['stall','Market stall'],['crates','Crates'],['cannon','Cannon'],['treasure','Treasure'],['ruin','Ruins']],
  6:[['runestone','Runestone'],['firepit','Fire pit'],['longship','Longship'],['dryrack','Drying rack'],['snowman','Snowman'],['sled','Sled'],['rink','Ice rink'],['woodpile','Woodpile'],['well','Well']],
  7:[['gears','Gears'],['boiler','Boiler'],['steamlamp','Steam lamp'],['pipes','Pipes'],['engine','Steam engine'],['clockpost','Street clock'],['crane','Crane'],['tesla','Tesla coil'],['crates','Crates'],['statue','Statue']],
  5:[['neonsign','Neon sign'],['hologram','Hologram'],['vending','Vending machines'],['hovercar','Hover car'],['noodles','Noodle bar'],['pylon','Pylon'],['streetlight','Street light']],
  8:[['dwarf','Stone dwarf'],['pillar','Great pillar'],['anvil','Smithy'],['brazier','Brazier'],['minecart','Mine carts'],['crystal','Crystals'],['kegs','Ale kegs'],['bones','Dragon bones']],
  10:[['netherportal','Nether portal'],['soulfire','Soul fire'],['lavapool','Lava pool'],['fungus','Giant fungus'],['basaltcol','Basalt columns'],['wartbed','Wart bed'],['bones','Old bones'],['pillar','Great pillar'],['brazier','Brazier']],
  11:[['endlamp','Rod lamp'],['voidtree','Violet tree'],['endrocks','End stones'],['crystal','Crystals'],['obelisk','Obelisk'],['sculpture','Sculpture']],
  9:[['moonwell','Moonwell'],['mushroom','Giant mushroom'],['glowtree','Glowing willow'],['leafarch','Leaf arch'],['crystal','Crystals'],['bones','Dragon bones']]};
// landmarks: ready-made arrangements of rooms (x, z, floors), and special buildings that belong to one theme
const PLANS={surprise:['Surprise house',[[0,0,2]]],cottage:['Cottage',[[0,0,1],[1,0,2]]],rows:['Row houses',[[0,0,2],[1,0,1],[2,0,2],[3,0,1],[4,0,2]]],inn:['Inn',[[0,0,2],[1,0,3],[2,0,2],[0,1,1],[1,1,1]]],church:['Church',[[0,0,4],[1,0,2],[2,0,2],[3,0,2]]],manor:['Manor',[[0,0,2],[1,0,2],[2,0,2],[0,1,1],[2,1,1]]],hall:['Great hall',[[1,0,1],[0,1,1],[1,1,2],[2,1,1],[1,2,1]]],cloister:['Cloister',[[0,0,2],[1,0,1],[2,0,2],[0,1,1],[2,1,1],[0,2,2],[1,2,1],[2,2,2]]],tower:['Tall tower',[[0,0,6]]],gate:['Gatehouse',[[0,0,3],[2,0,3]]],twins:['Twin towers',[[0,0,5],[2,0,5]]],quad:['Four towers',[[0,0,3],[2,0,3],[0,2,3],[2,2,3]]],
  castle:['Castle',[[0,0,4],[1,0,2],[2,0,2],[3,0,4],[0,1,2],[3,1,2],[0,2,2],[3,2,2],[0,3,4],[1,3,2],[2,3,2],[3,3,4]]],palace:['Palace',[[0,0,2],[1,0,1],[2,0,1],[3,0,1],[4,0,2],[0,1,1],[1,1,2],[2,1,3],[3,1,2],[4,1,1],[1,2,1],[2,2,1],[3,2,1]]],steps:['Stepped hall',[...Array(25)].map((_,n)=>{const x=n%5,z=n/5|0;return[x,z,1+Math.min(x,z,4-x,4-z)]})]};
const SPECIAL={0:[['chapel','Chapel'],['barn','Barn'],['abbey','Abbey'],['garth','Garden walk'],['station','Railway station'],['arena','Old theatre']],1:[['greenhouse','Greenhouse'],['coaster','Roller coaster'],['carousel','Carousel'],['circus','Circus tent'],['droptower','Drop tower'],['parkgate','Park gate'],['ferris','Ferris wheel']],2:[['teahouse','Tea house']],3:[['pyramid','Pyramid']],4:[['ferris','Ferris wheel'],['lighthouse','Lighthouse'],['galleon','Galleon'],['wreck','Shipwreck'],['skullrock','Skull rock'],['temple','Old temple']],5:[['reactor','Reactor']],6:[['stave','Stave church']],7:[['clockhall','Clock hall'],['factory','Factory'],['airdock','Airship dock']],8:[['minehead','Mine head'],['greatforge','Great forge'],['greatgate','Great gate'],['dragon','Sleeping dragon']],9:[['greattree','Great tree'],['wizard','Wizard tower'],['portal','Portal'],['dragon','Sleeping dragon']],10:[['firekeep','Fire keep'],['greatgate','Great gate'],['dragon','Sleeping dragon']],11:[['endspire','End spire'],['portal','Portal']]};
const FARMMARKS=[['pen','Animal pen']];
const ALLMARKS=['dreamstreet','dreamfarm',...Object.keys(PLANS),...Object.values(SPECIAL).flat().map(d=>d[0]),...FARMMARKS.map(d=>d[0])].map(k=>[k]);
const ALLDECOR=[...DECOR.all,...THEMES.flatMap((_,i)=>DECOR[i])];
const setTheme=t=>{theme=t;PICKS.decor=[...DECOR[t],...DECOR.all];PICKS.landmark=[['surprise',PLANS.surprise[0]],['dreamstreet','Surprise street'],['dreamfarm','Surprise farm'],...SPECIAL[t],...FARMMARKS,...Object.entries(PLANS).filter(e=>e[0]!=='surprise').map(([k,v])=>[k,v[0]])];if(!PICKS.landmark.some(p=>p[0]===variant.landmark))variant.landmark=PICKS.landmark[3][0];if(!PICKS.decor.some(p=>p[0]===variant.decor))variant.decor=PICKS.decor[0][0];if(STYLES[paint].t!==t)paint=STYLES.findIndex(q=>q&&q.t===t)};
setTheme(0);
$('themes').innerHTML=THEMES.map((n,i)=>`<button role="radio" data-t="${i}">${n}</button>`).join('');
$('themes').onclick=e=>{const b=e.target.closest('button');if(!b)return;setTheme(+b.dataset.t);strip();ui();store()};
const verOptions=()=>VERSIONS.map((v,i)=>new Option(v.n,i));
function setVersion(i){ver=i;DATAV=Math.max(2586,VERSIONS[i].dv);$('ver').value=i;const old=VERSIONS[i].dv<2000;{const d=VERSIONS[i].dv<2586;$('f-datapack').disabled=d;$('f-datapack').closest('label').style.opacity=d?.45:1}for(const f of['schem','litematic']){$('f-'+f).disabled=old;$('f-'+f).closest('label').style.opacity=old?.45:1;$('f-'+f).nextElementSibling.nextElementSibling.textContent=(f==='schem'?'WorldEdit and FAWE':'Litematica')+(old?', not made for 1.12':', Minecraft '+VERSIONS[i].n.split(' ')[0]+' or newer')}if(old)$('f-schematic').checked=true}
$('ver').replaceChildren(...verOptions());$('sver').replaceChildren(...verOptions());
$('ver').onchange=()=>{setVersion(+$('ver').value);rebuild(true);notice('Using only blocks from Minecraft '+VERSIONS[ver].n.split(' ')[0]+'.')};
function strip(){
  $('themes').hidden=tool==='terrain'||tool==='nature'||tool==='river'||tool==='ridge'||tool==='shape'||tool==='block'||tool==='room'||tool==='erase'||tool==='copy'||tool==='shop';
  const s=$('strip'),sw=()=>STYLES.map((q,i)=>q&&q.t===theme?`<button class="sw" role="radio" data-p="${i}" title="${q.name}" aria-label="${q.name}"><i style="background:${q.css[0]}"></i><i style="background:${q.css[1]}"></i></button>`:'').join('')+(tool==='build'?'<button class="pick" id="surprise">Surprise me</button>':'')+`<button class="pick" id="ownstyle">${STYLES[paint]?.mine?'Change style':'New style'}</button>`;
  if(PICKS[tool]){s.innerHTML=PICKS[tool].map(([v,n])=>`<button class="pick" role="radio" data-v="${v}">${tool==='path'&&v===3&&theme===6?'Snow':tool==='path'&&v===3&&theme===10?'Netherrack':tool==='path'&&v===3&&theme===11?'End stone':n}</button>`).join('')+(tool==='landmark'?'<button class="pick turn" id="turn">Turn</button><span class="cut"></span>'+sw():tool==='decor'||tool==='block'||tool==='redstone'?'<button class="pick turn" id="turn">Turn</button>':'');if(tool==='redstone')redStrip(s);if(tool==='block')blockStrip(s)}
  else if(tool==='copy')s.innerHTML=clip?'<button class="pick" id="another">Pick another building</button><button class="pick turn" id="turn">Turn</button><button class="pick" id="libbtn">Library</button><button class="pick" id="sharebtn">Share as a code</button>':'<button class="pick" id="libbtn">Library</button><button class="pick" id="pastebtn">Paste a building code</button>';
  else s.innerHTML=tool==='erase'||tool==='street'||tool==='room'?'':sw();
  s.classList.toggle('many',tool==='landmark'||tool==='redstone'||tool==='nature'||tool==='river'||tool==='ridge');s.hidden=tool==='erase'||tool==='room';
}
$('strip').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='ownstyle'){openStyle();return}if(b.id==='surprise'){variant.landmark='surprise';dream=null;setTool('landmark');notice('Click the ground. Every house is a different one. A whole street or farm is there too.');return}if(b.id==='blkpick'){openShelf();return}if(b.id==='libbtn'){openLibrary();return}if(b.id==='nightlamps'){nightLampsNow();return}if(b.id==='sharebtn'||b.id==='pastebtn'){shareBox(b.id==='pastebtn');return}if(b.id==='another'){clip=null;strip();notice(HINT.copy)}else if(b.id==='turn'&&tool==='copy')turnClip();else if(b.id==='turn'){turn=(turn+1)&3;notice('Turned to face '+['south','west','north','east'][turn]+'.')}else if(b.dataset.p)paint=+b.dataset.p;else if(tool==='district')variant.district=DIST.kind=b.dataset.v;else variant[tool]=tool==='decor'||tool==='landmark'||tool==='shop'||tool==='block'||tool==='shape'||tool==='redstone'||tool==='river'&&isNaN(b.dataset.v)?b.dataset.v:+b.dataset.v;ui()};
document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>setTool(b.dataset.tool));
function ui(){
  $('strip').querySelectorAll('[role=radio]').forEach(b=>b.setAttribute('aria-checked',b.dataset.p?+b.dataset.p===paint:b.dataset.v===String(variant[tool])));
  document.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tool===tool));
  document.querySelectorAll('#themes button').forEach(b=>b.setAttribute('aria-checked',+b.dataset.t===theme));
  $('undo').disabled=!undo.length;$('redo').disabled=!redo.length;
  const {S,H}=SIZES[size];$('dims').textContent=tool==='ridge'?'Up to '+RIDGEH[size]+' high':tool==='river'?(isNaN(variant.river)?'Click water':'River '+(2*RIVW[size]+1)+' wide'):tool==='nature'?2*NATR[size]+1+' across':tool==='shape'?'Click a house':tool==='redstone'?(variant.redstone==='lift'?'Lift':'Next machine'):tool==='street'&&variant.street===2?2*RING[size][1]+5+' across':tool==='street'&&variant.street>2&&variant.street<5?'Click':tool==='block'?'One block':tool==='room'?'Click a house':tool==='shop'?'Click a house':tool==='wall'?[3,5,5][size]+' thick, '+[5,7,10][size]+' high':tool==='stairs'?(variant.stairs===6?[5,7,9][size]+' across':variant.stairs===4?'Stair tower':variant.stairs===11?'Ladder':variant.stairs===12?'Lift':[2,3,4][size]+' wide'):tool==='bridge'?([5,8].includes(variant.bridge)?[5,7,9]:variant.bridge===3?[3,3,5]:[3,5,7])[size]+' wide':tool==='terrain'?2*TR()+1+' across':tool==='deck'?[5,7,9][size]+' wide, or drag':tool==='canopy'?[3,4,5][size]+' high':tool==='erase'?'Rubs '+[3,5,7][size]+' wide':tool==='district'&&OPEN.has(DIST.kind)?'Drag out an area':tool==='street'||tool==='district'?'Streets '+[3,5,7][size]+' wide':tool==='path'?(isLine()?(variant.path===6?'Fence':[1,2,3][size]+' high'):[1,3,5][size]+' wide'):tool==='copy'?(clip?clip.cells.length+(clip.cells.length>1?' rooms':' room'):'Pick a building'):tool==='landmark'?'Next building':tool==='decor'?'Next decoration':`${S} × ${S}, ${H} high`;
  $('knob').style.transform=`rotate(${[-128,0,128][size]}deg)`;document.querySelectorAll('#dial [role=radio]').forEach((e,i)=>e.setAttribute('aria-checked',i===size));
}
const state=()=>({v:3,...JSON.parse(snap()),mine:usedOwn(),next:age,hand:inHandNow,world:town.world?town.world.saved||(town.world.saved=landSave(town.world)):undefined,size,paint,theme,ver:VERSIONS[ver].dv,variant,night,hour,motion,sound,view:{...view},name:$('nm').value});
let storeT;const store=()=>{clearTimeout(storeT);storeT=setTimeout(()=>{try{localStorage.setItem('gablewick',JSON.stringify(state()))}catch{}},250)};
function restore(s){
  let own;if(!s||!Array.isArray(s.cells))return false;const int=Number.isInteger,t=newTown();let top=1;
  if(s.v===2||s.v===3){
    for(const l in s.lats||{}){const L=s.lats[l];if(/^[a-z0-9_-]+$/i.test(l)&&L&&[0,1,2].includes(L.s)&&int(L.ox)&&int(L.oy)&&int(L.oz))t.lats[l]={s:L.s,ox:L.ox,oy:L.oy,oz:L.oz}}
    own=new Map();for(const e of Array.isArray(s.mine)?s.mine.slice(0,OWNMAX):[])if(Array.isArray(e)&&e[1]&&typeof e[1]==='object'){const i=addOwn(e[1]);if(i)own.set(e[0],i)}if(own.size)keepOwn();
    for(const e of s.cells){if(!Array.isArray(e)||typeof e[0]!=='string')continue;if(e[1]>=OWN0)e[1]=own.get(e[1])||(s.mine?1:e[1]);const[l,x,y,z]=parseKey(e[0]);if(!t.lats[l]||!int(x)||!int(y)||!int(z)||!STYLES[e[1]])continue;const b=boxOf(t.lats[l],x,y,z);if(b.X>=0&&b.Y>=0&&b.Z>=0&&b.X+b.S<=WS&&b.Z+b.S<=WS&&b.Y+b.H<=TOP)t.cells.set(e[0],e[1])}
    if(s.world&&typeof s.world==='object')try{const W=landOpen(s.world),m=landMaps(W);t.world=W;t.height=new Map(m.height);t.paths=new Map(m.paths);for(const e of s.height||[])if(e[1]===null)t.height.delete(e[0]);for(const e of s.paths||[])if(e[1]===null)t.paths.delete(e[0])}catch{return false}
    for(const k of['paths','lines'])for(const e of s[k]||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&int(e[1])&&e[1]>0&&(k==='paths'?e[1]<THEMES.length*100&&e[1]%100<21:e[1]>>8<THEMES.length))t[k].set(e[0],e[1]);
    for(const e of s.height||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&int(e[1])&&e[1]>0&&e[1]<=HMAX)t.height.set(e[0],e[1]);
    for(const e of s.sea||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&int(e[1])&&e[1]>0&&e[1]%100<=TOP-8&&e[1]<1e4)t.sea.set(e[0],e[1]);
    for(const e of s.jobs||[])if(Array.isArray(e)&&t.cells.has(e[0])&&JOBS[e[1]])t.jobs.set(e[0],e[1]);for(const e of s.age||[])if(Array.isArray(e)&&t.cells.has(e[0])&&[1,2,3].includes(e[1]))t.age.set(e[0],e[1]);
    for(const e of s.rooms||[])if(Array.isArray(e)&&t.cells.has(e[0])&&goodRoom(e[1]))t.rooms.set(e[0],e[1]);for(const e of(s.edits||[]).slice(0,EDITMAX))if(Array.isArray(e)&&goodSpot(e[0])&&goodKey(e[1]))t.edits.set(e[0],e[1]);
    for(const e of s.forms||[])if(Array.isArray(e)&&t.cells.has(e[0])&&goodForm(e[1]))t.forms.set(e[0],e[1]);for(const e of s.wild||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&int(e[1])&&e[1]>=0&&e[1]<WILDS.length)t.wild.set(e[0],e[1]);for(const e of s.banks||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&int(e[1])&&e[1]>0&&(e[1]<RIVERS.length||e[1]>100&&e[1]<100+CRAGS.length))t.banks.set(e[0],e[1]);{const L=s.land;if(L&&int(L.k)&&L.k>0&&L.k<WILDS.length&&int(L.x)&&int(L.z)&&int(L.r)&&L.r>0&&L.r<WS)t.land={k:L.k,x:L.x,z:L.z,r:L.r}}
    t.cheap=s.cheap===true;t.selflit=s.selflit===true;t.season=['spring','autumn','winter'].includes(s.season)?s.season:'';for(const e of s.lights||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&/^-?\d+[hsp]( -?\d+[hsp])*$/.test(e[1]))t.lights.set(e[0],e[1]);
    for(const e of s.rock||[])if(Array.isArray(e)&&/^\d+,\d+$/.test(e[0])&&int(e[1])&&e[1]>-HMAX&&(e[1]<0||e[1]%100>1&&e[1]/100<=HMAX+1))t.rock.set(e[0],e[1]);
    for(const i of s.items||[])if(i&&['stairs','bridge','deco','deck','canopy','wall'].includes(i.t)&&(i.t!=='wall'||Array.isArray(i.pts)&&[0,1,2].includes(i.s)&&WALLS[i.th])&&(i.age===undefined||[1,2,3].includes(i.age))&&(i.dt===undefined||[1,2].includes(i.dt))&&(i.text===undefined||goodSign(i.text))&&(int(i.x)&&int(i.z)&&(!i.pts||Array.isArray(i.pts)&&i.pts.length>1&&i.pts.length<30&&i.pts.every(p=>Array.isArray(p)&&int(p[0])&&int(p[1])&&p[0]>-9&&p[0]<WS+9&&p[1]>-9&&p[1]<WS+9))||int(i.x0)&&int(i.z0)&&int(i.x1)&&int(i.z1)&&i.x1-i.x0<61&&i.z1-i.z0<61)&&int(i.id)&&(i.n??1)<160&&(i.Y??0)<TOP){t.items.push(i);top=Math.max(top,i.id+1)}
    if(s.v===2)shiftTown(t,HALF-96); // from when the map was smaller
  }else{ // a town from the first version: one scale for everything, on a 16 by 16 grid
    const z=[0,1,2].includes(s.size)?s.size:1,off=Math.floor((WS/SIZES[z].S-16)/2);
    for(let i=0;i+1<s.cells.length;i+=2){const k=s.cells[i],v=s.cells[i+1];if(int(k)&&k>=0&&k<3072&&STYLES[v])t.cells.set(`s${z}:${k%16+off},${Math.floor(k/256)},${Math.floor(k/16)%16+off}`,v)}
  }
  town=t;nid=top;if([0,1,2].includes(s.size))size=s.size;if(THEMES[s.theme])theme=s.theme;{const p=s.paint>=OWN0?own?.get(s.paint):s.paint;if(STYLES[p])paint=p}{const i=VERSIONS.findIndex(v=>v.dv===s.ver);setVersion(i<0?0:i)}if(s.hour>=0&&s.hour<=24)hour=+s.hour;else if('night'in s)hour=s.night?22:12;if('motion'in s&&!still&&!window.__quiet){motion=!!s.motion;$('motion').setAttribute('aria-pressed',motion)}if('sound'in s)sound=!!s.sound;if(typeof s.name==='string')$('nm').value=s.name.slice(0,40);
  setAge([1,2,3].includes(s.next)?s.next:0);if(SHELF.has(s.hand))inHandNow=s.hand;if(s.view)for(const k in view)if(Number.isFinite(s.view[k]))view[k]=s.view[k];
  if(s.variant)for(const k in variant)if((k==='decor'?ALLDECOR:k==='landmark'?ALLMARKS:PICKS[k]).some(p=>p[0]===s.variant[k]))variant[k]=s.variant[k];DIST.kind=variant.district;setTheme(theme);return true;
}
function setSize(s){size=s;fitGrid();showBox(null);ui();store()}
document.querySelectorAll('#dial [role=radio]').forEach(g=>{g.onclick=()=>setSize(+g.dataset.s);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSize(+g.dataset.s)}}});
$('knob').onclick=()=>setSize((size+1)%3);
$('cut').oninput=e=>{const v=+e.target.value;cutY=v>=50?1e9:v;$('cutv').textContent=v>=50?'Off':v+' high';rebuild(true)};
$('undo').onclick=()=>step(undo,redo);$('redo').onclick=()=>step(redo,undo);
$('more').onclick=()=>$('more').setAttribute('aria-expanded',document.querySelector('aside').classList.toggle('open'));
let setupTheme=0;
function openSetup(first){setupTheme=theme;$('sver').value=ver;$('setup').dataset.first=first?1:'';$('scancel').hidden=!!first;drawSetup();$('setup').showModal()}
const drawSetup=()=>{$('sthemes').innerHTML=THEMES.map((n,i)=>`<button type="button" role="radio" aria-checked="${i===setupTheme}" data-t="${i}">${n}</button>`).join('')};
$('sthemes').onclick=e=>{const b=e.target.closest('button');if(b){setupTheme=+b.dataset.t;drawSetup()}};$('scancel').onclick=()=>$('setup').close();
const begin=example=>{setVersion(+$('sver').value);setTheme(setupTheme);if($('setup').dataset.first){undo=[];redo=[]}else if(town.cells.size||town.items.length||town.paths.size||town.height.size||town.rock.size||town.wild.size||town.land||town.world)mark();town=newTown();if(example==='city')landRound(PLACES[picked('cplace')][1]/2+58);else if(!example)landRound(120);regen();if(example==='random')randomTown();else if(example==='city'){newPlace();if($('clib').checked)useLibrary();if($('cwall').checked&&!OPEN.has(picked('cplace'))||$('cwall').checked&&['village','farm','harbour','camp','vineyard','caravan','ski'].includes(picked('cplace')))wallPlace();ageNew(new Set(),0)}else if(example)sample();$('setup').close();tool='build';refresh();notice(example==='city'&&CAVES.has(picked('cplace'))?'Slide Cutaway down, or walk in, to see the inside.':undo.length?'New map. Undo brings the old one back.':HINT[tool])};
$('sempty').onclick=()=>begin(false);$('sexample').onclick=()=>begin(true);$('srandom').onclick=()=>begin('random');$('scity').onclick=async()=>{await readyLibrary();$('setup').close();busy('Building…',()=>begin('city'))};
$('clear').onclick=()=>openSetup(false);
$('night').onclick=()=>{hour=night?12:22;mood();store()};$('hour').oninput=e=>{hour=+e.target.value;mood();store()};
$('motion').onclick=()=>{motion=!motion;folkSoon();people(clock.value);$('motion').setAttribute('aria-pressed',motion);store();dirty=true};$('motion').setAttribute('aria-pressed',motion);$('sound').onclick=()=>{sound=!sound;$('sound').setAttribute('aria-pressed',sound);store()};
const app=window.gablewickApp||null, hosted=!app&&!!window.claude?.use, dl=hosted?window.claude.use('downloads').catch(()=>null):null;
async function deliver(name,data){
  if(app){const r=await app.saveAs(name,typeof data==='string'?data:new Uint8Array(data));if(!r)throw{code:'declined'};return r}
  if(hosted){const d=await dl;if(!d)throw{message:'Downloads are not available in this view. Open the page while signed in to Claude.'};await d.save({filename:name,data});return}
  const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);
}
const fname=()=>$('nm').value.trim().toLowerCase().replace(/[^\p{L}\d_-]+/gu,'_').replace(/^_+|_+$/g,'')||'my_town';
$('save').onclick=()=>deliver(fname()+'.json',JSON.stringify(state())).then(()=>notice('Town saved.')).catch(e=>notice(e.code==='declined'?'Save cancelled.':e.message||'Could not save.'));
$('open').onclick=()=>$('file').click();
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(/\.(schem|schematic|litematic)$/i.test(f.name)){readLand(f);return}try{const j=JSON.parse(await f.text());if(j&&j.gablewickLibrary){readLibrary(j);return}const before=snap();if(!restore(j))throw 0;undo.push(before);redo=[];refresh();notice('Town opened.')}catch{notice('That file is not a saved Gablewick town.')}};
const FM=['schem','litematic','schematic','datapack'], wanted=f=>$('f-'+f).checked&&!$('f-'+f).disabled;
const swatch=n=>{let id=REG.findIndex(b=>b.name===n);if(id<1)id=REG.findIndex((b,i)=>i&&inHand(i).some(([a])=>a===n));if(id<1)return'#7a6a55';const bx=boxes(id),t=TILES[bx[0]?.[6]??tileFor(REG[id],0)];let r=0,g=0,b=0;for(let i=0;i<1024;i+=4){r+=t[i];g+=t[i+1];b+=t[i+2]}return`rgb(${r>>8},${g>>8},${b>>8})`};
const tally=c=>c?shopping(c.data):[];
const stacks=k=>k<64?'':[Math.floor(k/64)+(k<128?' stack':' stacks'),k%64||''].filter(Boolean).join(' + ');
function blockList(c){ // what the town is made of, counted the way a chest is
  $('blocks').innerHTML=tally(c).map(([n,k])=>`<li><i style="background:${swatch(n)}"></i><span>${nice(n)}<small>${stacks(k)}</small></span><b>${k.toLocaleString('en')}</b></li>`).join('');
}
function sum(){const c=crop(G,$('o-ground').checked,only);$('sum').textContent=c?`${only?'One building. ':town.world?'Only what you built or changed. ':''}${c.w} × ${c.l} blocks, ${c.h} high. ${c.count.toLocaleString('en')} blocks in all.`:'The meadow is empty.';blockList(c);const n=FM.filter(wanted).length;$('go').disabled=!c||!n;$('go').textContent=app?'Export':hosted?'Download zip':n>1?`Download ${n} files`:'Download'}
$('openExport').onclick=()=>{only=null;openExport()};
function openExport(){landText();if(lastRun.part){flush();regen(true);dirtySq.clear();freshSq.clear()}$('msg').textContent='';$('what').value=only?'one':'all';$('o-ground').disabled=!!only;sum();if(app)targets();$('dlg').showModal()}
$('what').onchange=e=>{if(e.target.value==='one'){choosing=true;$('dlg').close();notice('Click the building you want to export. Esc goes back.')}else{only=null;$('o-ground').disabled=false;sum()}};
$('close').onclick=()=>$('dlg').close();
$('o-furn').onchange=$('o-inside').onchange=()=>{rebuild(true);sum()};for(const f of FM)$('f-'+f).onchange=()=>{sum();if(f==='datapack')worldList()};$('o-ground').onchange=sum;$('nm').onchange=store;
const packSay=fs=>{const p=fs.find(f=>f.pack)?.pack;if(!p)return'';const s=packSeconds(p);return` In the world, type /function ${p.slug}:start. It builds in about ${s<90?Math.max(5,Math.round(s/5)*5)+' seconds':Math.round(s/60)+' minutes'}.`};
async function worldList(){const on=app&&app.worlds&&wanted('datapack');$('worldbox').hidden=!on;if(!on)return;const v=$('inst').value,l=v&&v!=='?'?await app.worlds(v):[],was=$('world').value;$('world').replaceChildren(...l.map(w=>new Option(w.name,w.id)),new Option(l.length?'Only save the file':'No worlds found, only save the file',''));if(l.some(w=>w.id===was))$('world').value=was}
async function files(){const c=crop(G,$('o-ground').checked,only),n=fname(),mk={schem:toSchem,litematic:toLitematic,schematic:toSchematic},o=[];if(wanted('datapack')){const p=await toDatapack(c,G,$('nm').value.trim()||'My town',VERSIONS[ver].dv);o.push({name:p.slug+'_datapack.zip',data:p.data,pack:p})}for(const f of FM)if(mk[f]&&wanted(f))o.push({name:n+'.'+f,data:await mk[f](c,n)});return o}
// desktop app only: write straight into a Minecraft installation or a folder of your choice
async function targets(pickIt){const t=await app.targets(),s=$('inst');s.replaceChildren(...t.list.map(x=>new Option(x.name,x.path)),new Option('Choose a folder…','?'));worldList();s.value=pickIt||(t.list.some(x=>x.path===t.last)?t.last:t.list[0]?.path??'?')}
if(app){$('appbox').hidden=false;$('inst').onchange=async()=>{if($('inst').value==='?'){const p=await app.chooseFolder();await targets(p||undefined)}worldList()}}
$('go').onclick=async()=>{
  $('go').disabled=true;$('msg').textContent='Packing blocks…';
  try{const fs=await files();
    if(app){let to=$('inst').value;if(to==='?'){to=await app.chooseFolder();if(!to)throw{code:'declined'};await targets(to)}const r=await app.exportTo(to,fs.map(f=>({name:f.name,data:f.data})),$('world').value);if(r.error)throw{message:r.error};$('msg').textContent='Saved to '+r.folders.join(' and ')+'.'+packSay(fs)}
    else{if(hosted)await(fs.length===1&&fs[0].pack?deliver(fs[0].name,new Blob([fs[0].data])):deliver(fname()+'.zip',zip(fs)));else for(const f of fs){await deliver(f.name,f.data);await new Promise(r=>setTimeout(r,250))}$('msg').textContent=(hosted&&!(fs.length===1&&fs[0].pack)?'Saved. Unzip it and put each file in its folder.':'Saved.')+packSay(fs)}}
  catch(e){$('msg').textContent=e.code==='declined'?'Export cancelled.':e.code==='rate_limited'?'Another download is still open. Try again in a moment.':e.message||'The export failed.'}
  $('go').disabled=false;
};
function refresh(){fitGrid();mood();aim();$('sound').setAttribute('aria-pressed',sound);rebuild(true);setTool(tool)}
function sample(){ // a small harbour under a castle hill
  const mine=STYLES.map((q,i)=>q&&q.t===theme&&!q.mine?i:0).filter(Boolean), keepV={...variant};
  const at=(s,X,Y,Z,c0,n)=>{const c=theme?mine[c0===8?mine.length-1:(c0-1)%mine.length]:c0,t=gridFor(s,X,Y,Z);if(t.lat)town.lats[t.l]=t.lat;for(let y=t.y;y<t.y+n;y++)town.cells.set(`${t.l}:${t.x},${y},${t.z}`,c);return t.l+':'+t.x+','+t.y+','+t.z};
  const up=(k,n)=>{const[l,x,y,z]=parseKey(k);return G.byKey.get(`${l}:${x},${y+n},${z}`)}, item=t=>{if(t?.item){addItem(t);regen()}};
  // land and water
  for(let x=70;x<150;x++)for(let z=26;z<84;z++){const d=Math.hypot((x-111)/1.45,z-53)+rnd(x>>2,1,z>>2,80)*1.6,h=d<17?7:d<27?Math.round(7*(27-d)/10):0;if(h>0)town.height.set(x+','+z,h)}
  const pond=(cx,cz,rx,rz)=>{for(let x=cx-rx;x<=cx+rx;x++)for(let z=cz-rz;z<=cz+rz;z++)if(Math.hypot((x-cx)/rx,(z-cz)/rz)<.93+rnd(x>>1,2,z>>1,81)*.12){town.paths.set(x+','+z,4);town.height.delete(x+','+z)}};
  pond(74,122,34,15);pond(52,112,16,14);
  const line=(p,t,w)=>{for(let i=0;i+1<p.length;i++){let[x,z]=p[i];const[a,b]=p[i+1];for(;;){for(let u=-w;u<=w;u++)for(let v=-w;v<=w;v++)if(Math.hypot(u,v)<=w+.4&&!(town.paths.get((x+u)+','+(z+v))===4&&t!==4))town.paths.set((x+u)+','+(z+v),t===4?4:theme*100+t);if(x===a&&z===b)break;if(Math.abs(a-x)>=Math.abs(b-z))x+=Math.sign(a-x);else z+=Math.sign(b-z)}}};
  line([[106,122],[122,118],[136,124],[152,118]],4,3);line([[84,106],[84,94],[88,86],[92,76],[99,66]],2,1);line([[84,95],[62,92]],1,1);line([[84,95],[112,98],[120,106]],1,1);line([[120,132],[120,142]],1,1);
  // castle on the hill
  const keep=at(2,103,7,44,8,4);at(2,94,7,44,8,2);at(0,105,31,46,2,2);const W=at(1,125,7,47,8,3);
  // town
  const A=at(1,63,0,76,1,2);at(1,63,0,83,1,2);at(1,70,0,83,1,2);at(0,58,0,77,5,1);
  const B1=at(1,94,0,84,3,2);at(1,101,0,84,3,2);at(0,108,0,85,6,2);
  const M=at(1,92,0,101,7,2);at(1,99,0,101,7,1);const S=at(0,55,2,110,4,2);at(0,50,2,110,4,1);const F=at(1,114,0,142,5,1);
  regen();size=1;
  {const q=up(W,1);variant.bridge=5;size=0;item(bridgeFrom(attach(q,3,[0,0,0])))}
  variant.stairs=5;size=0;{const q=up(keep,0);item(stairTarget({ent:up(keep,1),h:[q.X+4,q.Y+8,q.Z+q.S],ax:2,sgn:1}))}
  variant.stairs=2;{const q=up(B1,1);item(stairTarget({ent:q,h:[q.X,q.Y+2,q.Z+3]}))}
  variant.stairs=4;{const q=up(A,1);item(stairTarget({ent:q,h:[q.X+3,q.Y+2,q.Z]}))}
  size=1;variant.deck=0;item(deckTarget({ground:true,x:66,z:100,h:[66,0,100]},{ground:true,x:78,z:110,h:[78,0,110]}));
  variant.deck=2;item(deckTarget({ground:true,x:84,z:109,h:[84,0,109]},{ground:true,x:102,z:115,h:[102,0,115]}));
  variant.deck=1;{const q=G.byKey.get(S);item(deckTarget({ent:q,h:[q.X+3,3,q.Z+5]}))}
  variant.canopy=0;item(canopyTarget({ground:true,x:68,z:102,h:[68,1,102]},{ground:true,x:74,z:106,h:[74,1,106]}));
  variant.canopy=1;{const q=G.byKey.get(M);item(canopyTarget({ent:q,h:[q.X+3,q.Y+2,q.Z+q.S]}))}
  {const w=(cx,cz,r,h)=>{for(let x=cx-r-2;x<=cx+r+2;x++)for(let z=cz-r-2;z<=cz+r+2;z++){const d=Math.hypot(x-cx,z-cz)+rnd(x>>1,6,z>>1,82)*1.2,k=x+','+z;if(d<r+1.2){town.paths.delete(k);if(d>r-.8)town.paths.set(k,8);const y=Math.round(h*Math.max(0,1-d/r));if(y)town.height.set(k,y)}}};w(62,126,7,3);regen();
    variant.bridge=7;size=0;item(bridgeTarget({ground:true,x:67,z:123,h:[67,0,123]},{ground:true,x:84,z:140,h:[84,0,140]}))}
  variant.canopy=3;{const q=G.byKey.get(F);item(canopyTarget({ent:q,h:[q.X+3,q.Y+2,q.Z]}))}
  variant.bridge=4;size=1;item(bridgeTarget({ground:true,x:120,z:110,h:[120,0,110]},{ground:true,x:120,z:130,h:[120,0,130]}));
  variant.bridge=3;size=0;{const d=town.items.find(i=>i.t==='deck'&&i.v===1);item(bridgeItem(d.x1+1,d.z0+2,1,Math.max(4,66-d.x1-1),d.y,0,{doors:[],needs:[d.id]},0,0))}
  let swap=0;const deco=(k0,x,z,s,r=0)=>{const own=DECOR[theme],k=theme&&!DECOR.all.some(d=>d[0]===k0)?own[swap++%own.length][0]:k0;addItem({item:{t:'deco',k,g:1,x,y:0,z,s,r}})};
  deco('tree',48,86,2);deco('tree',56,68,1);deco('pine',136,70,2);deco('pine',142,62,1);deco('pine',131,78,1);deco('pine',84,34,2);deco('pine',78,40,1);deco('tree',128,100,1);deco('well',79,90,0);deco('stall',105,95,1);deco('lamp',87,98,1,2);deco('lamp',81,104,1);deco('cart',72,97,0);deco('garden',57,86,0);deco('rocks',44,120,1);deco('rocks',98,132,2);deco('boat',84,124,2,1);deco('pine',62,126,0);deco('gate',84,144,1);deco('haystack',98,144,1);deco('statue',88,80,0);deco('lamp',118,108,1);deco('fire',104,136,1);
  size=1;variant=keepV;shiftTown(town,HALF-96);
}
/* ---------- 11. Discoveries ---------- */
const DISC=[
 ['Between buildings',[['Town gate','Two single towers in line, three or more floors, up to three spaces apart'],['Three-tower crossing','Three single towers in an L, three or more floors'],['Four-tower crossing','Four single towers in a square, three or more floors'],['Skywalk','Two buildings of four or more floors, one or two spaces apart'],['Corner balcony','Two houses that touch only at a corner, two or more floors'],['Cable car','Two single towers in line, 4 to 11 spaces apart'],['Arcade','Two rows of three or more houses, one space apart'],['Secret tunnel','Two small houses of one style in line, 3 or 4 spaces apart'],['Joined house','Two sizes side by side in one style'],['Shared doorway','Two sizes side by side in different styles'],['Linked floors','A room of another size on top of a house'],['Washing line','Upper floors facing across a lane. Medieval, Seaside'],['Shaded lane','Upper floors facing across a lane. Desert'],['Lights over the lane','Upper floors facing across a lane. Modern, Japanese, Cyberpunk, Nordic, Steampunk'],['Gateway','A room bridging over a path'],['Water gate','A room bridging high over water']]],
 ['Tall towers',[['Clock tower','A single tower of five floors. Medieval, Seaside'],['Beacon tower','A single tower of five floors. Castle'],['Helipad','A single tower of five floors. Modern'],['Golden pagoda','A single tower of five floors. Japanese'],['Minaret','A single tower of five floors. Desert'],['Neon halo','A single tower of five floors. Cyberpunk'],['Northern lights','A single tower of five floors. Nordic'],['Clockwork tower','A single tower of five floors. Steampunk'],['Rune beacon','A single tower of five floors. Dwarven'],['Star lantern','A single tower of five floors. Elven'],['Soul beacon','A single tower of five floors. Nether'],['Void spire','A single tower of five floors. End'],['Hot-air balloon','A single tower of eight floors. Medieval, Seaside'],['A dragon','A single tower of eight floors. Castle'],['Flying longship','A single tower of eight floors. Nordic'],['Airship','A single tower of eight floors. Steampunk'],['Hammer of the deep','A single tower of eight floors. Dwarven'],['Phoenix','A single tower of eight floors. Elven'],['Burning isle','A single tower of eight floors. Nether'],['Comet','A single tower of eight floors. End'],['Tower crane','A single tower of eight floors. Modern'],['Sky lanterns','A single tower of eight floors. Japanese'],['Flying carpet','A single tower of eight floors. Desert'],['Sky traffic','A single tower of eight floors. Cyberpunk']]],
 ['On a hill',[['Windmill','A tower on a hilltop. Medieval, Desert, Seaside, Nordic, Steampunk'],['Wind turbine','A tower on a hilltop. Modern'],['Hilltop shrine','A tower on a hilltop. Japanese'],['Neon turbine','A tower on a hilltop. Cyberpunk'],['Hillside burrow','A single house dug into a hill'],['Under the mountain','A house in a cave with a high roof'],['House in the clouds','A house on a sky island']]],
 ['On its own',[['Cottage garden','A small house far from the rest. All but Modern, Cyberpunk, Nether and End'],['Wart garden','A small house far from the rest. Nether'],['Stone garden','A small house far from the rest. End'],['Old graveyard','A small castle far from the rest'],['Private pool','A small house far from the rest. Modern'],['Solar farm','A small house far from the rest. Cyberpunk'],['Tree house','One room alone, high in the air. All but Modern and Cyberpunk'],['Tower on a stem','One room alone, high in the air. Modern, Cyberpunk']]],
 ['On the water',[['Lake house','A house with water all round'],['Lighthouse','A tower of three or four floors with water all round'],['Water mill','A house beside the water, now and then. Medieval, Seaside, Nordic']]],
 ['Shapes and courtyards',[['Grand entrance','Four or more rooms in a straight row'],['Cupola','A room with rooms on all four sides'],['Glass atrium','A 3 by 3 block with a flat roof'],['Corner turrets','A 2 by 2 block, four or more floors'],['Forecourt','Rooms on three sides of an empty space'],['Courtyard','Rooms closing in one empty space'],['Great courtyard','Rooms closing in several empty spaces']]],
 ['Inside',[['Great hall','A ground-floor room with rooms on all four sides'],['Throne room','A ground-floor castle room with rooms on all four sides'],['Treasure hoard','An upper room with rooms on all four sides and one above']]],
 ['Where two worlds meet',[['Gate under the castle','A Dwarven ground floor against a castle wall'],['World tree','An Elven room on top of a Dwarven one, with nothing above'],['Elven bridge','Two Elven houses in line, 2 to 5 spaces apart, with water between'],['Hot spring','A Japanese and a Nordic house, one space apart'],['Spice market','A Medieval and a Desert house, one space apart'],['Door to the Nether','A Medieval and a Nether house, one space apart'],['Eye of two worlds','An End room on top of a Nether one, with nothing above'],['Time gate','A Steampunk and a Cyberpunk roof side by side at the same height'],['Observatory','A Modern room on top of a Desert one, with nothing above']]],
 ['Streets and walls',[['Market quarter','Five different trades close together. Open them with Shops'],['Gate in the wall','A path that goes through a town wall'],['Walled town','A closed wall round twelve or more houses']]],
 ['Hidden rooms',[['Smuggler’s cellar','A Seaside house on its own, close to the water. Medium or Large'],['Alchemist’s cellar','A Medieval house against an Elven one. Medium or Large'],['Tomb of the lost king','A castle room with rooms on all four sides and one above. Medium or Large'],['Robot workshop','A Cyberpunk house against a Modern one. Medium or Large']]],
 ['Working machines',[['Working drawbridge','In Decorate. Pull the lever, and the road slides into the walls'],['Secret library','In Decorate. A lever by the shelves opens the way to a hidden room'],['Sugar cane farm','In Landmarks. It cuts the cane by itself and fills a chest'],['Egg coop','In Landmarks. Put hens in from the roof, and collect the eggs'],['Furnace house','In Landmarks. Ore in at the top, metal out at the side'],['Water lift','In Stairs. Step into the bubbles and rise to the top']]]];
const STORY={'Door to the Nether':'Somebody left it open. It has been warm on that side of the street ever since.','Eye of two worlds':'It looks down at the fire and up at the dark, and never blinks.','Smuggler’s cellar':'Every barrel says fish. None of them smells of it.','Alchemist’s cellar':'She borrowed one page from the elves. That was forty years ago.','Tomb of the lost king':'They crowned his brother the same week, and nobody asked where he was.','Robot workshop':'It has been waiting for its maker to come back. The lamp is still warm.','Secret library':'The missing book is the lever.','World tree':'The dwarves dug down to find its roots, and stayed.','Time gate':'Step through at noon and arrive last Tuesday.','Hot spring':'Two old rivals met here once. They still share the towels.','Gate under the castle':'The king taxed the mountain. The mountain sent a door.'};
const ALLDISC=DISC.flatMap(g=>g[1].map(d=>d[0]));
function readFound(){try{const a=JSON.parse(localStorage.getItem('gablewick-found'));if(Array.isArray(a))for(const f of a)if(ALLDISC.includes(f))found.add(f)}catch{}}
function drawBook(){
  $('bookn').textContent=`${found.size} of ${ALLDISC.length} found`;
  $('book').innerHTML=DISC.map(([g,l])=>`<h3>${g}</h3><ul>${l.map(([n,h])=>`<li class="${found.has(n)?'got':''}"><b>${n}</b><span>${h}</span>${found.has(n)&&STORY[n]?`<span><i>${STORY[n]}</i></span>`:''}</li>`).join('')}</ul>`).join('');
}
$('finds').onclick=()=>{drawBook();$('bookdlg').showModal()};$('bookclose').onclick=()=>$('bookdlg').close();

/* ---------- 12. Copying a building ---------- */
function houseOf(q){const seen=new Set([q.key]),l=[q];for(let i=0;i<l.length;i++)for(const[a,b,c]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const k=l[i].l+':'+(l[i].x+a)+','+(l[i].y+b)+','+(l[i].z+c),r=G.byKey.get(k);if(r&&!seen.has(k)){seen.add(k);l.push(r)}}return l}
function oneBuilding(q){ // the rooms, and the stairs, bridges, decks and canopies that touch them
  const l=houseOf(q),keep=new Set(l.map(r=>r.o)),near=new Set();
  G.ents.forEach((e,o)=>{if(!e?.item||e.item.t==='deco')return;const eb=itemBox(e.item,town);if(!l.some(r=>hits(eb,[r.X,r.Z,r.X+r.S,r.Z+r.S],2)))return;for(const i of blocksOf(e.key)){const x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/(DX*DZ))-YB;if(l.some(r=>x>=r.X-1&&x<=r.X+r.S&&z>=r.Z-1&&z<=r.Z+r.S&&y>=r.Y-1&&y<=r.Y+r.H+1)){near.add(o);break}}});
  for(const o of near)keep.add(o);return keep;
}
function pickUp(q){const l=houseOf(q),m=['x','y','z'].map(k=>Math.min(...l.map(r=>r[k])));clip={s:SIZES.findIndex(z=>z.S===q.S),cells:l.map(r=>[r.x-m[0],r.y-m[1],r.z-m[2],r.c,town.jobs.get(r.key)||'',town.age.get(r.key)||0,town.rooms.get(r.key)||'',town.forms.get(r.key)||'']),items:hangers(l,m),edits:handSetOn(l)};measure();{const o=oneBuilding(q),c=crop(G,false,o);clip.view=c&&{w:c.w,h:c.h,l:c.l,data:c.data}}plop(true);strip();ui();notice(`Picked up ${l.length===1?'one room':l.length+' rooms'}. Click the ground to place a copy, R turns it.`)}
function measure(){clip.w=1+Math.max(...clip.cells.map(c=>c[0]));clip.h=1+Math.max(...clip.cells.map(c=>c[1]));clip.d=1+Math.max(...clip.cells.map(c=>c[2]))}
function turnClip(){if(!clip)return;clip=turned(clip);measure();plop(true);notice('Turned the copy.')}
function copyTarget(h){
  const {S,H}=SIZES[clip.s],X=Math.round((h.h[0]-clip.w*S/2)/S)*S,Z=Math.round((h.h[2]-clip.d*S/2)/S)*S,hs=[];let w=0;
  for(let a=0;a<clip.w*S;a++)for(let b=0;b<clip.d*S;b++){hs.push(G.ht(X+a,Z+b));w+=G.wet(X+a,Z+b)}hs.sort((a,b)=>a-b);
  const Y=hs[Math.floor(hs.length*.75)]+(w>hs.length*.4?2:0);return{X,Y,Z,ok:clip.cells.every(([x,y,z])=>roomFree(X+x*S,Y+y*H,Z+z*S,clip.s)),box:[X,Y,Z,clip.w*S,clip.h*H,clip.d*S]};
}
function stamp(h){
  const t=copyTarget(h);if(!t.ok){notice('No room there.');return}
  mark();const ks=setDown(clip,t);rebuild();pop(...ks);plop(true);
}
function setDown(c,t){ // puts a copied building into the town
  const g=gridFor(c.s,t.X,t.Y,t.Z);if(g.lat)town.lats[g.l]=g.lat;const ks=c.cells.map(([x,y,z,s,j,a,r,f])=>{const k=g.l+':'+(g.x+x)+','+(g.y+y)+','+(g.z+z);town.cells.set(k,s);for(const[m,v]of[['jobs',j],['age',a],['rooms',r],['forms',f]])if(v)town[m].set(k,v);else town[m].delete(k);return k});
  hang(c.items,g,t);for(const[x,y,z,k]of c.edits||[]){const p=(t.X+x)+','+(t.Y+y)+','+(t.Z+z);if(goodSpot(p)&&town.edits.size<EDITMAX)town.edits.set(p,k)}return ks;
}
function handSetOn(l){ // blocks set by hand on these rooms
  if(!town.edits.size)return[];const own=new Set(l.map(r=>r.o)),lo=k=>Math.min(...l.map(r=>r[k])),X=lo('X'),Y=lo('Y'),Z=lo('Z'),out=[];for(const[k,v]of town.edits){const[x,y,z]=k.split(',').map(Number);if(own.has(G.own[G.ix(x,y,z)])&&out.length<800)out.push([x-X,y-Y,z-Z,v])}return out}
function copyAct(h){if(clip)stamp(h);else if(h.ent?.cell)pickUp(h.ent);else notice('Click a building first.')}
function copyBox(h){
  if(clip){const t=copyTarget(h);return[t.box,t.ok?'#ffffff':'#ff6a4d']}
  if(!h.ent?.cell)return[null];const l=houseOf(h.ent),lo=k=>Math.min(...l.map(q=>q[k])),{S,H}=h.ent,hi=(k,e)=>Math.max(...l.map(q=>q[k]))+e;return[[lo('X'),lo('Y'),lo('Z'),hi('X',S)-lo('X'),hi('Y',H)-lo('Y'),hi('Z',S)-lo('Z')],'#ffd27a'];
}

/* ---------- Landmarks ---------- */
function planCells(k){let l=(k==='surprise'?dreamHouse().l:PLANS[k][1]).map(c=>[...c]);for(let n=0;n<turn;n++){const d=Math.max(...l.map(c=>c[1]));l=l.map(([x,z,f])=>[d-z,x,f])}return l}
function markTarget(h,k=variant.landmark){
  if(!h)return null;if(k==='dreamstreet'||k==='dreamfarm')return dreamArea(h,k);
  if(PLANS[k]){const {S,H}=SIZES[size],l=planCells(k),w=Math.max(...l.map(c=>c[0]))+1,d=Math.max(...l.map(c=>c[1]))+1,X=Math.round((h.h[0]-w*S/2)/S)*S,Z=Math.round((h.h[2]-d*S/2)/S)*S,hs=[];let wet=0;
    for(const[x,z]of l)for(let a=0;a<S;a++)for(let b=0;b<S;b++){hs.push(G.ht(X+x*S+a,Z+z*S+b));wet+=G.wet(X+x*S+a,Z+z*S+b)}hs.sort((a,b)=>a-b);const Y=hs[Math.floor(hs.length*.75)]+(wet>hs.length*.4?2:0),f=Math.max(...l.map(c=>c[2]));
    return{l,X,Y,Z,ok:l.every(([x,z,n])=>{for(let y=0;y<n;y++)if(!roomFree(X+x*S,Y+y*H,Z+z*S,size))return false;return true}),box:[X,Y,Z,w*S,f*H,d*S]}}
  const x=Math.floor(h.h[0]),z=Math.floor(h.h[2]),r=REACH[k][size],y=onMap(x,z)?G.standAt(x,z):0;let ok=onMap(x-r,z-r)&&onMap(x+r,z+r);
  for(let a=-r;a<=r&&ok;a++)for(let b=-r;b<=r;b++)if(G.cellAt(x+a,y+1,z+b)){ok=false;break}
  return{item:{t:'deco',k,s:size,r:turn,g:1,x,y,z},ok,box:[x-r,y,z-r,2*r+1,Math.round(r*1.4),2*r+1]};
}
function markAct(h){
  const t=markTarget(h);if(!t)return;if(!t.ok){notice(t.why||'Not enough room there.');return}
  if(t.item){place(t);return}if(t.dream){dreamPlace(t);return}
  mark();const {S,H}=SIZES[size],g=gridFor(size,t.X,t.Y,t.Z),ks=[];if(g.lat)town.lats[g.l]=g.lat;for(const[x,z,n]of t.l)for(let y=0;y<n;y++){const k=`${g.l}:${g.x+x},${g.y+y},${g.z+z}`;town.cells.set(k,variant.landmark==='surprise'?dreamHouse().c:paint);ks.push(k)}settleRooms(ks);if(variant.landmark==='surprise')dreamForms(g.l,g.x,g.y,g.z,t.l);rebuild();pop(...ks);plop(true);if(variant.landmark==='surprise'){dream=null;if(!justFound)notice('Click again for a different house. Undo takes this one away.')}
}

/* ---------- 13. Pictures and the block list ---------- */
const bytes=u=>Uint8Array.from(atob(u.split(',')[1]),c=>c.charCodeAt(0));
async function give(name,data){ // hosted pages may only hand over zip files
  if(hosted)await deliver(name.replace(/\.\w+$/,'.zip'),zip([{name,data}]));else await deliver(name,data);
}
const told=(p,ok)=>p.then(()=>notice(ok)).catch(e=>notice(e.code==='declined'?'Save cancelled.':e.message||'Could not save.'));
$('photo').onclick=()=>{const g=grid.visible;grid.visible=false;showBox(null);R.render(scene,cam);const u=cv.toDataURL('image/png');grid.visible=g;dirty=true;told(give(fname()+'.png',bytes(u)),'Picture saved.')};
$('savelist').onclick=()=>{const c=crop(G,$('o-ground').checked,only);if(!c)return;const rows=tally(c).map(([n,k])=>`${nice(n)},${k},${Math.floor(k/64)},${k%64}`);
  give(fname()+'_blocks.csv',new TextEncoder().encode('Block,Count,Full stacks,Left over\r\n'+rows.join('\r\n')+'\r\n')).then(()=>$('msg').textContent='Block list saved.').catch(e=>$('msg').textContent=e.code==='declined'?'Save cancelled.':e.message||'Could not save.')};

/* ---------- 14. A random town ---------- */
function randomTown(){
  const mine=STYLES.map((q,i)=>q&&q.t===theme&&!q.mine?i:0).filter(Boolean),R0=Math.random,pickOf=a=>a[Math.floor(R0()*a.length)],LOT=28,O=HALF-84,N=6;
  const put=(s,X,Z,cells,c)=>{ // cells: x, z, floors
    const {S,H}=SIZES[s],w=Math.max(...cells.map(q=>q[0]))+1,d=Math.max(...cells.map(q=>q[1]))+1;let Y=0;for(let a=0;a<w*S;a++)for(let b=0;b<d*S;b++)Y=Math.max(Y,G.ht(X+a,Z+b));
    const t=gridFor(s,X,Y,Z);if(!cells.every(([x,z,n])=>{for(let y=0;y<n;y++)if(!roomFree(X+x*S,Y+y*H,Z+z*S,s))return false;return true}))return;
    if(t.lat)town.lats[t.l]=t.lat;for(const[x,z,n]of cells)for(let y=0;y<n;y++)town.cells.set(`${t.l}:${t.x+x},${t.y+y},${t.z+z}`,c);
  };
  const deco=(k,x,z,s,r=0)=>{if(G.ht(x,z)===G.ht(x+1,z)&&!town.paths.has(x+','+z)&&!G.cellAt(x,G.ht(x,z)+1,z)&&!DV.some(([a,b])=>G.cellAt(x+a*2,G.ht(x,z)+1,z+b*2)))addItem({item:{t:'deco',k,g:1,x,y:0,z,s,r}})};
  const PLAN={
    house:()=>[1,[[0,0,1+Math.floor(R0()*2)],...(R0()<.6?[[1,0,1]]:[]),...(R0()<.4?[[0,1,1]]:[])]],
    tall:()=>[1,[[0,0,3+Math.floor(R0()*4)]]], terrace:()=>[1,[[0,0,2],[1,0,1+Math.floor(R0()*2)],[2,0,2]]],
    hall:()=>[2,[[0,0,2],[1,0,1],[0,1,1],[1,1,1]]], keep:()=>[0,[[0,0,3],[3,0,3],[0,3,3],[3,3,3],[1,1,2],[2,1,2],[1,2,2],[2,2,2]]], small:()=>[0,[[0,0,1],[1,0,2],[1,1,1]]],
    towers:()=>[1,[[0,0,3],[2,0,3],...(R0()<.6?[[0,2,3]]:[]),...(R0()<.5?[[2,2,3]]:[])]], yard:()=>[1,[[0,0,2],[1,0,1],[2,0,2],[0,1,1],[2,1,1],[0,2,1],[1,2,1],[2,2,1]]], turrets:()=>[1,[[0,0,4],[1,0,4],[0,1,4],[1,1,4]]]};
  const lots=[],busy=new Set();
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const e=Math.hypot(i-(N-1)/2,j-(N-1)/2);if(e>3.2-R0()*.9)continue;const q=R0();lots.push({i,j,e,k:e<1&&q<.6?pickOf(['yard','turrets','keep']):q<.09?'pond':q<.18?'park':q<.25?'hill':q<.33&&e<2.6?'mark':pickOf(['house','house','house','tall','terrace','hall','small','towers','keep'])});busy.add(i+','+j)}
  for(const l of lots){ // land first
    const cx=O+l.i*LOT+14,cz=O+l.j*LOT+14;
    if(l.k==='pond')for(let x=-9;x<10;x++)for(let z=-9;z<10;z++)if(Math.hypot(x,z)+R0()*1.4<9.2)town.paths.set((cx+x)+','+(cz+z),4);
    if(l.k==='hill')for(let x=-13;x<14;x++)for(let z=-13;z<14;z++){const h=Math.round(6*Math.min(1,Math.max(0,(13.4-Math.hypot(x,z))/6.5)));if(h)town.height.set((cx+x)+','+(cz+z),h)}
  }
  for(const l of lots)for(const[a,b]of DV)for(let t=-14;t<=14;t++){ // streets run round every lot, cobbled near the middle
    const w=l.e<1.6;for(let u=-1;u<=1;u++){const x=O+l.i*LOT+14+(a?a*14+u:t),z=O+l.j*LOT+14+(b?b*14+u:t),k=x+','+z;if(onMap(x,z)&&town.paths.get(k)!==4&&!town.height.has(k)&&(w||!town.paths.has(k)))town.paths.set(k,theme*100+(w?2:1))}}
  regen();
  for(const l of lots){
    const X0=O+l.i*LOT,Z0=O+l.j*LOT,cx=X0+14,cz=Z0+14,c=pickOf(mine);
    if(l.k==='hill')put(1,cx-3,cz-3,[[0,0,2+Math.floor(R0()*2)]],c);
    else if(l.k==='pond'){if(R0()<.4)put(0,cx-2,cz-2,[[0,0,1+2*Math.floor(R0()*2)]],c)}
    else if(l.k==='mark'){const k=pickOf(SPECIAL[theme])[0];addItem({item:{t:'deco',k,s:0,r:Math.floor(R0()*4),g:1,x:cx,y:0,z:cz}})}
    else if(PLAN[l.k]){const[s,cells]=PLAN[l.k](),S=SIZES[s].S,w=(Math.max(...cells.map(q=>q[0]))+1)*S,d=(Math.max(...cells.map(q=>q[1]))+1)*S,free=(n)=>Math.max(3,Math.min(25-n,3+Math.floor(R0()*(23-n))));put(s,X0+free(w),Z0+free(d),cells,c)}
  }
  regen();
  const plants=theme===3||theme===4?['palm','palm','rocks']:theme===5?['tree','pylon']:theme===10?['fungus','fungus','basaltcol']:theme===11?['voidtree','endrocks']:theme===6||theme===8?['pine','pine','rocks']:theme===9?['glowtree','mushroom','tree']:['tree','tree','pine','rocks'],bits=DECOR[theme].map(d=>d[0]).filter(k=>!['pool','koi','oasis','zen','surf','lighthouse','longship'].includes(k));
  for(const l of lots){const X0=O+l.i*LOT,Z0=O+l.j*LOT;if(l.k!=='pond'&&l.k!=='hill'&&l.k!=='mark')for(let n=l.k==='park'?7:2;n--;)deco(pickOf(plants),X0+4+Math.floor(R0()*20),Z0+4+Math.floor(R0()*20),Math.floor(R0()*2));if(l.k==='park')deco(pickOf(bits),X0+14,Z0+14,1);else if(R0()<.5&&l.k!=='mark')deco(pickOf(bits),X0+4+Math.floor(R0()*20),Z0+4+Math.floor(R0()*20),0);if(l.e<1.6)deco(theme===7?'steamlamp':theme===10?'soulfire':theme===11?'endlamp':theme===1||theme===5?'streetlight':'lamp',X0+3,Z0+3,0)}
  // trees that ended up on top of each other are thinned out
  const kept=[];town.items=town.items.filter(i=>i.t!=='deco'||NORTH.has(i.k)&&REACH[i.k]||!kept.some(p=>Math.hypot(p[0]-i.x,p[1]-i.z)<5)&&!!kept.push([i.x,i.z]));
  Object.assign(view,{t:.7,p:.55,d:260,x:0,y:6,z:0});
}

/* ---------- 15. Walking around ---------- */
const PASS=new Set(['air','water','door','trapdoor','ladder','plant','button','crop','carpet','sugar_cane','lily_pad','wire','lever']), held=new Set();
const kindIn=(x,y,z)=>REG[G.get(Math.floor(x),Math.floor(y),Math.floor(z))].kind;
function bump(x,y,z){ // does a body standing here touch anything solid?
  const r=.3,h=1.75;if(x<r||z<r||x>WS-r||z>WS-r)return true;
  for(let a=Math.floor(x-r);a<=Math.floor(x+r);a++)for(let c=Math.floor(z-r);c<=Math.floor(z+r);c++)for(let b=Math.floor(y);b<=Math.floor(y+h);b++){
    if(b<0&&(b<-YB||G.own[G.ix(a,b,c)]===NONE))return true; // the meadow itself
    const id=G.get(a,b,c);if(!id||PASS.has(REG[id].kind))continue;
    for(const q of boxes(id))if(x+r>a+q[0]/16&&x-r<a+q[3]/16&&y+h>b+q[1]/16&&y<b+q[4]/16-1e-4&&z+r>c+q[2]/16&&z-r<c+q[5]/16)return true;
  }
  return false;
}
function startWalk(){
  const tx=view.x+HALF,tz=view.z+HALF;let best=null;
  for(let r=0;!best&&r<70;r+=2)for(let a=0;a<6.28&&!best;a+=.35){ // in a city, begin in the middle of a street, looking along it
    const x=Math.floor(tx+Math.cos(a)*r),z=Math.floor(tz+Math.sin(a)*r);if(!onMap(x,z)||!isRoad(town.paths.get(x+','+z)))continue;const y=G.ht(x,z);if(bump(x+.5,y,z+.5)||G.get(x,y+4,z))continue;
    const run=DV.map(([p,q])=>{let n=1;while(n<60&&isRoad(town.paths.get((x+p*n)+','+(z+q*n)))&&!G.get(x+p*n,y+1,z+q*n))n++;return n}),d=run.indexOf(Math.max(...run));if(run[d]>12)best={x:x+.5,y,z:z+.5,yaw:Math.atan2(-DV[d][0],-DV[d][1])}}
  if(!best)for(const s of G.tc)for(const i of s){const b=REG[G.vox[i]];if(b.kind!=='door'||b.p.half!=='lower')continue;const x=i%DX-P,z=Math.floor(i/DX)%DZ-P,y=Math.floor(i/(DX*DZ))-YB,f=DIRN.indexOf(b.p.facing),px=x+.5-DV[f][0]*4,pz=z+.5-DV[f][1]*4,g=G.standAt(Math.floor(px),Math.floor(pz));
    if(Math.abs(g-y)>2||G.wet(Math.floor(px),Math.floor(pz))||bump(px,g,pz))continue;const d=Math.hypot(px-tx,pz-tz);if(!best||d<best.d)best={d,x:px,y:g,z:pz,yaw:Math.atan2(-DV[f][0],-DV[f][1])}}
  for(let r=0;!best&&r<90;r++)for(let a=0;a<6.28;a+=.4){const x=Math.floor(tx+Math.cos(a)*r)+.5,z=Math.floor(tz+Math.sin(a)*r)+.5;if(!onMap(x|0,z|0)||G.wet(x|0,z|0))continue;const y=G.standAt(x|0,z|0);if(!bump(x,y,z)){best={x,y,z,yaw:view.t};break}}
  if(!best){notice('There is nowhere to stand.');return}
  walker={...best,pitch:0,vy:0,on:true,t:0};held.clear();showBox(null);tell(null);grid.visible=false;deep=['Secret tunnel','Smuggler’s cellar','Alchemist’s cellar','Tomb of the lost king','Robot workshop'].some(n=>G.finds.has(n))||[...G.byKey.values()].some(q=>q.cellar);if(cutY<1e9){$('cut').value=50;$('cut').oninput({target:$('cut')})}else if(deep)rebuild(true);
  document.body.classList.add('walking');$('walkpad').hidden=false;$('walkpad').focus();cam.near=.05;cam.far=1600;cam.fov=innerWidth<innerHeight?85:70;cam.updateProjectionMatrix();dirty=true;
}
function stopWalk(){
  if(!walker)return;view.x=walker.x-HALF;view.z=walker.z-HALF;view.y=Math.max(4,walker.y+3);view.d=Math.min(view.d,120);walker=null;held.clear();document.exitPointerLock?.();
  document.body.classList.remove('walking');$('walkpad').hidden=true;cam.near=1;cam.far=3600;grid.visible=tool==='build';fit();aim();if(deep){deep=false;rebuild(true)}cv.focus();
}
function walkStep(dt){
  const w=walker,f=(held.has('w')?1:0)-(held.has('s')?1:0),s=(held.has('d')?1:0)-(held.has('a')?1:0),n=Math.hypot(f,s)||1;
  const wet=kindIn(w.x,w.y+.5,w.z)==='water',lad=[.05,.6].some(e=>kindIn(w.x,w.y+e,w.z)==='ladder'),v=(held.has('shift')?7:4.4)*(wet?.55:lad?.6:1)*dt/n,sn=Math.sin(w.yaw),cs=Math.cos(w.yaw);
  const go=(dx,dz)=>{if(!dx&&!dz)return;if(!bump(w.x+dx,w.y,w.z+dz)){w.x+=dx;w.z+=dz;return}if((w.on||lad||wet)&&!bump(w.x,w.y+.6,w.z)&&!bump(w.x+dx,w.y+.6,w.z+dz)){w.x+=dx;w.z+=dz;let u=.6;while(u>0&&!bump(w.x,w.y+u-1/16,w.z))u-=1/16;w.y+=u}};
  go((-sn*f+cs*s)*v,0);go(0,(-cs*f-sn*s)*v);
  if(lad)w.vy=held.has(' ')||f>0&&w.pitch>-.6?3:f>0||f<0?-3:0;
  else if([.1,.9].some(e=>REG[G.get(Math.floor(w.x),Math.floor(w.y+e),Math.floor(w.z))].name==='bubble_column'))w.vy=6;
  else if(wet)w.vy=held.has(' ')?3:Math.max(-1.6,w.vy-10*dt);
  else{if(held.has(' ')&&w.on)w.vy=8.4;w.vy=Math.max(-40,w.vy-26*dt)}
  let dy=w.vy*dt;w.on=false;while(Math.abs(dy)>1e-6){const q=Math.max(-.2,Math.min(.2,dy));if(bump(w.x,w.y+q,w.z)){if(q<0){let k=0;while(k>q&&!bump(w.x,w.y-1/64,w.z)&&k>-.3){w.y-=1/64;k-=1/64}w.on=true}w.vy=0;break}w.y+=q;dy-=q}
  if(w.y<-YB-2)w.y=G.standAt(Math.floor(w.x),Math.floor(w.z));
}
function walkFrame(t){
  const w=walker,dt=Math.min(.1,(t-(w.t||t))/1000);w.t=t;for(let r=dt;r>0;r-=.025)walkStep(Math.min(r,.025));
  w.eye=w.eye===undefined||Math.abs(w.eye-w.y)>1.5?w.y:w.eye+(w.y-w.eye)*Math.min(1,dt*14);
  cam.position.set(w.x-HALF,w.eye+1.6,w.z-HALF);cam.rotation.set(w.pitch,w.yaw,0,'YXZ');dirty=true;
}
addEventListener('keydown',e=>{if(e.key==='Escape'&&choosing){e.preventDefault();choosing=false;only=null;notice(HINT[tool]||'');setTimeout(openExport)}});
const ARROW={arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};
addEventListener('keydown',e=>{if(!walker)return;const k=e.key.toLowerCase();if(k==='escape'){e.preventDefault();stopWalk()}else if(!e.ctrlKey&&!e.metaKey){e.preventDefault();held.add(ARROW[k]||k)}e.stopImmediatePropagation()},true);
addEventListener('keyup',e=>{const k=e.key.toLowerCase();held.delete(ARROW[k]||k)},true);addEventListener('blur',()=>held.clear());
{const pad=$('walkpad');let last=null;const look=(dx,dy)=>{walker.yaw-=dx*.0032;walker.pitch=Math.max(-1.5,Math.min(1.5,walker.pitch-dy*.0032))};
 pad.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;last={id:e.pointerId,x:e.clientX,y:e.clientY};if(e.pointerType==='mouse'){try{pad.requestPointerLock?.()?.catch?.(()=>{})}catch{}}else pad.setPointerCapture(e.pointerId)});
 pad.addEventListener('pointermove',e=>{if(!walker)return;if(document.pointerLockElement===pad)look(e.movementX,e.movementY);else if(last&&last.id===e.pointerId){look((e.clientX-last.x)*1.6,(e.clientY-last.y)*1.6);last.x=e.clientX;last.y=e.clientY}});
 for(const n of['pointerup','pointercancel'])pad.addEventListener(n,()=>last=null);
 pad.querySelectorAll('[data-hold]').forEach(b=>{b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);held.add(b.dataset.hold)});for(const n of['pointerup','pointercancel'])b.addEventListener(n,()=>held.delete(b.dataset.hold))});
 $('walkexit').onclick=stopWalk;$('walk').onclick=startWalk;}
/* ---------- 16. Streets, districts and cities ---------- */
const DIST={kind:'town'}, roadAt=(x,z)=>isRoad(town.paths.get(x+','+z)), groundOf=h=>h&&(h.ground?{x:h.x,z:h.z}:{x:Math.max(0,Math.min(WS-1,Math.floor(h.h[0]))),z:Math.max(0,Math.min(WS-1,Math.floor(h.h[2])))});
const planner=()=>city(town,{mine:$('cmine').checked,add:i=>{i.id=nid++;town.items.push(i)},solid:(x,z)=>{const y=G.ht(x,z);return!!(G.cellAt(x,y,z)||G.cellAt(x,y+1,z)||G.cellAt(x,y+3,z))}});
function streetPlan(a,b){ // along the longer way first, then round the corner
  const p=groundOf(a),q=groundOf(b||a);if(!p||!q)return null;const dx=Math.abs(q.x-p.x),dz=Math.abs(q.z-p.z),near=(ax,v,lo,hi)=>{for(const e of[0,1,-1,2,-2,3,-3,4,-4]){let n=0,t=0;for(let i=lo;i<=hi;i+=2){t++;if(ax?roadAt(i,v+e):roadAt(v+e,i))n++}if(t>3&&n>t*.8)return v+e}return v};
  if(dx<5&&dz<5)return null;if(dz<5)return[[p.x,p.z,q.x,p.z]];if(dx<5)return[[p.x,p.z,p.x,q.z]];return dx>=dz?[[p.x,p.z,q.x,p.z],[q.x,p.z,q.x,q.z]]:[[p.x,p.z,p.x,q.z],[p.x,q.z,q.x,q.z]];
}
// the edge of a district lies on a street that is already there, when one runs close by
function edgeOf(ax,v,lo,hi){ // ax 0: x is fixed
  let best=null;for(let e=-10;e<=10;e++){let n=0,t=0;for(let i=lo;i<=hi;i+=2){t++;if(ax?roadAt(i,v+e):roadAt(v+e,i))n++}if(n>t*.55)(best??=[]).push([v+e,n/t])}
  if(!best)return{c:v,w:0};const m=best.map(b=>b[0]),l=m[0];let r=l;while(m.includes(r+1))r++;return{c:(l+r)>>1,w:Math.max(1,(r-l)>>1),full:best[0][1]>.97};
}
function districtPlan(a,b){
  const p=groundOf(a),q=groundOf(b||a);if(!p||!q)return null;const open=OPEN.has(DIST.kind);let x0=Math.min(p.x,q.x),x1=Math.max(p.x,q.x),z0=Math.min(p.z,q.z),z1=Math.max(p.z,q.z);if(x1-x0<12&&z1-z0<12){const r=open?PLACES[DIST.kind][1]>>1:24;x0=p.x-r;x1=p.x+r;z0=p.z-r;z1=p.z+r}
  x0=Math.max(4,x0);z0=Math.max(4,z0);x1=Math.min(WS-5,x1);z1=Math.min(WS-5,z1);
  if(open){const n=Math.min(x1-x0,z1-z0),m={village:44,farm:44,castle:36,harbour:40,camp:26,mine:64,hold:104,elven:60,sky:64,lair:88,burrows:44,monastery:64,cove:76,sunken:84,funfair:72,railway:110,vineyard:60,ruins:62,caravan:60,ski:80}[DIST.kind];return{open:[x0,z0,x1,z1],box:[x0,0,z0,x1-x0+1,12,z1-z0+1],why:n<m?`Drag out a bigger area, at least ${m} blocks each way.`:Math.max(x1-x0,z1-z0)>240?'That is too much at once. Try up to 240 blocks each way.':''}}
  const e=[edgeOf(0,x0,z0,z1),edgeOf(1,z0,x0,x1),edgeOf(0,x1,z0,z1),edgeOf(1,z1,x0,x1)];return{e,box:[e[0].c,0,e[1].c,e[2].c-e[0].c+1,DIST.kind==='high'?40:12,e[3].c-e[1].c+1],why:Math.min(e[2].c-e[0].c,e[3].c-e[1].c)<26?'Drag out a bigger area, at least 26 blocks each way.':Math.max(e[2].c-e[0].c,e[3].c-e[1].c)>240?'That is too much at once. Try up to 240 blocks each way.':''};
}
function layRails(s){ // a railway that a cart can follow, over hills and water
  const pts=[[s[0][0],s[0][1]],...s.map(l=>[l[2],l[3]])],len=pts.slice(1).reduce((n,p,i)=>n+Math.abs(p[0]-pts[i][0])+Math.abs(p[1]-pts[i][1]),0);if(len<8){notice('Drag further out for a railway.');return}if(len>400){notice('That is too long. Lay it in two parts.');return}
  for(let i=0;i+1<pts.length;i++){let[x,z]=pts[i];const[a,b]=pts[i+1];for(;;){const y=G.ht(x,z);if(G.cellAt(x,y,z)||G.cellAt(x,y+1,z)||G.cellAt(x,y+2,z)){notice('A building is in the way.');return}if(x===a&&z===b)break;if(x!==a)x+=Math.sign(a-x);else z+=Math.sign(b-z)}}
  mark();const id=nid++;town.items.push({t:'deco',k:'rails',g:1,x:pts[0][0],y:0,z:pts[0][1],s:0,r:0,th:theme,pts,id});rebuild();pop('i'+id);plop(true);notice('Railway laid. Add stations from Landmarks, Medieval.');
}
function clearGreen(c,n0){ // plants and lamps that stood where a street or a house is now
  const fresh=new Set(town.items.slice(n0));town.items=town.items.filter(i=>i.t!=='deco'||fresh.has(i)||!c.taken.has(i.x+','+i.z)&&!roadAt(i.x,i.z));
}
let wait=0;
function busy(say,fn){ // long work: say so first, so that the message is on screen while it runs
  if(window.__quiet){fn();return}clearTimeout(wait);$('load').textContent=say;$('load').hidden=false;dirty=true;wait=setTimeout(()=>{try{fn()}finally{$('load').hidden=true}},60);
}
const AREA={
  street:{plan:streetPlan,show(s){const l=s.flatMap(([a,b,c,d])=>[[a+.5,G.ht(a,b)+1.2,b+.5],[c+.5,G.ht(c,d)+1.2,d+.5]]);showLine(l,'#ffffff')},
    act(s){if(variant.street===1){layRails(s);return}mark();const c=planner(),n=town.items.length;s.forEach(l=>c.street(...l,size+1,theme));clearGreen(c,n);rebuild();plop(true)}},
  district:{plan:districtPlan,show(d){showBox(d.box,d.why?'#ff6a4d':'#ffffff')},
    act(d){if(d.why){notice(d.why);return}if(d.open&&LEGEND.has(DIST.kind)){const o=d.open;for(const q of G.byKey.values())if(q.X+q.S>o[0]&&q.X<=o[2]&&q.Z+q.S>o[1]&&q.Z<=o[3]){notice('This one shapes the land, so it needs open ground without houses.');return}}mark();const before=town.cells.size,id0=nid;busy('Building…',()=>{
      const c=planner(),n=town.items.length,keys=new Set(town.cells.keys());if(d.open)c.district(d.open,DIST.kind,theme);else{const[L,N,Rr,F]=d.e,w=size+1,lay=(e,...l)=>{if(!e.full){c.street(...l,e.w||w,theme);e.w=e.w||w}};
      lay(N,L.c,N.c,Rr.c,N.c);lay(F,L.c,F.c,Rr.c,F.c);lay(L,L.c,N.c,L.c,F.c);lay(Rr,Rr.c,N.c,Rr.c,F.c);
      const g=e=>e.w+WALKW[Math.min(2,e.w-1)]+1;c.district([L.c+g(L),N.c+g(N),Rr.c-g(Rr),F.c-g(F)],DIST.kind,theme,Math.max(1,Math.min(2,w)))}clearGreen(c,n);ageNew(keys,id0);rebuild();
      pop(...[...town.cells.keys()].filter(k=>!keys.has(k)).slice(0,400));plop(true);const m=town.cells.size-before;if(!justFound)notice(CAVES.has(DIST.kind)?'Slide Cutaway down, or walk in, to see the inside.':m>0?`${m} rooms built.${d.open?'':' Drag next to this area to go on from its streets.'}`:'Done.')})}},
};
const CAVES=new Set(['mine','hold','lair','cove']);
const picked=id=>document.querySelector('#'+id+' [aria-checked=true]').dataset.v;
let lastLayout='',lastSaid='';
const nextLayout=()=>{const v=picked('clay');if(v)return v;const l=Object.keys(LAYOUTS).filter(k=>k!==lastLayout);return l[Math.floor(Math.random()*l.length)]}; // never the same one twice in a row
function newPlace(){
  const kind=picked('cplace'),many=!OPEN.has(kind);const c=planner();c.place(kind,$('cmix').checked&&many?THEMES.map((_,i)=>i).sort((a,b)=>(a===theme?-1:b===theme?1:0)):[theme],picked('cwater'),nextLayout());if(many){lastLayout=c.layout;lastSaid=LAYOUTS[c.layout]}else lastSaid='';
  Object.assign(view,{t:.7,p:.6,d:Math.max(120,PLACES[kind][1]*1.28),x:0,y:6,z:0});
}
$('cplace').innerHTML=Object.entries(PLACES).map(([k,v])=>`<button type="button" role="radio" aria-checked="${k==='town'}" data-v="${k}">${v[0]}</button>`).join('');
$('clay').innerHTML=[['','Surprise me'],...Object.entries(LAYOUTS)].map(([k,n])=>`<button type="button" role="radio" aria-checked="${!k}" data-v="${k}">${n}</button>`).join('');
const placeText=()=>{const k=picked('cplace');$('cminebox').hidden=!STYLES.some((s,i)=>i>=OWN0&&s);$('csay').textContent=`${OPEN.has(k)?'About':'Up to'} ${PLACES[k][1]} by ${PLACES[k][1]} blocks.`;{const w=!OPEN.has(k)||['village','farm','harbour','camp','vineyard','caravan','ski'].includes(k);$('cwall').disabled=!w;$('cwall').closest('label').style.opacity=w?1:.45}$('claybox').hidden=OPEN.has(k);$('cmix').disabled=OPEN.has(k);$('cmix').closest('label').style.opacity=OPEN.has(k)?.45:1;$('scity').textContent='Build a '+PLACES[k][0].toLowerCase()};
$('setup').addEventListener('toggle',()=>{placeText();$('clibbox').hidden=!library.length});for(const id of['cplace','cwater','clay'])$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const o of $(id).children)o.setAttribute('aria-checked',o===b);placeText()};placeText();
/* ---------- 17. Building it for real: cheap blocks, monsters, villagers ---------- */
const DVNOW=()=>VERSIONS[ver].dv, num1=n=>n.toLocaleString('en'), many=(n,one,more)=>`${num1(n)} ${n===1?one:more||one+'s'}`, num=k=>k.split(',').map(Number);
function settle(){if(lastRun.part){flush();regen(true);dirtySq.clear();freshSq.clear()}} // the whole town worked out in one go
var darkMesh=null;
function hideDark(){if(!darkMesh)return;scene.remove(darkMesh);darkMesh.geometry.dispose();darkMesh.material.dispose();darkMesh.dispose();darkMesh=null;dirty=true}
const darkNow=()=>darkSpots(G,town,lightMap(G),homeGround(G,town),DVNOW());
function showDark(){
  hideDark();const l=darkNow();if(!l.length)return 0;const m=new THREE.InstancedMesh(new THREE.BoxGeometry(.8,.9,.8),new THREE.MeshBasicMaterial({color:'#ff3b1f',transparent:true,opacity:.62,depthWrite:false}),l.length),M=new THREE.Matrix4();
  l.forEach((j,i)=>m.setMatrixAt(i,M.makeTranslation(j%DX-P+.5-HALF,Math.floor(j/LAYER)-YB+.5,Math.floor(j%LAYER/DX)-P+.5-HALF)));m.frustumCulled=false;m.renderOrder=5;scene.add(m);darkMesh=m;dirty=true;return l.length;
}
function light(on){ // puts lanterns where monsters could appear, or takes them away again
  mark();town.lights=new Map();regen(true);let r=null;if(on)r=lightUp(G,town,DVNOW());quiet=true;rebuild(true);quiet=false;return r;
}
const hardOnes=()=>{const m=new Map();for(const t of G.tc)for(const i of t){const v=G.vox[i];if(!v)continue;const n=REG[v].name;if(CHEAPER[n])for(const[a,q]of inHand(v))m.set(a,(m.get(a)||0)+q)}return[...m].sort((a,b)=>b[1]-a[1])};
let lastLight='';
function survive(){
  settle();$('v-cheap').checked=!!town.cheap;const h=town.cheap?[]:hardOnes(),empty=!G.byKey.size&&!town.items.length;
  $('v-hard').textContent=town.cheap?'Rare blocks are swapped for ones you can make early on.':h.length?`Now used: ${h.slice(0,4).map(([n,k])=>`${num1(k)} ${nice(n).toLowerCase()}`).join(', ')}${h.length>4?` and ${h.length-4} more kinds`:''}.`:'No rare blocks in this town.';
  const d=darkNow().length,safe=DVNOW()>=2860;$('v-dark').textContent=empty?'Nothing is built yet.':d?`${many(d,'dark spot')} where monsters could appear.`:'Every spot is lit. Monsters that need the dark can’t appear here.';
  $('v-rule').textContent=(lastLight?lastLight+' ':'')+(safe?'From 1.18 on, monsters need complete darkness.':'Before 1.18, monsters appear in dim light too, so it takes many more lanterns.');
  $('v-show').disabled=!d;$('v-light').disabled=!d;$('v-unlight').hidden=!town.lights.size;
  const c=census(G,town);$('v-pop').textContent=empty?'Nobody could live here yet.':c.beds?`Beds for ${many(c.beds,'villager')}, and ${many(c.jobs,'job')}.`:'No bed that a villager can walk to.';
  $('v-jobs').textContent=[...c.kinds].sort((a,b)=>b[1]-a[1]).map(([n,k])=>`${n} ${k}`).join(', ');
  $('v-tip').textContent=[!empty&&!c.bells?'There is no bell yet. Add a Village bell from Decor, so that the villagers have a place to meet.':'',c.far?`${many(c.far,'bed')} more upstairs, for players: villagers don’t use ladders.`:''].filter(Boolean).join(' ');
}
const openSurvive=()=>{lastLight='';survive();if(!$('survdlg').open)$('survdlg').showModal()};
$('survival').onclick=openSurvive;$('v-close').onclick=()=>$('survdlg').close();
const doing=(say,fn)=>{$('v-dark').textContent=say;$('survdlg').inert=true;setTimeout(()=>{try{fn()}finally{$('survdlg').inert=false;survive()}},window.__quiet?0:40)};
$('v-cheap').onchange=e=>{const on=e.target.checked;mark();town.cheap=on;doing('One moment…',()=>{quiet=true;rebuild(true);quiet=false})};
$('v-light').onclick=()=>doing('Placing lanterns…',()=>{const r=light(true);lastLight=`Added ${many(r.lamps,'lantern')}.`});
$('v-unlight').onclick=()=>doing('Taking lanterns away…',()=>{light(false);lastLight='Lanterns taken away.'});
$('v-show').onclick=()=>{$('survdlg').close();const n=showDark();notice(`${many(n,'dark spot')} in red. Cutaway shows the ones indoors.`)};
$('v-plan').onclick=()=>{$('survdlg').close();only=null;openPlan()};$('toplan').onclick=()=>{$('dlg').close();openPlan()};

/* ---------- 18. The build plan: one layer at a time, seen from above ---------- */
const plan={c:null,y:0,s:16,ox:0,oy:0,pick:null,list:'layer',done:new Set(),sums:[],land:true,hollow:true}, pc=$('plancv'), px=pc.getContext('2d'), flatC=new Map();
const FLATTOP=new Set(['plant','crop','kelp','lantern','lantern_x','sugar_cane','bamboo']), icons=[], tints=[], tileCv=[];
const tileOf=i=>{if(!tileCv[i]){const c=document.createElement('canvas');c.width=c.height=16;const d=c.getContext('2d'),m=d.createImageData(16,16);m.data.set(TILES[i]);d.putImageData(m,0,0);tileCv[i]=c}return tileCv[i]};
function icon(id){ // what the block looks like from straight above, with marks for what cannot be seen from there
  if(icons[id])return icons[id];const c=document.createElement('canvas');c.width=c.height=32;const d=c.getContext('2d'),b=REG[id],p=b.p;d.imageSmoothingEnabled=false;
  if(FLATTOP.has(b.kind)){if(b.name==='kelp_plant'||b.kind==='kelp'){d.fillStyle='#3f76b8';d.fillRect(0,0,32,32)}const q=boxes(id)[0];d.drawImage(tileOf(q?.[6]??tileFor(b,2)),0,0,32,32)}
  else for(const q of[...boxes(id)].sort((a,b)=>a[4]-b[4])){const[x0,,z0,x1,y1,z1]=q,X=Math.floor(x0),Z=Math.floor(z0),w=Math.max(1,Math.ceil(x1)-X),l=Math.max(1,Math.ceil(z1)-Z);d.drawImage(tileOf(q[6]??tileFor(b,1)),X%16,Z%16,Math.min(w,16-X%16),Math.min(l,16-Z%16),X*2,Z*2,w*2,l*2);const k=(16-Math.min(16,y1))/16*.5;if(k>0&&b.kind!=='carpet'){d.fillStyle=`rgba(0,0,0,${k})`;d.fillRect(X*2,Z*2,w*2,l*2)}}
  const mark=(f)=>{d.beginPath();f();d.lineWidth=5;d.strokeStyle='#0009';d.stroke();d.lineWidth=2.4;d.strokeStyle='#fff';d.stroke()};d.lineJoin=d.lineCap='round';
  if(b.kind==='stairs'&&p.half==='top'||b.kind==='slab'&&p.type==='top')mark(()=>{d.moveTo(10,12);d.lineTo(16,20);d.lineTo(22,12)}); // hangs under the ceiling
  else if(p.facing&&DIRN.includes(p.facing)&&!['stairs','door','ladder','button','rod'].includes(b.kind)){const a=DV[DIRN.indexOf(p.facing)],[u,v]=a;mark(()=>{d.moveTo(16-u*7,16-v*7);d.lineTo(16+u*8,16+v*8);d.moveTo(16+u*2-v*6,16+v*2+u*6);d.lineTo(16+u*8,16+v*8);d.lineTo(16+u*2+v*6,16+v*2-u*6)})}
  else if(p.axis==='x')mark(()=>{d.moveTo(5,16);d.lineTo(27,16)});else if(p.axis==='z')mark(()=>{d.moveTo(16,5);d.lineTo(16,27)});
  const m=d.getImageData(0,0,32,32).data;let r=0,g=0,l=0,n=0;for(let i=0;i<m.length;i+=4)if(m[i+3]>60){r+=m[i];g+=m[i+1];l+=m[i+2];n++}tints[id]=n?[r/n,g/n,l/n]:[90,90,90];return icons[id]=c;
}
function sayBlock(id){
  const b=REG[id],p=b.p,o=[];if(b.kind==='stairs'){o.push('high side '+p.facing);if(p.half==='top')o.push('upside down');if(p.shape&&p.shape!=='straight')o.push(p.shape.startsWith('inner')?'inner corner':'outer corner')}
  else if(b.kind==='slab')o.push({top:'upper half',bottom:'lower half',double:'double'}[p.type]);else if(p.axis)o.push({x:'lying east to west',y:'upright',z:'lying north to south'}[p.axis]);else if(p.facing&&b.kind!=='rail')o.push('facing '+p.facing);
  if(b.kind==='door'||b.kind==='plant'&&p.half)o.push(p.half==='upper'?'upper part':'lower part');if(b.kind==='bed')o.push(p.part==='head'?'pillow end':'foot end');if(b.kind==='trapdoor')o.push(p.half==='top'?'at the top':'at the bottom',p.open==='true'?'open':'shut');
  if(b.kind==='rail'&&p.shape)o.push(p.shape.startsWith('asc')?'climbing '+p.shape.slice(10):{north_south:'north to south',east_west:'east to west'}[p.shape]||'bend '+p.shape.replace('_',' to '));if(p.hanging==='true')o.push('hanging');
  return nice(b.name)+(o.filter(Boolean).length?' ('+o.filter(Boolean).join(', ')+')':'');
}
const itemPic=n=>{const id=ICONOF[n]??(ICONOF[n]=REG.findIndex((b,i)=>i&&inHand(i).some(([a])=>a===n)&&b.p.half!=='top'&&b.p.type!=='top'&&(b.p.axis??'y')==='y'));return id>0?icon(id):null},ICONOF={};
const A0=()=>plan.c.w*plan.c.l, relOf=y=>y+plan.c.y-YB, where=y=>{const r=relOf(y);return r<0?(r===-1?'Dig down 1 block':`Dig down ${-r} blocks`):r===0?'First layer on the ground':`${r+1} blocks up`};
function layerHash(y){const A=A0(),d=plan.c.data;let h=2166136261;for(let i=y*A;i<y*A+A;i++)h=Math.imul(h^(d[i]?hashOf(d[i]):0),16777619);return h>>>0}
const nameHash=[],hashOf=id=>nameHash[id]??(nameHash[id]=[...REG[id].key].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619),7)|1);
const planKey=()=>'gablewick-plan-'+fname()+(only?'-one':'');
function loadTicks(){plan.hash=[];plan.done=new Set();for(let y=0;y<plan.c.h;y++)plan.hash[y]=layerHash(y);try{const s=JSON.parse(localStorage.getItem(planKey())||'{}');for(let y=0;y<plan.c.h;y++)if(s[relOf(y)]===plan.hash[y])plan.done.add(y)}catch{}}
function saveTicks(){const o={};for(const y of plan.done)o[relOf(y)]=plan.hash[y];try{localStorage.setItem(planKey(),JSON.stringify(o))}catch{}}
function openPlan(){ // works from the same blocks as the export
  settle();if(!makePlan()){notice('Build something first, then plan it.');return}
  $('planland').disabled=!!only;$('plandlg').showModal();fitPlan();showPlan();$('planrange').focus();
}
function makePlan(){
  const c=crop(G,plan.land,only);if(!c)return false;if(plan.hollow&&!only)hollowOut(c,G);plan.c=c;plan.pick=null;flatC.clear();plan.counts=[];const A=A0();
  for(let y=0;y<c.h;y++){let n=0;for(let i=y*A;i<y*A+A;i++)if(c.data[i])n++;plan.counts[y]=n}
  loadTicks();plan.y=0;for(let y=0;y<c.h;y++)if(!plan.done.has(y)&&plan.counts[y]){plan.y=y;break}
  $('planrange').max=c.h;$('planrange').min=1;return true;
}
function fitPlan(){const r=pc.getBoundingClientRect();plan.s=Math.min(40,(r.width-44)/plan.c.w,(r.height-44)/plan.c.l);plan.ox=(r.width-plan.c.w*plan.s)/2;plan.oy=(r.height-plan.c.l*plan.s)/2}
const matches=()=>{const n=plan.pick;if(!n)return null;const m=[];return id=>m[id]??(m[id]=inHand(id).some(([a])=>a===n)||n.endsWith('_door')&&REG[id].name===n||n.endsWith('_bed')&&REG[id].name===n)};
function flatOf(y){ // one dot for each block, for looking from far off
  const k=y+'|'+(plan.pick||'');if(flatC.has(k))return flatC.get(k);const {w,l,data}=plan.c,c=document.createElement('canvas');c.width=w;c.height=l;const d=c.getContext('2d'),m=d.createImageData(w,l),A=w*l,hit=matches();
  for(let i=0;i<A;i++){const v=data[y*A+i];if(!v)continue;icon(v);const t=tints[v],f=hit&&!hit(v);m.data.set([t[0],t[1],t[2],f?40:255],i*4)}d.putImageData(m,0,0);if(flatC.size>24)flatC.delete(flatC.keys().next().value);flatC.set(k,c);return c;
}
function paintLayer(d,y,s,ox,oy,W,H,ghost=true){
  const {w,l,data}=plan.c,A=w*l,hit=matches();d.imageSmoothingEnabled=false;d.fillStyle='#e9dcc3';d.fillRect(ox,oy,w*s,l*s);
  if(s<7){if(ghost&&y>0){d.globalAlpha=.3;d.drawImage(flatOf(y-1),ox,oy,w*s,l*s);d.globalAlpha=1}d.drawImage(flatOf(y),ox,oy,w*s,l*s)}
  else{const x0=Math.max(0,Math.floor(-ox/s)),x1=Math.min(w-1,Math.floor((W-ox)/s)),z0=Math.max(0,Math.floor(-oy/s)),z1=Math.min(l-1,Math.floor((H-oy)/s));
    for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){let v=data[y*A+z*w+x],a=1;if(v){if(hit&&!hit(v))a=.18}else if(ghost&&y>0&&(v=data[(y-1)*A+z*w+x]))a=.2;if(!v)continue;d.globalAlpha=a;const X=Math.floor(ox+x*s),Z=Math.floor(oy+z*s);d.drawImage(icon(v),X,Z,Math.floor(ox+x*s+s)-X,Math.floor(oy+z*s+s)-Z)}
    d.globalAlpha=1;d.beginPath();for(let x=x0;x<=x1+1;x++){const X=Math.round(ox+x*s)+.5;d.moveTo(X,Math.max(0,oy));d.lineTo(X,Math.min(H,oy+l*s))}for(let z=z0;z<=z1+1;z++){const Z=Math.round(oy+z*s)+.5;d.moveTo(Math.max(0,ox),Z);d.lineTo(Math.min(W,ox+w*s),Z)}d.lineWidth=1;d.strokeStyle='#2c1b1226';d.stroke()}
  const step=s>=26?1:s>=10?5:s>=3?10:s>=1.4?25:50;d.beginPath();for(let x=0;x<=w;x+=10){const X=Math.round(ox+x*s)+.5;d.moveTo(X,oy);d.lineTo(X,oy+l*s)}for(let z=0;z<=l;z+=10){const Z=Math.round(oy+z*s)+.5;d.moveTo(ox,Z);d.lineTo(ox+w*s,Z)}d.strokeStyle='#2c1b1266';d.stroke();
  d.fillStyle='#fbeedb';d.font='600 13px "Alegreya Sans",sans-serif';const ty=Math.max(15,oy-6),tx=Math.max(24,ox-5);
  const tag=(t,x,y)=>{d.lineWidth=4;d.strokeStyle='#2c1b12';d.lineJoin='round';d.strokeText(t,x,y);d.fillText(t,x,y)};
  d.textAlign='center';for(let x=0;x<w;x++)if((x+1)%step===0||x===0){const X=ox+(x+.5)*s;if(X>26&&X<W-4&&(x||step>1||s>14))tag(x+1,X,ty)}d.textAlign='right';for(let z=0;z<l;z++)if((z+1)%step===0||z===0){const Z=oy+(z+.5)*s+4;if(Z>30&&Z<H-2)tag(z+1,tx,Z)}
}
let planDue=false;function drawPlan(){if(planDue)return;planDue=true;requestAnimationFrame(()=>{planDue=false;if(!plan.c||!$('plandlg').open)return;const r=pc.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1),W=Math.round(r.width*q),H=Math.round(r.height*q);if(pc.width!==W||pc.height!==H){pc.width=W;pc.height=H}px.setTransform(q,0,0,q,0,0);px.clearRect(0,0,r.width,r.height);paintLayer(px,plan.y,plan.s,plan.ox,plan.oy,r.width,r.height);
  if(plan.at){const[x,z]=plan.at;px.lineWidth=2;px.strokeStyle='#d2492e';px.strokeRect(plan.ox+x*plan.s,plan.oy+z*plan.s,plan.s,plan.s)}})}
function planList(){
  const c=plan.c,A=A0();let rows;if(plan.list==='layer')rows=shopping(c.data,plan.y*A,plan.y*A+A);else{const m=new Map();for(let y=0;y<c.h;y++){if(plan.list==='left'&&plan.done.has(y))continue;for(const[n,k]of plan.sums[y]??(plan.sums[y]=shopping(c.data,y*A,y*A+A)))m.set(n,(m.get(n)||0)+k)}rows=[...m].sort((a,b)=>b[1]-a[1])}
  const ul=$('planitems');ul.replaceChildren(...rows.map(([n,k])=>{const li=document.createElement('li'),b=document.createElement('button'),pic=itemPic(n),i=document.createElement('canvas'),t=document.createElement('span'),e=document.createElement('b'),sm=document.createElement('small');i.width=i.height=32;if(pic)i.getContext('2d').drawImage(pic,0,0);t.textContent=nice(n);sm.textContent=stacks(k);if(sm.textContent)t.append(sm);e.textContent=num1(k);b.append(i,t,e);b.setAttribute('aria-pressed',plan.pick===n);b.title='Show where it goes';b.onclick=()=>{plan.pick=plan.pick===n?null:n;flatC.clear();for(const o of ul.querySelectorAll('button'))o.setAttribute('aria-pressed',o===b&&!!plan.pick);drawPlan()};li.append(b);return li}));
  if(!rows.length)ul.innerHTML=`<li class="none">${plan.list==='left'?'All done. Nothing left to gather.':'This layer is empty.'}</li>`;
}
function showPlan(){
  const c=plan.c,y=plan.y;$('planrange').value=y+1;$('planrange').setAttribute('aria-valuetext',`Layer ${y+1} of ${c.h}`);$('planno').textContent=`Layer ${y+1} of ${c.h}`;$('planwhere').textContent=`${where(y)}. ${many(plan.counts[y],'block')}.`;
  $('plandown').disabled=y<=0;$('planup').disabled=y>=c.h-1;const on=plan.done.has(y);$('plandone').textContent=on?'Done. Undo tick':'Layer done, next';$('plandone').setAttribute('aria-pressed',on);
  let a=0,t=0;plan.counts.forEach((n,i)=>{t+=n;if(plan.done.has(i))a+=n});$('planbar').value=t?a/t:0;$('planprog').textContent=`${num1(a)} of ${num1(t)} blocks placed${c.saved&&plan.hollow?`. ${num1(c.saved)} buried ones left out`:''}.`;
  $('planland').checked=plan.land;$('planhollow').checked=plan.hollow;$('planhollow').disabled=!plan.land||!!only;for(const b of $('plantabs').children)b.setAttribute('aria-checked',b.dataset.v===plan.list);
  planList();drawPlan();
}
const goLayer=y=>{plan.y=Math.max(0,Math.min(plan.c.h-1,y));plan.at=null;$('planat').textContent='';showPlan()};
$('planrange').oninput=e=>goLayer(e.target.value-1);$('plandown').onclick=()=>goLayer(plan.y-1);$('planup').onclick=()=>goLayer(plan.y+1);$('planclose').onclick=()=>$('plandlg').close();
$('plandone').onclick=()=>{const y=plan.y;if(plan.done.has(y))plan.done.delete(y);else plan.done.add(y);saveTicks();if(plan.done.has(y)&&y<plan.c.h-1)goLayer(y+1);else showPlan()};
$('plantabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;plan.list=b.dataset.v;showPlan()};
$('planland').onchange=$('planhollow').onchange=()=>{const old=relOf(plan.y);plan.land=$('planland').checked;plan.hollow=$('planhollow').checked;plan.sums=[];if(!makePlan()){plan.land=true;makePlan()}plan.y=Math.max(0,Math.min(plan.c.h-1,old-plan.c.y+YB));fitPlan();showPlan()};
$('plandlg').addEventListener('close',()=>{plan.c=null;plan.sums=[];plan.at=null;flatC.clear();dirty=true});
$('plandlg').addEventListener('keydown',e=>{if(e.target.matches('input[type=range]'))return;if(e.key==='PageUp'||e.key==='ArrowUp'){e.preventDefault();goLayer(plan.y+1)}else if(e.key==='PageDown'||e.key==='ArrowDown'){e.preventDefault();goLayer(plan.y-1)}});
{ // moving about on the plan
  const pts=new Map(),zoom=(f,x,y)=>{const s=Math.max(.6,Math.min(64,plan.s*f)),k=s/plan.s;plan.ox=x-(x-plan.ox)*k;plan.oy=y-(y-plan.oy)*k;plan.s=s;drawPlan()},at=e=>{const r=pc.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  const point=([x,y])=>{const X=Math.floor((x-plan.ox)/plan.s),Z=Math.floor((y-plan.oy)/plan.s),c=plan.c;if(!c||X<0||Z<0||X>=c.w||Z>=c.l){plan.at=null;$('planat').textContent='';drawPlan();return}plan.at=[X,Z];const A=A0(),v=c.data[plan.y*A+Z*c.w+X],u=!v&&plan.y>0&&c.data[(plan.y-1)*A+Z*c.w+X];$('planat').textContent=`Column ${X+1}, row ${Z+1}: `+(v?sayBlock(v):u?'nothing here. Below it: '+sayBlock(u):'nothing here');drawPlan()};
  pc.onpointerdown=e=>{pc.setPointerCapture(e.pointerId);pts.set(e.pointerId,at(e));point(at(e))};
  pc.onpointermove=e=>{const p=at(e),o=pts.get(e.pointerId);if(!o){point(p);return}if(pts.size===1){plan.ox+=p[0]-o[0];plan.oy+=p[1]-o[1]}else{const q=[...pts].find(([i])=>i!==e.pointerId)[1],d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])||1;zoom(d(p,q)/d(o,q),(p[0]+q[0])/2,(p[1]+q[1])/2)}pts.set(e.pointerId,p);drawPlan()};
  pc.onpointerup=pc.onpointercancel=e=>pts.delete(e.pointerId);pc.onpointerleave=()=>{if(!pts.size){plan.at=null;drawPlan()}};
  pc.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0015),...at(e))},{passive:false});$('planin').onclick=()=>{const r=pc.getBoundingClientRect();zoom(1.5,r.width/2,r.height/2)};$('planout').onclick=()=>{const r=pc.getBoundingClientRect();zoom(1/1.5,r.width/2,r.height/2)};$('planfit').onclick=()=>{fitPlan();drawPlan()};
  new ResizeObserver(()=>drawPlan()).observe(pc);
}
async function planFiles(tell=()=>{}){ // every layer as a picture, and the shopping lists as a table
  const c=plan.c,A=A0(),keep=plan.pick,s=Math.max(3,Math.min(24,Math.floor(3000/Math.max(c.w,c.l)))),m=40,cv=document.createElement('canvas'),d=cv.getContext('2d'),out=[],pad=String(c.h).length,csv=['Layer,Where,Block,Count,Full stacks,Left over'];cv.width=Math.max(420,c.w*s+m+14);cv.height=c.l*s+m*2+14;plan.pick=null;flatC.clear();
  for(let y=0;y<c.h;y++){if(!plan.counts[y])continue;tell(`Drawing layer ${y+1} of ${c.h}…`);d.setTransform(1,0,0,1,0,0);d.fillStyle='#2c1b12';d.fillRect(0,0,cv.width,cv.height);paintLayer(d,y,s,m,m*2,cv.width,cv.height);d.textAlign='left';d.fillStyle='#fbeedb';d.font='700 20px "Alegreya Sans",sans-serif';d.fillText(`Layer ${y+1} of ${c.h}. ${where(y)}. North is up.`,m,34);
    const b=await new Promise(r=>cv.toBlob(r,'image/png'));if(!b)throw{message:'Could not draw the plan.'};out.push({name:`layer_${String(y+1).padStart(pad,'0')}.png`,data:new Uint8Array(await b.arrayBuffer())});for(const[n,k]of shopping(c.data,y*A,y*A+A))csv.push([y+1,where(y),nice(n),k,Math.floor(k/64),k%64].join(','))}
  for(const[n,k]of shopping(c.data))csv.push(['All','',nice(n),k,Math.floor(k/64),k%64].join(','));plan.pick=keep;flatC.clear();out.push({name:'shopping_list.csv',data:new TextEncoder().encode(csv.join('\r\n')+'\r\n')});return out;
}
$('plansave').onclick=async()=>{const b=$('plansave');b.disabled=true;try{const z=zip(await planFiles(t=>$('planat').textContent=t));$('planat').textContent='Saving…';await deliver(fname()+'_plan.zip',app?await z.arrayBuffer():z);$('planat').textContent='Plan saved.'}catch(e){$('planat').textContent=e.code==='declined'?'Save cancelled.':e.message||'Could not save the plan.'}b.disabled=false};

/* ---------- 19. People in the streets. They are only for show and are never exported ---------- */
const FOLK=60,ROBES=['#7a4a2c','#8a6a3a','#5b3a8c','#f0eee4','#3f6b3a','#a63a2c','#4a5a6a','#c9a24b'],WALKON=new Set([1,2,3,8,9,10,12,14]);
const folk={list:[],t:0,parts:[['robe',.56,.78,.34,0,.72,0],['head',.42,.5,.42,0,1.36,0,'#c99873'],['nose',.12,.2,.12,0,1.25,.26,'#b5805c'],['arms',.7,.2,.26,0,.98,.18],['left',.2,.36,.22,-.13,.18,0,'#4a3527'],['right',.2,.36,.22,.13,.18,0,'#4a3527']].map(([n,w,h,d,x,y,z,c])=>{const m=new THREE.InstancedMesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c||'#fff'}),FOLK);m.frustumCulled=false;m.castShadow=true;m.visible=false;scene.add(m);return{n,x,y,z,m,own:!c}})};
const footing=(x,z)=>{if(x<0||z<0||x>=WS||z>=WS||!WALKON.has(town.paths.get(x+','+z)%100))return-1;const y=G.ht(x,z),v=G.vox[x+P+DX*(z+P)+LAYER*(y-1+YB)];return v&&REG[v].kind!=='cube'||G.cellAt(x,y,z)||G.cellAt(x,y+1,z)?-1:y};
var folkT=0;function folkSoon(){clearTimeout(folkT);if(motion)folkT=setTimeout(gather,400)}
function gather(){gatherLife(); // some villagers for every place that has houses and streets
  const l=[];if(town.cells.size)for(const k of town.paths.keys()){const[x,z]=num(k);if((x*7+z*13)%29===0&&footing(x,z)>=0)l.push([x,z])}
  const n=Math.min(FOLK,Math.floor(l.length/2),Math.ceil(town.cells.size/3));folk.list=folk.list.filter(f=>footing(f.x,f.z)>=0).slice(0,n);
  for(let i=folk.list.length;i<n;i++){const[x,z]=l[Math.floor((i+.5)/n*l.length)];folk.list.push({x,z,px:x,pz:z,y:G.ht(x,z),d:i&3,u:1,wait:i%5*.4,c:ROBES[i*5%ROBES.length],sp:.9+i%4*.18,a:0})}
  const c=new THREE.Color();for(const p of folk.parts)if(p.own){folk.list.forEach((f,i)=>p.m.setColorAt(i,c.set(f.c)));if(p.m.instanceColor)p.m.instanceColor.needsUpdate=true}
}
const FM4=new THREE.Matrix4(),FR=new THREE.Matrix4(),FO=new THREE.Matrix4();
function people(t){ // called for each picture while Motion is on
  wildlife(t);
  const out=motion&&hour>=6&&hour<=20&&!!G;for(const p of folk.parts)p.m.visible=out&&folk.list.length>0;if(!out)return;const dt=Math.min(.1,Math.max(0,t-folk.t));folk.t=t;let n=0;
  for(const f of folk.list){
    if(f.wait>0)f.wait-=dt;else{f.u+=dt*f.sp;if(f.u>=1){f.px=f.x;f.pz=f.z;f.u=0;const go=e=>{const[a,b]=DV[e],y=footing(f.x+a,f.z+b);return y>=0&&Math.abs(y-G.ht(f.x,f.z))<2&&!folk.list.some(o=>o!==f&&o.x===f.x+a&&o.z===f.z+b)},s=Math.random();let o=[f.d,(f.d+1)&3,(f.d+3)&3];if(s<.08)o=[o[1],o[2],o[0]];else if(s<.16)o=[o[2],o[1],o[0]];const e=o.find(go)??(go((f.d+2)&3)?(f.d+2)&3:-1);if(e<0||s>.985){f.u=1;f.wait=1+Math.random()*3}else{f.d=e;f.x+=DV[e][0];f.z+=DV[e][1]}}}
    const u=Math.min(1,f.u),y0=G.ht(f.px,f.pz),y1=G.ht(f.x,f.z),x=f.px+(f.x-f.px)*u,z=f.pz+(f.z-f.pz)*u,y=y1>y0?(u>.4?y1:y0):u<.6?y0:y1,want=Math.atan2(DV[f.d][0],DV[f.d][1]),turn=Math.atan2(Math.sin(want-f.a),Math.cos(want-f.a));f.a+=turn*Math.min(1,dt*9);f.y+=(y-f.y)*Math.min(1,dt*14);
    const go=f.wait>0||f.u>=1?0:Math.sin(t*7*f.sp+f.d)*.12,hid=f.y>=cutY;FO.makeRotationY(f.a);for(const p of folk.parts){FM4.makeTranslation(p.x,p.y,p.z+(p.n==='left'?go:p.n==='right'?-go:0));if(hid)FM4.makeScale(0,0,0);FR.makeTranslation(x+.5-HALF,f.y,z+.5-HALF).multiply(FO).multiply(FM4);p.m.setMatrixAt(n,FR)}n++}
  for(const p of folk.parts){p.m.count=n;p.m.instanceMatrix.needsUpdate=true}
}
folk.ready=true;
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
/* ---------- 23. Seasons ---------- */
const SEASONS=['','autumn','winter','spring'], SEASONSAY={'':'Summer',autumn:'Autumn',winter:'Winter',spring:'Spring'};
function seasonName(){const b=$('season'),n=SEASONSAY[town.season||''];b.textContent=n;b.setAttribute('aria-label','Season: '+n+'. Press for the next one');b.title='Season'}
$('season').onclick=()=>{mark();town.season=SEASONS[(SEASONS.indexOf(town.season||'')+1)%4];busy('Turning the year…',()=>{quiet=true;rebuild(true);quiet=false;plop(true);notice({'':'Summer. Everything is green again.',autumn:'Autumn. The trees turn, and leaves lie on the grass.',winter:'Winter. Snow on the roofs and ice along the banks.',spring:'Spring. Trees in blossom and flowers in the grass.'}[town.season])})};
/* ---------- 24. Shops, town walls and the age of the next piece ---------- */
function houseRooms(q){ // the rooms of one house: joined up, and in one style
  const l=[q],seen=new Set([q.key]);for(let i=0;i<l.length;i++)for(const[a,b,c]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const r=G.byKey.get(l[i].l+':'+(l[i].x+a)+','+(l[i].y+b)+','+(l[i].z+c));if(r&&r.c===q.c&&!seen.has(r.key)){seen.add(r.key);l.push(r)}}return l;
}
function openShop(q){
  const l=houseRooms(q),j=variant.shop;if(j==='home'&&!l.some(r=>r.job)){notice('This is a home already.');return}if(j!=='home'&&l.every(r=>r.job===j)){notice(`This is ${/^[aeiou]/i.test(JOBS[j].n)?'an':'a'} ${JOBS[j].n.toLowerCase()} already.`);return}
  mark();for(const r of l)if(j==='home')town.jobs.delete(r.key);else town.jobs.set(r.key,j);rebuild();pop(...l.slice(0,60).map(r=>r.key));plop(true);if(justFound)return;
  if(j==='home'){notice('A home again.');return}const f=l.filter(r=>r.g).sort((a,b)=>a.x-b.x||a.z-b.z)[0]||q,n=signOf({...f,job:j});notice(`${JOBS[j].n} opened: “${n.join(' ')}”.${$('o-furn').checked?` Work for a ${JOBS[j].who.toLowerCase()}.`:''}`);
}
// a new room joins the shop it is built on to, and gets the age that is chosen
function settleRooms(keys){for(const k of keys){{const[l,x,y,z]=parseKey(k),b=l+':'+x+','+(y-1)+','+z;if(town.cells.get(b)===town.cells.get(k)&&formOf(town.forms.get(b)).round){const f=copyForm(formOf(town.forms.get(k)));f.round=true;town.forms.set(k,formText(f))}else if(town.cells.get(b)===town.cells.get(k)&&y>1&&formOf(town.forms.get(b)).j.size){const f=copyForm(formOf(town.forms.get(k)));f.j=new Set(formOf(town.forms.get(b)).j);town.forms.set(k,formText(f))}setDet(k)}if(age)town.age.set(k,age);else town.age.delete(k);if(!town.jobs.has(k)){const[l,x,y,z]=parseKey(k),c=town.cells.get(k);for(const[a,b,d]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const n=l+':'+(x+a)+','+(y+b)+','+(z+d);if(town.jobs.has(n)&&town.cells.get(n)===c){town.jobs.set(k,town.jobs.get(n));break}}}}}
let det=0; // detail of the next piece: 0 normal, 1 plain, 2 rich
const setDet=k=>{const f=copyForm(formOf(town.forms.get(k)));f.d=['','p','r'][det];const s=formText(f);if(s)town.forms.set(k,s);else town.forms.delete(k)};
function ageNew(cells,id0){if(det){for(const k of town.cells.keys())if(!cells.has(k))setDet(k);for(const i of town.items)if(i.id>=id0&&MARKLOOK[i.k])i.dt=det}if(!age)return;for(const k of town.cells.keys())if(!cells.has(k))town.age.set(k,age);for(const i of town.items)if(i.id>=id0&&!GREENKINDS.has(i.k))i.age=age}
const GREENKINDS=new Set(['tree','pine','palm','cactus','bamboo','glowtree','mushroom','rails','boat','rocks','garden']);
const tidyKeys=()=>{for(const m of[town.jobs,town.age,town.rooms,town.forms])for(const k of m.keys())if(!town.cells.has(k))m.delete(k)};
function setAge(a){age=a;document.querySelectorAll('#ages button').forEach((b,i)=>b.setAttribute('aria-checked',i===a));store()}
$('ages').innerHTML=AGES.map((n,i)=>`<button role="radio" aria-checked="${i===age}" data-v="${i}">${n}</button>`).join('');
$('ages').onclick=e=>{const b=e.target.closest('button');if(!b)return;setAge(+b.dataset.v);notice(['The next piece is new.','The next piece is old: worn stone and patched roofs. Paint gives it to a house that is there.','The next piece is overgrown, with moss and vines. Paint gives it to a house that is there.','The next piece is a ruin. Paint turns a house that is there into one.'][age])};
const DETSAY=['The next piece gets the usual detail.','The next piece is plain: clean walls, without posts, porches and pots. Paint gives it to a house that is there.','The next piece is rich: more balconies, plants, shutters, lamps and porches. Paint gives it to a house that is there.'];
$('dets').innerHTML=[1,0,2].map(v=>`<button type="button" role="radio" aria-checked="${!v}" data-v="${v}">${['Normal','Plain','Rich'][v]}</button>`).join('');
$('dets').onclick=e=>{const b=e.target.closest('button');if(!b)return;det=+b.dataset.v;for(const o of $('dets').children)o.setAttribute('aria-checked',o===b);notice(DETSAY[det])};
function paintOn(h){ // colour and age together
  const e=h.ent;if(e?.cell){const same=town.cells.get(e.key)===paint,old=town.age.get(e.key)||0;if(same&&old===age&&formOf(town.forms.get(e.key)).d===['','p','r'][det])return;mark();town.cells.set(e.key,paint);if(age)town.age.set(e.key,age);else town.age.delete(e.key);setDet(e.key);rebuild();plop(true)}
  else if(e?.item&&!GREENKINDS.has(e.item.k)&&((e.item.age||0)!==age||MARKLOOK[e.item.k]&&(e.item.dt||0)!==det)){mark();const i=town.items.find(i=>i.id===e.item.id);if(!i){undo.pop();return}if(age)i.age=age;else delete i.age;if(det&&MARKLOOK[i.k])i.dt=det;else delete i.dt;rebuild();plop(true)}
}
// ---- walls
const WALLMAX=1200;
const ringRound=([x0,z0,x1,z1])=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
const wallThere=h=>h?.ent?.item?.t==='wall'?h.ent.item:null, inMap=(x,m=9)=>Math.max(m,Math.min(WS-1-m,Math.round(x)));
function wallTarget(a,b){
  const p=groundOf(a),q=groundOf(b||a);if(!p||!q)return null;const v=variant.wall;let pts,c=0;
  if(v===3){ // round the houses near the click, however many there are
    const near=[...G.byKey.values()].filter(r=>r.y>=0),got=new Set(),l=[];for(const r of near)if(Math.hypot(r.X+r.M-p.x,r.Z+r.M-p.z)<26){got.add(r);l.push(r)}if(!l.length)return{why:'Click among some houses.'};
    for(let i=0;i<l.length;i++)for(const r of near)if(!got.has(r)&&Math.max(r.X-(l[i].X+l[i].S),l[i].X-(r.X+r.S),r.Z-(l[i].Z+l[i].S),l[i].Z-(r.Z+r.S))<20){got.add(r);l.push(r)}
    const m=9+WALLHW[size];pts=ringRound([inMap(Math.min(...l.map(r=>r.X))-m),inMap(Math.min(...l.map(r=>r.Z))-m),inMap(Math.max(...l.map(r=>r.X+r.S))+m),inMap(Math.max(...l.map(r=>r.Z+r.S))+m)]);c=1;
  }else if(v===0){let[x0,z0,x1,z1]=[p.x,p.z,q.x,q.z];const dx=Math.abs(x1-x0),dz=Math.abs(z1-z0);
    const snapTo=(x,z,f)=>{let g=null;for(const i of town.items)if(i.t==='wall')for(const e of i.pts){const d=Math.hypot(e[0]-x,e[1]-z);if(d<6&&(!g||d<g[0]))g=[d,e]}return g&&g[1]};
    if(dx<dz*.14)x1=x0;else if(dz<dx*.14)z1=z0;const s0=snapTo(x0,z0),s1=snapTo(x1,z1);if(s0){if(x1===x0)x1=s0[0];if(z1===z0)z1=s0[1];[x0,z0]=s0}if(s1)[x1,z1]=s1;
    pts=[[inMap(x0,2),inMap(z0,2)],[inMap(x1,2),inMap(z1,2)]];if(Math.hypot(x1-x0,z1-z0)<12)return{why:'Drag further out, at least 12 blocks.',pts};
  }else{let x0=Math.min(p.x,q.x),x1=Math.max(p.x,q.x),z0=Math.min(p.z,q.z),z1=Math.max(p.z,q.z);if(x1-x0<8&&z1-z0<8){const r=[18,24,30][size];x0=p.x-r;x1=p.x+r;z0=p.z-r;z1=p.z+r}[x0,z0,x1,z1]=[inMap(x0),inMap(z0),inMap(x1),inMap(z1)];const least=[18,26,34][size];c=1;
    if(v===1)pts=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];else{const n=24,cx=(x0+x1)/2,cz=(z0+z1)/2,rx=(x1-x0)/2,rz=(z1-z0)/2;pts=[...Array(n)].map((_,i)=>[Math.round(cx+rx*Math.sin(i/n*2*Math.PI)),Math.round(cz-rz*Math.cos(i/n*2*Math.PI))])}
    if(Math.min(x1-x0,z1-z0)<least)return{why:`Drag out a bigger ring, at least ${least} blocks across.`,pts,c}}
  const it={t:'wall',v,s:size,pts,c,x:pts[0][0],z:pts[0][1],th:theme},L=wallLine(it);if(L.L>WALLMAX)return{why:'That is too long. Build it in parts.',pts,c};
  if(c){let road=false;for(const e of L.cols.values())if(e.D<.71){const t=(town.paths.get(e.x+','+e.z)||0)%100;if(t&&t!==4&&t!==8&&t<20){road=true;break}} // no road goes through: a gate on the side that faces you
    if(!road){let best=null;for(let i=0;i<L.N;i++){const[x,z,g]=L.point(i);if(Math.max(Math.abs(g.u),Math.abs(g.w))<.98||G.wet(x,z)||G.cellAt(x,G.ht(x,z)+1,z)||L.corners.some(k=>Math.min(Math.abs(k.i-i),L.N-Math.abs(k.i-i))<9))continue;const d=-(x*Math.sin(view.t)+z*Math.cos(view.t))+Math.abs((x-(pts[0][0]+pts[2][0])/2)*Math.cos(view.t))*.02+Math.abs(i-L.N/2)*.001;const mid=Math.min(...L.corners.map(k=>Math.min(Math.abs(k.i-i),L.N-Math.abs(k.i-i))),99);const sc=d-Math.min(mid,40)*.6;if(!best||sc<best[0])best=[sc,i]}if(best)it.gate=best[1]}}
  return{item:it,pts,c};
}
const wallShow=t=>{const l=(t.c?[...t.pts,t.pts[0]]:t.pts).flatMap((p,i,a)=>{if(!i)return[];const q=a[i-1],n=Math.max(1,Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/6)),o=[];for(let k=0;k<n;k++){const f=e=>{const x=q[0]+(p[0]-q[0])*e/n,z=q[1]+(p[1]-q[1])*e/n;return[x+.5,G.ht(Math.round(x),Math.round(z))+1.3,z+.5]};o.push(f(k),f(k+1))}return o});showLine(l,t.why?'#ff6a4d':'#ffffff')};
AREA.wall={plan(a,b){const w=!b&&wallThere(a);if(w)return{old:w};const t=wallTarget(a,b);return t||null},
  show(t){if(t.old){const b=entBox('i'+t.old.id);if(b)showBox(b,'#ffd27a')}else if(t.pts)wallShow(t);else showBox(null)},
  act(t){if(t.old){const w=town.items.find(i=>i.id===t.old.id);if(!w)return;if(w.th===theme&&w.s===size&&(w.age||0)===age){notice('Pick another theme, size or age first, then click the wall again.');return}mark();w.th=theme;w.s=size;if(age)w.age=age;else delete w.age;rebuild();pop('i'+w.id);plop(true);return}
    if(t.why){notice(t.why);return}mark();const id=nid++,it={...t.item,id};if(age)it.age=age;town.items.push(it);busy('Building the wall…',()=>{rebuild();if(!alive('i'+id)){load(undo.pop());rebuild();notice('That does not fit there.');return}pop('i'+id);plop(true);if(!justFound)notice('A gate opens wherever a path crosses the wall.')})}};
// a wall round a whole new place
function wallPlace(){
  const l=[...town.cells.keys()].map(k=>roomBox(town,k)).filter(Boolean);if(l.length<4)return;const m=8+WALLHW[1],b=[Math.min(...l.map(r=>r[0]))-m,Math.min(...l.map(r=>r[1]))-m,Math.max(...l.map(r=>r[2]))+m,Math.max(...l.map(r=>r[3]))+m].map(v=>inMap(v));
  town.items=town.items.filter(i=>{if(i.t!=='deco'||i.pts)return true;const r=(REACH[i.k]?.[i.s]||2)+5,e=Math.min(Math.abs(i.x-b[0]),Math.abs(i.x-b[2])),f=Math.min(Math.abs(i.z-b[1]),Math.abs(i.z-b[3])),inX=i.x>b[0]-r&&i.x<b[2]+r,inZ=i.z>b[1]-r&&i.z<b[3]+r;return!(e<r&&inZ||f<r&&inX)});
  const was=[size,variant.wall];const it={t:'wall',v:1,s:1,pts:ringRound(b),c:1,x:b[0],z:b[1],th:theme,id:nid++},L=wallLine(it);let road=false;for(const e of L.cols.values())if(e.D<.71&&isRoad(town.paths.get(e.x+','+e.z)||0)||e.D<.71&&[1,2,3,9].includes((town.paths.get(e.x+','+e.z)||0)%100)){road=true;break}
  if(!road)for(let i=0,b0=1e9;i<L.N;i++){const[x,z]=L.point(i);if(G.wet(x,z)||town.paths.get(x+','+z)===4)continue;const d=Math.abs(x-(b[0]+b[2])/2)+Math.abs(z-b[3]);if(d<b0){b0=d;it.gate=i}}
  town.items.push(it);
}
/* ---------- 25. More life: animals in the pens, cats in the streets, boats, mine carts and birds. Only to look at, never exported ---------- */
const LIFE=1800,zoo={list:[],t:0,m:new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial({color:'#fff'}),LIFE)};zoo.m.frustumCulled=false;zoo.m.castShadow=true;zoo.m.visible=false;scene.add(zoo.m);
// each animal is a handful of boxes: [width, height, depth, x, y, z, colour, what it does]; it looks along +z. Colour numbers point into its coat
const BEASTS={
  cow:{sp:.5,coat:[['#4a3526','#e8e2d8'],['#1d1b1a','#ece8e0'],['#8a5a34','#d9c3a0']],box:[[.8,.7,1.3,0,.95,0,0],[.5,.32,.5,0,1.02,-.25,1],[.5,.5,.42,0,1.3,.8,0],[.34,.2,.1,0,1.15,1.03,1],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b],i)=>[.24,.62,.24,a*.26,.31,b*.45,i&1?0:1,'leg',i])]},
  pig:{sp:.6,coat:[['#e8a09a','#d98680']],box:[[.62,.5,.95,0,.56,0,0],[.5,.48,.45,0,.68,.62,0],[.24,.18,.1,0,.6,.88,1],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b],i)=>[.2,.34,.2,a*.18,.17,b*.3,1,'leg',i])]},
  sheep:{sp:.5,coat:[['#f0ece2','#c9ad94'],['#f0ece2','#c9ad94'],['#3a3634','#8a745f'],['#b9b2a6','#c9ad94']],box:[[.8,.72,1.15,0,.86,0,0],[.44,.46,.5,0,1.14,.74,1],[.5,.3,.3,0,1.36,.62,0],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b],i)=>[.2,.52,.2,a*.24,.26,b*.36,1,'leg',i])]},
  hen:{sp:.9,coat:[['#f4f0e6','#e0a030'],['#a8643a','#e0a030']],box:[[.36,.36,.5,0,.44,0,0],[.24,.36,.2,0,.72,.26,0],[.14,.1,.12,0,.76,.4,1],[.08,.14,.06,0,.62,.37,'#c0302a'],[.08,.26,.08,-.09,.13,0,1,'leg',0],[.08,.26,.08,.09,.13,0,1,'leg',1]]},
  cat:{sp:1.3,coat:[['#d8863a','#f2dcc0'],['#2a2826','#2a2826'],['#8a8a88','#e8e6e2'],['#e8e2d4','#b08a5a']],box:[[.26,.26,.62,0,.38,0,0],[.28,.26,.24,0,.52,.4,0],[.12,.08,.06,0,.47,.53,1],[.07,.4,.07,0,.6,-.34,0],[.07,.1,.06,-.09,.69,.4,0],[.07,.1,.06,.09,.69,.4,0],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b],i)=>[.08,.28,.08,a*.08,.14,b*.22,1,'leg',i])]},
  boat:{sp:1.1,coat:[['#7d5a36','#a03a2c'],['#5a3c22','#3f6b8a'],['#b08a5a','#3f7a4a']],box:[[1.1,.16,2,0,.06,0,0],[.14,.42,2,-.55,.26,0,0],[.14,.42,2,.55,.26,0,0],[1.1,.42,.14,0,.26,1,0],[1.1,.42,.14,0,.26,-1,0],[.42,.6,.32,0,.6,-.25,1],[.34,.4,.34,0,1.08,-.25,'#c99873'],[.1,.1,1.5,-.75,.55,-.1,0,'oar',0],[.1,.1,1.5,.75,.55,-.1,0,'oar',1]]},
  cart:{sp:5,coat:[['#6d7073','#3a3a3c'],['#6d7073','#c99a3a'],['#6d7073','#3a3a3c']],box:[[.9,.12,1.1,0,.24,0,0],[.12,.5,1.1,-.42,.48,0,0],[.12,.5,1.1,.42,.48,0,0],[.9,.5,.12,0,.48,.5,0],[.9,.5,.12,0,.48,-.5,0],[.7,.26,.86,0,.5,0,1]]},
  bird:{sp:5,coat:[['#f4f4f0','#3a3f46'],['#3a3d42','#3a3d42']],box:[[.24,.2,.6,0,0,0,0],[.12,.1,.16,0,.02,.36,'#e0a030'],[.8,.06,.3,-.48,.05,0,0,'wing',-1],[.8,.06,.3,.48,.05,0,0,'wing',1],[.2,.05,.24,0,.02,-.4,1]]}};
const grazing=(e,x,z)=>{const y=e.y0;if(Math.abs(G.ht(x,z)-y)>0||G.wet(x,z))return-1;const i=x+P+DX*(z+P)+LAYER*(y+YB),a=G.vox[i],b=G.vox[i+LAYER];return a&&!walkable(a)||b||REG[a].name.endsWith('fence_gate')||x<=e.b[0]||x>=e.b[2]||z<=e.b[1]||z>=e.b[3]?-1:y};
const afloat=(x,z)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(!G.wet(x+a,z+b)||G.ht(x+a,z+b)!==G.ht(x,z)||G.get(x+a,G.ht(x,z),z+b)&&REG[G.get(x+a,G.ht(x,z),z+b)].kind!=='lily_pad'||G.get(x+a,G.ht(x,z)+1,z+b))return-1;const v=G.get(x,G.ht(x,z)-1,z);return v&&REG[v].name==='water'?G.ht(x,z)-.1:-1};
function railRun(it){ // where the carts of one line go: the cells of the track, in order, with their heights
  const o=G.ids.get('i'+it.id);if(o===undefined)return null;const l=blocksOf('i'+it.id).filter(i=>REG[G.vox[i]].kind==='rail'),at=new Map(l.map(i=>[(i%DX-P)+','+(Math.floor(i/DX)%DZ-P),Math.floor(i/LAYER)-YB]));if(at.size<10)return null;
  const ends=k=>{const[x,z]=num(k);return DV.map(([a,b])=>(x+a)+','+(z+b)).filter(n=>at.has(n)&&Math.abs(at.get(n)-at.get(k))<2)};let first=[...at.keys()].find(k=>ends(k).length===1);const loop=!first;first=first||at.keys().next().value;
  const seen=new Set([first]),run=[first];for(let k=first;;){const n=ends(k).find(n=>!seen.has(n));if(!n)break;seen.add(n);run.push(n);k=n}return run.length<10?null:{loop,run:run.map(k=>{const[x,z]=num(k);return[x,at.get(k),z]})};
}
function gatherLife(){
  const before=new Map(zoo.list.map(f=>[f.id,f])),count={};zoo.list=[];if(!G)return;const add=(k,e)=>{const id=k+'|'+(e.b||e.tid||'')+'|'+(count[k+(e.b||e.tid||'')]=(count[k+(e.b||e.tid||'')]||0)+1),was=before.get(id);if(was&&(e.walk==='pen'||e.walk==='street'||e.walk==='boat')&&(e.walk==='pen'?grazing(e,was.x,was.z):e.walk==='boat'?afloat(was.x,was.z):footing(was.x,was.z))>-1){Object.assign(was,{b:e.b,y0:e.y0});zoo.list.push(was);return}if(was&&e.walk==='rail')e.s=Math.min(was.s,e.track.run.length-2);zoo.list.push({id,k,x:0,z:0,px:0,pz:0,y:0,d:0,u:1,wait:Math.random()*2,a:Math.random()*6,n:zoo.list.length,coat:BEASTS[k].coat[(zoo.list.length*7+3)%BEASTS[k].coat.length],...e})};
  for(const it of town.items){ // pens and coops
    if(it.k==='pen'&&zoo.list.length<90){const A=[4,6,9][it.s],C0=[3,4,6][it.s],[w,d]=it.r&1?[C0,A]:[A,C0],b=[it.x-w,it.z-d,it.x+w,it.z+d],y0=G.standAt(it.x,it.z),kind=['cow','sheep','pig','hen'][Math.floor(rnd(it.x,1,it.z,600)*4)],l=[];if((it.age||0)>2)continue;for(let x=b[0]+1;x<b[2];x++)for(let z=b[1]+1;z<b[3];z++)if(grazing({b,y0},x,z)>=0)l.push([x,z]);
      const n=Math.min([3,5,9][it.s],l.length>>2);for(let i=0;i<n;i++){const[x,z]=l[Math.floor((i+.5)/n*l.length)];add(kind,{x,z,px:x,pz:z,y:y0,b,y0,walk:'pen'})}}
    if(it.k==='coop')for(let i=0;i<=it.s;i++){const w=[1,2,3][it.s],[a,b]=it.r===0?[1,0]:it.r===1?[0,1]:it.r===2?[-1,0]:[0,-1],e=(i-it.s/2)*1.7;add('hen',{x:it.x+a*e,z:it.z+b*e,px:it.x+a*e,pz:it.z+b*e,y:G.standAt(it.x,it.z)*0+(blocksOf('i'+it.id).reduce((m,i)=>REG[G.vox[i]].kind==='hopper'?Math.max(m,Math.floor(i/LAYER)-YB+1):m,0)),walk:'sit'})}
  }
  let lines=0;for(const it of town.items)if((it.k==='rails'||it.k==='coaster')&&lines<8){const r=railRun(it);if(!r)continue;lines++;const n=it.k==='coaster'?3:r.run.length>90?2:1;for(let i=0;i<n;i++)add('cart',{tid:it.id,track:r,s:(it.k==='coaster'?i*1.3:i*r.run.length/2)+1,back:1,walk:'rail',fast:it.k==='coaster'?1.5:1})}
  // boats, where the water is wide enough
  const sea=[];for(const[k,t]of town.paths)if(t===4){const[x,z]=num(k);if((x*5+z*11)%47===0&&afloat(x,z)>-1&&afloat(x+2,z)>-1&&afloat(x,z+2)>-1&&afloat(x-2,z-2)>-1)sea.push([x,z])}
  for(let i=0,n=Math.min(6,Math.ceil(sea.length/14));i<n&&sea.length>2;i++){const[x,z]=sea[Math.floor((i+.5)/n*sea.length)];add('boat',{x,z,px:x,pz:z,y:afloat(x,z),walk:'boat'})}
  if(town.cells.size>5){ // cats, and birds overhead
    const l=[];for(const k of town.paths.keys()){const[x,z]=num(k);if((x*3+z*17)%61===0&&footing(x,z)>=0)l.push([x,z])}for(let i=0,n=Math.min(5,l.length>>1);i<n;i++){const[x,z]=l[Math.floor((i+.3)/n*l.length)];add('cat',{x,z,px:x,pz:z,y:G.ht(x,z),walk:'street'})}
    let x=0,z=0,n=0,top=0;for(const q of G.byKey.values()){x+=q.X;z+=q.Z;n++;top=Math.max(top,q.Y+q.H)}const R=Math.min(70,14+Math.sqrt(n)*3);for(let i=0;i<7;i++)add('bird',{cx:x/n+rnd(i,1,3,601)*8,cz:z/n+rnd(i,2,3,601)*8,R:R*(.5+rnd(i,3,3,601)*.7),h:top+9+rnd(i,4,3,601)*9,ph:i*.22+(i>3?3:0),walk:'sky',coat:BEASTS.bird.coat[i>3?1:0]});
  }
}
const ZM=new THREE.Matrix4(),ZR=new THREE.Matrix4(),ZT=new THREE.Matrix4(),ZS=new THREE.Vector3(),ZC=new THREE.Color(),ZE=new THREE.Euler();
function wildlife(t){
  const out=motion&&!!G&&zoo.list.length>0;zoo.m.visible=out;if(!out)return;const dt=Math.min(.1,Math.max(0,t-zoo.t)),dark=hour<5.6||hour>20.4;zoo.t=t;let n=0;
  for(const f of zoo.list){
    const K=BEASTS[f.k];let x,y,z,tilt=0,go=0;
    if(f.walk==='sky'){if(dark)continue;const a=f.ph+t*K.sp/f.R;x=f.cx+Math.cos(a)*f.R;z=f.cz+Math.sin(a)*f.R;y=f.h+Math.sin(t*.5+f.ph*3)*1.5;f.a=-a;}
    else if(f.walk==='rail'){const r=f.track.run,N=r.length,q0=r[Math.max(0,Math.min(N-1,Math.floor(f.s)))];if(f.wait>0&&!f.track.loop)f.wait-=dt;else f.s+=dt*K.sp*f.fast*f.back;if(f.track.loop)f.s=(f.s+N)%N;else if(f.s>N-1.01||f.s<0){f.s=Math.max(0,Math.min(N-1.01,f.s));f.back=-f.back;f.wait=3}
      const i=Math.floor(f.s),e=f.s-i,p0=r[i],p1=r[(i+1)%N]||p0;x=p0[0]+(p1[0]-p0[0])*e;z=p0[2]+(p1[2]-p0[2])*e;const gone=G.get(...p0);if(!gone||REG[gone].kind!=='rail')continue;const h=k=>{const v=G.get(...k);return k[1]+(v&&REG[v].p.shape?.startsWith('asc')?.5:0)};y=h(p0)+(h(p1)-h(p0))*e+.02;if(p0!==p1)f.a+=Math.atan2(Math.sin(Math.atan2(p1[0]-p0[0],p1[2]-p0[2])-f.a),Math.cos(Math.atan2(p1[0]-p0[0],p1[2]-p0[2])-f.a))*Math.min(1,dt*12);tilt=-Math.atan2(h(p1)-h(p0),1)}
    else if(f.walk==='sit'){x=f.x;z=f.z;y=f.y;f.a+=Math.sin(t*.7+f.n)*dt*.8;go=0}
    else{
      const step=f.walk==='pen'?(X,Z)=>grazing(f,X,Z):f.walk==='boat'?afloat:footing;
      if(f.wait>0)f.wait-=dt;else{f.u+=dt*K.sp;if(f.u>=1){f.px=f.x;f.pz=f.z;f.u=0;const ok=e=>{const[a,b]=DV[e],y=step(f.x+a,f.z+b);return y>=0||f.walk==='boat'&&y>-1&&y!==-1?Math.abs(y-f.y)<1.6&&!zoo.list.some(o=>o!==f&&o.walk===f.walk&&Math.abs(o.x-f.x-a)+Math.abs(o.z-f.z-b)<(f.walk==='boat'?4:1)):false},r=Math.random(),l=r<.12?[(f.d+1)&3,f.d,(f.d+3)&3,(f.d+2)&3]:r<.24?[(f.d+3)&3,f.d,(f.d+1)&3,(f.d+2)&3]:[f.d,(f.d+1)&3,(f.d+3)&3,(f.d+2)&3],e=l.find(ok);
          if(e===undefined||f.walk!=='boat'&&(Math.random()<.3||dark&&f.walk==='pen')){f.u=1;f.wait=1+Math.random()*(dark?9:4)}else{f.d=e;f.x+=DV[e][0];f.z+=DV[e][1]}}}
      const u=Math.min(1,f.u),y1=step(f.x,f.z);x=f.px+(f.x-f.px)*u;z=f.pz+(f.z-f.pz)*u;if(y1>-1)f.y+=(y1-f.y)*Math.min(1,dt*12);y=f.y+(f.walk==='boat'?Math.sin(t*1.4+f.n)*.04:0);const want=Math.atan2(DV[f.d][0],DV[f.d][1]);f.a+=Math.atan2(Math.sin(want-f.a),Math.cos(want-f.a))*Math.min(1,dt*(f.walk==='boat'?1.6:6));go=f.wait>0||f.u>=1?0:1;
    }
    if(y>=cutY||n+K.box.length>LIFE)continue;ZR.makeRotationFromEuler(ZE.set(tilt,f.a,0,'YXZ'));ZT.makeTranslation(x+.5-HALF,y,z+.5-HALF).multiply(ZR);
    for(const[w,h,d,bx,by,bz,c,does,i]of K.box){let rx=0,rz=0,oy=0;if(does==='leg')rx=go*Math.sin(t*9*K.sp**.5+(i===0||i===3?0:3.14))*.5;else if(does==='wing')rz=i*Math.sin(t*7+f.ph*9)*.5;else if(does==='oar')rx=go*Math.sin(t*2.4)*.35;
      if(rx||rz){ZM.makeRotationFromEuler(ZE.set(rx,0,rz,'YXZ'));ZM.setPosition(bx,by+oy,bz)}else ZM.makeTranslation(bx,by,bz);ZM.scale(ZS.set(w,h,d));ZM.premultiply(ZT);zoo.m.setMatrixAt(n,ZM);zoo.m.setColorAt(n,ZC.set(typeof c==='string'?c:f.coat[c]));n++}
  }
  zoo.m.count=n;zoo.m.instanceMatrix.needsUpdate=true;if(zoo.m.instanceColor)zoo.m.instanceColor.needsUpdate=true;
}
/* ---------- 26. A building as a line of text ---------- */
// what hangs on a house and goes along with a copy: awnings, ivy, banners, lanterns, and pieces on its roof
function hangers(l,m){
  const keys=new Map(l.map(r=>[r.key,r])),{S,H}=l[0],x0=Math.min(...l.map(r=>r.X)),y0=Math.min(...l.map(r=>r.Y)),z0=Math.min(...l.map(r=>r.Z)),out=[];
  for(const i of town.items){if(i.pts||out.length>60)continue;
    if(i.t==='canopy'&&i.k&&keys.has(i.k)){const r=keys.get(i.k);out.push({t:'c',c:[r.x-m[0],r.y-m[1],r.z-m[2]],d:i.d,v:i.v,s:i.s,h:i.th||0,a:i.age||0})}
    else if(i.t==='deco'&&!i.g&&Number.isInteger(i.x)){let on;if(i.wall!==undefined){const[a,b]=DV[i.wall];on=G.cellAt(i.x-a,i.y,i.z-b)}else on=G.cellAt(i.x,i.y-1,i.z);const e=on&&G.ents[on];if(e&&keys.has(e.key))out.push({t:'d',k:i.k,p:[i.x-x0,i.y-y0,i.z-z0],w:i.wall??-1,s:i.s,r:i.r||0,h:i.th||0,a:i.age||0})}}
  return out;
}
const turnHangers=(l,d,S)=>l.map(i=>i.t==='c'?{...i,c:[d-1-i.c[2],i.c[1],i.c[0]],d:(i.d+1)&3}:{...i,p:[d*S-1-i.p[2],i.p[1],i.p[0]],r:(i.r+1)&3,w:i.w<0?-1:(i.w+1)&3});
function hang(l,g,t){ // puts them on a copy that has just been placed
  for(const i of l||[]){const it=i.t==='c'?{t:'canopy',k:`${g.l}:${g.x+i.c[0]},${g.y+i.c[1]},${g.z+i.c[2]}`,d:i.d,v:i.v,s:i.s,th:i.h}:{t:'deco',k:i.k,x:t.X+i.p[0],y:t.Y+i.p[1],z:t.Z+i.p[2],s:i.s,r:i.r,th:i.h,...(i.w<0?{}:{wall:i.w})};
    if(i.t==='c'){const b=boxOf(town.lats[g.l],g.x+i.c[0],g.y+i.c[1],g.z+i.c[2]);it.doors=[];it.x=b.X+(i.d===1?b.S:i.d===3?-1:0);it.z=b.Z+(i.d===2?b.S:i.d===0?-1:0)}if(i.a)it.age=i.a;it.id=nid++;town.items.push(it)}
}
const B64=u=>btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),UN64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const squeeze=async(u,S)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
async function clipCode(){ // "Gablewick building; " and then the rooms, trades, ages and own styles, packed small
  const own=[],num=c=>{if(!STYLES[c].mine)return c;let i=own.findIndex(o=>o[0]===c);if(i<0)i=own.push([c,STYLES[c].mine])-1;return-1-i},cells=clip.cells.map(([x,y,z,c,j,a,r,f])=>[x,y,z,num(c),j?JOBKEYS.indexOf(j)+1:0,a||0,r||0,f||0].reduceRight((l,v)=>l.length||v?[v,...l]:l,[]));
  return'GW1.'+B64(await squeeze(new TextEncoder().encode(JSON.stringify([clip.s,cells,own.map(o=>o[1]),clip.items||[],...(clip.edits?.length?[clip.edits]:[])])),new CompressionStream('deflate-raw')));
}
async function readClip(text){ // checks every part, because the text can come from anywhere
  const m=/GW1\.([A-Za-z0-9_-]{8,60000})/.exec(text.replace(/\s+/g,''));if(!m)throw{message:'That is not a building code. It starts with GW1.'};
  const bad={message:'Part of this code is missing. Copy all of it and try again.'};let j;try{const raw=await squeeze(UN64(m[1]),new DecompressionStream('deflate-raw'));if(raw.length>4e5)throw 0;j=JSON.parse(new TextDecoder().decode(raw))}catch{throw bad}
  const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;if(!Array.isArray(j)||!int(j[0],0,2)||!Array.isArray(j[1])||!j[1].length||j[1].length>900)throw bad;
  const own=(Array.isArray(j[2])?j[2].slice(0,20):[]).map(d=>addOwn(d)),cells=[],seen=new Set();if(own.some(Boolean))keepOwn();
  for(const c of j[1]){if(!Array.isArray(c))throw bad;const[x=0,y=0,z=0,k=0,t=0,a=0,r=0,f=0]=c;if(![x,y,z].every(v=>int(v,0,60))||!int(k,-20,9999)||!int(t,0,JOBKEYS.length)||!int(a,0,3))throw bad;const st=k<0?own[-1-k]||1:STYLES[k]&&k<OWN0?k:1,key=x+','+y+','+z;if(seen.has(key))continue;seen.add(key);cells.push([x,y,z,st,t?JOBKEYS[t-1]:'',a,r&&goodRoom(r)?r:'',f&&goodForm(f)?f:''])}
  const known=new Set(ALLDECOR.map(d=>d[0])),items=(Array.isArray(j[3])?j[3].slice(0,60):[]).filter(i=>i&&int(i.s,0,2)&&int(i.h,0,THEMES.length-1)&&int(i.a??0,0,3)&&(i.t==='c'?Array.isArray(i.c)&&seen.has(i.c.join())&&int(i.d,0,3)&&int(i.v,0,6):i.t==='d'&&known.has(i.k)&&Array.isArray(i.p)&&i.p.length===3&&i.p.every(v=>int(v,-3,600))&&int(i.r,0,3)&&int(i.w,-1,3)));
  const edits=(Array.isArray(j[4])?j[4].slice(0,800):[]).filter(e=>Array.isArray(e)&&int(e[0],-20,600)&&int(e[1],-20,100)&&int(e[2],-20,600)&&goodKey(e[3]));
  return{s:j[0],cells,items,edits};
}
function shareBox(paste,ready){$('sharecode').value='';$('sharemsg').textContent='';$('sharetitle').textContent=paste?'Paste a building':'Share this building';$('sharesay').textContent=paste?'Paste the code of a building here. Then click the ground to place it.':'Send this code to a friend, or keep it. It holds the rooms, furniture, shops, age, awnings, blocks set by hand and your own styles.';$('sharecopy').hidden=paste;$('shareplace').hidden=!paste;$('sharedlg').showModal();
  if(paste)$('sharecode').focus();else(ready?Promise.resolve(ready):clipCode()).then(c=>{$('sharecode').value=c;$('sharecode').select()}).catch(()=>$('sharemsg').textContent='This building could not be packed.')}
$('sharecopy').onclick=async()=>{$('sharecode').select();try{await navigator.clipboard.writeText($('sharecode').value);$('sharemsg').textContent='Copied.'}catch{$('sharemsg').textContent='Press Ctrl+C to copy the code.'}};
$('shareplace').onclick=async()=>{try{clip=await readClip($('sharecode').value);setSize(clip.s);measure();$('sharedlg').close();setTool('copy');notice('Click the ground to place it. R turns it.')}catch(e){$('sharemsg').textContent=e.message||'That code could not be read.'}};
$('shareclose').onclick=()=>$('sharedlg').close();
/* ---------- 27. One block at a time ---------- */
let inHandNow='stone_bricks'; // the block that is placed next
const FACES=['south','west','north','east'], spotKey=b=>b.join(',');
const editBlock=h=>h&&(h.p||h.b);
function blockPlan(h,how=variant.block){ // what a click would do: {at: [[place, block], …]} or why not
  const b=editBlock(h);if(!b)return null;const id=G.get(...b),old=REG[id];
  if(how==='take')return{box:b};
  if(how==='remove'){if(!id)return{box:b,why:'This is the bottom of the map. Dig with Terrain.'};return{box:b,at:[[b,'air'],...half(b,old).map(p=>[p,'air'])]}}
  const n=inHandNow,k=kindOf(n),ax=h.ax??1,sg=h.sgn??1,side=ax!==1,into=how==='change'&&!!(id||b[1]<0),p=into?b:b.map((v,i)=>v+(i===ax?sg:0));
  if(p[0]<0||p[2]<0||p[0]>=WS||p[2]>=WS||p[1]>=TOP+27||p[1]<-YB+1)return{box:p,why:'That is off the map.'};
  const there=REG[G.get(...p)];if(!into&&there.kind!=='air'&&there.kind!=='water')return{box:p,why:'There is something there already.'};
  const top=ax===1?sg<0:h.h[1]-Math.floor(h.h[1])>.5,wallD=side?(ax===0?(sg>0?1:3):(sg>0?2:0)):-1,d=wallD>=0&&['ladder','trapdoor','rod'].includes(k)?wallD:(turn+2)&3;
  let key=newKey(n,{d,wall:wallD>=0,top:k==='lantern'||k==='rod'?ax===1&&sg<0:top,axis:'xyz'[ax]});
  if(into&&old.kind===k&&k!=='cube')key=flatKey(n+(Object.keys(old.p).length?'['+Object.entries(old.p).map(e=>e.join('=')).join(',')+']':''));
  const at=[[p,key]],free=q=>{const o=REG[G.get(...q)].kind;return o==='air'||o==='water'||o===k};
  if(into)for(const q of half(p,old))if(old.kind!==k)at.push([q,'air']);
  if(k==='door'){const o=openKey(key),low=o.p.half!=='upper',q=[p[0],p[1]+(low?1:-1),p[2]];if(!free(q))return{box:p,why:'A door needs two blocks of room.'};at.push([q,low?key.replace('half=lower','half=upper'):key.replace('half=upper','half=lower')])}
  if(k==='bed'){const o=openKey(key),f=DIRN.indexOf(o.p.facing),s=o.p.part==='foot'?1:-1,q=[p[0]+DV[f][0]*s,p[1],p[2]+DV[f][1]*s];if(!free(q))return{box:p,why:'A bed needs two blocks of room.'};at.push([q,s>0?key.replace('part=foot','part=head'):key.replace('part=head','part=foot')])}
  if(/^(sand|gravel)$/.test(n)&&!G.get(p[0],p[1]-1,p[2])&&p[1]>0)return{box:p,why:'It would fall down there.'};
  return{box:p,at};
}
function half(b,o){ // the other half of a door, a bed or a tall plant
  if(o.kind==='door')return[[b[0],b[1]+(o.p.half==='lower'?1:-1),b[2]]].filter(q=>REG[G.get(...q)].kind==='door');
  if(o.kind==='bed'){const f=DIRN.indexOf(o.p.facing),s=o.p.part==='foot'?1:-1;return[[b[0]+DV[f][0]*s,b[1],b[2]+DV[f][1]*s]].filter(q=>REG[G.get(...q)].kind==='bed')}return[];
}
function blockAct(h,how){
  const t=blockPlan(h,how);if(!t)return;if(t.why){notice(t.why);return}
  if(how==='take'||!t.at){const id=G.get(...t.box),n=id?REG[id].name:'grass_block';if(!SHELF.has(n)){notice(`${nice(n)} can’t be placed by hand.`);return}inHandNow=n;variant.block='add';strip();ui();notice(`${nice(n)} is in your hand.`);return}
  if(town.edits.size+t.at.length>EDITMAX){notice('That is as many blocks as can be set by hand in one town.');return}
  mark();const clears=t.at.every(e=>e[1]==='air');
  if(clears){ // a block that was added goes for good; one that belongs to a house leaves a hole
    const had=t.at.filter(e=>town.edits.has(spotKey(e[0])));for(const e of had)town.edits.delete(spotKey(e[0]));if(had.length)rebuild();const left=t.at.filter(e=>G.get(...e[0]));for(const e of left)town.edits.set(spotKey(e[0]),'air');if(left.length||!had.length)rebuild();dropLoose();plop(false);return}
  for(const[p,k]of t.at)town.edits.set(spotKey(p),k);rebuild();
  if(t.at.some(([p,k])=>k!=='air'&&!G.get(...p))){load(undo.pop());rebuild();const k=kindOf(inHandNow);notice(k==='plant'?'Flowers need grass under them.':k==='ladder'?'A ladder needs a full block behind it.':k==='lantern'?'A lantern needs something to hang from or stand on.':'That needs something to hold it.');return}
  plop(true);
}
// what was set by hand on a house goes when the house goes
function dropEdits(o){if(o===undefined)return;for(const k of[...town.edits.keys()]){const[x,y,z]=k.split(',').map(Number);if(G.own[G.ix(x,y,z)]===o)town.edits.delete(k)}}
const dropLoose=()=>{for(const[k,v]of town.edits)if(v!=='air'&&!G.get(...k.split(',').map(Number)))town.edits.delete(k)}; // what fell because its hold was taken away
const handSet=h=>{const b=editBlock(h),v=b&&town.edits.get(spotKey(b));return!!v&&v!=='air'};
const tileCanvas=(n,px=32)=>{const c=document.createElement('canvas');c.width=c.height=16;c.style.width=c.style.height=px+'px';const id=keyId(newKey(n)),f=boxes(id)[0];c.getContext('2d').drawImage(tileOf(f?.[6]??tileFor(REG[id],2)),0,0);return c};
let shelfNow=0;
function drawShelf(){
  const f=$('blkfind').value.trim().toLowerCase(),l=f?SHELVES.flatMap(s=>s[1]).filter((n,i,a)=>nice(n).toLowerCase().includes(f)&&a.indexOf(n)===i):SHELVES[shelfNow][1];
  $('blkshelves').innerHTML=SHELVES.map((s,i)=>`<button role="radio" aria-checked="${!f&&i===shelfNow}" data-i="${i}">${s[0]}</button>`).join('');
  $('blkgrid').replaceChildren(...l.map(n=>{const b=document.createElement('button'),s=document.createElement('span');b.type='button';b.title=nice(n);b.setAttribute('role','radio');b.setAttribute('aria-checked',n===inHandNow);s.textContent=nice(n);b.append(tileCanvas(n),s);b.onclick=()=>{inHandNow=n;$('blkdlg').close();if(variant.block==='remove'||variant.block==='take')variant.block='add';strip();ui();store()};return b}));
  $('blknone').hidden=!!l.length;
}
$('blkshelves').onclick=e=>{const b=e.target.closest('button');if(b){shelfNow=+b.dataset.i;$('blkfind').value='';drawShelf()}};$('blkfind').oninput=drawShelf;$('blkclose').onclick=()=>$('blkdlg').close();
function openShelf(){$('blkfind').value='';shelfNow=Math.max(0,SHELVES.findIndex(s=>s[1].includes(inHandNow)));drawShelf();$('blkdlg').showModal()}
function blockStrip(s){const b=document.createElement('button');b.className='pick inhand';b.id='blkpick';b.append(tileCanvas(inHandNow,28),nice(inHandNow));s.prepend(b)}
/* ---------- 28. The room planner ---------- */
let rp=null; // the room that is open
const stairKey=(w,f)=>newKey(w+'_stairs',{d:f}), withLook=l=>({wood:'spruce',fence:'spruce_fence',rug:'red',bed:'red',top:'dark_oak_slab',stone:'bricks',box:'barrel',plant:'potted_poppy',...l});
// furniture as seen from above with its back to the north: [x, z, height, block]
const CATALOGUE=[
  ['bed','Bed',l=>[[0,0,1,`${l.bed}_bed[facing=north,part=head]`],[0,1,1,`${l.bed}_bed[facing=north,part=foot]`]]],
  ['double','Double bed',l=>[0,1].flatMap(x=>[[x,0,1,`${l.bed}_bed[facing=north,part=head]`],[x,1,1,`${l.bed}_bed[facing=north,part=foot]`]])],
  ['chair','Chair',l=>[[0,0,1,stairKey(l.wood,0)]]],['sofa','Sofa',l=>[[0,0,1,stairKey(l.wood,0)],[1,0,1,stairKey(l.wood,0)]]],
  ['table','Table',l=>[[0,0,1,newKey(l.fence)],[0,0,2,l.rug+'_carpet']]],['long','Long table',l=>[0,1].flatMap(x=>[[x,0,1,newKey(l.fence)],[x,0,2,l.rug+'_carpet']])],
  ['counter','Counter',l=>[[0,0,1,newKey(l.top,{top:true})]]],['desk','Desk',l=>[[0,0,1,newKey(l.top,{top:true})],[1,0,1,newKey(l.top,{top:true})],[1,0,2,'lantern[hanging=false]']]],
  ['shelf','Bookshelf',()=>[[0,0,1,'bookshelf'],[0,0,2,'bookshelf']]],['lowshelf','Low bookshelf',()=>[[0,0,1,'bookshelf']]],
  ['chest','Chest',()=>[[0,0,1,newKey('chest',{d:2})]]],['ender','Ender chest',()=>[[0,0,1,newKey('ender_chest',{d:2})]]],['barrel','Barrel',()=>[[0,0,1,newKey('barrel')]]],['barrels','Two barrels',()=>[[0,0,1,newKey('barrel')],[0,0,2,newKey('barrel')]]],
  ['furnace','Furnace',()=>[[0,0,1,newKey('furnace',{d:2})]]],['smoker','Smoker',()=>[[0,0,1,newKey('smoker',{d:2})]]],['blast','Blast furnace',()=>[[0,0,1,newKey('blast_furnace',{d:2})]]],['craft','Crafting table',()=>[[0,0,1,'crafting_table']]],
  ['smith','Smithing table',()=>[[0,0,1,'smithing_table']]],['anvil','Anvil',()=>[[0,0,1,newKey('anvil',{d:1})]]],['grind','Grindstone',()=>[[0,0,1,newKey('grindstone',{d:2})]]],['cut','Stonecutter',()=>[[0,0,1,newKey('stonecutter',{d:2})]]],
  ['loom','Loom',()=>[[0,0,1,newKey('loom',{d:2})]]],['map','Cartography table',()=>[[0,0,1,'cartography_table']]],['fletch','Fletching table',()=>[[0,0,1,'fletching_table']]],['lectern','Lectern',()=>[[0,0,1,newKey('lectern',{d:2})]]],
  ['brew','Brewing stand',()=>[[0,0,1,newKey('brewing_stand')]],1],['enchant','Enchanting table',()=>[[0,0,1,'enchanting_table']]],['cauldron','Cauldron',()=>[[0,0,1,'cauldron']]],['compost','Composter',()=>[[0,0,1,newKey('composter')]]],
  ['jukebox','Jukebox',()=>[[0,0,1,'jukebox']]],['fire','Campfire',()=>[[0,0,1,newKey('campfire',{d:2})]]],['hay','Hay bale',()=>[[0,0,1,newKey('hay_block')]]],
  ['lamp','Lantern',()=>[[0,0,1,'lantern[hanging=false]']],1],['plant','Plant',l=>[[0,0,1,l.plant]],1],['rug','Carpet',l=>[[0,0,1,l.rug+'_carpet']]],['bigrug','Big carpet',l=>[0,1,2,3].map(i=>[i&1,i>>1,1,l.rug+'_carpet'])]];
const spin=(l,n)=>{for(let i=0;i<(n&3);i++)l=l.map(([a,b,r,k])=>[-b,a,r,turnKey(k)]);return l};
function readRoom(){ // what stands in the room apart from its furniture, and the furniture as pieces
  const q=rp.q=G.byKey.get(rp.key),spec=roomSpec(town.rooms.get(rp.key));rp.kind=spec?.k||'';rp.stuck=new Set(q.stuck);rp.look=withLook(q.look);
  const furn=new Set();for(let n=0;n<q.furn.length;n+=4)furn.add(q.furn[n]+','+q.furn[n+1]+','+q.furn[n+2]);rp.solid=new Map();
  for(let i=0;i<q.S;i++)for(let k=0;k<q.S;k++)for(let r=1;r<q.H-1;r++){const id=G.get(q.X+i,q.Y+r,q.Z+k);if(id&&!furn.has(i+','+r+','+k))rp.solid.set(i+','+r+','+k,id)}
  rp.pieces=spec?.plan?JSON.parse(JSON.stringify(spec.plan)):roomPieces(q);rp.sel=null;rp.changed=false;
}
const cellsOf=(p,i=p[0],k=p[1])=>[...new Set(p[2].map(([a,b])=>(i+a)+','+(k+b)))];
const pieceAt=(i,k)=>rp.pieces.find(p=>cellsOf(p).includes(i+','+k));
function whyNot(p,i,k){ // why a piece cannot stand here
  const q=rp.q;for(const[a,b,r]of p[2]){const x=i+a,z=k+b;if(x<1||z<1||x>q.S-2||z>q.S-2)return'That does not fit between the walls.';if(rp.stuck.has(x+','+z))return'Keep the way to the doors and stairs free.';if(rp.solid.has(x+','+r+','+z))return'Something is in the way there.';if(!G.get(q.X+x,q.Y,q.Z+z))return'There is no floor there.';if(r>q.H-2)return'The room is not high enough.'}
  const mine=cellsOf(p,i,k);for(const o of rp.pieces)if(o!==p&&cellsOf(o).some(c=>mine.includes(c)))return'There is something there already.';return'';
}
const CARRY=/(_planks|_wool|bookshelf|crafting_table|smithing_table|cartography_table|fletching_table|_carpet|barrel|hay_block|quartz|concrete|bricks|loom|furnace|smoker|jukebox|_slab|copper|iron_block)$/;
function putPiece(p,i,k,small){ // small things may stand on top of others
  const under=small&&p[2].length===1&&pieceAt(i,k);if(under&&under!==p){const c=under[2].filter(([a,b])=>under[0]+a===i&&under[1]+b===k).sort((a,b)=>b[2]-a[2])[0],o=openKey(c[3]);if(c[2]+1<rp.q.H-1&&CARRY.test(o.n)&&!(o.p.type==='bottom')&&!rp.solid.has(i+','+(c[2]+1)+','+k)){under[2].push([i-under[0],k-under[1],c[2]+1,p[2][0][3]]);rp.pieces=rp.pieces.filter(e=>e!==p);rp.sel=under;rp.changed=true;return''}}
  const w=whyNot(p,i,k);if(w)return w;p[0]=i;p[1]=k;if(!rp.pieces.includes(p))rp.pieces.push(p);rp.sel=p;rp.changed=true;return'';
}
function topView(d,u,list,k0=1){ // draws blocks from above: [x, z, height, block number]
  const f=[];for(const[x,z,r,id]of list)for(const b of boxes(id))f.push([x,z,r+b[4]/16,b,id]);f.sort((a,b)=>a[2]-b[2]);
  for(const[x,z,t,b,id]of f){const i=b[6]??tileFor(REG[id],1),w=b[3]-b[0],h=b[5]-b[2];d.drawImage(tileOf(i),b[0]&15,b[2]&15,Math.max(1,Math.min(16-(b[0]&15),w)),Math.max(1,Math.min(16-(b[2]&15),h)),(x+b[0]/16)*u,(z+b[2]/16)*u,w/16*u,h/16*u);const s=Math.max(0,.5-(t-1)*.32)*k0;if(s>.02){d.fillStyle=`rgba(20,12,8,${s.toFixed(2)})`;d.fillRect((x+b[0]/16)*u,(z+b[2]/16)*u,w/16*u,h/16*u)}}
}
function drawRoom(){
  const q=rp.q,c=$('roomcv'),u=Math.floor(504/q.S),d=c.getContext('2d');c.width=c.height=u*q.S;d.imageSmoothingEnabled=false;d.fillStyle='#20130b';d.fillRect(0,0,c.width,c.height);rp.u=u;
  for(let i=0;i<q.S;i++)for(let k=0;k<q.S;k++){const id=G.get(q.X+i,q.Y,q.Z+k);if(id)topView(d,u,[[i,k,0,id]],.55)}
  const inner=(i,k)=>i>0&&k>0&&i<q.S-1&&k<q.S-1;for(const s of rp.stuck){const[i,k]=s.split(',').map(Number);if(!inner(i,k))continue;d.fillStyle='rgba(255,235,205,.28)';d.fillRect(i*u+3,k*u+3,u-6,u-6)}
  topView(d,u,[...rp.solid].map(([k,id])=>{const[i,r,z]=k.split(',').map(Number);return[i,z,r,id]}).filter(e=>e[2]<3||inner(e[0],e[1])&&REG[e[3]].kind!=='lantern'));
  for(const p of rp.pieces){const dx=p===rp.sel&&rp.drag?rp.drag.i-p[0]:0,dz=p===rp.sel&&rp.drag?rp.drag.k-p[1]:0;topView(d,u,p[2].map(([a,b,r,k])=>[p[0]+dx+a,p[1]+dz+b,r,keyId(k)]))}
  if(rp.sel){d.lineWidth=4;d.strokeStyle='#ffd27a';for(const e of cellsOf(rp.sel,rp.drag?.i,rp.drag?.k)){const[i,k]=e.split(',').map(Number);d.strokeRect(i*u+2,k*u+2,u-4,u-4)}}
  if(rp.add&&rp.over){const w=whyNot([0,0,rp.add.l],...rp.over),small=rp.add.small&&pieceAt(...rp.over);d.lineWidth=4;d.strokeStyle=w&&!small?'#ff6a4d':'#ffffff';for(const e of cellsOf([0,0,rp.add.l],...rp.over)){const[i,k]=e.split(',').map(Number);d.strokeRect(i*u+2,k*u+2,u-4,u-4)}}
  $('roomturn').disabled=!rp.sel&&!rp.add;$('roomdel').disabled=!rp.sel;
  const m=magicOf(rp.pieces);$('roommagic').hidden=m<0;if(m>=0)$('roommagic').textContent=m>=15?'The enchanting table reaches level 30.':`${m} of the 15 bookshelves that an enchanting table needs for level 30. They stand two blocks away, with nothing in between.`;
}
function saveRoom(){if(!rp.changed)return;const plan=rp.pieces.map(p=>[p[0],p[1],p[2]]);town.rooms.set(rp.key,roomText(rp.kind,plan));rp.changed=false;rp.dirty=true;rebuild()}
function showRoom(){
  const q=rp.q,by=(a,b,c)=>q.l+':'+(q.x+a)+','+(q.y+b)+','+(q.z+c);$('roomkinds').innerHTML=[['','Automatic'],...Object.entries(ROOMKINDS).map(([k,v])=>[k,v.n])].map(([k,n])=>`<button type="button" role="radio" aria-checked="${k===rp.kind}" data-v="${k}">${n}</button>`).join('');
  $('roomnav').querySelectorAll('button').forEach(b=>{const k=by(...b.dataset.to.split(',').map(Number)),r=G.byKey.get(k);b.disabled=!r||r.c!==q.c});
  let n=0;while(town.cells.get(by(0,-n-1,0))===q.c)n++;$('roomtitle').textContent=n?`Floor ${n+1}`:'Ground floor';
  $('roomitems').replaceChildren(...CATALOGUE.map(([k,name,f,small])=>{const b=document.createElement('button'),c=document.createElement('canvas'),s=document.createElement('span'),l=f(rp.look),w=Math.max(...l.map(e=>e[0]))+1,h=Math.max(...l.map(e=>e[1]))+1,m=Math.max(w,h),d=c.getContext('2d');c.width=c.height=64;d.imageSmoothingEnabled=false;topView(d,64/m,l.map(([a,z,r,q])=>[a+(m-w)/2,z+(m-h)/2,r,keyId(q)]));
    b.type='button';b.dataset.k=k;s.textContent=name;b.append(c,s);b.setAttribute('aria-pressed',rp.add?.k===k);b.onclick=()=>{rp.add=rp.add?.k===k?null:{k,small,l:f(rp.look)};rp.sel=null;rp.over=null;showRoom();roomSay(rp.add?`Click in the room to put it down. Turn it with R.`:'')};return b}));drawRoom();
}
const roomSay=t=>{$('roommsg').textContent=t||'Drag furniture to move it. Pale squares stay free, for doors and stairs.'};
function openRoom(q){
  if(!q?.furn&&!$('o-furn').checked){$('o-furn').checked=true;rebuild(true);q=G.byKey.get(q.key)}if(!q?.furn)return;
  rp={key:q.key,before:snap(),dirty:false,add:null};readRoom();showRoom();roomSay();$('roomdlg').showModal();
}
function closeRoom(keep){
  if(!rp)return;if(keep)saveRoom();if(rp.dirty){if(keep){undo.push(rp.before);redo=[];plop(true);store()}else{load(rp.before);quiet=true;rebuild();quiet=false}}const k=rp.key,was=rp.dirty;rp=null;$('roomdlg').close();if(keep&&was)pop(k);ui();
}
$('roomok').onclick=()=>closeRoom(true);$('roomno').onclick=()=>closeRoom(false);$('roomdlg').addEventListener('cancel',e=>{e.preventDefault();closeRoom(false)});
$('roomkinds').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;if(v)town.rooms.set(rp.key,v);else town.rooms.delete(rp.key);rp.dirty=true;rp.changed=false;rebuild();rp.add=null;readRoom();showRoom();roomSay(v==='enchanting'&&rp.q.S<7?'This room is too small for level 30. A medium or large one has space for the shelves.':'')};
$('roomnav').onclick=e=>{const b=e.target.closest('button');if(!b)return;saveRoom();const q=rp.q,[x,y,z]=b.dataset.to.split(',').map(Number);rp.key=q.l+':'+(q.x+x)+','+(q.y+y)+','+(q.z+z);rp.add=null;readRoom();showRoom();roomSay()};
function turnPiece(){
  if(rp.add){rp.add.l=spin(rp.add.l,1);drawRoom();return}const p=rp.sel;if(!p)return;const old=p[2];for(let n=1;n<4;n++){p[2]=spin(old,n);for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])if(!whyNot(p,p[0]+a,p[1]+b)){p[0]+=a;p[1]+=b;rp.changed=true;drawRoom();return}}p[2]=old;roomSay('There is no room to turn it here.');
}
$('roomturn').onclick=turnPiece;$('roomdel').onclick=()=>{if(!rp.sel)return;rp.pieces=rp.pieces.filter(p=>p!==rp.sel);rp.sel=null;rp.changed=true;drawRoom();roomSay()};
$('roomdlg').addEventListener('keydown',e=>{if(!rp)return;const k=e.key.toLowerCase(),step={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[k];if(k==='r')turnPiece();else if(k==='delete'||k==='backspace')$('roomdel').click();else if(step&&rp.sel&&document.activeElement===$('roomcv')){e.preventDefault();const w=putPiece(rp.sel,rp.sel[0]+step[0],rp.sel[1]+step[1]);if(w)roomSay(w);drawRoom()}});
{const c=$('roomcv'),cell=e=>{const b=c.getBoundingClientRect(),n=rp.q.S;return[Math.floor((e.clientX-b.left)/b.width*n),Math.floor((e.clientY-b.top)/b.height*n)]};
 c.onpointerdown=e=>{if(!rp)return;const[i,k]=cell(e),p=pieceAt(i,k);
   if(rp.add){const w=putPiece([i,k,rp.add.l.map(b=>[...b])],i,k,rp.add.small);roomSay(w);if(!w){rp.sel=null;plop(true)}drawRoom();return}
   if(p){rp.sel=p;c.setPointerCapture(e.pointerId);rp.drag={i:p[0],k:p[1],di:i-p[0],dk:k-p[1]}}else if(rp.sel){const w=putPiece(rp.sel,i,k,true);roomSay(w);if(!w)plop(true);else if(w.startsWith('That does not fit'))rp.sel=null}drawRoom()};
 c.onpointermove=e=>{if(!rp)return;const[i,k]=cell(e);if(rp.drag){rp.drag.i=i-rp.drag.di;rp.drag.k=k-rp.drag.dk;drawRoom()}else if(rp.add&&e.pointerType!=='touch'){rp.over=[i,k];drawRoom()}};
 c.onpointerup=()=>{if(!rp?.drag)return;const g=rp.drag,p=rp.sel;rp.drag=null;if(g.i!==p[0]||g.k!==p[1]){const small=p[2].length===1&&/^(lantern|potted_|brewing)/.test(p[2][0][3]),w=putPiece(p,g.i,g.k,small);roomSay(w);if(!w)plop(true)}drawRoom()};c.onpointercancel=()=>{if(rp){rp.drag=null;drawRoom()}};c.onpointerleave=()=>{if(rp&&!rp.drag){rp.over=null;drawRoom()}}}
/* ---------- 29. A library of your own buildings ---------- */
const LIBKEY='gablewick-library', LIBMAX=60;let library=[];
const goodEntry=e=>e&&typeof e.name==='string'&&typeof e.code==='string'&&/^GW1\.[\w-]{8,60000}$/.test(e.code)&&(e.pic===''||typeof e.pic==='string'&&/^data:image\/(webp|png|jpeg);base64,[\w+/=]+$/.test(e.pic)&&e.pic.length<9e4);
try{library=(JSON.parse(localStorage.getItem(LIBKEY))||[]).filter(goodEntry).slice(0,LIBMAX)}catch{}
const keepLibrary=()=>{try{localStorage.setItem(LIBKEY,JSON.stringify(library));return true}catch{return false}};
function voxPicture(v,W=208,H=156){ // a small drawing of a box of blocks, seen from above the south-east corner
  const {w,h,l,data}=v,c=document.createElement('canvas');c.width=W;c.height=H;const d=c.getContext('2d'),im=d.createImageData(W,H),dir=[-.6,-.52,-.61],n=Math.hypot(...dir),D=dir.map(e=>e/n),R0=[-D[2],0,D[0]],rn=Math.hypot(...R0),Rt=R0.map(e=>e/rn),Up=[Rt[1]*D[2]-Rt[2]*D[1],Rt[2]*D[0]-Rt[0]*D[2],Rt[0]*D[1]-Rt[1]*D[0]],dim=[w,h,l],mid=dim.map(e=>e/2),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  let mx=0,my=0;for(let i=0;i<8;i++){const p=[i&1?w:0,i&2?h:0,i&4?l:0].map((e,k)=>e-mid[k]);mx=Math.max(mx,Math.abs(dot(p,Rt)));my=Math.max(my,Math.abs(dot(p,Up)))}const s=Math.max(2*mx/(W-10),2*my/(H-10)),far=w+h+l,st=D.map(e=>e>0?1:-1),dt=D.map(e=>Math.abs(1/e));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=(x-W/2+.5)*s,b=(H/2-y-.5)*s,o=mid.map((m,i)=>m+Rt[i]*a+Up[i]*b-D[i]*far);let t0=0,t1=1e9;for(let i=0;i<3;i++){const p=(0-o[i])/D[i],q=(dim[i]-o[i])/D[i];t0=Math.max(t0,Math.min(p,q));t1=Math.min(t1,Math.max(p,q))}if(t0>=t1)continue;t0+=1e-5;
    const p=o.map((e,i)=>Math.floor(e+D[i]*t0)),tm=D.map((e,i)=>((e>0?p[i]+1:p[i])-o[i])/e);
    for(;p[0]>=0&&p[1]>=0&&p[2]>=0&&p[0]<w&&p[1]<h&&p[2]<l;){const id=data[p[0]+w*(p[2]+l*p[1])];
      if(id){let best=1e9,ax=1,box=null;for(const q of boxes(id)){let u=-1e9,v2=1e9,g=1;for(let i=0;i<3;i++){const e=(p[i]+q[i]/16-o[i])/D[i],f=(p[i]+q[i+3]/16-o[i])/D[i],m=Math.min(e,f);if(m>u){u=m;g=i}v2=Math.min(v2,Math.max(e,f))}if(u<=v2&&u<best&&u>0){best=u;ax=g;box=q}}
        if(box){const f=o.map((e,i)=>e+D[i]*best-p[i]).map(e=>Math.max(0,Math.min(15,Math.floor(e*16)))),t=TILES[box[6]??tileFor(REG[id],ax)],k=(ax===1?f[2]*16+f[0]:ax===0?(15-f[1])*16+f[2]:(15-f[1])*16+f[0])*4;if(t[k+3]>60){const m=[.72,1,.86][ax],j=(y*W+x)*4;for(let e=0;e<3;e++)im.data[j+e]=t[k+e]*m;im.data[j+3]=255;break}}}
      const i=tm[0]<tm[1]?(tm[0]<tm[2]?0:2):tm[1]<tm[2]?1:2;p[i]+=st[i];tm[i]+=dt[i]}}
  d.putImageData(im,0,0);return c.toDataURL('image/webp',.82);
}
function roughView(c){ // for a building that came as a code: its rooms as plain shapes
  const {S,H}=SIZES[c.s],w=c.w*S,h=c.h*H+1,l=c.d*S,data=new Uint16Array(w*h*l),has=new Set(c.cells.map(e=>e.slice(0,3).join()));for(const[x,y,z,s]of c.cells){const wall=keyId(newKey(STYLES[s].wall)),win=keyId('glass_pane'),r=roofPart(STYLES[s]),roof=keyId(newKey(blockOfPart(...r))),top=!has.has([x,y+1,z].join());
    for(let a=0;a<S;a++)for(let b=0;b<S;b++)for(let e=0;e<H+(top?1:0);e++)data[x*S+a+w*(z*S+b+l*(y*H+e))]=e===H?roof:e>1&&e<H-1&&((a&1)^(b&1))&&a!==b?keyId('light_blue_stained_glass'):wall}return{w,h,l,data};
}
const turned=c=>{const S=SIZES[c.s].S,n={...c,items:turnHangers(c.items||[],c.d,S),edits:(c.edits||[]).map(([x,y,z,k])=>[c.d*S-1-z,y,x,turnKey(k)]),cells:c.cells.map(([x,y,z,s,j,a,r,f])=>[c.d-1-z,y,x,s,j,a,r?turnRoom(r,S):'',f?turnForm(f):''])};n.w=c.d;n.d=c.w;return n};
const measured=c=>{const m=i=>1+Math.max(...c.cells.map(e=>e[i]));c.w=m(0);c.h=m(1);c.d=m(2);return c};
function drawLibrary(){
  $('libsave').hidden=!clip;if(clip&&!$('libname').value)$('libname').value=STYLES[clip.cells[0][3]].name+' house';$('libempty').hidden=!!library.length;$('libout').hidden=!library.length;
  $('libgrid').replaceChildren(...library.map(e=>{const card=document.createElement('div'),b=document.createElement('button'),n=document.createElement('input'),r=document.createElement('div'),code=document.createElement('button'),del=document.createElement('button');card.className='libcard';
    b.type='button';b.className='libpic';b.setAttribute('aria-label','Place '+e.name);if(e.pic){const i=new Image();i.src=e.pic;i.alt='';b.append(i)}b.onclick=async()=>{try{clip=await readClip(e.code);setSize(clip.s);measure();$('libdlg').close();setTool('copy');notice(`Click the ground to place “${e.name}”. R turns it.`)}catch{$('libmsg').textContent='This building could not be read.'}};
    n.type='text';n.maxLength=30;n.value=e.name;n.setAttribute('aria-label','Name');n.onchange=()=>{e.name=n.value.trim()||'Building';n.value=e.name;keepLibrary()};
    code.type=del.type='button';code.textContent='Share';del.textContent='Delete';code.onclick=()=>{$('libdlg').close();shareBox(false,e.code)};let sure=0;del.onclick=()=>{if(!sure){sure=1;del.textContent='Sure?';setTimeout(()=>{sure=0;del.textContent='Delete'},2500);return}library=library.filter(q=>q!==e);keepLibrary();drawLibrary()};r.className='librow';r.append(code,del);card.append(b,n,r);return card}));
}
function openLibrary(){$('libmsg').textContent='';$('libname').value='';drawLibrary();$('libdlg').showModal()}
$('libadd').onclick=async()=>{
  if(library.length>=LIBMAX){$('libmsg').textContent=`The library is full at ${LIBMAX} buildings. Delete one first.`;return}
  const now=clip,name=$('libname').value.trim().slice(0,30)||'Building';
  try{const code=await clipCode();if(library.some(e=>e.code===code)){$('libmsg').textContent='That building is in the library already.';return}const e={name,code,pic:voxPicture(now.view||roughView(now))};library.unshift(e);if(!keepLibrary()){library.shift();$('libmsg').textContent='There is no space left. Delete a building first.';return}$('libname').value='';$('libmsg').textContent=`“${e.name}” is in your library.`;drawLibrary()}catch(e){$('libmsg').textContent=e?.message||'This building could not be saved.'}};
$('libclose').onclick=()=>$('libdlg').close();
$('libout').onclick=()=>deliver('gablewick_library.json',JSON.stringify({gablewickLibrary:1,list:library})).then(()=>$('libmsg').textContent='Library saved to a file. Open brings it back, also in another copy of Gablewick.').catch(e=>$('libmsg').textContent=e.code==='declined'?'Save cancelled.':e.message||'Could not save.');
function readLibrary(j){ // a library file: what is new in it is added
  const l=(Array.isArray(j.list)?j.list:[]).filter(goodEntry),had=new Set(library.map(e=>e.code));let n=0;for(const e of l)if(!had.has(e.code)&&library.length<LIBMAX){library.push({name:e.name.slice(0,30),code:e.code,pic:e.pic});n++}keepLibrary();openLibrary();$('libmsg').textContent=n?`${n===1?'One building was':n+' buildings were'} added to your library.`:'There was nothing new in that file.'}
// new maps can use the library: some of their houses make way for buildings from it
let libClips=[];
async function readyLibrary(){libClips=[];if(!$('clib').checked||!library.length)return;for(const e of library)try{libClips.push(measured(await readClip(e.code)))}catch{}}
function useLibrary(){
  if(!libClips.length)return 0;const tied=JSON.stringify(town.items),seen=new Set(),houses=[];
  for(const k of town.cells.keys()){if(seen.has(k))continue;seen.add(k);const l=[k];for(let i=0;i<l.length;i++){const[a,x,y,z]=parseKey(l[i]);for(const[p,q,r]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const n=a+':'+(x+p)+','+(y+q)+','+(z+r);if(town.cells.has(n)&&!seen.has(n)){seen.add(n);l.push(n)}}}
    if(l.some(k=>tied.includes('"'+k)))continue;const b=l.map(k=>roomBox(town,k)),lat=town.lats[parseKey(k)[0]],Y=lat.oy+Math.min(...l.map(k=>parseKey(k)[2]))*SIZES[lat.s].H,box=[Math.min(...b.map(e=>e[0])),Math.min(...b.map(e=>e[1])),Math.max(...b.map(e=>e[2]))+1,Math.max(...b.map(e=>e[3]))+1];houses.push({l,box,Y,w:box[2]-box[0],d:box[3]-box[1],full:l.length*SIZES[lat.s].S**2})}
  houses.sort(()=>Math.random()-.5);const goal=Math.max(1,Math.ceil(houses.length*.35));let used=0;const forms=libClips.map(c=>{const o=[c];for(let i=0;i<3;i++)o.push(turned(o[i]));return o}),count=forms.map(()=>0);
  for(const h of houses){if(used>=goal)break;const fit=forms.map((o,i)=>({i,o:o.filter(c=>{const S=SIZES[c.s].S;return c.w*S<=h.w&&c.d*S<=h.d&&h.Y+c.h*SIZES[c.s].H<TOP-8})})).filter(e=>e.o.length).sort((a,b)=>count[a.i]-count[b.i]||SIZES[b.o[0].s].S*b.o[0].cells.length-SIZES[a.o[0].s].S*a.o[0].cells.length)[0];if(!fit)continue;
    for(const k of h.l){town.cells.delete(k);town.jobs.delete(k);town.age.delete(k);town.forms.delete(k)}const c=fit.o[Math.floor(Math.random()*fit.o.length)],S=SIZES[c.s].S;setDown(c,{X:h.box[0]+(h.w-c.w*S>>1),Y:h.Y,Z:h.box[1]+(h.d-c.d*S>>1)});count[fit.i]++;used++}
  return used;
}
/* ---------- 30. Natural land ---------- */
const NATR=[4,8,14];
function sow(x,z){ // one touch of the nature brush
  const r=NATR[size],v=variant.nature;let c=false;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const X=x+a,Z=z+b,d=Math.hypot(a,b);if(!onMap(X,Z)||d>r+.3-rnd(X>>1,8,Z>>1,630)*Math.min(3,r*.3))continue;if(wildOf(town,X,Z)===v)continue;const k=X+','+Z;town.wild.delete(k);if(wildOf(town,X,Z)!==v)town.wild.set(k,v);c=true}return c;
}
$('cland').innerHTML=['None',...WILDS.slice(1)].map((n,i)=>`<button type="button" role="radio" aria-checked="${!i}" data-v="${i}">${n}</button>`).join('');
$('cland').onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const o of $('cland').children)o.setAttribute('aria-checked',o===b)};
const landRound=r=>{const k=+picked('cland');town.land=k?{k,x:HALF,z:HALF,r:Math.min(HALF-6,r)}:null};
/* ---------- 31. Shapes ---------- */
function setForm(rooms,fn){for(const q of rooms){const f=copyForm(formOf(town.forms.get(q.key)));fn(f,q);const s=formText(f);if(s)town.forms.set(q.key,s);else town.forms.delete(q.key)}}
function shapeAct(h){
  const q0=h?.ent;if(!q0?.cell){notice('Click a house.');return}const v=variant.shape,up=(q,n=1)=>{const r=G.byKey.get(`${q.l}:${q.x},${q.y+n},${q.z}`);return r&&r.c===q.c?r:null};let top=q0;while(up(top))top=up(top);
  const tops=houseRooms(top).filter(r=>r.y===top.y&&r.up<=0),flatStyle=top.m.castle||top.m.flat,face=faceOf(q0,h.h);let l=tops,fn,check=null,say='';
  if(v==='round'){l=[];let b=q0;while(up(b,-1))b=up(b,-1);for(;b;b=up(b))l.push(b);if(!l.some(q=>[0,1,2,3].some(n=>!G.nb(q,n&1?1:3)&&!G.nb(q,n&2?2:0)))){notice('A round tower needs at least one free corner.');return}const on=!q0.f.round;fn=f=>{f.round=on};say=on?'Round. Click again for square corners.':'Square again.'}
  else if(v==='hip'||v==='turn'||v==='terrace'){
    if(top.up!==0){notice('Something stands on this roof.');return}if(v!=='terrace'&&(flatStyle||top.m.look==='japanese')){notice(flatStyle?'This style has a flat roof. Try another style, or a chimney.':'Japanese roofs are hipped already.');return}if(v==='terrace'&&flatStyle){notice('This roof is flat already.');return}
    if(v==='turn'){if(top.f.roof==='h'||top.f.roof==='f'){notice('Only a gabled roof can turn.');return}const r=tops.filter(q=>q.ridge);if(!r.length){notice('This roof runs along the house. Only the roof of a square house can turn.');return}l=r;const to=(top.ridge||r[0].ridge)==='x'?'z':'x';fn=f=>{f.roof=to}}
    else{const c=v==='hip'?'h':'f',on=top.f.roof!==c;fn=f=>{f.roof=on?c:''};say=on?(c==='h'?'Hipped roof. It follows the corner of an L-shaped house.':'A roof terrace. Click again for the old roof.'):'The old roof is back.'}}
  else if(v==='curved'||v==='halfhip'){
    if(top.up!==0){notice('Something stands on this roof.');return}if(flatStyle||top.m.look==='japanese'){notice(flatStyle?'This style has a flat roof. Try another style.':'Japanese roofs are curved already.');return}if(top.f.round||top.f.roof==='h'||top.f.roof==='f'){notice('Only a gabled roof can do that.');return}
    const c=v==='curved'?'c':'k',on=top.f.s!==c;if(on&&v==='halfhip'&&top.m.steep&&top.S){notice('This roof is too steep for that. Try a curved roof, or another style.');return}if(on&&v==='curved'&&top.m.steep){notice('This roof is steep already.');return}fn=f=>{f.s=on?c:''};say=on?(c==='c'?'A curved roof: gentle at the edge, steep at the top.':'The ends of the roof lean back now.'):'The old roof is back.'}
  else if(v==='turret'){
    if(top.up!==0){notice('A corner tower goes on the top floor. Something stands on this one.');return}if(top.f.round){notice('This is a round tower already.');return}const n=(h.h[0]>top.X+top.S/2?1:0)+(h.h[2]>top.Z+top.S/2?2:0),on=!top.f.u.has(n),k0=top.key;l=[top];fn=f=>{on?f.u.add(n):f.u.delete(n)};if(on){say='A small tower on the corner nearest to your click.';const was=top.towers||0;check=()=>(G.byKey.get(k0).towers||0)>was}else say='The corner is plain again.'}
  else if(v==='garden'){
    let b=q0;while(up(b,-1))b=up(b,-1);if(face>3){notice('Click the wall where the garden should be.');return}if(!b.g||G.nb(b,face)!==0){notice('A garden needs open ground beside the wall.');return}const row=[b];for(const s of face&1?[[0,1],[0,-1]]:[[1,0],[-1,0]])for(let n=1;n<12;n++){const r=G.byKey.get(`${b.l}:${b.x+s[0]*n},${b.y},${b.z+s[1]*n}`);if(!r||r.c!==b.c||!r.g||G.nb(r,face)!==0)break;row.push(r)}
    l=row;const on=!b.f.y.has(face);fn=f=>{on?f.y.add(face):f.y.delete(face)};if(on){const k0=b.key;say='A garden for this house. Every one is a bit different.';check=()=>{const q=G.byKey.get(k0);return!!(q.yards&&q.yards.has(face))}}else say='The garden is gone.'}
  else if(v==='wheel'){
    let b=q0;while(up(b,-1))b=up(b,-1);if(face>3){notice('Click a wall that stands beside water.');return}if(!b.g||G.nb(b,face)!==0){notice('A mill wheel needs a free wall on the ground floor.');return}l=[b];const on=!b.f.m.has(face);fn=f=>{on?f.m.add(face):f.m.delete(face)};if(on){const k0=b.key;say='The wheel hangs in the water.';check=()=>!!G.byKey.get(k0).wheel}else say='The wheel is gone.'}
  else if(v==='balcony'||v==='bay'){
    if(face>3){notice('Click a wall.');return}if(v==='balcony'&&q0.g){notice('A balcony needs an upper floor.');return}if(G.nb(q0,face)!==0){notice('Something is built against this wall.');return}l=[q0];const s=v==='balcony'?'b':'w',o=s==='b'?'w':'b',on=!q0.f[s].has(face);fn=f=>{f[o].delete(face);on?f[s].add(face):f[s].delete(face)};
    if(on)check=()=>{const q=G.byKey.get(q0.key),[x,z]=G.at(q,face,q.M,s==='b'?2:1);return!!G.get(x,q.Y+(s==='b'?0:2),z)};}
  else if(v==='chimney'){if(top.up!==0){notice('Something stands on this roof.');return}const n=(h.h[0]>top.X+top.S/2?1:0)+(h.h[2]>top.Z+top.S/2?2:0),on=!top.f.c.has(n);l=[top];fn=f=>{on?f.c.add(n):f.c.delete(n);if(!on&&!f.c.size)f.p=true}}
  else if(v==='jetty'){
    if(face>3){notice('Click a wall of an upper floor.');return}if(q0.g){notice('Only an upper floor can stick out. Click one of those.');return}if(q0.f.round){notice('A round tower keeps its wall.');return}if(G.nb(q0,face)!==0){notice('Something is built against this wall.');return}
    const row=[q0];for(const s of face&1?[[0,1],[0,-1]]:[[1,0],[-1,0]])for(let n=1;n<40;n++){const r=G.byKey.get(`${q0.l}:${q0.x+s[0]*n},${q0.y},${q0.z+s[1]*n}`);if(!r||r.c!==q0.c||G.nb(r,face)!==0)break;row.push(r)}l=[];for(const r of row)for(let e=r;e&&G.nb(e,face)===0;e=up(e))l.push(e);
    const on=!q0.f.j.has(face);fn=f=>{on?f.j.add(face):f.j.delete(face);if(on){f.b.delete(face);f.w.delete(face)}};if(on){say='This floor sticks out now, and so do the floors above it.';check=()=>{const q=G.byKey.get(q0.key);return!!(q.built&&q.built.has(face))}}else say='The wall is flat again.'}
  else if(v==='wing'){
    let b=q0;while(up(b,-1))b=up(b,-1);if(face>3){notice('Click a wall.');return}if(!b.g||G.nb(b,face)!==0){notice('A wing needs a free wall on the ground.');return}l=[b];const on=!b.f.g.has(face);fn=f=>{on?f.g.add(face):f.g.delete(face);if(on)f.w.delete(face)};
    const D=5;if(on)for(let a=0;a<b.S;a++)for(let k=1;k<D;k++){const[x,z]=G.at(b,face,a,k);for(let y=b.Y+1;y<b.Y+3;y++){const e=G.ents[G.own[(y+YB)*LAYER+(z+P)*DX+x+P]];if(G.get(x,y,z)&&e&&e.item&&['stairs','bridge','deck','canopy','wall'].includes(e.item.t)){notice('Something stands in the way there.');return}}}
    if(on){const k0=b.key;say='A side wing, open to the room behind it.';check=()=>{const q=G.byKey.get(k0);return!!(q.built&&q.built.has(face))}}else say='The wing is gone.'}
  else if(v==='passage'){
    let b=q0;while(up(b,-1))b=up(b,-1);if(!b.g){notice('A passage runs through the ground floor.');return}if(face>3){notice('Click the wall where the passage should start.');return}const ax=face&1?'x':'z',on=b.f.t!==ax,[dx,dz]=face&1?[1,0]:[0,1];l=[b];
    for(const s of[1,-1])for(let n=1;n<40;n++){const r=G.byKey.get(`${b.l}:${b.x+dx*n*s},${b.y},${b.z+dz*n*s}`);if(!r||r.c!==b.c||!r.g)break;l.push(r)}
    fn=f=>{f.t=on?ax:''};if(on){const k0=b.key;say='A passage right through the house. A path or a street can run through it.';check=()=>G.byKey.get(k0).pass}else say='The passage is closed.'}
  else{const all=houseRooms(q0),had=all.some(r=>{const f=copyForm(formOf(town.forms.get(r.key)));f.d='';const s=formText(f);return s&&s!=='p'}),bare=!had&&all.some(r=>formOf(town.forms.get(r.key)).p);l=all;fn=(f,q)=>{const d0=f.d;Object.assign(f,copyForm(PLAINFORM));f.d=d0;f.p=!bare&&q.up<=0};say=bare?'The house decides on its chimneys itself again.':'Plain, and without chimneys.'}
  mark();setForm(l,fn);rebuild();if(check&&!check()){load(undo.pop());rebuild();notice(v==='wheel'?'A mill wheel needs water right beside this wall, along most of it, and no door there. The River tool can place a whole mill.':v==='turret'?'A corner tower does not fit there. It needs a corner with free air on both sides, away from a door.':v==='garden'?'A garden needs open, level ground beside the wall, without streets.':v==='jetty'?'This floor can not stick out here. It needs free air in front and a floor below.':v==='wing'?'A wing does not fit there. It needs 4 blocks of open ground without a door, a path or a tree.':v==='passage'?'A passage needs open, level ground at both ends, and another room with a way up to the floors above.':v==='bay'?'A bay window does not fit there. It needs a wall without a door and some room in front.':'A balcony does not fit there.');return}pop(...l.slice(0,60).map(r=>r.key));plop(true);if(say)notice(say);
}
/* ---------- 32. Streets: roundabouts, crossings and signs ---------- */
const solidNow=(x,z)=>{const y=G.ht(x,z);return!!(G.cellAt(x,y,z)||G.cellAt(x,y+1,z)||G.cellAt(x,y+3,z))};
const oldStreet=AREA.street;
AREA.street={
  plan(a,b){return variant.street<2||variant.street===5?oldStreet.plan(a,b):{spot:groundOf(a),ent:a.ent}},
  show(s){if(!s.spot)return oldStreet.show(s);const{x,z}=s.spot,r=variant.street===2?RING[size][1]+2:1;showBox([x-r,G.ht(x,z),z-r,2*r+1,variant.street===4?3:.4,2*r+1],'#ffffff')},
  act(s){
    if(!s.spot){if(variant.street===1){oldStreet.act(s);return}mark();let dug=0;if(variant.street===0)for(const l of s)dug+=gradeRoad(town,l,size+1,solidNow);const c=planner(),n=town.items.length;s.forEach(l=>c.street(...l,size+1,theme));clearGreen(c,n);rebuild();plop(true);if(dug&&!justFound)notice('The street runs through the hill in a tunnel. Slide Cutaway down to see it.');return}
    const{x,z}=s.spot;if(variant.street===4){signAct(s.spot,s.ent);return}
    mark();const why=variant.street===2?roundabout(town,x,z,size,theme,{solid:solidNow,add:i=>{i.id=nid++;town.items.push(i)}}):zebra(town,x,z,theme);if(why){load(undo.pop());notice(why);return}rebuild();plop(true)}};
let signId=0;
function signAct(p,ent){
  if(ent?.item?.k==='roadsign'){const i=town.items.find(i=>i.id===ent.item.id);if(!i)return;signId=i.id;[0,1,2].forEach(n=>$('sign'+n).value=i.text?.[n]||'');$('signdlg').showModal();return}
  const{x,z}=p;if(roadAt(x,z)){notice('Put the sign beside the street, on the pavement.');return}if(G.wet(x,z)||solidNow(x,z)){notice('A sign needs open ground.');return}
  let r=0;for(let n=1;n<9&&!r;n++){if(roadAt(x+n,z)||roadAt(x-n,z)){r=2;break}if(roadAt(x,z+n)||roadAt(x,z-n))break}const[a,b]=streetName(x,z);place({item:{t:'deco',k:'roadsign',s:0,r:r?1:0,g:1,x,y:G.standAt(x,z),z,text:['',a,b]},say:`${a} ${b}. Click the sign to give it another name.`});
}
$('signok').onclick=()=>{const i=town.items.find(i=>i.id===signId);$('signdlg').close();if(!i)return;mark();i.text=[0,1,2].map(n=>$('sign'+n).value.trim().slice(0,15));rebuild();plop(true)};$('signno').onclick=()=>$('signdlg').close();

/* ---------- 33. Rivers and lakes ---------- */
const solidWide=(x,z)=>{for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])if(solidNow(x+a,z+b))return true;return false};
const RIVW=[2,4,7],LAKER=[7,13,22];
AREA.river={
  plan(a,b){return isNaN(variant.river)?groundOf(a)&&{side:a}:AREA.river.trace(a,b)},
  trace(a,b){const g=groundOf(a);if(!g)return null;if(!b)return{at:g};const q=groundOf(b);if(!q)return stroke?.pts?.length>1?{pts:stroke.pts}:null;if(stroke){const l=stroke.pts||(stroke.pts=[[g.x,g.z]]),e=l.at(-1);if(Math.hypot(q.x-e[0],q.z-e[1])>=3)l.push([q.x,q.z]);return{pts:l}}const l=AREA.river.last||[[g.x,g.z]];return{pts:[...l,[q.x,q.z]]}},
  show(p){if(!p.pts)return;AREA.river.last=p.pts;showLine(p.pts.map(([x,z])=>[x+.5,G.ht(x,z)+1.2,z+.5]),'#59b6ff')},
  act(p){
    if(p.side){waterAct(p.side);return}
    const look=variant.river,l=p.pts;if(l&&l.length>1&&Math.hypot(l[0][0]-l.at(-1)[0],l[0][1]-l.at(-1)[1])<6&&l.length<4){notice('Drag further for a river, or just click for a lake.');return}
    const solid=solidWide;mark();const r=l?carveRiver(town,l,RIVW[size],look,solid):digLake(town,p.at.x,p.at.z,LAKER[size],look,solid);AREA.river.last=null;
    if(!r.n){load(undo.pop());notice(r.why||'There is no room for water here.');return}rebuild();plop(true);if(!justFound)notice(r.roads?'The water cut through a road. Drag the Bridge tool across it to join it again.':r.falls?'The river falls with the land. Raise a hill first for bigger waterfalls.':l?'River made. Draw another one from its end to go on.':'Lake made.');
  }};

/* ---------- 34. Surprise house: a different one with every click ---------- */
let dream=null;
function dreamHouse(){
  if(dream&&dream.theme===theme)return dream;const R=Math.random,cand=STYLES.map((s,i)=>[s,i]).filter(e=>e[0]&&!e[0].mine&&e[0].t===theme&&!e[0].castle).map(e=>e[1]),l=new Map([['0,0',1+Math.floor(R()*3)]]),n=2+Math.floor(R()*4);
  for(let t=0;l.size<n&&t<60;t++){const q=[...l.keys()][Math.floor(R()*l.size)].split(',').map(Number),[a,b]=DV[Math.floor(R()*4)],x=q[0]+a,z=q[1]+b;if(l.has(x+','+z))continue;const xs=[...l.keys(),x+','+z].map(k=>k.split(',').map(Number)),w=i=>Math.max(...xs.map(e=>e[i]))-Math.min(...xs.map(e=>e[i]));if(w(0)>2||w(1)>2)continue;l.set(x+','+z,1+Math.floor(R()*R()*3.4))}
  const c=[...l].map(([k,f])=>[...k.split(',').map(Number),f]),x0=Math.min(...c.map(e=>e[0])),z0=Math.min(...c.map(e=>e[1]));return dream={theme,l:c.map(([x,z,f])=>[x-x0,z-z0,f]),c:cand[Math.floor(R()*cand.length)]};
}
function dreamForms(l,X,Y,Z,cells){
  const R=Math.random,m=STYLES[dreamHouse().c],F=new Map(cells.map(([x,z,f])=>[x+','+z,f])),form=(x,y,z,w)=>{const k=`${l}:${X+x},${Y+y},${Z+z}`;if(!town.cells.has(k))return;const f=copyForm(formOf(town.forms.get(k)));w(f);const s=formText(f);if(s)town.forms.set(k,s)},pick=a=>a[Math.floor(R()*a.length)],flat=!!m.flat,rf=flat||m.look==='japanese'?'':pick(['','','c','k','h']),jd=R()<.5?Math.floor(R()*4):-1;
  for(const[x,z,f]of cells)for(let y=0;y<f;y++)form(x,y,z,o=>{o.d='r';if(y===f-1){if(rf==='h')o.roof='h';else if(rf)o.s=rf}if(y&&jd>=0)o.j.add(jd)});
  const tall=[...cells].sort((a,b)=>b[2]-a[2])[0];if(R()<.55)form(tall[0],tall[2]-1,tall[1],o=>o.u.add(Math.floor(R()*4)));else if(tall[2]>2&&R()<.4)for(let y=0;y<tall[2];y++)form(tall[0],y,tall[1],o=>{o.round=true;o.j.clear()});
  const wall=()=>{const c=pick(cells),d=Math.floor(R()*4);return F.has((c[0]+DV[d][0])+','+(c[1]+DV[d][1]))?null:[c,d]};
  for(let n=0;n<14;n++){const w=wall();if(!w)continue;const[[x,z,f],d]=w;if(n<4)form(x,0,z,o=>{if(!o.g.size)o.y.add(d)});else if(n<6)form(x,0,z,o=>{if(!o.y.has(d))o.g.add(d)});else if(f>1&&n<10)form(x,1+Math.floor(R()*(f-1)),z,o=>{if(!o.j.has(d)&&!o.w.has(d))o.b.add(d)});else form(x,Math.floor(R()*f),z,o=>{if(!o.j.has(d)&&!o.b.has(d)&&!o.g.has(d))o.w.add(d)})}
  if(R()<.6)form(tall[0],tall[2]-1,tall[1],o=>o.c.add(Math.floor(R()*4)));
}

/* ---------- 35. What stands at the water: a bridge, a mill or a dock that finds its own place ---------- */
const clearSpot=(x,z)=>{if(!onMap(x,z)||solidNow(x,z)||isRoad(town.paths.get(x+','+z)))return false;const k=x+','+z;return!town.sea.has(k)&&!((town.rock.get(k)||0)>0)};
const itemsHere=(x0,z0,x1,z1)=>town.items.some(i=>i.t!=='deco'&&(b=>b[2]-b[0]<200&&b[0]<=x1&&b[2]>=x0&&b[1]<=z1&&b[3]>=z0)(i.x0!==undefined?[i.x0,i.z0,i.x1,i.z1]:i.pts?[Math.min(...i.pts.map(p=>p[0]))-2,Math.min(...i.pts.map(p=>p[1]))-2,Math.max(...i.pts.map(p=>p[0]))+2,Math.max(...i.pts.map(p=>p[1]))+2]:i.t==='bridge'?(([a,b])=>[Math.min(i.x,a)-3,Math.min(i.z,b)-3,Math.max(i.x,a)+3,Math.max(i.z,b)+3])([i.x+DV[i.d][0]*(i.n||1),i.z+DV[i.d][1]*(i.n||1)]):[i.x-3,i.z-3,i.x+3,i.z+3]));
function waterside(h){
  const p=h&&groundOf(h);if(!p)return null;const v=variant.river;if(!nearWater(G.wet,p.x,p.z))return{why:'Click on water, or close to it.',box:[p.x,G.ht(p.x,p.z),p.z,1,1,1]};
  if(v==='bridge')return spanWater({...h,ground:true})||{why:'Click on the water that the bridge should cross.'};
  if(v==='mill'){const S=SIZES[size].S,s=millSpot(town,p.x,p.z,S,clearSpot,1)||millSpot(town,p.x,p.z,S,clearSpot,0);if(!s)return{why:'No room for a mill here. It needs open, fairly level ground beside the water.'};const a=s.at(-s.M,1-S*(1+s.back)),b=s.at(S-1-s.M,0),X=Math.min(a[0],b[0]),Z=Math.min(a[1],b[1]),X1=Math.max(a[0],b[0]),Z1=Math.max(a[1],b[1]);if(itemsHere(X,Z,X1,Z1))return{why:'Something stands in the way there.'};return{mill:s,X,Z,box:[X,s.L,Z,X1-X+1,SIZES[size].H*2,Z1-Z+1]}}
  const s=dockSpot(town,p.x,p.z,size,clearSpot);if(!s)return{why:'The water is too narrow for a dock here.'};const r=s.decks[0];if(itemsHere(r.x0,r.z0,r.x1,r.z1))return{why:'Something stands in the way there.'};return{dock:s,box:[r.x0,s.y,r.z0,r.x1-r.x0+1,1,r.z1-r.z0+1]};
}
const houseStyle=()=>{const s=STYLES[paint];if(s&&s.t===theme&&!s.castle)return paint;const l=STYLES.map((q,i)=>i).filter(i=>STYLES[i]&&!STYLES[i].mine&&STYLES[i].t===theme&&!STYLES[i].castle);return l[Math.floor(Math.random()*l.length)]};
function waterAct(h){
  const t=waterside(h);if(!t)return;if(t.why){notice(t.why);return}if(t.item){place(t);return}mark();
  if(t.dock){const s=t.dock;for(const r of s.decks)town.items.push({t:'deck',v:6,s:size,y:s.y,...r,doors:[],th:theme,id:nid++});rebuild();plop(true);if(!justFound)notice('A dock on the nearest bank.');return}
  const s=t.mill,{S}=SIZES[size],c=houseStyle();digRace(town,s,S);const inside=(x,z)=>x>=t.X-1&&x<=t.X+t.box[3]&&z>=t.Z-1&&z<=t.Z+t.box[5];town.items=town.items.filter(i=>i.t!=='deco'||i.pts||!Number.isInteger(i.x)||!inside(i.x,i.z));
  const g=gridFor(size,t.X,s.L,t.Z);if(g.lat)town.lats[g.l]=g.lat;const ks=[],nx=t.box[3]/S,nz=t.box[5]/S,f=opp(s.d);let main=null;
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const near=nx*nz===1||(s.d===1?i===nx-1:s.d===3?i===0:s.d===2?j===nz-1:j===0);for(let y=0;y<(near?2:1);y++){const k=`${g.l}:${g.x+i},${g.y+y},${g.z+j}`;town.cells.set(k,c);ks.push(k);if(near&&!y)main=k}}
  settleRooms(ks);{const o=copyForm(formOf(town.forms.get(main)));o.m.add(s.d);town.forms.set(main,formText(o))}town.jobs.set(main,'bakery');rebuild();
  if(!G.byKey.get(main)?.wheel){load(undo.pop());rebuild();notice('No room for a mill here. It needs open, fairly level ground beside the water.');return}pop(...ks);plop(true);if(!justFound)notice('A water mill. Paint gives it another style.');
}

/* ---------- 36. Mountains ---------- */
const RIDGEW=[11,19,31],RIDGEH=[16,30,48];
AREA.ridge={plan(a,b){return AREA.river.trace(a,b)},show(p){if(!p.pts)return;AREA.river.last=p.pts;showLine(p.pts.map(([x,z])=>[x+.5,G.ht(x,z)+1.2,z+.5]),'#d9b98a')},
  act(p){const l=p.pts,v=variant.ridge;if(l&&l.length<4&&Math.hypot(l[0][0]-l.at(-1)[0],l[0][1]-l.at(-1)[1])<6){notice('Drag further for a range, or just click for one mountain.');return}
    mark();const r=l?raiseRidge(town,l,RIDGEW[size],RIDGEH[size],v,solidWide):raisePeak(town,p.at.x,p.at.z,RIDGEW[size],RIDGEH[size],v,solidWide);AREA.river.last=null;if(r.n<20){load(undo.pop());notice(r.why||'There is no room for a mountain here.');return}rebuild();plop(true);if(!justFound)notice(r.lava?'A volcano, with lava in the crater.':l?'A range. Drag the River tool down from the top for a waterfall.':'A mountain. Drag to make a whole range.')}};

/* ---------- 37. A surprise street and a surprise farm: a whole small place with one click ---------- */
function dreamArea(h,k){ // the ground it needs: free, dry and not too steep
  const p=groundOf(h),farm=k==='dreamfarm',s=size,{S}=SIZES[s],road=s+1+WALKW[Math.min(2,s)],a=farm?[50,64,80][s]:[62,78,100][s],u=farm?[46,58,74][s]:2*(road+1+S*3)+3,[w,d]=turn&1?[u,a]:[a,u],X=p.x-(w>>1),Z=p.z-(d>>1),box=[X,G.ht(p.x,p.z),Z,w,s===2?14:10,d];
  if(!onMap(X,Z)||!onMap(X+w,Z+d))return{ok:false,box,why:'That is too close to the edge of the map.'};let n=0,wetN=0,lo=99,hi=0;
  for(let x=X;x<X+w;x+=2)for(let z=Z;z<Z+d;z+=2){n++;const y=G.ht(x,z);if(G.cellAt(x,y,z)||G.cellAt(x,y+2,z))return{ok:false,box,why:'A building is in the way. It needs open ground.'};if(G.wet(x,z))wetN++;else{lo=Math.min(lo,y);hi=Math.max(hi,y)}}
  if(wetN>n*.06)return{ok:false,box,why:'There is too much water here.'};if(hi-lo>4)return{ok:false,box,why:'The ground is too steep here. Pick a flatter spot, or level it with Terrain.'};
  return{ok:true,dream:k,X,Z,w,d,a,u,box};
}
function dreamPlace(t){
  mark();const R=Math.random,c=planner(),n0=town.items.length,s=size,{S}=SIZES[s],keys=new Set(town.cells.keys()),id0=nid,swap=turn&1,at=(a,u)=>swap?[t.X+u,t.Z+a]:[t.X+a,t.Z+u],pick=l=>l[Math.floor(R()*l.length)],ri=(a,b)=>a+Math.floor(R()*(b-a+1)),th=theme;let last=-1,houses=0;
  // one house; its front lies on line u0 and it reaches away from it in direction g (1 or -1). Gives back how wide it is
  const house=(a0,room,u0,g,deep=3)=>{for(let q=0;q<24;q++){dream=null;const m=dreamHouse();if(m.c===last&&q<8)continue;let l=m.l.map(e=>[...e]);if(R()<.5)l=l.map(([x,z,f])=>[z,x,f]);const w=Math.max(...l.map(e=>e[0]))+1,d=Math.max(...l.map(e=>e[1]))+1;if(w*S>room||d>deep||l.filter(e=>e[1]===0).length<Math.min(2,w)&&q<14)continue;
      const [x0,z0]=at(a0,g>0?u0:u0-d*S+1),cells=l.map(([x,z,f])=>{const y=g>0?z:d-1-z;return swap?[y,x,f]:[x,y,f]});let fit=true;for(const[x,z]of cells)for(let i=0;i<S&&fit;i++)for(let j=0;j<S;j++){const k=(x0+x*S+i)+','+(z0+z*S+j);if(c.taken.has(k)||town.paths.get(k)===4||isRoad(town.paths.get(k))){fit=false;break}}if(!fit)continue;
      const old=new Set(Object.keys(town.lats));if(!c.rooms(s,x0,z0,cells.map(e=>[...e,m.c])))return 0;const id=Object.keys(town.lats).find(k=>!old.has(k));if(id)dreamForms(id,0,0,0,cells);last=m.c;houses++;return w*S}return 0};
  if(t.dream==='dreamstreet'){
    const w=s+1,road=w+WALKW[Math.min(2,s)],mid=t.u>>1,kind=pick(['straight','lane','green','lane','straight']),cut=ri(Math.round(t.a*.36),Math.round(t.a*.6)),side=R()<.5?1:-1,line=(a,u,a2,u2,w2)=>c.street(...at(a,u),...at(a2,u2),w2,th);
    line(2,mid,t.a-3,mid,w);if(kind==='lane')line(cut,side>0?mid:2,cut,side>0?t.u-3:mid,1);
    const L=kind==='green'?Math.max(20,S*3):0,ga=L?ri(Math.round(t.a*.2),Math.round(t.a*.8)-L):0;
    if(L){const g0=mid+side*(road+1);for(let i=0;i<L;i++)for(let j=0;j<S*3-1;j++){const[x,z]=at(ga+i,g0+side*j),k=x+','+z;if(!town.paths.has(k))town.paths.set(k,th*100+12);}const cx=ga+(L>>1),cz=g0+side*((S*3-1)>>1);c.thing(th,pick(STAR[th]),...at(cx,cz),Math.min(1,s),0,s?4:3);for(let q=0;q<7;q++)c.thing(th,pick(SQUARE[th]),...at(ri(ga+2,ga+L-3),ri(Math.min(g0,g0+side*(S*3-4))+1,Math.max(g0,g0+side*(S*3-4))-1)),0,ri(0,3),2)}
    for(const g of[1,-1]){const front=mid+g*(road+1+ri(0,1));let a=3+ri(0,3);while(a<t.a-S-3){
        if(kind==='lane'&&g===side&&a>cut-5&&a<cut+4){a=cut+5;continue}if(L&&g===side&&a>=ga-1&&a<ga+L+1){a=ga+L+2;continue}
        let room=t.a-3-a;if(kind==='lane'&&g===side&&a<cut)room=Math.min(room,cut-4-a);if(L&&g===side&&a<ga)room=Math.min(room,ga-1-a);if(room<S){a+=room+1;continue}
        const w2=house(a,room,front,g);if(!w2){a+=S;continue}a+=w2+ri(2,3+(R()<.3?2:0));
        if(R()<.45){const q=ri(5,7);if(a+q<t.a-3)c.thing(th,pick([...YARD[th],...TREES[th]]),...at(a+(q>>1),front+g*ri(3,5)),0,ri(0,3),2);a+=q}}
      for(let q=0;q<9;q++)c.thing(th,pick(TREES[th]),...at(ri(4,t.a-5),mid+g*(road+S*2+ri(1,S))),ri(0,1),0,3)}
  }else{
    const flip=R()<.5,A=a=>flip?t.a-1-a:a,yard=Math.round(t.a*.52),yd=Math.round(t.u*.42),rb=REACH.barn[s],P=(a,u)=>at(A(a),u);
    // the farmhouse and the barn look at one yard
    if(flip)house(t.a-3-S*3,S*3,S*3+1,-1);else house(2,S*3,S*3+1,-1);c.thing(th,'barn',...P(yard+rb-1,rb+2),s,swap?1:0,rb);
    const lane=yard-3,Y=th*100+(th===3?8:3);for(let a=3;a<yard+rb*2-2;a++)for(let u=S*3+2;u<=Math.max(yd,S*3+7);u++){const k=P(a,u)+'',e=Math.min(a-3,yard+rb*2-3-a,u-S*3-2,Math.max(yd,S*3+7)-u);if(!town.paths.has(k)&&!c.taken.has(k)&&(e>1||R()<.45+e*.3))town.paths.set(k,Y)}
    const Y0=Math.max(yd,S*3+7);for(let u=S*3;u<t.u;u++)for(let v=-1;v<2;v++){const k=P(lane+v+Math.round(Math.sin(u/7)*1.4),u)+'';if(!town.paths.has(k)&&!c.taken.has(k))town.paths.set(k,Y)}
    c.thing(th,pick(['well',YARD[th][0]]),...P(lane-5,Y0-3),0,0,2);for(const k of['haystack','cart','woodpile','crates'])for(let q=0;q<9;q++)if(c.thing(th,k,...P(ri(5,yard+rb*2-5),ri(S*3+4,Y0-1)),0,ri(0,3),2))break;
    const L=lane-4,free=[[1,Y0+2,L,t.u-2],[lane+4,Y0+2,t.a-2,t.u-2],[yard+rb*2+2,1,t.a-2,Y0]].filter(b=>b[2]-b[0]>7&&b[3]-b[1]>7),beds=[];
    for(const b of free){const nx=Math.max(1,Math.round((b[2]-b[0])/ri(14,20))),nz=Math.max(1,Math.round((b[3]-b[1])/ri(12,17)));for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)beds.push([b[0]+Math.round((b[2]-b[0]+2)*i/nx),b[1]+Math.round((b[3]-b[1]+2)*j/nz),b[0]+Math.round((b[2]-b[0]+2)*(i+1)/nx)-2,b[1]+Math.round((b[3]-b[1]+2)*(j+1)/nz)-2])}
    for(let i=beds.length-1;i>0;i--){const j=ri(0,i);[beds[i],beds[j]]=[beds[j],beds[i]]}
    const jobs=['pen','orchard','coop',...(R()<.5?['canefarm']:[]),...(R()<.55&&th!==10&&th!==11?['pond']:[]),...(R()<.4?['pen']:[])];if(beds.length<jobs.length+2)jobs.length=Math.max(1,beds.length-2);
    beds.forEach((b,i)=>{const p=P(b[0],b[1]),q=P(b[2],b[3]),x0=Math.min(p[0],q[0]),x1=Math.max(p[0],q[0]),z0=Math.min(p[1],q[1]),z1=Math.max(p[1],q[1]),cx=(x0+x1)>>1,cz=(z0+z1)>>1,half=Math.min(x1-x0,z1-z0)>>1,j=jobs[i];
      if(j==='orchard'){for(let x=x0+3;x<x1-1;x+=6)for(let z=z0+3;z<z1-1;z+=6)c.thing(th,TREES[th][0],x,z,0,0,2);return}
      if(j==='pond'&&half>5){digLake(town,cx,cz,half-2,th===6?6:th===3?4:2,(x,z)=>c.taken.has(x+','+z)||town.paths.has(x+','+z)||x<x0||x>x1||z<z0||z>z1);return}
      if(REACH[j]){const f=[2,1,0].find(v=>REACH[j][v]<=half);if(f!==undefined&&c.thing(th,j,cx,cz,f,ri(0,3),REACH[j][f]))return}
      if(!c.field(x0,z0,x1,z1,th))for(let g=1;g<4;g++)if(c.field(x0+g,z0+g,x1-g,z1-g,th))break});
    c.thing(th,'scarecrow',...P(lane+3,Y0+1),0,0,1);for(let q=0;q<14;q++)c.thing(th,pick(TREES[th]),...at(ri(2,t.a-3),ri(2,t.u-3)),ri(0,1),0,3);
  }
  clearGreen(c,n0);ageNew(keys,id0);dream=null;if(!houses){load(undo.pop());rebuild();notice('Not enough room there.');return}rebuild();pop(...[...town.cells.keys()].filter(k=>!keys.has(k)).slice(0,300));plop(true);if(!justFound)notice((t.dream==='dreamfarm'?'A farm of its own. ':`A street with ${houses} houses. `)+'Click elsewhere for a different one, or Undo.');
}
/* ---------- 33. Redstone, all in one place ---------- */
const REDTIP={sorter:'Put one of the item and four renamed sticks in each upper hopper. Everything goes in at the chest on top.',canefarm:'The cane is cut as soon as it grows, and lands in the chest.',wheatfarm:'Put a water bucket in the dispenser and lead a farmer in. The button behind it washes the ripe wheat into the chest.',coop:'Bring two chickens. The eggs end up in the chest.',smelter:'Ore in the upper barrels, coal in the ones behind. Everything comes out in one chest.',hiddenstairs:'Pull the lever inside and the floor slides open over the stairs.',library:'Pull the lever beside the shelves.',leverbridge:'Pull the lever and the bridge slides away.',carttower:'Lay a railway up to the rails at the foot, and carry on from the top.',lift:'Step in at the bottom and the bubbles carry you up.'};
function redTarget(h){if(!h)return null;if(variant.redstone!=='lift')return markTarget(h,variant.redstone);const v=variant.stairs;variant.stairs=12;try{const t=stairTarget(h);return t?{...t,ok:!!t.item,why:t.why||(t.item?'':'That does not fit there.')}:null}finally{variant.stairs=v}}
function redAct(h){const t=redTarget(h);if(!t)return;if(t.why){notice(t.why);return}if(!t.ok){notice('Not enough room there.');return}const n=town.items.length;place(t);if(town.items.length>=n&&!justFound&&alive('i'+(nid-1)))notice(REDTIP[variant.redstone])}
function redStrip(s){const b=document.createElement('button');b.className='pick';b.id='nightlamps';b.textContent=town.selflit?'Night lamps: on':'Night lamps: off';b.title='Lantern posts become redstone lamps that switch on at dusk';b.setAttribute('aria-pressed',!!town.selflit);s.append(b)}
function nightLampsNow(){mark();town.selflit=!town.selflit;busy('One moment…',()=>{quiet=true;rebuild(true);quiet=false;strip();ui();notice(town.selflit?'Lantern posts are now redstone lamps with a daylight sensor. They switch on at dusk.':'Lantern posts burn day and night again.')})}
/* ---------- 20. Updates, in the desktop app only: the web version is always the latest ---------- */
if(app?.updateCheck){
  let up=null,busyUp=false;const say=t=>$('uptext').textContent=t;$('photo').classList.remove('wide');$('updates').hidden=false;
  const show=()=>{const has=!!up?.next;$('uptitle').textContent=has?'A new version is ready':'Updates';$('upnotes').replaceChildren(...(up?.notes||[]).map(t=>{const l=document.createElement('li');l.textContent=t;return l}));$('upnow').hidden=!has||!!up.fresh;$('upcheck').hidden=has;$('uplater').textContent=has?'Later':'Close';$('updates').classList.toggle('ready',has);
    say(!up?'Looking for a new version…':up.source?`You have ${up.version}, run from the source. Use git pull to update it.`:up.fresh?`You have ${up.version}. Version ${up.next} needs a fresh copy of the whole app.`:has?`You have ${up.version}. Version ${up.next} replaces it in a moment, and your town stays as it is.`:`You have the latest version, ${up.version}.`)};
  const look=async()=>{if(busyUp)return;busyUp=true;$('upcheck').disabled=true;up=null;show();try{up=await app.updateCheck();show()}catch{say('Could not reach GitHub. Check your connection and try again.')}busyUp=false;$('upcheck').disabled=false};
  $('updates').onclick=()=>{$('updlg').showModal();if(!up?.next)look()};$('upcheck').onclick=look;$('uplater').onclick=()=>$('updlg').close();
  $('updlg').addEventListener('cancel',e=>{if($('uplater').disabled)e.preventDefault()});
  $('upnow').onclick=async()=>{for(const b of['upnow','uplater'])$(b).disabled=true;say('Getting the new version…');clearTimeout(storeT);try{localStorage.setItem('gablewick',JSON.stringify(state()))}catch{}
    try{const r=await app.updateApply();if(r.error)throw Error(r.error);say('Done. Gablewick starts again now.')}catch(e){say(e.message||'The update failed. Nothing was changed.');for(const b of['upnow','uplater'])$(b).disabled=false}};
  app.updateAuto().then(on=>{$('upauto').checked=on;if(on)app.updateCheck().then(r=>{up=r;show();if(!r.next)return;let seen;try{seen=localStorage.getItem('gablewick-update');localStorage.setItem('gablewick-update',r.next)}catch{}if(seen!==r.next&&!document.querySelector('dialog[open]'))$('updlg').showModal();else notice(`Version ${r.next} is ready. See Updates.`)}).catch(()=>{})});
  $('upauto').onchange=e=>app.updateAuto(e.target.checked);app.updateReady();
}
function start(d){
  readFound();  let s=d&&Array.isArray(d.cells)?d:null;if(!s)try{s=JSON.parse(localStorage.getItem('gablewick')||localStorage.getItem('hamlet'))}catch{}
  const t=document.documentElement.dataset.theme;hour=(t?t==='dark':app?false:matchMedia('(prefers-color-scheme:dark)').matches)?22:12;
  const fresh=!restore(s);if(fresh){setVersion(0);regen();sample()}
  fit();refresh();$('load').hidden=true;requestAnimationFrame(frame);if(fresh&&!window.__quiet)openSetup(true);
}
addEventListener('resize',fit);
window.gablewick={dream(th,x,z,k='surprise'){setTheme(th);variant.landmark=k;dream=null;markAct({h:[x,0,z]})},shapeAct,sow,gradeRoad,redTarget,redAct,signAct,blockPlan,blockAct,openRoom,closeRoom,useLibrary,measured,voxPicture,packFiles,get rp(){return rp},get library(){return library},set library(l){library=l},hand(n){inHandNow=n},hangers,clipCode,readClip,setClip(c){clip=c;measure()},zoo,gather,people,tileOfId:id=>tileFor(REG[id],1),groups,flush,regen,update,scene,AREA,planner,DIST,newPlace,markAct,markTarget,startWalk,stopWalk,walkStep,randomTown,copyAct,turnClip,found,ALLDISC,get walker(){return walker},get clip(){return clip},held,setTheme(t){setTheme(t);strip();ui()},setVersion(i){setVersion(i);rebuild(true)},sample(){town=newTown();regen();sample();refresh()},setPaint(p){paint=p},files,state,restore,refresh,get G(){return G},get town(){return town},view,aim,setSize,setTool,pick,roomTarget,stairTarget,bridgeTarget,bridgeFrom,deckTarget,canopyTarget,restyle,checkTrack,anchor,attach,decorTarget,addRoom,place,rebuild,set(k,v){variant[k]=v},cam,cv};
window.claude?.hot?.snapshot(()=>state());
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data);
}
