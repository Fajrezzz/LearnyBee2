import type { AcademyChapter } from './chapters-1-4';

export const chapters5to8: AcademyChapter[] = [
  {
    slug: 'ekonomi-mikro-keputusan-bisnis',
    order: 5,
    title: 'Ekonomi Mikro dan Keputusan Bisnis',
    subtitle: 'Biaya, margin, elastisitas, dan keputusan penetapan harga.',
    minutes: 40,
    rps: {
      course: 'Ekonomi Mikro',
      credits: 3,
      week: 'Pertemuan 8–9',
      cpmk: 'Mahasiswa mampu memakai konsep biaya marjinal dan elastisitas untuk keputusan harga dan produksi.',
    },
    summary:
      'Ekonomi mikro mempelajari keputusan individu dan perusahaan dalam mengalokasikan sumber daya terbatas. Konsep kunci: kelangkaan, biaya peluang, biaya tetap dan variabel, biaya marjinal, serta elastisitas permintaan.\n\nBiaya tetap (sewa, langganan) tidak berubah dengan volume, biaya variabel (bahan, kemasan) berubah seiring volume. Biaya total = biaya tetap + biaya variabel. HPP per unit dihitung dengan membagi biaya total produksi dengan jumlah unit yang dihasilkan.\n\nElastisitas harga mengukur kepekaan permintaan terhadap perubahan harga. Produk dengan banyak substitusi cenderung elastis: kenaikan harga kecil dapat menurunkan permintaan secara tajam. Karena itu strategi diskon dan kenaikan harga harus mempertimbangkan elastisitas, bukan hanya margin per unit.',
    caseStudy: {
      title: 'Kasus LearnyBee: harga berjenjang dan biaya marjinal digital',
      body:
        'Biaya marjinal menyajikan satu materi tambahan bagi LearnyBee hampir nol setelah platform dibangun, berbeda dengan biaya tetap pengembangan. Karena itu LearnyBee dapat menawarkan akses gratis untuk modul dasar dan paket berbayar untuk fitur intensif. Namun harga tetap harus menutup biaya tetap secara agregat, bukan hanya biaya variabel.',
      lesson:
        'Biaya marjinal rendah bukan izin menetapkan harga terlalu murah; harga harus menutup biaya tetap dan memberi ruang investasi.',
    },
    forStudent: {
      heading: 'Belajar untuk Pelajar/Mahasiswa',
      points: [
        'Hitung biaya tetap dan variabel untuk satu produk sederhana.',
        'Latih menghitung elastisitas dengan data harga dan jumlah permintaan fiktif berlabel contoh.',
        'Diskusikan kapan diskon merusak margin.',
      ],
    },
    forUmkm: {
      heading: 'Terapkan di Usahamu',
      points: [
        'Pisahkan biaya tetap dan variabel dalam catatan bulanan.',
        'Uji kenaikan harga 5% pada satu produk dan amati respons pelanggan.',
        'Hentikan diskon pada produk dengan margin kontribusi paling tipis.',
      ],
    },
    exercises: [
      { prompt: 'Hitung HPP per unit untuk 100 porsi dengan biaya bahan Rp450.000, tenaga kerja Rp200.000, dan biaya tetap Rp150.000.', guidance: 'Total biaya produksi lalu bagi jumlah unit; bulatkan pada rupiah terdekat.' },
      { prompt: 'Jelaskan mengapa produk dengan banyak substitusi lebih elastis.', guidance: 'Gunakan contoh dua merek air mineral.' },
    ],
    quiz: [
      {
        q: 'Biaya yang tidak berubah walaupun volume produksi berubah disebut …',
        options: ['Biaya variabel', 'Biaya tetap', 'Biaya marjinal', 'Biaya peluang'],
        answer: 1,
        explanation: 'Contoh biaya tetap: sewa tempat dan langganan bulanan.',
      },
      {
        q: 'Jika harga naik 10% dan permintaan turun 30%, permintaan bersifat …',
        options: ['Inelastis', 'Elastis', 'Uniter', 'Tidak dapat ditentukan'],
        answer: 1,
        explanation: 'Perubahan permintaan lebih besar dari perubahan harga, sehingga elastis.',
      },
      {
        q: 'HPP per unit dihitung dengan …',
        options: ['Biaya total produksi / jumlah unit', 'Harga jual / jumlah unit', 'Biaya tetap × harga', 'Laba bersih / penjualan'],
        answer: 0,
        explanation: 'HPP per unit adalah biaya total produksi dibagi jumlah unit yang dihasilkan.',
      },
    ],
    simulation: {
      title: 'Simulasi: keputusan harga',
      steps: [
        'Hitung HPP per unit produk unggulanmu.',
        'Tentukan margin target yang realistis.',
        'Uji dua skenario harga dan perkirakan dampaknya pada volume.',
        'Pilih skenario dengan margin total tertinggi, bukan harga tertinggi.',
      ],
      takeaway: 'Margin total = margin per unit × volume. Keduanya harus dilihat bersama.',
    },
  },
  {
    slug: 'ekonomi-makro-dan-bisnis',
    order: 6,
    title: 'Ekonomi Makro dan Bisnis',
    subtitle: 'Inflasi, suku bunga, nilai tukar, dan dampaknya pada usaha.',
    minutes: 35,
    rps: {
      course: 'Ekonomi Makro',
      credits: 3,
      week: 'Pertemuan 10–11',
      cpmk: 'Mahasiswa mampu menjelaskan dampak indikator makro terhadap keputusan usaha kecil.',
    },
    summary:
      'Indikator makro utama: pertumbuhan ekonomi (PDB), inflasi, tingkat pengangguran, suku bunga, dan nilai tukar. Inflasi menaikkan harga input; bila harga jual tidak disesuaikan, margin tergerus. Suku bunga memengaruhi biaya pinjaman dan keputusan ekspansi. Nilai tukar berpengaruh pada usaha yang mengimpor bahan atau menjual ke luar negeri.\n\nKebijakan fiskal (pajak dan belanja negara) dan moneter (suku bunga, likuiditas) memengaruhi daya beli konsumen. Bagi UMKM, indikator yang paling dekat terasa biasanya harga bahan baku dan daya beli pelanggan.\n\nStrategi praktis menghadapi inflasi: kontrak harga jangka pendek, negosiasi pemasok, pengurangan pemborosan, dan penyesuaian porsi tanpa mengurangi kualitas secara drastis.',
    caseStudy: {
      title: 'Kasus LearnyBee: menyesuaikan harga langganan saat biaya naik',
      body:
        'Kenaikan biaya server dan pembayaran internasional menekan biaya operasional LearnyBee. Alih-alih menaikkan harga semua paket, LearnyBee menahan harga paket pelajar dan menyesuaikan paket institusi. Keputusan ini mempertimbangkan elastisitas segmen: pelajar lebih sensitif harga, institusi lebih sensitif pada nilai dan dukungan.',
      lesson:
        'Kebijakan harga sebaiknya per segmen, bukan seragam untuk semua pelanggan.',
    },
    forStudent: {
      heading: 'Belajar untuk Pelajar/Mahasiswa',
      points: [
        'Cari data inflasi tiga bulan terakhir dan jelaskan dampaknya pada satu produk.',
        'Diskusikan mengapa suku bunga memengaruhi keputusan membeli mesin.',
        'Buat tabel: indikator makro versus keputusan usaha.',
      ],
    },
    forUmkm: {
      heading: 'Terapkan di Usahamu',
      points: [
        'Periksa perubahan harga tiga bahan utama setiap bulan.',
        'Tetapkan kebijakan penyesuaian harga maksimal dua kali setahun agar pelanggan tidak terkejut.',
        'Hindari utang berbunga tinggi untuk kebutuhan konsumtif usaha.',
      ],
    },
    exercises: [
      { prompt: 'Jika harga bahan naik 12% dan harga jual tetap, hitung penurunan margin untuk produk dengan HPP 60% dari harga jual.', guidance: 'Hitung ulang HPP lalu bandingkan margin sebelum dan sesudah.' },
      { prompt: 'Sebutkan dua tindakan yang bisa dilakukan UMKM saat daya beli pelanggan menurun.', guidance: 'Fokus pada tindakan yang tidak merusak kualitas inti.' },
    ],
    quiz: [
      {
        q: 'Inflasi secara langsung memengaruhi usaha melalui …',
        options: ['Kenaikan harga input', 'Penurunan jumlah penduduk', 'Perubahan cuaca', 'Jumlah pesaing'],
        answer: 0,
        explanation: 'Inflasi menaikkan harga bahan, energi, dan upah.',
      },
      {
        q: 'Kebijakan moneter dijalankan oleh …',
        options: ['Bank sentral', 'Kementerian Perdagangan', 'Pemerintah daerah', 'Asosiasi pengusaha'],
        answer: 0,
        explanation: 'Bank sentral mengatur suku bunga dan likuiditas.',
      },
      {
        q: 'Nilai tukar melemah paling berdampak pada usaha yang …',
        options: ['Menjual jasa lokal', 'Mengimpor bahan baku', 'Memakai bahan lokal', 'Berjualan tunai'],
        answer: 1,
        explanation: 'Impor bahan menjadi lebih mahal saat mata uang domestik melemah.',
      },
    ],
    simulation: {
      title: 'Simulasi: ketahanan margin',
      steps: [
        'Ambil tiga bahan dengan biaya terbesar.',
        'Naikkan harga masing-masing 10% dalam lembar kerja.',
        'Hitung margin baru tanpa mengubah harga jual.',
        'Tentukan ambang batas kenaikan yang memaksa penyesuaian harga.',
      ],
      takeaway: 'Ketahanan margin diukur sebelum krisis, bukan saat krisis.',
    },
  },
  {
    slug: 'konsep-fungsi-manajemen',
    order: 7,
    title: 'Konsep dan Fungsi Manajemen',
    subtitle: 'Perencanaan, pengorganisasian, pelaksanaan, dan pengendalian.',
    minutes: 35,
    rps: {
      course: 'Pengantar Manajemen',
      credits: 3,
      week: 'Pertemuan 12',
      cpmk: 'Mahasiswa mampu menerapkan empat fungsi manajemen pada kasus usaha sederhana.',
    },
    summary:
      'Manajemen adalah proses mencapai tujuan melalui orang lain secara efektif dan efisien. Empat fungsi utamanya: planning (menetapkan tujuan dan cara mencapai), organizing (membagi tugas dan wewenang), leading (memotivasi dan mengarahkan), serta controlling (memantau dan mengoreksi).\n\nAlat bantu yang praktis: tujuan SMART (spesifik, terukur, dapat dicapai, relevan, terikat waktu), struktur tugas sederhana berbentuk matriks siapa-mengerjakan-apa, dan rapat singkat mingguan untuk mengendalikan eksekusi.\n\nKesalahan umum usaha kecil: semua keputusan menumpuk pada pemilik sehingga usaha berhenti saat pemilik tidak ada. Solusinya adalah standar kerja tertulis sederhana dan delegasi bertahap.',
    caseStudy: {
      title: 'Kasus LearnyBee: struktur lima peran',
      body:
        'LearnyBee membagi peran menjadi CEO, keuangan, pemasaran, SDM, dan operasi. Setiap peran memiliki satu ukuran keberhasilan mingguan: CEO pada pertumbuhan pengguna aktif, keuangan pada ketepatan laporan arus kas, pemasaran pada biaya akuisisi, SDM pada retensi tim, dan operasi pada kualitas layanan. Pembagian ini mencegah tumpang tindih dan memperjelas akuntabilitas.',
      lesson:
        'Satu peran, satu ukuran keberhasilan. Tanpa ukuran, akuntabilitas hanya jadi wacana.',
    },
    forStudent: {
      heading: 'Belajar untuk Pelajar/Mahasiswa',
      points: [
        'Ubah satu tujuan kabur menjadi tujuan SMART.',
        'Buat matriks tugas untuk proyek kelompokmu.',
        'Identifikasi satu proses yang bisa disederhanakan.',
      ],
    },
    forUmkm: {
      heading: 'Terapkan di Usahamu',
      points: [
        'Tulis standar kerja untuk satu proses paling sering diulang.',
        'Tetapkan rapat 15 menit setiap awal minggu.',
        'Delegasikan satu tugas rutin dengan panduan tertulis.',
      ],
    },
    exercises: [
      { prompt: 'Buat tujuan SMART untuk menambah 20 pelanggan baru bulan depan.', guidance: 'Pastikan setiap unsur SMART terlihat eksplisit.' },
      { prompt: 'Susun matriks tugas mingguan untuk tim tiga orang.', guidance: 'Kolom: tugas, penanggung jawab, tenggat, ukuran selesai.' },
    ],
    quiz: [
      {
        q: 'Fungsi manajemen yang membagi tugas dan wewenang adalah …',
        options: ['Planning', 'Organizing', 'Leading', 'Controlling'],
        answer: 1,
        explanation: 'Organizing mengatur pembagian kerja dan struktur.',
      },
      {
        q: 'Tujuan SMART harus …',
        options: ['Kabur agar fleksibel', 'Spesifik dan terukur', 'Tanpa tenggat', 'Hanya berupa visi'],
        answer: 1,
        explanation: 'SMART menekankan spesifik, terukur, dapat dicapai, relevan, dan terikat waktu.',
      },
      {
        q: 'Pengendalian berfungsi untuk …',
        options: ['Menambah biaya', 'Membandingkan hasil dengan standar dan mengoreksi', 'Menghindari delegasi', 'Menghapus perencanaan'],
        answer: 1,
        explanation: 'Controlling membandingkan realisasi dengan standar lalu mengambil tindakan korektif.',
      },
    ],
    simulation: {
      title: 'Simulasi: satu minggu manajemen',
      steps: [
        'Tetapkan tiga tujuan mingguan yang terukur.',
        'Bagi tugas ke anggota tim dengan tenggat jelas.',
        'Adakan tinjauan 15 menit di akhir minggu.',
        'Catat satu penyimpangan dan tindakan koreksinya.',
      ],
      takeaway: 'Manajemen yang baik terlihat dari ritme, bukan dari dokumen tebal.',
    },
  },
  {
    slug: 'manajemen-pemasaran',
    order: 8,
    title: 'Manajemen Pemasaran',
    subtitle: 'Segmentasi, targeting, positioning, dan bauran pemasaran.',
    minutes: 40,
    rps: {
      course: 'Manajemen Pemasaran',
      credits: 3,
      week: 'Pertemuan 13–14',
      cpmk: 'Mahasiswa mampu menyusun rencana pemasaran sederhana dengan STP dan 4P.',
    },
    summary:
      'Pemasaran bukan sekadar promosi. Intinya adalah memahami kebutuhan segmen tertentu lalu menawarkan nilai yang lebih baik daripada alternatifnya.\n\nSTP: Segmentasi membagi pasar berdasarkan kebutuhan atau perilaku, Targeting memilih segmen yang paling sesuai kemampuan, Positioning menempatkan produk dalam pikiran pelanggan.\n\nBauran pemasaran 4P: Product (manfaat dan kualitas), Price (nilai yang ditukar), Place (saluran distribusi), Promotion (cara menyampaikan pesan). Untuk jasa, tambahkan People, Process, dan Physical evidence.\n\nUkuran penting: biaya akuisisi pelanggan (CAC), nilai pelanggan seumur hidup (LTV), dan rasio pembelian ulang. Pemasaran sehat jika LTV lebih besar dari CAC secara berkelanjutan.',
    caseStudy: {
      title: 'Kasus LearnyBee: dua segmen, dua pesan',
      body:
        'LearnyBee melayani pelajar dan pelaku UMKM dengan pesan yang berbeda. Untuk pelajar, penekanannya adalah kemudahan belajar dan pencapaian nilai. Untuk UMKM, penekanannya adalah efisiensi operasional dan peningkatan laba melalui pembukuan serta penetapan harga. Produk intinya sama, namun saluran dan bahasa komunikasinya disesuaikan.',
      lesson:
        'Satu produk dapat dilayani dengan beberapa pesan, tetapi jangan mencampur pesan dalam satu halaman.',
    },
    forStudent: {
      heading: 'Belajar untuk Pelajar/Mahasiswa',
      points: [
        'Tentukan dua segmen untuk satu produk fiktif dan tulis pesan utamanya.',
        'Buat contoh kalender konten satu minggu.',
        'Hitung CAC sederhana dari biaya iklan dibagi jumlah pelanggan baru.',
      ],
    },
    forUmkm: {
      heading: 'Terapkan di Usahamu',
      points: [
        'Pilih satu segmen prioritas bulan ini, bukan semua orang.',
        'Tulis tiga konten yang menjawab pertanyaan pelanggan.',
        'Minta ulasan pelanggan dan tampilkan secara jujur.',
      ],
    },
    exercises: [
      { prompt: 'Susun STP ringkas untuk produk makanan rumahan.', guidance: 'Maksimal tiga baris per bagian agar fokus.' },
      { prompt: 'Hitung CAC jika biaya promosi Rp600.000 menghasilkan 40 pelanggan baru.', guidance: 'CAC = biaya promosi / jumlah pelanggan baru.' },
    ],
    quiz: [
      {
        q: 'Positioning berkaitan dengan …',
        options: ['Jumlah karyawan', 'Posisi produk di benak pelanggan', 'Lokasi gudang', 'Jam operasional'],
        answer: 1,
        explanation: 'Positioning adalah persepsi yang ingin dibangun di pikiran pelanggan.',
      },
      {
        q: 'CAC adalah singkatan dari …',
        options: ['Customer Acquisition Cost', 'Cost Average Control', 'Customer Annual Contract', 'Channel Access Cost'],
        answer: 0,
        explanation: 'CAC mengukur biaya memperoleh satu pelanggan baru.',
      },
      {
        q: 'Bauran pemasaran jasa menambahkan unsur …',
        options: ['Product, Price, Place, Promotion', 'People, Process, Physical evidence', 'Plan, Profit, Person, Place', 'Segment, Target, Position, Price'],
        answer: 1,
        explanation: 'Tiga P tambahan penting karena jasa diproduksi dan dikonsumsi bersamaan.',
      },
    ],
    simulation: {
      title: 'Simulasi: kampanye 7 hari',
      steps: [
        'Pilih satu segmen dan satu pesan utama.',
        'Siapkan tiga aset konten: manfaat, bukti, dan ajakan.',
        'Sebarkan melalui dua saluran.',
        'Ukur respons harian dan hentikan konten yang tidak bekerja.',
      ],
      takeaway: 'Fokus pada satu pesan membuat pengukuran menjadi mungkin.',
    },
  },
];
