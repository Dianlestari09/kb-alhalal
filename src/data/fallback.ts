import type {
  ActivityItem,
  AnnouncementItem,
  FacilityItem,
  GalleryItem,
  ProgramItem,
  SiteSettings,
  TeamMember,
} from '../lib/types';

export const FALLBACK_SETTINGS: SiteSettings = {
  id: 1,
  site_name: 'KB Al Halal',
  short_name: 'KB Al Halal',
  tagline: 'Pendidikan Anak Usia Dini Bernuansa Islami di Malang',
  hero_badge: 'PAUD Islami • Terakreditasi B (Baik)',
  hero_title: 'Belajar Sambil Bermain dalam Nuansa Islami yang Hangat',
  hero_subtitle:
    'Kelompok Bermain (KB) Al Halal mendampingi tumbuh kembang anak sejak dini melalui pembelajaran kreatif, aman, penuh kasih sayang, dan berlandaskan akhlakul karimah.',
  hero_image_url: '/images/hero-kb-al-halal.webp',
  hero_cta_label: 'Kenali Lebih Dekat',
  hero_cta_href: '#tentang',
  about_title: 'Tentang KB Al Halal',
  about_body:
    'KB Al Halal adalah lembaga Kelompok Bermain (KB) yang memberikan layanan pendidikan anak usia dini dengan pendekatan bermain sambil belajar yang menyenangkan dan bernuansa Islami. Kami berfokus pada pembentukan karakter, kemandirian, serta pengembangan seluruh aspek perkembangan anak sejak usia dini melalui kegiatan yang kreatif, aman, dan penuh kasih sayang.',
  vision_title: 'Visi KB Al Halal',
  vision_body:
    'Terwujudnya lembaga pendidikan anak usia dini yang unggul dalam menghasilkan anak yang berpendidikan islami, cerdas, kreatif, inovatif, serta berbasis karakter atau berakhlaqul karimah.',
  mission_items: [
    'Membiasakan nilai-nilai Islami, doa harian, dan akhlakul karimah sejak usia dini.',
    'Menghadirkan pembelajaran aktif, kreatif, dan menyenangkan sesuai tahap perkembangan anak.',
    'Membangun lingkungan belajar yang aman, ramah anak, dan penuh kasih sayang.',
    'Menjalin sinergi erat bersama orang tua untuk mendampingi tumbuh kembang anak.',
  ],
  accreditation_grade: 'B',
  accreditation_title: 'Akreditasi Baik',
  accreditation_status: 'Terdaftar dan Terakreditasi',
  accreditation_body:
    'KB Al Halal telah memperoleh akreditasi B (Baik) sebagai bukti komitmen kami terhadap standar kualitas pendidikan anak usia dini yang tinggi. Akreditasi ini mencerminkan dedikasi kami dalam memberikan layanan pendidikan yang optimal dan mendukung perkembangan seluruh aspek anak.',
  operating_hours: [
    { day: 'Senin', time: '08.00 - 11.00 WIB' },
    { day: 'Selasa', time: '08.00 - 11.00 WIB' },
    { day: 'Rabu', time: '08.00 - 11.00 WIB' },
    { day: 'Kamis', time: '08.00 - 11.00 WIB' },
  ],
  address:
    'Jl. Kyai Parseh Jaya No.57-56, Bumiayu, Kec. Kedungkandang, Kota Malang, Jawa Timur 65135',
  maps_embed_url:
    'https://maps.google.com/maps?q=-7.9797,112.7488&z=15&output=embed',
  maps_link_url:
    'https://www.google.com/maps/search/Jl.+Kyai+Parseh+Jaya+No.57-56+Bumiayu+Kedungkandang+Malang+Jawa+Timur+65135/@-7.9797,112.7488,15z',
  whatsapp_number: '62895620092445',
  whatsapp_message:
    'Halo KB Al Halal, saya ingin mengetahui informasi lebih lanjut mengenai pendaftaran dan kegiatan sekolah.',
  email: 'kbalhalal@gmail.com',
  instagram_url: 'https://www.instagram.com/kbalhalal?igsh=a2tsa29semk3Y21o',
  tiktok_url: '',
  youtube_url: 'https://youtube.com/@kbalhalal?si=sCCKOx7MfsRE0rio',
  footer_description:
    'Lembaga Pendidikan Anak Usia Dini (PAUD / Kelompok Bermain) bernuansa Islami di Bumiayu, Kedungkandang, Kota Malang.',
  footer_copyright:
    '© KB Al Halal • KKM 14 Abhinaya Seva UIN Maulana Malik Ibrahim Malang 2025/2026',
  seo_title: 'KB Al Halal Malang - Kelompok Bermain & PAUD Islami Terakreditasi B',
  seo_description:
    'Profil resmi KB Al Halal di Bumiayu, Kedungkandang, Kota Malang. Lembaga pendidikan anak usia dini bernuansa Islami, bermain sambil belajar, terakreditasi B (Baik).',
  seo_keywords:
    'KB Al Halal, PAUD Islami Malang, Kelompok Bermain Bumiayu, PAUD Kedungkandang, sekolah anak usia dini Malang, pendidikan Islam anak',
  og_image_url: '/images/hero-kb-al-halal.webp',
};

