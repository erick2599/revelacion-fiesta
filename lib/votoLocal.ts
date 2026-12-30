import { esEleccion } from '@/lib/equipos';
import type { Eleccion } from '@/lib/votos';

/** Clave del flag local que recuerda el último voto registrado en este dispositivo. */
export const VOTO_STORAGE_KEY = 'gender-reveal-ositos:voto';

export interface VotoGuardado {
  id: string;
  nombre: string;
  apellido: string;
  eleccion: Eleccion;
  createdAt: string;
  /**
   * true cuando el pase corresponde a un voto que ya estaba registrado
   * (mismo nombre y apellido) y por eso no se creó un documento nuevo.
   */
  duplicado: boolean;
}

export function leerVotoGuardado(): VotoGuardado | null {
  if (typeof window === 'undefined') return null;
  try {
    const crudo = window.localStorage.getItem(VOTO_STORAGE_KEY);
    if (!crudo) return null;
    const dato: unknown = JSON.parse(crudo);
    if (!dato || typeof dato !== 'object') return null;

    const registro = dato as Record<string, unknown>;
    if (
      typeof registro.nombre !== 'string' ||
      typeof registro.apellido !== 'string' ||
      !esEleccion(registro.eleccion)
    ) {
      return null;
    }

    return {
      id: typeof registro.id === 'string' ? registro.id : '',
      nombre: registro.nombre,
      apellido: registro.apellido,
      eleccion: registro.eleccion,
      createdAt: typeof registro.createdAt === 'string' ? registro.createdAt : '',
      // Los pases guardados antes de esta validación no tienen el campo.
      duplicado: registro.duplicado === true,
    };
  } catch {
    return null;
  }
}

export function guardarVotoLocal(voto: VotoGuardado): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(VOTO_STORAGE_KEY, JSON.stringify(voto));
  } catch {
    // Sin localStorage la invitación sigue funcionando; solo no recuerda el pase.
  }
}
