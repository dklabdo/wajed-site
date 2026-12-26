'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import Phone from './Phone';
import { Arrow, Lines, Reveal, Tilt, ease } from './ui';
import type { ScreenId } from '@/lib/screens';

const tabs: { k: string; title: string; text: string; screen: ScreenId; pts: string[] }[] = [
  { k: 'Dashboard', title: 'Your whole store, at a glance.', text: 'Orders, revenue, visits and new leads for today — plus one-tap shortcuts to add a product, a video or an offer.', screen: 's-04-dashboard', pts: ['Accept orders with a live toggle', 'Seven-day sales chart', 'Quick actions: Product · Video · Offer'] },
  { k: 'Orders', title: 'Accept, prepare, hand over.', text: 'New orders arrive with a countdown. Accept or reject, track every status and request a Wajed driver when it is ready.', screen: 's-05-orders', pts: ['10-minute accept window keeps your ranking up', 'Delivery or store pickup per order', 'Pickup code for the driver'] },
  { k: 'Chats', title: 'Turn leads into clients.', text: 'Talk to buyers with order context on top, quick replies, product and offer cards, and automatic status messages.', screen: 's-08-conversation', pts: ['Leads & clients in one inbox', 'Send products and offers in chat', 'Auto-messages on every status change'] },
];

export default function Sellers() {
  const [i, setI] = useState(0);
  const t = tabs[i];
  return (
    <section id="sell" className="section sellers">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <Reveal className="kicker">Sell with Wajed</Reveal>
            <h2 className="display h2"><Lines text="Grow your business|<on your schedule.>" /></h2>
          </div>
          <Reveal as="p" className="sec-sub" delay={0.15}>Open your store, post products and reels, and reach new customers. Wajed handles checkout and delivery requests so you can focus on what you make.</Reveal>
        </header>

        <Reveal className="sell-card">
          <div className="sell-left">
            <div className="tabs" role="tablist">
              {tabs.map((x, k) => (
                <button key={x.k} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}>
                  {k === i && <motion.i layoutId="tabpill" className="tab-pill" transition={{ duration: 0.5, ease }} />}
                  <span>{x.k}</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div className="sell-body" key={t.k} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease }}>
                <h3 className="display">{t.title}</h3>
                <p>{t.text}</p>
                <ul className="ticks light">{t.pts.map((p) => <li key={p}>{p}</li>)}</ul>
              </motion.div>
            </AnimatePresence>
            <a href="/store" className="btn btn-lime">Become a seller <Arrow /></a>
          </div>
          <div className="sell-right">
            <div className="sell-halo" />
            <Tilt max={9}>
              <AnimatePresence mode="wait">
                <motion.div key={t.screen} initial={{ opacity: 0, rotateY: 40, x: 40 }} animate={{ opacity: 1, rotateY: 0, x: 0 }} exit={{ opacity: 0, rotateY: -40, x: -40 }} transition={{ duration: 0.55, ease }} style={{ transformStyle: 'preserve-3d' }}>
                  <Phone screen={t.screen} />
                </motion.div>
              </AnimatePresence>
            </Tilt>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
