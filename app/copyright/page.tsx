import type { Metadata } from 'next';
import { Copyright, Image as ImageIcon, Mail, ScrollText } from 'lucide-react';
import { PublicShell, PageHeader } from '@/components/PublicShell';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { SITE } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Hak Cipta & HKI', description: 'Informasi kepemilikan hak cipta LearnyBee: merek, maskot, materi kurikulum, kode aplikasi, serta izin penggunaan dan pelaporan pelanggaran.', path: '/copyright' });

const OWNED = [
  { title: 'Merek dan identitas', text: 'Nama “LearnyBee”, slogan “From learning to doing.”, logotype, palet warna, dan maskot lebah.' },
  { title: 'Materi kurikulum', text: 'Uraian materi SD hingga UTBK, 11 bab Business Academy, bank soal kuis, dan paket Try Out original.' },
  { title: 'Konten bisnis', text: 'Ide bisnis beserta resep dan rincian bahan, artikel tips pemasaran, serta template perhitungan HPP.' },
  { title: 'Kode dan antarmuka', text: 'Kode sumber aplikasi, komponen antarmuka, dan tata letak halaman yang dikembangkan khusus untuk LearnyBee.' },
];

export default function CopyrightPage() {
  return (
    <PublicShell>
      <PageHeader
        eyebrow={
          <Pill tone="lavender">
            <Copyright className="h-3.5 w-3.5" aria-hidden /> Hak Cipta &amp; HKI
          </Pill>
        }
        title="Kepemilikan dan penggunaan karya"
        description="Halaman ini menjelaskan aset mana yang dilindungi, apa yang boleh kamu lakukan, dan bagaimana melaporkan penggunaan tanpa izin."
      />

      <section className="container-page space-y-5 py-10 sm:py-14">
        <div className="grid gap-3 sm:grid-cols-2">
          {OWNED.map(({ title, text }) => (
            <Card key={title} className="card-pad">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-lavender text-purple">
                <ScrollText className="h-4 w-4" aria-hidden />
              </div>
              <h2 className="mt-3 font-sans text-sm font-bold text-purple-deep">{title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-ink/70">{text}</p>
            </Card>
          ))}
        </div>

        <Card className="card-pad">
          <h2 className="font-serif text-lg font-semibold text-purple-deep">Yang diperbolehkan</h2>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink/80">
            <li>· Membaca dan mempelajari materi untuk keperluan pribadi.</li>
            <li>· Mengunduh PDF Try Out yang dihasilkan akunmu sendiri untuk latihan pribadi.</li>
            <li>· Mengutip potongan singkat materi dengan mencantumkan sumber “LearnyBee” beserta tautan halaman asal.</li>
            <li>· Menggunakan materi di kelas atau pelatihan nonkomersial dengan menyebutkan sumber dan tanpa mengubah isi.</li>
          </ul>
        </Card>

        <Card className="card-pad">
          <h2 className="font-serif text-lg font-semibold text-purple-deep">Yang tidak diperbolehkan</h2>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink/80">
            <li>· Menyalin seluruh atau sebagian besar materi untuk dijual kembali atau dimasukkan ke produk berbayar lain.</li>
            <li>· Menggunakan maskot, logo, atau nama LearnyBee untuk produk, kelas, atau akun yang tidak resmi.</li>
            <li>· Menghapus atribusi sumber saat mengutip materi.</li>
            <li>· Mengambil data pengguna lain atau menyalin isi basis data melalui API.</li>
          </ul>
        </Card>

        <Card className="card-pad border-purple/20 bg-lavender/30">
          <h2 className="flex items-center gap-1.5 font-serif text-lg font-semibold text-purple-deep">
            <ImageIcon className="h-4 w-4 text-purple" aria-hidden /> Foto dan aset pihak ketiga
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            Foto profil pendiri pada halaman Profil Pendiri disediakan oleh masing-masing pendiri untuk keperluan profil resmi LearnyBee. Ikon
            antarmuka menggunakan pustaka ikon sumber terbuka (Lucide) sesuai lisensi ISC. Fon menggunakan Fraunces dan Plus Jakarta Sans melalui
            distribusi Fontsource dengan lisensi SIL Open Font License.
          </p>
        </Card>

        <Card className="card-pad">
          <h2 className="font-serif text-lg font-semibold text-purple-deep">Pelaporan pelanggaran</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            Bila kamu menemukan penggunaan aset LearnyBee tanpa izin atau menduga adanya pelanggaran hak cipta, kirim laporan berisi tautan bukti,
            tanggal penemuan, dan identitas pelapor ke alamat email resmi. Laporan akan ditinjau dalam 7 hari kerja dan ditindaklanjuti sesuai
            ketentuan hukum yang berlaku di Indonesia.
          </p>
          <a href={`mailto:${SITE.email}`} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-purple hover:underline">
            <Mail className="h-3.5 w-3.5" aria-hidden /> {SITE.email}
          </a>
        </Card>

        <p className="text-center text-[0.68rem] text-ink/50">
          © {new Date().getFullYear()} LearnyBee. Seluruh hak dilindungi. Dokumen ini bukan pengganti pendaftaran merek resmi; pendaftaran merek
          dilakukan melalui Direktorat Jenderal Kekayaan Intelektual.
        </p>
      </section>
    </PublicShell>
  );
}
