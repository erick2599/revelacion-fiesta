'use client';

import { motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { OsitoEscena } from '@/components/ositos/Osito';
import { Corazon, Destello, Estrella } from '@/components/decoraciones/Decoraciones';
import { nombresPadres } from '@/config/evento';
import type { Eleccion } from '@/lib/votos';
import { cn } from '@/lib/utils';

interface RevelacionOverlayProps {
  eleccion: Eleccion;
  /** Cierra el anuncio, detiene el audio y regresa a la gráfica de apuestas. */
  onCerrar: () => void;
  /** Vuelve a lanzar una ráfaga extra de confeti del color del anuncio. */
  onMasConfeti: () => void;
  /**
   * Cambia directamente a la revelación del otro equipo. El tablero detiene el
   * audio anterior (pause + currentTime = 0) antes de reproducir el nuevo.
   */
  onRevelar: (eleccion: Eleccion) => void;
}

/**
 * Anuncio gigante de la Revelación Final (/resultados).
 * Se muestra por encima del tablero, con el osito del equipo y el mensaje
 * "¡Es un Niño! 💙" o "¡Es una Niña! 💗".
 */
export function RevelacionOverlay({
  eleccion,
  onCerrar,
  onMasConfeti,
  onRevelar,
}: RevelacionOverlayProps) {
  const esNino = eleccion === 'nino';
  const titulo = esNino ? '¡Es un Niño!' : '¡Es una Niña!';
  const emoji = esNino ? '💙' : '💗';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-revelacion"
      className="fixed inset-0 z-[9990] flex items-center justify-center overflow-y-auto overflow-x-hidden px-4 py-12 sm:px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } }}
      exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeIn' } }}
    >
      {/* Fondo festivo temático (azul pastel o rosa empolvado) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className={cn(
            'absolute inset-0 backdrop-blur-xl',
            esNino
              ? 'bg-[radial-gradient(ellipse_at_18%_12%,rgba(191,219,254,0.98),transparent_55%),radial-gradient(ellipse_at_84%_18%,rgba(224,242,254,0.96),transparent_50%),linear-gradient(180deg,#FDFBF7_0%,#F5FAFF_52%,#EAF4FF_100%)]'
              : 'bg-[radial-gradient(ellipse_at_18%_12%,rgba(251,207,232,0.98),transparent_55%),radial-gradient(ellipse_at_84%_18%,rgba(252,231,243,0.96),transparent_50%),linear-gradient(180deg,#FDFBF7_0%,#FFF8FB_52%,#FFF0F7_100%)]',
          )}
        />

        {/* Halos que respiran */}
        <motion.div
          className={cn(
            'absolute -left-24 top-6 h-80 w-80 rounded-full blur-3xl',
            esNino ? 'bg-nino-300/45' : 'bg-nina-300/45',
          )}
          animate={{ scale: [1, 1.16, 1], opacity: [0.55, 0.9, 0.55] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className={cn(
            'absolute -right-24 bottom-0 h-96 w-96 rounded-full blur-3xl',
            esNino ? 'bg-nino-200/60' : 'bg-nina-200/60',
          )}
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.85, 0.55, 0.85] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        />
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />

        {/* Estrellas, destellos y corazones flotantes */}
        <Estrella
          className={cn(
            'absolute left-[8%] top-[18%] h-7 w-7 animate-brillar sm:h-9 sm:w-9',
            esNino ? 'text-nino-400/75' : 'text-nina-400/75',
          )}
        />
        <Destello className="absolute right-[10%] top-[22%] h-8 w-8 animate-brillar text-dorado/75 [animation-delay:-1s] sm:h-11 sm:w-11" />
        <Estrella className="absolute bottom-[16%] left-[13%] h-6 w-6 rotate-12 animate-brillar text-dorado/70 [animation-delay:-1.6s] sm:h-8 sm:w-8" />
        <Corazon
          className={cn(
            'absolute bottom-[20%] right-[12%] h-7 w-7 animate-flotar-lento sm:h-9 sm:w-9',
            esNino ? 'text-nino-300/85' : 'text-nina-300/85',
          )}
        />
        <Destello className="absolute left-[22%] top-[9%] hidden h-6 w-6 text-dorado/55 lg:block" />
        <Estrella className="absolute right-[23%] top-[8%] hidden h-5 w-5 rotate-12 text-nina-300 lg:block" />
        <span
          className={cn(
            'absolute left-[30%] top-[26%] hidden h-2.5 w-2.5 rounded-full md:block',
            esNino ? 'bg-nino-400/60' : 'bg-nina-400/60',
          )}
        />
        <span className="absolute right-[27%] top-[32%] hidden h-2 w-2 rounded-full bg-dorado/55 md:block" />
      </div>

      {/* Cambio rápido al otro equipo: el tablero detiene el audio anterior antes de reproducir el nuevo */}
      <button
        type="button"
        onClick={() => onRevelar(esNino ? 'nina' : 'nino')}
        title={
          esNino
            ? 'Cambiar a la revelación rosa: ¡Es una Niña! 💗'
            : 'Cambiar a la revelación azul: ¡Es un Niño! 💙'
        }
        className={cn(
          'absolute left-4 top-4 z-30 inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[10px] font-extrabold tracking-wide shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-4 sm:left-7 sm:top-7 sm:px-3.5 sm:py-2.5 sm:text-[11px]',
          esNino
            ? 'border-nina-200/80 bg-white/70 text-nina-900 hover:border-nina-300 focus-visible:ring-nina-200'
            : 'border-nino-200/80 bg-white/70 text-nino-900 hover:border-nino-300 focus-visible:ring-nino-200',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'h-2 w-2 rounded-full',
            esNino
              ? 'bg-nina-400 shadow-[0_0_0_3px_rgba(249,168,212,0.4)]'
              : 'bg-nino-400 shadow-[0_0_0_3px_rgba(125,211,252,0.35)]',
          )}
        />
        {esNino ? 'Cambiar a Rosa 💗' : 'Cambiar a Azul 💙'}
      </button>

      {/* Cerrar (X) */}
      <button
        type="button"
        onClick={onCerrar}
        aria-label="Cerrar revelación"
        title="Cerrar y volver a la gráfica"
        autoFocus
        className="absolute right-4 top-4 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-dorado-suave/70 bg-white/85 text-cacao shadow-suave backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-dorado hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-dorado-claro sm:right-7 sm:top-7 sm:h-14 sm:w-14"
      >
        <X className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.4} />
      </button>

      {/* Contenido central */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.4 }}
          className={cn(
            'inline-flex items-center gap-2 rounded-full border bg-white/75 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.28em] shadow-sm backdrop-blur-sm sm:text-xs',
            esNino ? 'border-nino-200 text-nino-900' : 'border-nina-200 text-nina-900',
          )}
        >
          <Sparkles className="h-3.5 w-3.5 text-dorado" />
          El gran secreto se reveló
          <Sparkles className="h-3.5 w-3.5 text-dorado" />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 170, damping: 16, delay: 0.1 }}
          className="relative mt-2 sm:mt-3"
        >
          <div
            aria-hidden="true"
            className={cn(
              'absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl',
              esNino ? 'bg-nino-200/80' : 'bg-nina-200/80',
            )}
          />
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <OsitoEscena
              variante={eleccion}
              className="h-[clamp(11.5rem,31vh,21rem)] w-auto drop-shadow-[0_28px_34px_rgba(91,70,54,0.2)]"
            />
          </motion.div>
        </motion.div>

        <motion.h2
          id="titulo-revelacion"
          initial={{ opacity: 0, scale: 0.82, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.22 }}
          className="mt-1 whitespace-nowrap font-display text-[clamp(2.2rem,10vw,7.6rem)] font-black leading-[0.98] tracking-[-0.04em] sm:mt-2"
        >
          <span
            className={cn(
              'bg-clip-text text-transparent',
              esNino
                ? 'bg-gradient-to-br from-nino-400 via-nino-500 to-nino-700'
                : 'bg-gradient-to-br from-nina-300 via-nina-400 to-nina-600',
            )}
          >
            {titulo}
          </span>{' '}
          <span className="inline-block text-[0.72em] leading-none">{emoji}</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.45 }}
          className="mt-4 max-w-xl text-balance text-sm font-semibold leading-relaxed text-cacao-suave sm:text-base lg:text-lg"
        >
          {nombresPadres} comparten contigo esta alegría enorme. ¡Gracias por acompañarnos en este
          momento tan especial!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.45 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-7 sm:gap-3"
        >
          <button
            type="button"
            onClick={onMasConfeti}
            className={cn(
              'inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-extrabold shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:shadow-suave focus-visible:outline-none focus-visible:ring-4 sm:px-6 sm:py-3.5 sm:text-base',
              esNino
                ? 'border-nino-200 bg-white/85 text-nino-900 hover:border-nino-300 hover:bg-white focus-visible:ring-nino-200'
                : 'border-nina-200 bg-white/85 text-nina-900 hover:border-nina-300 hover:bg-white focus-visible:ring-nina-200',
            )}
          >
            🎉 Más confeti
          </button>
          <button
            type="button"
            onClick={onCerrar}
            className="inline-flex items-center justify-center rounded-full px-4 py-3 text-xs font-bold text-cacao-suave transition-colors hover:bg-white/70 hover:text-cacao focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-dorado-claro sm:text-sm"
          >
            Volver a la gráfica
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
