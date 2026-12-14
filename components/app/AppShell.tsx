'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  BookOpen,
  Calculator,
  ChartLine,
  FileText,
  Gamepad2,
  GraduationCap,
  LayoutDashboard,
  Lightbulb,
  ListChecks,
  LogOut,
  Menu,
  MessageCircle,
  NotebookPen,
  Settings2,
  Sparkles,
  Store,
  Target,
  Timer,
  TrendingUp,
  Wallet,
  X,
  Repeat2,
} from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { clearSessionPreference, createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';
import type { Profile } from '@/lib/types';

type NavItem = { href: string; label: string; icon: React.ComponentType<{ className?: string }> };

const studentNav: NavItem[] = [
  { href: '/app/student', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/app/student/learn', label: 'Belajar', icon: BookOpen },
  { href: '/app/student/tutor', label: 'Tutor Bee', icon: MessageCircle },
  { href: '/app/student/summarize', label: 'Ringkas Materi', icon: FileText },
  { href: '/app/student/quiz', label: 'Quiz Seru', icon: Sparkles },
  { href: '/app/student/tryout', label: 'Try Out', icon: ListChecks },
  { href: '/app/student/utbk', label: 'Perkembangan UTBK', icon: TrendingUp },
  { href: '/app/student/planner', label: 'Study Planner', icon: NotebookPen },
  { href: '/app/student/focus', label: 'Focus Timer', icon: Timer },
  { href: '/app/student/games', label: 'Main & Belajar', icon: Gamepad2 },
  { href: '/app/business-academy', label: 'Business Academy', icon: GraduationCap },
];

const umkmNav: NavItem[] = [
  { href: '/app/umkm', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/app/umkm/ledger', label: 'Pembukuan', icon: Wallet },
  { href: '/app/umkm/hpp', label: 'Kalkulator HPP', icon: Calculator },
  { href: '/app/umkm/ideas', label: 'Ide Bisnis', icon: Lightbulb },
  { href: '/app/umkm/tips', label: 'Tips Pemasaran', icon: ChartLine },
  { href: '/app/business-academy', label: 'Business Academy', icon: GraduationCap },
];

export function AppShell({
  profile,
  mode,
  children,
}: {
  profile: Profile;
  mode: 'student' | 'umkm';
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const nav = mode === 'student' ? studentNav : umkmNav;
  const initials = (profile.full_name || profile.email || 'LB')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  async function signOut() {
    setSigningOut(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    clearSessionPreference();
    router.push('/login');
    router.refresh();
  }

  const isActive = (href: string) => {
    if (href === '/app/student' || href === '/app/umkm') return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="min-h-dvh bg-cream">
      <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/95 backdrop-blur">
        <div className="container-page flex h-[68px] items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-purple-deep lg:hidden"
              aria-label="Buka menu"
              aria-expanded={open}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <Logo />
          </div>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                'hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold sm:inline-flex',
                mode === 'student' ? 'bg-lavender text-purple-deep' : 'bg-honey/30 text-[#7a5a00]',
              )}
            >
              {mode === 'student' ? <GraduationCap className="h-3.5 w-3.5" aria-hidden /> : <Store className="h-3.5 w-3.5" aria-hidden />}
              {mode === 'student' ? 'Mode Pelajar' : 'Mode UMKM'}
            </span>
            <LanguageSwitcher compact />
            <Link
              href="/app/settings"
              className="flex items-center gap-2 rounded-full border border-line bg-white px-2 py-1.5 pr-3 text-xs font-semibold text-purple-deep transition hover:border-purple/40"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-purple text-[0.65rem] font-bold text-white">
                {initials || 'LB'}
              </span>
              <span className="hidden max-w-[9rem] truncate sm:inline">{profile.full_name || 'Profil'}</span>
              <Settings2 className="h-3.5 w-3.5 text-ink/50" aria-hidden />
            </Link>
            <button
              onClick={signOut}
              disabled={signingOut}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink/60 transition hover:text-rose-600 disabled:opacity-50"
              aria-label="Keluar"
              title="Keluar"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="container-page flex gap-6 py-6">
        <aside
          className={cn(
            'fixed inset-x-0 bottom-0 top-[68px] z-30 overflow-y-auto border-r border-line bg-white p-4 lg:sticky lg:top-[84px] lg:block lg:h-[calc(100dvh-110px)] lg:w-64 lg:shrink-0 lg:rounded-3xl lg:border lg:shadow-soft',
            open ? 'block' : 'hidden',
          )}
        >
          <nav aria-label="Navigasi aplikasi" className="space-y-1">
            {nav.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  'flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition',
                  isActive(href) ? 'bg-purple text-white shadow-soft' : 'text-purple-deep/80 hover:bg-lavender',
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{label}</span>
              </Link>
            ))}
          </nav>
          <div className="mt-4 border-t border-line pt-3">
            <Link
              href="/app/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-ink/70 hover:bg-lavender"
            >
              <Repeat2 className="h-4 w-4" />
              Ganti Mode (di Pengaturan)
            </Link>
            <Link
              href="/app/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-ink/70 hover:bg-lavender"
            >
              <Settings2 className="h-4 w-4" />
              Pengaturan
            </Link>
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-ink/70 hover:bg-lavender"
            >
              <Target className="h-4 w-4" />
              Beranda
            </Link>
          </div>
        </aside>

        <main className="min-w-0 flex-1 pb-16 lg:pb-0">{children}</main>
      </div>
    </div>
  );
}
