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

alter table public.program_media enable row level security;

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

grant select on public.program_media to anon, authenticated;
grant insert, update, delete on public.program_media to authenticated;
