'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { TrendingUp, Target, Clock, Sparkles, Info, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { ProgressBar } from '@/components/ui/Progress';
import { Field, Input } from '@/components/ui/Field';
import { Alert } from '@/components/ui/Feedback';
import { UTBK_SUBTESTS } from '@/lib/content/tryout';
import type { TryoutResult } from '@/lib/types';

type SubtestStat = { code: string; name: string; correct: number; total: number; percent: number };

function RadarChart({ stats }: { stats: SubtestStat[] }) {
  const size = 260;
  const center = size / 2;
  const radius = size / 2 - 34;
  const n = stats.length;
  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const point = (i: number, value: number) => {
    const r = (Math.max(6, value) / 100) * radius;
    return [center + r * Math.cos(angle(i)), center + r * Math.sin(angle(i))];
  };
  const polygon = stats.map((s, i) => point(i, s.percent).join(',')).join(' ');

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="h-auto w-full max-w-[300px]" role="img" aria-label="Grafik radar skor subtes UTBK">
      {[25, 50, 75, 100].map((ring) => (
        <polygon
          key={ring}
          points={stats.map((_, i) => point(i, ring).join(',')).join(' ')}
          fill="none"
          stroke="#EDE2FA"
          strokeWidth="1"
        />
      ))}
      {stats.map((s, i) => {
        const [x, y] = point(i, 100);
        return <line key={s.code} x1={center} y1={center} x2={x} y2={y} stroke="#EDE2FA" strokeWidth="1" />;
      })}
      <polygon points={polygon} fill="rgba(139,92,199,0.22)" stroke="#8B5CC7" strokeWidth="2" />
      {stats.map((s, i) => {
        const [x, y] = point(i, s.percent);
        return <circle key={s.code} cx={x} cy={y} r="3.4" fill="#8B5CC7" />;
      })}
      {stats.map((s, i) => {
        const a = angle(i);
        const lx = center + (radius + 22) * Math.cos(a);
        const ly = center + (radius + 22) * Math.sin(a);
        return (
          <text
            key={`label-${s.code}`}
            x={lx}
            y={ly}
            textAnchor={Math.abs(Math.cos(a)) < 0.3 ? 'middle' : Math.cos(a) > 0 ? 'start' : 'end'}
            dominantBaseline="middle"
            fontSize="9"
            fontWeight="700"
            fill="#51465F"
          >
            {s.code}
          </text>
        );
      })}
    </svg>
  );
}

