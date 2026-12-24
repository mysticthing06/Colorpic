const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('pickerAPI',{
  onImage:(callback)=>ipcRenderer.on('screen-image',(_,data)=>callback(data)),
  pick:(hex)=>ipcRenderer.send('screen-color-picked',hex),
  cancel:()=>ipcRenderer.send('cancel-screen-pick')
});