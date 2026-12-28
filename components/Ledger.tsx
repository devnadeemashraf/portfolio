'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useId, useState } from 'react';
import { ArrowUpRight } from './Icons';
import { Unbuilt } from './Unbuilt';

export type Entry = {
  key: string;
  href?: string;
  external?: boolean;
  when: string;
  title: string;
  summary: string;
  kind: string;
  note?: string;
  /** A tall capture of the live site or app, seen through a window in the row. */
  shot?: string;
  /** Nothing public to show: the caption of the dotted building card that takes the window's place. */
  unbuilt?: string;
  /** The work is finished, it just has no screen: draw a standing house, varied by this number. */
  standing?: number;
};

/**
 * The almanac ledger: one tabular grid for every dated thing on the site.
 * Filters are plain toggle buttons; the list is always fully rendered for no-JS and crawlers.
 */
export function Ledger({ entries, filters = true, label }: { entries: Entry[]; filters?: boolean; label: string }) {
  const kinds = [...new Set(entries.map((e) => e.kind))];
  const [kind, setKind] = useState<string | null>(null);
  const shown = kind ? entries.filter((e) => e.kind === kind) : entries;
  const id = useId();
  const hasShots = entries.some((e) => e.shot || e.unbuilt);

  return (
    <div className="ledger" data-shots={hasShots || undefined}>
      {filters && kinds.length > 1 && (
        <div className="ledger-filters" role="group" aria-label={`Filter ${label}`}>
          <button type="button" aria-pressed={kind === null} onClick={() => setKind(null)}>
            All <span className="count">{entries.length}</span>
          </button>
          {kinds.map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
              {k} <span className="count">{entries.filter((e) => e.kind === k).length}</span>
            </button>
          ))}
        </div>
      )}
      <div className="ledger-head" aria-hidden="true">
        <span>When</span>
        <span>Entry</span>
        <span>Kind</span>
      </div>
      <ol className="ledger-rows" aria-label={label} id={id} aria-live="polite">
        {shown.map((e) => {
          const body = (
            <>
              <span className="l-when">{e.when}</span>
              <span className="l-main">
                <span className="l-title">{e.title}</span>
                <span className="l-summary">{e.summary}</span>
              </span>
              {e.shot && (
                <span className="l-shot">
                  {/* the title and summary beside it already name the project */}
                  <Image src={e.shot} alt="" fill sizes="(max-width: 760px) 92vw, 17rem" />
                </span>
              )}
              {e.unbuilt && <Unbuilt note={e.unbuilt} standing={e.standing} className="l-shot" />}
              <span className="l-kind">
                {e.kind}
                {e.note && <span className="l-note">{e.note}</span>}
              </span>
              <span className="l-go" aria-hidden="true"><ArrowUpRight size={18} /></span>
            </>
          );
          return (
            <li key={e.key}>
              {e.href ? (
                e.external ? (
                  <a className="l-row" href={e.href} target="_blank" rel="noopener noreferrer">{body}</a>
                ) : (
                  <Link className="l-row" href={e.href}>{body}</Link>
                )
              ) : (
                <div className="l-row l-static">{body}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
