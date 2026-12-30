import { evento, fechaEventoMs, tituloEvento } from '@/config/evento';

interface FechaLocal {
  anio: number;
  mes: number;
  dia: number;
  hora: number;
  minuto: number;
  segundo: number;
}

/**
 * Extrae los componentes de "reloj de pared" de una fecha ISO local
 * (AAAA-MM-DDTHH:MM:SS) sin convertirla de zona horaria.
 */
function parsearFechaLocal(fechaISO: string): FechaLocal {
  const coincidencia = fechaISO.match(
    /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?/,
  );

  if (!coincidencia) {
    const ahora = new Date();
    return {
      anio: ahora.getFullYear(),
      mes: ahora.getMonth() + 1,
      dia: ahora.getDate(),
      hora: 16,
      minuto: 0,
      segundo: 0,
    };
  }

  return {
    anio: Number(coincidencia[1]),
    mes: Number(coincidencia[2]),
    dia: Number(coincidencia[3]),
    hora: Number(coincidencia[4] ?? 16),
    minuto: Number(coincidencia[5] ?? 0),
    segundo: Number(coincidencia[6] ?? 0),
  };
}

/**
 * Formato compacto de Google Calendar (YYYYMMDDTHHmmss).
 * Se usa junto con el parámetro `ctz` para indicar la zona horaria del evento.
 */
function aFormatoGoogleCalendar(fecha: Date): string {
  return fecha.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, '');
}

export interface TiempoRestante {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
  /** true cuando la fecha del evento ya llegó o pasó. */
  llego: boolean;
  /** Diferencia total en milisegundos (0 si ya llegó). */
  totalMs: number;
}

export function calcularTiempoRestante(objetivoMs: number, ahoraMs: number): TiempoRestante {
  const diferencia = objetivoMs - ahoraMs;
  if (diferencia <= 0) {
    return { dias: 0, horas: 0, minutos: 0, segundos: 0, llego: true, totalMs: 0 };
  }

  const segundosTotales = Math.floor(diferencia / 1000);
  const dias = Math.floor(segundosTotales / 86400);
  const horas = Math.floor((segundosTotales % 86400) / 3600);
  const minutos = Math.floor((segundosTotales % 3600) / 60);
  const segundos = segundosTotales % 60;

  return { dias, horas, minutos, segundos, llego: false, totalMs: diferencia };
}

/**
 * Enlace para agregar el evento a Google Calendar.
 * Usa los componentes locales de `fechaISO` + `zonaHoraria`, así la hora
 * es siempre la misma sin importar la zona horaria del servidor que compila.
 */
export function construirUrlGoogleCalendar(): string {
  const inicio = parsearFechaLocal(evento.fechaISO);

  // Date.UTC se usa solo como aritmética de calendario ("reloj de pared").
  const inicioReloj = new Date(
    Date.UTC(inicio.anio, inicio.mes - 1, inicio.dia, inicio.hora, inicio.minuto, inicio.segundo),
  );
  const finReloj = new Date(inicioReloj.getTime() + evento.duracionHoras * 60 * 60 * 1000);

  const ubicacion = [evento.nombreLugar, evento.direccionLugar, evento.ciudadLugar]
    .map((parte) => parte.trim())
    .filter(Boolean)
    .join(', ');

  const parametros = new URLSearchParams({
    action: 'TEMPLATE',
    text: tituloEvento,
    dates: `${aFormatoGoogleCalendar(inicioReloj)}/${aFormatoGoogleCalendar(finReloj)}`,
    details: [
      evento.frase,
      '',
      `Código de vestimenta: ${evento.dressCode}`,
      '¡Te esperamos para descubrir juntos este dulce secreto!',
    ].join('\n'),
    location: ubicacion,
    ctz: evento.zonaHoraria,
  });

  return `https://calendar.google.com/calendar/render?${parametros.toString()}`;
}

/** true si la fecha del evento ya pasó (útil para textos especiales). */
export function eventoYaOcurrio(ahoraMs: number = Date.now()): boolean {
  return ahoraMs >= fechaEventoMs + 1000 * 60 * 60 * 5;
}

/** Fecha y hora legible para el pase de invitado. */
export function fechaLegibleVoto(fecha: Date | null): string {
  if (!fecha) return '';
  return new Intl.DateTimeFormat('es', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(fecha);
}
