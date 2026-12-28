import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { PageSky } from '@/components/PageSky';
import { Toc } from '@/components/Toc';
import { SunArc } from '@/components/SunArc';
import { Close } from '@/components/Close';
import { mdxComponents, Tldr } from '@/components/mdx/Blocks';
import { formatDay, getLog, getLogs, getProfile, getUi, headingsOf } from '@/lib/content';
import { blogPostingJsonLd, breadcrumbJsonLd } from '@/lib/jsonld';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getLogs()).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = await getLog(slug);
  if (!r) return {};
  const { log } = r;
  return {
    title: log.title,
    description: log.summary,
    keywords: [...log.tags],
    alternates: { canonical: `/logs/${slug}` },
    openGraph: {
      title: log.title,
      description: log.summary,
      type: 'article',
      publishedTime: log.date ?? undefined,
      modifiedTime: log.updated ?? undefined,
      tags: [...log.tags],
      url: `/logs/${slug}`,
    },
  };
}

export default async function LogPost({ params }: Props) {
  const { slug } = await params;
  const [r, profile, ui] = await Promise.all([getLog(slug), getProfile(), getUi()]);
  if (!r) notFound();
  const { log, newer, older } = r;
  const headings = headingsOf(log.source);

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            blogPostingJsonLd({ ...log, slug }, profile.name),
            breadcrumbJsonLd([{ name: ui.pages.logsTitle, path: '/logs' }, { name: log.title, path: `/logs/${slug}` }]),
          ]),
        }}
      />
      <PageSky
        title={log.title}
        lead={log.summary}
        back={{ href: '/logs', label: ui.pages.logsTitle }}
        stack={{ label: ui.reading.builtWith, items: log.stack }}
        meta={
          <>
            {log.status !== 'published' && <span className="draft-flag">{log.status === 'review' ? 'In review' : 'Draft'}, not live</span>}
            <time dateTime={log.date ?? undefined}>{formatDay(log.date)}</time>
            {log.updated && log.updated !== log.date && <span>{ui.reading.updated} {formatDay(log.updated)}</span>}
            <span>{log.minutes} {ui.reading.minRead}</span>
          </>
        }
      />
      <div className="ground">
        <div className="wrap doc">
          {headings.length > 1 && (
            <aside className="doc-side">
              <div><Toc headings={headings} label={ui.reading.onThisPage} /></div>
            </aside>
          )}
          <div className="prose">
            <Tldr items={log.tldr} label={ui.reading.tldr} />
            <MDXRemote source={log.source} components={mdxComponents} options={{ blockJS: false }} />
            <div className="byline-card">
              <span>
                <strong>{ui.reading.writtenBy} {profile.name}</strong>
                <span>{profile.role}.{profile.available ? ` ${profile.availableLabel}.` : ''}</span>
              </span>
              <a className="btn btn-sun" href={profile.booking?.url ?? '#'} target="_blank" rel="noopener noreferrer" data-track="book_click" data-label={profile.booking?.title}>
                {ui.actions.book}
              </a>
            </div>
          </div>
        </div>
        {(older || newer) && (
          <nav className="wrap prevnext" aria-label="More build logs">
            {older && (
              <Link href={`/logs/${older.slug}`}>
                <span className="dir">{ui.reading.previous}</span>
                <strong>{older.title}</strong>
              </Link>
            )}
            {newer && (
              <Link href={`/logs/${newer.slug}`} className="next">
                <span className="dir">{ui.reading.next}</span>
                <strong>{newer.title}</strong>
              </Link>
            )}
          </nav>
        )}
      </div>
      <SunArc />
      <Close />
    </article>
  );
}
