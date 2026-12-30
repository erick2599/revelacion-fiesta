import confetti from 'canvas-confetti';
import type { Eleccion } from '@/lib/votos';

const PALETA_PASTEL = ['#7DD3FC', '#60A5FA', '#F9A8D4', '#F472B6', '#F7EEDB', '#D4AF37', '#FFFFFF'];
const PALETA_NINO = ['#7DD3FC', '#BAE6FD', '#60A5FA', '#38BDF8', '#F7EEDB', '#D4AF37', '#FFFFFF'];
const PALETA_NINA = ['#F9A8D4', '#FBCFE8', '#F472B6', '#EC4899', '#F7EEDB', '#D4AF37', '#FFFFFF'];

// Formas vectoriales (estrella, destello y corazón). Usamos paths SVG en lugar
// de texto para que siempre se tiñan con la paleta pastel y no salgan oscuras.
const PATHS_FORMAS = [
  'M12 1.8 L14.9 8.4 L22 9.1 L16.7 13.9 L18.2 21 L12 17.3 L5.8 21 L7.3 13.9 L2 9.1 L9.1 8.4 Z',
  'M12 1 C13.4 7.8 16.2 10.6 23 12 C16.2 13.4 13.4 16.2 12 23 C10.6 16.2 7.8 13.4 1 12 C7.8 10.6 10.6 7.8 12 1 Z',
  'M12 21 C12 21 3 15.2 3 8.7 C3 5.4 5.5 3 8.6 3 C10.3 3 11.4 3.8 12 4.9 C12.6 3.8 13.7 3 15.4 3 C18.5 3 21 5.4 21 8.7 C21 15.2 12 21 12 21 Z',
];

let formasEstrella: confetti.Shape[] | null = null;

function obtenerFormas(): confetti.Shape[] {
  if (formasEstrella) return formasEstrella;
  try {
    formasEstrella = PATHS_FORMAS.map((path) => confetti.shapeFromPath({ path }));
  } catch {
    formasEstrella = [];
  }
  return formasEstrella;
}

