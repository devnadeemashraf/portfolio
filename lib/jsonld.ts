const SITE = 'https://nadeemashraf.cyou';

export function personJsonLd(
  p: { name: string; role: string; lead: string; city: string },
  socials: readonly { href: string; external: boolean }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: p.name,
    jobTitle: p.role,
    url: SITE,
    description: p.lead.replace(/\s+/g, ' '),
    address: { '@type': 'PostalAddress', addressLocality: p.city },
    sameAs: socials.filter((s) => s.external).map((s) => s.href),
  };
}

export function blogPostingJsonLd(
  post: { title: string; summary: string; date: string | null; updated?: string | null; slug: string; tags?: readonly string[]; stack?: readonly string[]; minutes?: number },
  author: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    datePublished: post.date ?? undefined,
    dateModified: post.updated ?? post.date ?? undefined,
    keywords: [...(post.stack ?? []), ...(post.tags ?? [])].join(', ') || undefined,
    timeRequired: post.minutes ? `PT${post.minutes}M` : undefined,
    inLanguage: 'en-GB',
    author: { '@type': 'Person', name: author, url: SITE },
    mainEntityOfPage: `${SITE}/logs/${post.slug}`,
    url: `${SITE}/logs/${post.slug}`,
  };
}

export function websiteJsonLd(name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url: SITE,
    inLanguage: 'en-GB',
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
  };
}
