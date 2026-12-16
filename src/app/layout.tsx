import type { Metadata } from 'next';
import { Source_Sans_3 } from 'next/font/google';
import type { ReactNode } from 'react';
import { ButtonRipple } from '@/components/ui/ButtonRipple';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { site } from '@/config/site';
import './globals.css';

// The printed membership form is set in a Myriad-style sans; Source Sans 3 is its closest open-licence match.
const sans = Source_Sans_3({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--f-sans' });

export const metadata: Metadata = {
  title: `${site.name} · Membership · ${site.property}`,
  description: `${site.name}, the dining membership of ${site.property} since ${site.since}. Classic and Privilege membership.`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable}`}>
      <body>
        <SmoothScroll />
        <ButtonRipple />
        {children}
      </body>
    </html>
  );
}
