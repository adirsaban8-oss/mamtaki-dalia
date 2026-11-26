import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { pageMeta } from '@/lib/seo';
import { Header } from '@/components/layout/Header';
import { ShopContent } from '@/components/shop/ShopContent';
import { Footer } from '@/components/layout/Footer';
import { OrderBand } from '@/components/home/OrderBand';
import type { Locale } from '@/i18n/locales';

export async function generateMetadata({ params }: PageProps<'/[locale]/shop'>): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, '/shop', {
    title: locale === 'ar' ? 'القائمة والأسعار · كنافة، بقلاوة وحلويات' : 'הקטלוג והמחירים · כנאפה, בקלאווה וקינוחים',
    description:
      locale === 'ar'
        ? 'كل حلويات دالية الكرمل مع الأسعار: بقلاوة بالكيلو، كنافة، صواني ليالي بيروت، حلويات وكعك. اطلبوا عبر الموقع.'
        : 'כל המתוקים של ממתקי דלית אל כרמל עם מחירים: בקלאווה במשקל, כנאפה, מגשי לילות ביירות, קינוחים ועוגות. מזמינים באתר.',
  });
}

export default async function ShopPage({ params }: PageProps<'/[locale]/shop'>) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header overHero={false} />
      <main className="flex-1 pt-24 md:pt-28">
        <ShopContent locale={locale as Locale} />
        <OrderBand />
      </main>
      <Footer locale={locale as Locale} />
    </>
  );
}
