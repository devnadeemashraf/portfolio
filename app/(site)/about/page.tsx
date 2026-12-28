import type { Metadata } from 'next';
import { PageSky } from '@/components/PageSky';
import { Close } from '@/components/Close';
import { ResumeButton } from '@/components/ResumeButton';
import { GlanceTable, OpenGlance } from '@/components/Glance';
import { getAbout, getHome, getProfile, getUi } from '@/lib/content';
import { getGlance } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'How I work, the rules I keep, the tools I reach for, and what I care about outside the code.',
  alternates: { canonical: '/about' },
};

export default async function AboutPage() {
  const [about, home, profile, ui, glance] = await Promise.all([getAbout(), getHome(), getProfile(), getUi(), getGlance()]);

  return (
    <>
      <PageSky title={ui.pages.aboutTitle} lead={ui.pages.aboutLead} />
      <div className="ground">
        <section className="wrap section intro" aria-labelledby="about-glance">
          <p className="intro-text">{profile.lead}</p>
          <div className="intro-glance">
            <h2 id="about-glance">{home.glanceTitle}</h2>
            <GlanceTable rows={glance.rows} stack={glance.stack} stackLabel={glance.labels.stack} />
            <div className="actions">
              <OpenGlance className="btn btn-line">{ui.actions.fullSummary}</OpenGlance>
              <ResumeButton resumes={glance.resumes} label={ui.actions.resume} className="btn btn-quiet" />
            </div>
          </div>
        </section>

        <section className="wrap section" aria-labelledby="rules-title">
          <div className="section-head">
            <h2 id="rules-title" className="section-title">{home.rulesTitle}</h2>
            <p className="section-lead">{home.rulesLead}</p>
          </div>
          <ul className="rules">
            {about.principles.map((r) => (
              <li key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap section" aria-labelledby="stack-title">
          <div className="section-head">
            <h2 id="stack-title" className="section-title">{ui.pages.stackTitle}</h2>
          </div>
          <dl className="glance-table">
            {about.stackGroups.map((g) => (
              <div key={g.name}>
                <dt>{g.name}</dt>
                <dd><ul className="tags">{g.tools.map((t) => <li key={t}>{t}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="wrap section" aria-labelledby="offclock-title">
          <div className="section-head">
            <h2 id="offclock-title" className="section-title">{home.offClockTitle}</h2>
            <p className="section-lead">{home.offClockLead}</p>
          </div>
          <dl className="glance-table interests">
            {about.interests.map((it) => (
              <div key={it.label}><dt>{it.label}</dt><dd>{it.note}</dd></div>
            ))}
          </dl>
        </section>
      </div>
      <Close />
    </>
  );
}
