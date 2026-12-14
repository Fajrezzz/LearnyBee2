import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Flame, Gamepad2, ListChecks, Timer, TrendingUp } from 'lucide-react';
import { PreviewShell } from '@/components/marketing/PreviewShell';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/student/StatCard';
import { ActivityChart } from '@/components/student/ActivityChart';
import { StreakCalendar } from '@/components/student/StreakCalendar';
import { ProgressBar } from '@/components/ui/Progress';
import { DEMO_ACTIVE_DATES, DEMO_STATS } from '@/lib/content/demo';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Preview Dashboard Pelajar', path: '/preview/student' });

const FEATURES = [
  { icon: BookOpen, title: 'Belajar', text: 'Materi berjenjang dengan video, ringkasan, latihan, dan pembahasan.' },
  { icon: ListChecks, title: 'Quiz Seru', text: 'Kuis bertimer dengan poin, bonus kecepatan, dan pembahasan.' },
  { icon: Timer, title: 'Focus Timer', text: 'Sesi fokus dengan riwayat dan suara notifikasi.' },
  { icon: Gamepad2, title: 'Main & Belajar', text: 'Tebak Cepat dan Pasangkan Kartu dengan XP tanpa pembelian.' },
  { icon: TrendingUp, title: 'Perkembangan UTBK', text: 'Analisis enam subtes berbasis minimal tiga try out.' },
];

export default function PreviewStudentPage() {
  return (
    <PreviewShell
      title="Dashboard Pelajar / Mahasiswa"
      description="Tampilan berikut memperlihatkan susunan statistik, konsistensi belajar, grafik aktivitas, dan pintasan fitur. Semua angka adalah contoh."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Rentetan hari" value={`${DEMO_STATS.streak} hari`} hint="Contoh" tone="honey" icon={<Flame className="h-4 w-4 text-[#7a5a00]" aria-hidden />} />
        <StatCard label="XP minggu ini" value={DEMO_STATS.xpWeek} hint="Contoh" tone="purple" />
        <StatCard label="Menit belajar" value={DEMO_STATS.minutesWeek} hint="Contoh" tone="lavender" />
        <StatCard label="Materi selesai" value={DEMO_STATS.lessonsDone} hint="Contoh" tone="white" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Aktivitas 14 hari terakhir</h2>
          <p className="text-[0.68rem] text-ink/50">Contoh Tampilan</p>
          <div className="mt-3">
            <ActivityChart dates={DEMO_ACTIVE_DATES} label="Contoh aktivitas belajar 14 hari" />
          </div>
        </Card>
        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Konsistensi belajar</h2>
          <p className="text-[0.68rem] text-ink/50">Contoh Tampilan</p>
          <div className="mt-3">
            <StreakCalendar activeDates={DEMO_ACTIVE_DATES} weeks={8} />
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Progres jenjang</h2>
          <p className="text-[0.68rem] text-ink/50">Contoh Tampilan</p>
          <ul className="mt-3 space-y-3">
            {[
              { label: 'Matematika SMP · Persamaan Linear', value: 72 },
              { label: 'IPA SMA · Sistem Peredaran Darah', value: 45 },
              { label: 'Bahasa Indonesia · Teks Argumentasi', value: 30 },
            ].map((item) => (
              <li key={item.label}>
                <div className="flex justify-between text-xs font-semibold text-ink/70">
                  <span>{item.label}</span>
                  <span className="text-purple-deep">{item.value}%</span>
                </div>
                <ProgressBar value={item.value} className="mt-1" label={item.label} />
              </li>
            ))}
          </ul>
        </Card>
        <div className="grid gap-2 sm:grid-cols-2">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="p-4">
              <Icon className="h-4 w-4 text-purple" aria-hidden />
              <p className="mt-1.5 text-sm font-bold text-purple-deep">{title}</p>
              <p className="mt-0.5 text-[0.68rem] leading-relaxed text-ink/65">{text}</p>
            </Card>
          ))}
          <Card className="flex flex-col justify-between bg-purple p-4 text-white">
            <div>
              <p className="text-sm font-bold">Mau mencoba dengan datamu?</p>
              <p className="mt-0.5 text-[0.68rem] text-white/75">Progres akan tersimpan setelah kamu membuat akun.</p>
            </div>
            <Link href="/register" className="mt-2 inline-flex w-fit rounded-full bg-white px-3.5 py-1.5 text-[0.7rem] font-bold text-purple-deep">
              Daftar
            </Link>
          </Card>
        </div>
      </div>
    </PreviewShell>
  );
}
