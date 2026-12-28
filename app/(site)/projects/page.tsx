import type { Metadata } from 'next';
import { PageSky } from '@/components/PageSky';
import { Ledger } from '@/components/Ledger';
import { Close } from '@/components/Close';
import { getEntries, getUi } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Side projects and open-source tools, each with the decisions behind it.',
  alternates: { canonical: '/projects' },
};

export default async function ProjectsPage() {
  const [entries, ui] = await Promise.all([getEntries(), getUi()]);
  const built = entries.filter((e) => e.kind !== 'Build log');

  return (
    <>
      <PageSky title={ui.pages.projectsTitle} lead={ui.pages.projectsLead} />
      <div className="ground">
        <section className="wrap section" aria-label="Projects and open source">
          <Ledger entries={built} label="Projects" />
        </section>
      </div>
      <Close />
    </>
  );
}
