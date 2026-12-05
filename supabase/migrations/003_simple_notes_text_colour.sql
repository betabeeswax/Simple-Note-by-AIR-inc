-- Add text colour syncing without touching existing notes or other app tables.
alter table public.simple_notes_web
  add column if not exists text_colour text not null default '#eaf1fa';
