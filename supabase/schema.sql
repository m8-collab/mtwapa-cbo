create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'admin'
    check (role in ('admin', 'super_admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  is_read boolean not null default false,
  read_at timestamptz,
  read_by uuid references public.admin_profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.news_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  date text not null,
  body text[] not null default '{}',
  image_url text,
  image_public_id text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  src text not null,
  alt text not null default '',
  caption text not null,
  cloudinary_public_id text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.gallery_videos (
  id uuid primary key default gen_random_uuid(),
  src text not null,
  alt text not null default '',
  caption text not null,
  storage_path text not null unique,
  category text not null default 'community'
    check (category in (
      'community',
      'senior-league-18-plus',
      'junior-league-u17-u14',
      'ladies-league',
      'beach-soccer-tournaments',
      '7-a-side-turf-tournaments'
    )),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.film_art_items (
  id uuid primary key default gen_random_uuid(),
  src text,
  alt text not null default '',
  caption text not null,
  link_url text,
  link_label text not null default 'View content',
  cloudinary_public_id text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.program_media (
  id uuid primary key default gen_random_uuid(),
  category text not null
    check (category in (
      'sports',
      'film-and-arts',
      'scholarship',
      'advertising',
      'youth-empowerment',
      'economic-empowerment'
    )),
  media_type text not null check (media_type in ('photo', 'video_link')),
  title text not null,
  src text,
  alt text not null default '',
  cloudinary_public_id text,
  link_url text,
  link_label text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  check (
    (media_type = 'photo' and src is not null and cloudinary_public_id is not null)
    or
    (media_type = 'video_link' and link_url is not null)
  )
);

alter table public.news_posts
  add column if not exists image_public_id text;

insert into storage.buckets (id, name, public, allowed_mime_types)
values (
  'gallery-videos',
  'gallery-videos',
  true,
  array['video/mp4', 'video/webm', 'video/quicktime']
)
on conflict (id) do update
set public = excluded.public,
    allowed_mime_types = excluded.allowed_mime_types;

-- After creating an admin user in Supabase Authentication, add them here:
-- insert into public.admin_profiles (id, email)
-- select id, email from auth.users where email = 'admin@example.com'
-- on conflict (id) do nothing;
-- Set one approved account as the super admin:
-- update public.admin_profiles set role = 'super_admin'
-- where email = 'superadmin@example.com';

alter table public.admin_profiles enable row level security;
alter table public.contact_messages enable row level security;
alter table public.news_posts enable row level security;
alter table public.gallery_photos enable row level security;
alter table public.gallery_videos enable row level security;
alter table public.film_art_items enable row level security;
alter table public.program_media enable row level security;

drop policy if exists "Admins can read their own profile" on public.admin_profiles;
create policy "Admins can read their own profile"
on public.admin_profiles for select
to authenticated
using (id = auth.uid());

drop policy if exists "Public can submit contact messages" on public.contact_messages;
create policy "Public can submit contact messages"
on public.contact_messages for insert
to anon, authenticated
with check (true);

drop policy if exists "Admins can read contact messages" on public.contact_messages;
create policy "Admins can read contact messages"
on public.contact_messages for select
to authenticated
using (exists (select 1 from public.admin_profiles where id = auth.uid()));

drop policy if exists "Admins can update contact messages" on public.contact_messages;
create policy "Admins can update contact messages"
on public.contact_messages for update
to authenticated
using (exists (select 1 from public.admin_profiles where id = auth.uid()))
with check (exists (select 1 from public.admin_profiles where id = auth.uid()));

drop policy if exists "Public can read published news" on public.news_posts;
create policy "Public can read published news"
on public.news_posts for select
to anon, authenticated
using (published = true);

drop policy if exists "Admins can manage news" on public.news_posts;
create policy "Admins can manage news"
on public.news_posts for all
to authenticated
using (exists (select 1 from public.admin_profiles where id = auth.uid()))
with check (exists (select 1 from public.admin_profiles where id = auth.uid()));

drop policy if exists "Public can read gallery" on public.gallery_photos;
create policy "Public can read gallery"
on public.gallery_photos for select
to anon, authenticated
using (true);

drop policy if exists "Admins can manage gallery" on public.gallery_photos;
create policy "Admins can manage gallery"
on public.gallery_photos for all
to authenticated
using (exists (select 1 from public.admin_profiles where id = auth.uid()))
with check (exists (select 1 from public.admin_profiles where id = auth.uid()));

drop policy if exists "Public can read gallery videos" on public.gallery_videos;
create policy "Public can read gallery videos"
on public.gallery_videos for select
to anon, authenticated
using (true);

drop policy if exists "Admins can manage gallery videos" on public.gallery_videos;
create policy "Admins can manage gallery videos"
on public.gallery_videos for all
to authenticated
using (exists (select 1 from public.admin_profiles where id = auth.uid()))
with check (exists (select 1 from public.admin_profiles where id = auth.uid()));

drop policy if exists "Public can read Film and Arts items" on public.film_art_items;
create policy "Public can read Film and Arts items"
on public.film_art_items for select
to anon, authenticated
using (true);

drop policy if exists "Admins can manage Film and Arts items" on public.film_art_items;
create policy "Admins can manage Film and Arts items"
on public.film_art_items for all
to authenticated
using (exists (select 1 from public.admin_profiles where id = auth.uid()))
with check (exists (select 1 from public.admin_profiles where id = auth.uid()));

drop policy if exists "Public can read What We Do media" on public.program_media;
create policy "Public can read What We Do media"
on public.program_media for select
to anon, authenticated
using (true);

drop policy if exists "Admins can manage What We Do media" on public.program_media;
create policy "Admins can manage What We Do media"
on public.program_media for all
to authenticated
using (exists (select 1 from public.admin_profiles where id = auth.uid()))
with check (exists (select 1 from public.admin_profiles where id = auth.uid()));

drop policy if exists "Public can read gallery video files" on storage.objects;
create policy "Public can read gallery video files"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'gallery-videos');

drop policy if exists "Admins can upload gallery video files" on storage.objects;
create policy "Admins can upload gallery video files"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'gallery-videos'
  and exists (select 1 from public.admin_profiles where id = auth.uid())
);

drop policy if exists "Admins can delete gallery video files" on storage.objects;
create policy "Admins can delete gallery video files"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'gallery-videos'
  and exists (select 1 from public.admin_profiles where id = auth.uid())
);

grant select on public.news_posts, public.gallery_photos, public.gallery_videos to anon, authenticated;
grant insert, update, delete on public.news_posts, public.gallery_photos, public.gallery_videos to authenticated;
grant select on public.admin_profiles to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select, update on public.contact_messages to authenticated;
grant select on public.film_art_items, public.program_media to anon, authenticated;
grant insert, update, delete on public.film_art_items, public.program_media to authenticated;