export const FALLBACK_TEAM: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Yakut Udhiyah',
    role: 'Kepala Sekolah',
    description:
      'Memimpin dan mengarahkan seluruh kegiatan pendidikan dan pengelolaan KB Al Halal.',
    photo_url: '/images/kepala-sekolah.webp',
    is_leader: true,
    sort_order: 1,
    is_active: true,
  },
  {
    id: 'team-2',
    name: 'Ayu Rahmalia Sabila',
    role: 'Guru Pendamping',
    description: 'Mendampingi pembelajaran dan tumbuh kembang anak di kelas Ar Rahman.',
    photo_url: '/images/guru-arrahman.webp',
    is_leader: false,
    sort_order: 2,
    is_active: true,
  },
  {
    id: 'team-3',
    name: 'Syahnaz Nurul Hidayah',
    role: 'Guru Pendamping',
    description: 'Mendampingi pembelajaran dan tumbuh kembang anak di kelas Ar Rahiim.',
    photo_url: '/images/guru-arrahiim.webp',
    is_leader: false,
    sort_order: 3,
    is_active: true,
  },
  {
    id: 'team-4',
    name: 'Dina Sania',
    role: 'Guru Pendamping',
    description: 'Mendampingi pembelajaran dan tumbuh kembang anak di kelas Al Malik.',
    photo_url: '/images/guru-almalik.webp',
    is_leader: false,
    sort_order: 4,
    is_active: true,
  },
];

export const FALLBACK_PROGRAMS: ProgramItem[] = [
  {
    id: 'prog-1',
    title: 'Bermain Aktif & Menyenangkan',
    description:
      'Pembelajaran bermain aktif dengan pendekatan yang menyenangkan untuk meningkatkan minat dan motivasi anak dalam belajar.',
    icon: 'smile',
    sort_order: 1,
    is_active: true,
  },
  {
    id: 'prog-2',
    title: 'Nilai Islami & Akhlak',
    description:
      'Pembiasaan nilai-nilai Islami dan pembentukan akhlak mulia melalui contoh teladan dan praktik sehari-hari.',
    icon: 'heart',
    sort_order: 2,
    is_active: true,
  },
  {
    id: 'prog-3',
    title: 'Kreativitas & Kognitif',
    description:
      'Pengembangan kreativitas, kemampuan motorik, dan kognitif melalui berbagai kegiatan edukatif yang terarah.',
    icon: 'lightbulb',
    sort_order: 3,
    is_active: true,
  },
  {
    id: 'prog-4',
    title: 'Sosial-Emosional',
    description:
      'Stimulasi perkembangan sosial-emosional dan kemandirian anak agar tumbuh menjadi pribadi yang percaya diri.',
    icon: 'users',
    sort_order: 4,
    is_active: true,
  },
  {
    id: 'prog-5',
    title: 'Kerja Sama Orang Tua',
    description:
      'Keterlibatan aktif dan sinergi bersama orang tua untuk mendukung pembelajaran anak di rumah maupun di sekolah.',
    icon: 'handshake',
    sort_order: 5,
    is_active: true,
  },
  {
    id: 'prog-6',
    title: 'Pembelajaran Digital',
    description:
      'Pemanfaatan media audio visual dan teknologi ramah anak untuk mendukung kualitas dan daya tarik pembelajaran.',
    icon: 'monitor',
    sort_order: 6,
    is_active: true,
  },
];

