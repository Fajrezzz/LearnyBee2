import type { Metadata } from 'next';
import { FileText } from 'lucide-react';
import { PublicShell, PageHeader } from '@/components/PublicShell';
import { PublicDoc, type DocSection } from '@/components/PublicDoc';
import { Pill } from '@/components/ui/Badges';
import { SITE } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Syarat Penggunaan', description: 'Ketentuan penggunaan platform LearnyBee: akun, mode akses, konten, batasan layanan AI, dan tanggung jawab pengguna.', path: '/terms' });

const SECTIONS: DocSection[] = [
  {
    heading: 'Penerimaan ketentuan',
    paragraphs: [
      'Dengan membuat akun atau menggunakan LearnyBee, kamu menyetujui ketentuan pada halaman ini. Bila tidak setuju, mohon tidak menggunakan layanan. Ketentuan berlaku untuk semua pengguna, baik mode Pelajar/Mahasiswa maupun UMKM.',
    ],
  },
  {
    heading: 'Akun dan keamanan',
    list: [
      'Satu akun digunakan oleh satu orang. Kamu bertanggung jawab menjaga kerahasiaan kata sandi.',
      'Data yang kamu isi pada formulir pendaftaran harus benar; jangan menggunakan nama orang lain tanpa izin.',
      'Kami dapat menonaktifkan akun yang terbukti menyalahgunakan layanan, misalnya menyebarkan konten ilegal atau mencoba mengakses data pengguna lain.',
    ],
  },
  {
    heading: 'Mode akses dan pembatasan data',
    paragraphs: [
      'LearnyBee memiliki dua mode: Pelajar/Mahasiswa dan UMKM. Setiap kali masuk, kamu akan diminta memilih atau mengonfirmasi mode. Perpindahan mode hanya dapat dilakukan melalui halaman Pengaturan dengan dialog konfirmasi.',
      'Pembatasan tidak hanya berlaku pada tampilan menu. Permintaan ke halaman mode lain akan dialihkan oleh server, dan kebijakan Row Level Security pada basis data mencegah akses silang data.',
    ],
  },
  {
    heading: 'Konten pembelajaran',
    paragraphs: [
      'Materi, kuis, try out, dan modul Business Academy disusun untuk tujuan pembelajaran. Kami berupaya menjaga ketepatan isi, namun tidak menjamin materi bebas dari kesalahan. Bila menemukan kesalahan, laporkan melalui halaman Kontak.',
      'Soal Try Out dibuat orisinal untuk latihan. Hasil try out bukan prediksi nilai UTBK dan tidak memiliki hubungan resmi dengan penyelenggara UTBK/SNBT.',
    ],
  },
  {
    heading: 'Layanan AI dan keterbatasannya',
    list: [
      'Fitur Tutor AI Bee dan Ringkas Materi membutuhkan kunci API model bahasa yang dikonfigurasi administrator di sisi server.',
      'Bila kunci API belum tersedia, aplikasi menampilkan mode panduan atau ringkasan ekstraktif dan menyatakan keterbatasan itu secara terbuka. LearnyBee tidak menampilkan jawaban AI palsu.',
      'Jawaban AI dapat mengandung kesalahan. Selalu verifikasi informasi penting dengan sumber belajar resmi.',
      'Jangan mengirim data pribadi sensitif (nomor identitas, data keuangan lengkap, atau informasi kesehatan) ke fitur AI.',
    ],
  },
  {
    heading: 'Data usaha dan tanggung jawab',
    paragraphs: [
      'Pembukuan, kalkulator HPP, dan ide bisnis di LearnyBee adalah alat bantu, bukan nasihat keuangan, pajak, atau hukum. Keputusan usaha dan kepatuhan terhadap kewajiban perpajakan tetap menjadi tanggung jawabmu. Konsultasikan dengan akuntan atau konsultan bila diperlukan.',
    ],
  },
  {
    heading: 'Kekayaan intelektual',
    paragraphs: [
      'Merek, logo, maskot lebah LearnyBee, tata letak antarmuka, dan materi asli merupakan kekayaan intelektual LearnyBee. Kamu tidak boleh menyalin atau menjualnya ulang tanpa izin tertulis. Ketentuan lebih rinci tersedia pada halaman Hak Cipta & HKI.',
    ],
  },
  {
    heading: 'Batasan tanggung jawab',
    paragraphs: [
      'Layanan disediakan "sebagaimana adanya". Kami tidak menjamin layanan selalu bebas gangguan. Sejauh diizinkan hukum, kami tidak bertanggung jawab atas kerugian tidak langsung yang timbul dari penggunaan layanan, termasuk kehilangan data akibat gangguan perangkat atau koneksi pengguna.',
    ],
  },
  {
    heading: 'Perubahan dan hukum yang berlaku',
    paragraphs: [
      `Ketentuan dapat diperbarui sewaktu-waktu dan perubahan penting akan dicantumkan pada halaman ini. Ketentuan ini tunduk pada hukum yang berlaku di Republik Indonesia. Pertanyaan dapat dikirim ke ${SITE.email}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <PublicShell>
      <PageHeader
        eyebrow={
          <Pill tone="lavender">
            <FileText className="h-3.5 w-3.5" aria-hidden /> Syarat Penggunaan
          </Pill>
        }
        title="Aturan penggunaan LearnyBee"
        description="Ketentuan ini mengatur akun, batas akses antar-mode, penggunaan konten, dan tanggung jawab saat memakai fitur belajar maupun fitur usaha."
      />
      <PublicDoc sections={SECTIONS} />
    </PublicShell>
  );
}
