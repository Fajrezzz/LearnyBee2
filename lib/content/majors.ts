import type { Lesson, LessonSection } from './curriculum/types';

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

export type CourseChapter = { slug: string; title: string; description: string; topics: string[]; kind: 'pengantar' | 'konsep-inti' | 'studi-kasus' | 'evaluasi' };

const CHAPTER_KINDS: { kind: CourseChapter['kind']; label: string; description: (course: string) => string; topics: string[] }[] = [
  {
    kind: 'pengantar',
    label: 'Pengantar',
    description: (course) => `Kontrak kuliah, ruang lingkup, dan peta kompetensi ${course}.`,
    topics: ['Ruang lingkup', 'Istilah kunci', 'Peta kompetensi'],
  },
  {
    kind: 'konsep-inti',
    label: 'Konsep Inti',
    description: (course) => `Konsep-konsep utama yang menjadi fondasi ${course}.`,
    topics: ['Konsep dasar', 'Kerangka analisis', 'Contoh penerapan'],
  },
  {
    kind: 'studi-kasus',
    label: 'Studi Kasus',
    description: (course) => `Penerapan ${course} pada kasus nyata dan latihan pemecahan masalah.`,
    topics: ['Studi kasus', 'Diskusi kelompok', 'Refleksi'],
  },
  {
    kind: 'evaluasi',
    label: 'Evaluasi',
    description: () => `Ujian tengah/akhir semester, tugas terstruktur, dan rubrik penilaian.`,
    topics: ['Latihan ujian', 'Rubrik penilaian', 'Umpan balik'],
  },
];