export const FALLBACK_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    slug: 'doa-pembiasaan-ibadah',
    title: 'Doa & Pembiasaan Ibadah',
    subtitle: 'Pembelajaran Praktik Ibadah Sehari-hari',
    short_description:
      'Kegiatan harian berupa hafalan doa anak-anak dan pembiasaan ibadah sederhana untuk menanamkan nilai spiritual sejak dini.',
    full_description:
      'Doa dan Pembiasaan Ibadah di KB Al Halal adalah program yang mengajarkan anak-anak untuk terbiasa melakukan ibadah sehari-hari dengan baik dan benar, serta memahami makna doa-doa penting dalam kehidupan sehari-hari.',
    icon: 'sparkles',
    cover_image_url: '/images/doa-pembiasaan.webp',
    info_cards: [
      {
        icon: 'book',
        title: 'Materi Pembelajaran',
        body: 'Doa-doa Islami harian, tata cara wudhu, gerakan shalat sederhana, dan amalan baik sehari-hari.',
      },
      {
        icon: 'heart',
        title: 'Tujuan Program',
        body: 'Membentuk kebiasaan ibadah yang baik sejak dini dan menumbuhkan rasa cinta kepada Allah SWT.',
      },
    ],
    highlights_title: 'Aspek Pembelajaran',
    highlights: [
      'Doa-doa harian anak muslim',
      'Tata cara wudhu yang benar',
      'Gerakan dan bacaan shalat sederhana',
      'Akhlak Islami dalam keseharian',
      'Pembiasaan berbuat baik dan hormat kepada orang tua',
    ],
    gallery: [
      { url: '/images/doa-pembiasaan.webp', caption: 'Doa Bersama Sebelum Belajar' },
      { url: '/images/ibadah-pembiasaan.webp', caption: 'Pembiasaan Ibadah Harian' },
    ],
    sort_order: 1,
    is_active: true,
  },
  {
    id: 'act-2',
    slug: 'senam-permainan-motorik',
    title: 'Senam & Permainan Motorik',
    subtitle: 'Pengembangan Kesehatan dan Keterampilan Fisik',
    short_description:
      'Program senam pagi serta permainan motorik kasar dan halus untuk mengembangkan kemampuan fisik dan koordinasi tubuh anak.',
    full_description:
      'Senam & Permainan Motorik di KB Al Halal dirancang untuk mengembangkan kemampuan fisik anak melalui kegiatan senam pagi yang ceria dan permainan edukatif yang merangsang perkembangan motorik kasar maupun halus.',
    icon: 'activity',
    cover_image_url: '/images/senam-1.webp',
    info_cards: [
      {
        icon: 'activity',
        title: 'Jenis Kegiatan',
        body: 'Senam pagi, permainan motorik kasar, permainan motorik halus, dan aktivitas outdoor yang aman.',
      },
      {
        icon: 'heart',
        title: 'Manfaat Kesehatan',
        body: 'Meningkatkan kesehatan fisik, koordinasi tubuh, kekuatan otot, keseimbangan, dan kepercayaan diri anak.',
      },
    ],
    highlights_title: 'Aspek Pengembangan',
    highlights: [
      'Senam pagi untuk kelenturan tubuh dan kebugaran',
      'Permainan motorik kasar (lari, melompat, melempar)',
      'Permainan motorik halus (menggunting, melipat, menempel)',
      'Olahraga sederhana dan permainan kelompok',
      'Kesadaran pentingnya hidup sehat sejak dini',
      'Kerja sama dan sportivitas dalam bermain',
    ],
    gallery: [
      { url: '/images/senam-1.webp', caption: 'Senam Pagi Bersama' },
      { url: '/images/senam-2.webp', caption: 'Permainan Motorik Anak' },
    ],
    sort_order: 2,
    is_active: true,
  },
  {
    id: 'act-3',
    slug: 'peringatan-hari-besar',
    title: 'Peringatan Hari Besar',
    subtitle: 'Perayaan Hari Besar Nasional dan Islami',
    short_description:
      'Perayaan hari besar nasional dan Islami seperti Ramadhan, Idul Fitri, Maulid Nabi, Isra Miraj, dan Hari Kemerdekaan.',
    full_description:
      'Peringatan Hari Besar di KB Al Halal mengajak seluruh peserta didik merayakan momen spesial nasional dan Islami melalui acara seru, hangat, dan edukatif bersama guru serta orang tua.',
    icon: 'calendar',
    cover_image_url: '/images/maulid-nabi.webp',
    info_cards: [
      {
        icon: 'calendar',
        title: 'Hari Besar yang Dirayakan',
        body: 'Pondok Ramadhan, Maulid Nabi, Isra Miraj, Hari Kemerdekaan, Hari Santri, dan momen edukatif lainnya.',
      },
      {
        icon: 'users',
        title: 'Partisipasi Bersama',
        body: 'Melibatkan siswa, guru, orang tua, dan lingkungan sekitar untuk mempererat silaturahmi.',
      },
    ],
    highlights_title: 'Manfaat Kegiatan',
    highlights: [
      'Meningkatkan rasa kebersamaan dan persaudaraan',
      'Mengenalkan nilai-nilai Islami dan nasionalisme',
      'Menciptakan kenangan indah masa kecil anak',
      'Memberikan pengalaman belajar tematik yang berkesan',
      'Memperkuat sinergi sekolah, keluarga, dan masyarakat',
    ],
    gallery: [
      { url: '/images/pondok-ramadhan.webp', caption: 'Pondok Ramadhan' },
      { url: '/images/maulid-nabi.webp', caption: 'Peringatan Maulid Nabi' },
      { url: '/images/isra-miraj.webp', caption: 'Peringatan Isra Miraj' },
    ],
    sort_order: 3,
    is_active: true,
  },
  {
    id: 'act-4',
    slug: 'outing-class',
    title: 'Outing Class',
    subtitle: 'Kunjungan Edukatif dan Wisata Pembelajaran',
    short_description:
      'Kegiatan belajar di luar kelas dengan mengunjungi tempat edukatif untuk memperluas wawasan dan pengalaman belajar anak.',
    full_description:
      'Outing Class di KB Al Halal merupakan kegiatan belajar di luar ruang yang memberikan pengalaman nyata kepada anak melalui kunjungan ke tempat bersejarah, institusi pemerintahan, dan destinasi wisata edukatif di sekitar Malang.',
    icon: 'compass',
    cover_image_url: '/images/kunjungan-balai-kota.webp',
    info_cards: [
      {
        icon: 'map-pin',
        title: 'Lokasi Kunjungan',
        body: 'Balai Kota, taman kota, museum, tempat wisata edukatif, dan ruang belajar publik lainnya.',
      },
      {
        icon: 'lightbulb',
        title: 'Tujuan Pembelajaran',
        body: 'Menumbuhkan rasa ingin tahu, keberanian, dan wawasan anak melalui pengamatan langsung.',
      },
    ],
    highlights_title: 'Manfaat Outing Class',
    highlights: [
      'Pembelajaran kontekstual langsung di luar kelas',
      'Mengenal lingkungan, sejarah, dan budaya lokal',
      'Memperkuat rasa cinta tanah air sejak dini',
      'Membangun kebersamaan antar siswa, guru, dan orang tua',
      'Menciptakan pengalaman belajar yang menyenangkan dan tak terlupakan',
    ],
    gallery: [
      { url: '/images/kunjungan-balai-kota.webp', caption: 'Kunjungan Edukatif ke Balai Kota' },
      { url: '/images/kunjungan-wisata.webp', caption: 'Wisata Pembelajaran Bersama' },
      { url: '/images/lepas-pisah-1.webp', caption: 'Kebersamaan Lepas Pisah' },
    ],
    sort_order: 4,
    is_active: true,
  },
  {
    id: 'act-5',
    slug: 'puncak-tema',
    title: 'Puncak Tema',
    subtitle: 'Acara Puncak Pembelajaran Tematik',
    short_description:
      'Kegiatan penutup setiap tema pembelajaran melalui karya seni, mewarnai, menanam, dan apresiasi hasil belajar anak.',
    full_description:
      'Puncak Tema adalah kegiatan penutup dari setiap rangkaian pembelajaran tematik yang melibatkan anak-anak dalam aktivitas kreatif dan bermakna seperti mewarnai, berkebun, lomba kreatif, dan pameran karya.',
    icon: 'award',
    cover_image_url: '/images/mewarnai-2.webp',
    info_cards: [
      {
        icon: 'palette',
        title: 'Kegiatan Kreatif',
        body: 'Mewarnai, menggambar, menanam tanaman, lomba kreatif, dan aktivitas karya seni tematik.',
      },
      {
        icon: 'lightbulb',
        title: 'Manfaat Utama',
        body: 'Mengasah kreativitas, melatih motorik halus, dan menumbuhkan rasa percaya diri anak atas karyanya.',
      },
    ],
    highlights_title: 'Contoh Tema Pembelajaran',
    highlights: [
      'Tema Keluarga dan Kasih Sayang',
      'Tema Alam, Tanaman, dan Lingkungan',
      'Tema Hewan-Hewan Kesayangan',
      'Tema Pakaian dan Busana',
      'Tema Makanan Sehat dan Bergizi',
      'Tema Profesi dan Cita-cita',
    ],
    gallery: [
      { url: '/images/mewarnai-1.webp', caption: 'Kegiatan Mewarnai' },
      { url: '/images/mewarnai-2.webp', caption: 'Karya Kreatif Anak' },
      { url: '/images/menanam.webp', caption: 'Belajar Menanam' },
      { url: '/images/lomba-mewarnai.webp', caption: 'Lomba Mewarnai' },
    ],
    sort_order: 5,
    is_active: true,
  },
  {
    id: 'act-6',
    slug: 'ekstrakurikuler-mengaji',
    title: 'Ekstrakurikuler Mengaji',
    subtitle: "Program Ekstrakurikuler Al-Qur'an",
    short_description:
      "Program tambahan belajar mengaji Al-Qur'an dengan metode yang ramah anak, menyenangkan, dan interaktif.",
    full_description:
      "Ekstrakurikuler Mengaji adalah kegiatan tambahan di luar jam reguler yang dirancang untuk menumbuhkan kecintaan anak terhadap Al-Qur'an sejak dini dengan metode pembelajaran yang lembut, menyenangkan, dan bertahap.",
    icon: 'book-open',
    cover_image_url: '/images/ekstra-mengaji-2.webp',
    info_cards: [
      {
        icon: 'book',
        title: 'Metode Pembelajaran',
        body: 'Pendekatan bertahap melalui Iqra dan tartil ramah anak usia dini dengan bimbingan guru sabar.',
      },
      {
        icon: 'star',
        title: 'Target Peserta',
        body: 'Terbuka bagi peserta didik KB Al Halal dari tingkat pengenalan huruf hijaiyah hingga lanjutan.',
      },
    ],
    highlights_title: 'Hasil yang Diharapkan',
    highlights: [
      'Mengenal huruf hijaiyah dengan baik dan benar',
      "Membiasakan membaca Al-Qur'an secara bertahap",
      'Hafalan surat-surat pendek pilihan',
      "Menumbuhkan rasa cinta dan hormat kepada Al-Qur'an",
      'Melatih fokus, disiplin, dan konsistensi belajar',
    ],
    gallery: [
      { url: '/images/ekstra-mengaji-1.webp', caption: 'Bimbingan Mengaji' },
      { url: '/images/ekstra-mengaji-2.webp', caption: 'Ekstrakurikuler Mengaji Bersama' },
    ],
    sort_order: 6,
    is_active: true,
  },
];

