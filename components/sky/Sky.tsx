import { ViewTransition, type ReactNode } from 'react';
import { Skyline } from './Skyline';
import { getUi } from '@/lib/content';

/** Deterministic star field: same stars on every render, no hydration drift. */
const STARS = Array.from({ length: 46 }, (_, i) => {
  const a = Math.sin(i * 12.9898) * 43758.5453;
  const b = Math.sin(i * 78.233) * 12543.123;
  return {
    x: (a - Math.floor(a)) * 100,
    y: (b - Math.floor(b)) * 62,
    big: i % 7 === 0,
  };
});

type Props = {
  variant?: 'hero' | 'page';
  /** Force a phase for this sky only (the night close at the end of a page). */
  phase?: 'night';
  className?: string;
  children?: ReactNode;
  labelledBy?: string;
  as?: 'header' | 'section' | 'div';
  /** Rumi lives on the top sky only; a second sky on the page leaves him out. */
  rumi?: boolean;
  /** Only the top sky morphs between routes; a second sky must not share its transition name. */
  morph?: boolean;
};

export async function Sky({ variant = 'page', phase, className, children, labelledBy, as: Tag = 'div', rumi = true, morph = true }: Props) {
  const ui = await getUi();
  const inner = (
    <Tag className={`sky sky-${variant}${className ? ` ${className}` : ''}`} data-phase={phase} aria-labelledby={labelledBy}>
      <div className="sky-bands" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <i key={i} style={{ ['--i' as string]: i }} />
        ))}
      </div>
      <div className="sky-stars" aria-hidden="true">
        {STARS.map((s, i) => (
          <i key={i} data-big={s.big || undefined} style={{ left: `${s.x}%`, top: `${s.y}%`, ['--i' as string]: i % 9 }} />
        ))}
      </div>
      <div className="sky-orb" aria-hidden="true"><span /></div>
      <div className="sky-content">{children}</div>
      <Skyline interactive={!phase && rumi} rumi={rumi} compact={variant === 'page'} lines={[...ui.rumi]} />
    </Tag>
  );

  // The page sky morphs between routes; a forced-phase or secondary sky is its own thing.
  if (phase || !morph) return inner;
  return (
    <ViewTransition name="sky" share="sky-morph" default="none">
      {inner}
    </ViewTransition>
  );
}
