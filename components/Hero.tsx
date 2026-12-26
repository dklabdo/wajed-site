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
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const mascotY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  return (
    <section id="top" className="hero" ref={ref}>
      <motion.div className="hero-bg" style={{ y: bgY }}><i className="shape s1" /><i className="shape s2" /><i className="grid" /></motion.div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.span className="eyebrow pill" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease }}>
            <b>Stores</b> · <b>Reels</b> · <b>Delivery</b>
          </motion.span>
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
            <ul className="trust">
              <li><Dot />Cash on delivery</li><li><Dot />Verified stores</li><li><Dot />Made in DZ</li>
            </ul>
          </motion.div>
        </div>

        <div className="hero-stage">
          <motion.div className="mascot-slot" style={{ y: mascotY }} initial={{ opacity: 0, scale: 0.6, rotate: -12 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.7, duration: 1.2, ease }}>
            <Mascot3D />
          </motion.div>
          <motion.div style={{ y: phoneY }} className="hero-phone" initial={{ opacity: 0, y: 80, rotateY: -24 }} animate={{ opacity: 1, y: 0, rotateY: 0 }} transition={{ delay: 0.5, duration: 1.3, ease }}>
            <Tilt max={9}><Phone screen="c-04-home" priority label="Wajed home screen" /></Tilt>
          </motion.div>
          <motion.div style={{ y: cardY }} className="float-card fc1" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3, duration: 1, ease }}>
            <span className="fc-ic ok">✓</span>
            <div><b>Order sent!</b><small>Pâtisserie Amel · #W-10234</small></div>
          </motion.div>
          <motion.div style={{ y: cardY }} className="float-card fc2" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5, duration: 1, ease }}>
            <div><small>Fraisier cake – 8 people</small><b>4,500 DA</b></div>
            <span className="tag">Free delivery</span>
          </motion.div>
        </div>
      </div>
      
    </section>
  );
}
const Dot = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.500" /></svg>;
export { Arrow };
