'use client';
import Phone from './Phone';
import { Arrow, Lines, Reveal, Tilt } from './ui';

const cats = ['Clothes', 'Food', 'Tech', 'Beauty', 'Home'];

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
            <h3 className="display">Shop the stores<br />you already follow.</h3>
            <p>Follow your favourite sellers, browse their full catalogue, check reviews and message them before you buy.</p>
            <a href="#how" className="btn btn-lime">See how it works <Arrow /></a>
            <Tilt max={7} className="bc-phone"><Phone screen="c-07-store-page" /></Tilt>
          </Reveal>

          <Reveal className="bc bc-reels" delay={0.08}>
            <h3 className="display">Watch it.<br />Buy it.</h3>
            <p>Short product videos with a Buy button right on screen.</p>
            <Tilt max={8} className="bc-phone sm"><Phone screen="c-09-reels-feed" /></Tilt>
          </Reveal>

          

          <Reveal className="bc bc-pay" delay={0.2}>
            <div>
              <h3 className="display">Pay your way.</h3>
              <p >Cash on delivery today. Card payments (CIB / Edahabia) are on the way.</p>
            </div>
            
          </Reveal>
        </div>
      </div>
    </section>
  );
}

