'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { meow } from '@/lib/meow';
import { track } from '@/components/analytics/track';

/**
 * The rooftop line the whole site stands on. Its fill is the page ground, so the sky ends where the
 * page begins. Windows light at dusk, Rumi's coat takes the colour of the hour, an owl takes the wire.
 */

const WINDOWS: [number, number][] = [
  [28, 172], [64, 172], [100, 172], [28, 206], [100, 206],
  [190, 142], [238, 142], [286, 142], [190, 180], [286, 180],
  [360, 186], [412, 186],
  [500, 160], [548, 160], [596, 160], [548, 198],
  [668, 178], [712, 178], [820, 178], [864, 178], [668, 212],
  [926, 136], [970, 136], [1014, 136], [926, 172], [1014, 172], [970, 208],
  [1066, 188], [1118, 188],
  [1330, 166], [1378, 166], [1330, 204],
];

export function Skyline({
  interactive = true,
  compact = false,
  lines = [],
  rumi: withRumi = true,
}: {
  interactive?: boolean;
  compact?: boolean;
  /** Rumi's lines. The first one is his greeting, used the first time. */
  lines?: string[];
  /** Leave Rumi off this skyline (he only sits on the top one). */
  rumi?: boolean;
}) {
  const [mood, setMood] = useState(0);
  const [bubble, setBubble] = useState<{ text: string; x: number; y: number } | null>(null);
  const last = useRef(0);
  const said = useRef(-1);
  const saidAt = useRef(0);
  const rumi = useRef<SVGGElement>(null);
  const hideT = useRef<ReturnType<typeof setTimeout>>(undefined);

  const say = useCallback(() => {
    const el = rumi.current;
    if (!el || lines.length === 0) return;
    // focus, hover and click can all fire from one tap; one line per gesture
    if (Date.now() - saidAt.current < 400) return;
    let i = 0;
    if (said.current !== -1 && lines.length > 1) {
      do i = Math.floor(Math.random() * lines.length);
      while (i === said.current);
    }
    said.current = i;
    saidAt.current = Date.now();
    const r = el.getBoundingClientRect();
    clearTimeout(hideT.current);
    setBubble({ text: lines[i]!, x: r.left + r.width / 2, y: r.top });
  }, [lines]);

  const hush = useCallback((delay = 0) => {
    clearTimeout(hideT.current);
    hideT.current = setTimeout(() => setBubble(null), delay);
  }, []);

  useEffect(() => {
    if (!bubble) return;
    const off = () => hush();
    window.addEventListener('scroll', off, { passive: true });
    window.addEventListener('resize', off);
    return () => {
      window.removeEventListener('scroll', off);
      window.removeEventListener('resize', off);
    };
  }, [bubble, hush]);

  const hello = () => {
    const now = Date.now();
    const kinds = ['greet', 'curious', 'playful', 'smug', 'demand'] as const;
    const k = kinds[mood % kinds.length]!;
    if (now - last.current > 350) meow(k, 0.8);
    last.current = now;
    setMood((m) => m + 1);
    say();
    track('rumi_meow', { kind: k });
  };

  const viewBox = compact ? '0 42 1440 198' : '0 0 1440 240';

  return (
    <>
    {/* far roofs, one tone lighter, on their own layer so they can drift slower than the near ones */}
    <svg className="skyline skyline-far" viewBox={viewBox} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path
        className="far"
        d="M0 196h60v-22h44v-14h70v30h52v-40h38v18h66v-26h58v40h70v-30h46v-20h40v32h80v-18h56v28h64v-44h34v24h72v-16h58v32h48v-36h62v20h70v-12h64v26h54v-30h56v22h60v-18h44v240H0Z"
      />
    </svg>
    <svg className="skyline skyline-near" viewBox={viewBox} preserveAspectRatio="xMidYMax slice" aria-hidden={interactive ? undefined : true}>

      <g className="near">
        <rect x="0" y="150" width="170" height="90" />
        <rect x="-4" y="144" width="56" height="8" />
        <rect x="170" y="118" width="160" height="122" />
        {/* black rooftop water tank on stilts */}
        <rect x="216" y="80" width="52" height="30" rx="7" />
        <rect x="214" y="76" width="56" height="7" rx="3.5" />
        <path d="M222 108v12M262 108v12" className="stroke" />
        <rect x="330" y="160" width="140" height="80" />
        <rect x="470" y="134" width="170" height="106" />
        {/* dish antenna */}
        <path d="M556 134v-14" className="stroke" />
        <path d="M538 112a20 9 -28 0 0 34 -8z" />
        <rect x="640" y="150" width="262" height="90" />
        <rect x="636" y="144" width="270" height="8" />
        <rect x="900" y="112" width="140" height="128" />
        <rect x="944" y="74" width="46" height="28" rx="6" />
        <rect x="942" y="70" width="50" height="7" rx="3.5" />
        <path d="M950 100v12M984 100v12" className="stroke" />
        <rect x="1040" y="166" width="150" height="74" />
        <rect x="1186" y="150" width="118" height="90" />
        {/* neem tree */}
        <path d="M1236 240v-92M1236 176l-20-22M1236 166l18-20" className="stroke trunk" />
        <circle cx="1206" cy="128" r="30" />
        <circle cx="1240" cy="104" r="36" />
        <circle cx="1276" cy="128" r="28" />
        <circle cx="1222" cy="150" r="22" />
        <circle cx="1262" cy="152" r="22" />
        <circle cx="1248" cy="78" r="20" />
        <rect x="1300" y="140" width="140" height="100" />
        <rect x="1296" y="134" width="148" height="8" />

        {/* power line and poles */}
        <path d="M395 160V54M1100 166V48" className="stroke pole" />
        <path d="M385 60h20M1090 54h20" className="stroke pole" />
        <path d="M-10 74Q200 104 395 60Q750 112 1100 54Q1280 92 1450 66" className="wire" />
      </g>

      <g className="windows">
        {WINDOWS.map(([x, y], i) => (
          <rect key={i} className="win" x={x} y={y} width="16" height="20" style={{ ['--i' as string]: (i * 7) % 13 }} />
        ))}
      </g>

      {/* owl on the wire; arrives at night */}
      <g className="owl" transform="translate(600 82) scale(1.3)">
        <path d="M-9 0C-11-10-10-20-7-24L-8-31-3-26C-1-27 1-27 3-26L8-31 7-24C10-20 11-10 9 0Z" />
        <circle className="owl-eye" cx="-3.6" cy="-20.5" r="2.7" />
        <circle className="owl-eye" cx="3.6" cy="-20.5" r="2.7" />
        <path d="M0-17.5l-1.2 2.6h2.4Z" className="owl-beak" />
      </g>

      {withRumi && (
        <>
      {/* Rumi, a seal-point Siamese, on the parapet. His coat takes the light of the hour. */}
      <g
        ref={rumi}
        className="rumi"
        data-mood={mood % 2}
        transform="translate(770 144) scale(1.55)"
        {...(interactive
          ? {
              role: 'button',
              tabIndex: 0,
              'aria-label': 'Rumi the cat. Say hello',
              onClick: hello,
              onPointerEnter: say,
              onPointerLeave: () => hush(900),
              onFocus: say,
              onBlur: () => hush(),
              onKeyDown: (e: React.KeyboardEvent) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  hello();
                }
                if (e.key === 'Escape') hush();
              },
            }
          : {})}
      >
        <rect x="-26" y="-56" width="52" height="58" className="hit" />
        <path className="rumi-tail" d="M11-2C22-2 26 8 20 22" />
        <path className="rumi-coat" d="M-12 0C-14-14-8-24 0-26 8-24 14-14 12 0Z" />
        <path className="rumi-shade" d="M-12 0C-14-14-8-24 0-26-5-22-8-12-6 0Z" />
        <ellipse className="rumi-chest" cx="1" cy="-12" rx="5" ry="8" />
        <ellipse className="rumi-point" cx="-5" cy="-0.6" rx="3.6" ry="2.2" />
        <ellipse className="rumi-point" cx="5" cy="-0.6" rx="3.6" ry="2.2" />
        <path className="rumi-point rumi-ear l" d="M-8.5-35-7.5-46.5-2.5-39Z" />
        <path className="rumi-point rumi-ear r" d="M2.5-39 7.5-46.5 8.5-35Z" />
        <circle className="rumi-coat" cx="0" cy="-31" r="9" />
        <ellipse className="rumi-point rumi-mask" cx="0" cy="-27.3" rx="4.9" ry="5.4" />
        <ellipse className="rumi-eye" cx="-3.5" cy="-31.2" rx="2.1" ry="1.45" />
        <ellipse className="rumi-eye" cx="3.5" cy="-31.2" rx="2.1" ry="1.45" />
        <ellipse className="rumi-pupil" cx="-3.5" cy="-31.2" ry="1.25" />
        <ellipse className="rumi-pupil" cx="3.5" cy="-31.2" ry="1.25" />
        <path className="rumi-nose" d="M-1-26.6h2l-1 1.2Z" />
      </g>
        </>
      )}
    </svg>
    {bubble &&
      typeof document !== 'undefined' &&
      createPortal(
        <p className="rumi-says" role="status" style={{ left: bubble.x, top: bubble.y }} key={bubble.text}>
          {bubble.text}
        </p>,
        document.body,
      )}
    </>
  );
}
