import { roleLength } from '@/lib/experience';

type Role = { slug: string; role: string; company: string; start: string; end: string; impact: string };

/** Roles down a timeline, newest first; the current one is lit and each shows how long it lasted. `brief` keeps the opening paragraph. */
export function Timeline({ roles, brief = false }: { roles: readonly Role[]; brief?: boolean }) {
  return (
    <ol className="timeline">
      {roles.map((e) => {
        const length = roleLength(e.start, e.end);
        const now = /^now$/i.test(e.end.trim());
        return (
          <li key={e.slug} className="tl-item" data-now={now || undefined}>
            <p className="tl-when">
              <span>{e.start} – {e.end}</span>
              {length && <span className="tl-len">{length}</span>}
            </p>
            <h3>{e.role}</h3>
            <p className="org">{e.company}</p>
            {e.impact.split(/\n+/).filter(Boolean).slice(0, brief ? 1 : undefined).map((p) => <p key={p} className="tl-impact">{p}</p>)}
          </li>
        );
      })}
    </ol>
  );
}
