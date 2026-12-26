'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Arrow, Lines, Reveal, ease } from './ui';

const faqs = [
  ['How do I pay for an order?', 'Today you pay in cash on delivery — you hand the payment to the driver when your order arrives. CIB / Edahabia card payments are coming soon.'],
  ['How does delivery work?', 'At checkout choose Wajed delivery (you see the price and the estimated time before you confirm) or pick up at the store when it is ready.'],
  ['How fast will the store confirm my order?', 'Stores usually confirm within 10 minutes. Orders that are not accepted in time are cancelled automatically, so you are never left waiting.'],
  ['Can I talk to the seller?', 'Yes. Tap Message on any store or product page, and keep chatting about your order after you place it.'],
  ['Something went wrong with my order.', 'Open Help & support, tap Report a problem on the order, or chat with Wajed support. We are online every day from 9:00 to 21:00.'],
  ['How do I sell on Wajed?', 'Download the app, switch to the seller side and set up your store. You can add products, post videos and offers, and manage orders and chats from one place.'],
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section faq">
      <div className="wrap faq-grid">
        <div>
          <Reveal className="kicker">FAQ</Reveal>
          <h2 className="display h2"><Lines text="Questions?|We’re <wajed.>" /></h2>
          <Reveal as="p" className="sec-sub" delay={0.15}>Quick answers to the things people ask us most. Still stuck? Our team replies in minutes.</Reveal>
          <Reveal className="help-card" delay={0.2}>
            <span className="help-ic">💬</span>
            <div><b>Chat with us</b><a href="mailto:support@wajed.dz">support@wajed.dz <Arrow /></a></div>
          </Reveal>
        </div>
        <div className="acc-list">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} className={`acc-item ${open === i ? 'open' : ''}`} delay={i * 0.05} y={24}>
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                <span>{q}</span><i className="plus" />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} style={{ overflow: 'hidden' }}>
                    <p>{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
