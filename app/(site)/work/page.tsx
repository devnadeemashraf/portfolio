import type { Metadata } from 'next';
import { PageSky } from '@/components/PageSky';
import { Ledger } from '@/components/Ledger';
import { Close } from '@/components/Close';
import { Timeline } from '@/components/Timeline';
import { getEntries, getExperience, getUi } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Work',
  description: 'My three roles in freight-tech, what the work changed, and the tooling I built there and open-sourced.',
  alternates: { canonical: '/work' },
};

export default async function WorkPage() {
  const [experience, entries, ui] = await Promise.all([getExperience(), getEntries(), getUi()]);
  const atWork = entries.filter((e) => e.origin === 'work');

  return (
    <>
      <PageSky title={ui.pages.workTitle} lead={ui.pages.workLead} />
      <div className="ground">
        <section className="wrap section work-split" aria-labelledby="stints-title">
          <div className="section-head work-head">
            <h2 id="stints-title" className="section-title">{ui.pages.rolesTitle}</h2>
          </div>
          <Timeline roles={experience} />
        </section>
        {atWork.length > 0 && (
          <section className="wrap section" aria-labelledby="tooling-title">
            <div className="section-head">
              <h2 id="tooling-title" className="section-title">{ui.pages.toolingTitle}</h2>
            </div>
            <Ledger entries={atWork} filters={false} label="Tooling built at work" />
          </section>
        )}
      </div>
      <Close />
    </>
  );
}
