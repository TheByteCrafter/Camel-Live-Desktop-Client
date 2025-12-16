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
            // SECURITY BEST PRACTICE: Disable node integration in the renderer (website)
            nodeIntegration: false,
            
            // SECURITY BEST PRACTICE: Isolate context for safe interaction
            contextIsolation: true, 
            
            // *** CRUCIAL TWEAK: Inject the preload script ***
            // This runs your preload.js file before the website content loads
            preload: path.join(__dirname, 'preload.js'), 
        }
    });

    win.loadURL(targetUrl);
    
    // Optional: Open DevTools on start for easy debugging of your CSS/JS tweaks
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
    // Standard Electron behavior: On macOS, re-create a window when the dock icon is clicked
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});