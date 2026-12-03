-- Ticked — tasks table
-- Run this once in the Supabase SQL Editor for your project.
-- Dashboard → SQL Editor → New query → paste → Run

create table if not exists public.tasks (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  title       text not null check (char_length(title) > 0 and char_length(title) <= 200),
  completed   boolean not null default false,
  created_at  timestamptz not null default now()
);

-- Index speeds up the per-user queries the app always makes
create index if not exists tasks_user_id_idx on public.tasks(user_id);

-- Enable Row Level Security so the anon key can't read anyone else's data
alter table public.tasks enable row level security;

-- Each user can only touch their own rows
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
