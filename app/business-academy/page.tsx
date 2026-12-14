import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, GraduationCap, ListChecks, Sparkles, Store, Target, Users } from 'lucide-react';
import { PublicShell, PageHeader } from '@/components/PublicShell';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { ACADEMY } from '@/lib/content/academy';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Business Academy', description: 'Kurikulum 11 bab Pengantar Bisnis yang selaras RPS: ringkasan, studi kasus LearnyBee, jalur belajar untuk pelajar, penerapan untuk UMKM, latihan, kuis, dan simulasi.', path: '/business-academy' });

export default function PublicAcademyPage() {
  const totalMinutes = ACADEMY.reduce((sum, chapter) => sum + chapter.minutes, 0);
  const totalCredits = ACADEMY[0]?.rps.credits ?? 3;

  return (
    <PublicShell>
      <PageHeader
        eyebrow={
          <Pill tone="lavender">
            <GraduationCap className="h-3.5 w-3.5" aria-hidden /> Business Academy
          </Pill>
        }
        title="Belajar bisnis yang bisa langsung dipraktikkan"
        description="Sebelas bab lengkap dengan label RPS, ringkasan, studi kasus LearnyBee, dua jalur belajar (pelajar dan UMKM), latihan, kuis, serta simulasi. Materi lengkap tersedia setelah masuk agar progres dan skor kuis dapat disimpan."
      />

      <section className="container-page py-10 sm:py-14">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Bab materi', value: `${ACADEMY.length} bab`, icon: BookOpen },
            { label: 'Beban akademik', value: `${totalCredits} SKS`, icon: GraduationCap },
            { label: 'Total waktu baca', value: `±${Math.round(totalMinutes / 60)} jam`, icon: Clock },
            { label: 'Evaluasi', value: 'Kuis + simulasi', icon: ListChecks },
          ].map(({ label, value, icon: Icon }) => (
            <Card key={label} className="card-pad">
              <Icon className="h-4 w-4 text-purple" aria-hidden />
              <p className="mt-2 text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">{label}</p>
              <p className="mt-0.5 font-serif text-lg font-semibold text-purple-deep">{value}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-page pb-10">
        <Card className="card-pad">
          <h2 className="font-serif text-lg font-semibold text-purple-deep">Struktur setiap bab</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Target, title: 'Label RPS', text: 'Mata kuliah, bobot SKS, pertemuan, dan CPMK.' },
              { icon: BookOpen, title: 'Ringkasan materi', text: 'Uraian konsep inti tanpa bertele-tele.' },
              { icon: Sparkles, title: 'Studi kasus LearnyBee', text: 'Contoh penerapan pada platform ini sendiri.' },
              { icon: GraduationCap, title: 'Belajar untuk pelajar', text: 'Latihan cara berpikir untuk siswa dan mahasiswa.' },
              { icon: Store, title: 'Terapkan untuk UMKM', text: 'Tindakan konkret yang bisa dijalankan minggu ini.' },
              { icon: ListChecks, title: 'Latihan, kuis, simulasi', text: 'Uji pemahaman lalu praktikkan dengan angka.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl bg-lavender/35 p-3">
                <Icon className="h-4 w-4 text-purple" aria-hidden />
                <p className="mt-1.5 text-xs font-bold text-purple-deep">{title}</p>
                <p className="mt-0.5 text-[0.68rem] leading-relaxed text-ink/65">{text}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="container-page pb-14">
        <h2 className="h-serif-md">Daftar bab</h2>
        <ol className="mt-4 space-y-2">
          {ACADEMY.map((chapter) => (
            <li key={chapter.slug}>
              <Card className="flex flex-wrap items-start gap-3 p-4 sm:flex-nowrap">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple text-xs font-bold text-white">{chapter.order}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-purple-deep">{chapter.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink/65">{chapter.subtitle}</p>
                  <p className="mt-1 text-[0.65rem] text-ink/45">
                    {chapter.rps.course} · {chapter.rps.week} · {chapter.minutes} menit · {chapter.quiz.length} soal kuis
                  </p>
                </div>
                <Link href="/login?next=/app/business-academy" className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-purple hover:underline">
                  Masuk untuk membuka <ArrowRight className="h-3 w-3 flip" aria-hidden />
                </Link>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page pb-14">
        <Card className="card-pad bg-purple text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-xl font-semibold">Coba dulu, tanpa akun</h2>
              <p className="mt-1 max-w-lg text-sm text-white/80">
                Lihat contoh tampilan bab, kuis, dan simulasi pada halaman preview publik. Data di halaman preview adalah contoh dan tidak tersimpan.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/preview/business-academy" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-purple-deep hover:bg-cream">
                Preview bab
              </Link>
              <Link href="/register" className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
                Buat akun
              </Link>
            </div>
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-[0.68rem] text-white/60">
            <Users className="h-3 w-3" aria-hidden /> Materi lengkap membutuhkan akun karena progres dan skor kuis disimpan per pengguna.
          </p>
        </Card>
      </section>
    </PublicShell>
  );
}
