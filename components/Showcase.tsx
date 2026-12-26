'use client';
import { motion, useMotionValueEvent, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';
import Phone from './Phone';
import { Arrow, ease } from './ui';
import type { ScreenId } from '@/lib/screens';

const steps: { n: string; title: string; text: string; screen: ScreenId }[] = [
  { n: '01', title: 'Discover', text: 'Open Wajed and browse offers, categories and the top stores near you — all on one home screen.', screen: 'c-04-home' },
  { n: '02', title: 'Watch', text: 'Scroll the reels feed. See the product in action and tap Buy without leaving the video.', screen: 'c-09-reels-feed' },
  { n: '03', title: 'Choose', text: 'Pick a size, a quantity, read verified reviews and message the seller before you order.', screen: 'c-08-product-details' },
  { n: '04', title: 'Order', text: 'Choose Wajed delivery or store pickup, add a note for the seller and pay cash on delivery.', screen: 'c-12-checkout' },
  { n: '05', title: 'Track', text: 'The store confirms, prepares and hands over to a driver. Follow every step and chat any time.', screen: 'c-13-order-confirmed' },
];

export default function Showcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => setI(Math.min(steps.length - 1, Math.floor(v * steps.length * 0.999))));
  const rotY = useTransform(scrollYProgress, [0, 0.5, 1], [-18, 8, -14]);
  const rotX = useTransform(scrollYProgress, [0, 1], [6, -4]);
  const prog = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const s = steps[i];
  return (
    <section id="how" className="showcase" ref={ref} style={{ height: `${steps.length * 85 + 40}vh` }}>
      <div className="sc-sticky">
        <div className="sc-bg"><i className="shape s3" /></div>
        <div className="wrap sc-grid">
          <div className="sc-copy">
            <span className="kicker">How it works</span>
            <h2 className="display h2">Five taps.<br /><em className="acc">Zero stress.</em></h2>
            <div className="sc-steps">
              {steps.map((st, k) => (
                <div key={st.n} className={`sc-step ${k === i ? 'on' : ''} ${k < i ? 'done' : ''}`}>
                  <span className="sc-n display">{st.n}</span>
                  <div><h3>{st.title}</h3>
                    <motion.p initial={false} animate={{ height: k === i ? 'auto' : 0, opacity: k === i ? 1 : 0 }} transition={{ duration: 0.5, ease }}>{st.text}</motion.p>
                  </div>
                </div>
              ))}
            </div>
            <a href="#download" className="btn btn-dark">Download Wajed <Arrow /></a>
          </div>

          <div className="sc-stage">
            <div className="sc-ring" />
            <motion.div className="sc-phone" style={{ rotateY: rotY, rotateX: rotX }}>
              <AnimatePresence mode="popLayout">
                <motion.div key={s.screen} className="sc-swap" initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 1.04, y: -30 }} transition={{ duration: 0.55, ease }}>
                  <Phone screen={s.screen} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <div className="sc-caption"><b className="display">{s.title}</b><p>{s.text}</p></div>
            <div className="sc-progress"><motion.i style={{ height: prog }} /></div>
            <div className="sc-count display">{s.n}<small>/05</small></div>
          </div>
        </div>
      </div>
    </section>
  );
}
