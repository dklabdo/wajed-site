'use client';
import Phone from './Phone';
import { Arrow, Lines, Reveal, Tilt } from './ui';

const cats = [['Clothes', '#EDE7FA', '#8B6FD6'], ['Food', '#FBF0DC', '#C98A2B'], ['Tech', '#E2ECFA', '#4F86D9'], ['Beauty', '#FCE6E1', '#E0705E'], ['Home', '#E3F4E6', '#3FA55B']];

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <Reveal className="kicker">One app · every store</Reveal>
            <h2 className="display h2"><Lines text="Whatever you love,|it's already <wajed>." /></h2>
          </div>
          <Reveal as="p" className="sec-sub" delay={0.15}>Clothes, food, tech, beauty, home — hundreds of Algerian stores in one place. One basket, one checkout, one delivery.</Reveal>
        </header>

        <div className="bento">
          <Reveal className="bc bc-stores">
            <span className="chip">Stores</span>
            <h3 className="display">Shop the stores<br />you already follow.</h3>
            <p>Follow your favourite sellers, browse their full catalogue, check reviews and message them before you buy.</p>
            <a href="#how" className="btn btn-lime">See how it works <Arrow /></a>
            <div className="mini-stats"><span><b>12.4k</b>Followers</span><span><b>3.1k</b>Orders</span><span><b>4.8★</b>312 reviews</span></div>
            <Tilt max={7} className="bc-phone"><Phone screen="c-07-store-page" /></Tilt>
          </Reveal>

          <Reveal className="bc bc-reels" delay={0.08}>
            <span className="chip dark">Reels</span>
            <h3 className="display">Watch it.<br />Buy it.</h3>
            <p>Short product videos with a Buy button right on screen.</p>
            <Tilt max={8} className="bc-phone sm"><Phone screen="c-09-reels-feed" /></Tilt>
          </Reveal>

          <Reveal className="bc bc-cats" delay={0.12}>
            <h3 className="display">Shop by category</h3>
            <div className="cat-row">
              {cats.map(([n, bg, fg], i) => (
                <span key={n} className="cat" style={{ ['--i' as string]: i }}>
                  <i style={{ background: bg, color: fg }}><CatIcon n={n} /></i>{n}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="bc bc-search" delay={0.16}>
            <h3 className="display">Find it fast.</h3>
            <p>Search products, stores and videos. Filter by delivery, price and rating.</p>
            <div className="mini-search"><span>🔍</span> fraisier <em>128 results</em></div>
          </Reveal>

          <Reveal className="bc bc-pay" delay={0.2}>
            <div>
              <h3 className="display">Pay your way.</h3>
              <p>Cash on delivery today. Card payments (CIB / Edahabia) are on the way.</p>
            </div>
            <div className="pay-pills"><span className="on">Cash on delivery</span><span>CIB / Edahabia · soon</span></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CatIcon({ n }: { n: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" {...p}>
      {n === 'Clothes' && <path d="M8 3l-5 3 2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 01-8 0z" />}
      {n === 'Food' && <path d="M4 15c0-5 4-9 9-9 4 0 7 3 7 7 0 3-2 5-5 5H7c-2 0-3-1-3-3zM9 12h.01M14 10h.01M13 15h.01" />}
      {n === 'Tech' && <><rect x="7" y="2.500" width="10" height="19" rx="2.500" /><path d="M11 18.500h2" /></>}
      {n === 'Beauty' && <path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM18.500 16l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8z" />}
      {n === 'Home' && <path d="M3 12V9a3 3 0 013-3h12a3 3 0 013 3v3M5 12h14a2 2 0 012 2v3H3v-3a2 2 0 012-2zM6 17v2M18 17v2" />}
    </svg>
  );
}
