import type { Metadata } from 'next';
import { PageSky } from '@/components/PageSky';
import { Ledger } from '@/components/Ledger';
import { Close } from '@/components/Close';
import { Rss } from '@/components/Icons';
import { formatDay, getLogs, getUi } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Build logs',
  description: 'Long-form stories of how I built things, start to finish: the decisions, the dead ends and the trade-offs.',
  alternates: { canonical: '/logs', types: { 'application/rss+xml': '/logs/rss.xml' } },
};

export default async function LogsPage() {
  const [logs, ui] = await Promise.all([getLogs(), getUi()]);
  const entries = logs.map((l) => ({
    key: l.slug,
    href: `/logs/${l.slug}`,
    when: formatDay(l.date),
    title: l.title,
    summary: l.summary,
    kind: l.tags[0] ?? 'Build log',
    note: `${l.minutes} ${ui.reading.minRead}`,
  }));

  return (
    <>
      <PageSky
        title={ui.pages.logsTitle}
        lead={ui.pages.logsLead}
        meta={<a href="/logs/rss.xml" className="crumb"><Rss size={16} /> {ui.actions.rss}</a>}
      />
      <div className="ground">
        <section className="wrap section" aria-label="All build logs">
          <Ledger entries={entries} label="Build logs" />
        </section>
      </div>
      <Close />
    </>
  );
}
