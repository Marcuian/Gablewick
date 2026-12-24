const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('gablewickApp',Object.fromEntries(['targets','chooseFolder','exportTo','saveAs'].map(k=>[k,(...a)=>ipcRenderer.invoke(k,...a)])));
