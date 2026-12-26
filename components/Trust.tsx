'use client';
import { motion, useInView, animate } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import Phone from './Phone';
import { Lines, Reveal, Tilt } from './ui';

const items = [
  ['Verified stores', 'Look for the green check. Stores show their followers, orders and real buyer reviews.'],
  ['Confirmed fast', 'Stores usually confirm within 10 minutes — and orders left unanswered are cancelled automatically.'],
  ['Chat with the seller', 'Ask about sizes, colours or timing before and after you order — right inside the app.'],
  ['Real support', 'Report a problem on any order, chat with Wajed support or call every day from 9:00 to 21:00.'],
];

function Count({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => { if (inView) { const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) }); return () => c.stop(); } }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

export default function Trust() {
  return (
    <section className="section ink">
      <div className="wrap trust-grid">
        <div>
          <Reveal className="kicker lime">Shop with confidence</Reveal>
          <h2 className="display h2"><Lines text="We keep an eye|on <every order.>" /></h2>
          <div className="t-cards">
            {items.map(([t, d], i) => (
              <Reveal key={t} className="t-card" delay={i * 0.08}>
                <span className="t-ic display">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3><p>{d}</p>
              </Reveal>
            ))}
          </div>
          <div className="stats">
            <div><b className="display"><Count to={10} /><small> min</small></b><span>Typical store confirmation</span></div>
            <div><b className="display"><Count to={3} /><small> min</small></b><span>Typical support chat reply</span></div>
            <div><b className="display"><Count to={7} /><small>/7</small></b><span>Support, 9:00 – 21:00</span></div>
          </div>
        </div>
        <Reveal className="trust-phones" y={80}>
          <Tilt max={8}><Phone screen="c-23-help-support" /></Tilt>
        </Reveal>
      </div>
    </section>
  );
}
