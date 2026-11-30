import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css';

const brandFont = Montserrat({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Construir | Podcast Inmobiliario',
  description:
    'Conversaciones sobre inversión, inmobiliaria, arquitectura, ciudad y construcción.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={brandFont.variable}>
      <body>{children}</body>
    </html>
  );
}