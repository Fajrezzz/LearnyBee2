export type Article = {
  slug: string;
  title: string;
  topic: string;
  readMinutes: number;
  intro: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
  checklist: string[];
};

export const MARKETING_TOPICS = [
  'Strategi Media Sosial',
  'Branding',
  'Konten Pemasaran',
  'Promosi',
  'Penjualan Online',
  'Pengembangan Usaha',
];

export const ARTICLES: Article[] = [
  {
    slug: 'strategi-media-sosial-30-hari',
    title: 'Strategi Media Sosial 30 Hari untuk UMKM',
    topic: 'Strategi Media Sosial',
    readMinutes: 7,
    intro:
      'Banyak UMKM membuka akun media sosial lalu berhenti setelah dua minggu karena tidak tahu harus mengunggah apa. Rencana 30 hari berikut membantu menjaga konsistensi tanpa menghabiskan seluruh waktu.',
    sections: [
      {
        heading: 'Tentukan satu tujuan utama',
        body:
          'Pilih satu tujuan untuk satu bulan: dikenal (jangkauan), dipercaya (interaksi), atau dijual (konversi). Tujuan yang berbeda menuntut jenis konten yang berbeda. Menetapkan satu tujuan membuat keputusan konten menjadi cepat.',
        bullets: [
          'Dikenal: konten edukasi dan cerita proses.',
          'Dipercaya: testimoni, bukti kualitas, jawaban atas keberatan.',
          'Dijual: penawaran jelas dengan satu ajakan bertindak.',
        ],
      },
      {
        heading: 'Bagi konten menjadi empat pilar',
        body:
          'Gunakan empat pilar bergiliran: edukasi, bukti sosial, cerita di balik layar, dan penawaran. Rasio umum yang mudah dijalankan adalah 2 edukasi : 1 bukti : 1 penawaran per minggu.',
      },
      {
        heading: 'Buat jadwal realistis',
        body:
          'Tiga unggahan berkualitas per minggu lebih baik daripada unggahan harian yang tidak konsisten. Sisihkan satu sesi 90 menit per minggu untuk memproduksi seluruh konten.',
        bullets: ['Senin: edukasi', 'Rabu: bukti sosial', 'Jumat: penawaran atau cerita'],
      },
      {
        heading: 'Ukur dengan tiga angka',
        body:
          'Jangan mengukur keberhasilan dari jumlah suka saja. Pantau jangkauan, jumlah pesan masuk, dan jumlah transaksi. Ketiga angka ini menunjukkan apakah konten membawa orang lebih dekat ke pembelian.',
      },
    ],
    checklist: [
      'Tetapkan satu tujuan bulan ini.',
      'Susun kalender 12 konten.',
      'Produksi konten dalam satu sesi.',
      'Catat jangkauan, pesan masuk, dan transaksi setiap minggu.',
    ],
  },
  {
    slug: 'branding-untuk-umkm',
    title: 'Branding Sederhana yang Terasa Profesional',
    topic: 'Branding',
    readMinutes: 6,
    intro:
      'Branding bukan logo mahal. Branding adalah kesan yang konsisten saat orang melihat, mendengar, dan membeli produkmu. UMKM dapat tampil profesional dengan disiplin kecil.',
    sections: [
      {
        heading: 'Satu warna, satu huruf, satu nada',
        body:
          'Pilih satu warna utama, satu jenis huruf untuk judul, dan satu gaya bahasa. Gunakan konsisten pada kemasan, unggahan, dan balasan pesan. Konsistensi membuat usaha kecil terasa lebih mapan.',
      },
      {
        heading: 'Tulis janji singkat',
        body:
          'Rumuskan dalam satu kalimat: "Kami membantu [siapa] mendapatkan [manfaat] tanpa [hambatan]." Tempelkan kalimat ini di tempat kerja dan gunakan sebagai penyaring setiap keputusan promosi.',
      },
      {
        heading: 'Tampilkan bukti, bukan klaim',
        body:
          'Klaim "terbaik" tidak dapat dibuktikan. Ganti dengan bukti: foto proses, jumlah pelanggan berulang, atau ulasan tertulis. Bukti membangun kepercayaan lebih cepat daripada kata sifat.',
      },
      {
        heading: 'Konsisten di titik sentuh',
        body:
          'Titik sentuh meliputi kemasan, label harga, balasan pesan, dan cara pengiriman. Perbaiki satu titik sentuh setiap bulan.',
      },
    ],
    checklist: [
      'Tetapkan warna, huruf, dan nada bicara.',
      'Tulis janji satu kalimat.',
      'Kumpulkan tiga bukti sosial.',
      'Perbaiki satu titik sentuh bulan ini.',
    ],
  },
  {
    slug: 'konten-pemasaran-yang-menjual',
    title: 'Membuat Konten Pemasaran yang Benar-benar Menjual',
    topic: 'Konten Pemasaran',
    readMinutes: 8,
    intro:
      'Konten yang bagus menjawab pertanyaan yang sudah ada di kepala calon pembeli. Konten yang menjual tidak selalu tentang produk, tetapi tentang masalah yang diselesaikan.',
    sections: [
      {
        heading: 'Mulai dari pertanyaan pelanggan',
        body:
          'Kumpulkan lima pertanyaan yang paling sering ditanyakan lewat pesan. Setiap pertanyaan adalah satu topik konten siap pakai. Topik berbasis pertanyaan nyata lebih relevan daripada tren yang tidak berkaitan.',
      },
      {
        heading: 'Struktur konten yang mudah diikuti',
        body:
          'Gunakan pola: masalah, penyebab, solusi praktis, dan ajakan. Pola ini mudah dikonsumsi dan mudah dipahami audiens baru.',
        bullets: [
          'Tiga detik pertama: nyatakan masalah dengan tegas.',
          'Bagian tengah: berikan satu solusi konkret.',
          'Akhir: satu ajakan yang jelas.',
        ],
      },
      {
        heading: 'Gunakan bukti asli',
        body:
          'Foto asli produk dan pelanggan selalu lebih dipercaya daripada gambar stok. Bila kualitas foto belum memadai, gunakan pencahayaan alami dan latar polos.',
      },
      {
        heading: 'Uji dan hentikan',
        body:
          'Buat dua versi untuk setiap ide dan bandingkan hasilnya. Hentikan konten yang tidak memberi respons setelah dua kali percobaan. Waktu adalah sumber daya terbatas.',
      },
    ],
    checklist: [
      'Kumpulkan lima pertanyaan pelanggan.',
      'Buat lima konten dengan pola masalah-solusi.',
      'Siapkan tiga foto produk asli.',
      'Hentikan satu jenis konten yang tidak bekerja.',
    ],
  },
  {
    slug: 'promosi-hemat-anggaran',
    title: 'Promosi Hemat Anggaran untuk Usaha Kecil',
    topic: 'Promosi',
    readMinutes: 6,
    intro:
      'Anggaran promosi terbatas bukan hambatan untuk mendapat pelanggan pertama. Yang dibutuhkan adalah prioritas dan pengukuran sederhana.',
    sections: [
      {
        heading: 'Pilih satu saluran',
        body:
          'Satu saluran yang dijalankan konsisten lebih baik daripada lima saluran yang tidak terurus. Pilih saluran tempat pelanggan benar-benar hadir.',
      },
      {
        heading: 'Manfaatkan kolaborasi',
        body:
          'Bekerja sama dengan usaha lain yang memiliki pelanggan serupa tetapi produk berbeda. Bagi hasil atau bertukar penawaran dapat menurunkan biaya akuisisi.',
      },
      {
        heading: 'Buat penawaran yang mudah dipahami',
        body:
          'Penawaran yang baik memuat satu produk, satu harga, dan satu batas waktu. Terlalu banyak pilihan membuat calon pembeli menunda keputusan.',
      },
      {
        heading: 'Hitung biaya per pelanggan',
        body:
          'Setiap kali berpromosi, catat biaya dan jumlah pelanggan baru. Angka ini menjadi dasar keputusan untuk mengulang atau menghentikan promosi.',
      },
    ],
    checklist: [
      'Pilih satu saluran utama.',
      'Hubungi satu calon mitra kolaborasi.',
      'Buat satu penawaran dengan batas waktu.',
      'Hitung biaya per pelanggan baru.',
    ],
  },
  {
    slug: 'penjualan-online-yang-dipercaya',
    title: 'Menjual Online agar Dipercaya Pembeli Baru',
    topic: 'Penjualan Online',
    readMinutes: 7,
    intro:
      'Pembeli daring tidak dapat melihat produk secara langsung. Kepercayaan dibangun dari detail kecil pada halaman produk dan kecepatan respons.',
    sections: [
      {
        heading: 'Lengkapi halaman produk',
        body:
          'Sertakan ukuran, bahan, berat, tanggal kedaluwarsa, dan cara penyimpanan. Informasi lengkap mengurangi pertanyaan berulang dan risiko komplain.',
      },
      {
        heading: 'Tampilkan kondisi apa adanya',
        body:
          'Gunakan foto asli termasuk kekurangan yang wajar. Ekspektasi yang akurat menurunkan tingkat pengembalian barang.',
      },
      {
        heading: 'Percepat respons',
        body:
          'Kecepatan membalas berpengaruh besar pada keputusan pembelian. Siapkan balasan siap pakai untuk pertanyaan yang sering muncul.',
      },
      {
        heading: 'Kelola ulasan dengan tenang',
        body:
          'Tanggapi ulasan negatif dengan solusi konkret, bukan pembelaan. Calon pembeli membaca cara penjual menangani masalah.',
      },
    ],
    checklist: [
      'Lengkapi lima halaman produk.',
      'Ambil ulang foto produk utama.',
      'Siapkan lima balasan siap pakai.',
      'Tanggapi satu ulasan dengan solusi.',
    ],
  },
  {
    slug: 'pengembangan-usaha-bertahap',
    title: 'Mengembangkan Usaha Secara Bertahap',
    topic: 'Pengembangan Usaha',
    readMinutes: 7,
    intro:
      'Pertumbuhan yang sehat bertumpu pada arus kas positif, pelanggan berulang, dan proses yang dapat diulang. Ekspansi dilakukan setelah tiga fondasi itu ada.',
    sections: [
      {
        heading: 'Pastikan arus kas stabil',
        body:
          'Hitung arus kas bulanan sebelum menambah kapasitas. Simpan cadangan satu bulan biaya operasional sebagai penyangga.',
      },
      {
        heading: 'Tumbuhkan pelanggan berulang',
        body:
          'Pelanggan berulang lebih murah dibanding pelanggan baru. Berikan alasan untuk kembali: kualitas konsisten, layanan cepat, dan komunikasi yang baik.',
      },
      {
        heading: 'Dokumentasikan proses',
        body:
          'Tulis langkah kerja untuk proses yang paling sering diulang. Dokumentasi memungkinkan delegasi tanpa menurunkan mutu.',
      },
      {
        heading: 'Uji satu perubahan pada satu waktu',
        body:
          'Ubah satu variabel lalu ukur dampaknya. Perubahan serentak membuat penyebab keberhasilan atau kegagalan tidak dapat diketahui.',
      },
    ],
    checklist: [
      'Hitung arus kas bulan ini.',
      'Tentukan program pelanggan berulang.',
      'Tulis satu standar kerja.',
      'Uji satu perubahan dan ukur hasilnya.',
    ],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}
