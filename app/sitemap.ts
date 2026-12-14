import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const publicPages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/business-academy', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/preview', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/preview/student', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/preview/umkm', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/preview/company-profile', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/preview/business-academy', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/company', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/founders', priority: 0.5, changeFrequency: 'yearly' },
    { path: '/faq', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.6, changeFrequency: 'yearly' },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/copyright', priority: 0.3, changeFrequency: 'yearly' },
  ];

  return publicPages.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
