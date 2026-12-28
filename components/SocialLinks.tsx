import type { Social } from '@/lib/socials';
import { socialIcon, Rss } from './Icons';

/** Icon-only links. The name is the accessible label and shows as a tooltip on hover and focus. */
export function SocialLinks({
  items,
  rss,
  className = '',
}: {
  items: readonly Social[];
  rss?: { href: string; label: string };
  className?: string;
}) {
  return (
    <ul className={`social-icons ${className}`}>
      {items.map((s) => {
        const Icon = socialIcon(s.network);
        const name = s.network === 'email' ? `${s.label}: ${s.handle}` : `${s.label}, @${s.handle}`;
        return (
          <li key={s.href}>
            <a
              className="icon-btn"
              href={s.href}
              aria-label={name}
              data-tip={s.label}
              data-track="social_click"
              data-label={s.network}
              {...(s.external ? { target: '_blank', rel: 'me noopener noreferrer' } : {})}
            >
              <Icon size={18} />
            </a>
          </li>
        );
      })}
      {rss && (
        <li>
          <a className="icon-btn" href={rss.href} aria-label={rss.label} data-tip={rss.label}>
            <Rss size={18} />
          </a>
        </li>
      )}
    </ul>
  );
}
