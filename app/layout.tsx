import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { AuthProvider } from '@/lib/auth-context';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
});

export const metadata: Metadata = {
  title: 'MaquiRent | Alquiler de Maquinaria Pesada en Putumayo',
  description:
    'Plataforma de alquiler de maquinaria pesada que conecta propietarios y contratistas en el Putumayo colombiano. Excavadoras, retroexcavadoras, bulldozers y mas.',
  generator: 'v0.app',
  manifest: '/manifest.json',
  keywords: [
    'maquinaria pesada',
    'alquiler',
    'putumayo',
    'colombia',
    'excavadora',
    'retroexcavadora',
    'construccion',
  ],
  authors: [{ name: 'MaquiRent' }],
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'MaquiRent | Alquiler de Maquinaria Pesada',
    description:
      'Conectamos propietarios de maquinaria pesada con contratistas en Putumayo',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#d4a017',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <AuthProvider>{children}</AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}
