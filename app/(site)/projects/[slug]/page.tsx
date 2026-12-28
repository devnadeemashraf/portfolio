import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { PageSky } from '@/components/PageSky';
import { Toc } from '@/components/Toc';
import { SunArc } from '@/components/SunArc';
import { Close } from '@/components/Close';
import { ArrowUpRight } from '@/components/Icons';
import { Unbuilt } from '@/components/Unbuilt';
import { mdxComponents } from '@/components/mdx/Blocks';
import { getProject, getProjects, getUi, headingsOf, unbuiltNote } from '@/lib/content';
import { breadcrumbJsonLd } from '@/lib/jsonld';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title}: case study`,
    description: p.oneLiner,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: p.title, description: p.oneLiner, type: 'article', url: `/projects/${slug}` },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const [project, projects, ui] = await Promise.all([getProject(slug), getProjects(), getUi()]);
  if (!project) notFound();
  const headings = headingsOf(project.source);
  const idx = projects.findIndex((p) => p.slug === slug);
  const unbuilt = unbuiltNote(project);
  const next = projects.length > 1 ? projects[(idx + 1) % projects.length] : null;

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([{ name: ui.pages.projectsTitle, path: '/projects' }, { name: project.title, path: `/projects/${slug}` }]),
          ),
        }}
      />
      <PageSky
        title={project.title}
        lead={project.oneLiner}
        back={{ href: '/projects', label: ui.pages.projectsTitle }}
        stack={{ label: ui.reading.builtWith, items: project.stack }}
        meta={<><span>Case study</span><span>{project.status}</span></>}
      />
      <div className="ground">
        <div className="wrap">
          <dl className="facts">
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Timeline</dt><dd>{project.timeline}</dd></div>
            <div><dt>Team</dt><dd>{project.team}</dd></div>
            {(project.liveUrl || project.codeUrl) && (
              <div>
                <dt>Links</dt>
                <dd className="facts-links">
                  {project.liveUrl && (
                    <a className="link-u" href={project.liveUrl} target="_blank" rel="noopener noreferrer">{ui.actions.live} <ArrowUpRight size={14} /></a>
                  )}
                  {project.codeUrl && (
                    <a className="link-u" href={project.codeUrl} target="_blank" rel="noopener noreferrer">{ui.actions.code} <ArrowUpRight size={14} /></a>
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
            {unbuilt && <Unbuilt note={unbuilt} className="unbuilt-page" />}
            <MDXRemote source={project.source} components={mdxComponents} options={{ blockJS: false }} />
          </div>
        </div>
        {next && next.slug !== slug && (
          <nav className="wrap prevnext" aria-label="Next case study">
            <Link href={`/projects/${next.slug}`} className="next">
              <span className="dir">{ui.reading.nextCaseStudy}</span>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        )}
      </div>
      <SunArc />
      <Close />
    </article>
  );
}
