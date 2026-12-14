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

export const sma: LevelTrack = {
  id: 'sma',
  label: 'SMA',
  blurb: 'Kelas 10–12 · IPA, IPS, Bahasa',
  grades: ['Kelas 10', 'Kelas 11', 'Kelas 12'],
  subjects: [
    {
      slug: 'fisika-sma',
      name: 'Fisika',
      icon: '⚛️',
      chapters: [
        {
          slug: 'kinematika',
          title: 'Kinematika Gerak Lurus',
          description: 'Jarak, perpindahan, kecepatan, dan percepatan.',
          lessons: [
            lesson(
              'gerak-lurus',
              'Gerak Lurus Beraturan dan Berubah Beraturan',
              'GLB memiliki kecepatan tetap; GLBB memiliki percepatan tetap.',
              ['Membedakan jarak dan perpindahan', 'Menggunakan v = v₀ + at'],
              22,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Jarak adalah panjang lintasan (skalar), perpindahan adalah perubahan posisi (vektor). GLB: v tetap, s = v·t. GLBB: a tetap, v = v₀ + at, s = v₀t + ½at², dan v² = v₀² + 2as.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Mobil dari diam dipercepat 2 m/s² selama 5 s. Kecepatan akhirnya …', ['5 m/s', '10 m/s', '15 m/s', '20 m/s'], 1, 'v = 0 + 2 × 5 = 10 m/s.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Benda bergerak 4 m ke timur lalu 3 m ke barat. Perpindahannya …', ['7 m', '1 m ke timur', '1 m ke barat', '5 m'], 1, 'Perpindahan = 4 - 3 = 1 m ke arah timur.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Selalu tentukan arah positif sebelum menghitung perpindahan.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'kimia-sma',
      name: 'Kimia',
      icon: '🧫',
      chapters: [
        {
          slug: 'stoikiometri',
          title: 'Stoikiometri',
          description: 'Mol, massa molar, dan pereaksi pembatas.',
          lessons: [
            lesson(
              'konsep-mol',
              'Konsep Mol',
              'Satu mol berisi 6,02 × 10²³ partikel.',
              ['Menghitung mol dari massa', 'Menentukan pereaksi pembatas'],
              22,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'n = m / Mr. Jumlah partikel = n × 6,02 × 10²³. Volume gas STP = n × 22,4 L. Pada pereaksi pembatas, bandingkan mol dengan koefisien reaksi; zat dengan hasil bagi terkecil adalah pembatas.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Berapa mol 36 g air (Mr = 18)?', ['1 mol', '2 mol', '3 mol', '4 mol'], 1, 'n = 36 / 18 = 2 mol.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Jumlah molekul dalam 0,5 mol gas adalah …', ['3,01 × 10²³', '6,02 × 10²³', '1,204 × 10²⁴', '12,04 × 10²³'], 0, '0,5 × 6,02 × 10²³ = 3,01 × 10²³.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Mol adalah jembatan antara massa, volume, dan jumlah partikel.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'biologi-sma',
      name: 'Biologi',
      icon: '🧬',
      chapters: [
        {
          slug: 'sel',
          title: 'Sel dan Organel',
          description: 'Struktur sel dan fungsi organel.',
          lessons: [
            lesson(
              'sel-dasar',
              'Struktur Sel',
              'Sel adalah unit terkecil kehidupan dengan organel khusus.',
              ['Membedakan sel prokariotik dan eukariotik', 'Menyebutkan fungsi organel'],
              20,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Sel prokariotik tidak memiliki membran inti; eukariotik memiliki inti bermembran. Mitokondria menghasilkan ATP, ribosom menyintesis protein, RE kasar berperan dalam sintesis protein, RE halus dalam sintesis lipid, badan Golgi mengemas dan mengirim protein, dan lisosom mencerna zat.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Organel penghasil energi utama sel adalah …', ['Ribosom', 'Mitokondria', 'Lisosom', 'Golgi'], 1, 'Mitokondria melakukan respirasi sel dan menghasilkan ATP.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Ciri sel prokariotik adalah …', ['Memiliki membran inti', 'Tidak memiliki membran inti', 'Memiliki kloroplas', 'Memiliki mitokondria'], 1, 'Prokariotik tidak memiliki membran inti.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Hubungkan struktur organel dengan fungsinya agar mudah diingat.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'matematika-sma',
      name: 'Matematika',
      icon: '📈',
      chapters: [
        {
          slug: 'fungsi-kuadrat',
          title: 'Fungsi Kuadrat',
          description: 'Grafik parabola, akar, dan diskriminan.',
          lessons: [
            lesson(
              'kuadrat-dasar',
              'Fungsi Kuadrat dan Diskriminan',
              'Bentuk f(x) = ax² + bx + c dengan grafik parabola.',
              ['Menentukan titik puncak', 'Menggunakan diskriminan'],
              25,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Titik puncak: x = -b/2a, y = f(-b/2a). Diskriminan D = b² - 4ac menentukan jenis akar: D > 0 dua akar real berbeda, D = 0 satu akar kembar, D < 0 tidak ada akar real. Jika a > 0 parabola terbuka ke atas dan memiliki nilai minimum.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Titik puncak f(x) = x² - 4x + 3 adalah …', ['(2, -1)', '(2, 1)', '(-2, 1)', '(1, 0)'], 0, 'x = 4/2 = 2; f(2) = 4 - 8 + 3 = -1.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Fungsi f(x) = x² + 2x + 5 memiliki …', ['Dua akar real', 'Satu akar kembar', 'Tidak ada akar real', 'Tiga akar'], 2, 'D = 4 - 20 = -16 < 0 sehingga tidak ada akar real.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Hubungkan nilai D dengan posisi grafik terhadap sumbu x.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'geografi-sma',
      name: 'Geografi',
      icon: '🗺️',
      chapters: [
        {
          slug: 'litosfer',
          title: 'Litosfer',
          description: 'Lapisan bumi, batuan, dan tenaga geologi.',
          lessons: [
            lesson(
              'litosfer-dasar',
              'Struktur Lapisan Bumi',
              'Bumi tersusun dari inti, mantel, dan kerak.',
              ['Menyebutkan lapisan bumi', 'Membedakan tenaga endogen dan eksogen'],
              18,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Lapisan bumi: inti dalam (padat), inti luar (cair), mantel, dan kerak. Tenaga endogen berasal dari dalam bumi (tektonik, vulkanik, gempa). Tenaga eksogen berasal dari luar (pelapukan, erosi, sedimentasi).',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Erosi termasuk tenaga …', ['Endogen', 'Eksogen', 'Tektonik', 'Vulkanik'], 1, 'Erosi digerakkan oleh air, angin, atau es dari luar bumi.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Batuan beku terbentuk dari …', ['Pemadatan sedimen', 'Pembekuan magma', 'Perubahan tekanan', 'Penguapan air'], 1, 'Batuan beku berasal dari magma/lava yang membeku.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Indonesia berada di zona pertemuan lempeng sehingga sering terjadi gempa dan gunung api.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'sosiologi-sma',
      name: 'Sosiologi',
      icon: '👥',
      chapters: [
        {
          slug: 'perubahan-sosial',
          title: 'Perubahan Sosial',
          description: 'Bentuk, faktor, dan dampak perubahan sosial.',
          lessons: [
            lesson(
              'perubahan-sosial-dasar',
              'Dinamika Perubahan Sosial',
              'Perubahan sosial terjadi karena faktor internal dan eksternal.',
              ['Mengidentifikasi faktor perubahan', 'Membedakan evolusi dan revolusi'],
              18,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Perubahan sosial adalah perubahan struktur dan pola perilaku masyarakat. Faktor internal: penemuan baru, konflik, pemberontakan. Faktor eksternal: pengaruh budaya lain, bencana, perubahan lingkungan. Bentuk: evolusi (lambat) dan revolusi (cepat dan mendasar).',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Masuknya budaya asing melalui media sosial termasuk faktor …', ['Internal', 'Eksternal', 'Biologis', 'Geografis'], 1, 'Pengaruh budaya lain adalah faktor eksternal.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Perubahan yang berlangsung cepat dan mendasar disebut …', ['Evolusi', 'Revolusi', 'Akomodasi', 'Asimilasi'], 1, 'Revolusi adalah perubahan cepat dan mendasar.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Perubahan sosial tidak selalu progresif; nilailah dari dampaknya bagi masyarakat.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'ekonomi-sma',
      name: 'Ekonomi',
      icon: '💰',
      chapters: [
        {
          slug: 'permintaan-penawaran',
          title: 'Permintaan dan Penawaran',
          description: 'Hukum permintaan, penawaran, dan keseimbangan pasar.',
          lessons: [
            lesson(
              'permintaan-penawaran-dasar',
              'Hukum Permintaan dan Penawaran',
              'Harga naik menurunkan permintaan dan menaikkan penawaran.',
              ['Menjelaskan hukum permintaan', 'Menghitung harga keseimbangan'],
              20,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Hukum permintaan: harga naik → jumlah diminta turun. Hukum penawaran: harga naik → jumlah ditawarkan naik. Keseimbangan pasar terjadi ketika Qd = Qs. Contoh: Qd = 100 - 2P dan Qs = 20 + 2P → 100 - 2P = 20 + 2P → P = 20, Q = 60.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Jika Qd = 80 - 2P dan Qs = 20 + 2P, harga keseimbangan adalah …', ['10', '15', '20', '25'], 1, '80 - 2P = 20 + 2P → 60 = 4P → P = 15.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Kenaikan harga barang substitusi akan …', ['Menurunkan permintaan barang utama', 'Menaikkan permintaan barang utama', 'Tidak berpengaruh', 'Menurunkan penawaran'], 1, 'Barang substitusi lebih mahal membuat konsumen beralih ke barang utama.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Baca soal dengan teliti: permintaan turun saat harga naik, penawaran naik.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'bahasa-indonesia-sma',
      name: 'Bahasa Indonesia',
      icon: '📚',
      chapters: [
        {
          slug: 'teks-argumentasi',
          title: 'Teks Argumentasi',
          description: 'Menyusun argumen berbasis data dan penalaran.',
          lessons: [
            lesson(
              'argumentasi-dasar',
              'Membangun Argumen',
              'Argumen kuat memuat klaim, bukti, dan penalaran.',
              ['Menyusun struktur klaim-bukti-penalaran', 'Menghindari sesat pikir'],
              18,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Argumen terdiri dari klaim (apa yang dipercaya), bukti (data atau fakta), dan penalaran (hubungan logis antara bukti dan klaim). Hindari sesat pikir seperti generalisasi berlebihan dan serangan pribadi.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Data statistik dalam argumen berfungsi sebagai …', ['Klaim', 'Bukti', 'Penegasan', 'Judul'], 1, 'Data statistik adalah bukti yang mendukung klaim.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('"Semua siswa malas karena satu siswa terlambat" adalah sesat pikir …', ['Generalisasi berlebihan', 'Ad hominem', 'Dilema palsu', 'Analogi'], 0, 'Menyimpulkan seluruh kelompok dari satu kasus adalah generalisasi berlebihan.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Uji setiap argumen dengan tiga pertanyaan: apa klaimnya, apa buktinya, apakah hubungannya logis?' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'bahasa-inggris-sma',
      name: 'Bahasa Inggris',
      icon: '🌐',
      chapters: [
        {
          slug: 'analytical-exposition',
          title: 'Analytical Exposition',
          description: 'Menyampaikan pendapat disertai argumen dalam bahasa Inggris.',
          lessons: [
            lesson(
              'exposition-dasar',
              'Writing Analytical Exposition',
              'Analytical exposition has a thesis, arguments, and a reiteration.',
              ['Menulis tesis yang jelas', 'Menggunakan kata penghubung argumen'],
              18,
              [
                {
                  type: 'summary',
                  title: 'Summary',
                  body:
                    'Analytical exposition presents one side of an issue. Structure: thesis (position), arguments (with evidence), reiteration (restated position). Useful connectors: firstly, moreover, in addition, therefore, in conclusion.',
                },
                {
                  type: 'practice',
                  title: 'Practice',
                  items: [practice('The purpose of analytical exposition is to …', ['Tell a story', 'Persuade readers that an opinion is correct', 'Describe a place', 'Explain a procedure'], 1, 'Analytical exposition argues for a position.')],
                },
                {
                  type: 'final',
                  title: 'Final practice',
                  items: [practice('Which connector signals a conclusion?', ['Firstly', 'Moreover', 'Therefore', 'However'], 2, '"Therefore" marks a conclusion.')],
                },
                { type: 'discussion', title: 'Discussion', body: 'Keep one clear position and support it with facts, not repetition.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'bahasa-arab-sma',
      name: 'Bahasa Arab',
      icon: '🕌',
      chapters: [
        {
          slug: 'mufradat',
          title: 'Mufradat Dasar',
          description: 'Kosakata harian dan pola kalimat dasar.',
          lessons: [
            lesson(
              'mufradat-dasar',
              'Kosakata dan Kalimat Dasar',
              'Kalimat nominal (jumlah ismiyah) dimulai dengan kata benda.',
              ['Mengenal isim, fiil, harf', 'Menyusun jumlah ismiyah'],
              16,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Bahasa Arab memiliki tiga jenis kata: isim (kata benda), fiil (kata kerja), dan harf (kata tugas). Jumlah ismiyah (kalimat nominal) terbentuk dari mubtada (subjek) dan khabar (predikat), misalnya الطالب مجتهد (siswa itu rajin).',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Kata "الكتاب" merupakan …', ['Fiil', 'Isim', 'Harf', 'Dhamir'], 1, 'الكتاب (buku) adalah isim atau kata benda.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Kalimat nominal dalam bahasa Arab disebut …', ["Jumlah fi'liyah", 'Jumlah ismiyah', 'Mashdar', 'Idhafah'], 1, 'Kalimat yang dimulai dengan isim disebut jumlah ismiyah.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Latih membaca dari kanan ke kiri dan perhatikan harakat.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'bahasa-jepang-sma',
      name: 'Bahasa Jepang',
      icon: '🗾',
      chapters: [
        {
          slug: 'hiragana',
          title: 'Hiragana dan Sapaan',
          description: 'Menulis hiragana dan sapaan harian.',
          lessons: [
            lesson(
              'hiragana-dasar',
              'Hiragana Dasar',
              'Hiragana adalah huruf dasar untuk kata asli Jepang.',
              ['Membaca あ–の', 'Menggunakan sapaan dasar'],
              15,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Hiragana memiliki 46 huruf dasar. Baris pertama: あ (a), い (i), う (u), え (e), お (o). Sapaan: おはようございます (selamat pagi), こんにちは (selamat siang), こんばんは (selamat malam), ありがとう (terima kasih).',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Huruf あ dibaca …', ['a', 'i', 'u', 'o'], 0, 'あ adalah huruf pertama hiragana, dibaca "a".')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('"ありがとう" berarti …', ['Selamat pagi', 'Terima kasih', 'Selamat malam', 'Maaf'], 1, 'ありがとう berarti terima kasih.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Latih menulis hiragana dengan urutan goresan yang benar.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'bahasa-korea-sma',
      name: 'Bahasa Korea',
      icon: '🇰🇷',
      chapters: [
        {
          slug: 'hangul',
          title: 'Hangul Dasar',
          description: 'Membaca huruf Korea dan sapaan harian.',
          lessons: [
            lesson(
              'hangul-dasar',
              'Hangul Dasar',
              'Hangul dibentuk dari konsonan dan vokal dasar.',
              ['Mengenal konsonan/vokal dasar', 'Menyusun suku kata sederhana'],
              15,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Hangul terdiri dari 14 konsonan dasar dan 10 vokal dasar. Vokal vertikal diletakkan di kanan konsonan (가), vokal horizontal di bawah (고). Sapaan: 안녕하세요 (halo), 감사합니다 (terima kasih), 안녕히 가세요 (selamat jalan).',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('"감사합니다" berarti …', ['Halo', 'Terima kasih', 'Selamat jalan', 'Maaf'], 1, '감사합니다 berarti terima kasih.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Suku kata 가 tersusun dari …', ['ㄱ + ㅏ', 'ㄴ + ㅏ', 'ㄱ + ㅗ', 'ㅁ + ㅏ'], 0, 'Konsonan ㄱ dan vokal ㅏ membentuk 가.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Hangul sangat logis; pelajari pola susunan suku katanya.' },
              ],
            ),
          ],
        },
      ],
    },
  ],
};
