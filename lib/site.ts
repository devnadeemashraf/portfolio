import { getProfile, getRecruiter, getUi } from './content';
import type { GlanceData } from '@/components/Glance';

export const SITE = 'https://nadeemashraf.cyou';

/** The recruiter summary, shaped once for the header sheet and the home page. */
export async function getGlance(): Promise<GlanceData> {
  const [p, r, ui] = await Promise.all([getProfile(), getRecruiter(), getUi()]);
  return {
    title: r.title,
    available: p.available,
    availableLabel: p.availableLabel,
    rows: [
      { key: 'lookingFor', label: ui.glance.lookingFor, value: r.lookingFor.join(', ') },
      { key: 'experience', label: ui.glance.experience, value: r.experience },
      { key: 'notice', label: ui.glance.notice, value: r.noticePeriod },
      { key: 'work', label: ui.glance.work, value: r.workPreference },
      { key: 'relocation', label: ui.glance.relocation, value: r.relocationNote },
      { key: 'visa', label: ui.glance.visa, value: r.visaNote },
    ],
    labels: { stack: ui.glance.stack, whyMe: ui.glance.whyMe, resume: ui.actions.resume, close: 'Close summary', copy: ui.actions.copy, copied: ui.actions.copied },
    stack: [...r.coreStack],
    qualities: r.qualities.map((q) => ({ title: q.title, text: q.text })),
    resumes: resumesOf(p.resumes),
    email: p.email,
    book: { url: p.booking?.url ?? '#', label: ui.actions.book, title: p.booking?.title },
  };
}

/** Résumé files from the CMS (picked from public/resume) as public URLs. */
export function resumesOf(list: readonly { label: string; file: string | null }[]) {
  return list
    .filter((r) => r.file)
    .map((r) => ({ label: r.label, href: r.file!.replace(/^public/, '') }));
}