export function UtbkClient({
  attempts,
  target,
}: {
  attempts: TryoutResult[];
  target: number | null;
}) {
  const stats = useMemo<SubtestStat[]>(() => {
    return UTBK_SUBTESTS.map((subtest) => {
      let correct = 0;
      let total = 0;
      attempts.forEach((attempt) => {
        const score = attempt.scores?.[subtest.code];
        if (score) {
          correct += score.correct;
          total += score.total;
        }
      });
      return {
        code: subtest.code,
        name: subtest.name,
        correct,
        total,
        percent: total ? Math.round((correct / total) * 100) : 0,
      };
    });
  }, [attempts]);

  const totalAnswered = stats.reduce((sum, s) => sum + s.total, 0);
  const totalCorrect = stats.reduce((sum, s) => sum + s.correct, 0);
  const overall = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const avgDuration = attempts.length
    ? Math.round(attempts.reduce((sum, a) => sum + a.duration_seconds, 0) / attempts.length)
    : 0;
  const strengths = [...stats].filter((s) => s.total > 0).sort((a, b) => b.percent - a.percent);
  const weaknesses = [...stats].filter((s) => s.total > 0).sort((a, b) => a.percent - b.percent);
  const progressSeries = [...attempts].reverse().map((a) => ({
    date: a.submitted_at,
    percent: a.total_questions ? Math.round((a.correct_count / a.total_questions) * 100) : 0,
  }));

  if (attempts.length < 3) {
    return (
      <div className="space-y-5">
        <div>
          <Pill tone="lavender">
            <TrendingUp className="h-3.5 w-3.5" aria-hidden /> Perkembangan UTBK
          </Pill>
          <h1 className="mt-3 h-serif-lg">Analisis subtes membutuhkan latihan</h1>
          <p className="lead mt-2 max-w-2xl">
            Analisis yang bermakna membutuhkan data. Kamu baru menyelesaikan {attempts.length} dari minimal 3 try out. Selesaikan
            beberapa latihan lagi agar grafik dan rekomendasi dapat dihitung dari pola jawabanmu.
          </p>
        </div>
        <Card className="card-pad">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-purple-deep">Latihan dibutuhkan: {Math.max(0, 3 - attempts.length)} lagi</p>
              <p className="mt-1 text-xs text-ink/65">Setiap try out berisi soal dari enam subtes sehingga analisis menjadi lebih akurat.</p>
            </div>
            <Link href="/app/student/tryout" className="inline-flex items-center gap-1.5 rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-dark">
              Mulai try out <ArrowRight className="h-3.5 w-3.5 flip" aria-hidden />
            </Link>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((subtest) => (
              <div key={subtest.code} className="rounded-2xl border border-dashed border-line p-3">
                <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">{subtest.code}</p>
                <p className="mt-0.5 text-sm font-semibold text-purple-deep">{subtest.name}</p>
                <p className="mt-1 text-xs text-ink/60">{subtest.total ? `${subtest.correct}/${subtest.total} benar` : 'Belum ada data'}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  const suggestions: string[] = [];
  if (weaknesses[0]) {
    suggestions.push(
      `Prioritaskan subtes ${weaknesses[0].name} (${weaknesses[0].percent}%). Kerjakan materi dan kuis bertema ${weaknesses[0].name.toLowerCase()} lalu ulangi try out.`,
    );
  }
  if (avgDuration > 0) {
    suggestions.push(
      `Rata-rata waktu pengerjaanmu ${Math.floor(avgDuration / 60)} menit. Latih membaca soal dengan menandai kata kunci agar waktu lebih efisien.`,
    );
  }
  if (strengths[0]) {
    suggestions.push(
      `Pertahankan ${strengths[0].name} (${strengths[0].percent}%) sebagai kekuatan, dan gunakan waktu lebih banyak pada subtes terlemah.`,
    );
  }
  const targetPercent = target ? Math.min(100, Math.round((target / 1200) * 100)) : null;
  if (targetPercent !== null) {
    suggestions.push(
      `Target skormu ${target}. Dengan akurasi ${overall}% saat ini, jarak ke target sekitar ${Math.max(0, targetPercent - overall)} poin persentase.`,
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Pill tone="lavender">
            <TrendingUp className="h-3.5 w-3.5" aria-hidden /> Perkembangan UTBK
          </Pill>
          <h1 className="mt-3 h-serif-lg">Analisis enam subtes</h1>
          <p className="lead mt-2 max-w-2xl">
            Dihitung dari {attempts.length} try out yang kamu kerjakan. Semua angka berasal dari jawabanmu sendiri.
          </p>
        </div>
        <div className="rounded-2xl bg-purple px-4 py-3 text-white">
          <p className="text-[0.6rem] font-bold uppercase tracking-wider text-white/70">Akurasi total</p>
          <p className="font-serif text-2xl font-semibold">{overall}%</p>
        </div>
      </div>

      <Alert tone="warning">
        Hasil ini bukan prediksi nilai UTBK sebenarnya. Analisis hanya menggambarkan performa pada latihan di LearnyBee.
      </Alert>

      <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <Card className="card-pad flex flex-col items-center">
          <h2 className="self-start font-sans text-sm font-bold text-purple-deep">Grafik radar subtes</h2>
          <RadarChart stats={stats} />
        </Card>
        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Persentase benar per subtes</h2>
          <ul className="mt-3 space-y-2.5">
            {stats.map((subtest) => (
              <li key={subtest.code}>
                <div className="flex items-center justify-between text-xs font-semibold text-ink/70">
                  <span>
                    {subtest.name} <span className="text-ink/40">({subtest.code})</span>
                  </span>
                  <span className="text-purple-deep">
                    {subtest.total ? `${subtest.percent}% · ${subtest.correct}/${subtest.total}` : 'tidak ada data'}
                  </span>
                </div>
                <ProgressBar
                  value={subtest.percent}
                  className="mt-1"
                  tone={subtest.percent >= 70 ? 'green' : subtest.percent >= 40 ? 'honey' : 'purple'}
                  label={`Skor ${subtest.name}`}
                />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Tren akurasi try out</h2>
          <div className="mt-4 flex h-36 items-end gap-2">
            {progressSeries.map((item, i) => (
              <div key={`${item.date}-${i}`} className="flex flex-1 flex-col items-center justify-end gap-1">
                <span className="text-[0.6rem] font-bold text-purple-deep">{item.percent}%</span>
                <div className="w-full rounded-t-lg bg-purple" style={{ height: `${Math.max(6, item.percent)}%` }} />
              </div>
            ))}
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-[0.68rem] text-ink/55">
            <Clock className="h-3 w-3" aria-hidden /> Rata-rata durasi pengerjaan {Math.floor(avgDuration / 60)} menit {avgDuration % 60} detik
          </p>
        </Card>

        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Kekuatan dan area peningkatan</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-emerald-50 p-3">
              <p className="text-[0.62rem] font-bold uppercase tracking-wider text-emerald-700">Kekuatan</p>
              <ul className="mt-1.5 space-y-1">
                {strengths.slice(0, 3).map((s) => (
                  <li key={s.code} className="text-xs font-semibold text-emerald-800">
                    {s.name} · {s.percent}%
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-honey/25 p-3">
              <p className="text-[0.62rem] font-bold uppercase tracking-wider text-[#7a5a00]">Perlu ditingkatkan</p>
              <ul className="mt-1.5 space-y-1">
                {weaknesses.slice(0, 3).map((s) => (
                  <li key={s.code} className="text-xs font-semibold text-[#6b4f00]">
                    {s.name} · {s.percent}%
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-line p-3">
            <p className="flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">
              <Target className="h-3 w-3" aria-hidden /> Target skor
            </p>
            <p className="mt-1 text-sm font-semibold text-purple-deep">{target ? `${target} / 1200` : 'Belum ditetapkan'}</p>
            <Link href="/app/settings" className="mt-1 inline-flex text-xs font-semibold text-purple hover:underline">
              Atur target di Pengaturan
            </Link>
          </div>
        </Card>
      </div>

      <Card className="card-pad">
        <h2 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
          <Sparkles className="h-4 w-4 text-honey-deep" aria-hidden /> Saran berbasis data latihanmu
        </h2>
        <ul className="mt-3 space-y-2">
          {suggestions.map((suggestion) => (
            <li key={suggestion} className="flex gap-2 rounded-2xl bg-lavender/40 p-3 text-sm leading-relaxed text-purple-deep">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-purple" aria-hidden />
              {suggestion}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[0.68rem] leading-relaxed text-ink/55">
          Saran ini dibuat dari aturan perhitungan sederhana atas datamu, bukan dari model AI. Bila AI diaktifkan, saran dapat
          diperkaya oleh model bahasa.
        </p>
      </Card>
    </div>
  );
}
