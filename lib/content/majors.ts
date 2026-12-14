export type Major = { slug: string; name: string; field: string; courses: Record<number, string[]> };

export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

export const MAJORS: Major[] = [
  {
    slug: 'akuntansi',
    name: 'Akuntansi',
    field: 'Ekonomi & Bisnis',
    courses: {
      1: ['Pengantar Akuntansi', 'Pengantar Bisnis', 'Pengantar Ilmu Ekonomi', 'Matematika Ekonomi'],
      2: ['Akuntansi Keuangan', 'Statistika', 'Hukum Bisnis', 'Manajemen Keuangan'],
      3: ['Akuntansi Biaya', 'Akuntansi Manajemen', 'Perpajakan', 'Sistem Informasi Akuntansi'],
      4: ['Auditing', 'Akuntansi Keuangan Lanjutan', 'Analisis Laporan Keuangan'],
      5: ['Akuntansi Sektor Publik', 'Etika Profesi Akuntansi', 'Manajemen Strategik'],
      6: ['Audit Internal', 'Akuntansi Internasional', 'Perencanaan Pajak'],
      7: ['Seminar Akuntansi', 'Metodologi Penelitian', 'Praktikum Audit'],
      8: ['Skripsi', 'Ujian Komprehensif'],
    },
  },
  {
    slug: 'manajemen',
    name: 'Manajemen',
    field: 'Ekonomi & Bisnis',
    courses: {
      1: ['Pengantar Manajemen', 'Pengantar Bisnis', 'Ekonomi Mikro', 'Matematika Bisnis'],
      2: ['Manajemen Pemasaran', 'Perilaku Organisasi', 'Statistika Bisnis', 'Akuntansi Manajemen'],
      3: ['Manajemen Keuangan', 'Manajemen Operasi', 'Riset Pemasaran'],
      4: ['Manajemen Sumber Daya Manusia', 'Manajemen Strategik', 'Kewirausahaan'],
      5: ['Manajemen Rantai Pasok', 'Bisnis Digital', 'Manajemen Risiko'],
      6: ['Manajemen Perubahan', 'Negosiasi Bisnis', 'Studi Kelayakan Bisnis'],
      7: ['Seminar Manajemen', 'Metodologi Penelitian'],
      8: ['Skripsi'],
    },
  },
  {
    slug: 'ekonomi',
    name: 'Ekonomi',
    field: 'Ekonomi & Bisnis',
    courses: {
      1: ['Pengantar Ilmu Ekonomi', 'Matematika Ekonomi', 'Pengantar Bisnis'],
      2: ['Ekonomi Mikro', 'Ekonomi Makro', 'Statistika Ekonomi'],
      3: ['Ekonomi Pembangunan', 'Ekonometrika', 'Ekonomi Publik'],
      4: ['Ekonomi Moneter', 'Ekonomi Internasional', 'Ekonomi Sumber Daya'],
      5: ['Ekonomi Ketenagakerjaan', 'Ekonomi Digital', 'Ekonomi Kelembagaan'],
      6: ['Ekonomi Regional', 'Ekonomi Syariah', 'Seminar Ekonomi'],
      7: ['Metodologi Penelitian', 'Praktik Kerja Lapangan'],
      8: ['Skripsi'],
    },
  },
  {
    slug: 'pendidikan',
    name: 'Pendidikan',
    field: 'Sosial & Humaniora',
    courses: {
      1: ['Landasan Pendidikan', 'Psikologi Pendidikan', 'Kurikulum dan Pembelajaran'],
      2: ['Evaluasi Pembelajaran', 'Strategi Pembelajaran', 'Media Pembelajaran'],
      3: ['Desain Pembelajaran', 'Manajemen Pendidikan', 'Sosiologi Pendidikan'],
      4: ['Asesmen Berbasis Kelas', 'Teknologi Pendidikan', 'Statistika Pendidikan'],
      5: ['Micro Teaching', 'Bimbingan Konseling', 'Pengembangan Bahan Ajar'],
      6: ['Penelitian Tindakan Kelas', 'Kebijakan Pendidikan'],
      7: ['Praktik Pengalaman Lapangan', 'Seminar Pendidikan'],
      8: ['Skripsi'],
    },
  },
  {
    slug: 'teknik-informatika',
    name: 'Teknik Informatika',
    field: 'Teknologi',
    courses: {
      1: ['Algoritma dan Pemrograman', 'Matematika Diskrit', 'Pengantar Teknologi Informasi'],
      2: ['Struktur Data', 'Basis Data', 'Aljabar Linear'],
      3: ['Pemrograman Web', 'Jaringan Komputer', 'Sistem Operasi'],
      4: ['Rekayasa Perangkat Lunak', 'Pemrograman Berorientasi Objek', 'Keamanan Informasi'],
      5: ['Kecerdasan Buatan', 'Pembelajaran Mesin', 'Analisis dan Desain Sistem'],
      6: ['Cloud Computing', 'Pemrosesan Data Besar', 'Proyek Perangkat Lunak'],
      7: ['Magang', 'Metodologi Penelitian'],
      8: ['Skripsi'],
    },
  },
  {
    slug: 'psikologi',
    name: 'Psikologi',
    field: 'Sosial & Humaniora',
    courses: {
      1: ['Pengantar Psikologi', 'Psikologi Umum', 'Biopsikologi'],
      2: ['Psikologi Perkembangan', 'Psikologi Sosial', 'Metode Penelitian Psikologi'],
      3: ['Psikologi Kepribadian', 'Psikometri', 'Statistika Psikologi'],
      4: ['Psikologi Kognitif', 'Psikologi Klinis', 'Tes Psikologi'],
      5: ['Psikologi Industri dan Organisasi', 'Psikologi Pendidikan', 'Konseling Dasar'],
      6: ['Intervensi Psikologis', 'Psikologi Positif', 'Etika Psikologi'],
      7: ['Praktik Kerja Psikologi', 'Seminar Psikologi'],
      8: ['Skripsi'],
    },
  },
  {
    slug: 'hukum',
    name: 'Hukum',
    field: 'Sosial & Humaniora',
    courses: {
      1: ['Pengantar Ilmu Hukum', 'Hukum Tata Negara', 'Pengantar Hukum Indonesia'],
      2: ['Hukum Perdata', 'Hukum Pidana', 'Hukum Islam'],
      3: ['Hukum Administrasi Negara', 'Hukum Dagang', 'Hukum Internasional'],
      4: ['Hukum Acara Perdata', 'Hukum Acara Pidana', 'Hukum Perburuhan'],
      5: ['Hukum Pajak', 'Hukum Lingkungan', 'Hukum Bisnis'],
      6: ['Perancangan Kontrak', 'Hukum Kekayaan Intelektual', 'Hukum Perbankan'],
      7: ['Praktik Peradilan', 'Klinik Hukum'],
      8: ['Skripsi'],
    },
  },
  {
    slug: 'komunikasi',
    name: 'Komunikasi',
    field: 'Sosial & Humaniora',
    courses: {
      1: ['Pengantar Ilmu Komunikasi', 'Sosiologi Komunikasi', 'Dasar Jurnalistik'],
      2: ['Teori Komunikasi', 'Komunikasi Massa', 'Menulis Kreatif'],
      3: ['Public Relations', 'Komunikasi Pemasaran', 'Produksi Media'],
      4: ['Riset Komunikasi', 'Komunikasi Digital', 'Etika Komunikasi'],
      5: ['Manajemen Brand', 'Konten Digital', 'Strategi Kampanye'],
      6: ['Komunikasi Organisasi', 'Media Relations', 'Analisis Media'],
      7: ['Praktik Kerja Media', 'Seminar Komunikasi'],
      8: ['Skripsi'],
    },
  },
  {
    slug: 'kesehatan',
    name: 'Kesehatan',
    field: 'Kesehatan',
    courses: {
      1: ['Anatomi Dasar', 'Fisiologi', 'Biokimia Dasar'],
      2: ['Mikrobiologi', 'Farmakologi Dasar', 'Statistika Kesehatan'],
      3: ['Patofisiologi', 'Gizi Kesehatan', 'Keperawatan Dasar'],
      4: ['Epidemiologi', 'Kesehatan Masyarakat', 'Asuhan Keperawatan'],
      5: ['Manajemen Pelayanan Kesehatan', 'Promosi Kesehatan', 'Keselamatan Pasien'],
      6: ['Kesehatan Global', 'Etika Kesehatan', 'Riset Kesehatan'],
      7: ['Praktik Klinik', 'Seminar Kesehatan'],
      8: ['Karya Tulis Ilmiah'],
    },
  },
  {
    slug: 'lainnya',
    name: 'Lainnya',
    field: 'Umum',
    courses: {
      1: ['Pengantar Ilmu Sosial', 'Metode Studi', 'Bahasa Akademik'],
      2: ['Metodologi Penelitian', 'Statistika Dasar', 'Penulisan Akademik'],
      3: ['Kajian Interdisipliner', 'Analisis Data', 'Proyek Kolaboratif'],
      4: ['Manajemen Proyek', 'Etika Akademik', 'Komunikasi Ilmiah'],
      5: ['Seminar Topik Khusus', 'Magang'],
      6: ['Studi Lanjut', 'Publikasi Ilmiah'],
      7: ['Proposal Penelitian'],
      8: ['Skripsi'],
    },
  },
];

