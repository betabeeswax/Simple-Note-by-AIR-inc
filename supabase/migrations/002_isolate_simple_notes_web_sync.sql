-- Simple Notes web client sync schema, isolated from the existing chat and note tables.
-- Per-user RLS; browser clients use only the publishable key.
drop policy if exists "Users can read their own Simple Notes" on public.simple_notes;
drop policy if exists "Users can create their own Simple Notes" on public.simple_notes;
drop policy if exists "Users can update their own Simple Notes" on public.simple_notes;
drop policy if exists "Users can delete their own Simple Notes" on public.simple_notes;
create table if not exists public.simple_notes_web (
 id text primary key,
 user_id uuid not null references auth.users(id) on delete cascade,
 title text not null default '',
 body text not null default '',
 colour text not null default '#172231',
 starred boolean not null default false,
 deleted boolean not null default false,
 deleted_at timestamptz,
 updated_at timestamptz not null default now()
);
alter table public.simple_notes_web enable row level security;
create policy "Users can read their own web notes" on public.simple_notes_web
 for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users can create their own web notes" on public.simple_notes_web
 for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users can update their own web notes" on public.simple_notes_web
 for update to authenticated using ((select auth.uid()) = user_id)
 with check ((select auth.uid()) = user_id);
create policy "Users can delete their own web notes" on public.simple_notes_web
 for delete to authenticated using ((select auth.uid()) = user_id);
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.simple_notes_web to authenticated;
do $$
begin
 if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='simple_notes_web') then
  alter publication supabase_realtime add table public.simple_notes_web;
 end if;
end $$;
