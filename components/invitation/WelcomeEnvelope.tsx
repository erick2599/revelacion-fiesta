'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MailOpen, Sparkles } from 'lucide-react';
import { Osito } from '@/components/ositos/Osito';
import { Destello, Estrella, Nube } from '@/components/decoraciones/Decoraciones';
import { evento, fechaCortaEvento, nombresPadres } from '@/config/evento';

interface WelcomeEnvelopeProps {
  /** Se llama justo al hacer clic (para iniciar música y confeti). */
  onAbrir: () => void;
  /** Se llama cuando termina la animación de apertura. */
  onCompletado: () => void;
}

export function WelcomeEnvelope({ onAbrir, onCompletado }: WelcomeEnvelopeProps) {
  const [abriendo, setAbriendo] = useState(false);
  const abriendoRef = useRef(false);
  const temporizador = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (temporizador.current !== null) window.clearTimeout(temporizador.current);
    };
  }, []);

  const abrirSobre = () => {
    if (abriendoRef.current) return;
    abriendoRef.current = true;
    setAbriendo(true);
    onAbrir();
    temporizador.current = window.setTimeout(() => {
      onCompletado();
    }, 1700);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-bienvenida"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto overflow-x-hidden bg-crema px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.55, ease: 'easeOut' } }}
      exit={{ opacity: 0, scale: 1.015, transition: { duration: 0.65, ease: 'easeInOut' } }}
    >
      {/* Fondo suave con azul y rosa pastel */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(224,242,254,0.95),transparent_54%),radial-gradient(ellipse_at_top_right,rgba(252,231,243,0.95),transparent_52%),linear-gradient(180deg,#FDFBF7_0%,#FFFDF9_55%,#FDFBF7_100%)]" />
        <div className="absolute -left-28 top-10 h-80 w-80 rounded-full bg-nino-200/45 blur-3xl" />
        <div className="absolute -right-28 top-16 h-80 w-80 rounded-full bg-nina-200/50 blur-3xl" />
        <div className="absolute -bottom-24 left-1/2 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-dorado-claro/70 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.32] [background-image:radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      </div>

      {/* Decoraciones flotantes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute left-[5%] top-[12%] hidden text-white/90 drop-shadow-[0_10px_20px_rgba(125,211,252,0.28)] sm:block"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Nube className="w-36 text-nino-100 lg:w-48" />
        </motion.div>
        <motion.div
          className="absolute right-[4%] top-[18%] hidden text-white/90 drop-shadow-[0_10px_20px_rgba(249,168,212,0.25)] sm:block"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <Nube className="w-36 text-nina-100 lg:w-48" />
        </motion.div>

        <Estrella className="absolute left-[12%] top-[38%] h-6 w-6 animate-brillar text-dorado/70 sm:h-8 sm:w-8" />
        <Destello className="absolute right-[13%] top-[33%] h-7 w-7 animate-brillar text-nino-300 [animation-delay:-0.8s] sm:h-9 sm:w-9" />
        <Estrella className="absolute bottom-[16%] left-[16%] h-5 w-5 animate-brillar text-nina-300 [animation-delay:-1.4s] sm:h-7 sm:w-7" />
        <Destello className="absolute bottom-[22%] right-[14%] h-6 w-6 animate-brillar text-dorado/70 [animation-delay:-0.4s] sm:h-8 sm:w-8" />
        <Destello className="absolute left-[28%] top-[9%] hidden h-5 w-5 text-dorado/60 lg:block" />
        <Estrella className="absolute right-[26%] top-[7%] hidden h-4 w-4 rotate-12 text-nina-300 lg:block" />

        <motion.div
          className="absolute bottom-[9%] left-[5%] hidden -rotate-6 lg:block"
          animate={{ y: [0, -9, 0], rotate: [-6, -3, -6] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white bg-white/70 shadow-suave backdrop-blur-sm">
            <Osito variante="nino" conFondo className="h-20 w-20" />
          </div>
        </motion.div>
        <motion.div
          className="absolute bottom-[8%] right-[5%] hidden rotate-6 lg:block"
          animate={{ y: [0, -9, 0], rotate: [6, 3, 6] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        >
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white bg-white/70 shadow-suave backdrop-blur-sm">
            <Osito variante="nina" conFondo className="h-20 w-20" />
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* Marca superior */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-dorado-suave/70 bg-white/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.28em] text-dorado-oscuro shadow-sm backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-dorado" />
          {evento.celebracion}
          <Sparkles className="h-3.5 w-3.5 text-dorado" />
        </motion.div>

        <motion.p
          id="titulo-bienvenida"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.55 }}
          className="mt-3 max-w-2xl font-script text-[2.55rem] leading-[1.08] text-cacao sm:text-5xl lg:text-6xl"
        >
          {evento.mensajeSobre}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.38, duration: 0.55 }}
          className="mt-2 max-w-xl text-balance text-sm font-medium leading-relaxed text-cacao-suave sm:text-base"
        >
          {nombresPadres} te invitan a descubrir un secreto muy dulce. Toca el sobre para abrirlo.
        </motion.p>

        {/* Sobre digital */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-6 w-[min(88vw,430px)] sm:mt-8"
        >
          <motion.div
            className="relative aspect-[400/260] w-full [perspective:1200px]"
            animate={abriendo ? { y: -8, scale: 1.02 } : { y: [0, -5, 0] }}
            transition={
              abriendo
                ? { duration: 0.5, ease: 'easeOut' }
                : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            {/* Sombra del sobre */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 left-1/2 h-8 w-[84%] -translate-x-1/2 rounded-[50%] bg-cacao/20 blur-xl"
            />

            {/* Carta interior que sale del sobre */}
            <motion.div
              className="absolute left-[8%] right-[8%] top-[3%] z-10 flex h-[88%] flex-col items-center justify-center rounded-[1.2rem] border border-dorado-suave/70 bg-gradient-to-b from-white via-marfil to-white px-4 shadow-[0_18px_40px_-16px_rgba(91,70,54,0.35)]"
              animate={abriendo ? { y: -128, scale: 1.02, rotate: 0 } : { y: 0, scale: 1 }}
              transition={{ delay: abriendo ? 0.38 : 0, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-2">
                <span className="h-px w-6 bg-dorado-suave sm:w-9" />
                <p className="text-[8px] font-bold uppercase tracking-[0.26em] text-dorado-oscuro sm:text-[10px]">
                  Estás invitado
                </p>
                <span className="h-px w-6 bg-dorado-suave sm:w-9" />
              </div>
              <p className="mt-1.5 bg-gradient-to-r from-nino-500 via-dorado to-nina-400 bg-clip-text font-display text-[1.7rem] font-black leading-tight text-transparent sm:text-4xl">
                {evento.titulo}
              </p>
              <div className="mt-1 flex items-center justify-center gap-2 sm:gap-3">
                <Osito variante="nino" className="h-9 w-9 sm:h-12 sm:w-12" />
                <p className="font-script text-lg leading-none text-cacao sm:text-2xl">
                  {nombresPadres}
                </p>
                <Osito variante="nina" className="h-9 w-9 sm:h-12 sm:w-12" />
              </div>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.22em] text-cacao-suave sm:text-[11px]">
                {fechaCortaEvento}
              </p>
            </motion.div>

            {/* Bolsillo frontal del sobre */}
            <div className="absolute inset-0 z-20">
              <svg
                viewBox="0 0 400 260"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="h-full w-full drop-shadow-[0_16px_24px_rgba(91,70,54,0.16)]"
              >
                <defs>
                  <linearGradient id="sobre-bolsillo" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FCE7F3" />
                    <stop offset="42%" stopColor="#FFF9F0" />
                    <stop offset="100%" stopColor="#E0F2FE" />
                  </linearGradient>
                  <linearGradient id="sobre-brillo" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M14 0 L400 0 L400 232 Q400 260 372 260 L28 260 Q0 260 0 232 L0 14 Q0 0 14 0 Z"
                  transform=" translate(0 0)"
                  fill="url(#sobre-bolsillo)"
                />
                <path
                  d="M0 14 Q0 0 14 0 L200 132 L386 0 Q400 0 400 14 L400 150 Q280 190 200 196 Q120 190 0 150 Z"
                  fill="url(#sobre-brillo)"
                  opacity="0.75"
                />
                <path
                  d="M0 4 L200 138 L400 4"
                  fill="none"
                  stroke="#E8D3A2"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  opacity="0.9"
                />
                <path
                  d="M0 252 Q0 260 10 260 L390 260 Q400 260 400 252"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  opacity="0.7"
                />
                <path
                  d="M200 148 C200 148 191 141.5 191 135.5 C191 132 193.8 129.5 197 129.5 C198.8 129.5 199.6 130.4 200 131.2 C200.4 130.4 201.2 129.5 203 129.5 C206.2 129.5 209 132 209 135.5 C209 141.5 200 148 200 148 Z"
                  fill="#E8D3A2"
                  opacity="0.9"
                />
              </svg>
            </div>

            {/* Solapa superior con sello dorado (rota en 3D al abrir) */}
            <div className="absolute inset-x-0 top-0 z-30 h-[56%] [perspective:1000px]">
              <motion.div
                className="relative h-full w-full origin-top [transform-style:preserve-3d]"
                animate={abriendo ? { rotateX: -168 } : { rotateX: 0 }}
                transition={{ duration: 0.75, ease: [0.34, 1.2, 0.64, 1] }}
                style={{ transformOrigin: 'top center' }}
              >
                {/* Cara exterior de la solapa */}
                <svg
                  viewBox="0 0 400 160"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full [backface-visibility:hidden] drop-shadow-[0_8px_10px_rgba(91,70,54,0.12)]"
                >
                  <defs>
                    <linearGradient id="solapa-frente" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F9A8D4" />
                      <stop offset="46%" stopColor="#FFF9F0" />
                      <stop offset="100%" stopColor="#7DD3FC" />
                    </linearGradient>
                    <radialGradient id="sello-oro" cx="35%" cy="30%" r="80%">
                      <stop offset="0%" stopColor="#FFF0BE" />
                      <stop offset="52%" stopColor="#E8C86B" />
                      <stop offset="100%" stopColor="#C79B2E" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M0 0 L200 138 Q208 145 216 138 L400 0 Z"
                    fill="url(#solapa-frente)"
                  />
                  <path
                    d="M18 12 L200 134 L382 12"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                  {/* Sello de cera dorado */}
                  <g transform="translate(200 82)">
                    <circle r="29" fill="#A8841F" opacity="0.35" cy="3" />
                    <circle r="27" fill="url(#sello-oro)" />
                    <circle r="22" fill="none" stroke="#FFF3C9" strokeWidth="1.4" opacity="0.75" />
                    <circle r="19" fill="none" stroke="#A8841F" strokeWidth="1" opacity="0.45" />
                    {/* Huellita */}
                    <ellipse cx="0" cy="5.5" rx="7.5" ry="6.2" fill="#8C6A1C" opacity="0.85" />
                    <ellipse cx="-9.5" cy="-3" rx="3.2" ry="4.1" transform="rotate(-22 -9.5 -3)" fill="#8C6A1C" opacity="0.85" />
                    <ellipse cx="-3.4" cy="-8.2" rx="3.2" ry="4.2" fill="#8C6A1C" opacity="0.85" />
                    <ellipse cx="3.4" cy="-8.2" rx="3.2" ry="4.2" fill="#8C6A1C" opacity="0.85" />
                    <ellipse cx="9.5" cy="-3" rx="3.2" ry="4.1" transform="rotate(22 9.5 -3)" fill="#8C6A1C" opacity="0.85" />
                  </g>
                </svg>

                {/* Reverso de la solapa */}
                <svg
                  viewBox="0 0 400 160"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full [backface-visibility:hidden] [transform:rotateX(180deg)]"
                >
                  <path
                    d="M0 0 L200 138 Q208 145 216 138 L400 0 Z"
                    fill="#F3E6D6"
                  />
                  <path
                    d="M0 0 L200 138 Q208 145 216 138 L400 0 Z"
                    fill="none"
                    stroke="#E8D3A2"
                    strokeWidth="2"
                  />
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Botón para abrir */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: abriendo ? 0 : 1, y: abriendo ? 8 : 0 }}
          transition={{ delay: abriendo ? 0 : 0.55, duration: 0.45 }}
          className="mt-9"
        >
          <motion.button
            type="button"
            onClick={abrirSobre}
            disabled={abriendo}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-white/60 bg-gradient-to-r from-[#F4E2AE] via-[#E4C36A] to-[#D4AF37] px-8 py-4 font-display text-lg font-bold tracking-wide text-[#4A3728] shadow-[0_18px_40px_-14px_rgba(212,175,55,0.8)] transition-shadow hover:shadow-[0_22px_48px_-12px_rgba(212,175,55,0.9)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-dorado-suave disabled:cursor-default sm:px-10 sm:text-xl"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] skew-x-[-18deg] bg-white/35 transition-transform duration-700 group-hover:translate-x-[380%]"
            />
            <MailOpen className="h-5 w-5" strokeWidth={2.2} />
            {abriendo ? 'Abriendo...' : 'Abrir Invitación'}
            <Sparkles className="h-4 w-4 opacity-80" />
          </motion.button>
        </motion.div>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-xs font-medium tracking-wide text-cacao-suave">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-nina-300" />
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-dorado [animation-delay:0.2s]" />
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-nino-300 [animation-delay:0.4s]" />
          <span className="ml-1">Con música y mucho amor</span>
        </p>
      </div>
    </motion.div>
  );
}