export type CourseChapter = { slug: string; title: string; description: string; topics: string[] };

export function courseChapters(majorSlug: string, semester: number, course: string): CourseChapter[] {
  const base = `${majorSlug}-${semester}-${course}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return [
    {
      slug: `${base}-pengantar`,
      title: `Pengantar ${course}`,
      description: `Kontrak kuliah, ruang lingkup, dan peta kompetensi ${course}.`,
      topics: ['Ruang lingkup', 'Istilah kunci', 'Peta kompetensi'],
    },
    {
      slug: `${base}-konsep-inti`,
      title: `Konsep Inti ${course}`,
      description: `Konsep-konsep utama yang menjadi fondasi ${course}.`,
      topics: ['Konsep dasar', 'Kerangka analisis', 'Contoh penerapan'],
    },
    {
      slug: `${base}-studi-kasus`,
      title: `Studi Kasus ${course}`,
      description: `Penerapan ${course} pada kasus nyata dan latihan pemecahan masalah.`,
      topics: ['Studi kasus', 'Diskusi kelompok', 'Refleksi'],
    },
    {
      slug: `${base}-evaluasi`,
      title: `Evaluasi ${course}`,
      description: `Ujian tengah/akhir semester, tugas terstruktur, dan rubrik penilaian.`,
      topics: ['Latihan ujian', 'Rubrik penilaian', 'Umpan balik'],
    },
  ];
}

export function findMajor(slug: string) {
  return MAJORS.find((m) => m.slug === slug);
}
