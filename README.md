# Simple Notes by AIR Inc.

Simple Notes supports local notes and optional username/password sign-in with Supabase cloud sync.

## Downloads

One GitHub Actions workflow builds Android and both Windows desktop versions.

- **Android:** `Simple-Notes-Android.apk` — debug-signed preview; not Play Store signed.
- **Tauri Windows installer:** `Simple-Notes-Tauri-Setup.exe` — smaller download; uses Microsoft WebView2.
- **Tauri Windows portable:** `Simple-Notes-Tauri-Portable.exe`.
- **Electron Windows installer:** `Simple-Notes-Electron-Setup.exe` — includes Chromium.
- **Electron Windows portable:** `Simple-Notes-Electron-Portable.exe` — includes Chromium.

The Tauri and Electron downloads are separate apps. Notes saved locally in one desktop version are not automatically visible in the other. Sign in to the same Simple Notes account on both to use cloud sync.

Windows builds are currently unsigned, so SmartScreen may show a warning.

## Web app

The web app is deployed on Vercel.

Made by AIR Inc.
