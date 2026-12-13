-- Ticked — full schema
-- Run this in Supabase SQL Editor: Dashboard → SQL Editor → New query → Run
-- If you already ran a previous version, run the migration at the bottom instead.

-- ─── profiles ──────────────────────────────────────────────────────────────────
-- One row per user, created automatically by the trigger below.
-- username is nullable so the row exists even before the user picks a name.

create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text check (char_length(username) between 1 and 50),
  created_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can read their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Trigger: insert a profile row every time someone signs up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── tasks ─────────────────────────────────────────────────────────────────────

create table if not exists public.tasks (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  title       text not null check (char_length(title) between 1 and 200),
  completed   boolean not null default false,
  created_at  timestamptz not null default now()
);

create index if not exists tasks_user_id_idx on public.tasks(user_id);

alter table public.tasks enable row level security;

create policy "Users can read their own tasks"
  on public.tasks for select
  using (auth.uid() = user_id);

create policy "Users can insert their own tasks"
  on public.tasks for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own tasks"
  on public.tasks for update
  using (auth.uid() = user_id);

create policy "Users can delete their own tasks"
  on public.tasks for delete
  using (auth.uid() = user_id);


-- ─── migration (if upgrading from the original single-table schema) ─────────────
-- Only run this block if the tasks table already exists and you're adding profiles:
--
-- create table if not exists public.profiles ( ... );  -- same as above
-- alter table public.profiles enable row level security;
-- create policy ... (same as above)
-- create or replace function public.handle_new_user() ... (same as above)
-- create or replace trigger on_auth_user_created ... (same as above)
--
-- For existing users (already signed up before the trigger existed):
-- insert into public.profiles (id)
--   select id from auth.users
--   on conflict do nothing;
