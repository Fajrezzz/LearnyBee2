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

export const sd: LevelTrack = {
  id: 'sd',
  label: 'SD',
  blurb: 'Kelas 1–6',
  grades: ['Kelas 4', 'Kelas 5', 'Kelas 6'],
  subjects: [
    {
      slug: 'matematika-sd',
      name: 'Matematika',
      icon: '🔢',
      chapters: [
        {
          slug: 'pecahan',
          title: 'Pecahan',
          description: 'Mengenal pecahan sederhana, pecahan senilai, dan operasi dasar pecahan.',
          lessons: [
            lesson(
              'mengenal-pecahan',
              'Mengenal Pecahan',
              'Pecahan menyatakan bagian dari keseluruhan, ditulis sebagai pembilang per penyebut.',
              ['Membaca dan menuliskan pecahan dari gambar', 'Membedakan pembilang dan penyebut', 'Menentukan pecahan senilai'],
              15,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Pecahan ditulis a/b. Angka a adalah pembilang (bagian yang diambil), b adalah penyebut (jumlah bagian sama besar). Contoh: kue dipotong 8 bagian sama besar lalu 3 diambil, pecahannya 3/8.\n\nPecahan senilai diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan yang sama. Contoh: 1/2 = 2/4 = 4/8.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [
                    practice(
                      'Sebuah kue dipotong 10 bagian sama besar, lalu 4 bagian dimakan. Berapa pecahan bagian yang dimakan?',
                      ['4/10', '10/4', '4/6', '6/10'],
                      0,
                      'Bagian dimakan = 4 dari total 10 bagian, jadi 4/10 atau disederhanakan menjadi 2/5.',
                    ),
                    practice('Pecahan yang senilai dengan 2/3 adalah …', ['3/4', '4/6', '2/5', '5/6'], 1, '2/3 × 2/2 = 4/6.'),
                  ],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [
                    practice(
                      'Urutkan pecahan 1/2, 1/4, 3/4 dari yang terkecil.',
                      ['1/2, 1/4, 3/4', '1/4, 1/2, 3/4', '3/4, 1/2, 1/4', '1/4, 3/4, 1/2'],
                      1,
                      'Dengan penyebut 4: 1/4, 2/4, 3/4. Jadi 1/4, 1/2, 3/4.',
                    ),
                    practice('Pecahan paling sederhana dari 6/8 adalah …', ['3/4', '2/3', '4/6', '1/2'], 0, '6/8 dibagi 2 menjadi 3/4.'),
                  ],
                },
                {
                  type: 'quiz',
                  title: 'Kuis Kecil',
                  items: [practice('Pada pecahan 5/9, angka 9 disebut …', ['Pembilang', 'Penyebut', 'Hasil', 'Sisa'], 1, 'Angka di bawah garis disebut penyebut.')],
                },
                {
                  type: 'discussion',
                  title: 'Pembahasan',
                  body:
                    'Kunci mengerjakan soal pecahan: pastikan bagian yang dibandingkan sama besar. Bila penyebut berbeda, samakan penyebut dengan KPK sebelum membandingkan atau menjumlahkan.',
                },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'bahasa-indonesia-sd',
      name: 'Bahasa Indonesia',
      icon: '📖',
      chapters: [
        {
          slug: 'kalimat-efektif',
          title: 'Kalimat Efektif',
          description: 'Menulis kalimat yang jelas, hemat, dan mudah dipahami.',
          lessons: [
            lesson(
              'kalimat-efektif-dasar',
              'Kalimat Efektif Dasar',
              'Kalimat efektif memiliki subjek dan predikat jelas serta tidak bertele-tele.',
              ['Menemukan subjek dan predikat', 'Memperbaiki kalimat berlebihan'],
              12,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Kalimat efektif menyampaikan gagasan secara tepat. Syaratnya: memiliki subjek dan predikat, tidak ada kata mubazir, dan ejaannya sesuai PUEBI.\n\nTidak efektif: "Para siswa-siswa semua berkumpul bersama." Efektif: "Para siswa berkumpul."',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [
                    practice(
                      'Pilih kalimat yang paling efektif.',
                      ['Banyak sekali murid-murid yang datang terlambat.', 'Banyak murid datang terlambat.', 'Murid-murid banyak yang datangnya terlambat.', 'Para murid-murid semua datang terlambat.'],
                      1,
                      '"Banyak murid datang terlambat" hemat kata serta jelas subjek dan predikatnya.',
                    ),
                  ],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [
                    practice(
                      'Perbaikan terbaik untuk "Ia sangat rajin sekali belajar" adalah …',
                      ['Ia rajin sekali belajar', 'Ia sangat rajin belajar', 'Ia sangat rajin sekali belajarnya', 'Ia rajin sekali sekali belajar'],
                      1,
                      '"Sangat" dan "sekali" bermakna sama, cukup gunakan salah satu.',
                    ),
                  ],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Hindari pemborosan kata seperti "sangat … sekali", "para … semua", dan pengulangan subjek.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'ipa-sd',
      name: 'IPA',
      icon: '🔬',
      chapters: [
        {
          slug: 'siklus-air',
          title: 'Siklus Air',
          description: 'Perjalanan air di bumi: evaporasi, kondensasi, presipitasi.',
          lessons: [
            lesson(
              'siklus-air-dasar',
              'Siklus Air',
              'Air berputar melalui penguapan, pengembunan, dan hujan.',
              ['Menyebutkan tahapan siklus air', 'Menjelaskan peran matahari'],
              12,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Matahari memanaskan air laut, sungai, dan danau sehingga terjadi evaporasi. Uap air naik, mendingin, lalu berubah menjadi titik air (kondensasi) dan membentuk awan. Saat awan jenuh, air turun sebagai hujan (presipitasi), meresap ke tanah (infiltrasi), dan kembali ke laut.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Proses perubahan uap air menjadi titik-titik air disebut …', ['Evaporasi', 'Kondensasi', 'Presipitasi', 'Infiltrasi'], 1, 'Kondensasi adalah pengembunan uap air menjadi titik air penyusun awan.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Sumber energi utama siklus air adalah …', ['Angin', 'Matahari', 'Bulan', 'Gempa'], 1, 'Panas matahari menyebabkan penguapan air.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Urutan siklus air: evaporasi → kondensasi → presipitasi → infiltrasi/aliran permukaan.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'bahasa-inggris-sd',
      name: 'Bahasa Inggris',
      icon: '🔤',
      chapters: [
        {
          slug: 'simple-present-sd',
          title: 'Simple Present',
          description: 'Menyatakan kebiasaan dan fakta dengan kata kerja dasar.',
          lessons: [
            lesson(
              'simple-present-dasar',
              'Simple Present Dasar',
              'Gunakan kata kerja dasar, tambahkan -s untuk he/she/it.',
              ['Menggunakan verb + s', 'Membuat kalimat negatif dengan do/does'],
              12,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Simple present dipakai untuk kebiasaan dan fakta. Untuk I/you/we/they gunakan kata kerja dasar: "They study every day." Untuk he/she/it tambahkan -s: "She studies every day." Negatif: "She does not study." Pertanyaan: "Does she study?"',
                },
                {
                  type: 'practice',
                  title: 'Practice',
                  items: [practice('She ___ to school every morning.', ['go', 'goes', 'going', 'went'], 1, 'Subjek "she" memakai bentuk -es: goes.')],
                },
                {
                  type: 'final',
                  title: 'Final practice',
                  items: [practice('___ they play football on Sunday?', ['Do', 'Does', 'Is', 'Are'], 0, 'Subjek "they" memakai "Do".')],
                },
                { type: 'discussion', title: 'Discussion', body: 'Ingat: do → I/you/we/they, does → he/she/it. Setelah do/does kata kerja kembali ke bentuk dasar.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'pancasila-sd',
      name: 'Pancasila',
      icon: '🇮🇩',
      chapters: [
        {
          slug: 'sila-pancasila',
          title: 'Lima Sila',
          description: 'Makna dan contoh penerapan lima sila dalam kehidupan sehari-hari.',
          lessons: [
            lesson(
              'lima-sila-dasar',
              'Mengenal Lima Sila',
              'Pancasila adalah dasar negara dengan lima sila yang saling melengkapi.',
              ['Menyebutkan lima sila berurutan', 'Memberi contoh penerapan'],
              12,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    '1) Ketuhanan Yang Maha Esa. 2) Kemanusiaan yang adil dan beradab. 3) Persatuan Indonesia. 4) Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan. 5) Keadilan sosial bagi seluruh rakyat Indonesia.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Musyawarah memilih ketua kelas mencerminkan sila ke …', ['1', '2', '4', '5'], 2, 'Musyawarah dan perwakilan adalah inti sila ke-4.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Menghormati teman yang berbeda agama merupakan penerapan sila ke …', ['1', '2', '3', '5'], 0, 'Menghormati pemeluk agama lain mencerminkan sila ke-1 dan semangat kemanusiaan.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Sila ke-1 menekankan toleransi dan keimanan, misalnya menghormati perayaan teman.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'pjok-sd',
      name: 'PJOK',
      icon: '⚽',
      chapters: [
        {
          slug: 'kebugaran',
          title: 'Kebugaran Jasmani',
          description: 'Komponen kebugaran dan latihan sederhana yang aman.',
          lessons: [
            lesson(
              'kebugaran-dasar',
              'Dasar Kebugaran Jasmani',
              'Kebugaran meliputi daya tahan, kekuatan, kelentukan, dan keseimbangan.',
              ['Menyebutkan komponen kebugaran', 'Melakukan pemanasan dengan benar'],
              10,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Kebugaran jasmani adalah kemampuan tubuh melakukan aktivitas tanpa kelelahan berlebihan. Komponennya: daya tahan jantung-paru, kekuatan otot, kelentukan, kecepatan, dan keseimbangan. Selalu lakukan pemanasan 5–10 menit dan pendinginan setelah berolahraga.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Lari jarak jauh melatih komponen …', ['Kekuatan otot', 'Daya tahan jantung-paru', 'Kelentukan', 'Keseimbangan'], 1, 'Aktivitas aerobik melatih daya tahan jantung-paru.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Sebelum berolahraga sebaiknya melakukan …', ['Pendinginan', 'Pemanasan', 'Tidur', 'Makan berat'], 1, 'Pemanasan menyiapkan otot dan menurunkan risiko cedera.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Urutan aman: pemanasan → latihan inti → pendinginan.' },
              ],
            ),
          ],
        },
      ],
    },
    {
      slug: 'agama-sd',
      name: 'Agama',
      icon: '🕌',
      chapters: [
        {
          slug: 'akhlak',
          title: 'Akhlak Mulia',
          description: 'Nilai kejujuran, tanggung jawab, dan kasih sayang.',
          lessons: [
            lesson(
              'akhlak-dasar',
              'Membangun Akhlak Mulia',
              'Akhlak mulia terbentuk dari kebiasaan kecil yang konsisten.',
              ['Menyebutkan contoh akhlak mulia', 'Membuat komitmen harian'],
              10,
              [
                {
                  type: 'summary',
                  title: 'Ringkasan',
                  body:
                    'Akhlak mulia meliputi jujur, amanah, sopan, dan kasih sayang. Kebiasaan kecil seperti mengucapkan terima kasih, meminta maaf, dan menepati janji membentuk karakter yang kuat.',
                },
                {
                  type: 'practice',
                  title: 'Latihan Soal',
                  items: [practice('Mengembalikan uang kembalian yang lebih kepada penjual menunjukkan sikap …', ['Jujur', 'Pemalas', 'Sombong', 'Pesimis'], 0, 'Mengembalikan hak orang lain adalah wujud kejujuran.')],
                },
                {
                  type: 'final',
                  title: 'Latihan Akhir',
                  items: [practice('Menepati janji termasuk sikap …', ['Amanah', 'Apatis', 'Angkuh', 'Boror'], 0, 'Amanah berarti dapat dipercaya, termasuk menepati janji.')],
                },
                { type: 'discussion', title: 'Pembahasan', body: 'Akhlak dibangun dengan pembiasaan, bukan hanya pengetahuan.' },
              ],
            ),
          ],
        },
      ],
    },
  ],
};
