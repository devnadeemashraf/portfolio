'use client';

import { useEffect, useRef } from 'react';

const FLOORS = [136, 112, 88, 64];
/** Finished houses differ in height, so neighbours in a list are not copies of each other. */
const HEIGHTS = [3, 4, 2];
const LAMP_SECONDS = 18;

/**
 * The card for a project with nothing public to show: a house on the skyline that so far exists
 * only as a dotted plan. A crane sets it down one storey at a time and the windows light as each
 * lands. It runs only while it is on screen; paused, without JavaScript or with reduced motion it
 * rests half built, which is the truth of it.
 *
 * With `standing` it is a finished house instead: no plan, no crane, just lamps going on and off.
 * That one is for published work that has no screen to photograph, such as a library.
 */
export function Unbuilt({
  note,
  standing,
  className = '',
}: {
  note: string;
  /** Finished work: any number, used to vary the house and its lamps. */
  standing?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-live', !!e?.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={`unbuilt ${className}`}>
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {/* the neighbours, already standing */}
        <path className="u-solid" d="M-20 160V118H34V100H78V160ZM238 160V126H282V108H340V160Z" />
        <path className="u-win" d="M46 112h9v9h-9zM296 120h9v9h-9zM252 138h9v9h-9z" />
        {standing !== undefined ? (
          <House seed={standing} />
        ) : (
          <>
            {/* the plan */}
            <path className="u-plan" d="M112 160V64H208V160M112 88H208M112 112H208M112 136H208" />
            {/* the storeys, each with the crane hook above it */}
            {FLOORS.map((y, i) => (
              <g key={y} className={`u-floor u-floor-${i + 1}`}>
                <path className="u-storey" d={`M112 ${y}H208V${y + 24}H112Z`} />
                <path
                  className="u-win"
                  d={`M124 ${y + 8}h9v9h-9zM155.5 ${y + 8}h9v9h-9zM187 ${y + 8}h9v9h-9z`}
                />
              </g>
            ))}
            {/* the crane: its cable is long and slides out from behind the jib */}
            <clipPath id="u-below-jib">
              <path d="M90 21H260V160H90Z" />
            </clipPath>
            <g clipPath="url(#u-below-jib)">
              <path className="u-line u-hook" d="M160 -90V28M160 28L136 34M160 28L184 34" />
            </g>
            <path className="u-line" d="M222 160V10M222 20H132M222 20H252M222 10L146 20M222 10L250 20" />
            <path className="u-weight" d="M240 20h12v10h-12z" />
          </>
        )}
        {/* the ground, and somebody who has come to watch */}
        <path className="u-line" d="M-20 160H340" />
        <path className="u-tail" d="M22 116C30 117 32 110 28 105" />
        <path
          className="u-cat"
          d="M9 118C8 109 10 104 13 102L12 95L15.5 97.5H18.5L22 95L21 102C24 105 25 110 24 118Z"
        />
      </svg>
      <span className="u-note">{note}</span>
    </span>
  );
}

function House({ seed }: { seed: number }) {
  const floors = FLOORS.slice(0, HEIGHTS[seed % HEIGHTS.length]);
  const top = floors[floors.length - 1]!;
  return (
    <>
      {/* a water tank on the roof, like the ones on the skyline */}
      <path className="u-line" d={`M176 ${top}V${top - 8}M194 ${top}V${top - 8}`} />
      <path className="u-storey" d={`M171 ${top - 24}H199V${top - 8}H171Z`} />
      {floors.map((y, f) => (
        <g key={y}>
          <path className="u-storey" d={`M112 ${y}H208V${y + 24}H112Z`} />
          {[124, 155.5, 187].map((x, i) => (
            <path
              key={x}
              className="u-win u-lamp"
              d={`M${x} ${y + 8}h9v9h-9z`}
              style={{ animationDelay: `-${((f * 3 + i) * 7 + seed * 5) % LAMP_SECONDS}s` }}
            />
          ))}
        </g>
      ))}
    </>
  );
}
