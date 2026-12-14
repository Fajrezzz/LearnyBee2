import { Gift, Lock, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/Progress';
import { levelFromXp, computeBadges, type BadgeInput } from '@/lib/gamification';
import { cn } from '@/lib/utils';

export function XpLevelCard({ xp }: { xp: number }) {
  const info = levelFromXp(xp);
  return (
    <Card className="card-pad">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[0.65rem] font-bold uppercase tracking-wider text-ink/50">Level belajarmu</p>
          <h2 className="mt-1 flex items-center gap-2 font-serif text-xl font-semibold text-purple-deep">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-honey/50 text-base font-bold text-purple-deep">
              {info.level}
            </span>
            {info.title}
          </h2>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-purple">{info.xp}</p>
          <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-ink/50">total XP</p>
        </div>
      </div>
      <div className="mt-3">
        <div className="mb-1.5 flex justify-between text-xs font-semibold text-ink/60">
          <span>
            {info.nextTitle ? `Menuju ${info.nextTitle}` : 'Level tertinggi tercapai'}
          </span>
          <span>{info.nextTitle ? `${info.xpToNext} XP lagi` : 'Maksimal'}</span>
        </div>
        <ProgressBar value={info.progress} tone="honey" label="Progress level" />
      </div>
      <p className="mt-2.5 text-[0.68rem] text-ink/55">
        XP berasal dari aktivitas nyata: menyelesaikan materi, kuis, try out, mini game, dan sesi fokus.
      </p>
    </Card>
  );
}

export function BadgeGrid({ input }: { input: BadgeInput }) {
  const badges = computeBadges(input);
  const earned = badges.filter((b) => b.earned).length;
  return (
    <Card className="card-pad">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 font-sans text-base font-bold text-purple-deep">
            <Sparkles className="h-4 w-4 text-honey-deep" aria-hidden /> Lencana
          </h2>
          <p className="mt-0.5 text-xs text-ink/60">
            {earned} dari {badges.length} lencana terbuka
          </p>
        </div>
        <span className="pill bg-honey/30 text-[#6b4f00]">{Math.round((earned / badges.length) * 100)}%</span>
      </div>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {badges.map((badge) => (
          <li
            key={badge.id}
            className={cn(
              'flex items-start gap-2.5 rounded-2xl border p-3',
              badge.earned ? 'border-honey/60 bg-honey/15' : 'border-dashed border-line bg-white/60',
            )}
          >
            <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-full text-lg', badge.earned ? 'bg-white' : 'bg-lavender/30 grayscale')} aria-hidden>
              {badge.earned ? badge.icon : <Lock className="h-4 w-4 text-ink/35" />}
            </span>
            <div className="min-w-0">
              <p className={cn('text-sm font-bold', badge.earned ? 'text-purple-deep' : 'text-ink/55')}>{badge.name}</p>
              <p className="text-[0.68rem] leading-relaxed text-ink/60">{badge.description}</p>
              {!badge.earned && badge.progress && (
                <p className="mt-0.5 text-[0.65rem] font-semibold text-purple">{badge.progress}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
      {earned < badges.length && (
        <p className="mt-3 flex items-center gap-1.5 text-[0.68rem] text-ink/55">
          <Gift className="h-3.5 w-3.5 text-honey-deep" aria-hidden /> Lencana terbuka otomatis saat kamu mencapai targetnya.
        </p>
      )}
    </Card>
  );
}
