export type Idea = {
  slug: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  capital: number;
  margin: number;
  difficulty: 'Mudah' | 'Sedang' | 'Menantang';
  tags: string[];
  detail: {
    recipe?: string;
    ingredients: { name: string; qty: string; price: number }[];
    steps: string[];
    starting: string[];
    sellingTips: string[];
    defaults: {
      batchName: string;
      productName: string;
      productCount: number;
      laborCost: number;
      otherCost: number;
      marginPercent: number;
    };
  };
};

export const CATEGORIES = ['Makanan', 'Minuman', 'Fashion', 'Kerajinan', 'Jasa', 'Toko Online', 'Pertanian dan Perkebunan'];

export const IDEAS: Idea[] = [
  {
    slug: 'dimsum-ayam',
    name: 'Dimsum Ayam',
    category: 'Makanan',
    subcategory: 'Frozen & siap saji',
    description:
      'Dimsum ayam adalah produk makanan beku yang praktis dan disukai banyak kalangan. Cocok dijual dalam bentuk frozen maupun siap kukus, dengan margin cukup baik karena bahan baku mudah diperoleh.',
    capital: 350000,
    margin: 45,
    difficulty: 'Sedang',
    tags: ['frozen', 'rumahan', 'tahan lama'],
    detail: {
      recipe: 'Resep dasar dimsum ayam untuk 40 buah (kulit 8 cm).',
      ingredients: [
        { name: 'Daging ayam giling', qty: '500 g', price: 25000 },
        { name: 'Kulit dimsum', qty: '40 lembar', price: 8000 },
        { name: 'Tepung tapioka', qty: '50 g', price: 1000 },
        { name: 'Wortel & daun bawang', qty: '1 porsi', price: 4000 },
        { name: 'Bumbu (garam, gula, lada, saus tiram)', qty: '1 set', price: 3500 },
        { name: 'Kemasan & kantong plastik', qty: '40 pcs', price: 5000 },
        { name: 'Energi (kukus & operasional)', qty: '1 batch', price: 5000 },
      ],
      steps: [
        'Haluskan ayam giling, campur dengan tepung tapioka dan bumbu hingga rata.',
        'Masukkan wortel cincang dan daun bawang, aduk sampai kalis.',
        'Bungkus adonan dengan kulit dimsum, bentuk sesuai selera.',
        'Kukus 12–15 menit hingga matang, lalu dinginkan.',
        'Kemas dalam wadah food grade, beri label tanggal produksi.',
        'Simpan freezer hingga -18°C agar tahan lebih lama.',
      ],
      starting: [
        'Uji resep 3 kali dan catat hasil yang paling stabil.',
        'Hitung HPP per buah sebelum menentukan harga jual.',
        'Lakukan penjualan percobaan 24 buah kepada 5 pembeli pertama.',
        'Siapkan izin usaha dasar dan label kemasan.',
      ],
      sellingTips: [
        'Tawarkan paket isi 10 dengan harga bundling yang mudah diingat.',
        'Buat konten proses pengukusan agar calon pembeli yakin.',
        'Bekerja sama dengan penjual kopi atau warung sekitar untuk titip jual.',
        'Berikan varian saus agar produk mudah dibedakan dari pesaing.',
      ],
      defaults: {
        batchName: 'Dimsum Ayam (1 batch)',
        productName: 'Dimsum ayam',
        productCount: 40,
        laborCost: 30000,
        otherCost: 12000,
        marginPercent: 45,
      },
    },
  },
  {
    slug: 'es-kopi-susu-gula-aren',
    name: 'Es Kopi Susu Gula Aren',
    category: 'Minuman',
    subcategory: 'Kopi kekinian',
    description:
      'Es kopi susu gula aren adalah minuman yang mudah dibuat dengan peralatan sederhana. Kunci keberhasilannya adalah konsistensi takaran dan kecepatan penyajian.',
    capital: 750000,
    margin: 55,
    difficulty: 'Mudah',
    tags: ['kopi', 'takeaway', 'high demand'],
    detail: {
      recipe: 'Resep untuk 10 cup ukuran 220 ml.',
      ingredients: [
        { name: 'Espresso / kopi konsentrat', qty: '10 shot', price: 20000 },
        { name: 'Susu cair UHT', qty: '1,5 L', price: 28000 },
        { name: 'Gula aren cair', qty: '300 ml', price: 15000 },
        { name: 'Es batu', qty: '1,5 kg', price: 6000 },
        { name: 'Cup & tutup', qty: '10 pcs', price: 12000 },
        { name: 'Sedotan kertas', qty: '10 pcs', price: 3000 },
      ],
      steps: [
        'Siapkan kopi konsentrat dengan rasio 1:2 terhadap air.',
        'Campur susu, gula aren cair, dan kopi sesuai takaran tetap.',
        'Tambahkan es batu ke dalam cup sebelum membagi minuman.',
        'Tuang minuman, tutup, dan beri stiker label.',
        'Sajikan maksimal 30 menit setelah es dimasukkan.',
      ],
      starting: [
        'Tentukan satu resep standar dan ukur dengan gelas ukur.',
        'Hitung HPP per cup termasuk cup dan sedotan.',
        'Uji penjualan 20 cup untuk mengukur kecepatan penyajian.',
        'Siapkan pencatatan penjualan harian sejak hari pertama.',
      ],
      sellingTips: [
        'Jual paket 2 cup dengan harga khusus untuk jam istirahat.',
        'Gunakan nama varian yang mudah diingat.',
        'Minta pelanggan memberi ulasan setelah pembelian pertama.',
        'Kurangi ukuran cup alternatif agar harga tetap kompetitif.',
      ],
      defaults: {
        batchName: 'Es Kopi Susu Gula Aren (10 cup)',
        productName: 'Es kopi susu',
        productCount: 10,
        laborCost: 25000,
        otherCost: 8000,
        marginPercent: 55,
      },
    },
  },
  {
    slug: 'ayam-geprek',
    name: 'Ayam Geprek Sambal Bawang',
    category: 'Makanan',
    subcategory: 'Warung makan',
    description:
      'Ayam geprek menyajikan ayam krispi yang digeprek bersama sambal. Modal awal terkendali dan permintaan stabil pada jam makan.',
    capital: 1200000,
    margin: 40,
    difficulty: 'Sedang',
    tags: ['warung', 'makan siang', 'pedas'],
    detail: {
      ingredients: [
        { name: 'Ayam potong', qty: '20 potong', price: 120000 },
        { name: 'Tepung bumbu', qty: '2 kg', price: 30000 },
        { name: 'Cabai rawit & bawang', qty: '1,5 kg', price: 45000 },
        { name: 'Minyak goreng', qty: '3 L', price: 48000 },
        { name: 'Nasi & lalapan', qty: '20 porsi', price: 40000 },
        { name: 'Kemasan', qty: '20 set', price: 20000 },
      ],
      steps: [
        'Marinasi ayam dengan bumbu selama minimal 30 menit.',
        'Balur dengan tepung basah lalu tepung kering.',
        'Goreng hingga keemasan dan renyah.',
        'Ulek sambal bawang sesuai pesanan.',
        'Sajikan dengan nasi hangat dan lalapan segar.',
      ],
      starting: [
        'Uji porsi dan harga jual agar kompetitif di lingkungan sekitar.',
        'Hitung kebutuhan bahan harian berdasarkan target porsi.',
        'Atur alur pesanan agar pelanggan tidak menunggu terlalu lama.',
        'Catat pengeluaran bahan setiap hari.',
      ],
      sellingTips: [
        'Buat level pedas jelas agar pelanggan percaya diri memesan.',
        'Tawarkan paket hemat untuk pelajar sekitar.',
        'Gunakan foto asli produk untuk materi promosi.',
        'Jaga konsistensi rasa setiap hari, bukan hanya saat ramai.',
      ],
      defaults: {
        batchName: 'Ayam Geprek (20 porsi)',
        productName: 'Ayam geprek',
        productCount: 20,
        laborCost: 80000,
        otherCost: 35000,
        marginPercent: 40,
      },
    },
  },
  {
    slug: 'kaos-custom-sablon',
    name: 'Kaos Custom Sablon',
    category: 'Fashion',
    subcategory: 'Custom apparel',
    description:
      'Layanan kaos custom untuk komunitas, sekolah, dan acara. Nilai utamanya adalah kemudahan pemesanan dan ketepatan waktu.',
    capital: 900000,
    margin: 35,
    difficulty: 'Sedang',
    tags: ['custom', 'komunitas', 'pre-order'],
    detail: {
      ingredients: [
        { name: 'Kaos katun combed', qty: '20 pcs', price: 700000 },
        { name: 'Tinta sablon & emulsi', qty: '1 set', price: 120000 },
        { name: 'Kertas transfer / film', qty: '20 lembar', price: 60000 },
        { name: 'Packing', qty: '20 pcs', price: 20000 },
      ],
      steps: [
        'Terima desain dan pastikan resolusi memadai.',
        'Buat mockup untuk persetujuan pelanggan.',
        'Cetak sesuai jumlah pesanan dan periksa hasil.',
        'Beri label harga dan packing rapi.',
        'Kirim dengan resi dan dokumentasi kondisi barang.',
      ],
      starting: [
        'Buat tiga contoh kaos untuk portofolio.',
        'Tetapkan waktu produksi realistis.',
        'Hitung HPP per kaos termasuk biaya desain.',
        'Gunakan sistem uang muka untuk pesanan custom.',
      ],
      sellingTips: [
        'Tawarkan paket komunitas dengan harga bertingkat.',
        'Tampilkan testimoni foto pelanggan.',
        'Sediakan opsi desain cepat untuk pesanan mendesak.',
        'Beri garansi cetak ulang bila hasil tidak sesuai kesepakatan.',
      ],
      defaults: {
        batchName: 'Kaos Custom (20 pcs)',
        productName: 'Kaos custom',
        productCount: 20,
        laborCost: 150000,
        otherCost: 40000,
        marginPercent: 35,
      },
    },
  },
  {
    slug: 'lilin-aromatik',
    name: 'Lilin Aromatik Handmade',
    category: 'Kerajinan',
    subcategory: 'Home decor',
    description:
      'Lilin aromatik dengan wadah kaca cocok untuk hadiah. Diferensiasi datang dari aroma unik dan kemasan menarik.',
    capital: 600000,
    margin: 50,
    difficulty: 'Mudah',
    tags: ['handmade', 'gift', 'premium'],
    detail: {
      ingredients: [
        { name: 'Soy wax', qty: '1 kg', price: 120000 },
        { name: 'Essential oil', qty: '100 ml', price: 150000 },
        { name: 'Wadah kaca', qty: '12 pcs', price: 90000 },
        { name: 'Sumbu katun', qty: '12 pcs', price: 20000 },
        { name: 'Label & packaging', qty: '12 set', price: 40000 },
      ],
      steps: [
        'Lelehkan soy wax pada suhu rendah.',
        'Tambahkan essential oil dan aduk merata.',
        'Tuang ke wadah dengan sumbu terpasang.',
        'Diamkan 24 jam hingga memadat sempurna.',
        'Beri label aroma dan waktu pembakaran.',
      ],
      starting: [
        'Uji tiga aroma dan catat respons calon pelanggan.',
        'Hitung HPP per unit termasuk kemasan hadiah.',
        'Buat foto produk dengan latar sederhana.',
        'Cantumkan petunjuk penggunaan yang aman.',
      ],
      sellingTips: [
        'Jual bundle hadiah pada momen perayaan.',
        'Kolaborasikan dengan coffee shop untuk display.',
        'Tawarkan paket korporat dengan logo.',
        'Gunakan bahasa manfaat, bukan sekadar daftar bahan.',
      ],
      defaults: {
        batchName: 'Lilin Aromatik (12 pcs)',
        productName: 'Lilin aromatik',
        productCount: 12,
        laborCost: 60000,
        otherCost: 30000,
        marginPercent: 50,
      },
    },
  },
  {
    slug: 'jasa-desain-sosmed',
    name: 'Jasa Desain Konten Media Sosial',
    category: 'Jasa',
    subcategory: 'Kreatif digital',
    description:
      'Layanan desain konten bulanan untuk UMKM yang tidak punya tim kreatif internal. Pendapatan berulang karena sifatnya berlangganan.',
    capital: 300000,
    margin: 70,
    difficulty: 'Mudah',
    tags: ['digital', 'langganan', 'kreatif'],
    detail: {
      ingredients: [
        { name: 'Berlangganan alat desain', qty: '1 bulan', price: 100000 },
        { name: 'Aset stok legal', qty: '1 set', price: 50000 },
        { name: 'Kuota internet', qty: '1 bulan', price: 80000 },
      ],
      steps: [
        'Lakukan sesi brief dengan pemilik usaha.',
        'Susun moodboard dan kalender konten.',
        'Produksi desain sesuai kesepakatan jumlah.',
        'Kirim melalui folder berbagi dan terima revisi terbatas.',
        'Serahkan paket final beserta panduan penggunaan.',
      ],
      starting: [
        'Tentukan paket: 12 desain/bulan dengan dua kali revisi.',
        'Buat portofolio dari tiga proyek contoh.',
        'Susun kontrak ringkas berisi ruang lingkup dan tenggat.',
        'Gunakan faktur sederhana untuk setiap pembayaran.',
      ],
      sellingTips: [
        'Tawarkan harga uji coba satu bulan.',
        'Ukur hasil klien dengan metrik sederhana.',
        'Minta izin menampilkan karya sebagai portofolio.',
        'Buat proses komunikasi yang jelas agar revisi tidak melebar.',
      ],
      defaults: {
        batchName: 'Paket Konten Bulanan',
        productName: 'Paket desain konten',
        productCount: 1,
        laborCost: 150000,
        otherCost: 50000,
        marginPercent: 70,
      },
    },
  },
  {
    slug: 'toko-online-produk-lokal',
    name: 'Toko Online Produk Lokal',
    category: 'Toko Online',
    subcategory: 'Reseller & kurasi',
    description:
      'Toko daring yang mengurasi produk lokal bernilai cerita, seperti keripik dan kopi. Fokus pada kualitas foto produk dan kecepatan pengiriman.',
    capital: 800000,
    margin: 30,
    difficulty: 'Sedang',
    tags: ['marketplace', 'kurasi', 'lokal'],
    detail: {
      ingredients: [
        { name: 'Stok produk kurasi', qty: '30 pcs', price: 500000 },
        { name: 'Bubble wrap & kardus', qty: '30 set', price: 120000 },
        { name: 'Biaya promosi awal', qty: '1 paket', price: 100000 },
        { name: 'Cetak label & stiker', qty: '1 set', price: 30000 },
      ],
      steps: [
        'Pilih pemasok dengan konsistensi mutu.',
        'Ambil foto produk sendiri dengan pencahayaan alami.',
        'Tulis deskripsi produk yang jujur dan informatif.',
        'Atur stok dan proses packing standar.',
        'Kirim harian agar ulasan pelanggan tetap baik.',
      ],
      starting: [
        'Mulai dengan 5 produk terlaris, bukan 50 produk.',
        'Hitung HPP termasuk ongkos kemasan.',
        'Tentukan kebijakan retur yang jelas.',
        'Catat semua transaksi di pembukuan LearnyBee.',
      ],
      sellingTips: [
        'Buat konten unboxing sederhana.',
        'Gunakan bundling untuk menaikkan nilai transaksi.',
        'Balas pertanyaan calon pembeli dalam hitungan menit.',
        'Kumpulkan ulasan tertulis dengan foto.',
      ],
      defaults: {
        batchName: 'Paket Kirim 30 pesanan',
        productName: 'Produk kurasi',
        productCount: 30,
        laborCost: 120000,
        otherCost: 80000,
        marginPercent: 30,
      },
    },
  },
  {
    slug: 'hidroponik-sayur',
    name: 'Sayur Hidroponik',
    category: 'Pertanian dan Perkebunan',
    subcategory: 'Sayuran daun',
    description:
      'Budidaya sayuran daun dengan sistem hidroponik sederhana untuk pasar rumah tangga dan restoran kecil.',
    capital: 1500000,
    margin: 45,
    difficulty: 'Menantang',
    tags: ['pertanian', 'segar', 'langganan'],
    detail: {
      ingredients: [
        { name: 'Benih selada & kangkung', qty: '2 pak', price: 30000 },
        { name: 'Nutrisi AB mix', qty: '1 set', price: 90000 },
        { name: 'Rockwool / media tanam', qty: '1 blok', price: 45000 },
        { name: 'Instalasi pipa & netpot', qty: '1 set', price: 380000 },
        { name: 'Listrik pompa', qty: '1 bulan', price: 40000 },
        { name: 'Kemasan sayur', qty: '50 pack', price: 35000 },
      ],
      steps: [
        'Semai benih di rockwool sampai muncul 2–3 daun.',
        'Pindahkan ke netpot dan instalasi hidroponik.',
        'Atur pH 5,5–6,5 dan ppm sesuai fase pertumbuhan.',
        'Panen pada usia 30–40 hari tergantung varietas.',
        'Kemas dengan suhu terkontrol dan kirim segera.',
      ],
      starting: [
        'Mulai dari 100 lubang tanam, bukan kapasitas penuh.',
        'Catat pH, ppm, dan hasil panen setiap siklus.',
        'Cari tiga pembeli langganan sebelum menambah kapasitas.',
        'Hitung penyusutan instalasi dalam HPP.',
      ],
      sellingTips: [
        'Tawarkan paket langganan mingguan.',
        'Jual kesegaran dengan panen sesuai pesanan.',
        'Dokumentasikan proses bebas pestisida secara jujur.',
        'Buat konten edukasi singkat tentang hidroponik.',
      ],
      defaults: {
        batchName: 'Panen Hidroponik (30 pack)',
        productName: 'Sayur hidroponik',
        productCount: 30,
        laborCost: 100000,
        otherCost: 45000,
        marginPercent: 45,
      },
    },
  },
  {
    slug: 'katering-sehat',
    name: 'Katering Makanan Sehat',
    category: 'Makanan',
    subcategory: 'Katering harian',
    description:
      'Katering harian dengan menu bergizi seimbang untuk pekerja kantor. Model langganan memberi kepastian pendapatan.',
    capital: 1000000,
    margin: 38,
    difficulty: 'Menantang',
    tags: ['katering', 'sehat', 'langganan'],
    detail: {
      ingredients: [
        { name: 'Bahan protein', qty: '25 porsi', price: 250000 },
        { name: 'Sayur & buah', qty: '25 porsi', price: 120000 },
        { name: 'Karbohidrat', qty: '25 porsi', price: 90000 },
        { name: 'Kemasan food grade', qty: '25 set', price: 60000 },
        { name: 'Gas & operasional', qty: '3 hari', price: 45000 },
      ],
      steps: [
        'Susun menu mingguan dengan gizi seimbang.',
        'Hitung porsi dan biaya per porsi secara ketat.',
        'Masak dalam batch dan jaga suhu penyimpanan.',
        'Kemas per porsi dengan label tanggal.',
        'Antar sesuai jadwal yang disepakati.',
      ],
      starting: [
        'Uji satu menu untuk 10 pelanggan.',
        'Buat jadwal produksi dan pengiriman realistis.',
        'Hitung biaya distribusi dalam HPP.',
        'Minta uang muka langganan mingguan.',
      ],
      sellingTips: [
        'Tawarkan menu percobaan satu minggu.',
        'Tampilkan informasi kalori sederhana.',
        'Buat sistem pemesanan mingguan yang mudah.',
        'Kumpulkan umpan balik rasa setiap minggu.',
      ],
      defaults: {
        batchName: 'Katering Sehat (25 porsi)',
        productName: 'Porsi katering',
        productCount: 25,
        laborCost: 180000,
        otherCost: 60000,
        marginPercent: 38,
      },
    },
  },
  {
    slug: 'sabun-organik',
    name: 'Sabun Organik Rumahan',
    category: 'Kerajinan',
    subcategory: 'Perawatan tubuh',
    description:
      'Sabun organik berbahan minyak kelapa dan essential oil. Cocok untuk hadiah dan paket perawatan diri.',
    capital: 550000,
    margin: 48,
    difficulty: 'Menantang',
    tags: ['handmade', 'perawatan diri', 'gift'],
    detail: {
      ingredients: [
        { name: 'Minyak kelapa', qty: '1 L', price: 45000 },
        { name: 'NaOH food grade', qty: '250 g', price: 25000 },
        { name: 'Essential oil', qty: '60 ml', price: 90000 },
        { name: 'Cetakan & kemasan', qty: '20 set', price: 70000 },
        { name: 'Label & stiker', qty: '20 set', price: 30000 },
      ],
      steps: [
        'Timbang bahan dengan tepat sesuai resep.',
        'Campur NaOH ke air dengan hati-hati (selalu NaOH ke air).',
        'Aduk hingga trace lalu tambahkan essential oil.',
        'Tuang ke cetakan dan diamkan 24–48 jam.',
        'Curing 4–6 minggu sebelum dijual.',
      ],
      starting: [
        'Pelajari keselamatan kerja dengan NaOH.',
        'Uji tiga varian aroma dan catat respons.',
        'Sertakan tanggal produksi dan masa curing.',
        'Hitung HPP termasuk kemasan hadiah.',
      ],
      sellingTips: [
        'Tekankan proses handmade dan bahan alami.',
        'Buat paket hadiah dengan kartu ucapan.',
        'Edukasi pelanggan tentang cara penyimpanan sabun.',
        'Hindari klaim medis yang tidak dapat dibuktikan.',
      ],
      defaults: {
        batchName: 'Sabun Organik (20 pcs)',
        productName: 'Sabun organik',
        productCount: 20,
        laborCost: 80000,
        otherCost: 35000,
        marginPercent: 48,
      },
    },
  },
  {
    slug: 'les-privat-online',
    name: 'Les Privat Online',
    category: 'Jasa',
    subcategory: 'Pendidikan',
    description:
      'Layanan les privat daring untuk mata pelajaran sekolah. Modal rendah karena seluruh proses berjalan daring.',
    capital: 200000,
    margin: 65,
    difficulty: 'Mudah',
    tags: ['pendidikan', 'daring', 'fleksibel'],
    detail: {
      ingredients: [
        { name: 'Kuota internet', qty: '1 bulan', price: 100000 },
        { name: 'Alat tulis digital', qty: '1 bulan', price: 50000 },
        { name: 'Materi & latihan', qty: '1 paket', price: 30000 },
      ],
      steps: [
        'Tentukan mata pelajaran dan jenjang yang dikuasai.',
        'Susun silabus singkat per pertemuan.',
        'Siapkan latihan soal bertingkat.',
        'Gunakan papan tulis digital agar penjelasan jelas.',
        'Berikan ringkasan dan tugas setiap sesi.',
      ],
      starting: [
        'Mulai dari 3 murid dengan jadwal tetap.',
        'Tetapkan kebijakan pembatalan yang jelas.',
        'Kumpulkan testimoni orang tua.',
        'Catat sesi dan pembayaran secara disiplin.',
      ],
      sellingTips: [
        'Tawarkan sesi percobaan berdurasi pendek.',
        'Buat laporan kemajuan bulanan untuk orang tua.',
        'Kolaborasikan dengan komunitas belajar sekitar.',
        'Jaga konsistensi kualitas setiap sesi.',
      ],
      defaults: {
        batchName: 'Paket Les 8 Sesi',
        productName: 'Sesi les privat',
        productCount: 8,
        laborCost: 0,
        otherCost: 30000,
        marginPercent: 65,
      },
    },
  },
];

export function getIdea(slug: string) {
  return IDEAS.find((i) => i.slug === slug);
}

export function ideasByCategory(category: string) {
  if (!category || category === 'Semua') return IDEAS;
  return IDEAS.filter((i) => i.category === category);
}
