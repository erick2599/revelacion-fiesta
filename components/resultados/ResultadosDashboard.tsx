'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Eye,
  EyeOff,
  Expand,
  LoaderCircle,
  Maximize2,
  Minimize2,
  Shrink,
} from 'lucide-react';
import { Osito } from '@/components/ositos/Osito';
import { Destello, Estrella, Patita } from '@/components/decoraciones/Decoraciones';
import { GraficaVotos } from '@/components/resultados/GraficaVotos';
import { ListaEquipo } from '@/components/resultados/ListaEquipo';
import { PanelQr } from '@/components/resultados/PanelQr';
import { RevelacionOverlay } from '@/components/resultados/RevelacionOverlay';
import { evento } from '@/config/evento';
import { iniciarConfettiRevelacion, limpiarConfetti } from '@/lib/confetti';
import { EQUIPOS } from '@/lib/equipos';
import { useVotos } from '@/lib/useVotos';
import type { Eleccion } from '@/lib/votos';
import { cn } from '@/lib/utils';

interface BotonControlProps {
  onClick: () => void;
  icono: React.ReactNode;
  etiqueta: string;
  ariaLabel: string;
  soloIcono?: boolean;
  activo?: boolean;
}

function BotonControl({
  onClick,
  icono,
  etiqueta,
  ariaLabel,
  soloIcono = false,
  activo = false,
}: BotonControlProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={activo || undefined}
      title={ariaLabel}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-extrabold tracking-wide shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-dorado hover:bg-white hover:shadow-suave focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-dorado-claro sm:text-xs lg:px-4 lg:py-2.5',
        activo
          ? 'border-dorado bg-dorado-claro/80 text-cacao'
          : 'border-dorado-suave/65 bg-white/80 text-cacao',
      )}
    >
      {icono}
      {!soloIcono && <span>{etiqueta}</span>}
    </button>
  );
}

/**
 * Tablero de proyección en vivo:
 * gráfica de pastel animada + listas de invitados + QR + modo presentación.
 */
