'use client';

import { forwardRef } from 'react';
import { Close } from './Icons';
import { EmailCopy } from './EmailCopy';
import { ResumeButton, type Resume } from './ResumeButton';

export type GlanceData = {
  title: string;
  available: boolean;
  availableLabel: string;
  rows: { key: string; label: string; value: string }[];
  labels: { stack: string; whyMe: string; resume: string; close: string; copy: string; copied: string };
  stack: string[];
  qualities: { title: string; text: string }[];
  resumes: Resume[];
  email: string;
  book: { url: string; label: string; title?: string };
};

/** Conditions at a glance: the recruiter summary, as a forecast sheet. */
export const Glance = forwardRef<HTMLDialogElement, { data: GlanceData }>(function Glance({ data }, ref) {
  return (
    <dialog
      ref={ref}
      id="glance"
      className="sheet sheet-glance"
      aria-labelledby="glance-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="sheet-head">
        <h2 id="glance-title" className="sheet-title">{data.title}</h2>
        <form method="dialog">
          <button className="btn btn-quiet" aria-label={data.labels.close}><Close size={20} /></button>
        </form>
      </div>

      {data.available && (
        <p className="status">{data.availableLabel}</p>
      )}

      <GlanceTable rows={data.rows} stack={data.stack} stackLabel={data.labels.stack} />

      <h3 className="sheet-sub">{data.labels.whyMe}</h3>
      <ol className="qualities">
        {data.qualities.map((q) => (
          <li key={q.title}>
            <strong>{q.title}</strong>
            <span>{q.text}</span>
          </li>
        ))}
      </ol>

      <div className="sheet-actions">
        <a className="btn btn-sun" href={data.book.url} target="_blank" rel="noopener noreferrer" data-track="book_click" data-label={data.book.title}>
          {data.book.label}
        </a>
        <ResumeButton resumes={data.resumes} label={data.labels.resume} />
      </div>
      <EmailCopy email={data.email} copy={data.labels.copy} copied={data.labels.copied} />
    </dialog>
  );
});

export function GlanceTable({ rows, stack, stackLabel }: { rows: { label: string; value: string }[]; stack?: string[]; stackLabel?: string }) {
  return (
    <dl className="glance-table">
      {rows.map((r) => (
        <div key={r.label}>
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
      {stack && stack.length > 0 && (
        <div>
          <dt>{stackLabel}</dt>
          <dd>
            <ul className="tags">{stack.map((s) => <li key={s}>{s}</li>)}</ul>
          </dd>
        </div>
      )}
    </dl>
  );
}

export function OpenGlance({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      className={className}
      data-track="glance_open"
      onClick={() => (document.getElementById('glance') as HTMLDialogElement | null)?.showModal()}
    >
      {children}
    </button>
  );
}
