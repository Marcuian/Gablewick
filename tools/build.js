// Joins the source files into ui/core.js and ui/app.js. Run with: npm run build
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..'),read=(d,n)=>fs.readFileSync(path.join(root,'src',d,n+'.js'),'utf8').replace(/\r\n/g,'\n');
const put=(text,mark,insert)=>{if(!text.includes(mark+'\n'))throw Error('Missing '+mark);return text.replace(mark+'\n',()=>insert)}; // a file placed inside another one
const c=n=>read('core',n),a=n=>read('app',n);
const items=['stairs-bridges-decks','angled-tracks','linked-decks-canopies','themed-buildings','joins-and-surprises','more-surprises','links-and-secrets','furniture','nordic-steampunk-landmarks'].map(c).join('')+put(c('fantasy-pieces'),'//@@CASES',c('more-landmarks'))+c('roller-coaster');
const core=c('blocks')+c('versions-and-themes')+put(put(c('generator'),'//@@REGION',c('partial-rebuild')),'//@@ITEMS',items)+c('bridge-profile')+c('track-lines')+c('streets-and-cities')+c('legendary-places')+c('survival')+c('export');
let app='{\n'+a('textures-and-shapes')+a('scene')+a('editing-and-ui');
app=put(app,'//@@TARGETS',a('targets'));app=put(app,'//@@DECOR',a('decor-targets'));app=put(app,'//@@SKY',a('sky-and-motion'));app=put(app,'//@@EXTRAS',a('walk-copy-random')+a('streets-and-districts')+a('survival-plan-and-people'));app=put(app,'//@@MESH',a('square-meshes'));
for(const[name,text]of[['core.js',core],['app.js',app]]){new vm.Script(text,{filename:name});fs.writeFileSync(path.join(root,'ui',name),text);console.log('ui/'+name,Math.round(text.length/1024)+' KB')}
