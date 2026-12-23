-- ============================================================================
-- KB Al Halal - Data Awal (Seed SQL)
-- Jalankan setelah supabase/schema.sql di SQL Editor
-- ============================================================================

insert into public.site_settings (
  id,
  site_name,
  short_name,
  tagline,
  hero_badge,
  hero_title,
  hero_subtitle,
  hero_image_url,
  hero_cta_label,
  hero_cta_href,
  about_title,
  about_body,
  vision_title,
  vision_body,
  mission_items,
  accreditation_grade,
  accreditation_title,
  accreditation_status,
  accreditation_body,
  operating_hours,
  address,
  maps_embed_url,
  maps_link_url,
  whatsapp_number,
  whatsapp_message,
  email,
  instagram_url,
  tiktok_url,
  youtube_url,
  footer_description,
  footer_copyright,
  seo_title,
  seo_description,
  seo_keywords,
  og_image_url
) values (
  1,
  'KB Al Halal',
  'KB Al Halal',
  'Pendidikan Anak Usia Dini Bernuansa Islami di Malang',
  'PAUD Islami • Terakreditasi B (Baik)',
  'Belajar Sambil Bermain dalam Nuansa Islami yang Hangat',
  'Kelompok Bermain (KB) Al Halal mendampingi tumbuh kembang anak sejak dini melalui pembelajaran kreatif, aman, penuh kasih sayang, dan berlandaskan akhlakul karimah.',
  '/images/hero-kb-al-halal.webp',
  'Kenali Lebih Dekat',
  '#tentang',
  'Tentang KB Al Halal',
  'KB Al Halal adalah lembaga Kelompok Bermain (KB) yang memberikan layanan pendidikan anak usia dini dengan pendekatan bermain sambil belajar yang menyenangkan dan bernuansa Islami. Kami berfokus pada pembentukan karakter, kemandirian, serta pengembangan seluruh aspek perkembangan anak sejak usia dini melalui kegiatan yang kreatif, aman, dan penuh kasih sayang.',
  'Visi KB Al Halal',
  'Terwujudnya lembaga pendidikan anak usia dini yang unggul dalam menghasilkan anak yang berpendidikan islami, cerdas, kreatif, inovatif, serta berbasis karakter atau berakhlaqul karimah.',
  '["Membiasakan nilai-nilai Islami, doa harian, dan akhlakul karimah sejak usia dini.","Menghadirkan pembelajaran aktif, kreatif, dan menyenangkan sesuai tahap perkembangan anak.","Membangun lingkungan belajar yang aman, ramah anak, dan penuh kasih sayang.","Menjalin sinergi erat bersama orang tua untuk mendampingi tumbuh kembang anak."]'::jsonb,
  'B',
  'Akreditasi Baik',
  'Terdaftar dan Terakreditasi',
  'KB Al Halal telah memperoleh akreditasi B (Baik) sebagai bukti komitmen kami terhadap standar kualitas pendidikan anak usia dini yang tinggi. Akreditasi ini mencerminkan dedikasi kami dalam memberikan layanan pendidikan yang optimal dan mendukung perkembangan seluruh aspek anak.',
  '[{"day":"Senin","time":"08.00 - 11.00 WIB"},{"day":"Selasa","time":"08.00 - 11.00 WIB"},{"day":"Rabu","time":"08.00 - 11.00 WIB"},{"day":"Kamis","time":"08.00 - 11.00 WIB"}]'::jsonb,
  'Jl. Kyai Parseh Jaya No.57-56, Bumiayu, Kec. Kedungkandang, Kota Malang, Jawa Timur 65135',
  'https://maps.google.com/maps?q=-7.9797,112.7488&z=15&output=embed',
  'https://www.google.com/maps/search/Jl.+Kyai+Parseh+Jaya+No.57-56+Bumiayu+Kedungkandang+Malang+Jawa+Timur+65135/@-7.9797,112.7488,15z',
  '62895620092445',
  'Halo KB Al Halal, saya ingin mengetahui informasi lebih lanjut mengenai pendaftaran dan kegiatan sekolah.',
  'kbalhalal@gmail.com',
  'https://www.instagram.com/kbalhalal?igsh=a2tsa29semk3Y21o',
  '',
  'https://youtube.com/@kbalhalal?si=sCCKOx7MfsRE0rio',
  'Lembaga Pendidikan Anak Usia Dini (PAUD / Kelompok Bermain) bernuansa Islami di Bumiayu, Kedungkandang, Kota Malang.',
  '© KB Al Halal • KKM 14 Abhinaya Seva UIN Maulana Malik Ibrahim Malang 2025/2026',
  'KB Al Halal Malang - Kelompok Bermain & PAUD Islami Terakreditasi B',
  'Profil resmi KB Al Halal di Bumiayu, Kedungkandang, Kota Malang. Lembaga pendidikan anak usia dini bernuansa Islami, bermain sambil belajar, terakreditasi B (Baik).',
  'KB Al Halal, PAUD Islami Malang, Kelompok Bermain Bumiayu, PAUD Kedungkandang, sekolah anak usia dini Malang, pendidikan Islam anak',
  '/images/hero-kb-al-halal.webp'
)
on conflict (id) do nothing;

