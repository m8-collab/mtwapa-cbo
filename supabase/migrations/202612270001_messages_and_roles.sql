alter table public.admin_profiles
  add column if not exists role text not null default 'admin'
    check (role in ('admin', 'super_admin'));

-- Promote the earliest existing administrator when this migration is applied.
update public.admin_profiles
set role = 'super_admin'
where role = 'admin'
  and not exists (select 1 from public.admin_profiles where role = 'super_admin')
  and id = (
    select id
    from public.admin_profiles
    where role = 'admin'
    order by created_at asc
    limit 1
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

alter table public.contact_messages enable row level security;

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

grant insert on public.contact_messages to anon, authenticated;
grant select, update on public.contact_messages to authenticated;
