'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Logo } from '../Logo';
import { Arrow } from '../ui';

export default function PartnerNav({ cta = 'Devenir partenaire', href = '#formulaire' }: { cta?: string; href?: string }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  return (
    <header className={`nav ${solid ? 'solid' : ''}`}>
      <Link href="/" className="nav-logo" aria-label="Wajed, accueil"><Logo tone={solid ? 'green' : 'white'} /></Link>
      <nav className="nav-links pn-links">
        <Link href="/store">Commerces</Link>
        <Link href="/delivery">Livreurs</Link>
      </nav>
      <a href={href} className="btn btn-dark nav-cta">{cta} <Arrow /></a>
    </header>
  );
}
