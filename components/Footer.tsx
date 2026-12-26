import Link from 'next/link';
import { Logo } from './Logo';

const cols: [string, string[]][] = [
  ['Shop', ['Stores', 'Reels', 'Categories', 'Offers']],
  ['Sell', ['Open a store', 'Seller app', 'Delivery']],
  ['Company', ['About', 'Careers', 'Press', 'Blog']],
  ['Support', ['Help & support', 'Report a problem', 'Contact', 'support@wajed.dz']],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap f-grid">
        <div className="f-brand">
          <Logo tone="white" />
          <p>Shop, watch and get it wajed — Algeria’s stores, in one app.</p>
        </div>
        {cols.map(([t, l]) => (
          <div key={t}><h4>{t}</h4>{l.map((x) => x === 'Open a store' ? <Link key={x} href="/store">{x}</Link> : x === 'Delivery' ? <Link key={x} href="/delivery">Become a courier</Link> : <a key={x} href={x.includes('@') ? `mailto:${x}` : '#'}>{x}</a>)}</div>
        ))}
      </div>
      <div className="wrap f-bottom"><span>© {new Date().getFullYear()} Wajed. All rights reserved.</span><span><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Cookies</a></span></div>
    </footer>
  );
}
