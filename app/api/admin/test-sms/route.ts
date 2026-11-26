import { adminRefusal } from '@/lib/server/admin';
import { allow, sendSms, shopPhones, shopPhoneState, smsEnabled } from '@/lib/server/sms';

export const dynamic = 'force-dynamic';

const mask = (p: string) => p.slice(0, 3) + '-•••••' + p.slice(-2);

/**
 * POST: staff ask for a test message to the shop phone, the one that hears
 * about new orders. Answers with what happened in plain Hebrew, and the
 * SMS provider's own reply for whoever maintains the site.
 */
export async function POST() {
  const no = await adminRefusal();
  if (no) return no;
  if (!smsEnabled()) return Response.json({ message: 'שירות ה-SMS לא מחובר.' }, { status: 503 });
  const state = shopPhoneState();
  if (state === 'missing') return Response.json({ message: 'לא הוגדר מספר טלפון לחנות (המשתנה ORDER_SMS_TO ב-Railway).' }, { status: 400 });
  if (state === 'invalid') return Response.json({ message: 'המספר שהוגדר לחנות אינו מספר נייד ישראלי (צריך להתחיל ב-05). יש לתקן את ORDER_SMS_TO ב-Railway.' }, { status: 400 });
  if (!allow('test-sms', 3, 600_000)) return Response.json({ message: 'נשלחו כבר שלוש הודעות בדיקה. נסו שוב בעוד עשר דקות.' }, { status: 429 });
  const to = shopPhones();
  try {
    const reply = await sendSms({ to, body: 'הודעת בדיקה מאתר ממתקי דלית אל כרמל. אם קיבלתם אותה, הודעות על הזמנות חדשות יגיעו לכאן.', label: 'Shop phone test' });
    return Response.json({ ok: true, to: to.map(mask), reply });
  } catch (e) {
    return Response.json({ message: 'השליחה נכשלה אצל ספק ה-SMS.', to: to.map(mask), reply: e instanceof Error ? e.message.slice(0, 300) : '' }, { status: 502 });
  }
}
