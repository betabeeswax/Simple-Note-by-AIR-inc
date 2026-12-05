# Simple Notes by AIR Inc.

A dark-first notes app for the web, Windows, Linux and Android.

## Features

- Create a note automatically when you start typing, even if no note is selected.
- Notes save locally as you type.
- Search, favourites, Trash with 30-day retention, and immediate delete.
- Side toolbar with formatting, highlighting, note colours, print and fullscreen.
- Sticky view displays only the note title and text.
- Optional Supabase email/password sign-in and cloud sync.
- Web version checks for updates automatically.

## Downloads

Open the GitHub Releases page: https://github.com/betabeeswax/Simple-Note-by-AIR-inc/releases

- Windows: install with the EXE (NSIS) or MSI installer.
- Linux: download the AppImage, make it executable with chmod +x, then open it.
- Android: install the APK. Android may ask you to allow installation from your browser or file manager.

Windows builds are not code-signed, so SmartScreen may show a warning.

## Web deployment

Import this repository into Vercel with framework preset Other, no build command, and the repository root as the output directory.

## Cloud sync

The web app uses the AIR Supabase project and the isolated public.simple_notes_web table. It does not write to unrelated app tables. Use the same account on each device to sync. Local notes remain available offline.

Never put a Supabase service-role key in browser code. The app uses the publishable key and row-level security.

## Native app architecture

The Windows, Linux and Android versions use a Tauri 2 native shell around the same HTML/CSS/JavaScript app. This keeps the editor and note behaviour consistent across platforms. Native packages are built by GitHub Actions.

Made by AIR Inc.
