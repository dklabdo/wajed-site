'use client';
import type { Niche } from '@/lib/categories';

export default function NicheGrid({ niches }: { niches: Niche[] }) {
  const pick = (n: string) => {
    window.dispatchEvent(new CustomEvent('wajed:niche', { detail: n }));
    document.getElementById('formulaire')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <div className="niche-grid">
      {niches.map((n) => (
        <button type="button" key={n.n} className="niche" onClick={() => pick(n.niche)}>
          {n.prio === 'Haute' && <span className="np">Priorité lancement</span>}
          <b>{n.niche}</b>
          <small>{n.examples}</small>
          <span className="n-go">Je suis dans cette niche →</span>
        </button>
      ))}
    </div>
  );
}
