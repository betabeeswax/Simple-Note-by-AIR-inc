const { contextBridge, ipcRenderer } = require('electron');

class LogicalSize {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
}

const currentWindow = {
  setSize: size => ipcRenderer.invoke('simple-notes:set-size', size.width, size.height),
  setMinSize: size => ipcRenderer.invoke('simple-notes:set-min-size', size.width, size.height),
  setResizable: value => ipcRenderer.invoke('simple-notes:set-resizable', value)
};

contextBridge.exposeInMainWorld('__TAURI__', {
  window: {
    LogicalSize,
    getCurrentWindow: () => currentWindow
  }
});