-- Tim Pengurus & Guru (hanya insert jika tabel masih kosong)
do $$
begin
  if not exists (select 1 from public.team_members) then
    insert into public.team_members (name, role, description, photo_url, is_leader, sort_order, is_active) values
      ('Yakut Udhiyah', 'Kepala Sekolah', 'Memimpin dan mengarahkan seluruh kegiatan pendidikan dan pengelolaan KB Al Halal.', '/images/kepala-sekolah.webp', true, 1, true),
      ('Ayu Rahmalia Sabila', 'Guru Pendamping', 'Mendampingi pembelajaran dan tumbuh kembang anak di kelas Ar Rahman.', '/images/guru-arrahman.webp', false, 2, true),
      ('Syahnaz Nurul Hidayah', 'Guru Pendamping', 'Mendampingi pembelajaran dan tumbuh kembang anak di kelas Ar Rahiim.', '/images/guru-arrahiim.webp', false, 3, true),
      ('Dina Sania', 'Guru Pendamping', 'Mendampingi pembelajaran dan tumbuh kembang anak di kelas Al Malik.', '/images/guru-almalik.webp', false, 4, true);
  end if;
end $$;

-- Program Pendidikan
do $$
begin
  if not exists (select 1 from public.programs) then
    insert into public.programs (title, description, icon, sort_order, is_active) values
      ('Bermain Aktif & Menyenangkan', 'Pembelajaran bermain aktif dengan pendekatan yang menyenangkan untuk meningkatkan minat dan motivasi anak dalam belajar.', 'smile', 1, true),
      ('Nilai Islami & Akhlak', 'Pembiasaan nilai-nilai Islami dan pembentukan akhlak mulia melalui contoh teladan dan praktik sehari-hari.', 'heart', 2, true),
      ('Kreativitas & Kognitif', 'Pengembangan kreativitas, kemampuan motorik, dan kognitif melalui berbagai kegiatan edukatif yang terarah.', 'lightbulb', 3, true),
      ('Sosial-Emosional', 'Stimulasi perkembangan sosial-emosional dan kemandirian anak agar tumbuh menjadi pribadi yang percaya diri.', 'users', 4, true),
      ('Kerja Sama Orang Tua', 'Keterlibatan aktif dan sinergi bersama orang tua untuk mendukung pembelajaran anak di rumah maupun di sekolah.', 'handshake', 5, true),
      ('Pembelajaran Digital', 'Pemanfaatan media audio visual dan teknologi ramah anak untuk mendukung kualitas dan daya tarik pembelajaran.', 'monitor', 6, true);
  end if;