export const FALLBACK_FACILITIES: FacilityItem[] = [
  {
    id: 'fac-1',
    slug: 'ruang-kelas-nyaman',
    title: 'Ruang Kelas yang Nyaman',
    subtitle: 'Fasilitas Utama Pembelajaran',
    short_description:
      'Ruang kelas ramah anak dengan ventilasi baik, pencahayaan alami optimal, dan perabotan yang aman.',
    full_description:
      'Ruang kelas di KB Al Halal dirancang khusus untuk kenyamanan belajar anak usia dini dengan pencahayaan alami yang cukup, sirkulasi udara baik, serta dekorasi edukatif yang membangkitkan semangat belajar.',
    icon: 'home',
    cover_image_url: '/images/ruang-kelas-1.webp',
    info_cards: [
      {
        icon: 'layers',
        title: 'Fasilitas Kelas',
        body: 'Meja dan kursi ergonomis ramah anak, papan tulis, rak buku, loker penyimpanan, dan area bermain.',
      },
      {
        icon: 'sun',
        title: 'Pencahayaan & Ventilasi',
        body: 'Pencahayaan alami optimal, kipas angin, dan ventilasi udara yang sehat untuk kenyamanan belajar.',
      },
    ],
    highlights_title: 'Keunggulan Ruang Kelas',
    highlights: [
      'Ukuran ruang ideal untuk pendampingan siswa secara personal',
      'Dinding bernuansa cerah dan media visual edukatif',
      'Lantai bersih dan aman untuk aktivitas anak',
      'Sudut baca dengan koleksi buku cerita bergambar',
      'Area khusus kegiatan seni dan kreativitas',
    ],
    gallery: [
      { url: '/images/ruang-kelas-1.webp', caption: 'Ruang Kelas Ar Rahiim' },
      { url: '/images/ruang-kelas-2.webp', caption: 'Ruang Kelas Ar Rahman' },
      { url: '/images/ruang-kelas-3.webp', caption: 'Ruang Kelas Al Malik' },
    ],
    sort_order: 1,
    is_active: true,
  },
  {
    id: 'fac-2',
    slug: 'ape-indoor',
    title: 'Alat Permainan Edukatif (APE) Indoor',
    subtitle: 'Area Bermain Edukatif Dalam Ruang',
    short_description:
      'Koleksi alat permainan edukatif untuk mengembangkan kreativitas, motorik, dan kognitif anak secara aman.',
    full_description:
      'Area bermain edukatif indoor dilengkapi beragam alat permainan aman yang membantu menstimulasi motorik kasar, motorik halus, koordinasi, dan kemampuan berpikir kreatif anak setiap hari.',
    icon: 'puzzle',
    cover_image_url: '/images/bermain-1.webp',
    info_cards: [
      {
        icon: 'puzzle',
        title: 'Jenis APE Indoor',
        body: 'Beragam permainan edukatif, balok susun, mainan motorik, dan perlengkapan aktivitas dalam ruang.',
      },
      {
        icon: 'shield',
        title: 'Keamanan Anak',
        body: 'Material permainan dipilih yang aman, ramah anak, dan rutin dibersihkan oleh guru.',
      },
    ],
    highlights_title: 'Manfaat APE Indoor',
    highlights: [
      'Mengembangkan motorik kasar dan halus anak',
      'Meningkatkan keseimbangan dan koordinasi tubuh',
      'Mengasah kepercayaan diri dan keberanian bereksplorasi',
      'Ruang bermain nyaman saat cuaca hujan atau terik',
      'Mendukung sosialisasi dan bermain berkelompok',
    ],
    gallery: [
      { url: '/images/bermain-1.webp', caption: 'Aktivitas Bermain Edukatif' },
      { url: '/images/bermain-2.webp', caption: 'Bermain Bersama Teman' },
      { url: '/images/motorik-1.webp', caption: 'Latihan Motorik Anak' },
      { url: '/images/motorik-2.webp', caption: 'Stimulasi Keterampilan Motorik' },
    ],
    sort_order: 2,
    is_active: true,
  },
  {
    id: 'fac-3',
    slug: 'lapangan-bermain-outdoor',
    title: 'Lapangan yang Luas',
    subtitle: 'Area Bermain Luar Ruangan',
    short_description:
      'Lapangan bermain outdoor yang luas, terbuka, dan aman untuk olahraga, senam pagi, dan permainan fisik anak.',
    full_description:
      'Lapangan bermain outdoor memberikan ruang gerak yang lega dan udara segar bagi anak-anak untuk berlari, senam bersama, dan menikmati aktivitas fisik di luar ruangan.',
    icon: 'sun',
    cover_image_url: '/images/lapangan-1.webp',
    info_cards: [
      {
        icon: 'sun',
        title: 'Area Terbuka',
        body: 'Halaman luas dengan pencahayaan matahari pagi alami dan area taman di sekitarnya.',
      },
      {
        icon: 'activity',
        title: 'Aktivitas Rutin',
        body: 'Digunakan untuk senam pagi, baris-berbaris, permainan kelompok, dan kegiatan luar ruang.',
      },
    ],
    highlights_title: 'Aktivitas di Lapangan',
    highlights: [
      'Aktivitas lari dan bermain bola ringan',
      'Senam pagi rutin bersama seluruh kelas',
      'Kegiatan bermain kelompok di area terbuka',
      'Pembelajaran mengenal alam dan lingkungan sekitar',
    ],
    gallery: [
      { url: '/images/lapangan-1.webp', caption: 'Halaman Bermain Utama' },
      { url: '/images/lapangan-2.webp', caption: 'Area Outdoor Sekolah' },
      { url: '/images/lapangan-3.webp', caption: 'Aktivitas di Lapangan' },
    ],
    sort_order: 3,
    is_active: true,
  },
  {
    id: 'fac-4',
    slug: 'perpustakaan-buku-cerita',
    title: 'Buku Cerita & Media Literasi',
    subtitle: 'Sudut Baca dan Literasi Anak',
    short_description:
      'Koleksi buku cerita bergambar, buku pengetahuan anak, dan rak loker rapi untuk menumbuhkan minat baca sejak dini.',
    full_description:
      'Pojok literasi dilengkapi beragam buku cerita bergambar dan media pembelajaran visual yang dirancang untuk membiasakan anak mencintai buku dan mendengar kisah-kisah inspiratif Islami.',
    icon: 'book-open',
    cover_image_url: '/images/buku-cerita.webp',
    info_cards: [
      {
        icon: 'book',
        title: 'Koleksi Buku',
        body: 'Buku cerita bergambar, buku kisah Islami, buku pengenalan huruf & angka, serta media edukasi visual.',
      },
      {
        icon: 'layers',
        title: 'Penyimpanan Rapi',
        body: 'Dilengkapi loker dan rak buku terjangkau agar anak belajar mandiri merapikan kembali.',
      },
    ],
    highlights_title: 'Program Literasi',
    highlights: [
      'Membaca cerita bergambar bersama setiap pekan',
      'Mendongeng interaktif oleh guru pendamping',
      'Latihan kemandirian merawat buku dan loker',
      'Menumbuhkan kosakata dan imajinasi positif anak',
    ],
    gallery: [
      { url: '/images/buku-cerita.webp', caption: 'Koleksi Buku Cerita' },
      { url: '/images/loker-buku.webp', caption: 'Loker Buku & Perlengkapan' },
    ],
    sort_order: 4,
    is_active: true,
  },
  {
    id: 'fac-5',
    slug: 'media-audio-visual',
    title: 'Media Pembelajaran Audio Visual',
    subtitle: 'Dukungan Teknologi Ramah Anak',
    short_description:
      'Peralatan multimedia seperti proyektor dan speaker untuk mendukung pembelajaran yang interaktif dan menarik.',
    full_description:
      'Peralatan audio visual membantu penyampaian materi pembelajaran menjadi lebih hidup melalui video edukatif Islami, lagu anak, kisah nabi, dan presentasi interaktif yang terawasi.',
    icon: 'monitor',
    cover_image_url: '/images/audio-visual-1.webp',
    info_cards: [
      {
        icon: 'monitor',
        title: 'Peralatan Media',
        body: 'Proyektor dan sistem speaker untuk menampilkan materi audio visual secara jelas dan nyaman.',
      },
      {
        icon: 'sparkles',
        title: 'Penggunaan Terarah',
        body: 'Menonton video edukatif, lagu anak Islami, kisah teladan, dan dokumentasi kegiatan sekolah.',
      },
    ],
    highlights_title: 'Keunggulan Media Pembelajaran',
    highlights: [
      'Membantu anak memahami konsep abstrak lewat visual',
      'Meningkatkan daya tarik dan antusiasme belajar',
      'Menampilkan konten edukatif Islami yang terseleksi',
      'Mendukung kegiatan menonton bersama yang terarah',
    ],
    gallery: [
      { url: '/images/audio-visual-1.webp', caption: 'Kegiatan Audio Visual Bersama' },
      { url: '/images/audio-visual-2.webp', caption: 'Pembelajaran Interaktif' },
    ],
    sort_order: 5,
    is_active: true,
  },
];

