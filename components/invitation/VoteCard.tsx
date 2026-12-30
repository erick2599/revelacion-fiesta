'use client';

import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { OsitoEscena } from '@/components/ositos/Osito';
import { evento } from '@/config/evento';
import type { EquipoInfo } from '@/lib/equipos';
import { cn } from '@/lib/utils';

interface VoteCardProps {
  equipo: EquipoInfo;
  seleccionado: boolean;
  onSelect: () => void;
}

/** Tarjeta grande e interactiva para elegir Team Niño o Team Niña. */
export function VoteCard({ equipo, seleccionado, onSelect }: VoteCardProps) {
  const esNino = equipo.id === 'nino';

  return (
    <motion.button
      type="button"
      role="radio"
      aria-checked={seleccionado}
      aria-label={`Votar por ${equipo.nombre}`}
      onClick={onSelect}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.985 }}
      animate={{ y: seleccionado ? -6 : 0, scale: seleccionado ? 1.015 : 1 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className={cn(
        'group relative flex w-full flex-col items-center overflow-hidden rounded-[2.25rem] border-2 px-4 pb-6 pt-12 text-center outline-none transition-[box-shadow,border-color,background-color] duration-300 focus-visible:ring-4 sm:rounded-[2.75rem] sm:px-6 sm:pb-7',
        seleccionado ? equipo.tarjetaSeleccionada : equipo.tarjetaBase,
        esNino ? 'focus-visible:ring-nino-200' : 'focus-visible:ring-nina-200',
      )}
    >
      {/* Destello que recorre la tarjeta cuando está seleccionada */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <span
          className={cn(
            'absolute -left-1/2 top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent',
            seleccionado ? 'animate-brillo-pasada opacity-100' : 'opacity-0',
          )}
        />
        <span
          className={cn(
            'absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl transition-opacity duration-500',
            esNino ? 'bg-nino-200/70' : 'bg-nina-200/70',
            seleccionado ? 'opacity-100' : 'opacity-0 group-hover:opacity-70',
          )}
        />
        <span
          className={cn(
            'absolute -bottom-12 -left-10 h-36 w-36 rounded-full blur-2xl transition-opacity duration-500',
            esNino ? 'bg-white/80' : 'bg-white/80',
            seleccionado ? 'opacity-90' : 'opacity-40',
          )}
        />
      </span>

      {/* Etiqueta de color */}
      <span
        className={cn(
          'absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/80 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] shadow-sm backdrop-blur-sm',
          equipo.texto,
        )}
      >
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            esNino ? 'bg-nino-400' : 'bg-nina-400',
          )}
        />
        {esNino ? 'Equipo azul' : 'Equipo rosa'}
      </span>

      {/* Indicador de selección */}
      <span
        className={cn(
          'absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all duration-300',
          seleccionado
            ? cn(
                'scale-100 border-transparent text-white shadow-md',
                esNino ? 'bg-nino-400' : 'bg-nina-400',
              )
            : 'scale-95 border-dorado-suave/60 bg-white/70 text-transparent',
        )}
      >
        <Check className="h-4 w-4" strokeWidth={3.2} />
      </span>

      <OsitoEscena
        variante={equipo.id}
        className={cn(
          'relative z-10 h-48 w-48 transition-transform duration-500 sm:h-56 sm:w-56',
          seleccionado
            ? 'scale-105 drop-shadow-[0_18px_26px_rgba(91,70,54,0.18)]'
            : 'group-hover:-rotate-1 group-hover:scale-105',
        )}
      />

      <h3
        className={cn(
          'relative z-10 mt-1 font-display text-3xl font-black tracking-tight sm:text-[2.35rem]',
          equipo.texto,
        )}
      >
        {equipo.nombre}
      </h3>
      <p className="relative z-10 mt-1 text-sm font-medium text-cacao-suave">{equipo.lema}</p>

      {/* Misión de regalo según el equipo (se edita en config/evento.ts) */}
      <p
        className={cn(
          'relative z-10 mt-3.5 w-full rounded-2xl border border-dashed bg-white/75 px-3.5 py-2.5 text-[13px] font-bold leading-snug shadow-[0_10px_22px_-18px_rgba(91,70,54,0.45)] backdrop-blur-sm sm:text-sm',
          esNino ? 'border-nino-400/70 text-nino-900' : 'border-nina-400/70 text-nina-900',
        )}
      >
        {evento.misiones[equipo.id].titulo}
      </p>

      <span
        className={cn(
          'relative z-10 mt-3 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] transition-colors duration-300',
          seleccionado
            ? cn('text-white shadow-md', esNino ? 'bg-nino-400' : 'bg-nina-400')
            : cn('bg-white/70', equipo.texto),
        )}
      >
        {seleccionado ? (
          <>
            <Sparkles className="h-3.5 w-3.5" /> ¡Elegido!
          </>
        ) : (
          'Elegir equipo'
        )}
      </span>

      {/* Anillo interior de selección */}
      {seleccionado && (
        <motion.span
          layoutId="anillo-equipo"
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-1.5 rounded-[1.9rem] border sm:rounded-[2.35rem]',
            esNino ? 'border-nino-300/70' : 'border-nina-300/70',
          )}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        />
      )}
    </motion.button>
  );
}