export function courseSlug(course: string) {
  return course.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function courseChapters(majorSlug: string, semester: number, course: string): CourseChapter[] {
  const base = `${majorSlug}-${semester}-${course}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return CHAPTER_KINDS.map(({ kind, label, description, topics }) => ({
    slug: `${base}-${kind}`,
    title: `${label} ${course}`,
    description: description(course),
    topics,
    kind,
  }));
}

/** Stable progress id for a college chapter, shared by the list and lesson pages. */
export function collegeLessonId(majorSlug: string, semester: number, course: string, chapterSlug: string) {
  return `kuliah/${majorSlug}/${semester}/${courseSlug(course)}/${chapterSlug}`;
}

/** Finds a college chapter when the course segment is already a URL slug. */
export function findCourseChapterBySlug(majorSlug: string, semester: number, courseSlugParam: string, chapterSlug: string) {
  const major = findMajor(majorSlug);
  if (!major || !SEMESTERS.includes(semester)) return null;
  const course = (major.courses[semester] ?? []).find((c) => courseSlug(c) === courseSlugParam);
  if (!course) return null;
  const chapters = courseChapters(major.slug, semester, course);
  const chapter = chapters.find((c) => c.slug === chapterSlug);
  if (!chapter) return null;
  return { major, course, chapter, chapters };
}

export function findMajor(slug: string) {
  return MAJORS.find((m) => m.slug === slug);
}

/**
 * Builds a study-guide lesson for a college course chapter. The content is a
 * structured learning guide (ringkasan, aktivitas, daftar periksa) derived
 * from the chapter metadata — not official course material — and is labelled
 * as such on the lesson page.
 */
export function collegeLesson(
  majorSlug: string,
  semester: number,
  course: string,
  chapterSlug: string,
): { lesson: Lesson; chapter: CourseChapter; chapters: CourseChapter[] } | null {
  // Accept either the raw course name or its URL slug as the course segment.
  const found = findCourseChapterBySlug(majorSlug, semester, course, chapterSlug);
  if (!found) return null;
  const { major, course: courseName, chapter, chapters } = found;
  const topics = chapter.topics;

  const guideBody: Record<CourseChapter['kind'], { summary: string; activities: string; checklist: string[] }> = {
    pengantar: {
      summary: [
        `Bab ini memetakan ruang lingkup ${courseName} untuk ${major.name} semester ${semester}. Mulai dari kontrak belajar, istilah kunci yang sering muncul, hingga peta kompetensi yang akan kamu capai di akhir semester.`,
        `Fokus utama: ${topics.join(', ')}. Gunakan bab ini untuk memahami konteks sebelum masuk ke materi inti, lalu tandai istilah yang belum kamu kenal untuk ditanyakan ke Tutor Bee atau dosen.`,
      ].join('\n\n'),
      activities: [
        `Tuliskan tiga istilah kunci dari ${courseName} yang paling sering kamu dengar beserta definisimu sendiri sebelum membaca referensi.`,
        'Baca silabus atau RPS mata kuliah (jika tersedia) dan catat bobot penilaian: tugas, UTS, UAS, dan proyek.',
        'Buat peta singkat: kompetensi apa yang ingin kamu kuasai setelah menyelesaikan mata kuliah ini?',
      ].join('\n\n'),
      checklist: [
        'Saya bisa menjelaskan ruang lingkup mata kuliah dengan kalimat sendiri',
        'Saya mencatat minimal lima istilah kunci beserta artinya',
        'Saya tahu komponen penilaian dan tenggat penting semester ini',
      ],
    },
    'konsep-inti': {
      summary: [
        `Bab ini membahas konsep-konsep inti yang menjadi fondasi ${courseName}: ${topics.join(', ')}.`,
        `Pelajari satu konsep dalam satu waktu. Untuk setiap konsep, coba jawab tiga hal: apa definisinya, mengapa penting, dan bagaimana contoh penerapannya pada soal atau kasus sederhana.`,
      ].join('\n\n'),
      activities: [
        'Buat kartu ringkas (satu konsep per kartu): definisi, rumus/kerangka, dan satu contoh.',
        'Jelaskan konsep terbaru yang kamu pelajari ke teman sekelas atau ke Tutor Bee untuk menguji pemahamanmu.',
        `Kerjakan soal latihan dari buku atau modul ${courseName} pada bagian ${topics[0]}, lalu bandingkan langkahmu dengan pembahasan.`,
      ].join('\n\n'),
      checklist: [
        'Saya bisa menjelaskan setiap konsep inti tanpa melihat catatan',
        'Saya punya satu contoh penerapan untuk tiap konsep',
        'Saya mencatat bagian yang masih membingungkan untuk didiskusikan',
      ],
    },
    'studi-kasus': {
      summary: [
        `Bab ini mengajakmu menerapkan ${courseName} pada kasus nyata, dengan fokus pada ${topics.join(', ')}.`,
        `Pilih satu kasus sederhana di sekitarmu (misalnya usaha kecil, kegiatan kampus, atau berita ekonomi terbaru), lalu analisis menggunakan kerangka yang sudah dipelajari. Tujuannya bukan jawaban tunggal, melainkan melatih penalaran dan komunikasi argumen.`,
      ].join('\n\n'),
      activities: [
        'Pilih satu kasus nyata yang relevan dengan mata kuliah ini.',
        'Terapkan kerangka analisis dari bab konsep inti: data apa yang dibutuhkan, asumsi apa yang dipakai, dan kesimpulan apa yang didapat.',
        'Tulis refleksi setengah halaman: apa yang akan kamu lakukan berbeda jika menghadapi kasus serupa?',
      ].join('\n\n'),
      checklist: [
        'Saya sudah menganalisis minimal satu kasus nyata',
        'Saya bisa menyebut asumsi dan keterbatasan analisis saya',
        'Saya menuliskan refleksi singkat dari kasus tersebut',
      ],
    },
    evaluasi: {
      summary: [
        `Bab ini membantumu mempersiapkan evaluasi ${courseName}: ${topics.join(', ')}.`,
        `Evaluasi yang baik dimulai dari jadwal belajar mundur: tentukan tanggal ujian atau tenggat tugas, bagi materi ke beberapa blok, dan sisihkan waktu untuk latihan soal serta review kesalahan.`,
      ].join('\n\n'),
      activities: [
        'Buat jadwal belajar mundur dari tanggal ujian atau tenggat tugas selama minimal satu minggu.',
        'Kerjakan satu set latihan soal dengan batas waktu, lalu tandai soal yang salah untuk diulang.',
        'Tuliskan rubrik penilaian versi kamu sendiri: apa saja kriteria jawaban yang berkualitas untuk mata kuliah ini?',
      ].join('\n\n'),
      checklist: [
        'Saya punya jadwal belajar sampai tanggal evaluasi',
        'Saya sudah mengerjakan latihan soal dengan batas waktu',
        'Saya tahu jenis kesalahan yang paling sering saya ulangi',
      ],
    },
  };

  const g = guideBody[chapter.kind];
  const sections: LessonSection[] = [
    {
      type: 'summary',
      title: 'Ringkasan bab',
      body: g.summary,
    },
    {
      type: 'discussion',
      title: 'Aktivitas belajar',
      body: g.activities,
    },
    {
      type: 'final',
      title: 'Daftar periksa mandiri',
      body: g.checklist.map((item) => `• ${item}`).join('\n\n'),
    },
  ];

  const labelMap: Record<CourseChapter['kind'], string> = {
    pengantar: 'Pengantar',
    'konsep-inti': 'Konsep inti',
    'studi-kasus': 'Studi kasus',
    evaluasi: 'Persiapan evaluasi',
  };

  const lesson: Lesson = {
    slug: chapter.slug,
    title: chapter.title,
    summary: chapter.description,
    objectives: topics.map((topic) => `Memahami ${topic.toLowerCase()} pada ${courseName}`),
    minutes: chapter.kind === 'evaluasi' ? 20 : 15,
    sections,
  };

  return { lesson: { ...lesson, title: `${labelMap[chapter.kind]} — ${courseName}` }, chapter, chapters };
}
