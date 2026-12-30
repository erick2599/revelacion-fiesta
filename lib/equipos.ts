import type { Eleccion } from '@/lib/votos';

export interface EquipoInfo {
  id: Eleccion;
  nombre: string;
  nombreCorto: string;
  lema: string;
  color: string;
  colorFuerte: string;
  colorSuave: string;
  colorTinta: string;
  /** Clases reutilizables de Tailwind */
  tarjetaSeleccionada: string;
  tarjetaBase: string;
  texto: string;
  fondoSuave: string;
  borde: string;
  boton: string;
  gradiente: string;
}

export const EQUIPOS: Record<Eleccion, EquipoInfo> = {
  nino: {
    id: 'nino',
    nombre: 'Team Niño',
    nombreCorto: 'Niño',
    lema: 'Azul cielito y estrellas',
    color: '#7DD3FC',
    colorFuerte: '#38BDF8',
    colorSuave: '#E0F2FE',
    colorTinta: '#1E4E79',
    tarjetaBase:
      'border-nino-200/80 bg-gradient-to-b from-nino-50 via-white to-nino-100/70 hover:border-nino-300',
    tarjetaSeleccionada:
      'border-nino-300 bg-gradient-to-b from-nino-50 via-white to-nino-100 shadow-brillo-nino',
    texto: 'text-nino-900',
    fondoSuave: 'bg-nino-100',
    borde: 'border-nino-200',
    boton:
      'bg-gradient-to-r from-nino-400 to-nino-500 shadow-[0_14px_30px_-12px_rgba(56,189,248,0.8)] hover:from-nino-500 hover:to-nino-600 focus-visible:ring-nino-300',
    gradiente: 'from-nino-200 via-nino-100 to-white',
  },
  nina: {
    id: 'nina',
    nombre: 'Team Niña',
    nombreCorto: 'Niña',
    lema: 'Rosa algodón y destellos',
    color: '#F9A8D4',
    colorFuerte: '#F472B6',
    colorSuave: '#FCE7F3',
    colorTinta: '#8A3A63',
    tarjetaBase:
      'border-nina-200/80 bg-gradient-to-b from-nina-50 via-white to-nina-100/70 hover:border-nina-300',
    tarjetaSeleccionada:
      'border-nina-300 bg-gradient-to-b from-nina-50 via-white to-nina-100 shadow-brillo-nina',
    texto: 'text-nina-900',
    fondoSuave: 'bg-nina-100',
    borde: 'border-nina-200',
    boton:
      'bg-gradient-to-r from-nina-300 to-nina-400 shadow-[0_14px_30px_-12px_rgba(244,114,182,0.75)] hover:from-nina-400 hover:to-nina-500 focus-visible:ring-nina-300',
    gradiente: 'from-nina-200 via-nina-100 to-white',
  },
};

export const LISTA_EQUIPOS: EquipoInfo[] = [EQUIPOS.nino, EQUIPOS.nina];

export function esEleccion(valor: unknown): valor is Eleccion {
  return valor === 'nino' || valor === 'nina';
}
