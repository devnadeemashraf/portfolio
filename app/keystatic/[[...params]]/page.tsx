import { notFound } from 'next/navigation';
import { keystaticEnabled } from '@/lib/keystatic-enabled';
import KeystaticApp from './KeystaticApp';

export default function KeystaticPage() {
  if (!keystaticEnabled) notFound();
  return <KeystaticApp />;
}
