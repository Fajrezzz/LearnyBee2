export type AcademyQuizItem = { q: string; options: string[]; answer: number; explanation: string };

export type AcademyChapter = {
  slug: string;
  order: number;
  title: string;
  subtitle: string;
  minutes: number;
  rps: { course: string; credits: number; week: string; cpmk: string };
  summary: string;
  caseStudy: { title: string; body: string; lesson: string };
  forStudent: { heading: string; points: string[] };
  forUmkm: { heading: string; points: string[] };
  exercises: { prompt: string; guidance: string }[];
  quiz: AcademyQuizItem[];
  simulation: { title: string; steps: string[]; takeaway: string };
};

export const chapters1to4: AcademyChapter[] = [
  {
    slug: 'hakikat-ruang-lingkup-bisnis',
    order: 1,
    title: 'Hakikat dan Ruang Lingkup Bisnis',
    subtitle: 'Mengapa bisnis ada, apa yang dipertukarkan, dan siapa yang menanggung risiko.',
    minutes: 35,
    rps: {
      course: 'Pengantar Bisnis',
      credits: 3,
      week: 'Pertemuan 1–2',
      cpmk: 'Mahasiswa mampu menjelaskan hakikat bisnis, fungsi pertukaran nilai, dan peran pemangku kepentingan.',
    },
    summary:
      'Bisnis adalah aktivitas terorganisasi untuk menciptakan dan mempertukarkan nilai kepada pelanggan dengan tujuan memperoleh laba yang berkelanjutan. Unsur utamanya: kebutuhan pelanggan, sumber daya (modal, tenaga kerja, bahan, informasi), proses produksi atau layanan, dan pasar. Laba bukan tujuan tunggal — bisnis juga menciptakan lapangan kerja, memasok barang, dan membayar pajak.\n\nRuang lingkup bisnis meliputi produksi, distribusi, konsumsi, serta fungsi pendukung seperti keuangan, pemasaran, operasi, dan SDM. Semakin kecil skala usaha, semakin banyak fungsi yang ditangani pemilik secara langsung.\n\nRisiko adalah bagian tak terpisahkan. Ada risiko pasar (permintaan turun), risiko operasional (bahan gagal), risiko keuangan (arus kas negatif), dan risiko regulasi. Wirausahawan memperoleh imbal hasil karena menanggung risiko ini.',
    caseStudy: {
      title: 'Kasus LearnyBee: dari kebutuhan belajar ke pertukaran nilai',
      body:
        'LearnyBee memulai dari pengamatan sederhana: banyak siswa punya akses materi melimpah tetapi kesulitan menyusun urutan belajar yang tepat, sementara pelaku UMKM membutuhkan pengetahuan praktis pembukuan dan penetapan harga. LearnyBee mengubah pengamatan itu menjadi produk: kurikulum berjenjang, kuis, dan modul bisnis. Nilai yang dipertukarkan adalah kejelasan belajar, bukan sekadar "konten".',
      lesson:
        'Produk yang baik menjawab satu masalah yang jelas. Jika pengguna tidak bisa menyebutkan masalah yang diselesaikan produkmu dalam satu kalimat, nilai pertukarannya belum tajam.',
    },
    forStudent: {
      heading: 'Belajar untuk Pelajar/Mahasiswa',
      points: [
        'Bedakan kebutuhan (need) dan keinginan (want) menggunakan contoh di sekitarmu.',
        'Petakan fungsi bisnis pada usaha keluarga atau kantin sekolah.',
        'Latih menuliskan proposisi nilai dalam satu kalimat: "Kami membantu … dengan …".',
      ],
    },
    forUmkm: {
      heading: 'Terapkan di Usahamu',
      points: [
        'Tulis satu masalah pelanggan yang benar-benar kamu dengar minggu ini.',
        'Periksa apakah produkmu menjawab masalah itu atau hanya mengikuti tren.',
        'Catat tiga risiko terbesar usahamu dan satu langkah mitigasi untuk masing-masing.',
      ],
    },
    exercises: [
      { prompt: 'Pilih satu usaha kecil di sekitarmu. Sebutkan input, proses, output, dan pelanggannya.', guidance: 'Gunakan format tabel; pastikan setiap baris hanya memuat satu item agar mudah ditinjau.' },
      { prompt: 'Tuliskan proposisi nilai usahamu dalam maksimal 20 kata.', guidance: 'Hindari kata "terbaik" atau "nomor satu" tanpa bukti; gunakan kata kerja konkret.' },
    ],
    quiz: [
      {
        q: 'Tujuan utama yang membedakan bisnis dari kegiatan sosial murni adalah …',
        options: ['Memperoleh laba berkelanjutan melalui pertukaran nilai', 'Menghabiskan modal', 'Menghindari risiko', 'Meniru pesaing'],
        answer: 0,
        explanation: 'Bisnis tetap harus layak secara ekonomi agar dapat terus memberi nilai; laba adalah syarat keberlanjutan.',
      },
      {
        q: 'Risiko yang muncul ketika permintaan pelanggan menurun disebut …',
        options: ['Risiko operasional', 'Risiko pasar', 'Risiko regulasi', 'Risiko reputasi'],
        answer: 1,
        explanation: 'Risiko pasar berkaitan dengan permintaan dan harga di pasar.',
      },
      {
        q: 'Fungsi bisnis yang mengubah input menjadi barang atau jasa adalah …',
        options: ['Pemasaran', 'Operasi', 'Keuangan', 'SDM'],
        answer: 1,
        explanation: 'Operasi mencakup proses produksi dan penyampaian layanan.',
      },
    ],
    simulation: {
      title: 'Simulasi: uji proposisi nilai dalam 10 menit',
      steps: [
        'Ambil satu pelanggan nyata (bukan asumsi).',
        'Tanyakan tiga pertanyaan: masalah terbesarnya, cara ia menyelesaikannya sekarang, dan biaya yang ia keluarkan.',
        'Bandingkan jawabannya dengan proposisi nilaimu.',
        'Revisi proposisi agar memakai kata-kata pelanggan sendiri.',
      ],
      takeaway: 'Validasi selalu lebih murah daripada membangun fitur yang tidak dibutuhkan.',
    },
  },
  {
    slug: 'lingkungan-bisnis-sistem-ekonomi',
    order: 2,
    title: 'Lingkungan Bisnis dan Sistem Ekonomi',
    subtitle: 'Faktor eksternal yang membentuk peluang dan batasan usaha.',
    minutes: 35,
    rps: {
      course: 'Pengantar Bisnis',
      credits: 3,
      week: 'Pertemuan 3–4',
      cpmk: 'Mahasiswa mampu menganalisis lingkungan bisnis dengan kerangka PESTEL dan mengaitkannya dengan sistem ekonomi.',
    },
    summary:
      'Lingkungan bisnis dibedakan menjadi lingkungan internal (sumber daya, budaya, kapabilitas) dan eksternal. Kerangka PESTEL membantu memetakan faktor Politik, Ekonomi, Sosial, Teknologi, Ekologi, dan Legal.\n\nSistem ekonomi menentukan siapa yang memutuskan produksi: ekonomi pasar mengandalkan harga dan insentif, ekonomi terencana mengandalkan pemerintah, dan ekonomi campuran menggabungkan keduanya. Indonesia menganut sistem ekonomi campuran dengan peran negara melalui BUMN, regulasi, dan kebijakan fiskal.\n\nPerubahan lingkungan menciptakan peluang. Kenaikan biaya bahan bakar mendorong permintaan kemasan hemat ruang; kebijakan pembatasan plastik membuka peluang kemasan ramah lingkungan; digitalisasi pembayaran mengubah perilaku belanja.',
    caseStudy: {
      title: 'Kasus LearnyBee: PESTEL untuk platform belajar',
      body:
        'Politik: dukungan kebijakan digitalisasi pendidikan. Ekonomi: daya beli orang tua dan pelaku UMKM memengaruhi harga langganan. Sosial: meningkatnya kebutuhan keterampilan praktis. Teknologi: penetrasi ponsel dan internet murah. Ekologi: dorongan operasi hemat kertas. Legal: perlindungan data pribadi dan hak cipta materi. Setiap faktor memunculkan syarat produk, misalnya perlindungan data pengguna dan kejelasan lisensi materi.',
      lesson:
        'Analisis lingkungan bukan tugas sekali selesai; jadwalkan tinjauan berkala agar usaha tidak kehilangan relevansi.',
    },
    forStudent: {
      heading: 'Belajar untuk Pelajar/Mahasiswa',
      points: [
        'Buat tabel PESTEL untuk satu industri pilihanmu dengan minimal dua poin per huruf.',
        'Bandingkan dua sistem ekonomi dengan contoh kebijakan nyata.',
        'Diskusikan dampak satu perubahan teknologi terhadap satu usaha lokal.',
      ],
    },
    forUmkm: {
      heading: 'Terapkan di Usahamu',
      points: [
        'Tinjau satu faktor PESTEL setiap minggu, bukan semuanya sekaligus.',
        'Catat perubahan harga bahan dan pengaruhnya pada margin.',
        'Periksa kewajiban perizinan dan label yang berlaku untuk produkmu.',
      ],
    },
    exercises: [
      { prompt: 'Susun PESTEL ringkas untuk usahamu, maksimal tiga poin per kategori.', guidance: 'Prioritaskan faktor yang dampaknya terasa dalam 6 bulan ke depan.' },
      { prompt: 'Sebutkan satu peluang dan satu ancaman dari perubahan digitalisasi pembayaran.', guidance: 'Kaitkan dengan alur kas dan biaya transaksi.' },
    ],
    quiz: [
      {
        q: 'Huruf "L" dalam PESTEL merujuk pada …',
        options: ['Laba', 'Legal', 'Lokasi', 'Layanan'],
        answer: 1,
        explanation: 'PESTEL = Politik, Ekonomi, Sosial, Teknologi, Ekologi, Legal.',
      },
      {
        q: 'Sistem ekonomi yang menggabungkan mekanisme pasar dan peran pemerintah disebut …',
        options: ['Ekonomi pasar murni', 'Ekonomi terencana', 'Ekonomi campuran', 'Ekonomi tradisional'],
        answer: 2,
        explanation: 'Ekonomi campuran memadukan inisiatif swasta dan intervensi negara.',
      },
      {
        q: 'Faktor yang termasuk lingkungan internal adalah …',
        options: ['Kebijakan pajak', 'Kapabilitas tim', 'Selera pasar', 'Harga pesaing'],
        answer: 1,
        explanation: 'Kapabilitas tim berada dalam kendali langsung perusahaan.',
      },
    ],
    simulation: {
      title: 'Simulasi: skenario 6 bulan',
      steps: [
        'Pilih tiga faktor PESTEL yang paling mungkin berubah.',
        'Tulis skenario optimis, realistis, dan pesimis untuk masing-masing.',
        'Tentukan satu keputusan usahamu untuk tiap skenario.',
        'Simpan hasilnya dan tinjau kembali dalam satu bulan.',
      ],
      takeaway: 'Skenario membuat keputusan lebih tenang karena alternatif sudah dipikirkan sebelumnya.',
    },
  },
  {
    slug: 'bentuk-kepemilikan-bisnis',
    order: 3,
    title: 'Bentuk Kepemilikan Bisnis',
    subtitle: 'Memilih badan usaha sesuai risiko, modal, dan tujuan pertumbuhan.',
    minutes: 30,
    rps: {
      course: 'Hukum & Etika Bisnis',
      credits: 2,
      week: 'Pertemuan 5',
      cpmk: 'Mahasiswa mampu membandingkan bentuk kepemilikan usaha dan implikasi tanggung jawab hukumnya.',
    },
    summary:
      'Bentuk kepemilikan menentukan siapa pemilik, siapa pengambil keputusan, bagaimana laba dibagi, dan sejauh mana tanggung jawab terhadap utang.\n\nUsaha perseorangan: modal tunggal, keputusan cepat, tanggung jawab tidak terbatas. Persekutuan (firma/sekutu): modal gabungan, tanggung jawab bisa tidak terbatas. Perseroan Terbatas (PT): badan hukum terpisah, tanggung jawab pemegang saham terbatas pada modal yang disetor, cocok untuk investasi besar. Koperasi: berasaskan anggota. Di Indonesia ada juga CV (Commanditaire Vennootschap) dengan sekutu aktif dan pasif, serta UMKM yang dapat mendaftar sebagai perseroan perorangan.\n\nKeputusan bentuk usaha sebaiknya mempertimbangkan: besaran risiko, kebutuhan modal, jumlah pendiri, rencana investor, dan kewajiban administratif.',
    caseStudy: {
      title: 'Kasus LearnyBee: badan usaha untuk tim lima orang',
      body:
        'LearnyBee dikelola lima orang dengan pembagian peran CEO, keuangan, pemasaran, SDM, dan operasi. Dengan lebih dari satu pendiri dan rencana menerima investasi, bentuk perseroan lebih memudahkan pemisahan aset pribadi dan perusahaan, serta kejelasan kepemilikan saham. Catatan penting: dokumen ini adalah ilustrasi tugas akademik, bukan akta resmi.',
      lesson:
        'Semakin ambisius rencana pertumbuhan, semakin penting kejelasan legal di awal. Sengketa pendiri umumnya lahir dari kesepakatan yang tidak tertulis.',
    },
    forStudent: {
      heading: 'Belajar untuk Pelajar/Mahasiswa',
      points: [
        'Buat tabel perbandingan lima bentuk usaha: modal, tanggung jawab, pajak, keputusan.',
        'Diskusikan mengapa investor menyukai badan hukum terpisah.',
        'Daftar dokumen yang diperlukan untuk mendirikan usaha di wilayahmu.',
      ],
    },
    forUmkm: {
      heading: 'Terapkan di Usahamu',
      points: [
        'Periksa apakah usahamu sudah memiliki izin usaha dasar (misal NIB).',
        'Pisahkan rekening pribadi dan usaha mulai minggu ini.',
        'Buat kesepakatan tertulis bila usaha dijalankan bersama pasangan atau keluarga.',
      ],
    },
    exercises: [
      { prompt: 'Bandingkan usaha perseorangan dan PT untuk rencana membuka tiga cabang.', guidance: 'Fokus pada risiko, modal, dan beban administrasi.' },
      { prompt: 'Tulis tiga aturan dasar kerja sama pendiri yang wajib tertulis.', guidance: 'Contoh: pembagian saham, gaji pendiri, dan mekanisme keluar.' },
    ],
    quiz: [
      {
        q: 'Bentuk usaha dengan tanggung jawab pemilik terbatas pada modal disetor adalah …',
        options: ['Usaha perseorangan', 'Firma', 'Perseroan Terbatas', 'Koperasi'],
        answer: 2,
        explanation: 'PT adalah badan hukum terpisah sehingga harta pribadi tidak otomatis menjadi jaminan utang perusahaan.',
      },
      {
        q: 'Pada CV, sekutu yang tidak ikut mengelola usaha disebut sekutu …',
        options: ['Aktif', 'Pasif', 'Umum', 'Komplementer'],
        answer: 1,
        explanation: 'Sekutu pasif (komanditer) hanya menyetor modal.',
      },
      {
        q: 'Dokumen dasar legalitas usaha di Indonesia yang kini menjadi identitas pelaku usaha adalah …',
        options: ['NIB', 'KTP', 'NPWP pribadi', 'SIM'],
        answer: 0,
        explanation: 'NIB (Nomor Induk Berusaha) menjadi identitas pelaku usaha melalui sistem OSS.',
      },
    ],
    simulation: {
      title: 'Simulasi: memilih bentuk usaha',
      steps: [
        'Tulis profil usaha: jumlah pendiri, modal awal, target omzet tahun pertama.',
        'Timbang risiko yang bersedia ditanggung pribadi.',
        'Pilih bentuk usaha dan tuliskan dua konsekuensi administratifnya.',
        'Konsultasikan keuntungan legalnya dengan ahli bila skalanya sudah besar.',
      ],
      takeaway: 'Tidak ada bentuk usaha yang terbaik untuk semua; yang ada adalah yang paling sesuai dengan risiko dan rencana.',
    },
  },
  {
    slug: 'kewirausahaan-dan-umkm',
    order: 4,
    title: 'Kewirausahaan dan UMKM',
    subtitle: 'Dari ide menjadi usaha kecil yang bertahan.',
    minutes: 35,
    rps: {
      course: 'Kewirausahaan',
      credits: 3,
      week: 'Pertemuan 6–7',
      cpmk: 'Mahasiswa mampu menyusun rencana usaha sederhana yang layak untuk UMKM.',
    },
    summary:
      'Kewirausahaan adalah kemampuan mengenali peluang, mengumpulkan sumber daya, dan mengambil tindakan dengan risiko yang terukur. UMKM Indonesia menyumbang porsi besar lapangan kerja dan PDB, sehingga ketahanannya penting bagi ekonomi.\n\nCiri wirausahawan yang efektif: peka terhadap masalah pasar, cepat bereksperimen, disiplin mencatat keuangan, dan bersedia belajar dari kegagalan kecil. Rencana usaha sederhana cukup memuat: masalah, solusi, pelanggan, harga, biaya, dan cara menjangkau pelanggan.\n\nTahap tumbuh UMKM biasanya: ide → validasi → penjualan pertama → stabilisasi arus kas → penambahan kapasitas. Kesalahan umum adalah melompat ke penambahan kapasitas sebelum arus kas stabil.',
    caseStudy: {
      title: 'Kasus LearnyBee: menumbuhkan usaha dari percobaan kecil',
      body:
        'Daripada membangun semua fitur sekaligus, LearnyBee menguji satu modul belajar dan satu template pembukuan sederhana lebih dahulu. Umpan balik pengguna menentukan fitur berikutnya. Pendekatan ini menurunkan risiko dan menjaga biaya pengembangan tetap terkendali.',
      lesson:
        'Uji yang terkecil dulu. Fitur yang tidak dipakai adalah biaya tanpa manfaat.',
    },
    forStudent: {
      heading: 'Belajar untuk Pelajar/Mahasiswa',
      points: [
        'Susun rencana usaha satu halaman untuk ide kuliner sederhana.',
        'Hitung titik balik modal (BEP) unit pertama.',
        'Wawancarai satu pelaku UMKM setempat mengenai tantangan utama.',
      ],
    },
    forUmkm: {
      heading: 'Terapkan di Usahamu',
      points: [
        'Catat penjualan harian selama 30 hari sebelum mengambil keputusan besar.',
        'Tentukan satu ukuran keberhasilan per bulan, misalnya jumlah pelanggan berulang.',
        'Simpan dana cadangan untuk satu bulan biaya operasional.',
      ],
    },
    exercises: [
      { prompt: 'Tulis rencana usaha satu halaman untuk ide makanan ringan.', guidance: 'Gunakan satu kalimat per bagian; hindari jargon.' },
      { prompt: 'Hitung BEP dalam unit jika harga jual Rp15.000, biaya variabel Rp9.000, dan biaya tetap Rp1.800.000/bulan.', guidance: 'BEP unit = biaya tetap / (harga - biaya variabel).' },
    ],
    quiz: [
      {
        q: 'BEP unit dihitung dengan rumus …',
        options: ['Biaya tetap / (harga − biaya variabel)', 'Harga / biaya tetap', 'Biaya variabel × harga', 'Laba / harga'],
        answer: 0,
        explanation: 'Margin kontribusi per unit menutup biaya tetap.',
      },
      {
        q: 'Kesalahan umum UMKM saat awal tumbuh adalah …',
        options: ['Mencatat transaksi', 'Menambah kapasitas sebelum arus kas stabil', 'Menguji produk', 'Menetapkan harga berbasis biaya'],
        answer: 1,
        explanation: 'Ekspansi terlalu cepat dapat menguras arus kas.',
      },
      {
        q: 'Validasi ide paling murah dilakukan dengan …',
        options: ['Membangun pabrik', 'Mewawancarai calon pelanggan', 'Membeli iklan besar', 'Menyewa gedung'],
        answer: 1,
        explanation: 'Wawancara pengguna memberi informasi nyata dengan biaya rendah.',
      },
    ],
    simulation: {
      title: 'Simulasi: rencana 30 hari',
      steps: [
        'Tetapkan satu target penjualan yang realistis.',
        'Hitung biaya variabel per produk dan margin kontribusinya.',
        'Tentukan dua saluran penjualan yang akan diuji.',
        'Evaluasi di hari ke-30 dan putuskan lanjut atau ubah.',
      ],
      takeaway: 'Target kecil yang diukur lebih berharga daripada rencana besar tanpa angka.',
    },
  },
];
