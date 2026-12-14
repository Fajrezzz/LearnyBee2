import { allLessons } from '@/lib/content/curriculum';
import { longestStreakFromDates, streakFromDates, todayISO } from '@/lib/utils';
import type { Activity } from '@/lib/types';

export type ProgressSummary = {
  totalLessons: number;
  completedLessons: number;
  percent: number;
  streak: number;
  longestStreak: number;
  xp: number;
  activityDates: string[];
  weekMinutes: number;
  focusMinutes: number;
};

export function summarize(
  completed: { lesson_id: string }[],
  activities: Pick<Activity, 'occurred_on' | 'xp' | 'kind'>[],
  focusSessions: { minutes: number; completed_at: string }[],
): ProgressSummary {
  // Count only the 32 curated curriculum lessons. Generated college chapter
  // guides (852 synthetic study guides) are tracked in lesson_progress too but
  // are excluded so the percentage and "x dari y materi" stay meaningful.
  const curatedLessonIds = new Set(allLessons().map((entry) => entry.lessonId));
  const totalLessons = curatedLessonIds.size;
  const completedLessons = completed.filter((row) => curatedLessonIds.has(row.lesson_id)).length;
  // Streak hanya dihitung dari aktivitas belajar yang sah (bukan sekadar login):
  // materi, kuis, mini game, dan sesi fokus.
  const STREAK_KINDS = ['material', 'quiz', 'game', 'focus'] as const;
  const dates = activities.filter((a) => (STREAK_KINDS as readonly string[]).includes(a.kind)).map((a) => a.occurred_on);
  const today = new Date(todayISO());
  const weekStart = new Date(today);
  weekStart.setDate(weekStart.getDate() - 6);
  const focusMinutes = focusSessions.reduce((sum, f) => sum + f.minutes, 0);
  const weekMinutes = focusSessions
    .filter((f) => new Date(f.completed_at.slice(0, 10)) >= weekStart)
    .reduce((sum, f) => sum + f.minutes, 0);

  return {
    totalLessons,
    completedLessons,
    percent: totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0,
    streak: streakFromDates(dates),
    longestStreak: longestStreakFromDates(dates),
    xp: activities.reduce((sum, a) => sum + (a.xp ?? 0), 0),
    activityDates: Array.from(new Set(dates)),
    weekMinutes,
    focusMinutes,
  };
}

export function last14Days() {
  const days: string[] = [];
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}
