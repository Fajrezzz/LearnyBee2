import type { LevelTrack, Lesson } from '../curriculum/types';
import { practice } from '../curriculum/types';

const lesson = (
  slug: string,
  title: string,
  summary: string,
  objectives: string[],
  minutes: number,
  sections: Lesson['sections'],
): Lesson => ({ slug, title, summary, objectives, minutes, sections });

export const utbk: LevelTrack = {
  id: 'utbk',
  label: 'Persiapan UTBK',
  blurb: '6 subtes resmi SNBT',
  grades: ['Latihan 1', 'Latihan 2', 'Simulasi'],
  subjects: [
    {
      slug: 'penalaran-umum',
      name: 'Penalaran Umum',
      icon: '🧠',
      chapters: [
        {
          slug: 'logika-dasar',
          title: 'Logika dan Silogisme',
          description: 'Penalaran deduktif, induktif, dan analisis argumen.',
          lessons: [
            lesson(
              'silogisme',
              'Silogisme dan Validitas',
              'Validitas argumen bergantung pada struktur, bukan kebenaran isi.',
              ['Mengenali premis dan kesimpulan', 'Menilai validitas silogisme'],
              20,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Silogisme memiliki dua premis dan satu kesimpulan. Argumen valid jika kesimpulan mengikuti secara logis dari premis. Contoh: Semua A adalah B; semua B adalah C; maka semua A adalah C (valid). Hati-hati dengan kesalahan konversi: "Semua A adalah B" tidak berarti "semua B adalah A".',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [
                    practice(
                      'Semua siswa memakai seragam. Budi memakai seragam. Kesimpulan yang tepat?',
                      ['Budi pasti siswa', 'Budi mungkin siswa', 'Budi bukan siswa', 'Tidak dapat disimpulkan bahwa Budi siswa'],
                      3,
                      'Memakai seragam adalah syarat perlu, bukan syarat cukup. Kesimpulan "pasti siswa" tidak valid.',
                    ),
                  ],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [
                    practice(
                      'Jika semua mamalia bernapas dengan paru-paru dan paus adalah mamalia, maka …',
                      ['Paus bernapas dengan paru-paru', 'Semua yang bernapas dengan paru-paru adalah paus', 'Paus bukan mamalia', 'Tidak ada kesimpulan'],
                      0,
                      'Silogisme valid: A ⊂ B dan x ∈ A maka x ∈ B.',
                    ),
                  ],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Gambar diagram himpunan untuk memeriksa kesimpulan kuantor.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'pemahaman-bacaan-menulis',
      name: 'Pemahaman Bacaan dan Menulis',
      icon: '📝',
      chapters: [
        {
          slug: 'ide-pokok',
          title: 'Ide Pokok dan Ejaan',
          description: 'Menemukan gagasan utama dan memperbaiki ejaan.',
          lessons: [
            lesson(
              'ide-pokok-dasar',
              'Menemukan Ide Pokok',
              'Ide pokok biasanya ada pada kalimat utama paragraf.',
              ['Menemukan kalimat utama', 'Mengenali kata rujukan'],
              18,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Ide pokok adalah inti paragraf. Kalimat utama sering berada di awal (deduktif) atau akhir (induktif). Kalimat penjelas memberi contoh, data, atau alasan. Perhatikan kata rujukan seperti "hal ini" dan "tersebut" untuk melacak gagasan.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Paragraf yang meletakkan kalimat utama di awal disebut paragraf …', ['Induktif', 'Deduktif', 'Campuran', 'Naratif'], 1, 'Deduktif berarti kalimat utama di awal paragraf.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Penulisan kata baku yang benar adalah …', ['analisa', 'analisis', 'apotik', 'jaman'], 1, 'Bentuk baku menurut KBBI adalah "analisis".')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Latih membaca cepat dengan menandai kalimat utama tiap paragraf.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'pengetahuan-kuantitatif',
      name: 'Pengetahuan Kuantitatif',
      icon: '🔢',
      chapters: [
        {
          slug: 'bilangan',
          title: 'Bilangan dan Perbandingan',
          description: 'Aritmetika sosial, perbandingan, dan persentase.',
          lessons: [
            lesson(
              'persentase',
              'Persentase dan Perbandingan',
              'Persentase membandingkan bagian dengan keseluruhan seratus.',
              ['Menghitung persen perubahan', 'Menyelesaikan perbandingan senilai'],
              20,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Persen perubahan = (nilai baru - nilai lama) / nilai lama × 100%. Perbandingan senilai: a/b = c/d. Untuk soal bertingkat, hitung satu tahap pada satu waktu dan hindari pembulatan dini.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Harga naik dari Rp80.000 ke Rp100.000. Persen kenaikannya …', ['20%', '25%', '30%', '40%'], 1, '(100.000 - 80.000) / 80.000 × 100% = 25%.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Jika 3 pekerja menyelesaikan pekerjaan dalam 8 hari, 4 pekerja memerlukan …', ['5 hari', '6 hari', '7 hari', '8 hari'], 1, 'Perbandingan berbalik nilai: 3 × 8 = 4 × x → x = 6.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Bedakan perbandingan senilai dan berbalik nilai sebelum menyusun persamaan.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'literasi-bahasa-indonesia',
      name: 'Literasi Bahasa Indonesia',
      icon: '📰',
      chapters: [
        {
          slug: 'membaca-kritis',
          title: 'Membaca Kritis',
          description: 'Menilai kredibilitas sumber dan simpulan teks.',
          lessons: [
            lesson(
              'membaca-kritis-dasar',
              'Menilai Teks Secara Kritis',
              'Pembaca kritis membedakan fakta, opini, dan asumsi.',
              ['Membedakan fakta dan opini', 'Menilai kekuatan bukti'],
              18,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Fakta dapat diverifikasi, opini berisi penilaian. Sumber kredibel mencantumkan data dan metode. Waspadai bahasa emosional dan klaim tanpa bukti. Simpulan yang baik didukung seluruh bagian teks, bukan hanya satu kalimat.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('"Kopi instan terbaik di dunia" merupakan …', ['Fakta', 'Opini', 'Data', 'Metode'], 1, 'Klaim "terbaik" adalah penilaian subjektif.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Sumber paling kredibel untuk data statistik adalah …', ['Status media sosial', 'Laporan resmi lembaga statistik', 'Komentar anonim', 'Iklan'], 1, 'Lembaga statistik resmi mempublikasikan data beserta metodologi.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Selalu tanyakan: siapa penulisnya, apa buktinya, dan kepentingan apa yang mungkin ada.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'literasi-bahasa-inggris',
      name: 'Literasi Bahasa Inggris',
      icon: '🔠',
      chapters: [
        {
          slug: 'reading-comprehension',
          title: 'Reading Comprehension',
          description: 'Main idea, inference, dan vocabulary in context.',
          lessons: [
            lesson(
              'main-idea',
              'Main Idea and Inference',
              'Main idea summarizes the whole passage; inference goes beyond stated facts.',
              ['Identify main idea', 'Make logical inference'],
              18,
              [
                {
                  type: 'summary',
                  title: 'Summary',
                  body:
                    'The main idea covers the whole passage, while a supporting detail covers one part. An inference is a conclusion that follows from the text without being stated directly. Vocabulary questions require context, not dictionary memory.',
                },
                {
                  type: 'practice',
                  title: 'Practice',
                  items: [practice('A conclusion drawn from the text but not stated directly is called …', ['Detail', 'Inference', 'Fact', 'Heading'], 1, 'That is an inference.')],
                },
                {
                  type: 'final',
                  title: 'Final practice',
                  items: [practice('The word "scarce" most nearly means …', ['Plentiful', 'Rare', 'Cheap', 'Heavy'], 1, 'Scarce means limited or rare.')],
                },
                { type: 'discussion', title: 'Discussion', body: 'Skim for structure first, then scan for keywords in the question.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'penalaran-matematika',
      name: 'Penalaran Matematika',
      icon: '🧮',
      chapters: [
        {
          slug: 'aljabar-kontekstual',
          title: 'Aljabar Kontekstual',
          description: 'Menerjemahkan situasi nyata menjadi persamaan.',
          lessons: [
            lesson(
              'pemodelan',
              'Pemodelan Masalah',
              'Ubah informasi soal menjadi variabel dan persamaan.',
              ['Menentukan variabel', 'Menyusun dan menyelesaikan persamaan'],
              22,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Langkah pemodelan: (1) tentukan variabel, (2) susun persamaan dari setiap informasi, (3) selesaikan, (4) periksa apakah jawaban masuk akal. Contoh: biaya total = biaya tetap + biaya per unit × jumlah unit.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Biaya tetap Rp50.000 dan biaya per unit Rp2.000. Jika total Rp150.000, jumlah unit adalah …', ['40', '50', '60', '70'], 1, '150.000 - 50.000 = 100.000; 100.000 / 2.000 = 50 unit.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Fungsi biaya C(x) = 50.000 + 2.000x. Biaya untuk 30 unit adalah …', ['Rp100.000', 'Rp110.000', 'Rp120.000', 'Rp130.000'], 1, '50.000 + 60.000 = 110.000.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Selalu tuliskan satuan agar tidak tertukar antara unit dan rupiah.' },
              ],
            ),
          ],
        },
      ],
    },
  ],
};
