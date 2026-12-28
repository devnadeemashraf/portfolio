/**
 * Social links: pick a network and type a username (or an email, for Email). The full link is built
 * here, so the CMS never asks for a URL. A full https:// link also works, for profiles with odd paths.
 */

export const NETWORKS = {
  github: { label: 'GitHub', url: (u: string) => `https://github.com/${u}` },
  linkedin: { label: 'LinkedIn', url: (u: string) => `https://www.linkedin.com/in/${u}` },
  x: { label: 'X', url: (u: string) => `https://x.com/${u}` },
  leetcode: { label: 'LeetCode', url: (u: string) => `https://leetcode.com/u/${u}` },
  bluesky: { label: 'Bluesky', url: (u: string) => `https://bsky.app/profile/${u}` },
  medium: { label: 'Medium', url: (u: string) => `https://medium.com/@${u}` },
  instagram: { label: 'Instagram', url: (u: string) => `https://www.instagram.com/${u}` },
  youtube: { label: 'YouTube', url: (u: string) => `https://www.youtube.com/@${u}` },
  email: { label: 'Email', url: (u: string) => `mailto:${u}` },
  website: { label: 'Website', url: (u: string) => (/^https?:\/\//.test(u) ? u : `https://${u}`) },
} as const;

export type Network = keyof typeof NETWORKS;
export type Social = { network: Network; label: string; handle: string; href: string; external: boolean };

export function resolveSocial(item: { network: Network; value: string }): Social | null {
  const raw = item.value.trim();
  if (!raw) return null;
  const n = NETWORKS[item.network];
  const handle = raw.replace(/^@/, '').replace(/^mailto:/, '');
  const href = /^https?:\/\//.test(raw) ? raw : n.url(handle);
  return { network: item.network, label: n.label, handle, href, external: item.network !== 'email' };
}
