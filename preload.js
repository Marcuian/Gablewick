const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('gablewickApp',Object.fromEntries(['targets','chooseFolder','exportTo','worlds','saveAs','updateCheck','updateApply','updateReady','updateAuto'].map(k=>[k,(...a)=>ipcRenderer.invoke(k,...a)])));
