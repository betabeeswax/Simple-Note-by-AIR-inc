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
  air: { openStickyWindow: noteId => ipcRenderer.invoke('simple-notes:open-sticky', noteId) },
  window: {
    LogicalSize,
    getCurrentWindow: () => currentWindow
  }
});
