import Link from 'next/link';
import { Tv } from 'lucide-react';
import { Osito } from '@/components/ositos/Osito';
import { Corazon, Destello, Estrella, Patita } from '@/components/decoraciones/Decoraciones';
import { evento, fechaCortaEvento, nombresPadres } from '@/config/evento';
import { firebaseConfigurado } from '@/lib/firebase';

export function Footer() {
  return (
    <footer className="relative overflow-hidden pb-9 pt-4">
      {/* Fondo inferior con halos pastel */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-marfil/70 to-dorado-claro/45" />
        <div className="absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-nino-100/70 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-nina-100/70 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-14 bg-gradient-to-r from-transparent to-dorado-suave sm:w-28" />
          <Patita className="h-5 w-5 rotate-[-14deg] text-dorado/70" />
          <Corazon className="h-4 w-4 text-nina-300" />
          <Patita className="h-5 w-5 rotate-[14deg] text-dorado/70" />
          <span className="h-px w-14 bg-gradient-to-l from-transparent to-dorado-suave sm:w-28" />
        </div>

        <div className="mt-5 flex flex-col items-center text-center">
          <div className="mb-2 flex items-end justify-center gap-1">
            <Osito variante="nino" conFondo className="h-12 w-12 -rotate-6" />
            <Osito variante="nina" conFondo className="h-12 w-12 rotate-6" />
          </div>
          <p className="font-script text-3xl leading-tight text-cacao sm:text-4xl">
            Los esperamos con todo nuestro amor
          </p>
          <p className="mt-2 font-display text-lg font-bold tracking-wide text-cacao sm:text-xl">
            {nombresPadres}
          </p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.24em] text-dorado-oscuro">
            {fechaCortaEvento} · {evento.nombreLugar}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/resultados"
              className="inline-flex items-center gap-2 rounded-full border border-dorado-suave/75 bg-white/70 px-5 py-2.5 text-xs font-bold text-cacao transition-all hover:-translate-y-0.5 hover:border-dorado hover:bg-white hover:shadow-suave focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-dorado-claro"
            >
              <Tv className="h-4 w-4 text-dorado-oscuro" />
              Ver resultados en vivo
            </Link>
          </div>

          {!firebaseConfigurado && (
            <p className="mt-4 max-w-md rounded-2xl border border-dorado-suave/50 bg-white/65 px-4 py-2.5 text-[11px] font-medium leading-relaxed text-cacao-suave">
              Modo demostración local: los votos se guardan solo en este navegador. Configura tus
              credenciales de Firebase en <code className="font-semibold">.env.local</code> para
              activar el tablero en tiempo real.
            </p>
          )}

          <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] font-medium text-cacao-suave">
            Hecho con <Corazon className="h-3 w-3 text-nina-400" /> para una dulce sorpresa
            <Estrella className="h-3 w-3 text-dorado/70" />
            <Destello className="h-3 w-3 text-nino-300" />
          </p>
        </div>
      </div>
    </footer>
  );
}
