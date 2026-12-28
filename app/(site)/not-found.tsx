import Link from 'next/link';
import { Sky } from '@/components/sky/Sky';
import { ArrowLeft } from '@/components/Icons';
import { getUi } from '@/lib/content';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default async function NotFound() {
  const ui = await getUi();
  return (
    <Sky variant="hero" phase="night" as="section" labelledBy="nf-title">
      <div className="wrap notfound-inner">
        <h1 id="nf-title" className="page-title">{ui.pages.notFoundTitle}</h1>
        <p className="page-lead">{ui.pages.notFoundLead}</p>
        <p>
          <Link href="/" className="btn btn-sun btn-lg"><ArrowLeft size={18} /> {ui.actions.backHome}</Link>
        </p>
      </div>
    </Sky>
  );
}
