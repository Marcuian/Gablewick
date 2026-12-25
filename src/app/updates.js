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
