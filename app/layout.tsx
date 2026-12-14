import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n/LanguageProvider';
import { DEFAULT_LANG, isLang, type Lang } from '@/lib/i18n/config';

export const metadata: Metadata = {
  title: {
    default: 'LearnyBee — From learning to doing.',
    template: '%s · LearnyBee',
  },
  description:
    'LearnyBee adalah platform pembelajaran dan pengembangan bisnis untuk pelajar, mahasiswa, dan pelaku UMKM. Belajar lebih mudah, kembangkan usahamu.',
  keywords: ['LearnyBee', 'edtech', 'belajar online', 'UMKM', 'business academy', 'UTBK'],
  openGraph: {
    title: 'LearnyBee — From learning to doing.',
    description:
      'Satu platform untuk pelajar, mahasiswa, dan pelaku UMKM belajar, berlatih, dan berkembang bersama LearnyBee.',
    type: 'website',
    images: ['/assets/bee-mascot.jpg'],
  },
  icons: { icon: '/icon.svg' },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://learnybee2.vercel.app'),
  // Canonical URLs are declared per page (see lib/seo.ts) so child routes do
  // not inherit the home page's canonical.
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFF9F0',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get('lb_lang')?.value;
  const lang: Lang = isLang(cookieLang) ? cookieLang : DEFAULT_LANG;
  const showOriginal = cookieStore.get('lb_original')?.value === '1';
  const dir = lang === 'ar' && !showOriginal ? 'rtl' : 'ltr';

  return (
    <html lang={lang} dir={dir} suppressHydrationWarning>
      <body>
        <LanguageProvider initialLang={lang} initialShowOriginal={showOriginal}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
