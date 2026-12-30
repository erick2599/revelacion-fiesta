'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Osito } from '@/components/ositos/Osito';
import type { EquipoInfo } from '@/lib/equipos';
import type { Voto } from '@/lib/votos';
import { cn } from '@/lib/utils';

interface ListaEquipoProps {
  equipo: EquipoInfo;
  votos: Voto[];
  cargando?: boolean;
  className?: string;
}

/** Columna elegante con los nombres y apellidos de quienes votaron por un equipo. */
export function ListaEquipo({ equipo, votos, cargando = false, className }: ListaEquipoProps) {
  const esNino = equipo.id === 'nino';
  const listaRef = useRef<HTMLDivElement>(null);
  const cantidadPrevia = useRef(votos.length);

  // Cuando llega un voto nuevo, desplazamos la lista suavemente hasta el final.
  useEffect(() => {
    const anterior = cantidadPrevia.current;
    cantidadPrevia.current = votos.length;

    if (votos.length > anterior) {
      const temporizador = window.setTimeout(() => {
        const contenedor = listaRef.current;
        if (contenedor) {
          contenedor.scrollTo({ top: contenedor.scrollHeight, behavior: 'smooth' });
        }
      }, 140);
      return () => window.clearTimeout(temporizador);
    }
    return undefined;
  }, [votos.length]);

  return (
    <section
      aria-label={`Votos de ${equipo.nombre}`}
      className={cn(
        'resultado-panel relative flex min-h-0 flex-col overflow-hidden rounded-[1.4rem] border bg-white/85 shadow-suave backdrop-blur-md sm:rounded-[1.6rem]',
        esNino ? 'border-nino-200/80' : 'border-nina-200/80',
        className,
      )}
    >
      {/* Listón superior del color del equipo */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r',
          esNino ? 'from-nino-400 via-nino-200 to-white' : 'from-nina-400 via-nina-200 to-white',
        )}
      />

      <header
        className={cn(
          'flex shrink-0 items-center justify-between gap-1.5 border-b bg-white/60 px-3 pb-2.5 pt-3.5 sm:gap-2 sm:px-4 lg:gap-1.5 lg:px-[clamp(0.55rem,0.85vw,0.9rem)] lg:pb-[clamp(0.45rem,1vh,0.8rem)] lg:pt-[clamp(0.7rem,1.5vh,1.15rem)] xl:gap-2 xl:px-[clamp(0.75rem,1.05vw,1.05rem)]',
          esNino ? 'border-nino-100' : 'border-nina-100',
        )}
      >
        <div className="flex min-w-0 items-center gap-2 sm:gap-2 lg:gap-1.5 xl:gap-2.5">
          <Osito
            variante={equipo.id}
            conFondo
            className="hidden h-9 w-9 shrink-0 sm:block lg:h-[clamp(1.65rem,3vh,2.45rem)] lg:w-[clamp(1.65rem,3vh,2.45rem)] xl:h-[clamp(2rem,3.6vh,2.8rem)] xl:w-[clamp(2rem,3.6vh,2.8rem)]"
          />
          <div className="min-w-0">
            <h2
              className={cn(
                'whitespace-nowrap font-display text-[15px] font-extrabold leading-tight sm:text-lg lg:text-[clamp(0.92rem,1.22vw,1.3rem)] xl:text-[clamp(1rem,1.32vw,1.5rem)]',
                equipo.texto,
              )}
            >
              {equipo.nombre}
            </h2>
            <p className="mt-0.5 text-[8px] font-extrabold uppercase tracking-[0.18em] text-cacao-suave sm:text-[9px] lg:text-[10px]">
              Invitados
            </p>
          </div>
        </div>

        <span
          className={cn(
            'inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full px-1.5 font-display text-[13px] font-extrabold tabular-nums sm:h-8 sm:min-w-8 sm:px-2 sm:text-base lg:h-[clamp(1.5rem,2.7vh,2.05rem)] lg:min-w-[2.05rem] lg:text-[clamp(0.82rem,1.1vw,1.15rem)] xl:h-[clamp(1.75rem,3vh,2.35rem)] xl:min-w-[2.35rem] xl:text-[clamp(0.92rem,1.25vw,1.3rem)]',
            esNino ? 'bg-nino-100 text-nino-900' : 'bg-nina-100 text-nina-900',
          )}
        >
          {votos.length}
        </span>
      </header>

      <div
        ref={listaRef}
        className="scrollbar-suave min-h-0 flex-1 overflow-y-auto px-2 py-2 sm:px-2.5 lg:px-2.5 lg:py-2.5"
      >
        {votos.length === 0 ? (
          <div className="flex h-full min-h-[150px] flex-col items-center justify-center px-2 py-5 text-center">
            <Osito variante={equipo.id} className="h-11 w-11 opacity-60 lg:h-14 lg:w-14" />
            <p className="mt-2 text-[11px] font-semibold leading-snug text-cacao-suave sm:text-xs">
              {cargando ? 'Cargando votos...' : 'Aún no hay votos para este equipo.'}
            </p>
            {!cargando && (
              <p className="mt-1 text-[10px] font-medium text-cacao-suave">
                ¡El primero puede ser tuyo!
              </p>
            )}
          </div>
        ) : (
          <ol className="space-y-1 lg:space-y-1.5">
            <AnimatePresence initial={false}>
              {votos.map((voto, indice) => (
                <motion.li
                  key={voto.id}
                  layout="position"
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    'flex items-center gap-2 rounded-xl px-2 py-1.5 sm:gap-2.5 sm:px-2.5 sm:py-2 lg:rounded-2xl lg:px-[clamp(0.55rem,0.8vw,0.85rem)] lg:py-[clamp(0.3rem,0.72vh,0.55rem)]',
                    esNino ? 'odd:bg-nino-50 even:bg-white/60' : 'odd:bg-nina-50 even:bg-white/60',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-extrabold sm:h-6 sm:w-6 sm:text-[10px] lg:h-[clamp(1.4rem,2.25vh,1.8rem)] lg:w-[clamp(1.4rem,2.25vh,1.8rem)]',
                      esNino ? 'bg-nino-200/75 text-nino-900' : 'bg-nina-200/75 text-nina-900',
                    )}
                  >
                    {indice + 1}
                  </span>
                  <span
                    title={`${voto.nombre} ${voto.apellido}`}
                    className="min-w-0 flex-1 break-words text-[12px] font-bold leading-snug text-cacao sm:text-[13px] lg:text-[clamp(0.78rem,1vw,1.08rem)]"
                  >
                    {voto.nombre} {voto.apellido}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-1.5 w-1.5 shrink-0 rounded-full',
                      esNino ? 'bg-nino-400' : 'bg-nina-400',
                    )}
                  />
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
        )}
      </div>
    </section>
  );
}
