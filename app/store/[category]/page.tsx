import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PartnerNav from '@/components/partner/PartnerNav';
import StoreForm from '@/components/partner/StoreForm';
import NicheGrid from '@/components/partner/NicheGrid';
import MobileCta from '@/components/partner/MobileCta';
import PartnerFaq from '@/components/partner/Faq';
import Phone from '@/components/Phone';
import CatIcon from '@/components/partner/CatIcon';
import Footer from '@/components/Footer';
import { Lines, Reveal } from '@/components/ui';
import { categories, getCategory, seasonPeaks } from '@/lib/categories';

export const dynamicParams = false;
export function generateStaticParams() { return categories.map((c) => ({ category: c.slug })); }

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).category);
  if (!c) return {};
  return {
    title: `${c.name} : devenez partenaire fondateur de Wajed`,
    description: `${c.pitch} Inscription en 3 minutes, places de lancement limitées.`,
    openGraph: { title: `Wajed pour ${c.name}`, description: c.pitch, type: 'website' },
  };
}

export default async function StoreCategoryPage({ params }: Props) {
  const c = getCategory((await params).category);
  if (!c) notFound();
  const peaks = seasonPeaks(c).slice(0, 6);
  const high = c.niches.filter((n) => n.prio === 'Haute').length;
  const others = categories.filter((x) => x.slug !== c.slug);

  const faq: [string, string][] = [
    ['Qu’est-ce que Wajed ?', 'Wajed est l’application algérienne qui permet de découvrir des commerces locaux, regarder les vidéos de leurs produits et commander en quelques taps.'],
    ['Combien de temps prend l’inscription ?', 'Environ 3 minutes. Six questions seulement sont obligatoires, les autres se font en un clic et peuvent être passées ou complétées plus tard depuis votre profil.'],
    ['Qui s’occupe de la livraison ?', 'Vous choisissez : vos propres livreurs, les livreurs Wajed, les deux, ou le retrait sur place uniquement.'],
    ['Est-ce que je dois créer mes vidéos ?', 'Non. Avec votre accord, l’équipe Wajed montre votre commerce et vos produits dans ses vidéos et publicités. Vous pouvez aussi nous aider avec votre propre contenu.'],
    ['Et si je n’ai pas encore de catalogue en ligne ?', 'Vous nous indiquez le nombre de produits que vous vendez, et l’équipe vous aide à mettre votre catalogue en ligne.'],
    ['Quels sont les frais ?', 'L’équipe Wajed vous présente les conditions (dont la commission sur les commandes) pendant l’onboarding, avant toute activation.'],
  ];

  return (
    <main className="partner">
      <PartnerNav />
      <section className="p-hero">
        <div className="hero-bg"><i className="shape s1" /><i className="shape s2" /><i className="grid" /></div>
        <div className="wrap p-hero-grid">
          <div>
            <Reveal className="kicker white">Pré-lancement · Partenaires fondateurs</Reveal>
            <h1 className="display p-title"><Lines text={c.headline} /></h1>
            <Reveal as="p" className="lead" delay={0.2}>{c.pitch}</Reveal>
            <Reveal delay={0.3} className="p-cta-row">
              <a href="#formulaire" className="btn btn-lime">Réserver ma place · 3 min →</a>
              <span className="p-note">Gratuit, sans engagement</span>
            </Reveal>
            <Reveal delay={0.4}>
              <ul className="p-proof">
                <li><b>{c.niches.length}</b> niches {c.name.toLowerCase()}</li>
                <li><b>{high}</b> à priorité lancement</li>
                <li><b>6</b> questions obligatoires</li>
              </ul>
            </Reveal>
          </div>
          <div className="p-hero-stage"><CatIcon icon={c.icon} size={300} className="p-icon" priority /><Phone screen="c-07-store-page" priority label={`Page boutique ${c.name} sur Wajed`} /></div>
        </div>
      </section>

      <section className="section p-benefits">
        <div className="wrap">
          <header className="sec-head">
            <div><Reveal className="kicker">Pourquoi Wajed</Reveal><h2 className="display h2"><Lines text="Fait pour|<votre métier.>" /></h2></div>
            <Reveal as="p" className="sec-sub" delay={0.15}>{c.stat}.</Reveal>
          </header>
          <div className="ben-grid">
            {c.benefits.map((b, i) => (
              <Reveal key={b.t} delay={i * 0.08} className="ben"><span className="ben-n">0{i + 1}</span><h3 className="display">{b.t}</h3><p>{b.d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

            <section className="p-form-sec">
        <div className="wrap p-form-head">
          <div><Reveal className="kicker">Rejoignez le lancement</Reveal><h2 className="display h2"><Lines text="Réservez|<votre place.>" /></h2></div>
          <div className="p-perks"><ul className="ticks">
            <li>Badge « partenaire fondateur »</li>
            <li>Boutique mise en ligne avec l’équipe</li>
            <li>Première vidéo réalisée par Wajed</li>
            <li>Priorité dans les premiers quartiers ouverts</li>
          </ul>
          <p className="p-aside-note">Avantages de lancement indicatifs, confirmés par l’équipe pendant l’onboarding.</p></div>
        </div>
        <StoreForm category={c} />
      </section>

      <section className="section dark p-how">
        <div className="wrap">
          <header className="sec-head"><div><Reveal className="kicker lime">Comment ça marche</Reveal><h2 className="display h2 white"><Lines text="Trois étapes,|<zéro prise de tête.>" /></h2></div></header>
          <div className="how-grid">
            {[['Vous répondez', 'Trois minutes, surtout des clics. Vos réponses servent à ouvrir la boutique, organiser la livraison et cibler vos vidéos.'], ['On met votre boutique en ligne', 'Catalogue, horaires, délai de préparation : l’équipe vous accompagne sur WhatsApp.'], ['Vous recevez des commandes', 'Acceptez en un tap, préparez, remettez au livreur. Vos vidéos font le reste.']].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.1} className="how"><span className="display">{i + 1}</span><h3>{t}</h3><p>{d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      {!!peaks.length && (
        <section className="section p-peaks">
          <div className="wrap">
            <header className="sec-head"><div><Reveal className="kicker">Votre calendrier</Reveal><h2 className="display h2"><Lines text="On prépare vos|<pics de vente.>" /></h2></div><Reveal as="p" className="sec-sub" delay={0.15}>Chaque commerce reçoit son contenu avant son pic, pas pendant.</Reveal></header>
            <div className="peak-row">
              {peaks.map((p, i) => (
                <Reveal key={p.label} delay={i * 0.06} className="peak"><b>{p.label}</b><small>{p.niches.slice(0, 3).join(' · ')}{p.niches.length > 3 ? ` +${p.niches.length - 3}` : ''}</small></Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section p-niches">
        <div className="wrap">
          <header className="sec-head"><div><Reveal className="kicker">Votre spécialité</Reveal><h2 className="display h2"><Lines text="Choisissez|<votre niche.>" /></h2></div><Reveal as="p" className="sec-sub" delay={0.15}>Touchez la vôtre : elle sera déjà cochée dans le formulaire.</Reveal></header>
          <NicheGrid niches={c.niches} />
        </div>
      </section>

      <section className="section p-app">
        <div className="wrap p-app-grid">
          <div>
            <Reveal className="kicker">L’app vendeur</Reveal>
            <h2 className="display h2"><Lines text="Votre boutique,|<dans la poche.>" /></h2>
            <Reveal as="p" className="sec-sub" delay={0.1}>Commandes avec compte à rebours, statuts, chat avec le client et demande de livreur Wajed quand c’est prêt.</Reveal>
            <ul className="ticks mt">{['Acceptez ou refusez en un tap', 'Code de retrait pour chaque livreur', 'Statistiques de la semaine'].map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="p-app-phones"><Phone screen="s-05-orders" label="Commandes dans l’app vendeur" /><Phone screen="s-04-dashboard" label="Tableau de bord vendeur" /></div>
        </div>
      </section>


      <section className="section faq p-faq">
        <div className="wrap faq-grid"><div><Reveal className="kicker">Questions</Reveal><h2 className="display h2"><Lines text="Vous vous|<demandez…>" /></h2></div><PartnerFaq items={faq} /></div>
      </section>

      <section className="p-other">
        <div className="wrap">
          <p className="kicker">Autres catégories</p>
          <div className="other-row">{others.map((o) => <Link key={o.slug} href={`/store/${o.slug}`}><CatIcon icon={o.icon} size={44} className="oi" />{o.name}</Link>)}</div>
        </div>
      </section>
      <Footer />
      <MobileCta label="Réserver ma place" />
    </main>
  );
}