function prefiereMovimientoReducido(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface OpcionesDisparo {
  colores: string[];
  origen?: { x: number; y: number };
  angulo?: number;
  dispersion?: number;
  particulas?: number;
  velocidad?: number;
  estrellas?: boolean;
}

function disparar({
  colores,
  origen = { x: 0.5, y: 0.55 },
  angulo = 90,
  dispersion = 75,
  particulas = 70,
  velocidad = 38,
  estrellas = true,
}: OpcionesDisparo) {
  const formas = estrellas ? obtenerFormas() : [];
  void confetti({
    particleCount: particulas,
    spread: dispersion,
    angle: angulo,
    startVelocity: velocidad,
    origin: origen,
    colors: colores,
    shapes: formas.length > 0 ? [...formas, 'circle', 'square'] : ['circle', 'square'],
    scalar: 1,
    ticks: 230,
    gravity: 0.85,
    drift: 0.2,
    zIndex: 9999,
    disableForReducedMotion: true,
  });
}

/** Estallido suave de confeti y estrellitas al abrir el sobre. */
export function lanzarConfettiApertura() {
  if (typeof window === 'undefined' || prefiereMovimientoReducido()) return;

  disparar({
    colores: PALETA_PASTEL,
    origen: { x: 0.5, y: 0.52 },
    dispersion: 95,
    particulas: 95,
    velocidad: 42,
  });

  window.setTimeout(() => {
    disparar({
      colores: PALETA_NINO,
      origen: { x: 0.08, y: 0.72 },
      angulo: 58,
      dispersion: 62,
      particulas: 55,
      velocidad: 46,
    });
  }, 130);

  window.setTimeout(() => {
    disparar({
      colores: PALETA_NINA,
      origen: { x: 0.92, y: 0.72 },
      angulo: 122,
      dispersion: 62,
      particulas: 55,
      velocidad: 46,
    });
  }, 230);
}

/* ──────────────────────────────────────────────────────────────
 *  Revelación final (tablero /resultados)
 * ────────────────────────────────────────────────────────────── */

const COLORES_REVELACION_NINO = ['#60A5FA', '#3B82F6', '#93C5FD', '#FFFFFF'];
const COLORES_REVELACION_NINA = ['#F472B6', '#EC4899', '#F9A8D4', '#FFFFFF'];

/** Limpia inmediatamente todo el confeti que siga en pantalla. */
export function limpiarConfetti(): void {
  if (typeof window === 'undefined') return;
  try {
    confetti.reset();
  } catch {
    // Si canvas-confetti aún no ha creado su lienzo, no hay nada que limpiar.
  }
}

/**
 * Lanza una ráfaga continua de confeti desde ambos lados de la pantalla
 * durante `duracionMs` (5 segundos por defecto) usando la paleta del equipo:
 *  - Azul:  ['#60A5FA', '#3B82F6', '#93C5FD', '#FFFFFF']
 *  - Rosa:  ['#F472B6', '#EC4899', '#F9A8D4', '#FFFFFF']
 *
 * Devuelve una función para detener la generación de nuevas ráfagas.
 */
export function iniciarConfettiRevelacion(eleccion: Eleccion, duracionMs = 5000): () => void {
  if (typeof window === 'undefined' || prefiereMovimientoReducido()) return () => undefined;

  const colores = eleccion === 'nino' ? COLORES_REVELACION_NINO : COLORES_REVELACION_NINA;
  const formas = obtenerFormas();
  const formasConfeti: confetti.Shape[] =
    formas.length > 0 ? [...formas, 'circle', 'square'] : ['circle', 'square'];

  let activo = true;
  let intervalo: number | null = null;
  let fin: number | null = null;

  const rafagaLados = () => {
    if (!activo) return;

    // Cañón izquierdo → hacia la derecha y arriba
    void confetti({
      particleCount: 34,
      angle: 58,
      spread: 68,
      startVelocity: 58,
      origin: { x: -0.02, y: 0.76 },
      colors: colores,
      shapes: formasConfeti,
      scalar: 1.05,
      ticks: 250,
      gravity: 0.9,
      drift: 0.3,
      zIndex: 9999,
      disableForReducedMotion: true,
    });

    // Cañón derecho → hacia la izquierda y arriba
    void confetti({
      particleCount: 34,
      angle: 122,
      spread: 68,
      startVelocity: 58,
      origin: { x: 1.02, y: 0.76 },
      colors: colores,
      shapes: formasConfeti,
      scalar: 1.05,
      ticks: 250,
      gravity: 0.9,
      drift: -0.3,
      zIndex: 9999,
      disableForReducedMotion: true,
    });
  };

  // Estallido inicial generoso desde el centro + primer disparo desde los lados.
  rafagaLados();
  void confetti({
    particleCount: 90,
    spread: 110,
    startVelocity: 50,
    origin: { x: 0.5, y: 0.58 },
    colors: colores,
    shapes: formasConfeti,
    scalar: 1.05,
    ticks: 240,
    gravity: 0.85,
    zIndex: 9999,
    disableForReducedMotion: true,
  });

  intervalo = window.setInterval(rafagaLados, 240);

  fin = window.setTimeout(() => {
    activo = false;
    if (intervalo !== null) {
      window.clearInterval(intervalo);
      intervalo = null;
    }
  }, duracionMs);

  return () => {
    activo = false;
    if (intervalo !== null) {
      window.clearInterval(intervalo);
      intervalo = null;
    }
    if (fin !== null) {
      window.clearTimeout(fin);
      fin = null;
    }
  };
}

/** Explosión temática al confirmar un voto. */
export function lanzarConfettiVoto(eleccion: Eleccion, origen?: { x: number; y: number }) {
  if (typeof window === 'undefined' || prefiereMovimientoReducido()) return;
  const colores = eleccion === 'nino' ? PALETA_NINO : PALETA_NINA;

  disparar({
    colores,
    origen: origen ?? { x: 0.5, y: 0.58 },
    dispersion: 88,
    particulas: 85,
    velocidad: 40,
  });

  window.setTimeout(() => {
    disparar({
      colores,
      origen: { x: 0.1, y: 0.78 },
      angulo: 65,
      dispersion: 55,
      particulas: 40,
      velocidad: 42,
      estrellas: false,
    });
    disparar({
      colores,
      origen: { x: 0.9, y: 0.78 },
      angulo: 115,
      dispersion: 55,
      particulas: 40,
      velocidad: 42,
      estrellas: false,
    });
  }, 160);
}
