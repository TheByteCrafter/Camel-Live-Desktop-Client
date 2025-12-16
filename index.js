const { app, BrowserWindow } = require("electron");
const path = require('path');

const targetUrl = "https://www.camel1.live/k/home";

const createWindow = () => {

    const win = new BrowserWindow({
        // Set a larger default size for a better viewing experience
        width: 1200, 
        height: 900,
        title: "Camel1 Live Stream Desktop", // Custom title
        
        webPreferences: {
            //  Disable node integration in the renderer
            nodeIntegration: false,
            
            //  Isolate context for safe interaction
            contextIsolation: true, 
            
            // Inject the preload script 
        
            preload: path.join(__dirname, 'preload.js'), 
        }
    });

    win.loadURL(targetUrl);

    win.webContents.openDevTools();
};

app.whenReady().then(() => {
    createWindow();   
});

app.on("window-all-closed", () => {
   
    if (process.platform !== "darwin") {
        app.quit();
    }
});

app.on("activate", () => {
 
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});