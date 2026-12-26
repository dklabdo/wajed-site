'use client';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import Phone from './Phone';
import { Arrow, StoreButtons, Tilt, ease } from './ui';

const Mascot3D = dynamic(() => import('./Mascot3D'), { ssr: false });

const word = (t: string, d: number) => (
  <span className="line-mask"><motion.span className="line-in" initial={{ y: '115%', rotate: 4 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1, delay: d, ease }}>{t}</motion.span></span>
);

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const mascotY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  return (
    <section id="top" className="hero" ref={ref}>
      <motion.div className="hero-bg" style={{ y: bgY }}><i className="shape s1" /><i className="shape s2" /><i className="grid" /></motion.div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="display hero-title">
            {word('SHOP.', 0.35)}{word('WATCH.', 0.47)}
            <span className="line-mask">
              <motion.span className="line-in" initial={{ y: '115%', rotate: 4 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1, delay: 0.59, ease }}>
                GET IT <span className="hl">WAJED.</span>
              </motion.span>
            </span>
          </h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.9, ease }}>
            Discover Algerian stores, watch product reels and order in a few taps. Cash on delivery, in-app chat with the seller, delivery to your door — one app for everything you love.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.9, ease }}>
            <StoreButtons />
          </motion.div>
        </div>

        <div className="hero-stage">
          <motion.div className="mascot-slot" style={{ y: mascotY }} initial={{ opacity: 0, scale: 0.6, rotate: -12 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.7, duration: 1.2, ease }}>
            <Mascot3D />
          </motion.div>
          <motion.div style={{ y: phoneY }} className="hero-phone" initial={{ opacity: 0, y: 80, rotateY: -24 }} animate={{ opacity: 1, y: 0, rotateY: 0 }} transition={{ delay: 0.5, duration: 1.3, ease }}>
            <Tilt max={9}><Phone screen="c-04-home" priority label="Wajed home screen" /></Tilt>
          </motion.div>
        </div>
      </div>
      
    </section>
  );
}
export { Arrow };
