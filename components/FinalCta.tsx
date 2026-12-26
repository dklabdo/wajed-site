'use client';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { Lines, StoreButtons, Reveal } from './ui';
import Phone from './Phone';

const Mascot3D = dynamic(() => import('./Mascot3D'), { ssr: false });

export default function FinalCta() {
  return (
    <section id="download" className="cta">
      <div className="hero-bg"><i className="shape s1" /><i className="shape s2" /><i className="grid" /></div>
      <div className="wrap cta-grid">
        <div>
          <Reveal className="kicker white">Get the app · it’s free</Reveal>
          <h2 className="display cta-title"><Lines text="READY?|<WAJED.>" /></h2>
          <Reveal as="p" className="lead" delay={0.2}>Download Wajed and get your first order on its way today.</Reveal>
          <Reveal delay={0.3}><StoreButtons /></Reveal>
        </div>
        <div className="cta-stage">
          <Mascot3D className="cta-mascot" />
          <motion.div className="cta-phone" initial={{ y: 120, rotate: 8, opacity: 0 }} whileInView={{ y: 0, rotate: 8, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
            <Phone screen="c-13-order-confirmed" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
