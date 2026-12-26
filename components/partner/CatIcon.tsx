import Image from 'next/image';
import { Mark } from '../Logo';

/** Branded 3D category render from /public/icons; the Wajed mark when a category has none yet. */
export default function CatIcon({ icon, size = 200, className = '', priority = false }: { icon?: string; size?: number; className?: string; priority?: boolean }) {
  return icon
    ? <Image src={`/icons/${icon}.png`} alt="" width={size} height={size} priority={priority} className={`cat-ic ${className}`} sizes={`${size}px`} />
    : <Mark className={`cat-ic cat-ic-mark ${className}`} />;
}
