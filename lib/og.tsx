import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };

const DUSK = ['#1b1a36', '#2c2347', '#4b2b52', '#82364f', '#c94e3a', '#ef9a57'];
const FLEX = [34, 17, 13, 11, 10, 15];
const GROUND = '#15121e';

/** Rooftop silhouette for the card, drawn as plain blocks (Satori has no SVG paths on divs). */
const ROOFS: [number, number, number][] = [
  [0, 150, 70], [150, 130, 110], [280, 120, 60], [400, 170, 90], [570, 230, 64], [800, 120, 120], [920, 140, 54], [1060, 140, 84],
];

/** Shared Open Graph card: a dusk sky in flat bands, the title set in it, the roofline below. */
export function ogCard({
  eyebrow,
  bright,
  dim,
  name,
  right,
  fontSize = 80,
}: {
  eyebrow: string;
  bright: string;
  dim: string;
  name: string;
  monogram?: string;
  right: string;
  rightPill?: boolean;
  fontSize?: number;
}) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', fontFamily: 'sans-serif', color: '#fbf4f6' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
          {DUSK.map((c, i) => (
            <div key={c} style={{ display: 'flex', flex: FLEX[i], background: c }} />
          ))}
        </div>
        <div style={{ position: 'absolute', right: 170, bottom: 150, width: 120, height: 120, borderRadius: 999, background: '#ffd18a', display: 'flex', boxShadow: '0 0 0 26px rgba(243,166,96,0.55), 0 0 0 60px rgba(223,122,74,0.3)' }} />
        {ROOFS.map(([x, w, h]) => (
          <div key={x} style={{ position: 'absolute', left: x, bottom: 0, width: w, height: h, background: GROUND, display: 'flex' }} />
        ))}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 44, background: GROUND, display: 'flex' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', padding: '64px 80px', width: '100%' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', fontSize, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2.5, maxWidth: 980 }}>
            <span style={{ marginRight: 20 }}>{bright}</span>
            {dim && <span style={{ color: '#f0d9e2' }}>{dim}</span>}
          </div>
          <div style={{ display: 'flex', marginTop: 'auto', marginBottom: 70, gap: 28, fontSize: 26, color: '#f0d9e2' }}>
            <span style={{ color: '#fbf4f6', fontWeight: 700 }}>{name}</span>
            <span>{eyebrow}</span>
            <span>{right}</span>
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

export function splitTitle(title: string) {
  return { bright: title, dim: '' };
}
