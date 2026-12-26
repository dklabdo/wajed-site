'use client';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { Lines, Reveal } from './ui';

const wilayas = ['Alger', 'Oran', 'Constantine', 'Annaba', 'Blida', 'Sétif', 'Béjaïa', 'Tlemcen'];

export default function City() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1.02]);
  const [q, setQ] = useState('');
  return (
    <section className="city" ref={ref}>
      <motion.div className="city-img" style={{ y, scale, backgroundImage: 'url(/brand/algiers.jpg)' }} />
      <div className="city-shade" />
      <div className="wrap city-in">
        <Reveal className="kicker lime">Made in Algeria</Reveal>
        <h2 className="display h2 white"><Lines text="Born in Algiers.|Built for <every wilaya.>" /></h2>
        <Reveal as="p" className="sec-sub light" delay={0.15}>Wajed is made by and for Algerians — local stores, local products and delivery to your door.</Reveal>
        <Reveal className="city-search" delay={0.25}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Enter your city or wilaya" aria-label="City or wilaya" />
          <a href="#download" className="btn btn-green">Get the app</a>
        </Reveal>
        <Reveal className="chips" delay={0.3}>
          {wilayas.map((w) => <button key={w} onClick={() => setQ(w)}>{w}</button>)}<span>+ more soon</span>
        </Reveal>
      </div>
    </section>
  );
}