export function ResultadosDashboard() {
  const { nino, nina, total, porcentajeNino, porcentajeNina, cargando, error, esDemo } = useVotos();

  const [nombresVisibles, setNombresVisibles] = useState(true);
  const [modoPresentacion, setModoPresentacion] = useState(false);
  const [pantallaCompleta, setPantallaCompleta] = useState(false);

  // ── Revelación final (solo en el cliente; no se guarda nada en Firestore) ──
  const [revelacion, setRevelacion] = useState<Eleccion | null>(null);
  const audioRevelacionRef = useRef<HTMLAudioElement | null>(null);
  const detenerConfettiRevelacionRef = useRef<(() => void) | null>(null);

  /** Detiene el audio de la revelación de forma limpia (pause + currentTime = 0). */
  const detenerAudioRevelacion = useCallback(() => {
    const audio = audioRevelacionRef.current;
    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
    audioRevelacionRef.current = null;
  }, []);

  /** Detiene la generación de nuevas ráfagas de confeti de la revelación. */
  const detenerConfettiRevelacion = useCallback(() => {
    detenerConfettiRevelacionRef.current?.();
    detenerConfettiRevelacionRef.current = null;
  }, []);

  /** Cierra el anuncio, detiene audio/confeti y regresa a la gráfica de apuestas. */
  const cerrarRevelacion = useCallback(() => {
    detenerConfettiRevelacion();
    detenerAudioRevelacion();
    setRevelacion(null);
  }, [detenerAudioRevelacion, detenerConfettiRevelacion]);

  /**
   * Inicia la revelación final del equipo elegido:
   *  1. Detiene cualquier audio anterior (pause + currentTime = 0).
   *  2. Reproduce /audios/azul.mp3 o /audios/rosa.mp3.
   *  3. Lanza confeti continuo desde ambos lados durante 5 segundos.
   *  4. Muestra el overlay gigante con el osito y el mensaje.
   */
  const iniciarRevelacion = useCallback(
    (eleccion: Eleccion) => {
      detenerAudioRevelacion();
      detenerConfettiRevelacion();
      limpiarConfetti();

      setRevelacion(eleccion);

      const rutaAudio = eleccion === 'nino' ? '/audios/azul.mp3' : '/audios/rosa.mp3';
      const audio = new Audio(rutaAudio);
      audio.preload = 'auto';
      audioRevelacionRef.current = audio;

      const reproduccion = audio.play();
      if (reproduccion) {
        reproduccion.catch((error: unknown) => {
          console.warn('[revelación] No se pudo reproducir el audio:', error);
        });
      }

      detenerConfettiRevelacionRef.current = iniciarConfettiRevelacion(eleccion, 5000);
    },
    [detenerAudioRevelacion, detenerConfettiRevelacion],
  );

  /** Botón "🎉 Más confeti": relanza una tanda extra sin tocar el audio. */
  const lanzarMasConfeti = useCallback(() => {
    if (!revelacion) return;
    detenerConfettiRevelacion();
    detenerConfettiRevelacionRef.current = iniciarConfettiRevelacion(revelacion, 4500);
  }, [detenerConfettiRevelacion, revelacion]);

  // Sincroniza el estado con la Fullscreen API.
  useEffect(() => {
    const alCambiar = () => setPantallaCompleta(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', alCambiar);
    return () => document.removeEventListener('fullscreenchange', alCambiar);
  }, []);

  // Permite salir del modo presentación con Escape (si no hay revelación abierta).
  useEffect(() => {
    if (!modoPresentacion || revelacion) return;
    const alPulsar = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.fullscreenElement) {
        setModoPresentacion(false);
      }
    };
    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  }, [modoPresentacion, revelacion]);

  // Escape también cierra la revelación final.
  useEffect(() => {
    if (!revelacion) return;
    const alPulsar = (event: KeyboardEvent) => {
      if (event.key === 'Escape') cerrarRevelacion();
    };
    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  }, [revelacion, cerrarRevelacion]);

  // Bloquea el scroll de la página mientras el anuncio está abierto.
  useEffect(() => {
    if (!revelacion) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [revelacion]);

  // Limpieza al desmontar: detiene audio, confeti y cualquier temporizador pendiente.
  useEffect(() => {
    return () => {
      detenerConfettiRevelacionRef.current?.();
      detenerConfettiRevelacionRef.current = null;
      limpiarConfetti();

      const audio = audioRevelacionRef.current;
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
        audioRevelacionRef.current = null;
      }
    };
  }, []);

  const alternarPantallaCompleta = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.warn('[pantalla completa] No se pudo cambiar el modo:', error);
    }
  };

  const estado = error ? 'error' : cargando ? 'cargando' : esDemo ? 'demo' : 'vivo';

  return (
    <main className="tablero-resultados flex flex-col text-cacao">
      <div className="tablero-fondo" aria-hidden="true" />
      <div className="marco-proyeccion" aria-hidden="true" />

      {/* Decoraciones tenues de fondo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Estrella className="absolute left-[3%] top-[14%] hidden h-6 w-6 rotate-12 animate-brillar text-dorado/45 xl:block" />
        <Destello className="absolute right-[3%] top-[20%] hidden h-7 w-7 animate-brillar text-nina-300/60 [animation-delay:-1s] xl:block" />
        <Patita className="absolute bottom-[6%] left-[2.2%] hidden h-8 w-8 rotate-[-22deg] text-dorado/25 xl:block" />
        <Patita className="absolute right-[2.2%] top-[38%] hidden h-8 w-8 rotate-[24deg] text-nina-300/35 xl:block" />
        <Destello className="absolute bottom-[8%] right-[3%] hidden h-6 w-6 text-nino-300/50 xl:block" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex min-h-0 w-full flex-1 flex-col px-3.5 pb-4 pt-5 sm:px-6 sm:pb-6 sm:pt-6 lg:px-[clamp(1.6rem,3vw,3.25rem)] lg:pb-[clamp(1rem,2vh,1.65rem)] lg:pt-[clamp(1.1rem,2.4vh,1.9rem)]"
      >
        {/* Encabezado y controles */}
        <header className="flex shrink-0 flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
          <div className="flex items-center justify-center gap-3 sm:gap-4 lg:justify-start">
            <div className="hidden shrink-0 items-end sm:flex">
              <Osito
                variante="nino"
                conFondo
                className="h-12 w-12 -rotate-6 drop-shadow-sm lg:h-[clamp(3rem,5.4vh,4.35rem)] lg:w-[clamp(3rem,5.4vh,4.35rem)]"
              />
              <Osito
                variante="nina"
                conFondo
                className="-ml-1.5 h-12 w-12 rotate-6 drop-shadow-sm lg:h-[clamp(3rem,5.4vh,4.35rem)] lg:w-[clamp(3rem,5.4vh,4.35rem)]"
              />
            </div>
            <div className="min-w-0 text-center lg:text-left">
              <p className="font-script text-2xl leading-none text-dorado-oscuro lg:text-[clamp(1.65rem,2.4vw,2.65rem)]">
                Nuestra dulce espera
              </p>
              <h1
                style={{ lineHeight: 1 }}
                className="resultado-titulo sombra-titulo mt-1 whitespace-nowrap font-display text-[1.95rem] font-black leading-none tracking-[-0.03em] sm:text-4xl lg:text-[clamp(2.2rem,3.6vw,3.9rem)]"
              >
                <span className="bg-gradient-to-r from-nino-500 via-dorado to-nina-400 bg-clip-text text-transparent">
                  {evento.titulo}
                </span>
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-end">
            {/* Indicador de conexión */}
            <span
              title={
                estado === 'demo'
                  ? 'Firebase no está configurado: los votos se guardan solo en este navegador.'
                  : undefined
              }
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em]',
                estado === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-600'
                  : estado === 'demo'
                    ? 'border-dorado-suave/70 bg-dorado-claro/75 text-dorado-oscuro'
                    : estado === 'cargando'
                      ? 'border-dorado-suave/60 bg-white/75 text-cacao-suave'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-700',
              )}
            >
              {estado === 'cargando' ? (
                <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
              ) : estado === 'error' ? (
                <AlertCircle className="h-3.5 w-3.5" />
              ) : estado === 'demo' ? (
                <span className="h-2 w-2 rounded-full bg-dorado" />
              ) : (
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
              )}
              {estado === 'error'
                ? 'Sin conexión'
                : estado === 'demo'
                  ? 'Modo demo'
                  : estado === 'cargando'
                    ? 'Conectando'
                    : 'En vivo'}
            </span>

            {!modoPresentacion && (
              <BotonControl
                onClick={() => setNombresVisibles((valor) => !valor)}
                icono={
                  nombresVisibles ? (
                    <EyeOff className="h-4 w-4 text-dorado-oscuro" />
                  ) : (
                    <Eye className="h-4 w-4 text-dorado-oscuro" />
                  )
                }
                etiqueta={nombresVisibles ? 'Ocultar nombres' : 'Mostrar nombres'}
                ariaLabel={
                  nombresVisibles
                    ? 'Ocultar los nombres de los invitados'
                    : 'Mostrar los nombres de los invitados'
                }
              />
            )}

            <BotonControl
              onClick={() => setModoPresentacion((valor) => !valor)}
              icono={
                modoPresentacion ? (
                  <Minimize2 className="h-4 w-4 text-dorado-oscuro" />
                ) : (
                  <Maximize2 className="h-4 w-4 text-dorado-oscuro" />
                )
              }
              etiqueta={modoPresentacion ? 'Salir de presentación' : 'Modo presentación'}
              ariaLabel={
                modoPresentacion
                  ? 'Salir del modo presentación y volver a las listas'
                  : 'Activar modo presentación: solo la gráfica gigante'
              }
              activo={modoPresentacion}
            />

            {/* Revelación final: botones discretos, solo se activan al pulsarlos */}
            <button
              type="button"
              onClick={() => iniciarRevelacion('nino')}
              title="Lanzar la revelación azul: ¡Es un Niño! 💙"
              className="inline-flex items-center gap-1.5 rounded-full border border-nino-200/70 bg-white/70 px-3 py-2 text-[10px] font-extrabold tracking-wide text-nino-900 shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-nino-300 hover:bg-nino-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-nino-200 sm:text-[11px] lg:px-3.5 lg:py-2.5"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-nino-400 shadow-[0_0_0_3px_rgba(125,211,252,0.35)]"
              />
              Revelar Azul 💙
            </button>

            <button
              type="button"
              onClick={() => iniciarRevelacion('nina')}
              title="Lanzar la revelación rosa: ¡Es una Niña! 💗"
              className="inline-flex items-center gap-1.5 rounded-full border border-nina-200/70 bg-white/70 px-3 py-2 text-[10px] font-extrabold tracking-wide text-nina-900 shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-nina-300 hover:bg-nina-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-nina-200 sm:text-[11px] lg:px-3.5 lg:py-2.5"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-nina-400 shadow-[0_0_0_3px_rgba(249,168,212,0.4)]"
              />
              Revelar Rosa 💗
            </button>

            <BotonControl
              onClick={alternarPantallaCompleta}
              icono={
                pantallaCompleta ? (
                  <Shrink className="h-4 w-4 text-dorado-oscuro" />
                ) : (
                  <Expand className="h-4 w-4 text-dorado-oscuro" />
                )
              }
              etiqueta={pantallaCompleta ? 'Salir' : 'Pantalla completa'}
              ariaLabel={
                pantallaCompleta ? 'Salir de pantalla completa' : 'Ver el tablero en pantalla completa'
              }
              soloIcono
              activo={pantallaCompleta}
            />
          </div>
        </header>

        {/* Error de conexión / permisos de Firestore */}
        <AnimatePresence>
          {error && (
            <motion.div
              role="alert"
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              className="relative z-10 flex shrink-0 items-start gap-2 overflow-hidden rounded-2xl border border-rose-200 bg-rose-50/95 px-4 py-2.5 text-xs font-semibold text-rose-700 sm:text-sm"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contenido principal */}
        <AnimatePresence mode="wait" initial={false}>
          {modoPresentacion ? (
            <motion.div
              key="presentacion"
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mt-4 flex min-h-0 flex-1 flex-col lg:mt-3"
            >
              <GraficaVotos
                nino={nino.length}
                nina={nina.length}
                total={total}
                porcentajeNino={porcentajeNino}
                porcentajeNina={porcentajeNina}
                cargando={cargando}
                modoPresentacion
              />
            </motion.div>
          ) : (
            <motion.div
              key="tablero"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'relative z-10 mt-4 grid min-h-0 flex-1 grid-cols-1 gap-3.5 sm:gap-4 lg:mt-[clamp(0.65rem,1.5vh,1.15rem)] lg:gap-[clamp(0.7rem,1.25vw,1.3rem)]',
                nombresVisibles
                  ? 'lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]'
                  : 'lg:grid-cols-[minmax(0,1fr)_minmax(250px,0.37fr)]',
              )}
            >
              <div className="flex min-h-0 min-w-0 flex-col">
                <GraficaVotos
                  nino={nino.length}
                  nina={nina.length}
                  total={total}
                  porcentajeNino={porcentajeNino}
                  porcentajeNina={porcentajeNina}
                  cargando={cargando}
                  modoPresentacion={false}
                />
              </div>

              {nombresVisibles ? (
                <aside className="flex min-h-0 min-w-0 flex-col gap-3 lg:gap-[clamp(0.6rem,1.25vh,0.95rem)]">
                  <PanelQr variante="horizontal" />
                  <div className="grid min-h-0 flex-1 grid-cols-2 gap-2.5 sm:gap-3 lg:gap-[clamp(0.6rem,1vw,0.95rem)]">
                    <ListaEquipo
                      equipo={EQUIPOS.nino}
                      votos={nino}
                      cargando={cargando}
                      className="h-full"
                    />
                    <ListaEquipo
                      equipo={EQUIPOS.nina}
                      votos={nina}
                      cargando={cargando}
                      className="h-full"
                    />
                  </div>
                </aside>
              ) : (
                <aside className="flex min-h-0 min-w-0 flex-col">
                  <PanelQr variante="destacada" />
                </aside>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Anuncio gigante de la Revelación Final (por encima de todo el tablero) */}
      <AnimatePresence>
        {revelacion && (
          <RevelacionOverlay
            key={revelacion}
            eleccion={revelacion}
            onCerrar={cerrarRevelacion}
            onMasConfeti={lanzarMasConfeti}
            onRevelar={iniciarRevelacion}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
