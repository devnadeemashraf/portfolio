'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Download } from './Icons';

export type Resume = { label: string; href: string };

/**
 * One résumé: a plain download link. Two or more: a menu button that lists them.
 * The menu closes on Escape, on outside click, and after choosing.
 */
export function ResumeButton({ resumes, label, className = 'btn btn-line' }: { resumes: Resume[]; label: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    wrap.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (resumes.length === 0) return null;

  if (resumes.length === 1) {
    const r = resumes[0]!;
    return (
      <a className={className} href={r.href} download data-track="resume_download" data-label={r.label}>
        <Download size={16} /> {label}
      </a>
    );
  }

  return (
    <div className="resume" ref={wrap} data-open={open || undefined}>
      <button
        ref={button}
        type="button"
        className={className}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        <Download size={16} /> {label}
        <svg className="resume-caret" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul className="resume-menu" id={id} hidden={!open}>
        {resumes.map((r) => (
          <li key={r.href}>
            <a href={r.href} download data-track="resume_download" data-label={r.label} onClick={() => setOpen(false)}>
              {r.label}
              <span className="resume-ext">PDF</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
