-- ============================================================================
-- KB Al Halal - Supabase Database Schema & Row Level Security (RLS)
-- Jalankan file ini di Supabase Dashboard -> SQL Editor (cukup sekali)
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Daftar user yang berhak menjadi Admin CMS
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- Helper function untuk mengecek apakah user saat ini adalah admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

drop policy if exists "Admins can view own admin record" on public.admin_users;
create policy "Admins can view own admin record"
  on public.admin_users for select
  to authenticated
  using (user_id = auth.uid());

-- Helper trigger untuk updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Pengaturan Situs, Profil Lembaga, Kontak, Sosmed & SEO (singleton id = 1)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  site_name text not null default 'KB Al Halal',
  short_name text not null default 'KB Al Halal',
  tagline text not null default 'Pendidikan Anak Usia Dini Bernuansa Islami di Malang',
  hero_badge text not null default 'PAUD / Kelompok Bermain Islami • Terakreditasi B',
  hero_title text not null default 'Menumbuhkan Generasi Islami, Cerdas & Berakhlak Mulia',
  hero_subtitle text not null default 'Layanan Kelompok Bermain (KB) dengan pendekatan bermain sambil belajar yang menyenangkan, aman, kreatif, dan penuh kasih sayang di Bumiayu, Malang.',
  hero_image_url text not null default '/images/hero-kb-al-halal.webp',
  hero_cta_label text not null default 'Kenali KB Al Halal',
  hero_cta_href text not null default '#tentang',
  about_title text not null default 'Tentang KB Al Halal',
  about_body text not null default '',
  vision_title text not null default 'Visi & Misi',
  vision_body text not null default '',
  mission_items jsonb not null default '[]'::jsonb,
  accreditation_grade text not null default 'B',
  accreditation_title text not null default 'Akreditasi Baik',
  accreditation_status text not null default 'Terdaftar dan Terakreditasi',
  accreditation_body text not null default '',
  operating_hours jsonb not null default '[]'::jsonb,
  address text not null default '',
  maps_embed_url text not null default '',
  maps_link_url text not null default '',
  whatsapp_number text not null default '',
  whatsapp_message text not null default 'Halo KB Al Halal, saya ingin bertanya tentang informasi pendaftaran.',
  email text not null default '',
  instagram_url text not null default '',
  tiktok_url text not null default '',
  youtube_url text not null default '',
  footer_description text not null default '',
  footer_copyright text not null default '© KB Al Halal • KKM 14 Abhinaya Seva UIN Maulana Malik Ibrahim Malang 2025/2026',
  seo_title text not null default 'KB Al Halal Malang - Kelompok Bermain & PAUD Islami Terakreditasi B',
  seo_description text not null default 'Website resmi KB Al Halal Bumiayu, Kedungkandang, Malang. Pendidikan anak usia dini bernuansa Islami, bermain sambil belajar, terakreditasi B.',
  seo_keywords text not null default 'KB Al Halal, PAUD Islami Malang, Kelompok Bermain Bumiayu, PAUD Kedungkandang, sekolah anak usia dini Malang',
  og_image_url text not null default '/images/hero-kb-al-halal.webp',
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

alter table public.site_settings enable row level security;

drop policy if exists "Public can read site_settings" on public.site_settings;
create policy "Public can read site_settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can modify site_settings" on public.site_settings;
create policy "Admins can modify site_settings"
  on public.site_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 3. Tim Pengurus & Guru
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  description text not null default '',
  photo_url text not null default '',
  is_leader boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_team_members_updated_at on public.team_members;
create trigger trg_team_members_updated_at
  before update on public.team_members
  for each row execute function public.set_updated_at();

alter table public.team_members enable row level security;

drop policy if exists "Public can read active team_members" on public.team_members;
create policy "Public can read active team_members"
  on public.team_members for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "Admins can manage team_members" on public.team_members;
create policy "Admins can manage team_members"
  on public.team_members for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 4. Program Pendidikan
create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  icon text not null default 'smile',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_programs_updated_at on public.programs;
create trigger trg_programs_updated_at
  before update on public.programs
  for each row execute function public.set_updated_at();

alter table public.programs enable row level security;

drop policy if exists "Public can read active programs" on public.programs;
create policy "Public can read active programs"
  on public.programs for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "Admins can manage programs" on public.programs;