end $$;

-- Kegiatan Sekolah
insert into public.activities (
  slug, title, subtitle, short_description, full_description, icon, cover_image_url,
  info_cards, highlights_title, highlights, gallery, sort_order, is_active
) values
(
  'doa-pembiasaan-ibadah',
  'Doa & Pembiasaan Ibadah',
  'Pembelajaran Praktik Ibadah Sehari-hari',
  'Kegiatan harian berupa hafalan doa anak-anak dan pembiasaan ibadah sederhana untuk menanamkan nilai spiritual sejak dini.',
  'Doa dan Pembiasaan Ibadah di KB Al Halal adalah program yang mengajarkan anak-anak untuk terbiasa melakukan ibadah sehari-hari dengan baik dan benar, serta memahami makna doa-doa penting dalam kehidupan sehari-hari.',
  'sparkles',
  '/images/doa-pembiasaan.webp',
  '[{"icon":"book","title":"Materi Pembelajaran","body":"Doa-doa Islami harian, tata cara wudhu, gerakan shalat sederhana, dan amalan baik sehari-hari."},{"icon":"heart","title":"Tujuan Program","body":"Membentuk kebiasaan ibadah yang baik sejak dini dan menumbuhkan rasa cinta kepada Allah SWT."}]'::jsonb,
  'Aspek Pembelajaran',
  '["Doa-doa harian anak muslim","Tata cara wudhu yang benar","Gerakan dan bacaan shalat sederhana","Akhlak Islami dalam keseharian","Pembiasaan berbuat baik dan hormat kepada orang tua"]'::jsonb,
  '[{"url":"/images/doa-pembiasaan.webp","caption":"Doa Bersama Sebelum Belajar"},{"url":"/images/ibadah-pembiasaan.webp","caption":"Pembiasaan Ibadah Harian"}]'::jsonb,
  1,
  true
),
(
  'senam-permainan-motorik',
  'Senam & Permainan Motorik',
  'Pengembangan Kesehatan dan Keterampilan Fisik',
  'Program senam pagi serta permainan motorik kasar dan halus untuk mengembangkan kemampuan fisik dan koordinasi tubuh anak.',
  'Senam & Permainan Motorik di KB Al Halal dirancang untuk mengembangkan kemampuan fisik anak melalui kegiatan senam pagi yang ceria dan permainan edukatif yang merangsang perkembangan motorik kasar maupun halus.',
  'activity',
  '/images/senam-1.webp',
  '[{"icon":"activity","title":"Jenis Kegiatan","body":"Senam pagi, permainan motorik kasar, permainan motorik halus, dan aktivitas outdoor yang aman."},{"icon":"heart","title":"Manfaat Kesehatan","body":"Meningkatkan kesehatan fisik, koordinasi tubuh, kekuatan otot, keseimbangan, dan kepercayaan diri anak."}]'::jsonb,
  'Aspek Pengembangan',
  '["Senam pagi untuk kelenturan tubuh dan kebugaran","Permainan motorik kasar (lari, melompat, melempar)","Permainan motorik halus (menggunting, melipat, menempel)","Olahraga sederhana dan permainan kelompok","Kesadaran pentingnya hidup sehat sejak dini","Kerja sama dan sportivitas dalam bermain"]'::jsonb,
  '[{"url":"/images/senam-1.webp","caption":"Senam Pagi Bersama"},{"url":"/images/senam-2.webp","caption":"Permainan Motorik Anak"}]'::jsonb,
  2,
  true
),
(
  'peringatan-hari-besar',
  'Peringatan Hari Besar',
  'Perayaan Hari Besar Nasional dan Islami',
  'Perayaan hari besar nasional dan Islami seperti Ramadhan, Idul Fitri, Maulid Nabi, Isra Miraj, dan Hari Kemerdekaan.',
  'Peringatan Hari Besar di KB Al Halal mengajak seluruh peserta didik merayakan momen spesial nasional dan Islami melalui acara seru, hangat, dan edukatif bersama guru serta orang tua.',
  'calendar',
  '/images/maulid-nabi.webp',
  '[{"icon":"calendar","title":"Hari Besar yang Dirayakan","body":"Pondok Ramadhan, Maulid Nabi, Isra Miraj, Hari Kemerdekaan, Hari Santri, dan momen edukatif lainnya."},{"icon":"users","title":"Partisipasi Bersama","body":"Melibatkan siswa, guru, orang tua, dan lingkungan sekitar untuk mempererat silaturahmi."}]'::jsonb,
  'Manfaat Kegiatan',
  '["Meningkatkan rasa kebersamaan dan persaudaraan","Mengenalkan nilai-nilai Islami dan nasionalisme","Menciptakan kenangan indah masa kecil anak","Memberikan pengalaman belajar tematik yang berkesan","Memperkuat sinergi sekolah, keluarga, dan masyarakat"]'::jsonb,
  '[{"url":"/images/pondok-ramadhan.webp","caption":"Pondok Ramadhan"},{"url":"/images/maulid-nabi.webp","caption":"Peringatan Maulid Nabi"},{"url":"/images/isra-miraj.webp","caption":"Peringatan Isra Miraj"}]'::jsonb,
  3,
  true
),
(
  'outing-class',
  'Outing Class',
  'Kunjungan Edukatif dan Wisata Pembelajaran',
  'Kegiatan belajar di luar kelas dengan mengunjungi tempat edukatif untuk memperluas wawasan dan pengalaman belajar anak.',
  'Outing Class di KB Al Halal merupakan kegiatan belajar di luar ruang yang memberikan pengalaman nyata kepada anak melalui kunjungan ke tempat bersejarah, institusi pemerintahan, dan destinasi wisata edukatif di sekitar Malang.',
  'compass',
  '/images/kunjungan-balai-kota.webp',
  '[{"icon":"map-pin","title":"Lokasi Kunjungan","body":"Balai Kota, taman kota, museum, tempat wisata edukatif, dan ruang belajar publik lainnya."},{"icon":"lightbulb","title":"Tujuan Pembelajaran","body":"Menumbuhkan rasa ingin tahu, keberanian, dan wawasan anak melalui pengamatan langsung."}]'::jsonb,
  'Manfaat Outing Class',
  '["Pembelajaran kontekstual langsung di luar kelas","Mengenal lingkungan, sejarah, dan budaya lokal","Memperkuat rasa cinta tanah air sejak dini","Membangun kebersamaan antar siswa, guru, dan orang tua","Menciptakan pengalaman belajar yang menyenangkan dan tak terlupakan"]'::jsonb,
  '[{"url":"/images/kunjungan-balai-kota.webp","caption":"Kunjungan Edukatif ke Balai Kota"},{"url":"/images/kunjungan-wisata.webp","caption":"Wisata Pembelajaran Bersama"},{"url":"/images/lepas-pisah-1.webp","caption":"Kebersamaan Lepas Pisah"}]'::jsonb,
  4,
  true
),
(
  'puncak-tema',
  'Puncak Tema',
  'Acara Puncak Pembelajaran Tematik',
  'Kegiatan penutup setiap tema pembelajaran melalui karya seni, mewarnai, menanam, dan apresiasi hasil belajar anak.',
  'Puncak Tema adalah kegiatan penutup dari setiap rangkaian pembelajaran tematik yang melibatkan anak-anak dalam aktivitas kreatif dan bermakna seperti mewarnai, berkebun, lomba kreatif, dan pameran karya.',
  'award',
  '/images/mewarnai-2.webp',
  '[{"icon":"palette","title":"Kegiatan Kreatif","body":"Mewarnai, menggambar, menanam tanaman, lomba kreatif, dan aktivitas karya seni tematik."},{"icon":"lightbulb","title":"Manfaat Utama","body":"Mengasah kreativitas, melatih motorik halus, dan menumbuhkan rasa percaya diri anak atas karyanya."}]'::jsonb,
  'Contoh Tema Pembelajaran',
  '["Tema Keluarga dan Kasih Sayang","Tema Alam, Tanaman, dan Lingkungan","Tema Hewan-Hewan Kesayangan","Tema Pakaian dan Busana","Tema Makanan Sehat dan Bergizi","Tema Profesi dan Cita-cita"]'::jsonb,
  '[{"url":"/images/mewarnai-1.webp","caption":"Kegiatan Mewarnai"},{"url":"/images/mewarnai-2.webp","caption":"Karya Kreatif Anak"},{"url":"/images/menanam.webp","caption":"Belajar Menanam"},{"url":"/images/lomba-mewarnai.webp","caption":"Lomba Mewarnai"}]'::jsonb,
  5,
  true
),
(
  'ekstrakurikuler-mengaji',
  'Ekstrakurikuler Mengaji',
  'Program Ekstrakurikuler Al-Qur''an',
  'Program tambahan belajar mengaji Al-Qur''an dengan metode yang ramah anak, menyenangkan, dan interaktif.',
  'Ekstrakurikuler Mengaji adalah kegiatan tambahan di luar jam reguler yang dirancang untuk menumbuhkan kecintaan anak terhadap Al-Qur''an sejak dini dengan metode pembelajaran yang lembut, menyenangkan, dan bertahap.',
  'book-open',
  '/images/ekstra-mengaji-2.webp',
  '[{"icon":"book","title":"Metode Pembelajaran","body":"Pendekatan bertahap melalui Iqra dan tartil ramah anak usia dini dengan bimbingan guru sabar."},{"icon":"star","title":"Target Peserta","body":"Terbuka bagi peserta didik KB Al Halal dari tingkat pengenalan huruf hijaiyah hingga lanjutan."}]'::jsonb,
  'Hasil yang Diharapkan',
  '["Mengenal huruf hijaiyah dengan baik dan benar","Membiasakan membaca Al-Qur''an secara bertahap","Hafalan surat-surat pendek pilihan","Menumbuhkan rasa cinta dan hormat kepada Al-Qur''an","Melatih fokus, disiplin, dan konsistensi belajar"]'::jsonb,
  '[{"url":"/images/ekstra-mengaji-1.webp","caption":"Bimbingan Mengaji"},{"url":"/images/ekstra-mengaji-2.webp","caption":"Ekstrakurikuler Mengaji Bersama"}]'::jsonb,
  6,
  true
)
on conflict (slug) do nothing;

