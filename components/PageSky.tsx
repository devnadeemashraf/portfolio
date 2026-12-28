import Link from 'next/link';
import type { ReactNode } from 'react';
import { Sky } from './sky/Sky';
import { ArrowLeft } from './Icons';

/** The short sky every inner page opens under. */
export function PageSky({
  title,
  lead,
  back,
  meta,
  stack,
}: {
  title: string;
  lead?: string;
  back?: { href: string; label: string };
  meta?: ReactNode;
  /** Stack and tools, shown as chips right under the title. */
  stack?: { label: string; items: readonly string[] };
}) {
  return (
    <Sky variant="page" as="header" labelledBy="page-title">
      <div className="wrap page-head-inner">
        {back && (
          <Link href={back.href} className="crumb">
            <ArrowLeft size={16} /> {back.label}
          </Link>
        )}
        <h1 id="page-title" className="page-title">{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
        {stack && stack.items.length > 0 && (
          <div className="stack-row">
            <span className="stack-label" id="stack-label">{stack.label}</span>
            <ul className="chips" aria-labelledby="stack-label">
              {stack.items.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
          </div>
        )}
        {meta && <div className="page-meta">{meta}</div>}
      </div>
    </Sky>
  );
}
