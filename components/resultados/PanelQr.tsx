'use client';

import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { QrCode, Smartphone, Sparkles } from 'lucide-react';
import { evento, sitioUrlConfigurada } from '@/config/evento';
import { cn } from '@/lib/utils';

interface PanelQrProps {
  /** `horizontal`: tarjeta compacta sobre las listas. `destacada`: panel grande cuando se ocultan nombres. */
  variante: 'horizontal' | 'destacada';
}

/**
 * Calcula la URL que abrirá el QR.
 * En producción usa el origen actual (funciona en cualquier dominio).
 * En localhost usa NEXT_PUBLIC_SITE_URL si está configurada, para que el QR
 * sea escaneable desde otro celular.
 */
function obtenerUrlVotacion(): string {
  if (typeof window === 'undefined') return '';

  const esLocal = ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname);
  const sitioNoEsLocal = !/localhost|127\.0\.0\.1/i.test(evento.sitioUrl);

  try {
    // En producción siempre usamos el origen actual; en localhost solo usamos
    // NEXT_PUBLIC_SITE_URL si se configuró explícitamente a un dominio público.
    const base = esLocal && sitioUrlConfigurada && sitioNoEsLocal ? evento.sitioUrl : window.location.origin;
    return new URL('/', base).toString();
  } catch {
    return `${window.location.origin}/`;
  }
}

function urlCorta(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
}

export function PanelQr({ variante }: PanelQrProps) {
  const [url, setUrl] = useState('');

  useEffect(() => {
    setUrl(obtenerUrlVotacion());
  }, []);

  const codigoQr = url ? (
    <QRCodeSVG
      value={url}
      size={320}
      level="M"
      marginSize={2}
      fgColor="#3F332B"
      bgColor="#FFFFFF"
      title="Escanea este código para abrir la invitación y votar"
      className="block h-auto w-full"
    />
  ) : (
    <div className="aspect-square w-full animate-pulse rounded-xl bg-dorado-claro/70" />
  );

  if (variante === 'destacada') {
    return (
      <section
        aria-label="Código QR para votar"
        className="resultado-panel relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-dorado-suave/50 bg-white/85 p-5 text-center shadow-suave backdrop-blur-md sm:p-6"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(224,242,254,0.75),transparent_42%),radial-gradient(circle_at_50%_86%,rgba(252,231,243,0.8),transparent_46%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-nino-300 via-dorado to-nina-300" />

        <div className="relative z-10 flex flex-col items-center">
          <p className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.24em] text-dorado-oscuro">
            <QrCode className="h-4 w-4" />
            Escanea y vota
          </p>

          <div className="relative mt-4 rounded-[1.9rem] border border-dorado-suave/60 bg-white p-2.5 shadow-[0_22px_50px_-24px_rgba(91,70,54,0.45)] sm:p-3">
            <span
              aria-hidden="true"
              className="absolute -left-1.5 -top-1.5 h-5 w-5 rounded-tl-xl border-l-2 border-t-2 border-dorado"
            />
            <span
              aria-hidden="true"
              className="absolute -right-1.5 -top-1.5 h-5 w-5 rounded-tr-xl border-r-2 border-t-2 border-nina-300"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 -left-1.5 h-5 w-5 rounded-bl-xl border-b-2 border-l-2 border-nino-300"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 -right-1.5 h-5 w-5 rounded-br-xl border-b-2 border-r-2 border-dorado"
            />
            <div className="w-[clamp(10.5rem,17vw,16rem)] overflow-hidden rounded-[1.25rem]">
              {codigoQr}
            </div>
          </div>

          <h2 className="mt-5 font-display text-2xl font-black leading-tight text-cacao lg:text-[clamp(1.55rem,2.2vw,2.35rem)]">
            ¿Aún no has votado?
          </h2>
          <p className="mx-auto mt-2 max-w-xs text-sm font-medium leading-relaxed text-cacao-suave lg:text-[clamp(0.82rem,0.95vw,1.02rem)]">
            Apunta la cámara de tu celular al código, elige tu equipo y guarda tu pase oficial.
          </p>

          <p className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full border border-dorado-suave/50 bg-white/80 px-3 py-1.5 text-[10px] font-bold text-cacao-suave lg:text-[11px]">
            <Smartphone className="h-3.5 w-3.5 shrink-0 text-dorado-oscuro" />
            <span className="truncate">{url ? urlCorta(url) : 'Cargando enlace...'}</span>
          </p>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-dorado-oscuro">
            <Sparkles className="h-3.5 w-3.5" />
            Tu voto cuenta desde ya
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Código QR para votar"
      className={cn(
        'resultado-panel relative flex shrink-0 items-center gap-3 overflow-hidden rounded-[1.65rem] border border-dorado-suave/50 bg-white/85 p-3 shadow-suave backdrop-blur-md sm:gap-4 sm:p-3.5',
        'lg:gap-[clamp(0.65rem,1vw,1.1rem)] lg:rounded-[1.9rem] lg:p-[clamp(0.7rem,1.2vw,1.1rem)]',
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,rgba(224,242,254,0.55),rgba(255,255,255,0)_45%,rgba(252,231,243,0.65))]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-nino-300 via-dorado to-nina-300"
      />

      <div className="relative z-10 shrink-0 rounded-[1.2rem] border border-dorado-suave/60 bg-white p-1.5 shadow-[0_12px_26px_-16px_rgba(91,70,54,0.45)]">
        <div className="w-[clamp(6.6rem,9.2vw,8.9rem)] overflow-hidden rounded-xl">
          {codigoQr}
        </div>
      </div>

      <div className="relative z-10 min-w-0 flex-1">
        <p className="inline-flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.2em] text-dorado-oscuro lg:text-[10px]">
          <QrCode className="h-3.5 w-3.5" />
          Escanea y vota
        </p>
        <h2 className="mt-1 font-display text-lg font-extrabold leading-[1.08] text-cacao sm:text-xl lg:text-[clamp(1.08rem,1.5vw,1.6rem)]">
          ¿Aún no has votado?
        </h2>
        <p className="mt-1 text-[11px] font-medium leading-snug text-cacao-suave sm:text-xs lg:text-[clamp(0.68rem,0.78vw,0.84rem)]">
          Apunta tu cámara y únete a tu equipo.
        </p>
        <p className="mt-2 inline-flex max-w-full items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-[9px] font-bold text-cacao-suave lg:text-[10px]">
          <Smartphone className="h-3 w-3 shrink-0 text-dorado-oscuro" />
          <span className="truncate">{url ? urlCorta(url) : 'Cargando enlace...'}</span>
        </p>
      </div>
    </section>
  );
}