-- Fasilitas Sekolah
insert into public.facilities (
  slug, title, subtitle, short_description, full_description, icon, cover_image_url,
  info_cards, highlights_title, highlights, gallery, sort_order, is_active
) values
(
  'ruang-kelas-nyaman',
  'Ruang Kelas yang Nyaman',
  'Fasilitas Utama Pembelajaran',
  'Ruang kelas ramah anak dengan ventilasi baik, pencahayaan alami optimal, dan perabotan yang aman.',
  'Ruang kelas di KB Al Halal dirancang khusus untuk kenyamanan belajar anak usia dini dengan pencahayaan alami yang cukup, sirkulasi udara baik, serta dekorasi edukatif yang membangkitkan semangat belajar.',
  'home',
  '/images/ruang-kelas-1.webp',
  '[{"icon":"layers","title":"Fasilitas Kelas","body":"Meja dan kursi ergonomis ramah anak, papan tulis, rak buku, loker penyimpanan, dan area bermain."},{"icon":"sun","title":"Pencahayaan & Ventilasi","body":"Pencahayaan alami optimal, kipas angin, dan ventilasi udara yang sehat untuk kenyamanan belajar."}]'::jsonb,
  'Keunggulan Ruang Kelas',
  '["Ukuran ruang ideal untuk pendampingan siswa secara personal","Dinding bernuansa cerah dan media visual edukatif","Lantai bersih dan aman untuk aktivitas anak","Sudut baca dengan koleksi buku cerita bergambar","Area khusus kegiatan seni dan kreativitas"]'::jsonb,
  '[{"url":"/images/ruang-kelas-1.webp","caption":"Ruang Kelas Ar Rahiim"},{"url":"/images/ruang-kelas-2.webp","caption":"Ruang Kelas Ar Rahman"},{"url":"/images/ruang-kelas-3.webp","caption":"Ruang Kelas Al Malik"}]'::jsonb,
  1,
  true
),
(
  'ape-indoor',
  'Alat Permainan Edukatif (APE) Indoor',
  'Area Bermain Edukatif Dalam Ruang',
  'Koleksi alat permainan edukatif untuk mengembangkan kreativitas, motorik, dan kognitif anak secara aman.',
  'Area bermain edukatif indoor dilengkapi beragam alat permainan aman yang membantu menstimulasi motorik kasar, motorik halus, koordinasi, dan kemampuan berpikir kreatif anak setiap hari.',
  'puzzle',
  '/images/bermain-1.webp',
  '[{"icon":"puzzle","title":"Jenis APE Indoor","body":"Beragam permainan edukatif, balok susun, mainan motorik, dan perlengkapan aktivitas dalam ruang."},{"icon":"shield","title":"Keamanan Anak","body":"Material permainan dipilih yang aman, ramah anak, dan rutin dibersihkan oleh guru."}]'::jsonb,
  'Manfaat APE Indoor',
  '["Mengembangkan motorik kasar dan halus anak","Meningkatkan keseimbangan dan koordinasi tubuh","Mengasah kepercayaan diri dan keberanian bereksplorasi","Ruang bermain nyaman saat cuaca hujan atau terik","Mendukung sosialisasi dan bermain berkelompok"]'::jsonb,
  '[{"url":"/images/bermain-1.webp","caption":"Aktivitas Bermain Edukatif"},{"url":"/images/bermain-2.webp","caption":"Bermain Bersama Teman"},{"url":"/images/motorik-1.webp","caption":"Latihan Motorik Anak"},{"url":"/images/motorik-2.webp","caption":"Stimulasi Keterampilan Motorik"}]'::jsonb,
  2,
  true
),
(
  'lapangan-bermain-outdoor',
  'Lapangan yang Luas',
  'Area Bermain Luar Ruangan',
  'Lapangan bermain outdoor yang luas, terbuka, dan aman untuk olahraga, senam pagi, dan permainan fisik anak.',
  'Lapangan bermain outdoor memberikan ruang gerak yang lega dan udara segar bagi anak-anak untuk berlari, senam bersama, dan menikmati aktivitas fisik di luar ruangan.',
  'sun',
  '/images/lapangan-1.webp',
  '[{"icon":"sun","title":"Area Terbuka","body":"Halaman luas dengan pencahayaan matahari pagi alami dan area taman di sekitarnya."},{"icon":"activity","title":"Aktivitas Rutin","body":"Digunakan untuk senam pagi, baris-berbaris, permainan kelompok, dan kegiatan luar ruang."}]'::jsonb,
  'Aktivitas di Lapangan',
  '["Aktivitas lari dan bermain bola ringan","Senam pagi rutin bersama seluruh kelas","Kegiatan bermain kelompok di area terbuka","Pembelajaran mengenal alam dan lingkungan sekitar"]'::jsonb,
  '[{"url":"/images/lapangan-1.webp","caption":"Halaman Bermain Utama"},{"url":"/images/lapangan-2.webp","caption":"Area Outdoor Sekolah"},{"url":"/images/lapangan-3.webp","caption":"Aktivitas di Lapangan"}]'::jsonb,
  3,
  true
),
(
  'perpustakaan-buku-cerita',
  'Buku Cerita & Media Literasi',
  'Sudut Baca dan Literasi Anak',
  'Koleksi buku cerita bergambar, buku pengetahuan anak, dan rak loker rapi untuk menumbuhkan minat baca sejak dini.',
  'Pojok literasi dilengkapi beragam buku cerita bergambar dan media pembelajaran visual yang dirancang untuk membiasakan anak mencintai buku dan mendengar kisah-kisah inspiratif Islami.',
  'book-open',
  '/images/buku-cerita.webp',
  '[{"icon":"book","title":"Koleksi Buku","body":"Buku cerita bergambar, buku kisah Islami, buku pengenalan huruf & angka, serta media edukasi visual."},{"icon":"layers","title":"Penyimpanan Rapi","body":"Dilengkapi loker dan rak buku terjangkau agar anak belajar mandiri merapikan kembali."}]'::jsonb,
  'Program Literasi',
  '["Membaca cerita bergambar bersama setiap pekan","Mendongeng interaktif oleh guru pendamping","Latihan kemandirian merawat buku dan loker","Menumbuhkan kosakata dan imajinasi positif anak"]'::jsonb,
  '[{"url":"/images/buku-cerita.webp","caption":"Koleksi Buku Cerita"},{"url":"/images/loker-buku.webp","caption":"Loker Buku & Perlengkapan"}]'::jsonb,
  4,
  true
),
(
  'media-audio-visual',
  'Media Pembelajaran Audio Visual',
  'Dukungan Teknologi Ramah Anak',
  'Peralatan multimedia seperti proyektor dan speaker untuk mendukung pembelajaran yang interaktif dan menarik.',
  'Peralatan audio visual membantu penyampaian materi pembelajaran menjadi lebih hidup melalui video edukatif Islami, lagu anak, kisah nabi, dan presentasi interaktif yang terawasi.',
  'monitor',
  '/images/audio-visual-1.webp',
  '[{"icon":"monitor","title":"Peralatan Media","body":"Proyektor dan sistem speaker untuk menampilkan materi audio visual secara jelas dan nyaman."},{"icon":"sparkles","title":"Penggunaan Terarah","body":"Menonton video edukatif, lagu anak Islami, kisah teladan, dan dokumentasi kegiatan sekolah."}]'::jsonb,
  'Keunggulan Media Pembelajaran',
  '["Membantu anak memahami konsep abstrak lewat visual","Meningkatkan daya tarik dan antusiasme belajar","Menampilkan konten edukatif Islami yang terseleksi","Mendukung kegiatan menonton bersama yang terarah"]'::jsonb,
  '[{"url":"/images/audio-visual-1.webp","caption":"Kegiatan Audio Visual Bersama"},{"url":"/images/audio-visual-2.webp","caption":"Pembelajaran Interaktif"}]'::jsonb,
  5,
  true
)
on conflict (slug) do nothing;

