import type { Translated } from '@/lib/mockData';

/**
 * Delivery areas, as defined by the owner: North, Gush Dan, Center and
 * the Sharon, no South.
 *
 * Delivery days (owner, 26.11.2026): Tuesday for the North, Wednesday for
 * the Center. The Sharon and Gush Dan are counted with the Center.
 * An order of SPECIAL_DELIVERY_FROM or more can be arranged for another day.
 */
export const SPECIAL_DELIVERY_FROM = 300;
export type ZoneId = 'north' | 'sharon' | 'dan' | 'center';

export type Zone = {
  id: ZoneId;
  name: Translated;
  /** Fixed delivery days, e.g. { he: 'ימי ב׳ ו־ה׳', ar: '…' }. */
  days?: Translated;
  /** The fixed delivery day as a number, Sunday = 0. */
  weekday?: number;
  /** The day's name, for sentences ("יום שלישי"). */
  dayName?: Translated;
  /** [Hebrew, Arabic] place names used by the "do you deliver to me?" check. */
  places: [string, string][];
};

export const zones: Zone[] = [
  {
    id: 'north',
    name: { he: 'צפון', ar: 'الشمال' },
    days: { he: 'משלוחים בימי שלישי.', ar: 'التوصيل أيام الثلاثاء.' },
    weekday: 2,
    dayName: { he: 'יום שלישי', ar: 'يوم الثلاثاء' },
    places: [
      ['חיפה', 'حيفا'], ['קריית אתא', 'كريات آتا'], ['קריית ביאליק', 'كريات بياليك'],
      ['קריית מוצקין', 'كريات موتسكين'], ['קריית ים', 'كريات يام'], ['טירת כרמל', 'طيرة الكرمل'],
      ['נשר', 'نيشر'], ['דלית אל כרמל', 'دالية الكرمل'], ['עספיא', 'عسفيا'], ['עכו', 'عكا'],
      ['נהריה', 'نهاريا'], ['כרמיאל', 'كرمئيل'], ['מעלות תרשיחא', 'معالوت ترشيحا'], ['נצרת', 'الناصرة'],
      ['נוף הגליל', 'نوف هجليل'], ['עפולה', 'العفولة'], ['טבריה', 'طبريا'], ['צפת', 'صفد'],
      ['יקנעם', 'يوكنعام'], ['שפרעם', 'شفاعمرو'], ['סכנין', 'سخنين'], ['טמרה', 'طمرة'],
      ['מגדל העמק', 'مجدال هعيمك'], ['בית שאן', 'بيسان'], ['קצרין', 'كتسرين'],
      ['זכרון יעקב', 'زخرون يعكوف'], ['פרדס חנה כרכור', 'برديس حنا كركور'],
      ['אום אל פחם', 'أم الفحم'], ['באקה אל גרבייה', 'باقة الغربية'], ['ג׳סר א-זרקא', 'جسر الزرقاء'],
      ['פוריידיס', 'الفريديس'], ['מגאר', 'المغار'], ['ירכא', 'يركا'], ['בית ג׳ן', 'بيت جن'],
      ['כפר יאסיף', 'كفر ياسيف'], ['ג׳דיידה מכר', 'جديدة المكر'], ['עראבה', 'عرابة'],
      ['ריינה', 'الرينة'], ['כפר כנא', 'كفر كنا'], ['יפיע', 'يافة الناصرة'], ['עילבון', 'عيلبون'],
      ['מג׳דל שמס', 'مجدل شمس'], ['קריית שמונה', 'كريات شمونة'],
    ],
  },
  {
    id: 'sharon',
    name: { he: 'השרון', ar: 'الشارون' },
    days: { he: 'משלוחים בימי רביעי.', ar: 'التوصيل أيام الأربعاء.' },
    weekday: 3,
    dayName: { he: 'יום רביעי', ar: 'يوم الأربعاء' },
    places: [
      ['נתניה', 'نتانيا'], ['חדרה', 'الخضيرة'], ['הרצליה', 'هرتسليا'], ['רעננה', 'رعنانا'],
      ['כפר סבא', 'كفار سابا'], ['הוד השרון', 'هود هشارون'], ['רמת השרון', 'رمات هشارون'],
      ['אבן יהודה', 'إيفن يهودا'], ['כפר יונה', 'كفار يونا'], ['קדימה צורן', 'كديما تسوران'],
      ['טייבה', 'الطيبة'], ['טירה', 'الطيرة'], ['קלנסווה', 'قلنسوة'], ['ג׳לג׳וליה', 'جلجولية'],
      ['כוכב יאיר צור יגאל', 'كوخاف يائير'], ['אור עקיבא', 'أور عكيفا'], ['קיסריה', 'قيسارية'],
    ],
  },
  {
    id: 'dan',
    name: { he: 'גוש דן', ar: 'غوش دان' },
    days: { he: 'משלוחים בימי רביעי.', ar: 'التوصيل أيام الأربعاء.' },
    weekday: 3,
    dayName: { he: 'יום רביעי', ar: 'يوم الأربعاء' },
    places: [
      ['תל אביב', 'تل أبيب'], ['יפו', 'يافا'], ['רמת גן', 'رمات غان'], ['גבעתיים', 'جفعاتايم'],
      ['בני ברק', 'بني براك'], ['חולון', 'حولون'], ['בת ים', 'بات يام'], ['פתח תקווה', 'بيتح تكفا'],
      ['ראשון לציון', 'ريشون لتسيون'], ['אור יהודה', 'أور يهودا'], ['קריית אונו', 'كريات أونو'],
      ['יהוד מונוסון', 'يهود'], ['גבעת שמואל', 'جفعات شموئيل'], ['אזור', 'أزور'],
    ],
  },
  {
    id: 'center',
    name: { he: 'מרכז', ar: 'المركز' },
    days: { he: 'משלוחים בימי רביעי.', ar: 'التوصيل أيام الأربعاء.' },
    weekday: 3,
    dayName: { he: 'יום רביעי', ar: 'يوم الأربعاء' },
    places: [
      ['רחובות', 'رحوفوت'], ['נס ציונה', 'نيس تسيونا'], ['לוד', 'اللد'], ['רמלה', 'الرملة'],
      ['מודיעין', 'موديعين'], ['ראש העין', 'روش هعاين'], ['שוהם', 'شوهام'], ['יבנה', 'يبنه'],
      ['גדרה', 'غديرا'], ['באר יעקב', 'بئير يعكوف'], ['אלעד', 'إلعاد'], ['כפר קאסם', 'كفر قاسم'],
      ['קריית עקרון', 'كريات عكرون'], ['מזכרת בתיה', 'مزكيرت باتيا'], ['גני תקווה', 'جاني تكفا'],
    ],
  },
];

