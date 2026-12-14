import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarClock,
  Flame,
  Sparkles,
  Trophy,
  BookOpenCheck,
  Timer,
  Target,
} from 'lucide-react';
import { requireMode } from '@/lib/auth';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { ProgressBar, RingProgress } from '@/components/ui/Progress';
import { StatCard } from '@/components/student/StatCard';
import { ActivityChart } from '@/components/student/ActivityChart';
import { XpLevelCard, BadgeGrid } from '@/components/student/LevelBadges';
import { levelFromXp } from '@/lib/gamification';
import { StreakCalendar } from '@/components/student/StreakCalendar';
import { BeeArt } from '@/components/marketing/BeeArt';
import { summarize } from '@/lib/progress';
import { ACTIVITY_LABEL } from '@/lib/activity';
import { formatDate } from '@/lib/utils';
import { DEFAULT_LANG, isLang } from '@/lib/i18n/config';

export const metadata: Metadata = { title: 'Dashboard Pelajar' };

export default async function StudentDashboard() {
  const { supabase, user, profile } = await requireMode('student');
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get('lb_lang')?.value;
  const lang = isLang(cookieLang) ? cookieLang : DEFAULT_LANG;

  const [{ data: progress }, { data: activities }, { data: focus }, { data: tasks }, { data: quizzes }, { data: tryouts }, { data: games }] = await Promise.all([
    supabase.from('lesson_progress').select('lesson_id, completed_at').eq('user_id', user.id),
    supabase.from('study_activity').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(200),
    supabase.from('focus_sessions').select('minutes, completed_at').eq('user_id', user.id),
    supabase.from('planner_tasks').select('*').eq('user_id', user.id).eq('done', false).order('due_date').limit(4),
    supabase.from('quiz_attempts').select('score, correct_count, question_count').eq('user_id', user.id),
    supabase.from('tryout_attempts').select('id').eq('user_id', user.id),
    supabase.from('game_scores').select('id').eq('user_id', user.id),
  ]);

  const summary = summarize(progress ?? [], activities ?? [], focus ?? []);
  const quizList = quizzes ?? [];
  const avgScore = quizList.length
    ? Math.round(quizList.reduce((sum: number, q: any) => sum + (q.question_count ? (q.correct_count / q.question_count) * 100 : 0), 0) / quizList.length)
    : 0;
  const goalPreview = Math.min(100, Math.round((summary.weekMinutes / Math.max(1, profile.weekly_goal_minutes)) * 100));
  const firstName = (profile.full_name || 'Sahabat LearnyBee').split(' ')[0];
  const recent = (activities ?? []).slice(0, 6);
  const upcoming = tasks ?? [];

  return (
    <div className="space-y-5">
      <Card className="overflow-hidden border-none bg-gradient-to-br from-lavender via-white to-honey/20">
        <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
          <div>
            <Pill tone="white">
              <Sparkles className="h-3.5 w-3.5 text-honey-deep" aria-hidden />
              Dashboard Pelajar
            </Pill>
            <h1 className="mt-3 font-serif text-[clamp(1.5rem,3vw,2.2rem)] font-semibold leading-tight text-purple-deep">
              Halo, {firstName}! 👋
            </h1>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/80">
              {summary.completedLessons === 0
                ? 'Belum ada materi yang selesai. Mulai dari satu materi kecil hari ini — streak-mu akan mulai dari situ.'
                : `Kamu sudah menyelesaikan ${summary.completedLessons} materi. Lanjutkan ritme belajarmu hari ini.`}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/app/student/learn" className="inline-flex items-center gap-1.5 rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-dark">
                <BookOpenCheck className="h-4 w-4" aria-hidden /> Lanjut belajar
              </Link>
              <Link href="/app/student/focus" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-purple-deep hover:border-purple/40">
                <Timer className="h-4 w-4" aria-hidden /> Mulai fokus
              </Link>
              <Link href="/app/student/tutor" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-purple-deep hover:border-purple/40">
                <Sparkles className="h-4 w-4" aria-hidden /> Tanya Bee
              </Link>
            </div>
          </div>
          <div className="mx-auto w-32 sm:w-40">
            <BeeArt size={200} />
          </div>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Progress belajar" value={`${summary.percent}%`} hint={`${summary.completedLessons} dari ${summary.totalLessons} materi`} tone="white" icon={<BookOpenCheck className="h-4 w-4 text-purple" aria-hidden />} />
        <StatCard label="Streak" value={`${summary.streak} hari`} hint={`Rekor ${summary.longestStreak} hari`} tone="honey" icon={<Flame className="h-4 w-4 text-[#c68a00]" aria-hidden />} />
        <StatCard label="Rata-rata nilai" value={quizList.length ? `${avgScore}` : '—'} hint={quizList.length ? `Dari ${quizList.length} kuis` : 'Belum ada kuis'} tone="white" icon={<Trophy className="h-4 w-4 text-honey-deep" aria-hidden />} />
        <StatCard label="Total XP" value={summary.xp} hint={`${summary.focusMinutes} menit fokus`} tone="purple" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <XpLevelCard xp={summary.xp} />
        <BadgeGrid
          input={{
            activities: (activities ?? []) as any,
            completedLessons: summary.completedLessons,
            quizzes: (quizList as any) ?? [],
            tryouts: (tryouts ?? []).length,
            focusMinutes: summary.focusMinutes,
            games: (games ?? []).length,
            streak: summary.streak,
            level: levelFromXp(summary.xp).level,
          }}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
        <Card className="card-pad">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-sans text-base font-bold text-purple-deep">Aktivitas 14 hari terakhir</h2>
              <p className="text-xs text-ink/60">Dihitung dari aktivitas nyata pada akunmu</p>
            </div>
            <Pill tone="lavender">XP {summary.xp}</Pill>
          </div>
          <ActivityChart dates={summary.activityDates} />
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-lavender/50 p-3">
              <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/55">Target mingguan</p>
              <p className="mt-1 text-sm font-bold text-purple-deep">
                {summary.weekMinutes} / {profile.weekly_goal_minutes} menit
              </p>
              <ProgressBar value={goalPreview} className="mt-2" tone="purple" label="Target mingguan" />
            </div>
            <div className="rounded-2xl bg-honey/20 p-3">
              <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/55">Materi selesai</p>
              <p className="mt-1 text-sm font-bold text-purple-deep">{summary.completedLessons} materi</p>
              <p className="mt-1 text-[0.68rem] text-ink/60">dari {summary.totalLessons} materi tersedia</p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white ring-1 ring-line p-3">
              <RingProgress value={summary.percent} size={54} stroke={7} label={<span className="text-[0.65rem] font-bold">{summary.percent}%</span>} />
              <div>
                <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/55">Penyelesaian</p>
                <p className="mt-0.5 text-sm font-bold text-purple-deep">Kurikulum</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="card-pad">
            <h2 className="flex items-center gap-2 font-sans text-base font-bold text-purple-deep">
              <CalendarClock className="h-4 w-4 text-purple" aria-hidden /> Jadwal berikutnya
            </h2>
            {upcoming.length === 0 ? (
              <p className="mt-3 text-sm text-ink/65">
                Belum ada jadwal. Tambahkan di{' '}
                <Link href="/app/student/planner" className="font-semibold text-purple hover:underline">
                  Study Planner
                </Link>
                .
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {upcoming.map((task: any) => (
                  <li key={task.id} className="rounded-2xl bg-lavender/40 px-3 py-2.5">
                    <p className="text-sm font-semibold text-purple-deep">{task.title}</p>
                    <p className="mt-0.5 text-xs text-ink/65">
                      {formatDate(task.due_date, lang)}
                      {task.start_time ? ` · ${String(task.start_time).slice(0, 5)}` : ''} · {task.duration_minutes} menit
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <Link href="/app/student/planner" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-purple hover:text-purple-deep">
              Buka planner <ArrowRight className="h-3 w-3 flip" aria-hidden />
            </Link>
          </Card>

          <Card className="card-pad">
            <h2 className="font-sans text-base font-bold text-purple-deep">Kalender aktivitas</h2>
            <p className="mb-3 text-xs text-ink/60">12 minggu terakhir</p>
            <StreakCalendar activeDates={summary.activityDates} />
          </Card>
        </div>
      </div>

      <Card className="card-pad">
        <div className="flex items-center justify-between">
          <h2 className="font-sans text-base font-bold text-purple-deep">Aktivitas terakhir</h2>
          <Pill tone="white">
            <Target className="h-3.5 w-3.5" aria-hidden /> {summary.streak > 0 ? `${summary.streak} hari beruntun` : 'Mulai hari ini'}
          </Pill>
        </div>
        {recent.length === 0 ? (
          <p className="mt-3 rounded-2xl border border-dashed border-line p-6 text-center text-sm text-ink/60">
            Belum ada aktivitas. Selesaikan materi, kuis, atau sesi fokus pertama untuk mengisi riwayat ini.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-line">
            {recent.map((item: any) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-purple-deep">{item.title}</p>
                  <p className="mt-0.5 text-xs text-ink/60">
                    {ACTIVITY_LABEL[item.kind as keyof typeof ACTIVITY_LABEL] ?? item.kind}
                    {item.detail ? ` · ${item.detail}` : ''} · {formatDate(item.created_at, lang)}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-honey/30 px-2.5 py-1 text-[0.65rem] font-bold text-[#7a5a00]">+{item.xp} XP</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