-- Galeri Beranda
do $$
begin
  if not exists (select 1 from public.gallery_items) then
    insert into public.gallery_items (title, category, image_url, alt_text, sort_order, is_featured, is_active) values
      ('Doa & Pembiasaan Ibadah', 'Kegiatan', '/images/doa-pembiasaan.webp', 'Anak-anak KB Al Halal berdoa bersama sebelum belajar', 1, true, true),
      ('Senam & Permainan Motorik', 'Kegiatan', '/images/senam-1.webp', 'Kegiatan senam pagi ceria di KB Al Halal', 2, true, true),
      ('Peringatan Maulid Nabi', 'Hari Besar', '/images/maulid-nabi.webp', 'Peringatan hari besar Islam Maulid Nabi di KB Al Halal', 3, true, true),
      ('Outing Class Balai Kota', 'Outing Class', '/images/kunjungan-balai-kota.webp', 'Kunjungan edukatif Outing Class KB Al Halal ke Balai Kota', 4, true, true),
      ('Kreativitas Puncak Tema', 'Puncak Tema', '/images/mewarnai-2.webp', 'Anak-anak berkarya mewarnai pada kegiatan Puncak Tema', 5, true, true),
      ('Ekstrakurikuler Mengaji', 'Ekskul', '/images/ekstra-mengaji-2.webp', 'Kegiatan ekstrakurikuler mengaji bersama guru KB Al Halal', 6, true, true),
      ('Kegiatan Menanam', 'Puncak Tema', '/images/menanam.webp', 'Anak-anak belajar menanam dan mengenal alam', 7, false, true),
      ('Ruang Kelas Nyaman', 'Fasilitas', '/images/ruang-kelas-1.webp', 'Suasana ruang kelas nyaman KB Al Halal', 8, false, true);
  end if;
