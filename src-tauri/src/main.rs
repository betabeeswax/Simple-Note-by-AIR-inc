#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::{fs, process::Command};
use tauri::{Manager, WebviewUrl, WebviewWindowBuilder};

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

#[tauri::command]
async fn open_sticky_window(app: tauri::AppHandle, note_id: String) -> Result<(), String> {
    if note_id.is_empty() || note_id.len() > 100 || !note_id.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_') {
        return Err("Invalid note ID.".into());
    }
    let label = format!("sticky-{}", note_id);
    if let Some(window) = app.get_webview_window(&label) {
        window.set_focus().map_err(|e| e.to_string())?;
        return Ok(());
    }
    let init_script = format!("window.__SIMPLE_NOTES_STICKY_ID = '{}';", note_id);
    WebviewWindowBuilder::new(&app, &label, WebviewUrl::App("sticky.html".into()))
        .initialization_script(init_script)
        .title("Sticky Note — Simple Notes")
        .inner_size(360.0, 300.0)
        .min_inner_size(220.0, 180.0)
        .always_on_top(true)
        .resizable(true)
        .build()
        .map_err(|e| format!("Could not open sticky note: {e}"))?;
    Ok(())
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![install_update, open_sticky_window])
        .run(tauri::generate_context!())
        .expect("error while running Simple Notes");
}
