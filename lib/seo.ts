/**
 * Search-engine and sharing details shared by the pages: the address of
 * the page itself (canonical), the same page in the other language, and
 * the picture shown when a link is shared.
 */
import type { Metadata } from 'next';

export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://mamtaki-dalia-production.up.railway.app';

/** The picture shown when a link to the site is shared (1200×630). */
export const SHARE_IMAGE = '/og.jpg';

type Options = { title?: string; description?: string; image?: string };

/** `path` is the part after the language, e.g. '' for home, '/shop', '/shop/awameh'. */
export function pageMeta(locale: string, path: string, o: Options = {}): Metadata {
  const l = locale === 'ar' ? 'ar' : 'he';
  const url = `${BASE_URL}/${l}${path}`;
  return {
    ...(o.title ? { title: o.title } : {}),
    ...(o.description ? { description: o.description } : {}),
    alternates: {
      canonical: url,
      languages: { he: `${BASE_URL}/he${path}`, ar: `${BASE_URL}/ar${path}`, 'x-default': `${BASE_URL}/he${path}` },
    },
    openGraph: {
      type: 'website',
      siteName: l === 'ar' ? 'حلويات دالية الكرمل' : 'ממתקי דלית אל כרמל',
      locale: l === 'ar' ? 'ar_IL' : 'he_IL',
      url,
      ...(o.title ? { title: o.title } : {}),
      ...(o.description ? { description: o.description } : {}),
      images: [{ url: o.image ?? SHARE_IMAGE }],
    },
    twitter: { card: 'summary_large_image', images: [o.image ?? SHARE_IMAGE] },
  };
}