end $$;

-- Pengumuman Sekolah
insert into public.announcements (
  slug, title, summary, content, category, image_url, is_pinned, published_at, expires_at, sort_order, is_active
) values
(
  'informasi-pendaftaran-peserta-didik-baru',
  'Informasi Pendaftaran Peserta Didik Baru (PPDB)',
  'KB Al Halal membuka kesempatan bagi orang tua untuk berkonsultasi dan mendaftarkan putra-putri tercinta pada kelas bermain bernuansa Islami.',
  E'Assalamu''alaikum Warahmatullahi Wabarakatuh.\n\nKB Al Halal mengundang Bapak/Ibu orang tua untuk mengenal lebih dekat lingkungan belajar, ruang kelas, serta program pembiasaan Islami di sekolah kami.\n\nKunjungan dan konsultasi pendaftaran dapat dilakukan pada hari Senin sampai Kamis pukul 08.00 – 11.00 WIB di Jl. Kyai Parseh Jaya No.57-56, Bumiayu, Kedungkandang, Malang.\n\nUntuk informasi kuota kelas dan persyaratan berkas, silakan hubungi kami melalui tombol WhatsApp yang tersedia di website ini.',
  'PPDB',
  '/images/hero-kb-al-halal.webp',
  true,
  current_date,
  null,
  1,
  true
),
(
  'jadwal-kegiatan-pembelajaran-mingguan',
  'Jadwal Kegiatan Belajar Mengajar Reguler',
  'Pembelajaran dilaksanakan setiap hari Senin hingga Kamis pukul 08.00 – 11.00 WIB dengan aktivitas harian yang terarah dan menyenangkan.',
  E'Kegiatan belajar mengajar reguler KB Al Halal berlangsung setiap:\n\n- Hari: Senin, Selasa, Rabu, dan Kamis\n- Waktu: 08.00 – 11.00 WIB\n- Lokasi: Gedung KB Al Halal Bumiayu, Malang\n\nSetiap hari anak-anak mengikuti pembiasaan doa bersama, kegiatan tematik, bermain edukatif, serta ekstrakurikuler mengaji sesuai jadwal kelas.',
  'Akademik',
  '/images/doa-pembiasaan.webp',
  false,
  current_date,
  null,
  2,
  true
),
(
  'kegiatan-outing-class-dan-puncak-tema',
  'Agenda Outing Class & Puncak Tema Semester',
  'Beragam agenda belajar di luar kelas dan puncak tema kreatif akan rutin diumumkan melalui halaman ini.',
  E'Sebagai bagian dari pembelajaran kontekstual, KB Al Halal rutin menyelenggarakan kegiatan Outing Class dan Puncak Tema untuk menumbuhkan kreativitas, keberanian, dan wawasan anak.\n\nInformasi detail tanggal pelaksanaan, perlengkapan, dan teknis pendampingan orang tua akan selalu diperbarui di halaman pengumuman ini.',
  'Kegiatan',
  '/images/kunjungan-balai-kota.webp',
  false,
  current_date,
  null,
  3,
  true
)
on conflict (slug) do nothing;
