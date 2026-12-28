import { Sky } from './sky/Sky';
import { EmailCopy } from './EmailCopy';
import { ArrowUpRight } from './Icons';
import { SocialLinks } from './SocialLinks';
import type { Social } from '@/lib/socials';

type Booking = { title: string; minutes: number; summary: string; url: string; primary: boolean };

/** Every page ends under the same sky as the top (Rumi stays up there): the close, the booking options, and the way to write to me. */
export function NightClose({
  headline,
  lead,
  bookLabel,
  booking,
  email,
  socials,
  socialsLabel,
  rssLabel,
  full = false,
  colophon,
  otherWays,
  copy,
  copied,
}: {
  headline: string;
  lead: string;
  bookLabel: string;
  booking: Booking[];
  email: string;
  socials: readonly Social[];
  socialsLabel: string;
  rssLabel: string;
  full?: boolean;
  colophon: string;
  otherWays: string;
  copy: string;
  copied: string;
}) {
  const primary = booking.find((b) => b.primary) ?? booking[0];
  const others = booking.filter((b) => b !== primary);

  return (
    <section className="night-close" aria-labelledby="close-title" id="contact">
      <Sky variant="hero" className="close-sky" rumi={false} morph={false}>
        <div className="wrap close-inner">
          <h2 id="close-title" className="close-title">{headline}</h2>
          <p className="close-lead">{lead}</p>
          <div className="close-actions">
            {primary && (
              <a className="btn btn-sun btn-lg" href={primary.url} target="_blank" rel="noopener noreferrer" data-track="book_click" data-label={primary.title}>
                {bookLabel}
              </a>
            )}
            <EmailCopy email={email} big copy={copy} copied={copied} />
          </div>
        </div>
      </Sky>

      <div className="ground close-ground">
        <div className="wrap">
          {full && others.length > 0 && (
            <div className="meet">
              <h3 className="meet-title">{otherWays}</h3>
              <ul className="meet-list">
                {others.map((b) => (
                  <li key={b.url}>
                    <a href={b.url} target="_blank" rel="noopener noreferrer" data-track="book_click" data-label={b.title}>
                      <span className="meet-min">{b.minutes} min</span>
                      <span className="meet-name">{b.title}</span>
                      <span className="meet-sum">{b.summary}</span>
                      <ArrowUpRight size={18} className="meet-go" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <footer className="footer">
            <nav aria-label={socialsLabel}>
              <SocialLinks items={socials} rss={{ href: '/logs/rss.xml', label: rssLabel }} />
            </nav>
            <p className="colophon">{colophon}</p>
          </footer>
        </div>
      </div>
    </section>
  );
}
