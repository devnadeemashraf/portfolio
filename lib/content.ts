import { cache } from 'react';
import { createReader } from '@keystatic/core/reader';
import { experienceTokens, fillExperience } from './experience';
import { resolveSocial, type Social } from './socials';
import keystaticConfig from '../keystatic.config';

const reader = createReader(process.cwd(), keystaticConfig);

const getExperienceTokens = cache(async () => {
  const p = await reader.singletons.profile.readOrThrow();
  return experienceTokens(p.careerStart);
});

export const getProfile = cache(async () => {
  const p = fillExperience(await reader.singletons.profile.readOrThrow(), await getExperienceTokens());
  const booking = p.bookingLinks.find((b) => b.primary) ?? p.bookingLinks[0];
  return { ...p, booking };
});
export const getRecruiter = cache(async () =>
  fillExperience(await reader.singletons.recruiter.readOrThrow(), await getExperienceTokens()),
);
export const getHome = cache(async () =>
  fillExperience(await reader.singletons.home.readOrThrow(), await getExperienceTokens()),
);
export const getSocials = cache(async () =>
  (await reader.singletons.socials.readOrThrow()).items.map(resolveSocial).filter((s): s is Social => s !== null),
);
export const getAbout = cache(() => reader.singletons.about.readOrThrow());
export const getUi = cache(() => reader.singletons.ui.readOrThrow());

export const getExperience = cache(async () => {
  const all = await reader.collections.experience.all();
  return all.map((e) => ({ slug: e.slug, ...e.entry })).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
});

export const getProjects = cache(async () => {
  const all = await reader.collections.projects.all();
  return all
    .map((e) => ({ slug: e.slug, ...e.entry, title: e.entry.title }))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
});

export type Project = Awaited<ReturnType<typeof getProjects>>[number];

async function bodyOf(body: unknown): Promise<string> {
  if (typeof body === 'function') return String(await (body as () => Promise<unknown>)());
  return String(body ?? '');
}

export async function getProject(slug: string) {
  const e = await reader.collections.projects.read(slug);
  if (!e) return null;
  const source = await bodyOf(e.body);
  return { slug, ...e, source };
}

export const getTools = cache(async () => {
  const all = await reader.collections.tools.all();
  return all
    .map((e) => ({ slug: e.slug, ...e.entry }))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
});

export type Tool = Awaited<ReturnType<typeof getTools>>[number];

export async function getTool(slug: string) {
  const e = await reader.collections.tools.read(slug);
  if (!e) return null;
  return { slug, ...e, source: await bodyOf(e.body) };
}

export function readingMinutes(source: string) {
  const words = source.replace(/<[^>]+>|[#*_`>\-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Drafts and posts in review are visible in local dev only; production shows published posts. */
const showUnpublished = process.env.NODE_ENV !== 'production';

export const getLogs = cache(async () => {
  const all = (await reader.collections.logs.all()).filter(
    (l) => showUnpublished || l.entry.status === 'published',
  );
  const logs = await Promise.all(
    all.map(async (l) => {
      const source = await bodyOf(l.entry.body);
      return { slug: l.slug, ...l.entry, source, minutes: readingMinutes(source) };
    }),
  );
  return logs.sort((a, b) => String(b.date).localeCompare(String(a.date)));
});

export type Log = Awaited<ReturnType<typeof getLogs>>[number];

export async function getLog(slug: string) {
  const logs = await getLogs();
  const i = logs.findIndex((l) => l.slug === slug);
  if (i < 0) return null;
  return { log: logs[i]!, newer: logs[i - 1] ?? null, older: logs[i + 1] ?? null };
}

/** Section headings (h2) of an MDX source, for the table of contents. */
export function headingsOf(source: string) {
  return [...source.matchAll(/^##\s+(.+)$/gm)].map((m) => {
    const text = m[1]!.trim();
    return { text, id: slugify(text) };
  });
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function formatDate(d: string | null) {
  if (!d) return '';
  return new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export function formatDay(d: string | null) {
  if (!d) return '';
  return new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

/** The caption of the dotted building card, for a project with no screenshot to show. */
export function unbuiltNote(p: { cover: string | null; privateNote: string }) {
  return p.cover ? undefined : p.privateNote || 'Not public yet';
}

/** Every dated thing on the site, as ledger entries. */
export async function getEntries() {
  const [logs, projects, tools] = await Promise.all([getLogs(), getProjects(), getTools()]);
  const origin = (o: string) => (o === 'work' ? 'Built at work' : 'Side project');
  return [
    ...logs.map((l) => ({
      key: `log-${l.slug}`,
      href: `/logs/${l.slug}`,
      when: formatDay(l.date),
      sort: l.date ?? '',
      title: l.title,
      summary: l.summary,
      kind: 'Build log',
      note: `${l.minutes} min read`,
      origin: 'side',
    })),
    ...projects.map((p) => ({
      key: `project-${p.slug}`,
      href: `/projects/${p.slug}`,
      when: p.year,
      sort: p.year,
      title: p.title,
      summary: p.oneLiner,
      kind: 'Case study',
      note: p.status,
      shot: p.cover ?? undefined,
      unbuilt: unbuiltNote(p),
      origin: 'side',
    })),
    ...tools.map((t, i) => ({
      key: `tool-${t.slug}`,
      href: `/open-source/${t.slug}`,
      when: t.year || '',
      sort: t.year || '0',
      title: t.title,
      summary: t.tagline,
      kind: 'Open source',
      note: [origin(t.origin), t.status !== 'Open source' ? t.status : ''].filter(Boolean).join(' · '),
      unbuilt: t.cardNote || undefined,
      standing: i,
      origin: t.origin as string,
    })),
  ].sort((a, b) => b.sort.localeCompare(a.sort));
}
