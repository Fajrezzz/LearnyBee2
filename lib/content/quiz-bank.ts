import type { QuizQuestion } from '@/lib/types';

export type BankQuestion = QuizQuestion & { level: string; difficulty: 'mudah' | 'sedang' | 'sulit'; topic: string };

export const QUIZ_BANK: BankQuestion[] = [
  { id: 'b1', topic: 'Persamaan Linear', level: 'smp', difficulty: 'mudah', question: 'Nilai x dari 2x + 6 = 14 adalah …', options: ['2', '3', '4', '5'], answer: 2, explanation: '2x = 8 sehingga x = 4.', subtopic: 'Aljabar' },
  { id: 'b2', topic: 'Persamaan Linear', level: 'smp', difficulty: 'sedang', question: 'Jika 3(x - 2) = 15, maka x = …', options: ['5', '6', '7', '8'], answer: 2, explanation: '3x - 6 = 15 → 3x = 21 → x = 7.', subtopic: 'Aljabar' },
  { id: 'b3', topic: 'Pecahan', level: 'sd', difficulty: 'mudah', question: 'Hasil dari 1/4 + 2/4 adalah …', options: ['3/8', '3/4', '2/8', '1/2'], answer: 1, explanation: 'Penyebut sama, jumlahkan pembilang: 1 + 2 = 3, jadi 3/4.', subtopic: 'Aritmetika' },
  { id: 'b4', topic: 'Pecahan', level: 'sd', difficulty: 'sedang', question: 'Bentuk paling sederhana dari 8/12 adalah …', options: ['2/3', '3/4', '4/6', '1/2'], answer: 0, explanation: '8/12 dibagi 4 menjadi 2/3.', subtopic: 'Aritmetika' },
  { id: 'b5', topic: 'Kalor', level: 'smp', difficulty: 'sedang', question: 'Kalor yang dibutuhkan untuk memanaskan 1 kg air (c = 4.200 J/kg°C) sebesar 5°C adalah …', options: ['4.200 J', '21.000 J', '42.000 J', '8.400 J'], answer: 1, explanation: 'Q = 1 × 4.200 × 5 = 21.000 J.', subtopic: 'Fisika' },
  { id: 'b6', topic: 'Fungsi Kuadrat', level: 'sma', difficulty: 'sedang', question: 'Diskriminan dari x² - 5x + 6 adalah …', options: ['1', '2', '3', '4'], answer: 0, explanation: 'D = 25 - 24 = 1.', subtopic: 'Aljabar' },
  { id: 'b7', topic: 'Fungsi Kuadrat', level: 'sma', difficulty: 'sulit', question: 'Nilai minimum f(x) = x² + 4x + 9 adalah …', options: ['3', '4', '5', '9'], answer: 2, explanation: 'x = -2, f(-2) = 4 - 8 + 9 = 5.', subtopic: 'Aljabar' },
  { id: 'b8', topic: 'Konsep Mol', level: 'sma', difficulty: 'mudah', question: 'Jumlah mol dalam 44 g CO₂ (Mr = 44) adalah …', options: ['0,5 mol', '1 mol', '2 mol', '44 mol'], answer: 1, explanation: 'n = 44 / 44 = 1 mol.', subtopic: 'Kimia' },
  { id: 'b9', topic: 'Silogisme', level: 'utbk', difficulty: 'sedang', question: 'Semua A adalah B. Sebagian B adalah C. Kesimpulan yang pasti benar adalah …', options: ['Semua A adalah C', 'Sebagian A adalah C', 'Sebagian B adalah A atau C', 'Tidak ada kesimpulan yang pasti benar'], answer: 3, explanation: 'Hubungan A ke C tidak dapat dipastikan dari premis tersebut.', subtopic: 'Logika' },
  { id: 'b10', topic: 'Silogisme', level: 'utbk', difficulty: 'sulit', question: 'Jika P → Q dan Q → R, maka …', options: ['R → P', 'P → R', 'Q → P', 'Tidak ada implikasi'], answer: 1, explanation: 'Implikasi bersifat transitif: P → Q dan Q → R menghasilkan P → R.', subtopic: 'Logika' },
  { id: 'b11', topic: 'Statistika Dasar', level: 'utbk', difficulty: 'mudah', question: 'Median dari data 3, 7, 5, 9, 11 adalah …', options: ['5', '7', '9', '11'], answer: 1, explanation: 'Urutkan: 3, 5, 7, 9, 11. Nilai tengah = 7.', subtopic: 'Statistika' },
  { id: 'b12', topic: 'Statistika Dasar', level: 'utbk', difficulty: 'sedang', question: 'Rata-rata nilai 4, 6, 8, 10 adalah …', options: ['6', '7', '8', '9'], answer: 1, explanation: '(4 + 6 + 8 + 10) / 4 = 28 / 4 = 7.', subtopic: 'Statistika' },
  { id: 'b13', topic: 'Permintaan dan Penawaran', level: 'sma', difficulty: 'sedang', question: 'Jika harga barang naik dan jumlah diminta turun, hal ini mencerminkan …', options: ['Hukum penawaran', 'Hukum permintaan', 'Hukum Gossen', 'Hukum Say'], answer: 1, explanation: 'Hukum permintaan menyatakan hubungan berbanding balik antara harga dan jumlah diminta.', subtopic: 'Ekonomi' },
  { id: 'b14', topic: 'Kewirausahaan', level: 'utbk', difficulty: 'mudah', question: 'BEP unit dirumuskan sebagai …', options: ['Biaya tetap / (harga - biaya variabel)', 'Harga / biaya tetap', 'Laba / penjualan', 'Biaya variabel × harga'], answer: 0, explanation: 'Titik pulang pokok tercapai ketika margin kontribusi menutup biaya tetap.', subtopic: 'Kewirausahaan' },
];

export function pickQuestions(options: {
  level: string;
  difficulty: string;
  count: number;
  topic?: string;
}): BankQuestion[] {
  const { level, difficulty, count, topic } = options;
  let pool = QUIZ_BANK.filter((q) => q.level === level);
  if (difficulty !== 'campur') pool = pool.filter((q) => q.difficulty === difficulty);
  if (topic) {
    const t = topic.toLowerCase();
    const matched = pool.filter((q) => q.topic.toLowerCase().includes(t) || q.subtopic?.toLowerCase().includes(t));
    if (matched.length >= Math.min(count, 3)) pool = matched;
  }
  if (pool.length === 0) pool = QUIZ_BANK.filter((q) => q.level === level);
  if (pool.length === 0) pool = QUIZ_BANK;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
