'use client';

import { useRef, useState } from 'react';
import { Check, Copy } from './Icons';
import { track } from './analytics/track';

export function EmailCopy({ email, big = false, copy = 'Copy', copied = 'Copied' }: { email: string; big?: boolean; copy?: string; copied?: string }) {
  const [done, setDone] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);

  return (
    <div className={`email${big ? ' email-big' : ''}`}>
      <a href={`mailto:${email}`} className="email-link" data-track="email_click">{email}</a>
      <button
        type="button"
        className="btn btn-quiet email-copy"
        data-done={done || undefined}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
          } catch {
            return; // nothing was copied, so don't say it was
          }
          track('email_copy');
          setDone(true);
          clearTimeout(t.current);
          t.current = setTimeout(() => setDone(false), 1800);
        }}
      >
        {done ? <Check size={16} /> : <Copy size={16} />}
        <span aria-live="polite">{done ? copied : copy}</span>
      </button>
    </div>
  );
}
