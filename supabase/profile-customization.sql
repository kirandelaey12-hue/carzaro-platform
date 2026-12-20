-- CARZARO profile customization migration
-- Run this once in Supabase SQL Editor.
alter table public.profiles add column if not exists background_url text;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('profile-backgrounds','profile-backgrounds',true,8388608,array['image/jpeg','image/png','image/webp'])
on conflict(id) do update set public=true,file_size_limit=8388608,allowed_mime_types=array['image/jpeg','image/png','image/webp'];

drop policy if exists "Public read profile backgrounds" on storage.objects;
create policy "Public read profile backgrounds" on storage.objects for select using(bucket_id='profile-backgrounds');
drop policy if exists "Users upload own profile backgrounds" on storage.objects;
create policy "Users upload own profile backgrounds" on storage.objects for insert to authenticated with check(bucket_id='profile-backgrounds' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "Users update own profile backgrounds" on storage.objects;
create policy "Users update own profile backgrounds" on storage.objects for update to authenticated using(bucket_id='profile-backgrounds' and (storage.foldername(name))[1]=auth.uid()::text) with check(bucket_id='profile-backgrounds' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "Users delete own profile backgrounds" on storage.objects;
create policy "Users delete own profile backgrounds" on storage.objects for delete to authenticated using(bucket_id='profile-backgrounds' and (storage.foldername(name))[1]=auth.uid()::text);
