const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
  });
  win.loadFile('index.html'); // later you’ll add your HTML app here
}

app.whenReady().then(createWindow);
