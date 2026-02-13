-- Create tables and RLS policies

-- 1. GROUPS TABLE
create table if not exists public.groups (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  invite_code text unique not null,
  created_at timestamptz default now() not null
);

alter table public.groups enable row level security;

create policy "Groups are viewable by everyone (needed for joining)"
  on public.groups for select
  using ( true );

create policy "Authenticated users can create groups"
  on public.groups for insert
  with check ( auth.role() = 'authenticated' );

-- 2. PROFILES TABLE (extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text,
  group_id uuid references public.groups(id),
  created_at timestamptz default now() not null
);

alter table public.profiles enable row level security;

create policy "Users can view self"
  on public.profiles for select
  using ( auth.uid() = id );

create policy "Users can update self"
  on public.profiles for update
  using ( auth.uid() = id );

create policy "Group members can view other members in same group"
  on public.profiles for select
  using (
    group_id in (
      select group_id from public.profiles where id = auth.uid()
    )
  );

-- Helper to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to create profile on signup
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 3. BLUEPRINTS TABLE (Static Catalog)
create table if not exists public.blueprints (
  id int primary key, -- 1..77
  name text not null,
  grid_row int not null,
  grid_col int not null,
  sort_index int not null,
  active boolean default true,
  created_at timestamptz default now() not null
);

alter table public.blueprints enable row level security;

create policy "Blueprints are viewable by everyone"
  on public.blueprints for select
  using ( true );

-- 4. USER_BLUEPRINTS TABLE (Ownership)
create table if not exists public.user_blueprints (
  user_id uuid references public.profiles(id) on delete cascade not null,
  blueprint_id int references public.blueprints(id) not null,
  owned boolean default false,
  extras int default 0,
  updated_at timestamptz default now() not null,
  primary key (user_id, blueprint_id)
);

alter table public.user_blueprints enable row level security;

create policy "Users can view own data"
  on public.user_blueprints for select
  using ( auth.uid() = user_id );

create policy "Users can update own data"
  on public.user_blueprints for insert
  with check ( auth.uid() = user_id );

create policy "Users can update own data update"
  on public.user_blueprints for update
  using ( auth.uid() = user_id );

create policy "Group members can view others data"
  on public.user_blueprints for select
  using (
    exists (
      select 1 from public.profiles me
      join public.profiles them on me.group_id = them.group_id
      where me.id = auth.uid() and them.id = user_blueprints.user_id
    )
  );

-- 5. OCR_IMPORTS TABLE
create table if not exists public.ocr_imports (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  created_at timestamptz default now() not null,
  source_type text default 'image',
  ocr_text text,
  matched_blueprint_ids int[],
  confidence_summary jsonb
);

alter table public.ocr_imports enable row level security;

create policy "Users can view/create own imports"
  on public.ocr_imports for all
  using ( auth.uid() = user_id );

