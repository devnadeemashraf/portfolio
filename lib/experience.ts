/**
 * Experience, counted from the day I started working professionally (set in the CMS).
 * Text fields can use {experience} ("5 years 2 months") and {years} ("five").
 */

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];

/** Whole years and months between two dates; a month only counts once its day has come round. */
export function elapsed(start: Date, now = new Date()) {
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  if (now.getDate() < start.getDate()) months -= 1;
  months = Math.max(0, months);
  return { years: Math.floor(months / 12), months: months % 12 };
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;

export function experienceTokens(start: string | null | undefined, now = new Date()) {
  if (!start) return null;
  const d = new Date(`${start}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  const { years, months } = elapsed(d, now);
  const parts = [years > 0 && plural(years, 'year'), months > 0 && plural(months, 'month')].filter(Boolean);
  return {
    experience: parts.join(' ') || 'less than a month',
    years: WORDS[years] ?? String(years),
  };
}

/** Replace {experience} and {years} in every string of a value, deeply. */
export function fillExperience<T>(value: T, tokens: ReturnType<typeof experienceTokens>): T {
  if (!tokens) return value;
  const walk = (v: unknown): unknown => {
    if (typeof v === 'string') return v.replace(/\{(experience|years)\}/g, (_, k: 'experience' | 'years') => tokens[k]);
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype) {
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    }
    return v;
  };
  return walk(value) as T;
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** "Sep 2024" → a date; "Now" (or anything unparseable as the end) → today. */
function monthYear(text: string): Date | null {
  const m = /^([a-z]{3})[a-z]*\.?\s+(\d{4})$/i.exec(text.trim());
  if (!m) return null;
  const i = MONTHS.indexOf(m[1]!.toLowerCase());
  return i < 0 ? null : new Date(Date.UTC(Number(m[2]), i, 1));
}

/** How long a role lasted, from the CMS's "Sep 2021" / "Now" text: "3 years", "2 years 3 months". */
export function roleLength(start: string, end: string, now = new Date()) {
  const a = monthYear(start);
  if (!a) return null;
  const b = monthYear(end) ?? now;
  const { years, months } = elapsed(a, new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 1)));
  const parts = [years > 0 && plural(years, 'year'), months > 0 && plural(months, 'month')].filter(Boolean);
  return parts.join(' ') || null;
}
