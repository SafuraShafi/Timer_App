// main process, creates app window

const path = require('path');
const { app, BrowserWindow, ipcMain } = require('electron');

let mainWindow;

require('electron-reload')(__dirname);

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 338,
    height: 370,
    // autoHideMenuBar: true,
    frame: false, 
    resizable: false, 
    transparent: false,
    frame: false,
    hasShadow: true,

    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      // nodeIntegration: true,
      contextIsolation: true,
    }
  });

  mainWindow.loadFile('index.html');

  ipcMain.on('close', () => {
    mainWindow.close();
  });
}

app.whenReady().then(createWindow);