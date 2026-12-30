'use client';

import {
  CalendarDays,
  CalendarPlus,
  Clock,
  Gift,
  MapPin,
  Shirt,
  Sparkles,
} from 'lucide-react';
import { Countdown } from '@/components/invitation/Countdown';
import { Corazon, Destello, Estrella } from '@/components/decoraciones/Decoraciones';
import { evento } from '@/config/evento';
import { construirUrlGoogleCalendar } from '@/lib/fecha';
import type { ReactNode } from 'react';

interface DetalleProps {
  icono: ReactNode;
  titulo: string;
  children: ReactNode;
  className?: string;
}

function BloqueDetalle({ icono, titulo, children, className = '' }: DetalleProps) {
  return (
    <div className={`flex flex-col items-center px-1 text-center sm:px-3 md:px-6 ${className}`}>
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-dorado-suave/60 bg-gradient-to-br from-marfil to-dorado-claro/70 text-dorado-oscuro shadow-[0_10px_24px_-14px_rgba(212,175,55,0.65)]">
        {icono}
      </div>
      <p className="mt-3.5 text-[10px] font-extrabold uppercase tracking-[0.24em] text-dorado-oscuro">
        {titulo}
      </p>
      {children}
    </div>
  );
}

export function EventDetails() {
  const urlCalendar = construirUrlGoogleCalendar();

  return (
    <section
      id="detalles"
      className="relative z-20 mx-auto -mt-24 max-w-6xl scroll-mt-6 px-3 sm:-mt-28 sm:px-6"
    >
      <div className="relative overflow-hidden rounded-[2.1rem] border border-dorado-suave/55 bg-white/85 shadow-tarjeta backdrop-blur-xl sm:rounded-[3rem]">
        {/* Listón superior tricolor pastel */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-nino-300 via-dorado to-nina-300"
        />

        {/* Decoraciones tenues */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-nino-100/70 blur-2xl" />
          <div className="absolute -right-10 top-24 h-44 w-44 rounded-full bg-nina-100/70 blur-2xl" />
          <div className="absolute -bottom-16 left-1/3 h-44 w-44 rounded-full bg-dorado-claro/60 blur-3xl" />
          <Estrella className="absolute right-7 top-7 h-5 w-5 rotate-12 text-dorado/45 sm:right-10 sm:top-9 sm:h-6 sm:w-6" />
          <Destello className="absolute left-7 top-9 h-5 w-5 text-nina-300/70 sm:left-10 sm:top-11 sm:h-6 sm:w-6" />
          <Destello className="absolute bottom-6 right-8 h-5 w-5 text-nino-300/70" />
        </div>

        <div className="relative px-4 pb-8 pt-8 sm:px-8 sm:pb-10 sm:pt-10 lg:px-12">
          <Countdown />

          <div className="my-7 flex items-center justify-center gap-3 sm:my-8">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-dorado-suave sm:w-28" />
            <Corazon className="h-4 w-4 text-nina-300" />
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-dorado-suave sm:w-28" />
          </div>

          <div className="grid gap-7 md:grid-cols-3 md:gap-0 md:divide-x md:divide-dorado-suave/45">
            {/* Fecha y hora */}
            <BloqueDetalle icono={<CalendarDays className="h-5 w-5" strokeWidth={1.9} />} titulo="Fecha y hora">
              <h3 className="mt-2 max-w-[16rem] font-display text-[1.55rem] font-bold leading-tight text-cacao sm:text-[1.7rem]">
                {evento.fechaTexto}
              </h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-cacao-suave">
                <Clock className="h-4 w-4 text-dorado-oscuro" />
                {evento.horaTexto}
              </p>
              <a
                href={urlCalendar}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-dorado-suave/80 bg-marfil px-4 py-3 text-xs font-bold text-cacao transition-all hover:-translate-y-0.5 hover:border-dorado hover:bg-dorado-claro/70 hover:shadow-suave focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-dorado-claro sm:px-5 sm:text-[13px]"
              >
                <CalendarPlus className="h-4 w-4 shrink-0 text-dorado-oscuro" />
                Agendar en Google Calendar
              </a>
            </BloqueDetalle>

            {/* Lugar */}
            <BloqueDetalle icono={<MapPin className="h-5 w-5" strokeWidth={1.9} />} titulo="Lugar">
              <h3 className="mt-2 font-display text-[1.55rem] font-bold leading-tight text-cacao sm:text-[1.7rem]">
                {evento.nombreLugar}
              </h3>
              {(evento.direccionLugar.trim() || evento.ciudadLugar.trim()) && (
                <p className="mt-2 whitespace-pre-line text-sm font-semibold leading-relaxed text-cacao-suave">
                  {[evento.direccionLugar.trim(), evento.ciudadLugar.trim()]
                    .filter(Boolean)
                    .join('\n')}
                </p>
              )}
              <a
                href={evento.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-cacao px-5 py-3 text-xs font-bold text-crema shadow-[0_14px_28px_-14px_rgba(91,70,54,0.75)] transition-all hover:-translate-y-0.5 hover:bg-[#493729] hover:shadow-suave focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-dorado-suave sm:text-[13px]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-dorado-suave" />
                Ver ubicación en Google Maps
              </a>
            </BloqueDetalle>

            {/* Código de vestimenta */}
            <BloqueDetalle icono={<Shirt className="h-5 w-5" strokeWidth={1.9} />} titulo="Código de vestimenta">
              <h3 className="mt-2 font-display text-[1.55rem] font-bold leading-tight text-cacao sm:text-[1.7rem]">
                Azul o rosa
              </h3>
              <p className="mt-2 max-w-[17rem] text-sm font-semibold leading-relaxed text-cacao-suave">
                {evento.dressCode}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-nino-300 shadow-[inset_0_-3px_6px_rgba(56,189,248,0.35),0_6px_12px_-6px_rgba(56,189,248,0.7)] ring-4 ring-nino-100">
                    <Sparkles className="h-3.5 w-3.5 text-white/90" />
                  </span>
                  <span className="text-left text-xs font-bold leading-tight text-nino-900">
                    Azul
                    <span className="block text-[10px] font-semibold text-cacao-suave">Team Niño</span>
                  </span>
                </div>
                <span className="h-7 w-px bg-dorado-suave/60" />
                <div className="flex items-center gap-2">
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-nina-300 shadow-[inset_0_-3px_6px_rgba(244,114,182,0.32),0_6px_12px_-6px_rgba(244,114,182,0.65)] ring-4 ring-nina-100">
                    <Corazon className="h-3.5 w-3.5 text-white/90" />
                  </span>
                  <span className="text-left text-xs font-bold leading-tight text-nina-900">
                    Rosa
                    <span className="block text-[10px] font-semibold text-cacao-suave">Team Niña</span>
                  </span>
                </div>
              </div>

              <p className="mt-3 max-w-[16rem] text-[11px] font-medium leading-relaxed text-cacao-suave">
                ¡Elige tu color favorito y acompáñanos a celebrar!
              </p>
            </BloqueDetalle>
          </div>

          {/* Dinámica de regalos: se explica antes de votar y la misión se revela en el pase */}
          <div className="relative mt-8 overflow-hidden rounded-[1.75rem] border-2 border-dashed border-dorado-suave/80 bg-gradient-to-r from-nino-50/85 via-white/90 to-nina-50/85 px-5 py-5 sm:mt-9 sm:rounded-[2rem] sm:px-7 sm:py-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-nina-100/70 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-nino-100/70 blur-2xl"
            />
            <div className="relative flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white bg-white/90 text-dorado-oscuro shadow-[0_14px_28px_-16px_rgba(212,175,55,0.75)]">
                <Gift className="h-6 w-6" strokeWidth={1.9} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-dorado-oscuro">
                  Un detallito con mucho amor
                </p>
                <h3 className="mt-1 font-display text-[1.45rem] font-extrabold leading-tight text-cacao sm:text-[1.65rem]">
                  {evento.regalos.titulo}
                </h3>
                <p className="mx-auto mt-1.5 max-w-2xl text-sm font-medium leading-relaxed text-cacao-suave sm:mx-0">
                  {evento.regalos.descripcion}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2 rounded-full border border-white bg-white/80 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-cacao-suave shadow-sm">
                <span aria-hidden="true">🎁</span>
                Tu voto trae sorpresa
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
