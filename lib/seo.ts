import type { Metadata } from 'next';

/** Canonical site origin, overridable via NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://learnybee2.vercel.app').replace(/\/$/, '');

/**
 * Builds a Metadata object whose canonical URL points at the page itself rather
 * than inheriting the root canonical. Use in every public page's metadata.
 */
export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description?: string;
  path: string;
  noIndex?: boolean;
}): Metadata {
  const cleanPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  const canonical = cleanPath === '/' ? '/' : cleanPath;
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      ...(title ? { title: `${title} · LearnyBee` } : {}),
      ...(description ? { description } : {}),
      url: canonical,
      type: 'website',
    },
  };
}
