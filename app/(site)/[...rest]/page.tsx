import { notFound } from 'next/navigation';

export const metadata = { title: 'Page not found', robots: { index: false } };

// Unmatched URLs inside the site render the branded 404.
export default function CatchAll() {
  notFound();
}
