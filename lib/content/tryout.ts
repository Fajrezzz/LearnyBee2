import type { QuizQuestion } from '@/lib/types';

export type TryoutPackage = {
  slug: string;
  title: string;
  description: string;
  durationMinutes: number;
  sections: { code: string; name: string; count: number }[];
  questions: (QuizQuestion & { section: string; sectionName: string })[];
};

export const TRYOUT_PACKAGES: TryoutPackage[] = [
  {
    slug: 'tryout-snbt-1',
    title: 'Try Out SNBT — Paket 1',
    description:
      'Paket contoh berisi 10 soal orisinal yang tersebar di enam subtes UTBK. Soal dibuat untuk latihan pengenalan format, bukan prediksi nilai UTBK sebenarnya.',
    durationMinutes: 20,
    sections: [
      { code: 'PU', name: 'Penalaran Umum', count: 2 },
      { code: 'PBM', name: 'Pemahaman Bacaan dan Menulis', count: 2 },
      { code: 'PK', name: 'Pengetahuan Kuantitatif', count: 2 },
      { code: 'LBI', name: 'Literasi Bahasa Indonesia', count: 2 },
      { code: 'LBE', name: 'Literasi Bahasa Inggris', count: 1 },
      { code: 'PM', name: 'Penalaran Matematika', count: 1 },
    ],
    questions: [
      {
        id: 'q1',
        section: 'PU',
        sectionName: 'Penalaran Umum',
        question:
          'Semua anggota klub membaca buku setiap pekan. Sebagian anggota klub mengikuti lomba menulis. Kesimpulan yang paling tepat adalah …',
        options: [
          'Semua peserta lomba menulis membaca buku setiap pekan',
          'Sebagian yang membaca buku setiap pekan mengikuti lomba menulis',
          'Tidak ada peserta lomba menulis yang membaca buku',
          'Semua yang membaca buku setiap pekan mengikuti lomba menulis',
        ],
        answer: 1,
        explanation: 'Anggota klub membaca setiap pekan, dan sebagian anggota mengikuti lomba, sehingga sebagian pembaca rutin juga peserta lomba.',
        subtopic: 'Silogisme',
      },
      {
        id: 'q2',
        section: 'PU',
        sectionName: 'Penalaran Umum',
        question:
          'Sebuah toko menaikkan harga 20%, lalu memberi diskon 20% dari harga baru. Dibandingkan harga awal, harga akhirnya …',
        options: ['Sama', 'Lebih rendah 4%', 'Lebih tinggi 4%', 'Lebih rendah 20%'],
        answer: 1,
        explanation: 'Harga akhir = 1,2 × 0,8 = 0,96 dari harga awal, artinya 4% lebih rendah.',
        subtopic: 'Penalaran kuantitatif',
      },
      {
        id: 'q3',
        section: 'PBM',
        sectionName: 'Pemahaman Bacaan dan Menulis',
        question: 'Penulisan kalimat yang paling efektif adalah …',
        options: [
          'Para siswa-siswa semua berkumpul bersama di lapangan.',
          'Para siswa berkumpul di lapangan.',
          'Siswa-siswa para semuanya berkumpul di lapangan.',
          'Berkumpul para siswa-siswa di lapangan bersama.',
        ],
        answer: 1,
        explanation: 'Kalimat kedua hemat kata dan jelas subjek serta predikatnya.',
        subtopic: 'Kalimat efektif',
      },
      {
        id: 'q4',
        section: 'PBM',
        sectionName: 'Pemahaman Bacaan dan Menulis',
        question: 'Kata baku yang benar adalah …',
        options: ['praktik', 'praktek', 'praktekan', 'praktikkan'],
        answer: 0,
        explanation: 'Bentuk baku menurut KBBI adalah "praktik".',
        subtopic: 'Ejaan',
      },
      {
        id: 'q5',
        section: 'PK',
        sectionName: 'Pengetahuan Kuantitatif',
        question: 'Jika 30% dari suatu bilangan adalah 45, bilangan tersebut adalah …',
        options: ['120', '135', '150', '165'],
        answer: 2,
        explanation: '0,3x = 45 sehingga x = 150.',
        subtopic: 'Persentase',
      },
      {
        id: 'q6',
        section: 'PK',
        sectionName: 'Pengetahuan Kuantitatif',
        question: 'Rata-rata lima bilangan adalah 12. Jika satu bilangan bernilai 20 dikeluarkan, rata-rata empat bilangan sisanya adalah …',
        options: ['8', '10', '11', '12'],
        answer: 1,
        explanation: 'Jumlah awal 60, dikurangi 20 menjadi 40; 40 / 4 = 10.',
        subtopic: 'Statistika dasar',
      },
      {
        id: 'q7',
        section: 'LBI',
        sectionName: 'Literasi Bahasa Indonesia',
        question:
          '"Penjualan daring meningkat 30% pada kuartal terakhir." Pernyataan tersebut termasuk …',
        options: ['Opini', 'Fakta terukur', 'Asumsi', 'Hipotesis'],
        answer: 1,
        explanation: 'Pernyataan memuat angka yang dapat diverifikasi sehingga termasuk fakta terukur.',
        subtopic: 'Fakta dan opini',
      },
      {
        id: 'q8',
        section: 'LBI',
        sectionName: 'Literasi Bahasa Indonesia',
        question: 'Ide pokok sebuah paragraf biasanya terdapat pada …',
        options: ['Kalimat utama', 'Kalimat terpanjang', 'Kalimat terakhir saja', 'Kata tersulit'],
        answer: 0,
        explanation: 'Ide pokok terletak pada kalimat utama yang dapat berada di awal atau akhir paragraf.',
        subtopic: 'Ide pokok',
      },
      {
        id: 'q9',
        section: 'LBE',
        sectionName: 'Literasi Bahasa Inggris',
        question: 'The word "significant" in the passage most nearly means …',
        options: ['Minor', 'Important', 'Temporary', 'Hidden'],
        answer: 1,
        explanation: '"Significant" means important or notable.',
        subtopic: 'Vocabulary in context',
      },
      {
        id: 'q10',
        section: 'PM',
        sectionName: 'Penalaran Matematika',
        question:
          'Sebuah usaha memiliki biaya tetap Rp120.000 dan biaya variabel Rp8.000 per unit. Jika harga jual Rp12.000 per unit, jumlah unit minimum agar tidak merugi adalah …',
        options: ['20 unit', '25 unit', '30 unit', '35 unit'],
        answer: 2,
        explanation: 'Margin kontribusi = 12.000 - 8.000 = 4.000. BEP = 120.000 / 4.000 = 30 unit.',
        subtopic: 'Titik pulang pokok',
      },
    ],
  },
];

export const UTBK_SUBTESTS = [
  { code: 'PU', name: 'Penalaran Umum' },
  { code: 'PBM', name: 'Pemahaman Bacaan dan Menulis' },
  { code: 'PK', name: 'Pengetahuan Kuantitatif' },
  { code: 'LBI', name: 'Literasi Bahasa Indonesia' },
  { code: 'LBE', name: 'Literasi Bahasa Inggris' },
  { code: 'PM', name: 'Penalaran Matematika' },
];

export function getPackage(slug: string) {
  return TRYOUT_PACKAGES.find((p) => p.slug === slug);
}
