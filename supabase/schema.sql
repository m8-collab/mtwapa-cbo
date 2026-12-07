create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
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

-- After creating an admin user in Supabase Authentication, add them here:
-- insert into public.admin_profiles (id, email)
-- select id, email from auth.users where email = 'admin@example.com'
-- on conflict (id) do nothing;

alter table public.admin_profiles enable row level security;
alter table public.news_posts enable row level security;
alter table public.gallery_photos enable row level security;

drop policy if exists "Admins can read their own profile" on public.admin_profiles;
create policy "Admins can read their own profile"
on public.admin_profiles for select
to authenticated
using (id = auth.uid());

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
grant select on public.news_posts, public.gallery_photos to anon, authenticated;
grant insert, update, delete on public.news_posts, public.gallery_photos to authenticated;
grant select on public.admin_profiles to authenticated;