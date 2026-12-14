export const SITE = {
  name: 'LearnyBee',
  tagline: 'From learning to doing.',
  description:
    'LearnyBee adalah platform pembelajaran dan pengembangan bisnis untuk pelajar, mahasiswa, dan pelaku UMKM.',
  email: 'halo@learnybee.id',
  address: 'Jl. Melati No. 12, Bandar Lampung, Lampung 35141, Indonesia',
  founded: '2026',
};

export const FOUNDERS = [
  {
    slug: 'salsabilla-nesha-arifin',
    name: 'Salsabilla Nesha Arifin',
    role: 'CEO & Founder',
    photo: '/assets/founder-ceo.jpg',
    bio: 'Memimpin arah visi LearnyBee, menyusun strategi produk, dan memastikan setiap fitur menjawab kebutuhan belajar yang nyata.',
    focus: ['Strategi produk', 'Visi perusahaan', 'Kemitraan'],
  },
  {
    slug: 'aurelia-kayla-areefa',
    name: 'Aurelia Kayla Areefa',
    role: 'Finance Manager',
    photo: '/assets/founder-finance.jpg',
    bio: 'Mengelola perencanaan keuangan, penganggaran modul pembelajaran, dan menjaga keberlanjutan biaya operasional platform.',
    focus: ['Perencanaan keuangan', 'Penganggaran', 'Analisis biaya'],
  },
  {
    slug: 'azura-nasywa-utami',
    name: 'Azura Nasywa Utami',
    role: 'Marketing Manager',
    photo: '/assets/founder-marketing.jpg',
    bio: 'Merancang strategi pemasaran digital, membangun kesadaran merek, dan mengelola komunikasi dengan komunitas pengguna.',
    focus: ['Pemasaran digital', 'Brand', 'Komunitas'],
  },
  {
    slug: 'kayla-aisha-fika-rakhsanda',
    name: 'Kayla Aisha Fika Rakhsanda',
    role: 'Human Resource Manager',
    photo: '/assets/founder-hr.jpg',
    bio: 'Membangun budaya kerja kolaboratif, mengelola pengembangan tim, dan memastikan pengalaman pengguna internal yang sehat.',
    focus: ['Pengembangan tim', 'Budaya kerja', 'Rekrutmen'],
  },
  {
    slug: 'dimas-habibi-maulana',
    name: 'Dimas Habibi Maulana',
    role: 'Operations Manager',
    photo: '/assets/founder-ops.jpg',
    bio: 'Menjaga kualitas operasional layanan, mengelola alur kerja teknis, dan memastikan platform berjalan stabil.',
    focus: ['Operasional', 'Kualitas layanan', 'Proses teknis'],
  },
];

export const FAQS = [
  {
    q: 'Apa itu LearnyBee dan siapa yang dapat menggunakannya?',
    a: 'LearnyBee adalah platform pembelajaran dan pengembangan bisnis. Platform ini dirancang untuk pelajar SD hingga SMA, mahasiswa, serta pelaku UMKM yang ingin belajar secara terstruktur dan menerapkannya langsung.',
  },
  {
    q: 'Apakah LearnyBee gratis?',
    a: 'Akun LearnyBee dapat dibuat gratis. Seluruh fitur belajar, kuis, dan pembukuan dasar tersedia tanpa biaya selama masa pengembangan. Bila nanti ada paket berbayar, akan diinformasikan secara jelas sebelum diterapkan.',
  },
  {
    q: 'Bagaimana cara memilih mode Pelajar atau UMKM?',
    a: 'Setelah login, kamu akan diarahkan ke halaman Pilih Programmu. Pilih salah satu mode untuk sesi tersebut. Mode terakhir akan diingat sebagai saran, dan kamu dapat menggantinya kapan saja melalui Pengaturan dengan dialog konfirmasi.',
  },
  {
    q: 'Apakah saya bisa berganti mode setelah memilih?',
    a: 'Bisa. Buka Pengaturan Profil lalu pilih Ganti Mode. Kamu akan diminta mengonfirmasi. Data pelajar dan data usaha disimpan terpisah sehingga tidak tercampur.',
  },
  {
    q: 'Apakah Tutor AI Bee sudah aktif?',
    a: 'Tutor AI Bee dan Ringkas Materi memerlukan kunci API model bahasa yang dikonfigurasi di sisi server. Bila kunci belum tersedia, aplikasi menampilkan ringkasan ekstraktif otomatis dan menjelaskan keterbatasannya secara terbuka. Aplikasi tidak pernah menampilkan hasil AI palsu.',
  },
  {
    q: 'Apakah data pembukuan UMKM saya aman?',
    a: 'Ya. Setiap transaksi disimpan dengan Row Level Security pada database sehingga hanya akun pemilik yang dapat membaca atau mengubahnya. Tidak ada halaman publik yang menampilkan data pembukuan pengguna.',
  },
  {
    q: 'Apakah data belajar saya ikut terlihat oleh pengguna lain?',
    a: 'Tidak. Setiap tabel data memakai Row Level Security Supabase sehingga baris hanya dapat dibaca pemilik akun. Halaman publik seperti /preview hanya menampilkan contoh tampilan statis yang ditandai jelas, bukan data pengguna.',
  },
  {
    q: 'Apakah hasil Try Out dan analisis UTBK merupakan prediksi nilai UTBK saya?',
    a: 'Tidak. Hasil Try Out dan analisis subtes adalah alat latihan untuk memahami kekuatan dan kelemahan, bukan prediksi nilai UTBK sebenarnya. Skor resmi hanya dikeluarkan oleh penyelenggara ujian.',
  },
  {
    q: 'Apakah LearnyBee dapat digunakan tanpa koneksi internet?',
    a: 'Tidak. LearnyBee adalah aplikasi web yang membutuhkan koneksi internet untuk memuat halaman, menyimpan progres belajar, dan mengakses fitur AI. Kami tidak menyediakan mode offline, dan hal ini kami nyatakan terbuka agar kamu tidak kehilangan data saat sinyal terputus.',
  },
  {
    q: 'Bahasa apa saja yang didukung dan bagaimana cara menggantinya?',
    a: 'Antarmuka tersedia dalam Bahasa Indonesia, English, 日本語, العربية, Bahasa Melayu, dan 한국어. Gunakan pemilih bahasa di navbar. Bahasa Arab menampilkan tata letak kanan-ke-kiri, dan tersedia fitur Lihat Asli untuk kembali ke teks sumber.',
  },
];
