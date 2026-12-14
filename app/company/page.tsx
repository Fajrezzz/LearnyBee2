import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, Globe2, HeartHandshake, MapPin, Merge, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { PublicShell, PageHeader } from '@/components/PublicShell';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { BeeArt } from '@/components/marketing/BeeArt';
import { FOUNDERS, SITE } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Profil Perusahaan', description: 'LearnyBee mempertemukan pembelajaran terstruktur dengan praktik usaha nyata bagi pelajar, mahasiswa, dan pelaku UMKM Indonesia.', path: '/company' });

const VALUES = [
  { icon: Target, title: 'Jelas sebelum banyak', text: 'Satu materi, satu tujuan belajar. Satu modul bisnis, satu tindakan nyata.' },
  { icon: ShieldCheck, title: 'Jujur soal batas', text: 'Bila sebuah fitur membutuhkan kunci API eksternal, kami menyatakannya terbuka, bukan menampilkan hasil palsu.' },
  { icon: HeartHandshake, title: 'Ramah untuk pemula', text: 'Bahasa sederhana, contoh lokal, dan panduan langkah demi langkah untuk pengguna pertama kali.' },
  { icon: Merge, title: 'Belajar lalu lakukan', text: 'Setiap konsep bisnis disambungkan ke alat praktik: pembukuan, kalkulator HPP, dan catatan biaya.' },
];

const TIMELINE = [
  { year: '2026 · Q1', title: 'Riset kebutuhan', text: 'Wawancara dengan pelajar dan pemilik usaha kecil di Bandar Lampung mengenai hambatan belajar dan pencatatan keuangan.' },
  { year: '2026 · Q2', title: 'Prototipe kurikulum', text: 'Menyusun peta materi SD hingga UTBK dan 11 bab Business Academy yang selaras RPS Pengantar Bisnis.' },
  { year: '2026 · Q3', title: 'Peluncuran platform', text: 'Merilis LearnyBee dengan autentikasi, mode ganda, pembukuan UMKM, kalkulator HPP, dan analisis latihan UTBK.' },
];

export default function CompanyPage() {
  const ceo = FOUNDERS[0];
  return (
    <PublicShell>
      <PageHeader
        eyebrow={
          <Pill tone="lavender">
            <Building2 className="h-3.5 w-3.5" aria-hidden /> Profil Perusahaan
          </Pill>
        }
        title="LearnyBee: satu tempat untuk belajar dan menjalankan usaha"
        description={SITE.description}
      />

      <section className="container-page py-10 sm:py-14">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-4">
            <h2 className="h-serif-md">Kenapa LearnyBee ada</h2>
            <p className="text-sm leading-relaxed text-ink/80">
              Di Indonesia, akses materi belajar sebenarnya sudah melimpah. Yang sering hilang adalah urutan belajar yang masuk akal, umpan balik
              atas latihan, dan jembatan antara pengetahuan dan tindakan. Di sisi lain, jutaan pelaku UMKM menjalankan usaha tanpa pencatatan
              keuangan yang rapi sehingga sulit mengetahui laba sebenarnya.
            </p>
            <p className="text-sm leading-relaxed text-ink/80">
              LearnyBee menjawab dua persoalan itu dalam satu platform dengan dua mode yang terpisah: <strong>Pelajar/Mahasiswa</strong> untuk
              belajar berjenjang, dan <strong>UMKM</strong> untuk mencatat serta menghitung usaha. Kedua mode berbagi Business Academy yang sama,
              tetapi data dan navigasinya tidak pernah tercampur.
            </p>
            <div className="rounded-2xl border border-line bg-white p-4">
              <p className="text-[0.62rem] font-bold uppercase tracking-wider text-purple/70">Visi</p>
              <p className="mt-1 font-serif text-base leading-snug text-purple-deep">
                Menjadi ruang belajar yang membuat pengetahuan benar-benar dikerjakan, bukan hanya dibaca.
              </p>
              <p className="mt-3 text-[0.62rem] font-bold uppercase tracking-wider text-purple/70">Misi</p>
              <ul className="mt-1 space-y-1 text-xs leading-relaxed text-ink/75">
                <li>· Menyediakan kurikulum berjenjang dari SD hingga persiapan UTBK.</li>
                <li>· Memberi alat praktik usaha yang benar-benar dipakai pelaku UMKM.</li>
                <li>· Menjaga transparansi teknologi, termasuk keterbatasan fitur AI.</li>
              </ul>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm">
            <BeeArt size={420} className="rounded-3xl" />
          </div>
        </div>
      </section>

      <section className="bg-white/70 py-10 sm:py-14">
        <div className="container-page">
          <h2 className="h-serif-md">Nilai yang kami pegang</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <Card key={title} className="card-pad">
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-lavender text-purple">
                  <Icon className="h-4 w-4" aria-hidden />
                </div>
                <h3 className="mt-3 font-sans text-sm font-bold text-purple-deep">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink/70">{text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-10 sm:py-14">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="h-serif-md">Perjalanan kami</h2>
            <ol className="mt-4 space-y-4 border-l-2 border-lavender pl-4">
              {TIMELINE.map((item) => (
                <li key={item.year} className="relative">
                  <span className="absolute -left-[1.42rem] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-purple" aria-hidden />
                  <p className="text-[0.62rem] font-bold uppercase tracking-wider text-purple/70">{item.year}</p>
                  <p className="mt-0.5 font-sans text-sm font-bold text-purple-deep">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink/70">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <Card className="card-pad">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Struktur organisasi</h2>
            <div className="mt-3 flex flex-col items-center gap-2">
              <div className="w-full max-w-xs rounded-2xl bg-purple p-3 text-center text-white">
                <p className="text-xs font-bold">{ceo.name}</p>
                <p className="text-[0.62rem] text-white/75">{ceo.role}</p>
              </div>
              <div className="h-4 w-px bg-line" aria-hidden />
              <div className="grid w-full grid-cols-2 gap-2">
                {FOUNDERS.slice(1).map((founder) => (
                  <div key={founder.slug} className="rounded-2xl border border-line bg-white p-2.5 text-center">
                    <p className="text-[0.7rem] font-bold leading-tight text-purple-deep">{founder.name}</p>
                    <p className="mt-0.5 text-[0.6rem] text-ink/60">{founder.role}</p>
                  </div>
                ))}
              </div>
            </div>
            <Link href="/founders" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-purple hover:underline">
              Lihat profil lengkap para pendiri <ArrowRight className="h-3 w-3 flip" aria-hidden />
            </Link>
          </Card>
        </div>
      </section>

      <section className="container-page pb-14">
        <Card className="card-pad grid gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple" aria-hidden />
            <div>
              <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">Kantor</p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink/75">{SITE.address}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-purple" aria-hidden />
            <div>
              <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">Platform</p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink/75">Berbasis web, diakses dari peramban modern tanpa pemasangan aplikasi.</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-purple" aria-hidden />
            <div>
              <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">Sejak</p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink/75">Berdiri {SITE.founded} di Bandar Lampung, Indonesia.</p>
            </div>
          </div>
        </Card>
      </section>
    </PublicShell>
  );
}
