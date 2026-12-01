import { notFound } from 'next/navigation';

/** Any address the site does not know ends at the site's own "not found" page. */
export default function UnknownPage() {
  notFound();
}
