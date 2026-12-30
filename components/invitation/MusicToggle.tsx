'use client';

import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MusicToggleProps {
  reproduciendo: boolean;
  onToggle: () => void;
  hayError?: boolean;
}

/** Botón flotante discreto para pausar o reanudar la música de fondo. */
export function MusicToggle({ reproduciendo, onToggle, hayError = false }: MusicToggleProps) {
  const etiqueta = reproduciendo ? 'Pausar música' : 'Reanudar música';

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={etiqueta}
      aria-pressed={reproduciendo}
      title={hayError && !reproduciendo ? 'No se pudo cargar la música. Toca para reintentar.' : etiqueta}
      initial={{ opacity: 0, scale: 0.8, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -10 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        'fixed right-4 top-4 z-[70] flex items-center gap-2 rounded-full border p-2.5 shadow-suave backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-dorado-suave sm:right-6 sm:top-6 sm:pr-3.5',
        reproduciendo
          ? 'border-dorado-suave/80 bg-white/85 text-cacao hover:border-dorado hover:bg-white'
          : 'border-dorado-suave/50 bg-white/75 text-cacao-suave hover:border-dorado hover:bg-white',
      )}
    >
      {reproduciendo && (
        <span aria-hidden="true" className="ml-0.5 flex h-4 items-end gap-[3px]">
          <span className="h-full w-[3px] origin-bottom animate-ecualizador rounded-full bg-dorado" />
          <span className="h-full w-[3px] origin-bottom animate-ecualizador rounded-full bg-nino-300 [animation-delay:-0.3s]" />
          <span className="h-full w-[3px] origin-bottom animate-ecualizador rounded-full bg-nina-300 [animation-delay:-0.55s]" />
        </span>
      )}
      {reproduciendo ? (
        <Volume2 className="h-5 w-5 text-dorado-oscuro" strokeWidth={2.2} />
      ) : (
        <VolumeX className="h-5 w-5" strokeWidth={2.2} />
      )}
      <span className="hidden pr-0.5 text-[10px] font-bold uppercase tracking-[0.2em] sm:inline">
        {reproduciendo ? 'Música' : 'Silencio'}
      </span>
    </motion.button>
  );
}
