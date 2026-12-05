-- Simple Notes tables are separate from all existing AIR/chat application tables.
-- Review and apply this migration in the Supabase SQL editor before enabling cloud sync.
create table if not exists public.simple_notes (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default '',
  body text not null default '',
  colour text not null default 'blue',
  starred boolean not null default false,
  deleted boolean not null default false,
  deleted_at timestamptz,
  updated_at timestamptz not null default now()
);
alter table public.simple_notes enable row level security;
create policy "Users can read their own Simple Notes"
  on public.simple_notes for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Users can create their own Simple Notes"
  on public.simple_notes for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Users can update their own Simple Notes"
  on public.simple_notes for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Users can delete their own Simple Notes"
  on public.simple_notes for delete to authenticated
  using ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.simple_notes to authenticated;
