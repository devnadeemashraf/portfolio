import { NightClose } from './NightClose';
import { getHome, getProfile, getSocials, getUi } from '@/lib/content';

/** The close used on every page; the home page shows every way to meet. */
export async function Close({ home = false }: { home?: boolean }) {
  const [p, h, ui, socials] = await Promise.all([getProfile(), getHome(), getUi(), getSocials()]);
  return (
    <NightClose
      headline={home ? h.contactHeadline : h.closingHeadline}
      lead={home ? h.contactLead : h.closingLead}
      bookLabel={ui.actions.book}
      booking={p.bookingLinks.map((b) => ({ ...b, minutes: b.minutes ?? 0 }))}
      email={p.email}
      socials={socials}
      socialsLabel={ui.actions.socials}
      rssLabel={ui.actions.rss}
      full={home}
      colophon={ui.close.colophon}
      otherWays={ui.close.otherWays}
      copy={ui.actions.copy}
      copied={ui.actions.copied}
    />
  );
}
