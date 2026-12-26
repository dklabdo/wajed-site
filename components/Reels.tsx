'use client';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import Phone from './Phone';
import { Lines, Reveal } from './ui';

export default function Reels() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yL = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const yR = useTransform(scrollYProgress, [0, 1], [-40, 60]);
  const rL = useTransform(scrollYProgress, [0, 1], [-14, 6]);
  const rR = useTransform(scrollYProgress, [0, 1], [14, -6]);
  return (
    <section id="reels" className="section dark reels" ref={ref}>
      <div className="glow g1" /><div className="glow g2" />
      <div className="wrap reels-grid">
        <div className="reels-copy">
          <Reveal className="kicker lime">Shop in motion</Reveal>
          <h2 className="display h2"><Lines text="Watch it.|Love it.|<Buy it.>" /></h2>
          <Reveal as="p" className="sec-sub" delay={0.15}>Sellers post short videos of their products. Follow your favourites, join the conversation in the comments, and buy straight from the video with one tap.</Reveal>
          <ul className="ticks">
            {['A “For you” feed and a “Following” feed', 'Like, comment, share and save', 'A Buy button pinned to every product video'].map((t, i) => <Reveal as="li" key={t} delay={0.2 + i * 0.08}>{t}</Reveal>)}
          </ul>
        </div>
        <div className="reels-stage">
          <motion.div className="rp rp1" style={{ y: yL, rotateY: rL }}><Phone screen="c-09-reels-feed" /></motion.div>
          <motion.div className="rp rp2" style={{ y: yR, rotateY: rR }}><Phone screen="c-10-reel-comments" /></motion.div>
        </div>
      </div>
    </section>
  );
}