export const FALLBACK_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Doa & Pembiasaan Ibadah',
    category: 'Kegiatan',
    image_url: '/images/doa-pembiasaan.webp',
    alt_text: 'Anak-anak KB Al Halal berdoa bersama sebelum belajar',
    sort_order: 1,
    is_featured: true,
    is_active: true,
  },
  {
    id: 'gal-2',
    title: 'Senam & Permainan Motorik',
    category: 'Kegiatan',
    image_url: '/images/senam-1.webp',
    alt_text: 'Kegiatan senam pagi ceria di KB Al Halal',
    sort_order: 2,
    is_featured: true,
    is_active: true,
  },
  {
    id: 'gal-3',
    title: 'Peringatan Maulid Nabi',
    category: 'Hari Besar',
    image_url: '/images/maulid-nabi.webp',
    alt_text: 'Peringatan hari besar Islam Maulid Nabi di KB Al Halal',
    sort_order: 3,
    is_featured: true,
    is_active: true,
  },
  {
    id: 'gal-4',
    title: 'Outing Class Balai Kota',
    category: 'Outing Class',
    image_url: '/images/kunjungan-balai-kota.webp',
    alt_text: 'Kunjungan edukatif Outing Class KB Al Halal ke Balai Kota',
    sort_order: 4,
    is_featured: true,
    is_active: true,
  },
  {
    id: 'gal-5',
    title: 'Kreativitas Puncak Tema',
    category: 'Puncak Tema',
    image_url: '/images/mewarnai-2.webp',
    alt_text: 'Anak-anak berkarya mewarnai pada kegiatan Puncak Tema',
    sort_order: 5,
    is_featured: true,
    is_active: true,
  },
  {
    id: 'gal-6',
    title: 'Ekstrakurikuler Mengaji',
    category: 'Ekskul',
    image_url: '/images/ekstra-mengaji-2.webp',
    alt_text: 'Kegiatan ekstrakurikuler mengaji bersama guru KB Al Halal',
    sort_order: 6,
    is_featured: true,
    is_active: true,
  },
  {
    id: 'gal-7',
    title: 'Kegiatan Menanam',
    category: 'Puncak Tema',
    image_url: '/images/menanam.webp',
    alt_text: 'Anak-anak belajar menanam dan mengenal alam',
    sort_order: 7,
    is_featured: false,
    is_active: true,
  },
  {
    id: 'gal-8',
    title: 'Ruang Kelas Nyaman',
    category: 'Fasilitas',
    image_url: '/images/ruang-kelas-1.webp',
    alt_text: 'Suasana ruang kelas nyaman KB Al Halal',
    sort_order: 8,
    is_featured: false,
    is_active: true,
  },
];

