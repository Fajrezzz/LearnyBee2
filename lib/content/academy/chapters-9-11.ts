import type { AcademyChapter } from './chapters-1-4';

export const chapters9to11: AcademyChapter[] = [
  {
    slug: 'manajemen-operasi',
    order: 9,
    title: 'Manajemen Operasi',
    subtitle: 'Proses, mutu, kapasitas, dan efisiensi.',
    minutes: 35,
    rps: {
      course: 'Manajemen Operasi',
      credits: 3,
      week: 'Pertemuan 15',
      cpmk: 'Mahasiswa mampu memetakan proses operasi dan mengusulkan perbaikan yang terukur.',
    },
    summary:
      'Manajemen operasi mengatur proses mengubah input menjadi output secara efisien dan konsisten. Fokusnya: alur proses, kapasitas, mutu, dan pengendalian biaya.\n\nAlat dasar: peta alur proses (langkah, waktu, penanggung jawab), identifikasi hambatan (bottleneck), dan standar mutu. Kapasitas adalah output maksimum dalam periode tertentu. Jika permintaan melebihi kapasitas, pilihan yang tersedia adalah menambah kapasitas, mengantrekan, atau mengurangi variasi produk.\n\nMutu dijaga dengan standar resep, takaran, dan suhu; bukan dengan inspeksi di akhir saja. Pencegahan lebih murah daripada perbaikan.',
    caseStudy: {
      title: 'Kasus LearnyBee: standar kualitas konten',
      body:
        'Perpustakaan materi LearnyBee berkembang cepat. Untuk menjaga mutu, setiap materi melewati tiga tahap: penyusunan, peninjauan oleh editor, dan uji coba pada beberapa pengguna. Tanpa standar ini, konten bertambah tetapi pengalaman belajar melemah.',
      lesson:
        'Pertumbuhan volume tanpa standar mutu menghasilkan utang kualitas yang harus dibayar kemudian.',
    },
    forStudent: {
      heading: 'Belajar untuk Pelajar/Mahasiswa',
      points: [
        'Petakan alur proses sederhana, misalnya penyusunan tugas kelompok.',
        'Identifikasi satu hambatan dan usulkan perbaikan.',
        'Tulis standar mutu untuk satu hasil kerja.',
      ],
    },
    forUmkm: {
      heading: 'Terapkan di Usahamu',
      points: [
        'Catat waktu tiap langkah produksi selama satu hari.',
        'Temukan langkah yang paling lambat dan uji penyederhanaannya.',
        'Buat kartu standar resep atau layanan agar hasil konsisten.',
      ],
    },
    exercises: [
      { prompt: 'Buat peta alur produksi lima langkah beserta perkiraan waktu.', guidance: 'Tandai langkah yang paling sering menunda pesanan.' },
      { prompt: 'Usulkan dua perbaikan untuk mengurangi waktu tunggu pelanggan.', guidance: 'Prioritaskan perbaikan tanpa biaya besar.' },
    ],
    quiz: [
      {
        q: 'Hambatan dalam alur produksi yang membatasi output keseluruhan disebut …',
        options: ['Bottleneck', 'Buffer', 'Layout', 'Forecast'],
        answer: 0,
        explanation: 'Bottleneck adalah titik yang membatasi kapasitas total.',
      },
      {
        q: 'Standar mutu sebaiknya ditetapkan …',
        options: ['Setelah keluhan pelanggan', 'Sebelum proses berjalan', 'Hanya untuk produk mahal', 'Tanpa dokumentasi'],
        answer: 1,
        explanation: 'Standar yang ditetapkan sebelum proses mencegah kesalahan.',
      },
      {
        q: 'Kapasitas produksi adalah …',
        options: ['Jumlah karyawan', 'Output maksimum dalam periode tertentu', 'Total biaya produksi', 'Jumlah pelanggan'],
        answer: 1,
        explanation: 'Kapasitas mengukur kemampuan output maksimal per periode.',
      },
    ],
    simulation: {
      title: 'Simulasi: perbaikan satu titik',
      steps: [
        'Pilih satu proses yang sering terlambat.',
        'Catat waktu setiap langkah selama tiga kali pengulangan.',
        'Identifikasi langkah terlama.',
        'Uji satu perbaikan dan bandingkan waktunya.',
      ],
      takeaway: 'Perbaikan kecil yang diukur lebih baik daripada perubahan besar tanpa data.',
    },
  },
  {
    slug: 'manajemen-sdm',
    order: 10,
    title: 'Manajemen SDM',
    subtitle: 'Rekrutmen, pengembangan, dan retensi tim kecil.',
    minutes: 35,
    rps: {
      course: 'Manajemen Sumber Daya Manusia',
      credits: 3,
      week: 'Pertemuan 16',
      cpmk: 'Mahasiswa mampu merancang proses SDM sederhana untuk usaha kecil.',
    },
    summary:
      'Manajemen SDM memastikan orang yang tepat berada pada peran yang tepat dengan dukungan yang memadai. Siklusnya: perencanaan kebutuhan, rekrutmen, orientasi, pengembangan, penilaian kinerja, dan retensi.\n\nUntuk usaha kecil, praktik paling berdampak adalah deskripsi kerja yang jelas, kesepakatan ukuran keberhasilan, dan umpan balik rutin. Kompensasi tidak selalu berupa uang: jadwal fleksibel dan kesempatan belajar sering menjadi faktor retensi penting.\n\nPenilaian kinerja sebaiknya berbasis perilaku dan hasil yang terukur, bukan kesan personal.',
    caseStudy: {
      title: 'Kasus LearnyBee: lima peran dengan ukuran jelas',
      body:
        'Setiap peran di LearnyBee memiliki deskripsi kerja dan satu ukuran keberhasilan utama. Tinjauan dilakukan dua minggu sekali dengan fokus pada hambatan, bukan sekadar laporan. Praktik ini menjaga tim kecil tetap selaras tanpa birokrasi berlebih.',
      lesson:
        'Umpan balik singkat dan rutin lebih efektif daripada evaluasi tahunan yang mengejutkan.',
    },
    forStudent: {
      heading: 'Belajar untuk Pelajar/Mahasiswa',
      points: [
        'Tulis deskripsi kerja untuk satu posisi magang.',
        'Rancang tiga pertanyaan wawancara berbasis perilaku.',
        'Buat format umpan balik mingguan yang singkat.',
      ],
    },
    forUmkm: {
      heading: 'Terapkan di Usahamu',
      points: [
        'Tulis uraian tugas untuk setiap anggota tim, termasuk dirimu.',
        'Sepakati satu ukuran keberhasilan per orang.',
        'Adakan umpan balik 10 menit setiap minggu.',
      ],
    },
    exercises: [
      { prompt: 'Buat lima pertanyaan wawancara untuk posisi kasir.', guidance: 'Gunakan pola "ceritakan saat kamu …" agar jawaban konkret.' },
      { prompt: 'Rancang skema insentif sederhana untuk tim produksi.', guidance: 'Kaitkan insentif dengan mutu dan ketepatan waktu, bukan hanya volume.' },
    ],
    quiz: [
      {
        q: 'Tahap SDM yang memastikan karyawan baru memahami peran dan budaya adalah …',
        options: ['Rekrutmen', 'Orientasi', 'Penilaian', 'Rotasi'],
        answer: 1,
        explanation: 'Orientasi memperkenalkan peran, standar, dan budaya kerja.',
      },
      {
        q: 'Penilaian kinerja paling adil bila berbasis …',
        options: ['Kesan pribadi', 'Hasil dan perilaku terukur', 'Kedekatan dengan atasan', 'Lama bekerja saja'],
        answer: 1,
        explanation: 'Ukuran yang jelas mengurangi bias penilaian.',
      },
      {
        q: 'Faktor retensi yang sering diabaikan usaha kecil adalah …',
        options: ['Gaji semata', 'Kesempatan belajar dan kejelasan peran', 'Jam kerja panjang', 'Ketidakpastian tugas'],
        answer: 1,
        explanation: 'Kejelasan peran dan pengembangan meningkatkan retensi.',
      },
    ],
    simulation: {
      title: 'Simulasi: minggu pertama anggota baru',
      steps: [
        'Siapkan uraian tugas satu halaman.',
        'Tetapkan dua target minggu pertama yang terukur.',
        'Jadwalkan sesi umpan balik di hari ketiga dan ketujuh.',
        'Catat satu hambatan yang perlu dihilangkan.',
      ],
      takeaway: 'Onboarding yang jelas mengurangi kesalahan dan mempercepat produktivitas.',
    },
  },
  {
    slug: 'etika-csr-esg-keberlanjutan',
    order: 11,
    title: 'Etika, CSR, ESG, dan Keberlanjutan',
    subtitle: 'Menjalankan usaha yang layak dipercaya dan bertahan lama.',
    minutes: 35,
    rps: {
      course: 'Etika Bisnis dan Keberlanjutan',
      credits: 2,
      week: 'Pertemuan 17',
      cpmk: 'Mahasiswa mampu menilai keputusan bisnis dari sisi etika, tanggung jawab sosial, dan keberlanjutan.',
    },
    summary:
      'Etika bisnis adalah standar tentang benar dan salah dalam berusaha. CSR (Corporate Social Responsibility) adalah tanggung jawab perusahaan terhadap pemangku kepentingan. ESG memperluas kerangka ini menjadi Environmental, Social, dan Governance — ukuran yang kini digunakan investor dan mitra.\n\nPraktik keberlanjutan untuk usaha kecil: mengurangi limbah kemasan, memakai bahan lokal secara bijak, membayar pemasok tepat waktu, menjaga data pelanggan, dan transparan pada label produk.\n\nKeberlanjutan bukan biaya tambahan, melainkan cara menurunkan risiko reputasi, hukum, dan operasional dalam jangka panjang.',
    caseStudy: {
      title: 'Kasus LearnyBee: transparansi sebagai etika produk',
      body:
        'LearnyBee mencantumkan keterbatasan fitur AI secara terbuka, memberi label "Contoh Tampilan" pada data demo, dan tidak mengklaim hasil ujian yang belum teruji. Transparansi ini membangun kepercayaan, meskipun tampak mengurangi kesan "canggih".',
      lesson:
        'Kepercayaan adalah aset jangka panjang. Klaim berlebihan memberi keuntungan sesaat tetapi merusak reputasi.',
    },
    forStudent: {
      heading: 'Belajar untuk Pelajar/Mahasiswa',
      points: [
        'Analisis satu kasus etika bisnis dari berita terpercaya.',
        'Petakan pemangku kepentingan dan kepentingannya.',
        'Usulkan kebijakan sederhana perlindungan data pelanggan.',
      ],
    },
    forUmkm: {
      heading: 'Terapkan di Usahamu',
      points: [
        'Cantumkan komposisi dan tanggal kedaluwarsa secara jelas.',
        'Kurangi satu jenis kemasan sekali pakai bulan ini.',
        'Simpan data pelanggan seminimal mungkin dan minta izin sebelum menghubungi.',
      ],
    },
    exercises: [
      { prompt: 'Buat daftar lima pemangku kepentingan usahamu dan harapannya.', guidance: 'Sertakan pelanggan, karyawan, pemasok, lingkungan, dan pemerintah.' },
      { prompt: 'Rancang satu inisiatif keberlanjutan berbiaya rendah.', guidance: 'Ukur dampaknya, misalnya jumlah kemasan hemat per bulan.' },
    ],
    quiz: [
      {
        q: 'ESG merupakan singkatan dari …',
        options: ['Economic, Social, Growth', 'Environmental, Social, Governance', 'Ethics, Strategy, Goals', 'Energy, Service, Gain'],
        answer: 1,
        explanation: 'ESG mencakup lingkungan, sosial, dan tata kelola.',
      },
      {
        q: 'CSR paling bermakna bila …',
        options: ['Hanya untuk foto', 'Terintegrasi dengan operasi dan dampak nyata', 'Dilakukan sekali saja', 'Tanpa ukuran'],
        answer: 1,
        explanation: 'CSR yang efektif terhubung dengan proses bisnis dan diukur dampaknya.',
      },
      {
        q: 'Perlindungan data pelanggan termasuk aspek …',
        options: ['Environmental', 'Social', 'Governance', 'Marketing'],
        answer: 2,
        explanation: 'Tata kelola (governance) mencakup praktik pengelolaan data yang bertanggung jawab.',
      },
    ],
    simulation: {
      title: 'Simulasi: audit etika mini',
      steps: [
        'Tinjau satu klaim pemasaran yang kamu pakai.',
        'Pastikan klaim dapat dibuktikan.',
        'Periksa apakah data pelanggan disimpan sesuai kebutuhan.',
        'Umumkan satu perbaikan secara terbuka kepada pelanggan.',
      ],
      takeaway: 'Etika yang terlihat adalah etika yang dijalankan, bukan yang ditulis.',
    },
  },
];
