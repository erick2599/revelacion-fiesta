/**
 * ════════════════════════════════════════════════════════════════════════════
 *  CONFIGURACIÓN DEL EVENTO · Gender Reveal Ositos
 * ════════════════════════════════════════════════════════════════════════════
 *
 *  Este es el único archivo que necesitas editar para personalizar la
 *  invitación y el tablero de resultados.
 *
 *  GUÍA RÁPIDA:
 *   1. Cambia los nombres de los papás, la fecha, la hora y el lugar en el
 *      bloque "1. DATOS PRINCIPALES".
 *   2. Pega el enlace exacto de tu lugar en `googleMapsUrl`.
 *   3. Ajusta el código de vestimenta en `dressCode`.
 *   4. Si quieres cambiar los regalos de cada equipo, edita "2. DINÁMICA DE
 *      REGALOS". Los textos de la invitación están en el bloque 3.
 *
 *  Después de cambiar la fecha o los nombres, ejecuta `npm run og` para
 *  regenerar la imagen que se ve al compartir por WhatsApp.
 * ════════════════════════════════════════════════════════════════════════════
 */

/* ──────────────────────────────────────────────────────────────────────────
 *  Enlaces configurados desde .env.local (normalmente no hace falta tocarlos)
 * ────────────────────────────────────────────────────────────────────────── */

/** Álbum compartido de Google Fotos. Si no hay variable de entorno, usa este fallback. */
const googlePhotosUrl =
  process.env.NEXT_PUBLIC_GOOGLE_PHOTOS_URL?.trim() ||
  'https://photos.app.goo.gl/uWowMqkZDqLU4inV8';

const sitioUrlEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const sitioUrl = sitioUrlEnv || 'https://gender-reveal-ositos.vercel.app';

/**
 * true cuando NEXT_PUBLIC_SITE_URL tiene un valor real (no el de ejemplo).
 * El QR del tablero lo usa en localhost para apuntar al dominio público.
 */
export const sitioUrlConfigurada = Boolean(
  sitioUrlEnv && /^https?:\/\//i.test(sitioUrlEnv) && !/tu-dominio|ejemplo\./i.test(sitioUrlEnv),
);

/* ══════════════════════════════════════════════════════════════════════════
 *  EVENTO
 * ══════════════════════════════════════════════════════════════════════════ */

