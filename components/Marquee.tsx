import { Mark } from './Logo';

const cities = ['Alger', 'Oran', 'Constantine', 'Annaba', 'Blida', 'Sétif', 'Béjaïa', 'Tlemcen'];

export default function Marquee() {
  const row = cities.map((c) => (<span key={c} className="mq-item">{c.toUpperCase()}<Mark className="mq-mark" outline={false} /></span>));
  return (
    <div className="marquee" aria-label="Delivering across Algeria">
      <div className="mq-track">{row}{row}{row}</div>
    </div>
  );
}
