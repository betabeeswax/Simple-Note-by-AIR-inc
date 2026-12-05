create table if not exists public.simple_notes_usernames (
  username_key text primary key
    check (username_key ~ '^[a-z0-9_-]{3,24}$'),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.simple_notes_usernames enable row level security;
revoke all on table public.simple_notes_usernames from anon, authenticated;
grant all on table public.simple_notes_usernames to service_role;
