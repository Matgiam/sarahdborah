-- ==================================================================
--  Sarah Dborah — schéma Supabase
--  À exécuter dans Supabase → SQL Editor (une seule fois).
-- ==================================================================

-- ------------------------------------------------------------------
--  1. Administrateurs
-- ------------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------------
--  2. Contenu du site (un seul document JSON)
-- ------------------------------------------------------------------
create table if not exists public.site_content (
  id text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

insert into public.site_content (id, data)
values ('main', '{}'::jsonb)
on conflict (id) do nothing;

-- ------------------------------------------------------------------
--  3. Helper : l'utilisateur connecté est-il administrateur ?
-- ------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ------------------------------------------------------------------
--  4. Row Level Security
-- ------------------------------------------------------------------
alter table public.admins enable row level security;
alter table public.site_content enable row level security;

-- Droits de table. Les politiques RLS ci-dessous limitent ensuite les lignes
-- accessibles ; sans ces GRANT, PostgREST renvoie « permission denied »
-- avant même d'appliquer RLS.
grant usage on schema public to anon, authenticated, service_role;

grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;
grant all on public.site_content to service_role;

grant select on public.admins to authenticated;
grant all on public.admins to service_role;

grant execute on function public.is_admin() to anon, authenticated, service_role;

-- Un admin peut lire sa propre ligne (utile quand la clé service_role
-- n'est pas configurée).
drop policy if exists "Admins can read their own row" on public.admins;
create policy "Admins can read their own row"
  on public.admins
  for select
  to authenticated
  using (user_id = auth.uid());

-- Tout le monde peut lire le contenu public.
drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
  on public.site_content
  for select
  to anon, authenticated
  using (id = 'main');

-- Seuls les admins peuvent écrire.
drop policy if exists "Admins can insert site content" on public.site_content;
create policy "Admins can insert site content"
  on public.site_content
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update site content" on public.site_content;
create policy "Admins can update site content"
  on public.site_content
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete site content" on public.site_content;
create policy "Admins can delete site content"
  on public.site_content
  for delete
  to authenticated
  using (public.is_admin());

-- ------------------------------------------------------------------
--  5. Stockage des médias (photos + audios)
-- ------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "Public can read media" on storage.objects;
create policy "Public can read media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'media');

drop policy if exists "Admins can upload media" on storage.objects;
create policy "Admins can upload media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "Admins can update media" on storage.objects;
create policy "Admins can update media"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'media' and public.is_admin())
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "Admins can delete media" on storage.objects;
create policy "Admins can delete media"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'media' and public.is_admin());

-- ==================================================================
--  6. Créer le compte de Sarah puis l'autoriser
-- ==================================================================
-- a) Supabase → Authentication → Users → « Add user »
--    (email + mot de passe, cocher « Auto Confirm User »).
-- b) Remplacez l'email ci-dessous et exécutez :
--
--    insert into public.admins (user_id)
--    select id from auth.users where email = 'sarah@example.com'
--    on conflict (user_id) do nothing;
--
-- c) Connectez-vous sur /admin/login.
--
--  Alternative : renseignez ADMIN_EMAILS dans .env.local ; l'email
--  sera reconnu comme administrateur même sans ligne dans la table.
-- ==================================================================
