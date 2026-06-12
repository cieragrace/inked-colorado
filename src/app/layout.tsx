import type { Metadata } from 'next';
import { Inter, Grenze_Gotisch } from 'next/font/google';
import './globals.css';
import { PageShell } from '@/components/SiteChrome';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
// Blackletter / gothic display face — wordmark + major headings ONLY.
// Grenze Gotisch is the most legible true blackletter on Google Fonts.
const display = Grenze_Gotisch({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://inked-colorado.example'),
  title: {
    default: 'Inked Colorado — Find a Tattoo Artist by Style & City',
    template: '%s · Inked Colorado',
  },
  description:
    'Search Colorado tattoo artists by style and city. A directory of real Colorado studios with sample artist profiles.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans antialiased">
        <PageShell>{children}</PageShell>
      </body>
    </html>
  );
}
