'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { EventDetails } from '@/components/invitation/EventDetails';
import { Footer } from '@/components/invitation/Footer';
import { HeroSection } from '@/components/invitation/HeroSection';
import { MusicToggle } from '@/components/invitation/MusicToggle';
import { VotingSection } from '@/components/invitation/VotingSection';
import { WelcomeEnvelope } from '@/components/invitation/WelcomeEnvelope';
import { lanzarConfettiApertura } from '@/lib/confetti';
import { cn } from '@/lib/utils';

const VOLUMEN_FINAL = 0.48;

/**
 * Experiencia completa de la invitación:
 * sobre digital → apertura con confeti y música → invitación, detalles y votación.
 */
export function InvitacionExperience() {
  const [mostrarSobre, setMostrarSobre] = useState(true);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [errorAudio, setErrorAudio] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRef = useRef<number | null>(null);

  // Bloquea el scroll de la página mientras el sobre está cerrado.
  useEffect(() => {
    if (!mostrarSobre) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [mostrarSobre]);

  // Limpia el intervalo de fundido al desmontar.
  useEffect(() => {
    return () => {
      if (fadeRef.current !== null) window.clearInterval(fadeRef.current);
    };
  }, []);

  const detenerFundido = useCallback(() => {
    if (fadeRef.current !== null) {
      window.clearInterval(fadeRef.current);
      fadeRef.current = null;
    }
  }, []);

  /** Se ejecuta en el clic de "Abrir Invitación": confeti + reproducción en bucle. */
  const iniciarMusica = useCallback(() => {
    lanzarConfettiApertura();
    const audio = audioRef.current;
    if (!audio) return;

    detenerFundido();
    setErrorAudio(false);

    try {
      audio.volume = 0;
    } catch {
      // Algunos navegadores no permiten cambiar el volumen; no es crítico.
    }

    const reproduccion = audio.play();
    if (reproduccion) {
      reproduccion
        .then(() => {
          // Fundido de entrada suave hasta el volumen final.
          const pasos = 26;
          let paso = 0;
          fadeRef.current = window.setInterval(() => {
            paso += 1;
            try {
              audio.volume = Math.min(VOLUMEN_FINAL, (VOLUMEN_FINAL * paso) / pasos);
            } catch {
              // Ignorar.
            }
            if (paso >= pasos) detenerFundido();
          }, 70);
        })
        .catch((error: unknown) => {
          console.warn('[música] El navegador bloqueó la reproducción automática:', error);
          setReproduciendo(false);
        });
    }
  }, [detenerFundido]);

  /** Pausa o reanuda la música con el botón flotante. */
  const alternarMusica = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    detenerFundido();

    if (audio.paused) {
      setErrorAudio(false);
      try {
        audio.volume = VOLUMEN_FINAL;
      } catch {
        // Ignorar.
      }
      const reproduccion = audio.play();
      if (reproduccion) {
        reproduccion.catch((error: unknown) => {
          console.warn('[música] No se pudo reanudar la reproducción:', error);
          setReproduciendo(false);
          setErrorAudio(true);
        });
      }
    } else {
      audio.pause();
    }
  }, [detenerFundido]);

  return (
    <>
      {/* Música de fondo en bucle: public/musica.mp3 */}
      <audio
        ref={audioRef}
        src="/musica.mp3"
        loop
        preload="auto"
        onPlay={() => setReproduciendo(true)}
        onPause={() => setReproduciendo(false)}
        onError={() => {
          setErrorAudio(true);
          setReproduciendo(false);
        }}
      />

      <AnimatePresence>
        {mostrarSobre && (
          <WelcomeEnvelope
            key="sobre-bienvenida"
            onAbrir={iniciarMusica}
            onCompletado={() => setMostrarSobre(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!mostrarSobre && (
          <MusicToggle
            key="control-musica"
            reproduciendo={reproduciendo}
            onToggle={alternarMusica}
            hayError={errorAudio}
          />
        )}
      </AnimatePresence>

      <div
        aria-hidden={mostrarSobre || undefined}
        inert={mostrarSobre}
        className={cn(
          'relative transition-opacity duration-700 ease-out',
          mostrarSobre ? 'pointer-events-none opacity-0' : 'opacity-100',
        )}
      >
        <main>
          <HeroSection activa={!mostrarSobre} />
          <EventDetails />
          <VotingSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
