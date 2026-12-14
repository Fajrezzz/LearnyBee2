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

export const smp: LevelTrack = {
  id: 'smp',
  label: 'SMP',
  blurb: 'Kelas 7–9',
  grades: ['Kelas 7', 'Kelas 8', 'Kelas 9'],
  subjects: [
    {
      slug: 'matematika-smp',
      name: 'Matematika',
      icon: '📐',
      chapters: [
        {
          slug: 'persamaan-linear',
          title: 'Persamaan Linear',
          description: 'Menyelesaikan persamaan linear satu variabel dan penerapannya.',
          lessons: [
            lesson(
              'persamaan-linear-satu-variabel',
              'Persamaan Linear Satu Variabel',
              'Persamaan linear satu variabel berbentuk ax + b = c dan diselesaikan dengan operasi setara pada kedua ruas.',
              [
                'Menyelesaikan persamaan ax + b = c',
                'Menerapkan persamaan linear pada soal cerita',
                'Menyelesaikan sistem dua variabel dengan eliminasi',
              ],
              25,
              [
                {
                  type: 'video',
                  title: 'Video Pembelajaran',
                  body:
                    'Video penjelasan persamaan linear diputar dari YouTube. Jika jaringan memblokir pemutaran, gunakan ringkasan teks dan latihan di bawah — materinya tetap lengkap.',
                  videoId: 'K4Xx3fQf9Rk',
                },
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Persamaan linear satu variabel memiliki bentuk umum ax + b = c dengan a ≠ 0. Tujuan penyelesaian adalah mengisolasi variabel. Aturan penting: setiap operasi pada satu ruas harus dilakukan pada ruas lainnya.\n\nContoh: 3x + 5 = 20. Kurangi 5 pada kedua ruas → 3x = 15. Bagi 3 pada kedua ruas → x = 5.\n\nUntuk sistem dua variabel gunakan eliminasi: samakan koefisien salah satu variabel lalu kurangkan kedua persamaan. Substitusi dipakai bila salah satu persamaan sudah berbentuk x = … atau y = ….\n\nPenerapan nyata: harga beberapa buku dan pensil, tarif parkir, perbandingan usia, dan campuran bahan.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [
                    practice('Tentukan nilai x: 4x - 7 = 21', ['x = 5', 'x = 6', 'x = 7', 'x = 8'], 2, '4x = 28 sehingga x = 7.'),
                    practice('Harga 2 pulpen dan 1 buku Rp9.000. Harga 1 pulpen Rp2.500. Harga 1 buku adalah …', ['Rp4.000', 'Rp3.500', 'Rp4.500', 'Rp5.000'], 0, '2 × 2.500 = 5.000. Buku = 9.000 - 5.000 = 4.000.'),
                    practice('Nilai x dari 2(x - 3) = x + 4 adalah …', ['x = 6', 'x = 8', 'x = 10', 'x = 12'], 2, '2x - 6 = x + 4 → x = 10.'),
                  ],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [
                    practice('Selesaikan sistem x + y = 10 dan x - y = 4. Nilai x dan y adalah …', ['x = 7, y = 3', 'x = 6, y = 4', 'x = 8, y = 2', 'x = 5, y = 5'], 0, 'Jumlahkan: 2x = 14 → x = 7, lalu y = 3.'),
                    practice('Umur ayah tiga kali umur anak. Jumlah umur 48 tahun. Umur anak adalah …', ['10 tahun', '12 tahun', '14 tahun', '16 tahun'], 1, 'x + 3x = 48 → 4x = 48 → x = 12.'),
                  ],
                },
                {
                  type: 'quiz',
                  title: 'Kuis Kecil',
                  items: [
                    practice('Jika 5x = 45, maka x = …', ['7', '8', '9', '10'], 2, '45 ÷ 5 = 9.'),
                    practice('Bentuk umum persamaan linear satu variabel adalah …', ['ax + b = c', 'ax² + bx + c = 0', 'a/x = b', 'x² = a'], 0, 'Pangkat tertinggi variabel pada persamaan linear adalah 1.'),
                  ],
                },
                {
                  type: 'discussion',
                  title: 'Pembahasan',
                  body:
                    'Kesalahan umum: memindahkan suku tanpa mengganti tanda. Saat memindahkan +5 ke ruas kanan, nilainya menjadi -5. Untuk soal cerita, tuliskan dulu yang diketahui dan yang ditanyakan sebelum membentuk persamaan.',
                },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'ipa-smp',
      name: 'IPA',
      icon: '🧪',
      chapters: [
        {
          slug: 'suhu-kalor',
          title: 'Suhu dan Kalor',
          description: 'Perpindahan kalor, pemuaian, dan perubahan wujud.',
          lessons: [
            lesson(
              'kalor-dasar',
              'Kalor dan Perpindahannya',
              'Kalor berpindah melalui konduksi, konveksi, dan radiasi.',
              ['Membedakan tiga cara perpindahan kalor', 'Menghitung Q = m·c·ΔT'],
              20,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Kalor adalah energi yang berpindah karena perbedaan suhu. Konduksi terjadi pada zat padat tanpa perpindahan partikel (sendok logam panas). Konveksi melibatkan perpindahan partikel (air mendidih). Radiasi tidak memerlukan medium (panas matahari).\n\nRumus: Q = m · c · ΔT, dengan Q dalam joule, m massa (kg), c kalor jenis (J/kg°C), dan ΔT perubahan suhu.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [
                    practice('Berapa kalor untuk memanaskan 2 kg air (c = 4.200 J/kg°C) dari 20°C ke 30°C?', ['42.000 J', '84.000 J', '8.400 J', '4.200 J'], 1, 'Q = 2 × 4.200 × 10 = 84.000 J.'),
                    practice('Panas matahari sampai ke bumi melalui …', ['Konduksi', 'Konveksi', 'Radiasi', 'Evaporasi'], 2, 'Radiasi tidak memerlukan medium perantara.'),
                  ],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Zat yang paling baik menghantarkan kalor adalah …', ['Kayu', 'Plastik', 'Logam', 'Udara'], 2, 'Logam memiliki konduktivitas termal tinggi karena elektron bebas.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Banyak siswa tertukar antara konveksi dan konduksi. Ingat: konveksi = aliran zat, konduksi = getaran partikel tanpa perpindahan.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'ips-smp',
      name: 'IPS',
      icon: '🌍',
      chapters: [
        {
          slug: 'interaksi-sosial',
          title: 'Interaksi Sosial',
          description: 'Bentuk interaksi sosial dan faktor pendorongnya.',
          lessons: [
            lesson(
              'interaksi-sosial-dasar',
              'Bentuk Interaksi Sosial',
              'Interaksi sosial terjadi dalam bentuk asosiatif dan disosiatif.',
              ['Membedakan asosiatif dan disosiatif', 'Memberi contoh di lingkungan sekolah'],
              15,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Interaksi sosial membutuhkan kontak dan komunikasi. Bentuk asosiatif: kerja sama, akomodasi, asimilasi, akulturasi. Bentuk disosiatif: persaingan, kontravensi, konflik. Faktor pendorong: imitasi, sugesti, identifikasi, simpati.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Gotong royong membersihkan kelas termasuk bentuk …', ['Kerja sama', 'Konflik', 'Persaingan', 'Kontravensi'], 0, 'Gotong royong adalah kerja sama untuk tujuan bersama.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Persaingan memperebutkan juara kelas termasuk interaksi …', ['Asosiatif', 'Disosiatif', 'Akomodasi', 'Asimilasi'], 1, 'Persaingan termasuk bentuk disosiatif.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Disosiatif tidak selalu buruk: persaingan bisa sehat jika dilakukan dengan sportif.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'bahasa-indonesia-smp',
      name: 'Bahasa Indonesia',
      icon: '✍️',
      chapters: [
        {
          slug: 'teks-eksposisi',
          title: 'Teks Eksposisi',
          description: 'Struktur dan ciri teks eksposisi.',
          lessons: [
            lesson(
              'eksposisi-dasar',
              'Menyusun Teks Eksposisi',
              'Eksposisi menjelaskan gagasan disertai fakta dan argumen.',
              ['Mengenali struktur eksposisi', 'Menulis tesis yang jelas'],
              18,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Teks eksposisi bertujuan memaparkan informasi. Strukturnya: tesis (pernyataan pendapat), argumentasi (alasan dan bukti), penegasan ulang. Ciri bahasanya lugas, menggunakan fakta, dan tidak mengajak secara emosional.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Bagian yang berisi pernyataan pendapat penulis disebut …', ['Orientasi', 'Tesis', 'Koda', 'Resolusi'], 1, 'Tesis berisi pernyataan pendapat yang akan dibuktikan.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Ciri teks eksposisi adalah …', ['Banyak kalimat ajakan', 'Berdasarkan fakta dan argumen logis', 'Berisi konflik tokoh', 'Menggunakan rima'], 1, 'Eksposisi bertumpu pada fakta dan argumen logis.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Bandingkan eksposisi dengan persuasi: persuasi mengajak, eksposisi menjelaskan.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'bahasa-inggris-smp',
      name: 'Bahasa Inggris',
      icon: '💬',
      chapters: [
        {
          slug: 'descriptive-text',
          title: 'Descriptive Text',
          description: 'Mendeskripsikan orang, tempat, dan benda.',
          lessons: [
            lesson(
              'descriptive-dasar',
              'Writing Descriptive Text',
              'Descriptive text menggambarkan sesuatu dengan detail indrawi.',
              ['Menggunakan adjective order', 'Menyusun identifikasi dan deskripsi'],
              16,
              [
                {
                  type: 'summary',
                  title: 'Summary',
                  body:
                    'Descriptive text has two parts: identification (what is described) and description (details). Use simple present tense and adjectives. Adjective order: opinion – size – age – shape – colour – origin – material. Example: "a beautiful small round purple wooden box".',
                },
                {
                  type: 'practice',
                  title: 'Practice',
                  items: [practice('Choose the correct order.', ['a wooden small old box', 'a small old wooden box', 'a old wooden small box', 'a box wooden old small'], 1, 'Size → age → material.')],
                },
                {
                  type: 'final',
                  title: 'Final practice',
                  items: [practice('The first part of a descriptive text is called …', ['Complication', 'Identification', 'Resolution', 'Orientation'], 1, 'Descriptive text starts with identification.')],
                },
                { type: 'discussion', title: 'Discussion', body: 'Use sensory words (smooth, fragrant, warm) to make the description vivid.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'pancasila-smp',
      name: 'Pancasila',
      icon: '⚖️',
      chapters: [
        {
          slug: 'norma',
          title: 'Norma dan Keadilan',
          description: 'Jenis norma dan penerapan keadilan di masyarakat.',
          lessons: [
            lesson(
              'norma-dasar',
              'Jenis-Jenis Norma',
              'Norma agama, kesusilaan, kesopanan, dan hukum mengatur perilaku masyarakat.',
              ['Membedakan empat jenis norma', 'Menjelaskan sanksi tiap norma'],
              15,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Norma agama bersumber dari Tuhan dengan sanksi dosa. Norma kesusilaan bersumber dari hati nurani dengan sanksi rasa bersalah. Norma kesopanan bersumber dari kebiasaan masyarakat dengan sanksi celaan. Norma hukum bersumber dari negara dengan sanksi tegas dan memaksa.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Sanksi berupa celaan dari masyarakat merupakan ciri norma …', ['Hukum', 'Kesopanan', 'Agama', 'Kesusilaan'], 1, 'Norma kesopanan bersanksi celaan atau teguran sosial.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Norma yang memiliki sanksi paling tegas adalah …', ['Agama', 'Kesusilaan', 'Kesopanan', 'Hukum'], 3, 'Norma hukum ditegakkan negara dan bersifat memaksa.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Keempat norma saling melengkapi; hukum adalah benteng terakhir.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'agama-smp',
      name: 'Agama',
      icon: '📗',
      chapters: [
        {
          slug: 'toleransi',
          title: 'Toleransi Beragama',
          description: 'Sikap menghormati perbedaan keyakinan.',
          lessons: [
            lesson(
              'toleransi-dasar',
              'Toleransi dalam Kehidupan',
              'Toleransi berarti menghormati tanpa mencampuradukkan keyakinan.',
              ['Menjelaskan makna toleransi', 'Menerapkan di sekolah'],
              12,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Toleransi adalah sikap menghargai perbedaan keyakinan dan praktik keagamaan orang lain. Toleransi tidak berarti mengikuti ibadah agama lain, melainkan menjaga kerukunan dan tidak mengganggu.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Sikap tepat ketika teman merayakan hari besar agamanya adalah …', ['Menjauhi', 'Menyalahkan', 'Menghormati dan menjaga ketenangan', 'Memaksa ikut'], 2, 'Menghormati dan menjaga ketenangan adalah wujud toleransi.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Toleransi beragama bertujuan …', ['Mencampur ibadah', 'Menjaga kerukunan', 'Mengurangi keimanan', 'Menyeragamkan keyakinan'], 1, 'Tujuan toleransi adalah kerukunan sosial.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Kerukunan tetap menjaga batas keyakinan masing-masing.' },
              ],
            ),
          ],
        },
      ],
    },
  ],
};
