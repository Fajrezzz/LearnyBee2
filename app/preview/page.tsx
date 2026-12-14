import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Eye, GraduationCap, LayoutDashboard, Store } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { getSessionUser } from '@/lib/supabase/server';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Preview Publik', description: 'Lihat contoh tampilan dashboard pelajar, dashboard UMKM, Business Academy, dan profil perusahaan tanpa membuat akun.', path: '/preview' });

const PREVIEWS = [
  {
    href: '/preview/student',
    title: 'Dashboard Pelajar / Mahasiswa',
    description: 'Contoh tampilan dashboard dengan statistik belajar, kalender konsistensi, grafik aktivitas, dan kartu fitur.',
    icon: LayoutDashboard,
    tone: 'from-lavender/70 to-white',
  },
  {
    href: '/preview/umkm',
    title: 'Dashboard UMKM',
    description: 'Contoh tampilan ringkasan pembukuan, grafik pemasukan-pengeluaran, dan perhitungan HPP.',
    icon: Store,
    tone: 'from-honey/30 to-white',
  },
  {
    href: '/preview/business-academy',
    title: 'Business Academy',
    description: 'Contoh tampilan satu bab: ringkasan, studi kasus, kuis interaktif, dan simulasi.',
    icon: GraduationCap,
    tone: 'from-lavender/50 to-white',
  },
  {
    href: '/preview/company-profile',
    title: 'Profil Perusahaan',
    description: 'Ringkasan profil LearnyBee, nilai perusahaan, dan struktur organisasi lima pendiri.',
    icon: Eye,
    tone: 'from-cream to-white',
  },
];

export default async function PreviewIndex() {
  const { user } = await getSessionUser();
  return (
    <>
      <SiteHeader signedIn={Boolean(user)} />
      <main className="container-page py-10 sm:py-14">
        <Pill tone="honey">Preview Publik</Pill>
        <h1 className="mt-3 h-serif-lg">Lihat isi platform sebelum membuat akun</h1>
        <p className="lead mt-2 max-w-2xl">
          Empat halaman contoh menampilkan antarmuka LearnyBee dengan data contoh yang diberi label <strong>Contoh Tampilan</strong>. Tidak ada data
          pengguna yang ditampilkan di sini, dan tidak ada tombol yang berpura-pura menyimpan data.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {PREVIEWS.map(({ href, title, description, icon: Icon, tone }) => (
            <Card key={href} className={`card-pad bg-gradient-to-br ${tone}`}>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-purple shadow-sm">
                <Icon className="h-4 w-4" aria-hidden />
              </div>
              <h2 className="mt-3 font-serif text-lg font-semibold text-purple-deep">{title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">{description}</p>
              <Link href={href} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-purple hover:underline">
                Buka preview <ArrowRight className="h-3 w-3 flip" aria-hidden />
              </Link>
            </Card>
          ))}
        </div>

        <Card className="card-pad mt-5 border-dashed">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Apa yang tidak ditampilkan di preview?</h2>
          <ul className="mt-2 space-y-1 text-xs leading-relaxed text-ink/70">
            <li>· Data belajar, kuis, atau pembukuan milik pengguna lain.</li>
            <li>· Fitur yang membutuhkan penyimpanan data (try out, planner, pembukuan) dalam bentuk yang dapat disimpan.</li>
            <li>· Jawaban AI yang dihasilkan tanpa kunci API; preview menjelaskan batasannya bila kamu membukanya.</li>
          </ul>
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}
