import { z } from 'zod';

export const ALLOWED_TABLES = [
  'team_members',
  'programs',
  'activities',
  'facilities',
  'gallery_items',
  'announcements',
] as const;

export type ManagedTable = (typeof ALLOWED_TABLES)[number];

export function isManagedTable(value: string): value is ManagedTable {
  return (ALLOWED_TABLES as readonly string[]).includes(value);
}

const operatingHourSchema = z.object({
  day: z.string().trim().min(1).max(40),
  time: z.string().trim().min(1).max(60),
});

const infoCardSchema = z.object({
  icon: z.string().trim().max(40).default('star'),
  title: z.string().trim().min(1).max(120),
  body: z.string().trim().min(1).max(600),
});

const galleryPhotoSchema = z.object({
  url: z.string().trim().min(1).max(1000),
  caption: z.string().trim().max(200).default(''),
});

export const settingsSchema = z.object({
  site_name: z.string().trim().min(1).max(120),
  short_name: z.string().trim().min(1).max(60),
  tagline: z.string().trim().max(220).default(''),
  hero_badge: z.string().trim().max(120).default(''),
  hero_title: z.string().trim().min(1).max(200),
  hero_subtitle: z.string().trim().max(500).default(''),
  hero_image_url: z.string().trim().max(1000).default('/images/hero-kb-al-halal.webp'),
  hero_cta_label: z.string().trim().max(80).default('Kenali Lebih Dekat'),
  hero_cta_href: z.string().trim().max(200).default('#tentang'),
  about_title: z.string().trim().min(1).max(160),
  about_body: z.string().trim().max(3000).default(''),
  vision_title: z.string().trim().max(160).default('Visi KB Al Halal'),
  vision_body: z.string().trim().max(1500).default(''),
  mission_items: z.array(z.string().trim().min(1).max(400)).default([]),
  accreditation_grade: z.string().trim().min(1).max(5),
  accreditation_title: z.string().trim().max(120).default('Akreditasi Baik'),
  accreditation_status: z.string().trim().max(120).default('Terdaftar dan Terakreditasi'),
  accreditation_body: z.string().trim().max(1500).default(''),
  operating_hours: z.array(operatingHourSchema).default([]),
  address: z.string().trim().max(500).default(''),
  maps_embed_url: z.string().trim().max(1500).default(''),
  maps_link_url: z.string().trim().max(1000).default(''),
  whatsapp_number: z.string().trim().max(30).default(''),
  whatsapp_message: z.string().trim().max(400).default(''),
  email: z.string().trim().max(160).default(''),
  instagram_url: z.string().trim().max(500).default(''),
  tiktok_url: z.string().trim().max(500).default(''),
  youtube_url: z.string().trim().max(500).default(''),
  footer_description: z.string().trim().max(500).default(''),
  footer_copyright: z.string().trim().max(240).default(''),
  seo_title: z.string().trim().max(160).default(''),
  seo_description: z.string().trim().max(320).default(''),
  seo_keywords: z.string().trim().max(500).default(''),
  og_image_url: z.string().trim().max(1000).default(''),
});

export const teamMemberSchema = z.object({
  name: z.string().trim().min(1, 'Nama wajib diisi').max(140),
  role: z.string().trim().min(1, 'Jabatan wajib diisi').max(120),
  description: z.string().trim().max(600).default(''),
  photo_url: z.string().trim().max(1000).default(''),
  is_leader: z.boolean().default(false),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_active: z.boolean().default(true),
});

export const programSchema = z.object({
  title: z.string().trim().min(1, 'Judul program wajib diisi').max(140),
  description: z.string().trim().max(600).default(''),
  icon: z.string().trim().max(40).default('smile'),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_active: z.boolean().default(true),
});

export const detailContentSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, 'Slug URL wajib diisi')
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Slug hanya boleh huruf kecil, angka, dan tanda hubung (-)'),
  title: z.string().trim().min(1, 'Judul wajib diisi').max(160),
  subtitle: z.string().trim().max(200).default(''),
  short_description: z.string().trim().max(500).default(''),
  full_description: z.string().trim().max(4000).default(''),
  icon: z.string().trim().max(40).default('sparkles'),
  cover_image_url: z.string().trim().max(1000).default(''),
  info_cards: z.array(infoCardSchema).default([]),
  highlights_title: z.string().trim().max(120).default('Aspek Pembelajaran'),
  highlights: z.array(z.string().trim().min(1).max(300)).default([]),
  gallery: z.array(galleryPhotoSchema).default([]),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_active: z.boolean().default(true),
});

export const galleryItemSchema = z.object({
  title: z.string().trim().min(1, 'Judul foto wajib diisi').max(140),
  category: z.string().trim().min(1).max(60).default('Kegiatan'),
  image_url: z.string().trim().min(1, 'URL/upload foto wajib diisi').max(1000),
  alt_text: z.string().trim().max(200).default(''),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_featured: z.boolean().default(true),
  is_active: z.boolean().default(true),
});

export const announcementSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, 'Slug URL wajib diisi')
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Slug hanya boleh huruf kecil, angka, dan tanda hubung (-)'),
  title: z.string().trim().min(1, 'Judul pengumuman wajib diisi').max(180),
  summary: z.string().trim().max(400).default(''),
  content: z.string().trim().max(6000).default(''),
  category: z.string().trim().min(1).max(60).default('Umum'),
  image_url: z.string().trim().max(1000).default(''),
  is_pinned: z.boolean().default(false),
  published_at: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Tanggal tayang harus berformat YYYY-MM-DD')
    .default(() => new Date().toISOString().slice(0, 10)),
  expires_at: z
    .union([
      z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, 'Tanggal berakhir harus berformat YYYY-MM-DD'),
      z.literal(''),
      z.null(),
    ])
    .transform((v) => (v ? v : null))
    .default(null),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_active: z.boolean().default(true),
});

export const TABLE_SCHEMAS = {
  team_members: teamMemberSchema,
  programs: programSchema,
  activities: detailContentSchema,
  facilities: detailContentSchema,
  gallery_items: galleryItemSchema,
  announcements: announcementSchema,
} as const;

export const ICON_OPTIONS = [
  { value: 'sparkles', label: 'Bintang / Spiritual' },
  { value: 'smile', label: 'Senyum / Ceria' },
  { value: 'heart', label: 'Hati / Akhlak' },
  { value: 'book-open', label: 'Buku Terbuka / Al-Qur’an' },
  { value: 'book', label: 'Buku / Literasi' },
  { value: 'lightbulb', label: 'Lampu / Kreativitas' },
  { value: 'users', label: 'Kelompok / Sosial' },
  { value: 'handshake', label: 'Jabat Tangan / Kolaborasi' },
  { value: 'monitor', label: 'Monitor / Digital & Audio Visual' },
  { value: 'activity', label: 'Olahraga / Senam & Motorik' },
  { value: 'calendar', label: 'Kalender / Hari Besar' },
  { value: 'compass', label: 'Kompas / Outing Class' },
  { value: 'award', label: 'Penghargaan / Puncak Tema' },
  { value: 'palette', label: 'Palet / Seni' },
  { value: 'home', label: 'Rumah / Ruang Kelas' },
  { value: 'puzzle', label: 'Puzzle / APE Indoor' },
  { value: 'sun', label: 'Matahari / Lapangan Outdoor' },
  { value: 'shield', label: 'Perisai / Keamanan' },
  { value: 'layers', label: 'Rak / Loker' },
  { value: 'map-pin', label: 'Pin Lokasi' },
  { value: 'star', label: 'Bintang' },
];
