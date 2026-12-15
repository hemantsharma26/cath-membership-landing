import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost, Parisienne } from 'next/font/google';
import type { ReactNode } from 'react';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { site } from '@/config/site';
import './globals.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  variable: '--f-display',
});
const body = Jost({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--f-body' });
const script = Parisienne({ subsets: ['latin'], weight: '400', variable: '--f-script' });

export const metadata: Metadata = {
  title: `${site.name} · Membership · ${site.property}`,
  description: `${site.name}, the dining membership of ${site.property} since ${site.since}. Classic and Privilege membership.`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${script.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
