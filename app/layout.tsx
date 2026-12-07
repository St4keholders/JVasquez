import type { Metadata, Viewport } from 'next';
import { Inter, Newsreader } from 'next/font/google';
import { HERO_IMAGES } from '@/data/hero';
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
  title: 'Juan Vásquez — Contador Público y creador de sistemas',
  description:
    'Contador Público titulado con experiencia en gestión administrativa, contable y tributaria, y en la creación de sistemas que ordenan la operación de las empresas.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#03050C',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${newsreader.variable}`}>
      <head>
        <link rel="preload" as="image" href={HERO_IMAGES.dayBlur} media="(min-width: 861px)" />
        <link rel="preload" as="image" href={HERO_IMAGES.nightDesktop} media="(min-width: 861px) and (hover: hover)" />
        <link rel="preload" as="image" href={HERO_IMAGES.dayMobile} media="(max-width: 860px)" />
      </head>
      <body>{children}</body>
    </html>
  );
}
