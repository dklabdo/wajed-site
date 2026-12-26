'use client';
import { motion, useMotionValue, useSpring, useTransform, type HTMLMotionProps } from 'motion/react';
import { useRef } from 'react';

export const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div', ...rest }: { children: React.ReactNode; delay?: number; y?: number; className?: string; as?: 'div' | 'h2' | 'p' | 'li' } & Omit<HTMLMotionProps<'div'>, 'children'>) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, delay, ease }} {...rest}>
      {children}
    </Tag>
  );
}

/** Headline that reveals line by line (lines split on "|", <x> = accent). */
export function Lines({ text, className = '' }: { text: string; className?: string }) {
  const mask = { hidden: {}, show: {} };
  const line = { hidden: { y: '110%' }, show: (i: number) => ({ y: 0, transition: { duration: 0.9, delay: i * 0.09, ease } }) };
  return (
    <span className={className}>
      {text.split('|').map((l, i) => (
        <motion.span key={i} className="line-mask" variants={mask} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
          <motion.span className="line-in" variants={line} custom={i}>
            {l.split(/(<[^>]+>)/).map((t, k) => (/^<.*>$/.test(t) ? <em key={k} className="acc">{t.slice(1, -1)}</em> : t))}
          </motion.span>
        </motion.span>
      ))}
    </span>
  );
}

/** 3D pointer-tilt wrapper. */
export function Tilt({ children, max = 10, className = '' }: { children: React.ReactNode; max?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 16 }), sy = useSpring(y, { stiffness: 120, damping: 16 });
  const ry = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const rx = useTransform(sy, [-0.5, 0.5], [max, -max]);
  return (
    <div className={`tilt-wrap ${className}`}
      onPointerMove={(e) => { const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - 0.5); y.set((e.clientY - r.top) / r.height - 0.5); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      <motion.div ref={ref} style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}>{children}</motion.div>
    </div>
  );
}

export function StoreButtons({ dark = false }: { dark?: boolean }) {
  return (
    <div className="store-btns">
      <a href="#" className={`store-btn ${dark ? 'dark' : ''}`}>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.8-3.5.8-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.600-.7 3-.7s1.800.7 3 .7c1.300 0 2.100-1.100 2.800-2.200.9-1.300 1.300-2.500 1.300-2.600-.1 0-2.500-1-2.500-3.800zM14.200 5.800c.6-.8 1.100-1.900 1-3-.9 0-2.100.6-2.700 1.400-.6.700-1.100 1.800-1 2.900 1.100.1 2.100-.5 2.700-1.300z"/></svg>
        <span><small>Download on the</small><b>App Store</b></span>
      </a>
      <a href="#" className={`store-btn ${dark ? 'dark' : ''}`}>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M4 2.5v19c0 .5.5.8.9.5l16-9.5c.4-.2.4-.8 0-1L4.900 2c-.4-.3-.9 0-.9.500z"/></svg>
        <span><small>Get it on</small><b>Google Play</b></span>
      </a>
    </div>
  );
}

export const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
