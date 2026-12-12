-- Esquema inicial para "Boca me desprolija" en Supabase (PostgreSQL)
-- Ejecutar en el SQL Editor de tu proyecto Supabase

create extension if not exists "pgcrypto";

grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to anon, authenticated, service_role;
grant all on all sequences in schema public to anon, authenticated, service_role;

-- 1. Perfiles de usuarios (Google Sign-In + estado de suscripción / habilitación manual)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  avatar_url text,
  role text not null default 'user' check (role in ('user', 'admin')),
  is_subscriber boolean not null default false,
  manual_override boolean not null default false,
  subscription_expires_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Admins can view and update all profiles"
  on public.profiles for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- 2. Configuración global del sitio (tema, ícono de IA, módulos activos, chicanas)
create table if not exists public.site_settings (
  id int primary key default 1,
  active_theme text not null default 'azul-noche',
  ai_icon_preset text not null default 'mono-bostero',
  ai_custom_icon_url text,
  modules_config jsonb not null default '{}'::jsonb,
  chicanas jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

create policy "Public can read site settings"
  on public.site_settings for select
  using (true);

create policy "Admins can update site settings"
  on public.site_settings for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- 3. Fuentes aprobadas (Sitios oficiales, RSS, YouTube, X, Instagram)
create table if not exists public.approved_sources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  platform text not null check (platform in ('Sitio Oficial', 'RSS', 'YouTube', 'X', 'Instagram', 'Radio/TV')),
  url_or_handle text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.approved_sources enable row level security;

create policy "Public can read active sources"
  on public.approved_sources for select
  using (is_active = true);

create policy "Admins manage approved sources"
  on public.approved_sources for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- 4. Bandeja de noticias y citas textuales (moderación)
create table if not exists public.curated_items (
  id uuid primary key default gen_random_uuid(),
  item_type text not null check (item_type in ('news', 'quote')),
  title text,
  body text not null,
  author_or_source text not null,
  platform text,
  source_url text not null,
  image_url text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.curated_items enable row level security;

create policy "Public can read approved curated items"
  on public.curated_items for select
  using (status = 'approved');

create policy "Admins manage curated items"
  on public.curated_items for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- 5. Voces Eternas (audios originales de ídolos)
create table if not exists public.audio_quotes (
  id uuid primary key default gen_random_uuid(),
  speaker text not null,
  role_label text,
  title text not null,
  transcript text not null,
  audio_url text,
  youtube_url text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.audio_quotes enable row level security;

create policy "Public can read approved audio quotes"
  on public.audio_quotes for select
  using (status = 'approved');

create policy "Admins manage audio quotes"
  on public.audio_quotes for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- 6. Fondos de pantalla y galería aprobada
create table if not exists public.wallpapers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  image_url text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.wallpapers enable row level security;

create policy "Public can read approved wallpapers"
  on public.wallpapers for select
  using (status = 'approved');

create policy "Admins manage wallpapers"
  on public.wallpapers for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );
