import type { Metadata, Viewport } from 'next';
import { Inter, Newsreader } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['300', '400'],
  variable: '--font-newsreader',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Juan Vásquez — Contador Público',
  description: 'Portafolio profesional de Juan Vásquez — Contador Público',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${newsreader.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="https://kedrau7eenlfmyk0.public.blob.vercel-storage.com/HERO%20BORROSA.jpg"
        />
        <link
          rel="preload"
          as="image"
          href="https://kedrau7eenlfmyk0.public.blob.vercel-storage.com/HERO%20DESKTOP.jpg"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
