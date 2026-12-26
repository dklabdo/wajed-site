import type { Metadata } from 'next';
import Link from 'next/link';
import PartnerNav from '@/components/partner/PartnerNav';
import DeliveryForm from '@/components/partner/DeliveryForm';
import PartnerFaq from '@/components/partner/Faq';
import MobileCta from '@/components/partner/MobileCta';
import Phone from '@/components/Phone';
import Footer from '@/components/Footer';
import { Lines, Reveal } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Livrez avec Wajed : devenez livreur partenaire',
  description: 'Rejoignez les livreurs de lancement de Wajed : choisissez vos horaires, livrez dans votre quartier. Inscription en 1 minute.',
};

const points: [string, string][] = [
  ['Livrez dans votre quartier', 'Les commandes sont réparties quartier par quartier : moins de trajet, plus de courses.'],
  ['Vos horaires', 'Matin, midi, soir, week-end, Ramadan : dites-nous quand vous êtes disponible.'],
  ['Un code de retrait', 'Chaque commande a un code remis au commerçant : zéro confusion au moment de la récupération.'],
  ['Commerces de toutes sortes', 'Restauration, courses, pâtisserie, mode, services : plus de commerces, plus de commandes.'],
];

export default function DeliveryPage() {
  return (
    <main className="partner">
      <PartnerNav cta="Devenir livreur" />
      <section className="p-hero">
        <div className="hero-bg"><i className="shape s1" /><i className="shape s2" /><i className="grid" /></div>
        <div className="wrap p-hero-grid">
          <div>
            <Reveal className="p-badge"><i />Pré-lancement · Livreurs de lancement</Reveal>
            <h1 className="display p-title"><Lines text="Livrez avec|<Wajed.>" /></h1>
            <Reveal as="p" className="lead" delay={0.2}>Rejoignez l’équipe de livreurs qui fera arriver chaque commande, vite et bien. Inscription en 1 minute.</Reveal>
            <Reveal delay={0.3} className="p-cta-row"><a href="#formulaire" className="btn btn-lime">Je veux livrer →</a><span className="p-note">Gratuit, sans engagement</span></Reveal>
          </div>
          <div className="p-hero-stage"><div className="p-emoji" aria-hidden>🛵</div><Phone screen="s-06-order-details" priority label="Détails d’une commande à livrer" /></div>
        </div>
      </section>
      <section className="section p-benefits">
        <div className="wrap">
          <header className="sec-head"><div><Reveal className="kicker">Pourquoi livrer avec Wajed</Reveal><h2 className="display h2"><Lines text="Simple,|<local, flexible.>" /></h2></div></header>
          <div className="ben-grid">{points.map(([t, d], i) => <Reveal key={t} delay={i * 0.08} className="ben"><span className="ben-n">0{i + 1}</span><h3 className="display">{t}</h3><p>{d}</p></Reveal>)}</div>
        </div>
      </section>
      <section className="section p-form-sec">
        <div className="wrap p-form-grid">
          <aside className="p-form-aside">
            <Reveal className="kicker">Rejoignez le lancement</Reveal>
            <h2 className="display h2"><Lines text="Réservez|<votre place.>" /></h2>
            <p className="sec-sub mt">Vous avez un commerce ? <Link href="/store" className="linkish">Devenez partenaire commerçant</Link>.</p>
          </aside>
          <DeliveryForm />
        </div>
      </section>
      <section className="section faq p-faq">
        <div className="wrap faq-grid"><div><Reveal className="kicker">Questions</Reveal><h2 className="display h2"><Lines text="Vous vous|<demandez…>" /></h2></div>
          <PartnerFaq items={[
            ['Quel véhicule faut-il ?', 'Moto, scooter, voiture, utilitaire, vélo ou à pied : dites-nous ce que vous avez, nous répartissons selon les commandes.'],
            ['Comment suis-je rémunéré ?', 'L’équipe Wajed vous présente le fonctionnement et la rémunération lors de votre prise de contact, avant toute activation.'],
            ['Dois-je envoyer mes papiers maintenant ?', 'Non. Indiquez simplement ceux que vous avez : on vous contacte ensuite pour la suite.'],
          ]} /></div>
      </section>
      <Footer />
      <MobileCta label="Je veux livrer" />
    </main>
  );
}
