# Website Profil KB Al Halal (Astro + Supabase + Vercel)

Website profil resmi **KB Al Halal** (Kelompok Bermain / PAUD Islami di Bumiayu, Kedungkandang, Malang) yang dibangun ulang dengan **Astro**, **Tailwind CSS v4**, **Supabase** (Database, Auth, Storage), dan siap di-deploy ke **Vercel**.

## ✨ Keunggulan Utama

- **SEO Friendly**: Render SSR dengan cache CDN (`s-maxage=60, stale-while-revalidate=300`), meta tags Open Graph & Twitter Card, canonical URL, JSON-LD `Preschool` & `BreadcrumbList`, URL bersih (`/kegiatan/doa-pembiasaan-ibadah`, `/fasilitas/ruang-kelas-nyaman`), serta `/sitemap.xml` dan `/robots.txt` dinamis.
- **Tampilan Modern & Ramah Anak**: Desain baru dengan tipografi *Fredoka* + *Plus Jakarta Sans*, palet *Deep Teal*, *Cream*, dan *Warm Amber*, responsif mobile-first, galeri dengan filter kategori + lightbox interaktif.
- **Optimasi Gambar**: Foto asli 36.97 MB sudah dikompresi menjadi 5.61 MB WebP (hemat ~85%) di `public/images/`.
- **Panel Admin Lengkap (`/admin`)**:
  - **Pengaturan & SEO**: identitas lembaga, hero, tentang kami, visi & misi, akreditasi, jam operasional, alamat, peta Google Maps, WhatsApp, email, sosmed, footer, meta SEO, OG image.
  - **Pengumuman**: CRUD + sematkan (*pin*) sebagai banner penting di atas beranda + tanggal tayang/berakhir + slug SEO + halaman `/pengumuman` & `/pengumuman/[slug]`.
  - **Tim & Guru**: CRUD + upload foto + penanda pimpinan.
  - **Program Pendidikan**: CRUD + pilihan ikon + urutan.
  - **Kegiatan Sekolah**: CRUD + slug SEO otomatis + info cards + poin-poin + galeri multi-foto.
  - **Fasilitas Sekolah**: CRUD + slug SEO otomatis + info cards + poin-poin + galeri multi-foto.
  - **Galeri Foto**: CRUD + upload foto + kategori + alt text SEO.
- **Keamanan Berlapis**:
  - Login dengan Supabase Auth (HTTP-only cookie via `@supabase/ssr`).
  - Verifikasi hak akses melalui tabel `public.admin_users` dan helper `public.is_admin()` di Row Level Security (RLS).
  - Validasi input server-side dengan `zod`.
- **Fallback Aman**: Sebelum Supabase terhubung, website publik tetap tampil lengkap dengan data lokal KB Al Halal.

---

## 🚀 Langkah Setup Supabase

1. Buat project baru di [Supabase](https://supabase.com/).
2. Buka menu **SQL Editor**, lalu jalankan isi file:
   - Pertama: [`supabase/schema.sql`](./supabase/schema.sql) (membuat tabel, RLS policies, dan storage bucket `media`).
   - Kedua: [`supabase/seed.sql`](./supabase/seed.sql) (mengisi data awal KB Al Halal).
3. Buat akun admin di **Authentication → Users → Add user** (misal `kbalhalal@gmail.com`).
4. Daftarkan akun tersebut sebagai admin dengan menjalankan SQL ini di **SQL Editor**:
   ```sql
   insert into public.admin_users (user_id, email)
   select id, email from auth.users where email = 'kbalhalal@gmail.com'
   on conflict (user_id) do nothing;
   ```
5. Salin **Project URL** dan **anon public key** dari **Project Settings → API**.

---

## 💻 Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env
# Edit .env dan isi PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, dan PUBLIC_SITE_URL
npm run dev
```

Akses di browser:
- Website publik: `http://localhost:4321/`
- Panel Admin: `http://localhost:4321/admin`

Perintah tambahan:
- `npm run optimize-images` — mengoptimalkan foto asli dari `assets/images/` ke `public/images/*.webp`
- `npm run build` — build produksi untuk Vercel

---

## ▲ Deploy ke Vercel

1. Push repository ini ke GitHub.
2. Buka [Vercel](https://vercel.com/) → **Add New Project** → pilih repo `kb-al-halal`.
3. Vercel otomatis mendeteksi **Astro**.
4. Tambahkan **Environment Variables** di Vercel Project Settings:
   - `PUBLIC_SITE_URL` = domain produksi Anda (misal `https://kbalhalal.vercel.app`)
   - `PUBLIC_SUPABASE_URL` = Project URL Supabase
   - `PUBLIC_SUPABASE_ANON_KEY` = Anon Public Key Supabase
5. Klik **Deploy**.

> **Catatan**: Perubahan dari Panel Admin akan muncul di halaman publik maksimal dalam ~60 detik karena header `Cache-Control: s-maxage=60, stale-while-revalidate=300`. Tidak perlu redeploy Vercel setiap mengubah konten!

---

## 📁 Struktur Utama

```
├── astro.config.mjs         # Konfigurasi Astro 7 + Vercel + Tailwind v4
├── supabase/
│   ├── schema.sql           # Skema DB, RLS policies, bucket Storage
│   └── seed.sql             # Data awal KB Al Halal
├── scripts/
│   └── optimize-images.mjs  # Script kompresi gambar ke WebP
├── public/
│   ├── favicon.svg
│   └── images/              # Foto WebP teroptimasi
├── src/
│   ├── components/          # Header, Footer, Icon, Lightbox, Admin CRUD manager
│   ├── data/fallback.ts     # Data default lokal sebelum Supabase aktif
│   ├── layouts/             # BaseLayout (SEO) & AdminLayout
│   ├── lib/                 # Supabase client, data fetcher, types, zod schemas
│   ├── middleware.ts        # Proteksi route /admin dan /api/admin/*
│   └── pages/
│       ├── index.astro
│       ├── kegiatan/[slug].astro
│       ├── fasilitas/[slug].astro
│       ├── sitemap.xml.ts
│       ├── robots.txt.ts
│       ├── admin/           # Login, dashboard, pengaturan, tim, program, kegiatan, fasilitas, galeri
│       └── api/             # Auth login/logout & admin CRUD + upload
└── vercel.json              # Cache headers & noindex header untuk /admin
```
# kb-alhalal
