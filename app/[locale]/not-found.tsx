import { getLocale } from 'next-intl/server';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Link } from '@/i18n/navigation';

/** The site's own "not found" page, in the visitor's language. */
export default async function NotFound() {
  const locale = (await getLocale()) === 'ar' ? 'ar' : 'he';
  const ar = locale === 'ar';
  const displayFont = ar ? 'font-display-ar' : 'font-display-he';
  return (
    <>
      <Header overHero={false} />
      <main className="flex-1 pt-28 md:pt-36 pb-20 bg-page">
        <div className="mx-auto max-w-2xl px-5 md:px-10 py-16 md:py-24 text-center">
          <p className="font-display-en text-[12px] tracking-eyebrow uppercase text-gold-deep">404</p>
          <h1 className={`mt-6 ${displayFont} font-black text-3xl md:text-4xl text-heading text-balance`}>
            {ar ? 'الصفحة غير موجودة' : 'העמוד לא נמצא'}
          </h1>
          <p className="mt-4 text-base text-ink/70 leading-relaxed">
            {ar ? 'ربما تغيّر العنوان أو أُزيل المنتج من القائمة.' : 'ייתכן שהכתובת השתנתה או שהמוצר הוסר מהקטלוג.'}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-base font-semibold">
            <Link href="/shop" className="text-gold underline underline-offset-4 hover:text-gold-light">
              {ar ? 'إلى القائمة' : 'לקטלוג'}
            </Link>
            <Link href="/" className="text-gold underline underline-offset-4 hover:text-gold-light">
              {ar ? 'إلى الصفحة الرئيسية' : 'לעמוד הבית'}
            </Link>
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
