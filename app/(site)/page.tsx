import { Fragment } from 'react';
import Link from 'next/link';
import { Sky } from '@/components/sky/Sky';
import { Almanac } from '@/components/sky/Almanac';
import { Ledger } from '@/components/Ledger';
import { GlanceTable, OpenGlance } from '@/components/Glance';
import { Close } from '@/components/Close';
import { ResumeButton } from '@/components/ResumeButton';
import { ArrowRight } from '@/components/Icons';
import { getEntries, getExperience, getHome, getProfile, getSocials, getUi } from '@/lib/content';
import { getGlance } from '@/lib/site';
import { Timeline } from '@/components/Timeline';
import { personJsonLd, websiteJsonLd } from '@/lib/jsonld';

export default async function Home() {
  const [p, home, ui, entries, experience, socials, glance] = await Promise.all([
    getProfile(), getHome(), getUi(), getEntries(), getExperience(), getSocials(), getGlance(),
  ]);
  const words = p.name.split(' ');
  const glanceRows = glance.rows.filter((r) => ['lookingFor', 'experience', 'notice', 'relocation'].includes(r.key));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([personJsonLd(p, socials), websiteJsonLd(p.name)]) }}
      />

      <Sky variant="hero" as="section" labelledBy="hero-title">
        <div className="wrap hero-inner">
          <div>
            <h1 id="hero-title" className="hero-name">
              {words.map((w, i) => (
                <Fragment key={w}>
                  <span className="w">
                    <span style={{ ['--i' as string]: i }}>{w}</span>
                  </span>
                  {i < words.length - 1 ? ' ' : ''}
                </Fragment>
              ))}
              <span className="sr-only">, {p.role}</span>
            </h1>
            <p className="hero-role">{home.heroLine}</p>
            <div className="hero-cta">
              <ResumeButton resumes={glance.resumes} label={ui.actions.heroResume} className="btn btn-sun btn-lg" />
              <Link className="btn btn-line btn-lg" href="/logs">
                {ui.nav.logs} <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="hero-foot">
            <Almanac
              place={{ city: p.city, lat: Number(p.skyLat), lng: Number(p.skyLng), timeZone: p.timeZone }}
              labels={{ yourSky: ui.almanac.yourSky, dial: ui.almanac.dial, now: ui.almanac.now }}
            />
          </div>
        </div>
      </Sky>

      <div className="ground">
        <section className="wrap section intro" aria-labelledby="glance-home">
          <p className="intro-text">{home.intro}</p>
          <div className="intro-glance">
            <h2 id="glance-home">{home.glanceTitle}</h2>
            <GlanceTable rows={glanceRows} />
            <div className="actions">
              <OpenGlance className="btn btn-line">{ui.actions.fullSummary}</OpenGlance>
              <ResumeButton resumes={glance.resumes} label={ui.actions.resume} className="btn btn-quiet" />
            </div>
          </div>
        </section>

        <section className="wrap section" aria-labelledby="ledger-title">
          <div className="section-head">
            <h2 id="ledger-title" className="section-title">{home.ledgerTitle}</h2>
            <p className="section-lead">{home.ledgerLead}</p>
          </div>
          <Ledger entries={entries.slice(0, 4)} filters={false} label={home.ledgerTitle} />
          <p className="ledger-more">
            <Link className="link-u" href="/projects">{ui.pages.projectsTitle}</Link>
            <Link className="link-u" href="/logs">{ui.pages.logsTitle}</Link>
          </p>
        </section>

        <section className="wrap section work-split" aria-labelledby="work-title">
          <div className="section-head work-head">
            <h2 id="work-title" className="section-title">{home.workTitle}</h2>
            <p className="section-lead">{home.workLead}</p>
            <p className="after-link">
              <Link className="link-u" href="/work">{ui.pages.workToolingLink}</Link>
            </p>
          </div>
          <Timeline roles={experience} brief />
        </section>
      </div>

      <Close home />
    </>
  );
}
