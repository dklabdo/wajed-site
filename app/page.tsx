import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Features from '@/components/Features';
import Showcase from '@/components/Showcase';
import Reels from '@/components/Reels';
import Trust from '@/components/Trust';
import Sellers from '@/components/Sellers';
import City from '@/components/City';
import Faq from '@/components/Faq';
import FinalCta from '@/components/FinalCta';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <Features />
      <Showcase />
      <Reels />
      <Trust />
      <Sellers />
      <City />
      <Faq />
      <FinalCta />
      <Footer />
    </main>
  );
}
