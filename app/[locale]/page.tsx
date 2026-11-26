import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { BASE_URL, SHARE_IMAGE, pageMeta } from '@/lib/seo';
import { SOCIAL_STATS } from '@/lib/social';
import { Header } from '@/components/layout/Header';
import { HeroPull } from '@/components/home/HeroPull';
import { OvenStrip } from '@/components/home/OvenStrip';
import { Statement } from '@/components/home/Statement';
import { Chapters } from '@/components/home/Chapters';
import { MenuGallery } from '@/components/home/MenuGallery';
import { SocialStats } from '@/components/home/SocialStats';
import { Reviews } from '@/components/home/Reviews';
import { OrderBand } from '@/components/home/OrderBand';
import { Showcase } from '@/components/home/Showcase';
import { Place } from '@/components/home/Place';
import { Footer } from '@/components/layout/Footer';
import type { Locale } from '@/i18n/locales';

/**
 * Home, the story top to bottom: the Pull (kanafeh), fresh-today strip,
 * one sentence about the kitchen, three house desserts as chapters, the
 * menu by arch, followers and customer reviews, events and trays, the
 * shop window, the village + contact.
 */
export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, '', {
    title: locale === 'ar' ? 'حلويات دالية الكرمل · كنافة وبقلاوة أبو حسن' : 'ממתקי דלית אל כרמל · כנאפה ובקלאווה של אבו חסן',
    description:
      locale === 'ar'
        ? 'كنافة ساخنة، بقلاوة بالفستق الحلبي، صواني ليالي بيروت وحلويات من صنع العائلة في دالية الكرمل. طلب عبر الموقع، توصيل واستلام من المحل.'
        : 'כנאפה חמה, בקלאווה ופיסטוק חלבי, מגשי לילות ביירות וקינוחים מעשה ידי המשפחה בדלית אל כרמל. הזמנה באתר, משלוחים ואיסוף מהחנות.',
  });
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ar = locale === 'ar';

  // The shop's details in the form search engines read. Only facts the site already shows.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    '@id': `${BASE_URL}/#shop`,
    name: ar ? 'حلويات دالية الكرمل' : 'ממתקי דלית אל כרמל',
    alternateName: ['Mamtaki Dalia', ar ? 'أبو حسن' : 'אבו חסן'],
    url: `${BASE_URL}/${ar ? 'ar' : 'he'}`,
    image: `${BASE_URL}${SHARE_IMAGE}`,
    logo: `${BASE_URL}/images/logo-512.webp`,
    telephone: '+972-52-598-6266',
    servesCuisine: ar ? 'حلويات شرقية' : 'מתוקים מזרחיים',
    priceRange: '₪₪',
    address: {
      '@type': 'PostalAddress',
      streetAddress: ar ? 'شارع دالية 10' : 'רחוב דליה 10',
      addressLocality: ar ? 'دالية الكرمل' : 'דלית אל כרמל',
      addressCountry: 'IL',
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:00', closes: '22:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Friday', 'Saturday'], opens: '10:00', closes: '22:00' },
    ],
    sameAs: SOCIAL_STATS.map((s) => s.url),
  };

  return (
    <>
      <Header overHero={false} />
      <main className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <HeroPull />
        <OvenStrip />
        <Statement />
        <Chapters />
        <MenuGallery />
        <SocialStats />
        <Reviews />
        <OrderBand />
        <Showcase />
        <Place />
      </main>
      <Footer locale={locale as Locale} />
    </>
  );
}
