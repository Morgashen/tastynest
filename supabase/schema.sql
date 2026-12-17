create table if not exists recipes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text,
  category text not null,
  cook_time integer not null default 30,
  rating numeric(2,1) not null default 5,
  ingredients jsonb not null default '[]'::jsonb,
  instructions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.meal_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day_of_week text not null,
  meal_type text not null default 'dinner',
  recipe_key integer not null,
  created_at timestamptz not null default now()
);

create table if not exists public.favorite_recipes (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  recipe_key integer not null,
  primary key (user_id, recipe_key)
);

create table if not exists public.recipe_ratings (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  recipe_key integer not null,
  rating smallint not null check (rating between 1 and 5),
  primary key (user_id, recipe_key)
);

alter table meal_plans
  add column if not exists user_id uuid default auth.uid()
  references auth.users(id) on delete cascade;

alter table meal_plans
  add column if not exists recipe_key integer;

alter table meal_plans
  add column if not exists meal_type text not null default 'dinner';

create unique index if not exists meal_plans_user_day_unique
  on meal_plans (user_id, day_of_week);

alter table recipes enable row level security;
alter table public.meal_plans enable row level security;
alter table public.favorite_recipes enable row level security;
alter table public.recipe_ratings enable row level security;

revoke all on table public.meal_plans from anon, authenticated;
grant select, insert, update, delete on table public.meal_plans to authenticated;

revoke all on table public.favorite_recipes from anon, authenticated;
grant select, insert, update, delete on table public.favorite_recipes to authenticated;

revoke all on table public.recipe_ratings from anon, authenticated;
grant select, insert, update on table public.recipe_ratings to authenticated;

drop policy if exists "Users can read their own meal plans" on public.meal_plans;
drop policy if exists "Users can add their own meal plans" on public.meal_plans;
drop policy if exists "Users can update their own meal plans" on public.meal_plans;
drop policy if exists "Users can delete their own meal plans" on public.meal_plans;
drop policy if exists "Meal plans are public" on public.meal_plans;

create policy "Users can read their own meal plans" on public.meal_plans
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can add their own meal plans" on public.meal_plans
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own meal plans" on public.meal_plans
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own meal plans" on public.meal_plans
  for delete to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can read their own favorites" on public.favorite_recipes;
drop policy if exists "Users can add their own favorites" on public.favorite_recipes;
drop policy if exists "Users can update their own favorites" on public.favorite_recipes;
drop policy if exists "Users can delete their own favorites" on public.favorite_recipes;

create policy "Users can read their own favorites" on public.favorite_recipes
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can add their own favorites" on public.favorite_recipes
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own favorites" on public.favorite_recipes
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own favorites" on public.favorite_recipes
  for delete to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can read their own recipe ratings" on public.recipe_ratings;
drop policy if exists "Users can add their own recipe ratings" on public.recipe_ratings;
drop policy if exists "Users can update their own recipe ratings" on public.recipe_ratings;

create policy "Users can read their own recipe ratings" on public.recipe_ratings
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can add their own recipe ratings" on public.recipe_ratings
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own recipe ratings" on public.recipe_ratings
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Recipes are public" on recipes;
create policy "Recipes are public" on recipes
  for select using (true);