export const FALLBACK_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    slug: 'informasi-pendaftaran-peserta-didik-baru',
    title: 'Informasi Pendaftaran Peserta Didik Baru (PPDB)',
    summary:
      'KB Al Halal membuka kesempatan bagi orang tua untuk berkonsultasi dan mendaftarkan putra-putri tercinta pada kelas bermain bernuansa Islami.',
    content:
      "Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\nKB Al Halal mengundang Bapak/Ibu orang tua untuk mengenal lebih dekat lingkungan belajar, ruang kelas, serta program pembiasaan Islami di sekolah kami.\n\nKunjungan dan konsultasi pendaftaran dapat dilakukan pada hari Senin sampai Kamis pukul 08.00 – 11.00 WIB di Jl. Kyai Parseh Jaya No.57-56, Bumiayu, Kedungkandang, Malang.\n\nUntuk informasi kuota kelas dan persyaratan berkas, silakan hubungi kami melalui tombol WhatsApp yang tersedia di website ini.",
    category: 'PPDB',
    image_url: '/images/hero-kb-al-halal.webp',
    is_pinned: true,
    published_at: '2026-12-01',
    expires_at: null,
    sort_order: 1,
    is_active: true,
  },
  {
    id: 'ann-2',
    slug: 'jadwal-kegiatan-pembelajaran-mingguan',
    title: 'Jadwal Kegiatan Belajar Mengajar Reguler',
    summary:
      'Pembelajaran dilaksanakan setiap hari Senin hingga Kamis pukul 08.00 – 11.00 WIB dengan aktivitas harian yang terarah dan menyenangkan.',
    content:
      'Kegiatan belajar mengajar reguler KB Al Halal berlangsung setiap:\n\n- Hari: Senin, Selasa, Rabu, dan Kamis\n- Waktu: 08.00 – 11.00 WIB\n- Lokasi: Gedung KB Al Halal Bumiayu, Malang\n\nSetiap hari anak-anak mengikuti pembiasaan doa bersama, kegiatan tematik, bermain edukatif, serta ekstrakurikuler mengaji sesuai jadwal kelas.',
    category: 'Akademik',
    image_url: '/images/doa-pembiasaan.webp',
    is_pinned: false,
    published_at: '2026-11-15',
    expires_at: null,
    sort_order: 2,
    is_active: true,
  },
  {
    id: 'ann-3',
    slug: 'kegiatan-outing-class-dan-puncak-tema',
    title: 'Agenda Outing Class & Puncak Tema Semester',
    summary:
      'Beragam agenda belajar di luar kelas dan puncak tema kreatif akan rutin diumumkan melalui halaman ini.',
    content:
      'Sebagai bagian dari pembelajaran kontekstual, KB Al Halal rutin menyelenggarakan kegiatan Outing Class dan Puncak Tema untuk menumbuhkan kreativitas, keberanian, dan wawasan anak.\n\nInformasi detail tanggal pelaksanaan, perlengkapan, dan teknis pendampingan orang tua akan selalu diperbarui di halaman pengumuman ini.',
    category: 'Kegiatan',
    image_url: '/images/kunjungan-balai-kota.webp',
    is_pinned: false,
    published_at: '2026-11-01',
    expires_at: null,
    sort_order: 3,
    is_active: true,
  },
];
