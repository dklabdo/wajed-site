import type { Metadata, Viewport } from 'next';
import { Exo_2, Inter } from 'next/font/google';
import './globals.css';
import './partner.css';
import SmoothScroll from '@/components/SmoothScroll';

// Brand font is "Brose" (not bundled). Exo 2 Black Italic is the closest free stand-in.
// To use Brose: add the font files and point --font-display at them in globals.css.
const display = Exo_2({ subsets: ['latin'], weight: ['700', '800', '900'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  title: 'Wajed — Shop, watch, get it wajed.',
  description: 'Wajed is the Algerian shopping app: discover local stores, watch product reels, order in a few taps and pay cash on delivery.',
  icons: { icon: '/brand/mark.svg' },
  openGraph: { title: 'Wajed — Get it wajed.', description: 'Discover stores, watch reels, order in a few taps.', type: 'website' },
};
export const viewport: Viewport = { themeColor: '#06C029' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
