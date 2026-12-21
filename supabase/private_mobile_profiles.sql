-- Run in the intended Supabase project's SQL editor before enabling the login UI.
-- This stores a self-reported, unverified number. No public access is permitted.
begin;
create table if not exists public.private_mobile_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  mobile text not null check (mobile ~ '^\+91[6-9][0-9]{9}$')
);
alter table public.private_mobile_profiles enable row level security;
revoke all on table public.private_mobile_profiles from public, anon, authenticated;
grant select, insert, update, delete on table public.private_mobile_profiles to authenticated;
drop policy if exists "mobile_select_own" on public.private_mobile_profiles;
create policy "mobile_select_own" on public.private_mobile_profiles for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "mobile_insert_own" on public.private_mobile_profiles;
create policy "mobile_insert_own" on public.private_mobile_profiles for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "mobile_update_own" on public.private_mobile_profiles;
create policy "mobile_update_own" on public.private_mobile_profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "mobile_delete_own" on public.private_mobile_profiles;
create policy "mobile_delete_own" on public.private_mobile_profiles for delete to authenticated using ((select auth.uid()) = user_id);
commit;
