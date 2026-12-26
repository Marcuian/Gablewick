// Gablewick desktop shell: shows the builder and writes schematics straight into Minecraft folders.
const {app,BrowserWindow,ipcMain,dialog,shell,net}=require('electron'), fs=require('fs'), path=require('path');
// towns made before the app was renamed live in the old folder; keep using it if it is there
{const old=path.join(app.getPath('appData'),'Hamlet');if(fs.existsSync(old))app.setPath('userData',old)}
const first=app.requestSingleInstanceLock();if(!first)app.quit();
const updates=require('./updater')({dir:__dirname,fetch:(u,o)=>net.fetch(u,o),shell:parseInt(process.versions.electron)});
if(first)try{if(updates.starting()){app.relaunch();app.exit()}}catch{}
let win; const cfgFile=()=>path.join(app.getPath('userData'),'hamlet-settings.json');
const cfg=()=>{try{return JSON.parse(fs.readFileSync(cfgFile(),'utf8'))}catch{return{}}}, save=c=>fs.writeFileSync(cfgFile(),JSON.stringify(c));
const dirs=p=>{try{return fs.readdirSync(p,{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>path.join(p,d.name))}catch{return[]}};

function installations(){
  const home=app.getPath('home'), data=app.getPath('appData'), out=[], add=(name,p)=>{if(fs.existsSync(p)&&!out.some(o=>o.path===p))out.push({name,path:p,mc:true})};
  add('Minecraft (.minecraft)',process.platform==='win32'?path.join(data,'.minecraft'):path.join(home,'.minecraft'));
  for(const root of[path.join(home,'curseforge','minecraft','Instances'),path.join(home,'Documents','curseforge','minecraft','Instances')])for(const d of dirs(root))add('CurseForge: '+path.basename(d),d);
  for(const root of['ModrinthApp','com.modrinth.theseus'])for(const d of dirs(path.join(data,root,'profiles')))add('Modrinth: '+path.basename(d),d);
  for(const d of dirs(path.join(data,'PrismLauncher','instances')))for(const m of['.minecraft','minecraft'])add('Prism: '+path.basename(d),path.join(d,m));
  return out;
}
const chosen=()=>(cfg().folders||[]).filter(p=>fs.existsSync(p)).map(p=>({name:p,path:p,mc:false}));

ipcMain.handle('targets',()=>({list:[...installations(),...chosen()],last:cfg().last}));
ipcMain.handle('chooseFolder',async()=>{
  const r=await dialog.showOpenDialog(win,{title:'Export schematics to',properties:['openDirectory','createDirectory']}); if(r.canceled)return null;
  const p=r.filePaths[0],c=cfg();c.folders=[p,...(c.folders||[]).filter(x=>x!==p)].slice(0,8);c.last=p;save(c);return p;
});
// the worlds of an installation, the one played last first
const worldsOf=p=>dirs(path.join(p,'saves')).filter(d=>fs.existsSync(path.join(d,'level.dat'))).map(d=>({id:path.basename(d),name:path.basename(d),at:fs.statSync(path.join(d,'level.dat')).mtimeMs})).sort((a,b)=>b.at-a.at);
ipcMain.handle('worlds',(e,to)=>{const t=installations().find(x=>x.path===to);try{return t?worldsOf(t.path):[]}catch{return[]}});
ipcMain.handle('exportTo',(e,to,files,world)=>{
  const t=[...installations(),...chosen()].find(x=>x.path===to); if(!t)return{error:'That folder is no longer there. Choose another one.'};
  try{
    const used=new Set();
    for(const f of files){
      const name=path.basename(String(f.name)); const pack=/_datapack\.zip$/.test(name);if(!pack&&!/\.(schem|schematic|litematic)$/.test(name))continue;
      // Litematica reads <game>/schematics, WorldEdit reads <game>/config/worldedit/schematics
      const w=pack&&t.mc&&world&&worldsOf(t.path).find(x=>x.id===world);
      const dir=!t.mc?t.path:pack?w?path.join(t.path,'saves',w.id,'datapacks'):path.join(t.path,'datapacks to install'):name.endsWith('.litematic')?path.join(t.path,'schematics'):path.join(t.path,'config','worldedit','schematics');
      fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,name),Buffer.from(f.data));used.add(dir);
    }
    const c=cfg();c.last=to;save(c);return{folders:[...used]};
  }catch(err){return{error:'Could not write there: '+err.message}}
});
const KINDS={json:{name:'Gablewick town',extensions:['json']},png:{name:'Picture',extensions:['png']},zip:{name:'Build plan',extensions:['zip']},csv:{name:'Block list',extensions:['csv']}};
ipcMain.handle('saveAs',async(e,name,data)=>{
  const r=await dialog.showSaveDialog(win,{title:'Save',defaultPath:path.join(cfg().towns||app.getPath('documents'),path.basename(String(name))),filters:[KINDS[path.extname(String(name)).slice(1)]||KINDS.json]});
  if(r.canceled)return null; fs.writeFileSync(r.filePath,typeof data==='string'?data:Buffer.from(data));const c=cfg();c.towns=path.dirname(r.filePath);save(c);return r.filePath;
});

ipcMain.handle('updateCheck',()=>updates.check());
ipcMain.handle('updateApply',async()=>{
  try{await updates.apply((n,all)=>win?.setProgressBar(n/all));win.webContents.session.flushStorageData();setTimeout(()=>{app.relaunch();app.quit()},900);return{}}
  catch(e){win?.setProgressBar(-1);return{error:e.message}}
});
ipcMain.handle('updateReady',()=>updates.started());
ipcMain.handle('updateAuto',(e,on)=>{const c=cfg();if(typeof on==='boolean'){c.noUpdateCheck=!on;save(c)}return!c.noUpdateCheck});

app.whenReady().then(()=>{
  win=new BrowserWindow({width:1360,height:860,minWidth:720,minHeight:560,backgroundColor:'#bfdfe2',title:'Gablewick',icon:path.join(__dirname,'icon.png'),autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,sandbox:true}});
  win.setMenu(null);win.loadFile(path.join(__dirname,'ui','index.html'));
  win.webContents.setWindowOpenHandler(({url})=>{if(url.startsWith('https://'))shell.openExternal(url);return{action:'deny'}});
  win.webContents.on('will-navigate',e=>e.preventDefault());
  win.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11')win.setFullScreen(!win.isFullScreen())});
});
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
app.on('window-all-closed',()=>app.quit());
