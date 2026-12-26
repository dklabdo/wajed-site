'use client';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Logo } from './Logo';
import { Arrow } from './ui';

const links = [['Shop', '#features'], ['How it works', '#how'], ['Reels', '#reels'], ['Sell', '#sell'], ['FAQ', '#faq']];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  return (
    <motion.header className={`nav ${solid ? 'solid' : ''}`} initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
      <a href="#top" className="nav-logo" aria-label="Wajed home"><Logo tone={solid ? 'green' : 'white'} /></a>
      <nav className={`nav-links ${open ? 'open' : ''}`}>
        {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
      </nav>
      <a href="#download" className="btn btn-dark nav-cta">Get the app <Arrow /></a>
      <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
    </motion.header>
  );
}
