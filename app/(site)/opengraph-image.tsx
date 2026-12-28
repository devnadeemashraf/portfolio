import { getProfile } from '@/lib/content';
import { OG_SIZE, ogCard } from '@/lib/og';

export const alt = 'Nadeem Ashraf, Full-Stack Software Engineer';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  const p = await getProfile();
  return ogCard({
    eyebrow: 'nadeemashraf.cyou',
    bright: p.role,
    dim: '',
    name: p.name,
    right: p.available ? p.availableLabel : p.role,
    rightPill: p.available,
    fontSize: 76,
  });
}
