import { adminRefusal } from '@/lib/server/admin';
import { q } from '@/lib/server/db';

export const dynamic = 'force-dynamic';

/**
 * GET: a backup file for the shop to keep. Products, customers, orders and
 * past broadcasts, as one JSON file. Uploaded photos are listed by id only
 * (the pictures themselves stay in the database).
 */
export async function GET() {
  const no = await adminRefusal();
  if (no) return no;
  const [products, customers, orders, broadcasts, images] = await Promise.all([
    q('select * from products order by sort, slug'),
    q('select * from customers order by id'),
    q('select * from orders order by id'),
    q('select * from broadcasts order by id'),
    q('select id, mime, created_at from images order by created_at'),
  ]);
  const day = new Date().toISOString().slice(0, 10);
  return new Response(JSON.stringify({ madeAt: new Date().toISOString(), products, customers, orders, broadcasts, images }, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="mamtaki-dalia-backup-${day}.json"`,
      'Cache-Control': 'no-store',
    },
  });
}
