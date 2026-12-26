'use client';
import Image from 'next/image';
import { SCREEN_SIZE, type ScreenId } from '@/lib/screens';

type Props = { screen: ScreenId; className?: string; auto?: boolean; priority?: boolean; label?: string };

/** Device frame showing a REAL app screenshot. Tall captures slowly auto-scroll like a real feed. */
export default function Phone({ screen, className = '', auto = false, priority = false, label }: Props) {
  const [w, h] = SCREEN_SIZE[screen];
  const rawOverflow = Math.max(0, h - 844);
  const overflow = rawOverflow > 40 ? rawOverflow : 0; // ignore tiny overflow, just clip it
  const shift = overflow ? (overflow / h) * 100 : 0;
  return (
    <div className={`phone ${className}`}>
      <div className="phone-body">
        <div className="phone-screen">
          <div className="phone-island" />
          <div
            className={`phone-scroll ${auto && shift ? 'is-auto' : ''}`}
            style={{ ['--shift' as string]: `-${shift}%`, ['--dur' as string]: `${Math.max(7, overflow / 45)}s` }}
          >
            <Image src={`/screens/${screen}.png`} alt={label ?? `Wajed app — ${screen}`} width={w} height={h} priority={priority} sizes="(max-width:700px) 70vw, 340px" quality={95} draggable={false} />
          </div>
          <div className="phone-glare" />
        </div>
      </div>
    </div>
  );
}