create policy "Admins can manage programs"
  on public.programs for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 5. Kegiatan Sekolah
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null default '',
  short_description text not null default '',
  full_description text not null default '',
  icon text not null default 'heart',
  cover_image_url text not null default '',
  info_cards jsonb not null default '[]'::jsonb,
  highlights_title text not null default 'Aspek Pembelajaran',
  highlights jsonb not null default '[]'::jsonb,
  gallery jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_activities_updated_at on public.activities;
create trigger trg_activities_updated_at
  before update on public.activities
  for each row execute function public.set_updated_at();

alter table public.activities enable row level security;

drop policy if exists "Public can read active activities" on public.activities;
create policy "Public can read active activities"
  on public.activities for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "Admins can manage activities" on public.activities;
create policy "Admins can manage activities"
  on public.activities for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 6. Fasilitas Sekolah
create table if not exists public.facilities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null default '',
  short_description text not null default '',
  full_description text not null default '',
  icon text not null default 'building',
  cover_image_url text not null default '',
  info_cards jsonb not null default '[]'::jsonb,
  highlights_title text not null default 'Keunggulan Fasilitas',
  highlights jsonb not null default '[]'::jsonb,
  gallery jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_facilities_updated_at on public.facilities;
create trigger trg_facilities_updated_at
  before update on public.facilities
  for each row execute function public.set_updated_at();

alter table public.facilities enable row level security;

drop policy if exists "Public can read active facilities" on public.facilities;
create policy "Public can read active facilities"
  on public.facilities for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "Admins can manage facilities" on public.facilities;
create policy "Admins can manage facilities"
  on public.facilities for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 7. Galeri Foto
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Kegiatan',
  image_url text not null,
  alt_text text not null default '',
  sort_order integer not null default 0,
  is_featured boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_gallery_items_updated_at on public.gallery_items;
create trigger trg_gallery_items_updated_at
  before update on public.gallery_items
  for each row execute function public.set_updated_at();

alter table public.gallery_items enable row level security;

drop policy if exists "Public can read active gallery_items" on public.gallery_items;
create policy "Public can read active gallery_items"
  on public.gallery_items for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "Admins can manage gallery_items" on public.gallery_items;
create policy "Admins can manage gallery_items"
  on public.gallery_items for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 8. Pengumuman Sekolah
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null default '',
  content text not null default '',
  category text not null default 'Umum',
  image_url text not null default '',
  is_pinned boolean not null default false,
  published_at date not null default current_date,
  expires_at date,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_announcements_updated_at on public.announcements;
create trigger trg_announcements_updated_at
  before update on public.announcements
  for each row execute function public.set_updated_at();

alter table public.announcements enable row level security;

drop policy if exists "Public can read active announcements" on public.announcements;
create policy "Public can read active announcements"
  on public.announcements for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "Admins can manage announcements" on public.announcements;
create policy "Admins can manage announcements"
  on public.announcements for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 9. Storage bucket "media" untuk upload foto dari Admin Dashboard
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "Public can read media bucket" on storage.objects;
create policy "Public can read media bucket"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'media');

drop policy if exists "Admins can upload media" on storage.objects;
create policy "Admins can upload media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "Admins can update media" on storage.objects;
create policy "Admins can update media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'media' and public.is_admin());

drop policy if exists "Admins can delete media" on storage.objects;
create policy "Admins can delete media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media' and public.is_admin());

-- 10. Explicit Schema & Table Grants (wajib pada project Supabase terbaru)
grant usage on schema public to anon, authenticated;

grant select on public.site_settings to anon, authenticated;
grant select on public.team_members to anon, authenticated;
grant select on public.programs to anon, authenticated;
grant select on public.activities to anon, authenticated;
grant select on public.facilities to anon, authenticated;
grant select on public.gallery_items to anon, authenticated;
grant select on public.announcements to anon, authenticated;

grant select on public.admin_users to authenticated;
grant insert, update, delete on public.site_settings to authenticated;
grant insert, update, delete on public.team_members to authenticated;
grant insert, update, delete on public.programs to authenticated;
grant insert, update, delete on public.activities to authenticated;
grant insert, update, delete on public.facilities to authenticated;
grant insert, update, delete on public.gallery_items to authenticated;
grant insert, update, delete on public.announcements to authenticated;

grant execute on function public.is_admin() to anon, authenticated;

-- ============================================================================
-- PENTING: Setelah membuat user di Supabase Auth -> Users, jadikan admin dengan:
--
--   insert into public.admin_users (user_id, email)
--   select id, email from auth.users where email = 'kbalhalal@gmail.com'
--   on conflict (user_id) do nothing;
--
-- ============================================================================
