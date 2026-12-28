/**
 * The sky model. Two clocks drive the site:
 * - the visitor's local clock (we never ask for their location), mapped to a phase by hour;
 * - Nadeem's city, where the phase comes from the real sun elevation (sunrise equation).
 */

export type Phase = 'night' | 'dawn' | 'golden' | 'day' | 'dusk';

export const PHASE_LABEL: Record<Phase, string> = {
  night: 'night',
  dawn: 'dawn',
  golden: 'golden hour',
  day: 'daylight',
  dusk: 'dusk',
};

/** Visitor phase from a local hour (0 to 24, fractional). */
export function phaseForHour(h: number): Phase {
  if (h < 5) return 'night';
  if (h < 6.5) return 'dawn';
  if (h < 8) return 'golden';
  if (h < 16.5) return 'day';
  if (h < 18) return 'golden';
  if (h < 19.5) return 'dusk';
  return 'night';
}

/**
 * Where the sun (or moon) sits in the hero for a given hour.
 * x and y are 0..1; y is height above the horizon. The sun runs 6:00 to 18:30, the moon the rest.
 */
export function orbForHour(h: number): { x: number; y: number; moon: boolean } {
  const rise = 5.5;
  const set = 19;
  if (h >= rise && h <= set) {
    const f = (h - rise) / (set - rise);
    return { x: 0.08 + 0.84 * f, y: Math.sin(Math.PI * f), moon: false };
  }
  const span = 24 - (set - rise);
  const since = h > set ? h - set : h + 24 - set;
  const f = since / span;
  return { x: 0.08 + 0.84 * f, y: Math.sin(Math.PI * f) * 0.9, moon: true };
}

/** Same logic as above, serialised for the inline head script so the first paint has the right sky. */
export const SKY_BOOT_SCRIPT = `(function(){try{var d=new Date(),q=new URLSearchParams(location.search).get('sky'),h=q!==null&&+q>=0&&+q<24?+q:d.getHours()+d.getMinutes()/60,p=h<5?'night':h<6.5?'dawn':h<8?'golden':h<16.5?'day':h<18?'golden':h<19.5?'dusk':'night',r=5.5,s=19,x,y,m;if(h>=r&&h<=s){var f=(h-r)/(s-r);x=.08+.84*f;y=Math.sin(Math.PI*f);m=0}else{var sp=24-(s-r),si=h>s?h-s:h+24-s,g=si/sp;x=.08+.84*g;y=Math.sin(Math.PI*g)*.9;m=1}var e=document.documentElement;e.dataset.phase=p;e.dataset.orb=m?'moon':'sun';e.style.setProperty('--orb-x',x);e.style.setProperty('--orb-y',y)}catch(_){}})();`;

const RAD = Math.PI / 180;
const J1970 = 2440587.5;
const J2000 = 2451545;
const toJulian = (d: Date) => d.valueOf() / 86400000 + J1970;
const fromJulian = (j: number) => new Date((j - J1970) * 86400000);

/** Sunrise equation (Wikipedia form). Good to about a minute, which is all an almanac line needs. */
function solarDay(date: Date, lat: number, lng: number) {
  const n = Math.round(toJulian(date) - J2000 - 0.0008 + lng / 360);
  const jStar = n - lng / 360;
  const M = (357.5291 + 0.98560028 * jStar) % 360;
  const C = 1.9148 * Math.sin(M * RAD) + 0.02 * Math.sin(2 * M * RAD) + 0.0003 * Math.sin(3 * M * RAD);
  const lambda = (M + C + 180 + 102.9372) % 360;
  const transit = J2000 + jStar + 0.0053 * Math.sin(M * RAD) - 0.0069 * Math.sin(2 * lambda * RAD);
  const sinDec = Math.sin(lambda * RAD) * Math.sin(23.4397 * RAD);
  const dec = Math.asin(sinDec);
  const cosW = (Math.sin(-0.833 * RAD) - Math.sin(lat * RAD) * sinDec) / (Math.cos(lat * RAD) * Math.cos(dec));
  const w = Math.acos(Math.max(-1, Math.min(1, cosW))) / RAD;
  return { transit, dec, rise: fromJulian(transit - w / 360), set: fromJulian(transit + w / 360) };
}

/** Sun elevation in degrees at a moment and place. */
export function sunElevation(date: Date, lat: number, lng: number) {
  const { transit, dec } = solarDay(date, lat, lng);
  const H = (toJulian(date) - transit) * 360 * RAD;
  const s = Math.sin(lat * RAD) * Math.sin(dec) + Math.cos(lat * RAD) * Math.cos(dec) * Math.cos(H);
  return Math.asin(s) / RAD;
}

export function sunTimes(date: Date, lat: number, lng: number) {
  const { rise, set } = solarDay(date, lat, lng);
  return { rise, set };
}

/** Phase at a real place, from sun elevation and whether it is morning or evening there. */
export function phaseAt(date: Date, lat: number, lng: number): Phase {
  const el = sunElevation(date, lat, lng);
  const later = sunElevation(new Date(date.valueOf() + 10 * 60000), lat, lng);
  const rising = later > el;
  if (el < -8) return 'night';
  if (el < 2) return rising ? 'dawn' : 'dusk';
  if (el < 12) return 'golden';
  return 'day';
}

export function clock(date: Date, timeZone?: string) {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone }).format(date);
}

export function hourLabel(h: number) {
  const hh = Math.floor(h) % 24;
  const mm = Math.round((h - Math.floor(h)) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm === 60 ? 0 : mm).padStart(2, '0')}`;
}
