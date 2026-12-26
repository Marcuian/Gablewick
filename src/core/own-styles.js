/* ---------- Your own styles: the shape of one that is there, with other blocks ---------- */
Object.assign(FULL,{mangrove:'mangrove_planks',crimson:'crimson_planks',warped:'warped_planks',pale_oak:'pale_oak_planks',bamboo:'bamboo_planks',polished_diorite:'polished_diorite'});
const OWN0=100, OWNMAX=80; // own styles sit at these numbers in STYLES
const OWNWOOD=['spruce','oak','birch','jungle','acacia','dark_oak','mangrove','cherry','pale_oak','bamboo','crimson','warped'];
const OWNCUBE=[...['terracotta','concrete','wool'].flatMap(k=>HUES.map(h=>h+'_'+k)),'terracotta',...OWNWOOD.map(w=>w+'_planks'),
  'cobblestone','mossy_cobblestone','stone_bricks','mossy_stone_bricks','cracked_stone_bricks','andesite','polished_andesite','polished_diorite','smooth_stone','stone','calcite','deepslate_tiles','polished_blackstone_bricks','bricks','mud_bricks','nether_bricks','red_nether_bricks','sandstone','smooth_sandstone','cut_sandstone','red_sandstone','cut_red_sandstone','quartz_block','smooth_quartz','purpur_block','prismarine_bricks','dark_prismarine','waxed_cut_copper','waxed_oxidized_cut_copper','gold_block','iron_block','amethyst_block','snow_block','hay_block','bookshelf','blackstone','quartz_bricks','netherrack','nether_wart_block','warped_wart_block','end_stone','end_stone_bricks','obsidian'].filter(n=>n!=='hay_block');
const OWNLOG=[...['spruce','oak','birch','jungle','acacia','dark_oak','mangrove','cherry','pale_oak'].map(w=>w+'_log'),'stripped_spruce_log','stripped_birch_log','quartz_pillar','crimson_stem','warped_stem','basalt','polished_basalt','purpur_pillar'];
const OWNFAMILY=['spruce','birch','acacia','dark_oak','mangrove','cherry','pale_oak','bamboo','crimson','warped','stone_brick','mossy_cobblestone','polished_andesite','polished_diorite','deepslate_tile','polished_blackstone_brick','brick','mud_brick','nether_brick','red_nether_brick','sandstone','smooth_sandstone','red_sandstone','quartz','smooth_quartz','purpur','prismarine_brick','dark_prismarine','waxed_cut_copper','waxed_oxidized_cut_copper','end_stone_brick'];
const OWNDOOR=['spruce','birch','acacia','dark_oak','mangrove','cherry','bamboo','warped','crimson'];
const OWNLIST={log:OWNLOG,cube:OWNCUBE,beam:[...OWNLOG,...OWNCUBE],family:OWNFAMILY,door:OWNDOOR,glow:HUES};
// which parts can be changed, by the shape of the house: [part, its name, the list it is picked from]
const OWNPARTS={
  plain:[['wall','Walls','cube'],['frame','Beams','beam'],['roof','Roof','family'],['trim','Edges','family'],['base','Ground floor','cube'],['floor','Floors','cube'],['door','Doors','door']],
  modern:[['wall','Walls','cube'],['accent','Second wall','cube'],['top','Roof','cube'],['trim','Edges','family'],['base','Ground floor','cube'],['floor','Floors','cube'],['door','Doors','door']],
  desert:[['wall','Walls','cube'],['band','Bands','cube'],['dome','Domes','cube'],['trim','Edges','family'],['frame','Beams','log'],['floor','Floors','cube'],['door','Doors','door']],
  end:[['wall','Walls','cube'],['band','Bands','cube'],['frame','Pillars','log'],['trim','Edges','family'],['base','Ground floor','cube'],['floor','Floors','cube'],['door','Doors','door']],
  cyber:[['wall','Walls','cube'],['panel','Panels','cube'],['neon','Neon','glow'],['neon2','Second neon','glow'],['frame','Frame','cube'],['trim','Edges','family'],['floor','Floors','cube'],['door','Doors','door']],
  steam:[['wall','Walls','cube'],['metal','Metal','cube'],['trim','Roof and edges','family'],['frame','Beams','log'],['base','Ground floor','cube'],['floor','Floors','cube'],['door','Doors','door']]};
const partsOf=s=>OWNPARTS[s.look]||OWNPARTS.plain, canCopy=s=>!!s&&!s.castle&&!s.mine;
const partNow=(s,k)=>{let v=k==='base'?s.base[0][1]:k==='floor'?s.floor||'spruce_planks':k==='door'?s.door||'spruce':s[k];return v};
const blockOfPart=(kind,v)=>kind==='family'?FULL[v]:kind==='glow'?v+'_stained_glass':kind==='door'?v+'_door':v;
const cleanName=n=>String(n||'').replace(/[;=<>&"\n\r]/g,' ').replace(/\s+/g,' ').trim().slice(0,24)||'My style';
function ownDef(like,name,change={}){ // everything a style needs to be made again: {name, like, parts}
  const s=STYLES[like];if(!canCopy(s))return null;const parts={};for(const[k,,list]of partsOf(s)){const v=change[k],now=partNow(s,k),l=OWNLIST[list];parts[k]=l.includes(v)?v:l.includes(now)?now:l[0]}return{name:cleanName(name),like,parts};
}
function ownStyle(def){
  const d=def&&ownDef(+def.like,def.name,def.parts||{});if(!d)return null;const s={...STYLES[d.like],name:d.name,mine:d},p=d.parts,same=k=>p[k]===partNow(STYLES[d.like],k);
  for(const k in p)if(k!=='base'||!same('base'))s[k]=k==='base'?[[1,p[k]]]:p[k];
  if(s.look==='modern'){s.frame=s.wall}else if(s.look==='desert'){if(!same('wall'))s.mix=s.base=[[1,p.wall]];s.roof=s.trim}else if(s.look==='steam')s.roof=s.trim;
  if(!same('door')&&s.shutter)s.shutter=['spruce','birch','acacia','dark_oak','mangrove','cherry','warped'].includes(p.door)?p.door:s.shutter;return s;
}
const ownCode=d=>'Gablewick style; name='+d.name+'; like='+d.like+Object.entries(d.parts).map(([k,v])=>'; '+k+'='+v).join('');
function readCode(t){const m={};if(!/^\s*Gablewick style\s*;/i.test(t))return null;for(const e of t.split(';').slice(1)){const i=e.indexOf('=');if(i>0)m[e.slice(0,i).trim()]=e.slice(i+1).trim()}return ownDef(+m.like,m.name,m)}
const ownAt=d=>{const c=ownCode(d);for(let i=OWN0;i<OWN0+OWNMAX;i++)if(STYLES[i]&&ownCode(STYLES[i].mine)===c)return i;return 0};
function addOwn(d,at=0){d=d&&ownDef(+d.like,d.name,d.parts||{});if(!d)return 0;if(!at){at=ownAt(d);if(at)return at;for(at=OWN0;STYLES[at];at++);if(at>=OWN0+OWNMAX)return 0}STYLES[at]=ownStyle(d);return at}
// parts of machines and hidden rooms
const PISTON=(f,out)=>B('sticky_piston',{extended:String(out),facing:f}), HEAD=f=>B('piston_head',{facing:f,short:'false',type:'sticky'});
const CHEST=f=>B('chest',{facing:f,type:'single'}),KEG=B('barrel',{facing:'up',open:'false'}),LOW=B('lantern',{hanging:'false'});
