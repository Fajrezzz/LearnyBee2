'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, LayoutDashboard } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { cn } from '@/lib/utils';

export function SiteHeader({ signedIn = false }: { signedIn?: boolean }) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: '/', label: t('nav.home') },
    { href: '/company', label: t('nav.about') },
    { href: '/#fitur', label: t('nav.features') },
    { href: '/business-academy', label: t('nav.academy') },
    { href: '/faq', label: t('nav.faq') },
    { href: '/contact', label: t('nav.contact') },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/90 backdrop-blur-md">
      <div className="container-page flex h-[72px] items-center justify-between gap-3">
        <Logo />
        <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 xl:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn('nav-link', pathname === link.href && 'nav-link-active')}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          {signedIn ? (
            <Link
              href="/app/select-mode"
              className="hidden items-center gap-1.5 rounded-full bg-purple px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-purple-dark sm:inline-flex"
            >
              <LayoutDashboard className="h-3.5 w-3.5" aria-hidden />
              {t('nav.dashboard')}
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold text-purple-deep transition hover:border-purple/40 sm:inline-flex"
              >
                {t('nav.login')}
              </Link>
              <Link
                href="/register"
                className="hidden rounded-full bg-purple px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-purple-dark sm:inline-flex"
              >
                {t('nav.register')}
              </Link>
            </>
          )}
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-purple-deep xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={t('nav.menu')}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-nav" className="border-t border-line bg-white xl:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn('rounded-2xl px-4 py-3 text-sm font-semibold text-purple-deep hover:bg-lavender', pathname === link.href && 'bg-lavender')}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2">
              <LanguageSwitcher compact />
              {signedIn ? (
                <Link href="/app/select-mode" onClick={() => setOpen(false)} className="flex-1 rounded-full bg-purple px-4 py-2.5 text-center text-sm font-semibold text-white">
                  {t('nav.dashboard')}
                </Link>
              ) : (
                <>
                  <Link href="/login" onClick={() => setOpen(false)} className="flex-1 rounded-full border border-line px-4 py-2.5 text-center text-sm font-semibold text-purple-deep">
                    {t('nav.login')}
                  </Link>
                  <Link href="/register" onClick={() => setOpen(false)} className="flex-1 rounded-full bg-purple px-4 py-2.5 text-center text-sm font-semibold text-white">
                    {t('nav.register')}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
