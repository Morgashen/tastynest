grant select, insert, update, delete on table public.favorite_recipes to authenticated;

drop policy if exists "Users can update their own favorites" on public.favorite_recipes;
create policy "Users can update their own favorites" on public.favorite_recipes
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
