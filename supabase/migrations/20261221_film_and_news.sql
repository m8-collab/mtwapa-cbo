alter table public.news_posts
  add column if not exists image_public_id text;

create table if not exists public.film_art_items (
  id uuid primary key default gen_random_uuid(),
  src text not null,
  alt text not null default '',
  caption text not null,
  link_url text not null,
  link_label text not null default 'View content',
  cloudinary_public_id text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.film_art_items enable row level security;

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

grant select on public.film_art_items to anon, authenticated;
grant insert, update, delete on public.film_art_items to authenticated;