export const evento = {
  /* ────────────────────────────────────────────────────────────────────────
   *  1. DATOS PRINCIPALES  ←  EDITA AQUÍ
   * ──────────────────────────────────────────────────────────────────────── */

  /**
   * Nombres de los papás, tal como quieres que aparezcan en la invitación.
   * Ejemplo: "Nombre de Mamá & Nombre de Papá"
   */
  nombresPapas: 'Erick & Krissia',

  /**
   * Fecha que se muestra en la tarjeta de detalles, el pase y el pie.
   * Ejemplo: "Domingo 17 de enero de 2027"
   */
  fechaTexto: 'Domingo 17 de enero de 2027',

  /**
   * Fecha y hora de inicio para la cuenta regresiva y Google Calendar.
   * Formato: AAAA-MM-DDTHH:MM:SS con la zona horaria del evento.
   * El Salvador usa UTC-06:00. Ejemplo: "2027-01-17T15:30:00-06:00"
   */
  fechaISO: '2027-01-17T15:30:00-06:00',

  /**
   * Hora que se muestra en la invitación.
   * Ejemplo: "3:30 PM"
   */
  horaTexto: '3:30 PM',

  /**
   * Nombre del lugar donde será la fiesta.
   * Ejemplo: "Casa de padres"
   */
  nombreLugar: 'Casa de padres',

  /**
   * Dirección del lugar (OPCIONAL). Déjala vacía ("") si no quieres mostrarla.
   */
  direccionLugar: '',

  /**
   * Ciudad del lugar (OPCIONAL). Déjala vacía ("") si no quieres mostrarla.
   */
  ciudadLugar: '',

  /**
   * Enlace de Google Maps para el botón "Ver ubicación en Google Maps".
   * Pega aquí el enlace exacto de tu lugar (en Google Maps: Compartir → Copiar enlace).
   */
  googleMapsUrl: 'https://maps.app.goo.gl/jciPzR4wWhyjVJhaA',

  /**
   * Código de vestimenta que verán los invitados.
   * Ejemplo: "Ven vestido de azul o rosa según tu equipo"
   */
  dressCode: 'Ven vestido de azul o rosa según tu equipo',

  /**
   * Zona horaria del evento (El Salvador). Se usa al crear el evento en Google Calendar.
   * Ejemplos: "America/El_Salvador", "America/Bogota", "America/Mexico_City"
   */
  zonaHoraria: 'America/El_Salvador',

  /**
   * Duración aproximada del evento en horas (para Google Calendar).
   */
  duracionHoras: 4,

  /* ────────────────────────────────────────────────────────────────────────
   *  2. DINÁMICA DE REGALOS ("Misión según tu equipo")
   * ──────────────────────────────────────────────────────────────────────── */

  regalos: {
    /** Título del apartado que aparece en la tarjeta de detalles. */
    titulo: 'Dinámica de Regalos',
    /** Explicación breve que verán los invitados antes de votar. */
    descripcion:
      'Al votar descubrirás qué detallito llevar para el bebé. ¡Tu equipo tiene una misión muy especial!',
  },

  misiones: {
    nino: {
      /** Badge tierno que aparece dentro de la tarjeta de Team Niño. */
      titulo: '🧸 Misión: Traer pañales (Pampers)',
      /** Mensaje destacado que aparece en el pase al votar por Team Niño. */
      mensaje:
        '🎁 Tu misión Team Niño: Trae un paquete de pañales (Pampers) el día de la fiesta.',
    },
    nina: {
      /** Badge tierno que aparece dentro de la tarjeta de Team Niña. */
      titulo: '🎀 Misión: Traer toallitas húmedas',
      /** Mensaje destacado que aparece en el pase al votar por Team Niña. */
      mensaje:
        '🎁 Tu misión Team Niña: Trae un paquete de toallitas húmedas el día de la fiesta.',
    },
  },

  /* ────────────────────────────────────────────────────────────────────────
   *  3. TEXTOS DE LA INVITACIÓN (OPCIONAL)
   * ──────────────────────────────────────────────────────────────────────── */

  /** Título principal de la invitación y del tablero. */
  titulo: '¿Niño o Niña?',
  /** Texto pequeño superior (kicker). */
  celebracion: 'Gender Reveal',
  /** Frase emotiva debajo del título. */
  frase: '¿Será niño o será niña? Acompáñanos a descubrir este dulce secreto.',
  /** Frase que aparece en la portada del sobre cerrado. */
  mensajeSobre: 'Tenemos una sorpresa muy especial...',

  /* ────────────────────────────────────────────────────────────────────────
   *  4. ENLACES (se configuran en .env.local)
   * ──────────────────────────────────────────────────────────────────────── */

  /** Álbum compartido de Google Fotos (NEXT_PUBLIC_GOOGLE_PHOTOS_URL). */
  googlePhotosUrl,
  /** URL pública del sitio para Open Graph / WhatsApp (NEXT_PUBLIC_SITE_URL). */
  sitioUrl,
} as const;

/* ══════════════════════════════════════════════════════════════════════════
 *  VALORES DERIVADOS (no hace falta editarlos)
 * ══════════════════════════════════════════════════════════════════════════ */

/** Nombres de los papás en una sola línea: "Andrés & Valentina". */
export const nombresPadres = evento.nombresPapas;

/**
 * Título del evento para Google Calendar y metadatos para compartir:
 * "Revelación de Género — Erick & Krissia".
 */
export const tituloEvento = `Revelación de Género — ${nombresPadres}`;

/** Fecha objetivo de la cuenta regresiva en milisegundos. */
export const fechaEventoMs = new Date(evento.fechaISO).getTime();

/**
 * Fecha corta para chips, pase, sobre y pie: "20 · 02 · 2027".
 * Se calcula directamente desde `fechaISO` para que sea igual en servidor y cliente.
 */
function obtenerFechaCorta(fechaISO: string): string {
  const [fecha] = fechaISO.split('T');
  const [anio, mes, dia] = fecha.split('-');
  if (!anio || !mes || !dia) return fecha;
  return `${dia} · ${mes} · ${anio}`;
}

export const fechaCortaEvento = obtenerFechaCorta(evento.fechaISO);
