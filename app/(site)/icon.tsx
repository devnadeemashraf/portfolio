import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

/** A setting sun over a roof: the site's mark. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 7, overflow: 'hidden', position: 'relative' }}>
        <div style={{ display: 'flex', flex: 5, background: '#2c2347' }} />
        <div style={{ display: 'flex', flex: 3, background: '#c94e3a' }} />
        <div style={{ display: 'flex', flex: 3, background: '#ef9a57' }} />
        <div style={{ position: 'absolute', left: 9, top: 9, width: 14, height: 14, borderRadius: 99, background: '#ffd18a', display: 'flex' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 10, background: '#15121e', display: 'flex' }} />
        <div style={{ position: 'absolute', left: 4, bottom: 8, width: 9, height: 6, background: '#15121e', display: 'flex' }} />
      </div>
    ),
    size,
  );
}
