'use client';

import { motion } from 'framer-motion';
import { Camera, ExternalLink, Sparkles } from 'lucide-react';
import { evento } from '@/config/evento';

/** Tarjeta destacada con acceso directo al álbum compartido de Google Fotos. */
export function PhotoAlbumCard() {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.22, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative mt-6 overflow-hidden rounded-[2rem] border border-dorado-suave/60 bg-gradient-to-br from-nino-100 via-marfil to-nina-100 p-[3px] shadow-tarjeta sm:rounded-[2.4rem]"
    >
      <div className="relative overflow-hidden rounded-[calc(2rem-3px)] bg-white/85 px-5 py-7 backdrop-blur-sm sm:rounded-[calc(2.4rem-3px)] sm:px-8 sm:py-8">
        {/* Decoración tenue */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-nina-100/80 blur-2xl" />
          <div className="absolute -bottom-16 left-10 h-40 w-40 rounded-full bg-nino-100/80 blur-2xl" />
          <Sparkles className="absolute right-6 top-5 h-5 w-5 text-dorado/60" />
          <span className="absolute left-1/2 top-0 h-px w-24 -translate-x-1/2 bg-gradient-to-r from-transparent via-dorado-suave to-transparent" />
        </div>

        <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left">
          {/* Cámara ilustrada */}
          <div className="relative flex h-20 w-20 shrink-0 -rotate-3 items-center justify-center rounded-[1.6rem] border border-white bg-gradient-to-br from-nino-100 via-white to-nina-100 shadow-[0_16px_30px_-16px_rgba(91,70,54,0.4)]">
            <Camera className="h-9 w-9 text-dorado-oscuro" strokeWidth={1.6} />
            <span className="absolute -right-2 -top-2 flex h-7 w-7 rotate-6 items-center justify-center rounded-full bg-white shadow-sm">
              <Sparkles className="h-4 w-4 text-nina-400" />
            </span>
            <span className="absolute -bottom-1.5 -left-2 h-5 w-5 rotate-12 rounded-md border-2 border-white bg-nino-200 shadow-sm" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-script text-3xl leading-none text-dorado-oscuro sm:text-4xl">
              Álbum compartido
            </p>
            <h3 className="mt-1.5 text-balance font-display text-xl font-extrabold leading-snug text-cacao sm:text-2xl">
              Guarda los mejores recuerdos de la fiesta
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-cacao-suave sm:mx-0">
              Cada sonrisa y cada momento especial merecen quedarse para siempre. Entra al álbum
              y comparte tus fotos y videos con nosotros.
            </p>
          </div>
        </div>

        {/* Botón destacado hacia Google Fotos */}
        <a
          href={evento.googlePhotosUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative mt-5 flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-cacao via-[#5B4636] to-[#493729] px-6 py-4 text-center text-sm font-extrabold tracking-wide text-crema shadow-[0_18px_34px_-14px_rgba(91,70,54,0.85)] transition-all hover:-translate-y-0.5 hover:shadow-suave focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-dorado-suave sm:text-base"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-[140%] skew-x-[-18deg] bg-white/15 transition-transform duration-700 group-hover:translate-x-[480%]"
          />
          <span className="relative">📸 Subir fotos y videos de la fiesta</span>
          <ExternalLink className="relative h-4 w-4 shrink-0 text-dorado-suave" />
        </a>
      </div>
    </motion.aside>
  );
}
