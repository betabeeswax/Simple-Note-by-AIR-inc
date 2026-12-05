const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 900,
    minHeight: 620,
    backgroundColor: '#101722',
    title: 'Simple Notes — AIR Inc.',
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'src-tauri', 'icons', 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'electron-preload.cjs'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    // Sticky View uses window.open('about:blank') and writes the note into it.
    // Allow only that blank in-app popup; keep external links in the system browser.
    if (url === 'about:blank') {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          width: 360,
          height: 220,
          minWidth: 180,
          backgroundColor: '#172231',
          autoHideMenuBar: true,
          icon: path.join(__dirname, 'src-tauri', 'icons', 'icon.ico'),
          webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true
          }
        }
      };
    }
    if (/^https?:\/\//i.test(url)) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });
  mainWindow.on('closed', () => { mainWindow = null; });
}

ipcMain.handle('simple-notes:set-size', (_event, width, height) => {
  if (mainWindow) mainWindow.setSize(Math.round(width), Math.round(height));
});
ipcMain.handle('simple-notes:set-min-size', (_event, width, height) => {
  if (mainWindow) mainWindow.setMinimumSize(Math.round(width), Math.round(height));
});
ipcMain.handle('simple-notes:set-resizable', (_event, value) => {
  if (mainWindow) mainWindow.setResizable(Boolean(value));
});

app.whenReady().then(() => {
  app.setAppUserModelId('com.airinc.simplenotes.electron');
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
