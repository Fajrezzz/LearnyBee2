import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import { PublicShell, PageHeader } from '@/components/PublicShell';
import { PublicDoc, type DocSection } from '@/components/PublicDoc';
import { Pill } from '@/components/ui/Badges';
import { SITE } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Kebijakan Privasi', description: 'Bagaimana LearnyBee mengumpulkan, memakai, menyimpan, dan melindungi data pengguna, termasuk data belajar dan pembukuan UMKM.', path: '/privacy' });

const SECTIONS: DocSection[] = [
  {
    heading: 'Data yang kami kumpulkan',
    paragraphs: [
      'LearnyBee hanya mengumpulkan data yang diperlukan untuk menjalankan fitur yang kamu gunakan. Kami tidak menjual data pengguna kepada pihak ketiga.',
    ],
    list: [
      'Data akun: nama lengkap, alamat email, dan kata sandi terenkripsi (dikelola oleh Supabase Auth — kata sandi tidak pernah kami lihat dalam bentuk asli).',
      'Data profil: jenjang pendidikan, target belajar mingguan, target skor UTBK, nama dan jenis usaha.',
      'Data belajar: progres materi, riwayat kuis, sesi fokus, skor mini game, hasil try out, dan progres Business Academy.',
      'Data usaha: catatan pembukuan, perhitungan HPP, dan ide bisnis yang kamu simpan sebagai favorit.',
      'Data komunikasi: isi pesan yang kamu kirim melalui formulir Kontak beserta nama dan email.',
    ],
  },
  {
    heading: 'Dasar dan tujuan pemrosesan',
    paragraphs: [
      'Data diproses untuk menyediakan layanan yang kamu minta (menyimpan progres dan menampilkan analisis), menjaga keamanan akun, serta meningkatkan kualitas materi. Kami tidak memakai datamu untuk iklan pihak ketiga.',
      'Beberapa fitur AI mengirim teks yang kamu masukkan ke penyedia model bahasa melalui server LearnyBee. Teks tersebut dipakai hanya untuk menghasilkan ringkasan atau jawaban, dan kunci API tidak pernah dikirim ke peramban.',
    ],
  },
  {
    heading: 'Penyimpanan dan keamanan',
    paragraphs: [
      'Data disimpan pada basis data PostgreSQL yang dikelola Supabase dengan Row Level Security. Setiap baris data dikaitkan dengan identitas pengguna sehingga kueri dari akun lain tidak dapat membacanya, bahkan bila kueri dibuat langsung ke API basis data.',
      'Koneksi menggunakan HTTPS. Kunci layanan sensitif hanya disimpan sebagai variabel lingkungan di sisi server. Meskipun demikian, tidak ada sistem yang 100% bebas risiko; kami akan memberi tahu pengguna bila terjadi insiden yang berdampak pada data pribadi.',
    ],
  },
  {
    heading: 'Berbagi data dengan pihak ketiga',
    list: [
      'Supabase — autentikasi dan basis data.',
      'Vercel — hosting aplikasi.',
      'Penyedia model bahasa (opsional) — hanya bila administrator mengaktifkan kunci API; teks yang dikirim dibatasi pada permintaan fitur AI.',
      'Kami tidak menampilkan data pribadi pada halaman publik maupun halaman preview.',
    ],
  },
  {
    heading: 'Masa penyimpanan dan penghapusan',
    paragraphs: [
      'Data disimpan selama akun aktif. Kamu dapat meminta penghapusan akun beserta data terkait melalui halaman Kontak dengan menyebutkan email terdaftar. Permintaan diproses dalam 14 hari kerja.',
      'Beberapa catatan agregat tanpa identitas dapat disimpan lebih lama untuk keperluan statistik penggunaan platform.',
    ],
  },
  {
    heading: 'Hak pengguna',
    list: [
      'Mengakses dan memperbarui data profil langsung dari halaman Pengaturan.',
      'Meminta salinan data belajar atau pembukuan yang tersimpan.',
      'Meminta koreksi atau penghapusan data tertentu.',
      'Menarik persetujuan penggunaan fitur AI dengan berhenti memakai fitur tersebut.',
    ],
  },
  {
    heading: 'Anak di bawah umur',
    paragraphs: [
      'LearnyBee menyediakan materi untuk jenjang SD. Pengguna di bawah 13 tahun sebaiknya mendaftar dengan pendampingan orang tua atau wali. Kami tidak dengan sengaja mengumpulkan data anak tanpa sepengetahuan wali.',
    ],
  },
  {
    heading: 'Perubahan kebijakan dan kontak',
    paragraphs: [
      `Kebijakan ini dapat diperbarui bila ada fitur atau kewajiban hukum baru. Perubahan penting akan diumumkan di halaman ini beserta tanggal pembaruan. Pertanyaan mengenai privasi dapat dikirim ke ${SITE.email}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <PublicShell>
      <PageHeader
        eyebrow={
          <Pill tone="lavender">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> Kebijakan Privasi
          </Pill>
        }
        title="Bagaimana kami menjaga datamu"
        description="Dokumen ini menjelaskan data apa yang dikumpulkan LearnyBee, untuk apa dipakai, siapa yang dapat mengaksesnya, dan bagaimana kamu dapat mengendalikannya."
      />
      <PublicDoc sections={SECTIONS} />
    </PublicShell>
  );
}
