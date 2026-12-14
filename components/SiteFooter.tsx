'use client';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { SITE } from '@/lib/site';
import { Mail, MapPin } from 'lucide-react';

export function SiteFooter() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const columns = [
    {
      title: t('footer.company'),
      links: [
        { href: '/company', label: 'Tentang Kami' },
        { href: '/founders', label: t('footer.founders') },
        { href: '/business-academy', label: 'Business Academy' },
        { href: '/preview', label: t('nav.preview') },
      ],
    },
    {
      title: t('footer.help'),
      links: [
        { href: '/faq', label: t('nav.faq') },
        { href: '/contact', label: t('nav.contact') },
        { href: '/login', label: t('nav.login') },
        { href: '/register', label: t('nav.register') },
      ],
    },
    {
      title: t('footer.legal'),
      links: [
        { href: '/privacy', label: t('footer.privacy') },
        { href: '/terms', label: t('footer.terms') },
        { href: '/copyright', label: t('footer.copyright') },
      ],
    },
  ];

  return (
    <footer className="mt-16 border-t border-line bg-white/70">
      <div className="container-page py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/80">{SITE.description}</p>
            <div className="mt-5 space-y-2 text-sm text-ink/80">
              <p className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-purple" aria-hidden />
                <a href={`mailto:${SITE.email}`} className="break-all hover:text-purple">
                  {SITE.email}
                </a>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple" aria-hidden />
                <span>{SITE.address}</span>
              </p>
            </div>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.16em] text-ink/55">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-ink/80 transition hover:text-purple">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-ink/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} LearnyBee. {t('footer.rights')}
          </p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
