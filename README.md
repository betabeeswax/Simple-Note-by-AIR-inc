# Simple Notes by AIR Inc.

A clean, dark-first notes app designed for the web and for future Android, Windows 11 and Linux builds.

## First version

- Create, edit and auto-save notes locally in your browser.
- Search notes, favourite them from the note list, and move notes to Trash from the note options menu. Trash is automatically cleared after 30 days, with a Delete now option.
- Export and import JSON backups.
- Responsive layout and installable PWA shell.
- Optional Supabase email/password account sign-in and cloud sync.
- A basic pop-out sticky view for desktop browsers.

## Deploy the web version to Vercel

1. Import this GitHub repository into Vercel.
2. Set the project framework preset to **Other** (static site).
3. Leave the build command and output directory empty.
4. Deploy. The app entry point is `index.html`.

## Enable account sync

The app uses the existing AIR Supabase project, but its notes live in a separate `simple_notes_web` table. It does not write to the existing `simple_notes` or chat tables. Existing chat tables are not changed.

1. Open the Supabase SQL Editor for project `zdmkuookuljcintzgzrh`.
2. The isolated `simple_notes_web` table, per-user RLS policies and Realtime publication have already been created in the connected Supabase project. The reproducible migration is `supabase/migrations/002_isolate_simple_notes_web_sync.sql`.
3. In Supabase project API settings, copy the **publishable key** (or legacy anon key).
4. Replace `PASTE_YOUR_SUPABASE_PUBLISHABLE_KEY_HERE` in `index.html`.
5. In Supabase Auth URL settings, add your Vercel production URL to the allowed redirect/site URLs.

Never put a Supabase service-role or secret key in browser code. The migration uses row-level security so signed-in users can access only their own rows.

## Important first-version notes

- Cloud sign-in and sync are wired to `simple_notes_web`; finish deployment by adding the Vercel URL to Supabase Auth's allowed site/redirect URLs. The app keeps local notes as an offline copy.
- This initial web build is not yet the native Android/Windows/Linux application. Native builds and true OS-level sticky windows are the next milestone.
- The pop-out sticky view is a border-free browser window sized to its note content; native OS always-on-top support is part of the desktop app milestone.
- This first sync pass uses last-updated-wins merging; conflict history and richer offline sync are planned.
- The release workflow creates a versioned ZIP of the web app and publishes it as a GitHub Release after a push to `main`.

Made by AIR Inc.