/** The owner does not deliver to the South. */
export const notServed: [string, string][] = [
  ['באר שבע', 'بئر السبع'], ['אשדוד', 'أسدود'], ['אשקלון', 'عسقلان'], ['אילת', 'إيلات'],
  ['דימונה', 'ديمونا'], ['קריית גת', 'كريات غات'], ['שדרות', 'سديروت'], ['נתיבות', 'نتيفوت'],
  ['אופקים', 'أوفاكيم'], ['ערד', 'عراد'], ['רהט', 'رهط'], ['מצפה רמון', 'متسبي رامون'],
];

/** Strip quotes, geresh, hyphens and spaces so "ג'סר א-זרקא" ≈ "גסר אזרקא". */
export function normalizePlace(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[׳'"״`\---.,()]/g, '')
    .replace(/\s+/g, '')
    .replace(/^ال/, '');
}

/** Today's date in Israel plus `days`, as YYYY-MM-DD. */
export function israelDate(days = 0): string {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(new Date());
  const d = new Date(today + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
/** Orders are taken for two days ahead at the earliest, and three months at the latest. */
export const EARLIEST_DAYS = 2;
export const LATEST_DAYS = 90;

/** The weekday (Sunday = 0) of a date written as YYYY-MM-DD. */
export const weekdayOf = (iso: string): number => new Date(iso + 'T12:00:00Z').getUTCDay();

/** The first date on the given weekday, on or after `from` (YYYY-MM-DD). */
export function nextOn(weekday: number, from: string): string {
  const d = new Date(from + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + ((weekday - d.getUTCDay() + 7) % 7));
  return d.toISOString().slice(0, 10);
}

export type PlaceMatch =
  | { kind: 'served'; zone: Zone; place: [string, string] }
  | { kind: 'south'; place: [string, string] }
  | { kind: 'unknown' };

export function findPlace(query: string): PlaceMatch {
  const q = normalizePlace(query);
  if (q.length < 2) return { kind: 'unknown' };
  const hit = (p: [string, string]) =>
    p.some((name) => {
      const n = normalizePlace(name);
      return n === q || (q.length >= 3 && (n.startsWith(q) || q.startsWith(n)));
    });
  for (const zone of zones) {
    const place = zone.places.find(hit);
    if (place) return { kind: 'served', zone, place };
  }
  const south = notServed.find(hit);
  if (south) return { kind: 'south', place: south };
  return { kind: 'unknown' };
}
