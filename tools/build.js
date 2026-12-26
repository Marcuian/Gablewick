// Joins the source files into ui/core.js and ui/app.js. Run with: npm run build
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..'),read=(d,n)=>fs.readFileSync(path.join(root,'src',d,n+'.js'),'utf8').replace(/\r\n/g,'\n');
const put=(text,mark,insert)=>{if(!text.includes(mark+'\n'))throw Error('Missing '+mark);return text.replace(mark+'\n',()=>insert)}; // a file placed inside another one
const c=n=>read('core',n),a=n=>read('app',n);
const items=['stairs-bridges-decks','angled-tracks','linked-decks-canopies','themed-buildings','joins-and-surprises','more-surprises','links-and-secrets','nether-and-end','farms','shops','town-walls','ageing','seasons','redstone','two-worlds-and-cellars','blocks-by-hand','staircases','furniture','nordic-steampunk-landmarks'].map(c).join('')+put(c('fantasy-pieces'),'//@@CASES',c('more-landmarks')+c('country-pieces')+c('nether-and-end-pieces'))+c('roller-coaster')+c('railway-and-lift');
const core=c('blocks')+c('versions-and-themes')+c('own-styles')+c('trades-age-and-walls')+c('blocks-and-rooms')+put(put(c('generator'),'//@@REGION',c('partial-rebuild')),'//@@ITEMS',items)+c('bridge-profile')+c('track-lines')+c('streets-and-cities')+c('legendary-places')+c('small-places')+c('survival')+c('your-own-land')+c('export')+c('datapack');
let app='{\n'+a('textures-and-shapes')+a('scene')+a('editing-and-ui');
app=put(app,'//@@TARGETS',a('targets'));app=put(app,'//@@DECOR',a('decor-targets'));app=put(app,'//@@SKY',a('sky-and-motion'));app=put(app,'//@@EXTRAS',a('walk-copy-random')+a('streets-and-districts')+a('survival-plan-and-people')+a('style-editor')+a('own-land')+a('seasons-button')+a('shops-walls-and-age')+a('life')+a('share-a-building')+a('one-block')+a('room-planner')+a('library')+a('updates'));app=put(app,'//@@MESH',a('square-meshes'));
for(const[name,text]of[['core.js',core],['app.js',app]]){new vm.Script(text,{filename:name});fs.writeFileSync(path.join(root,'ui',name),text);console.log('ui/'+name,Math.round(text.length/1024)+' KB')}
// update.json tells installed apps what the newest version is made of. Text is counted with plain line ends, the way GitHub hands it out
const crypto=require('crypto'),pkg=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8')),files={};
const list=d=>fs.readdirSync(path.join(root,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?list(d+'/'+e.name):[d+'/'+e.name]);
for(const f of['icon.png','main.js','preload.js','updater.js',...list('ui')].sort()){let b=fs.readFileSync(path.join(root,f));if(!/\.(png|ico|woff2)$/.test(f))b=Buffer.from(b.toString('utf8').replace(/\r\n/g,'\n'));files[f]=crypto.createHash('sha256').update(b).digest('hex')}
const notes=(fs.readFileSync(path.join(root,'CHANGES.md'),'utf8').replace(/\r\n/g,'\n').split('\n## ').find(t=>t.startsWith(pkg.version+'\n'))||'').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2));
fs.writeFileSync(path.join(root,'update.json'),JSON.stringify({version:pkg.version,shell:parseInt(pkg.devDependencies.electron),notes,files},null,1)+'\n');console.log('update.json '+pkg.version);
