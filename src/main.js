const { app, BrowserWindow, ipcMain, desktopCapturer, screen } = require('electron');
const path = require('path');
let mainWindow, overlayWindow;
function createWindow(){
  mainWindow = new BrowserWindow({width:430,height:560,minWidth:390,minHeight:500,resizable:true,autoHideMenuBar:true,backgroundColor:'#0c1422',title:'Mini Renk Seçici',
    webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false}});
  mainWindow.loadFile(path.join(__dirname,'index.html'));
}
app.whenReady().then(()=>{createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
ipcMain.handle('capture-screen',async()=>{
  const primary=screen.getPrimaryDisplay();
  const sources=await desktopCapturer.getSources({types:['screen'],thumbnailSize:{width:Math.round(primary.size.width*primary.scaleFactor),height:Math.round(primary.size.height*primary.scaleFactor)}});
  const source=sources.find(s=>s.display_id===String(primary.id))||sources[0];
  if(!source||source.thumbnail.isEmpty())throw new Error('Ekran görüntüsü alınamadı.');
  if(overlayWindow&&!overlayWindow.isDestroyed())overlayWindow.close();
  overlayWindow=new BrowserWindow({x:primary.bounds.x,y:primary.bounds.y,width:primary.bounds.width,height:primary.bounds.height,frame:false,fullscreen:true,alwaysOnTop:true,skipTaskbar:true,backgroundColor:'#000000',
    webPreferences:{preload:path.join(__dirname,'overlay-preload.js'),contextIsolation:true,nodeIntegration:false}});
  await overlayWindow.loadFile(path.join(__dirname,'overlay.html'));
  overlayWindow.webContents.send('screen-image',source.thumbnail.toDataURL());
  overlayWindow.on('closed',()=>{overlayWindow=null;});
  return true;
});
ipcMain.on('screen-color-picked',(_,hex)=>{
  if(mainWindow&&!mainWindow.isDestroyed())mainWindow.webContents.send('color-picked',hex);
  if(overlayWindow&&!overlayWindow.isDestroyed())overlayWindow.close();
});
ipcMain.on('cancel-screen-pick',()=>{if(overlayWindow&&!overlayWindow.isDestroyed())overlayWindow.close();});