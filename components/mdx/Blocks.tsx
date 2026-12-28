import type { ReactNode } from 'react';
import Image from 'next/image';
import { CopyCode } from './CopyCode';
import { slugify } from '@/lib/content';

export function Decision({
  chose,
  because,
  tradeoff,
  considered,
}: {
  chose: string;
  because: string;
  tradeoff: string;
  /** The alternatives I weighed and why each lost. Optional. */
  considered?: string;
}) {
  return (
    <aside className="decision" aria-label="Decision">
      <span className="decision-tag">Decision</span>
      <dl>
        <div><dt className="label">Chose</dt><dd className="chose">{chose}</dd></div>
        {considered && <div><dt className="label">Over</dt><dd>{considered}</dd></div>}
        <div><dt className="label">Because</dt><dd>{because}</dd></div>
        <div><dt className="label">Trade-off</dt><dd>{tradeoff}</dd></div>
      </dl>
    </aside>
  );
}

const calloutLabels = { gotcha: 'Gotcha', lesson: 'Lesson', note: 'Note' } as const;

/** A short aside: the bug that bit me, the rule I took away, or context. */
export function Callout({ kind = 'note', children }: { kind?: keyof typeof calloutLabels; children?: ReactNode }) {
  const label = calloutLabels[kind] ?? calloutLabels.note;
  return (
    <aside className="callout" data-kind={kind} aria-label={label}>
      <span className="callout-tag">{label}</span>
      <div className="callout-body">{children}</div>
    </aside>
  );
}

/** The build as dated dev-log entries, oldest first. */
export function BuildTimeline({ items, caption }: { items: { when: string; what: string }[]; caption?: string }) {
  return (
    <figure className="buildtl">
      <ol>
        {items.map((it) => (
          <li key={it.when + it.what}>
            <span className="buildtl-when">{it.when}</span>
            <span className="buildtl-what">{it.what}</span>
          </li>
        ))}
      </ol>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Before and after, one row per measurement. The caption says how it was measured. */
export function Compare({
  rows,
  caption,
  beforeLabel = 'Before',
  afterLabel = 'After',
}: {
  rows: { metric: string; before: string; after: string }[];
  caption?: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  return (
    <figure className="compare">
      <table>
        <thead>
          <tr><th scope="col"><span className="sr-only">Measure</span></th><th scope="col">{beforeLabel}</th><th scope="col">{afterLabel}</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.metric}>
              <th scope="row">{r.metric}</th>
              <td>{r.before}</td>
              <td className="after">{r.after}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** The three-line version at the top of a build log, from the `tldr` field. */
export function Tldr({ items, label }: { items: readonly string[]; label: string }) {
  if (!items.length) return null;
  return (
    <aside className="tldr" aria-label={label}>
      <span className="tldr-tag">{label}</span>
      <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </aside>
  );
}

export function Code({ filename, code }: { filename?: string; code: string }) {
  return (
    <figure className="codeblock">
      <figcaption>
        <span className="mono">{filename || 'code'}</span>
        <CopyCode code={code} />
      </figcaption>
      <pre tabIndex={0}><code>{code}</code></pre>
    </figure>
  );
}

export function Figure({ src, alt, caption }: { src?: string; alt?: string; caption?: string }) {
  return (
    <figure className="figure">
      {src ? (
        <Image src={src} alt={alt ?? ''} width={1600} height={900} sizes="(min-width: 1000px) 720px, 100vw" />
      ) : (
        <div className="figure-ph mono" role="img" aria-label={alt || caption || 'Figure placeholder'}>
          {caption || alt || 'figure'}
        </div>
      )}
      {caption && <figcaption className="mono">{caption}</figcaption>}
    </figure>
  );
}

export function Metrics({ items }: { items: { value: string; label: string }[] }) {
  return (
    <ul className="metrics">
      {items.map((m) => (
        <li key={m.value + m.label}>
          <strong>{m.value}</strong>
          <span>{m.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function Flow({ nodes, caption }: { nodes: { title: string; note?: string; highlight?: boolean }[]; caption?: string }) {
  return (
    <figure className="flowfig">
      <ol>
        {nodes.map((n) => (
          <li key={n.title} data-hl={n.highlight ? 'true' : undefined}>
            <strong>{n.title}</strong>
            {n.note && <span className="mono">{n.note}</span>}
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mono">{caption}</figcaption>}
    </figure>
  );
}

function textOf(children: ReactNode): string {
  if (typeof children === 'string') return children;
  if (Array.isArray(children)) return children.map(textOf).join('');
  return '';
}

export const mdxComponents = {
  h2: ({ children }: { children?: ReactNode }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  Decision,
  Code,
  Figure,
  Metrics,
  Flow,
  Callout,
  BuildTimeline,
  Compare,
};
