import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { ArrowUpRight } from '@/components/Icons';
import { PageSky } from '@/components/PageSky';
import { Toc } from '@/components/Toc';
import { SunArc } from '@/components/SunArc';
import { Close } from '@/components/Close';
import { mdxComponents } from '@/components/mdx/Blocks';
import { getTool, getTools, getUi, headingsOf } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getTools()).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = await getTool(slug);
  if (!t) return {};
  return {
    title: `${t.title}: open source`,
    description: t.tagline,
    alternates: { canonical: `/open-source/${slug}` },
    openGraph: { title: t.title, description: t.tagline, url: `/open-source/${slug}` },
  };
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const [tool, ui] = await Promise.all([getTool(slug), getUi()]);
  if (!tool) notFound();
  const headings = headingsOf(tool.source);
  const fromWork = tool.origin === 'work';

  return (
    <article>
      <PageSky
        title={tool.title}
        lead={tool.tagline}
        back={{ href: fromWork ? '/work' : '/projects', label: fromWork ? ui.pages.workTitle : ui.pages.projectsTitle }}
        stack={{ label: ui.reading.builtWith, items: tool.stack }}
        meta={<><span>{tool.kind}</span><span>{fromWork ? 'Built at work, open-sourced' : 'Side project'}</span></>}
      />
      <div className="ground">
        <div className="wrap">
          <dl className="facts">
            <div><dt>Status</dt><dd>{tool.status}</dd></div>
            {(tool.repoUrl || tool.siteUrl) && (
              <div>
                <dt>Links</dt>
                <dd className="facts-links">
                  {tool.siteUrl && (
                    <a className="link-u" href={tool.siteUrl} target="_blank" rel="noopener noreferrer">{ui.actions.live} <ArrowUpRight size={14} /></a>
                  )}
                  {tool.repoUrl && (
                    <a className="link-u" href={tool.repoUrl} target="_blank" rel="noopener noreferrer">{ui.actions.code} <ArrowUpRight size={14} /></a>
                  )}
                </dd>
              </div>
            )}
          </dl>
        </div>
        <div className="wrap doc">
          {headings.length > 1 && (
            <aside className="doc-side">
              <div><Toc headings={headings} label={ui.reading.onThisPage} /></div>
            </aside>
          )}
          <div className="prose">
            <MDXRemote source={tool.source} components={mdxComponents} options={{ blockJS: false }} />
          </div>
        </div>
      </div>
      <SunArc />
      <Close />
    </article>
  );
}
