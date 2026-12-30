'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Heart,
  LoaderCircle,
  LockKeyhole,
  Sparkles,
} from 'lucide-react';
import { VoteCard } from '@/components/invitation/VoteCard';
import { VoterPass } from '@/components/invitation/VoterPass';
import { Corazon, Destello, Estrella } from '@/components/decoraciones/Decoraciones';
import { lanzarConfettiVoto } from '@/lib/confetti';
import { EQUIPOS, LISTA_EQUIPOS } from '@/lib/equipos';
import { capitalizarNombre, cn } from '@/lib/utils';
import { guardarVotoLocal, leerVotoGuardado, type VotoGuardado } from '@/lib/votoLocal';
import { mensajeErrorFirestore, registrarVoto, type Eleccion } from '@/lib/votos';

interface ErroresFormulario {
  eleccion?: string;
  nombre?: string;
  apellido?: string;
  general?: string;
}

interface CampoTextoProps {
  id: 'nombre' | 'apellido';
  etiqueta: string;
  placeholder: string;
  valor: string;
  autoComplete: string;
  error?: string;
  onCambiar: (valor: string) => void;
  onDesenfocar: () => void;
}

function CampoTexto({
  id,
  etiqueta,
  placeholder,
  valor,
  autoComplete,
  error,
  onCambiar,
  onDesenfocar,
}: CampoTextoProps) {
  return (
    <div className="text-left">
      <label
        htmlFor={`campo-${id}`}
        className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.2em] text-cacao-suave"
      >
        {etiqueta} <span className="text-nina-400">*</span>
      </label>
      <input
        id={`campo-${id}`}
        name={id}
        type="text"
        value={valor}
        onChange={(event) => onCambiar(event.target.value)}
        onBlur={onDesenfocar}
        required
        maxLength={40}
        autoComplete={autoComplete}
        autoCapitalize="words"
        spellCheck={false}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `error-${id}` : undefined}
        className={cn(
          'w-full rounded-2xl border bg-crema/60 px-4 py-3.5 text-base font-semibold text-cacao outline-none transition-all placeholder:font-medium placeholder:text-cacao-suave focus:bg-white focus:ring-4',
          error
            ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100'
            : 'border-dorado-suave/65 focus:border-dorado focus:ring-dorado-claro/70',
        )}
      />
      {error && (
        <p
          id={`error-${id}`}
          role="alert"
          className="mt-1.5 flex items-start gap-1 text-xs font-semibold text-rose-600"
        >
          <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function VotingSection() {
  const [hidratado, setHidratado] = useState(false);
  const [votoGuardado, setVotoGuardado] = useState<VotoGuardado | null>(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const [eleccion, setEleccion] = useState<Eleccion | null>(null);
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [errores, setErrores] = useState<ErroresFormulario>({});
  const [enviando, setEnviando] = useState(false);

  const seccionRef = useRef<HTMLElement>(null);
  const paseRef = useRef<HTMLDivElement>(null);
  const botonEnviarRef = useRef<HTMLButtonElement>(null);

  // Al montar, recuperamos el flag de localStorage para mostrar el pase.
  useEffect(() => {
    const guardado = leerVotoGuardado();
    if (guardado) setVotoGuardado(guardado);
    setHidratado(true);
  }, []);

  const hayPase = hidratado && votoGuardado !== null && !mostrarFormulario;

  const seleccionarEquipo = (equipo: Eleccion) => {
    setEleccion(equipo);
    setErrores((previos) => ({ ...previos, eleccion: undefined, general: undefined }));
  };

  const registrarOtroAcompanante = () => {
    setEleccion(null);
    setNombre('');
    setApellido('');
    setErrores({});
    setMostrarFormulario(true);
    window.requestAnimationFrame(() => {
      seccionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const volverAlPase = () => {
    setErrores({});
    setMostrarFormulario(false);
  };

  const enviarFormulario = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (enviando) return;

    const nombreNormalizado = capitalizarNombre(nombre);
    const apellidoNormalizado = capitalizarNombre(apellido);
    const nuevosErrores: ErroresFormulario = {};

    if (!eleccion) {
      nuevosErrores.eleccion = 'Elige tu equipo: ¿Team Niño o Team Niña?';
    }
    if (!nombreNormalizado) {
      nuevosErrores.nombre = 'Escribe tu nombre para continuar.';
    }
    if (!apellidoNormalizado) {
      nuevosErrores.apellido = 'Escribe tu apellido para continuar.';
    }

    if (Object.keys(nuevosErrores).length > 0 || !eleccion) {
      setErrores(nuevosErrores);
      return;
    }

    setNombre(nombreNormalizado);
    setApellido(apellidoNormalizado);
    setErrores({});
    setEnviando(true);

    try {
      const { voto, duplicado } = await registrarVoto({
        nombre: nombreNormalizado,
        apellido: apellidoNormalizado,
        eleccion,
      });

      // Si ya existía un voto con ese nombre y apellido, `voto` es el registro
      // original (con su elección) y `duplicado` es true. En ambos casos se
      // guarda el pase en localStorage para mostrarlo y recordarlo al recargar.
      const guardado: VotoGuardado = {
        id: voto.id,
        nombre: voto.nombre,
        apellido: voto.apellido,
        eleccion: voto.eleccion,
        createdAt: voto.createdAt?.toISOString() ?? new Date().toISOString(),
        duplicado,
      };

      guardarVotoLocal(guardado);
      setVotoGuardado(guardado);
      setMostrarFormulario(false);

      // Confeti temático desde el botón de confirmación (con el color del equipo
      // del voto registrado, que puede ser distinto si ya existía).
      const rect = botonEnviarRef.current?.getBoundingClientRect();
      const origen = rect
        ? {
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight,
          }
        : undefined;
      lanzarConfettiVoto(voto.eleccion, origen);

      // Llevamos la vista al pase (nuevo o recuperado).
      window.setTimeout(() => {
        paseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 320);
    } catch (error) {
      console.error('[votos] Error al registrar el voto:', error);
      setErrores({ general: mensajeErrorFirestore(error) });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section
      id="votacion"
      ref={seccionRef}
      className="relative scroll-mt-4 overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-16"
    >
      {/* Fondo de la sección */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#FDFBF7_0%,#FFFBF6_35%,#FDFBF7_100%)]" />
        <div className="absolute left-[-8rem] top-24 h-72 w-72 rounded-full bg-nino-100/60 blur-3xl" />
        <div className="absolute right-[-8rem] top-52 h-80 w-80 rounded-full bg-nina-100/65 blur-3xl" />
        <div className="absolute bottom-10 left-1/2 h-64 w-[34rem] -translate-x-1/2 rounded-full bg-dorado-claro/45 blur-3xl" />
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:30px_30px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Encabezado de la sección */}
        <div className="relative mx-auto max-w-2xl text-center">
          <Estrella className="absolute -left-2 top-3 hidden h-6 w-6 rotate-12 text-dorado/60 sm:block" />
          <Destello className="absolute -right-1 top-8 hidden h-7 w-7 text-nina-300 sm:block" />
          <p className="font-script text-4xl leading-none text-dorado-oscuro sm:text-5xl">
            ¡Haz tu apuesta!
          </p>
          <h2 className="mt-2 text-balance font-display text-4xl font-black leading-[1.05] tracking-tight text-cacao sm:text-5xl md:text-[3.4rem]">
            ¿De qué equipo eres?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-[15px] font-medium leading-relaxed text-cacao-suave sm:text-base">
            Elige con el corazón, escribe tu nombre y guarda tu pase oficial. Tu voto aparecerá en
            la pantalla gigante de la fiesta.
          </p>
          <div className="mt-5 flex items-center justify-center gap-2">
            <span className="h-1.5 w-8 rounded-full bg-nino-300" />
            <Corazon className="h-4 w-4 text-dorado" />
            <span className="h-1.5 w-8 rounded-full bg-nina-300" />
          </div>
        </div>

        <div className="mt-9 sm:mt-11">
          <AnimatePresence mode="wait" initial={false}>
            {!hidratado ? (
              <motion.div
                key="cargando"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                aria-busy="true"
                aria-label="Cargando sección de votación"
                className="mx-auto max-w-5xl"
              >
                <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                  <div className="h-[355px] animate-pulse rounded-[2.5rem] border-2 border-nino-100 bg-nino-50/70" />
                  <div className="h-[355px] animate-pulse rounded-[2.5rem] border-2 border-nina-100 bg-nina-50/70" />
                </div>
                <div className="mx-auto mt-6 h-44 max-w-4xl animate-pulse rounded-[2rem] border border-dorado-suave/40 bg-white/70" />
              </motion.div>
            ) : hayPase && votoGuardado ? (
              <motion.div
                key="pase"
                ref={paseRef}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.22 } }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="scroll-mt-6"
              >
                <VoterPass voto={votoGuardado} onRegistrarOtro={registrarOtroAcompanante} />
              </motion.div>
            ) : (
              <motion.div
                key="formulario"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.22 } }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-5xl"
              >
                <form onSubmit={enviarFormulario} noValidate>
                  <div
                    role="radiogroup"
                    aria-label="Elige tu equipo"
                    className="grid gap-5 sm:grid-cols-2 sm:gap-6"
                  >
                    {LISTA_EQUIPOS.map((equipo) => (
                      <VoteCard
                        key={equipo.id}
                        equipo={equipo}
                        seleccionado={eleccion === equipo.id}
                        onSelect={() => seleccionarEquipo(equipo.id)}
                      />
                    ))}
                  </div>

                  {errores.eleccion && (
                    <p
                      role="alert"
                      className="mt-4 flex items-center justify-center gap-1.5 text-center text-sm font-semibold text-rose-600"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {errores.eleccion}
                    </p>
                  )}

                  <div className="mx-auto mt-6 max-w-4xl rounded-[2rem] border border-dorado-suave/55 bg-white/85 p-5 shadow-suave backdrop-blur-sm sm:mt-7 sm:rounded-[2.25rem] sm:p-7">
                    <div className="mb-4 flex items-center justify-center gap-2 text-center">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-dorado-oscuro">
                        Tus datos para el pase
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                      <CampoTexto
                        id="nombre"
                        etiqueta="Nombre"
                        placeholder="Ej. Valentina"
                        valor={nombre}
                        autoComplete="given-name"
                        error={errores.nombre}
                        onCambiar={(valor) => {
                          setNombre(valor);
                          setErrores((previos) => ({
                            ...previos,
                            nombre: undefined,
                            general: undefined,
                          }));
                        }}
                        onDesenfocar={() => setNombre((valor) => capitalizarNombre(valor))}
                      />
                      <CampoTexto
                        id="apellido"
                        etiqueta="Apellido"
                        placeholder="Ej. Gómez"
                        valor={apellido}
                        autoComplete="family-name"
                        error={errores.apellido}
                        onCambiar={(valor) => {
                          setApellido(valor);
                          setErrores((previos) => ({
                            ...previos,
                            apellido: undefined,
                            general: undefined,
                          }));
                        }}
                        onDesenfocar={() => setApellido((valor) => capitalizarNombre(valor))}
                      />
                    </div>

                    {errores.general && (
                      <div
                        role="alert"
                        className="mt-4 flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{errores.general}</span>
                      </div>
                    )}

                    <button
                      ref={botonEnviarRef}
                      type="submit"
                      disabled={enviando}
                      className={cn(
                        'mt-5 flex w-full items-center justify-center gap-2.5 rounded-full px-5 py-4 text-sm font-extrabold tracking-wide text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-70 sm:text-base',
                        eleccion
                          ? EQUIPOS[eleccion].boton
                          : 'bg-cacao shadow-[0_14px_30px_-14px_rgba(91,70,54,0.8)] hover:-translate-y-0.5 hover:bg-[#493729] focus-visible:ring-dorado-suave',
                        !enviando && 'hover:-translate-y-0.5',
                      )}
                    >
                      {enviando ? (
                        <LoaderCircle className="h-5 w-5 animate-spin" />
                      ) : eleccion ? (
                        <Heart className="h-5 w-5 fill-current" />
                      ) : (
                        <Sparkles className="h-5 w-5" />
                      )}
                      {enviando
                        ? 'Registrando tu voto...'
                        : eleccion
                          ? `Confirmar mi voto por ${EQUIPOS[eleccion].nombre}`
                          : 'Confirmar mi voto'}
                    </button>

                    <p className="mt-3 flex items-start justify-center gap-1.5 text-center text-[11px] font-medium leading-relaxed text-cacao-suave sm:text-xs">
                      <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0 text-dorado-oscuro" />
                      Tu voto se guarda de forma segura y se muestra en la pantalla de la fiesta.
                    </p>

                    {votoGuardado && (
                      <div className="mt-4 flex justify-center border-t border-dashed border-dorado-suave/50 pt-4">
                        <button
                          type="button"
                          onClick={volverAlPase}
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-cacao-suave transition-colors hover:bg-marfil hover:text-cacao focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-dorado-claro"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          Volver a mi pase anterior
                        </button>
                      </div>
                    )}
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
