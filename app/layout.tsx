import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sael North — wellbeing, woven together',
  description: 'Sael North builds calm, accessible mental-health and wellbeing apps for neurodivergent people.',
  icons: { icon: '/saelnorth-star.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
