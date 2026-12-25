// Brings the installed app up to date from the project on GitHub. Only files that changed are fetched, and nothing is
// replaced until every one of them has arrived and matches the list in update.json.
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const SOURCE='https://raw.githubusercontent.com/Marcuian/Gablewick/', NEW='.update-new', OLD='.update-old';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const newer=(a,b)=>{const p=v=>String(v).split('.').map(Number),x=p(a),y=p(b);for(let i=0;i<3;i++)if((x[i]||0)!==(y[i]||0))return(x[i]||0)>(y[i]||0);return false};
const goodPath=f=>typeof f==='string'&&/^(main|preload|updater)\.js$|^icon\.png$|^ui\/(fonts\/)?[A-Za-z0-9][\w-]*(\.[\w-]+)+$/.test(f)&&!f.includes('..');
function readList(text){ // refuses anything that is not a plain list of app files
  const m=JSON.parse(text);if(!/^\d+\.\d+\.\d+$/.test(m.version)||!m.files||typeof m.files!=='object')throw Error('The list of files is not valid.');
  for(const[f,h]of Object.entries(m.files))if(!goodPath(f)||!/^[0-9a-f]{64}$/.test(h))throw Error('The list of files is not valid.');
  if(!m.files['main.js']||!m.files['updater.js']||!m.files['ui/index.html'])throw Error('The list of files is not complete.');
  return{version:m.version,shell:Number(m.shell)||0,notes:Array.isArray(m.notes)?m.notes.map(String).slice(0,12):[],files:m.files};
}
module.exports=function updater({dir,fetch,shell=0,source=SOURCE}){
  const at=(...p)=>path.join(dir,...p),drop=p=>fs.rmSync(at(p),{recursive:true,force:true}),version=()=>JSON.parse(fs.readFileSync(at('package.json'),'utf8')).version;
  const fromSource=()=>fs.existsSync(at('.git'))||fs.existsSync(at('src')); // a copy of the project itself is kept up to date with git
  const get=async u=>{const r=await fetch(source+u,{cache:'no-store',signal:AbortSignal.timeout(60000)});if(r.status===404)return null;if(!r.ok)throw Error('GitHub answered '+r.status+'.');return Buffer.from(await r.arrayBuffer())};
  let found=null;
  async function check(){
    const now=version();found=null;if(fromSource())return{version:now,source:true};
    const a=await get('main/update.json'),m=a&&readList(a.toString('utf8'));if(!m||!newer(m.version,now))return{version:now};
    const b=await get('v'+m.version+'/update.json');if(!b)return{version:now}; // sent to GitHub, but its tag is not there yet
    const t=readList(b.toString('utf8'));if(t.version!==m.version)return{version:now};
    if(shell&&t.shell>shell)return{version:now,next:t.version,notes:t.notes,fresh:true};
    found=t;return{version:now,next:t.version,notes:t.notes};
  }
  const put=(f,b)=>{fs.mkdirSync(path.dirname(at(f)),{recursive:true});fs.writeFileSync(at(f),b)};
  const setVersion=v=>put('package.json',fs.readFileSync(at('package.json'),'utf8').replace(/("version"\s*:\s*")[^"]*/,(_,a)=>a+v));
  async function apply(progress=()=>{}){
    if(!found||fromSource())throw Error('There is no update to install.');const m=found,from=version();
    try{drop(NEW);fs.mkdirSync(at(NEW))}catch(e){throw Error('This folder can’t be changed: '+dir)}
    try{
      const todo=Object.entries(m.files).filter(([f,h])=>!fs.existsSync(at(f))||hash(fs.readFileSync(at(f)))!==h);let n=0;
      for(const[f,h]of todo){progress(++n,todo.length);const b=await get('v'+m.version+'/'+f);if(!b)throw Error('GitHub does not have '+f+' yet. Try again later.');if(hash(b)!==h)throw Error(f+' did not arrive whole. Try again later.');put(path.join(NEW,f),b)}
      // everything is here: keep the old files, then swap
      drop(OLD);const files=todo.map(([f])=>f),had=files.filter(f=>fs.existsSync(at(f)));for(const f of had)put(path.join(OLD,f),fs.readFileSync(at(f)));
      put(path.join(OLD,'state.json'),JSON.stringify({from,to:m.version,had,added:files.filter(f=>!had.includes(f)),starts:0}));
      try{for(const f of files)put(f,fs.readFileSync(at(NEW,f)));setVersion(m.version)}catch(e){back();throw Error('The new files could not be written, so the old version was put back.')}
      return m.version;
    }finally{try{drop(NEW)}catch{}}
  }
  const state=()=>{try{return JSON.parse(fs.readFileSync(at(OLD,'state.json'),'utf8'))}catch{return null}};
  function back(){const s=state();if(!s)return false;for(const f of s.had)if(goodPath(f))put(f,fs.readFileSync(at(OLD,f)));for(const f of s.added)if(goodPath(f))fs.rmSync(at(f),{force:true});setVersion(s.from);drop(OLD);return true}
  // a new version that twice fails to show its window is taken back
  function starting(){const s=state();if(!s)return false;if(s.starts>=2)return back();s.starts++;put(path.join(OLD,'state.json'),JSON.stringify(s));return false}
  const started=()=>{try{drop(OLD)}catch{}};
  return{check,apply,starting,started,version};
};
Object.assign(module.exports,{newer,goodPath,readList,hash});
