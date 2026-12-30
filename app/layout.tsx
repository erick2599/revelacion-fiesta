import type { Metadata, Viewport } from 'next';
import { Great_Vibes, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import { evento, nombresPadres, tituloEvento } from '@/config/evento';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  variable: '--font-great-vibes',
  display: 'swap',
  weight: '400',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

/**
 * Metadatos para compartir por WhatsApp / redes:
 *  - Título: "Revelación de Género — Erick & Krissia"
 *  - Descripción: "Domingo 17 de enero, 3:30 PM • ¡Entra a nuestra invitación, descubre tu misión y deja tu voto!"
 */
const tituloCompartir = tituloEvento;
const descripcion = `Domingo 17 de enero, ${evento.horaTexto} • ¡Entra a nuestra invitación, descubre tu misión y deja tu voto!`;

/**
 * URL pública para Open Graph / WhatsApp.
 * Prioridad: NEXT_PUBLIC_SITE_URL → dominio de Vercel → localhost.
 */
function resolverSitioUrl(): string {
  const explicita = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicita && /^https?:\/\//i.test(explicita) && !/tu-dominio|ejemplo\./i.test(explicita)) {
    return explicita;
  }

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//i, '')}`;

  return 'http://localhost:3000';
}

const sitioUrl = resolverSitioUrl().replace(/\/+$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(`${sitioUrl}/`),
  title: {
    default: tituloCompartir,
    template: '%s · Revelación de Género',
  },
  description: descripcion,
  applicationName: 'Revelación de Género · Ositos tiernos',
  authors: [{ name: nombresPadres }],
  keywords: [
    'revelación de género',
    'gender reveal',
    'invitación digital',
    '¿niño o niña?',
    'fiesta de bebé',
    'ositos',
    'Erick',
    'Krissia',
    'Casa de padres',
    nombresPadres,
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: '/',
    siteName: tituloCompartir,
    title: tituloCompartir,
    description: descripcion,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: `Invitación de Revelación de Género de ${nombresPadres}: un osito azul y una osita rosa con globos y estrellas`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: tituloCompartir,
    description: descripcion,
    images: ['/og-image.png'],
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: ['/favicon.svg'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FDFBF7',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${greatVibes.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-crema font-sans text-cacao antialiased">{children}</body>
    </html>
  );
}
