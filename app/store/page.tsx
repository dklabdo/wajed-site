import type { Metadata } from 'next';
import Link from 'next/link';
import PartnerNav from '@/components/partner/PartnerNav';
import CatIcon from '@/components/partner/CatIcon';
import Footer from '@/components/Footer';
import { Lines, Reveal } from '@/components/ui';
import { categories, totalNiches } from '@/lib/categories';

export const metadata: Metadata = {
  title: 'Devenez commerce partenaire de Wajed',
  description: `Choisissez votre catégorie parmi ${categories.length} et réservez votre place de partenaire fondateur de Wajed.`,
};

export default function StoreIndex() {
  return (
    <main className="partner">
      <PartnerNav href="#categories" cta="Choisir ma catégorie" />
      <section className="p-hero short">
        <div className="hero-bg"><i className="shape s1" /><i className="shape s2" /><i className="grid" /></div>
        <div className="wrap">
          <Reveal className="kicker white">Pré-lancement · Partenaires fondateurs</Reveal>
          <h1 className="display p-title"><Lines text="Votre commerce,|<sur Wajed.>" /></h1>
          <Reveal as="p" className="lead" delay={0.2}>{categories.length} catégories, {totalNiches} niches. Choisissez la vôtre : la page et le formulaire sont adaptés à votre métier.</Reveal>
        </div>
      </section>
      <section className="section" id="categories">
        <div className="wrap cat-grid">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 4) * 0.06}>
              <Link href={`/store/${c.slug}`} className="cat-card">
                <span className="cc-box"><CatIcon icon={c.icon} size={220} className="cc-icon" /></span>
                <b className="display">{c.name}</b>
                <small lang="ar" dir="rtl">{c.ar}</small>
                <em>{c.niches.length} niches</em>
                <span className="cc-go">Devenir partenaire →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
