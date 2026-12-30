'use client';

import { motion, type Variants } from 'framer-motion';
import { CalendarDays, Heart, Sparkles } from 'lucide-react';
import { Osito, OsitoEscena } from '@/components/ositos/Osito';
import { Destello, Estrella, Nube } from '@/components/decoraciones/Decoraciones';
import { evento, fechaCortaEvento, nombresPadres } from '@/config/evento';

interface HeroSectionProps {
  /** Se activa cuando el sobre terminó de abrirse para iniciar la coreografía. */
  activa: boolean;
}

const contenedor: Variants = {
  oculto: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const aparicion: Variants = {
  oculto: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function TextoHero() {
  return (
    <div className="relative z-10 text-center">
      <motion.p
        variants={aparicion}
        className="inline-flex items-center gap-2 rounded-full border border-dorado-suave/70 bg-white/65 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.28em] text-dorado-oscuro shadow-sm backdrop-blur-sm sm:text-[11px]"
      >
        <Sparkles className="h-3.5 w-3.5 text-dorado" />
        {evento.celebracion}
        <Sparkles className="h-3.5 w-3.5 text-dorado" />
      </motion.p>

      <motion.p
        variants={aparicion}
        className="mt-3 font-script text-[2.1rem] leading-none text-dorado-oscuro sm:text-5xl lg:text-[2.9rem] xl:text-5xl"
      >
        Nuestra dulce espera
      </motion.p>

      <motion.h1
        variants={aparicion}
        className="mt-1 whitespace-nowrap font-display text-[9.4vw] font-black leading-[1.02] tracking-[-0.035em] sm:text-[3.7rem] md:text-7xl lg:text-[3.25rem] xl:text-[4rem] 2xl:text-[5.25rem]"
      >
        <span className="bg-gradient-to-r from-nino-500 via-dorado to-nina-400 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(212,175,55,0.16)]">
          {evento.titulo}
        </span>
      </motion.h1>

      <motion.p
        variants={aparicion}
        className="mx-auto mt-4 max-w-xl text-balance text-[15px] font-medium leading-relaxed text-cacao-suave sm:mt-5 sm:text-lg"
      >
        {evento.frase}
      </motion.p>

      <motion.div
        variants={aparicion}
        className="mt-5 flex items-center justify-center gap-2 sm:gap-3"
      >
        <span className="hidden h-px w-9 bg-gradient-to-r from-transparent to-dorado-suave sm:block" />
        <Osito variante="nino" className="h-9 w-9 drop-shadow-sm sm:h-10 sm:w-10" />
        <p className="font-display text-lg font-bold tracking-wide text-cacao sm:text-2xl">
          {nombresPadres}
        </p>
        <Osito variante="nina" className="h-9 w-9 drop-shadow-sm sm:h-10 sm:w-10" />
        <span className="hidden h-px w-9 bg-gradient-to-l from-transparent to-dorado-suave sm:block" />
      </motion.div>

      <motion.div variants={aparicion} className="mt-5 flex justify-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-white bg-white/75 px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-cacao shadow-[0_10px_30px_-16px_rgba(91,70,54,0.35)] backdrop-blur-sm sm:text-[13px]">
          <CalendarDays className="h-4 w-4 text-dorado-oscuro" />
          {fechaCortaEvento}
          <span className="h-3.5 w-px bg-dorado-suave" />
          {evento.horaTexto}
        </p>
      </motion.div>

      <motion.div variants={aparicion} className="mt-6 hidden justify-center lg:flex">
        <a
          href="#detalles"
          className="group inline-flex flex-col items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-cacao-suave transition-colors hover:text-dorado-oscuro focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-dorado-suave"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-dorado-suave/70 bg-white/70 shadow-sm transition-transform group-hover:translate-y-1">
            <Heart className="h-4 w-4 text-nina-400" />
          </span>
          Desliza para ver los detalles
        </a>
      </motion.div>
    </div>
  );
}

export function HeroSection({ activa }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden pb-40 pt-7 sm:pb-44 sm:pt-9 lg:pb-52 lg:pt-12"
    >
      {/* Fondo crema con halos pastel y textura de puntitos dorados */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(224,242,254,0.9),transparent_46%),radial-gradient(ellipse_at_top_right,rgba(252,231,243,0.9),transparent_46%),linear-gradient(180deg,#FDFBF7_0%,#FFF9F0_48%,#FDFBF7_100%)]" />
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-nino-200/40 blur-3xl" />
        <div className="absolute -right-24 top-16 h-80 w-80 rounded-full bg-nina-200/45 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/55 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.34] [background-image:radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
      </div>

      {/* Nubes, estrellas y destellos */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Nube className="absolute -left-8 top-24 w-40 text-white/90 drop-shadow-[0_12px_24px_rgba(125,211,252,0.22)] sm:w-52 lg:top-16 lg:w-60" />
        <Nube className="absolute -right-10 top-40 w-40 text-white/90 drop-shadow-[0_12px_24px_rgba(249,168,212,0.22)] sm:w-52 lg:top-20 lg:w-64" />
        <Nube className="absolute bottom-32 right-[8%] hidden w-36 text-white/70 lg:block" />
        <Nube className="absolute bottom-44 left-[4%] hidden w-28 text-white/70 lg:block" />

        <Estrella className="absolute left-[10%] top-[30%] h-5 w-5 animate-brillar text-dorado/75 sm:h-7 sm:w-7" />
        <Destello className="absolute right-[11%] top-[26%] h-6 w-6 animate-brillar text-nino-300 [animation-delay:-0.9s] sm:h-8 sm:w-8" />
        <Destello className="absolute left-[18%] top-[58%] h-5 w-5 animate-brillar text-nina-300 [animation-delay:-1.5s] sm:h-6 sm:w-6" />
        <Estrella className="absolute right-[19%] top-[60%] h-5 w-5 rotate-12 animate-brillar text-dorado/70 [animation-delay:-0.5s] sm:h-6 sm:w-6" />
        <Estrella className="absolute left-[42%] top-[8%] hidden h-4 w-4 rotate-12 text-nina-300 md:block" />
        <Destello className="absolute right-[37%] top-[10%] hidden h-5 w-5 text-dorado/60 md:block" />
        <span className="absolute left-[30%] top-[20%] hidden h-2 w-2 rounded-full bg-nino-300/70 md:block" />
        <span className="absolute right-[28%] top-[21%] hidden h-2.5 w-2.5 rounded-full bg-nina-300/70 md:block" />
        <span className="absolute left-[8%] top-[70%] hidden h-2 w-2 rounded-full bg-dorado/60 lg:block" />
        <span className="absolute right-[7%] top-[72%] hidden h-2 w-2 rounded-full bg-dorado/60 lg:block" />
      </div>

      <div className="mx-auto max-w-[1500px] px-4 sm:px-6">
        {/* Escritorio: osito azul · texto · osita rosa */}
        <motion.div
          variants={contenedor}
          initial="oculto"
          animate={activa ? 'visible' : 'oculto'}
          className="hidden items-center lg:grid lg:grid-cols-[minmax(200px,235px)_minmax(0,1fr)_minmax(200px,235px)] lg:gap-x-1 xl:grid-cols-[280px_minmax(0,1fr)_280px] 2xl:grid-cols-[310px_minmax(0,1fr)_310px]"
        >
          <motion.div variants={aparicion} className="justify-self-end">
            <OsitoEscena
              variante="nino"
              className="w-full max-w-[300px] animate-flotar drop-shadow-[0_24px_28px_rgba(91,70,54,0.16)]"
            />
          </motion.div>

          <TextoHero />

          <motion.div variants={aparicion} className="justify-self-start">
            <OsitoEscena
              variante="nina"
              className="w-full max-w-[300px] animate-flotar drop-shadow-[0_24px_28px_rgba(91,70,54,0.16)] [animation-delay:-2.6s]"
            />
          </motion.div>
        </motion.div>

        {/* Móvil y tablet: texto arriba, ositos abajo */}
        <motion.div
          variants={contenedor}
          initial="oculto"
          animate={activa ? 'visible' : 'oculto'}
          className="flex flex-col items-center lg:hidden"
        >
          <TextoHero />
          <motion.div
            variants={aparicion}
            className="mt-3 flex w-full max-w-lg items-end justify-center gap-1 sm:mt-5 sm:gap-4"
          >
            <OsitoEscena
              variante="nino"
              className="w-1/2 max-w-[235px] animate-flotar drop-shadow-[0_20px_24px_rgba(91,70,54,0.15)]"
            />
            <OsitoEscena
              variante="nina"
              className="w-1/2 max-w-[235px] animate-flotar drop-shadow-[0_20px_24px_rgba(91,70,54,0.15)] [animation-delay:-2.6s]"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Onda inferior para dar paso a la tarjeta de detalles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="h-20 w-full text-[#FDFBF7] sm:h-24"
        >
          <path
            d="M0 64 C180 108 360 112 540 86 C720 60 900 16 1080 26 C1230 34 1350 70 1440 86 L1440 120 L0 120 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
