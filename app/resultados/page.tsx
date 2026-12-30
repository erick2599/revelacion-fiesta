import type { Metadata } from 'next';
import { ResultadosDashboard } from '@/components/resultados/ResultadosDashboard';
import { evento, nombresPadres } from '@/config/evento';

export const metadata: Metadata = {
  title: 'Resultados en vivo',
  description: `Tablero en tiempo real con las votaciones de los invitados de ${nombresPadres} para descubrir si esperan un niño o una niña.`,
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: `Resultados en vivo · ${evento.titulo}`,
    description: `Sigue en tiempo real los votos de los invitados de ${nombresPadres}.`,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `Resultados en vivo de ${evento.titulo}`,
      },
    ],
  },
};

export default function ResultadosPage() {
  return <ResultadosDashboard />;
}
