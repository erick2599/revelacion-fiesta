'use client';

import { useEffect, useState } from 'react';
import { PartyPopper } from 'lucide-react';
import { fechaEventoMs } from '@/config/evento';
import { calcularTiempoRestante, type TiempoRestante } from '@/lib/fecha';

const UNIDADES = [
  { clave: 'dias', etiqueta: 'Días' },
  { clave: 'horas', etiqueta: 'Horas' },
  { clave: 'minutos', etiqueta: 'Minutos' },
  { clave: 'segundos', etiqueta: 'Segundos' },
] as const;

function describirTiempo(tiempo: TiempoRestante): string {
  if (tiempo.llego) return '¡Llegó el día del evento!';
  return `Faltan ${tiempo.dias} días, ${tiempo.horas} horas, ${tiempo.minutos} minutos y ${tiempo.segundos} segundos para el evento.`;
}

export function Countdown() {
  const [tiempo, setTiempo] = useState<TiempoRestante | null>(null);

  useEffect(() => {
    const actualizar = () => setTiempo(calcularTiempoRestante(fechaEventoMs, Date.now()));
    actualizar();
    const intervalo = window.setInterval(actualizar, 1000);
    return () => window.clearInterval(intervalo);
  }, []);

  return (
    <div className="flex flex-col items-center text-center">
      <p className="font-script text-3xl leading-none text-dorado-oscuro sm:text-4xl">
        {tiempo?.llego ? '¡Llegó el gran día!' : 'Falta muy poquito...'}
      </p>

      <div
        role="timer"
        aria-live="off"
        aria-label={tiempo ? describirTiempo(tiempo) : 'Cargando cuenta regresiva'}
        className="mt-4 flex items-stretch justify-center gap-2 sm:mt-5 sm:gap-3"
      >
        {UNIDADES.map(({ clave, etiqueta }) => {
          const valor = tiempo ? tiempo[clave] : null;
          return (
            <div
              key={clave}
              aria-hidden="true"
              className="relative min-w-[clamp(3.5rem,17vw,4.125rem)] overflow-hidden rounded-2xl border border-dorado-suave/55 bg-gradient-to-b from-white via-marfil to-dorado-claro/45 px-1.5 pb-2.5 pt-3 shadow-[0_14px_28px_-18px_rgba(91,70,54,0.45)] sm:min-w-[92px] sm:rounded-[1.35rem] sm:px-4 sm:pb-3.5 sm:pt-4"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-4 top-1.5 h-px bg-gradient-to-r from-transparent via-white to-transparent"
              />
              <span className="block font-display text-[clamp(1.7rem,8vw,2rem)] font-extrabold leading-none tabular-nums text-cacao sm:text-[2.9rem]">
                {valor === null ? '--' : String(valor).padStart(2, '0')}
              </span>
              <span className="mt-2 block text-[9px] font-extrabold uppercase tracking-[0.2em] text-dorado-oscuro sm:text-[11px]">
                {etiqueta}
              </span>
            </div>
          );
        })}
      </div>

      {tiempo?.llego && (
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-dorado-claro/70 px-4 py-2 text-sm font-semibold text-cacao">
          <PartyPopper className="h-4 w-4 text-dorado-oscuro" />
          ¡Hoy celebramos juntos este dulce secreto!
        </p>
      )}
    </div>
  );
}
