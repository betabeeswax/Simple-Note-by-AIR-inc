#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::{fs, process::Command};
use tauri::Manager;

#[tauri::command]
async fn install_update(app: tauri::AppHandle, url: String) -> Result<(), String> {
    let prefix = "https://github.com/betabeeswax/Simple-Note-by-AIR-inc/releases/download/";
    if !url.starts_with(prefix) || !url.to_ascii_lowercase().ends_with(".exe") {
        return Err("The update link is not a trusted Simple Notes release.".into());
    }

    #[cfg(target_os = "windows")]
    {
        let response = reqwest::get(&url).await.map_err(|e| format!("Download failed: {e}"))?;
        if !response.status().is_success() {
            return Err(format!("Download failed with HTTP {}", response.status()));
        }
        let bytes = response.bytes().await.map_err(|e| format!("Could not read installer: {e}"))?;
        if bytes.len() < 100_000 {
            return Err("The downloaded installer looks incomplete.".into());
        }

        let installer = std::env::temp_dir().join("Simple-Notes-Update.exe");
        fs::write(&installer, &bytes).map_err(|e| format!("Could not save installer: {e}"))?;
        Command::new(&installer)
            .arg("/S")
            .spawn()
            .map_err(|e| format!("Could not start the installer: {e}"))?;
        app.exit(0);
        Ok(())
    }

    #[cfg(not(target_os = "windows"))]
    {
        let _ = (app, url, fs::metadata("")); 
        Err("In-app installation is currently supported on Windows only.".into())
    }
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![install_update])
        .run(tauri::generate_context!())
        .expect("error while running Simple Notes");
}
