const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('desktopAPI',{
  captureScreen:()=>ipcRenderer.invoke('capture-screen'),
  onColorPicked:(callback)=>ipcRenderer.on('color-picked',(_,hex)=>callback(hex))
});