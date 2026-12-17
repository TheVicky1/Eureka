import type { ReactNode } from 'react';
import { Caveat, DM_Sans, Playfair_Display } from 'next/font/google';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-lp-serif',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-lp-sans',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-lp-hand',
  display: 'swap',
});

export default function LandingPreviewLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${playfairDisplay.variable} ${dmSans.variable} ${caveat.variable}`}>
      {children}
    </div>
  );
}
