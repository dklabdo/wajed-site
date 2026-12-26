import { useId } from 'react';
import P from '@/lib/logo-paths.json';

/** Vector mascot mark, rebuilt from the brand guide artwork. */
export function Mark({ className, outline = true }: { className?: string; outline?: boolean }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={className} viewBox="-40 -40 735 698" aria-hidden>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#06C029" /><stop offset=".5" stopColor="#2ED62E" /><stop offset="1" stopColor="#9CFF40" />
        </linearGradient>
        <linearGradient id={`e${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#06C029" /><stop offset="1" stopColor="#9CFF40" />
        </linearGradient>
      </defs>
      <path d={P.body} fill={`url(#g${id})`} stroke={outline ? '#fff' : 'none'} strokeWidth="26" strokeLinejoin="round" />
      <path d={P.eyeL} fill="#fff" /><path d={P.eyeR} fill="#fff" />
      <path d={P.eyeL} fill={`url(#e${id})`} transform="translate(272 375) scale(.84) translate(-272 -375)" />
      <path d={P.eyeR} fill={`url(#e${id})`} transform="translate(407 361) scale(.84) translate(-407 -361)" />
      <path d={P.pupilL} fill="#000" /><path d={P.pupilR} fill="#000" />
    </svg>
  );
}

export function Logo({ tone = 'green', className = '' }: { tone?: 'green' | 'white'; className?: string }) {
  const fill = tone === 'green' ? '#06C029' : '#fff';
  return (
    <span className={`logo ${className}`} role="img" aria-label="Wajed">
      <svg className="logo-word" viewBox="-1822 128 1814 366" aria-hidden>
        {P.letters.map((d, i) => <path key={i} d={d} fill={fill} />)}
      </svg>
      <Mark className="logo-mark" />
    </span>
  );
}
