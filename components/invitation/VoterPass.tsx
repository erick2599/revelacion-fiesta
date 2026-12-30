'use client';

import { motion } from 'framer-motion';
import { CalendarDays, Camera, MapPin, UserPlus } from 'lucide-react';
import { Osito, OsitoEscena } from '@/components/ositos/Osito';
import { PhotoAlbumCard } from '@/components/invitation/PhotoAlbumCard';
import { evento, fechaCortaEvento } from '@/config/evento';
import { EQUIPOS } from '@/lib/equipos';
import type { VotoGuardado } from '@/lib/votoLocal';
import { cn } from '@/lib/utils';

interface VoterPassProps {
  voto: VotoGuardado;
  onRegistrarOtro: () => void;
}

function codigoPase(id: string): string {
  const limpio = id.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  return (limpio.slice(-5) || 'VOTO1').padStart(5, '0');
}

/**
 * Pase de invitado confirmado (tipo boleto, ideal para captura de pantalla)
 * + tarjeta del álbum compartido + botón para registrar otro acompañante.
 */
export function VoterPass({ voto, onRegistrarOtro }: VoterPassProps) {
  const equipo = EQUIPOS[voto.eleccion];
  const esNino = equipo.id === 'nino';
  const codigo = codigoPase(voto.id);

  return (
    <div className="mx-auto max-w-3xl">
      <motion.article
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'relative overflow-hidden rounded-[2rem] border-2 bg-white shadow-tarjeta sm:rounded-[2.5rem]',
          equipo.borde,
        )}
      >
        {/* Listón superior temático */}
        <div
          aria-hidden="true"
          className={cn(
            'absolute inset-x-0 top-0 h-2.5 bg-gradient-to-r',
            esNino
              ? 'from-nino-400 via-nino-200 to-dorado-suave'
              : 'from-nina-400 via-nina-200 to-dorado-suave',
          )}
        />

        <div className="grid md:grid-cols-[minmax(0,1fr)_200px]">
          {/* Cuerpo principal del pase */}
          <div className="relative overflow-hidden px-6 pb-7 pt-8 sm:px-9 sm:pb-8 sm:pt-10">
            <OsitoEscena
              variante={equipo.id}
              sinGlobos
              className="pointer-events-none absolute -bottom-16 -right-12 w-60 opacity-[0.09] sm:w-72"
            />

            <div className="relative z-10">
              <p className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.26em] text-dorado-oscuro">
                <span className="h-px w-6 bg-dorado-suave" />
                Pase oficial de equipo
              </p>

              <h3
                className={cn(
                  'mt-2 font-display font-black leading-tight tracking-tight text-cacao',
                  voto.duplicado
                    ? 'text-[1.6rem] sm:text-[2rem]'
                    : 'text-[1.9rem] sm:text-4xl',
                )}
              >
                {voto.duplicado ? '¡Ya teníamos registrado tu voto!' : '¡Voto registrado!'}
              </h3>

              <p
                className={cn(
                  'mt-2 break-words font-script text-[2.55rem] leading-[1.05] sm:text-[3.4rem]',
                  equipo.texto,
                )}
              >
                {voto.nombre} {voto.apellido}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-2.5">
                <span className="text-sm font-semibold text-cacao-suave">Eres oficialmente</span>
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-display text-xl font-extrabold text-white shadow-[0_12px_24px_-12px_rgba(91,70,54,0.6)] sm:text-2xl',
                    esNino
                      ? 'bg-gradient-to-r from-nino-400 to-nino-500'
                      : 'bg-gradient-to-r from-nina-300 to-nina-400',
                  )}
                >
                  <Osito variante={equipo.id} className="h-7 w-7 sm:h-8 sm:w-8" />
                  {equipo.nombre}
                </span>
              </div>

              {/* Misión de regalo según el equipo votado (borde punteado tipo boleto) */}
              <div
                className={cn(
                  'relative mt-5 overflow-hidden rounded-2xl border-2 border-dashed px-4 py-3.5 sm:px-5',
                  esNino
                    ? 'border-nino-400/80 bg-nino-50/80'
                    : 'border-nina-400/80 bg-nina-50/80',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute -right-5 -top-6 h-20 w-20 rounded-full blur-xl',
                    esNino ? 'bg-nino-200/70' : 'bg-nina-200/70',
                  )}
                />
                <p
                  className={cn(
                    'relative text-[13px] font-extrabold leading-relaxed sm:text-[15px]',
                    equipo.texto,
                  )}
                >
                  {evento.misiones[voto.eleccion].mensaje}
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2 border-t border-dashed border-dorado-suave/70 pt-4 text-xs font-semibold text-cacao-suave sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-dorado-oscuro" />
                  {fechaCortaEvento} · {evento.horaTexto}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-dorado-oscuro" />
                  {evento.nombreLugar}
                </span>
              </div>

              <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-cacao-suave">
                <Camera className="h-3.5 w-3.5 text-dorado-oscuro" />
                Toma una captura de este pase y compártela.
              </p>
            </div>
          </div>

          {/* Talón del boleto */}
          <div
            className={cn(
              'relative flex flex-col items-center justify-center gap-2 border-t-2 border-dashed px-5 py-6 md:border-l-2 md:border-t-0 md:py-8',
              equipo.borde,
              'bg-gradient-to-b',
              equipo.gradiente,
            )}
          >
            {/* Muescas del boleto */}
            <span
              aria-hidden="true"
              className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-crema"
            />
            <span
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-crema md:hidden"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 hidden h-6 w-6 rounded-full bg-crema md:block"
            />

            <Osito
              variante={equipo.id}
              conFondo
              className="h-24 w-24 drop-shadow-[0_12px_18px_rgba(91,70,54,0.16)] sm:h-28 sm:w-28"
            />
            <p className={cn('font-display text-xl font-extrabold leading-none', equipo.texto)}>
              {equipo.nombre}
            </p>
            <p className="text-center text-[9px] font-extrabold uppercase tracking-[0.26em] text-cacao-suave">
              {evento.celebracion}
            </p>
            <p className="mt-1 rounded-full border border-white/90 bg-white/75 px-3 py-1 text-[10px] font-extrabold tracking-[0.16em] text-cacao-suave shadow-sm">
              N.º {codigo}
            </p>
          </div>
        </div>
      </motion.article>

      {/* Registrar otro acompañante */}
      <div className="mt-5 flex flex-col items-center gap-2 text-center">
        <p className="text-xs font-medium text-cacao-suave sm:text-sm">
          ¿Comparten el mismo celular? Puedes registrar el voto de otra persona.
        </p>
        <button
          type="button"
          onClick={onRegistrarOtro}
          className="group inline-flex items-center justify-center gap-2 rounded-full border border-dorado-suave/75 bg-white/70 px-5 py-2.5 text-xs font-bold text-cacao transition-all hover:-translate-y-0.5 hover:border-dorado hover:bg-white hover:shadow-suave focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-dorado-claro sm:text-sm"
        >
          <UserPlus className="h-4 w-4 text-dorado-oscuro" />
          Registrar el voto de otro acompañante
        </button>
      </div>

      <PhotoAlbumCard />
    </div>
  );
}
