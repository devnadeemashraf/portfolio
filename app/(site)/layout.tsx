import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Literata, JetBrains_Mono } from 'next/font/google';
import '../../styles/tokens.css';
import '../../styles/base.css';
import '../../styles/sky.css';
import '../../styles/components.css';
import '../../styles/prose.css';
import '../../styles/transitions.css';
import { getProfile, getUi } from '@/lib/content';
import { SITE, getGlance } from '@/lib/site';
import { SKY_BOOT_SCRIPT } from '@/lib/sky';
import { Header } from '@/components/Header';
import { SkyProvider } from '@/components/sky/SkyProvider';
import { Analytics } from '@/components/analytics/Analytics';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--f-display', display: 'swap', axes: ['opsz', 'wdth'] });
const read = Literata({ subsets: ['latin'], variable: '--f-read', display: 'swap', axes: ['opsz'], style: ['normal', 'italic'] });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--f-mono', display: 'swap' });

/** Rebuild daily so the experience total stays current without a deploy. */
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProfile();
  return {
    metadataBase: new URL(SITE),
    title: { default: `${p.name} · ${p.role}`, template: `%s · ${p.name}` },
    description: p.lead.replace(/\s+/g, ' '),
    alternates: { canonical: '/', types: { 'application/rss+xml': '/logs/rss.xml' } },
    openGraph: { type: 'website', siteName: p.name, locale: 'en_GB' },
    twitter: { card: 'summary_large_image' },
    authors: [{ name: p.name, url: SITE }],
    creator: p.name,
  };
}

export const viewport: Viewport = {
  themeColor: '#15121e',
  colorScheme: 'dark',
};

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [p, ui, glance] = await Promise.all([getProfile(), getUi(), getGlance()]);

  const nav = [
    { href: '/work', label: ui.nav.work },
    { href: '/projects', label: ui.nav.projects },
    { href: '/logs', label: ui.nav.logs },
    { href: '/about', label: ui.nav.about },
  ];

  return (
    <html lang="en-GB" className={`${display.variable} ${read.variable} ${mono.variable}`} data-phase="dusk" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SKY_BOOT_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SkyProvider>
          <Header
            name={p.name}
            nav={nav}
            glance={glance}
            glanceLabel={ui.nav.glance}
            menuLabel={ui.nav.openMenu}
            book={{ url: p.booking?.url ?? '#', label: ui.actions.book, title: p.booking?.title }}
          />
          <main id="main">{children}</main>
        </SkyProvider>
        <Analytics />
      </body>
    </html>
  );
}
