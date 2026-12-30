import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  type DocumentData,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { obtenerDb } from '@/lib/firebase';

export type Eleccion = 'nino' | 'nina';

export interface Voto {
  id: string;
  nombre: string;
  apellido: string;
  eleccion: Eleccion;
  createdAt: Date | null;
}

export interface NuevoVoto {
  nombre: string;
  apellido: string;
  eleccion: Eleccion;
}

export const COLECCION_VOTOS = 'votos';

/* ──────────────────────────────────────────────────────────────
 *  Utilidades internas
 * ────────────────────────────────────────────────────────────── */

function esEleccionValida(valor: unknown): valor is Eleccion {
  return valor === 'nino' || valor === 'nina';
}

function normalizarVoto(id: string, data: DocumentData): Voto | null {
  const nombre = typeof data.nombre === 'string' ? data.nombre.trim() : '';
  const apellido = typeof data.apellido === 'string' ? data.apellido.trim() : '';
  const eleccion = data.eleccion;
  if (!nombre || !apellido || !esEleccionValida(eleccion)) return null;

  const createdAt =
    data.createdAt && typeof data.createdAt.toDate === 'function'
      ? (data.createdAt.toDate() as Date)
      : null;

  return { id, nombre, apellido, eleccion, createdAt };
}

function mapearDocumento(doc: QueryDocumentSnapshot<DocumentData>): Voto | null {
  return normalizarVoto(doc.id, doc.data());
}

function ordenarVotos(votos: Voto[]): Voto[] {
  return [...votos].sort((a, b) => {
    const tiempoA = a.createdAt?.getTime() ?? Number.MAX_SAFE_INTEGER;
    const tiempoB = b.createdAt?.getTime() ?? Number.MAX_SAFE_INTEGER;
    return tiempoA - tiempoB;
  });
}

/* ──────────────────────────────────────────────────────────────
 *  Modo demo local (solo cuando Firebase no está configurado)
 *  Permite probar la app sin credenciales. Usa localStorage y
 *  sincroniza pestañas del mismo navegador con el evento `storage`.
 * ────────────────────────────────────────────────────────────── */

const DEMO_STORAGE_KEY = 'gender-reveal-ositos:demo-votos';
const DEMO_EVENT = 'gender-reveal-ositos:demo-votos-actualizados';
let memoriaDemo: Voto[] = [];

function leerVotosDemo(): Voto[] {
  if (typeof window === 'undefined') return [];
  try {
    const crudo = window.localStorage.getItem(DEMO_STORAGE_KEY);
    if (!crudo) return memoriaDemo;
    const parsed: unknown = JSON.parse(crudo);
    if (!Array.isArray(parsed)) return [];
    const votos: Voto[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      const registro = item as Record<string, unknown>;
      if (
        typeof registro.id !== 'string' ||
        typeof registro.nombre !== 'string' ||
        typeof registro.apellido !== 'string' ||
        !esEleccionValida(registro.eleccion)
      ) {
        continue;
      }
      const fecha =
        typeof registro.createdAt === 'string' ? new Date(registro.createdAt) : null;
      votos.push({
        id: registro.id,
        nombre: registro.nombre,
        apellido: registro.apellido,
        eleccion: registro.eleccion,
        createdAt: fecha && !Number.isNaN(fecha.getTime()) ? fecha : null,
      });
    }
    return votos;
  } catch {
    return memoriaDemo;
  }
}

function guardarVotosDemo(votos: Voto[]) {
  memoriaDemo = votos;
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(votos));
  } catch {
    // Si localStorage está bloqueado, al menos se conserva en memoria.
  }
}

async function registrarVotoDemo(voto: NuevoVoto): Promise<Voto> {
  // Pequeña espera para que la UI muestre su estado de carga.
  await new Promise((resolve) => setTimeout(resolve, 450));

  const nuevo: Voto = {
    id: `demo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    nombre: voto.nombre,
    apellido: voto.apellido,
    eleccion: voto.eleccion,
    createdAt: new Date(),
  };

  guardarVotosDemo([...leerVotosDemo(), nuevo]);

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(DEMO_EVENT));
  }
  return nuevo;
}

function suscribirVotosDemo(onData: (votos: Voto[]) => void): () => void {
  if (typeof window === 'undefined') return () => undefined;

  const emitir = () => onData(ordenarVotos(leerVotosDemo()));

  // Emitimos en el siguiente tick para que el estado inicial no se actualice
  // de forma síncrona dentro del efecto de React.
  const timer = window.setTimeout(emitir, 0);

  const alCambiarStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === DEMO_STORAGE_KEY) emitir();
  };
  const alActualizarDemo = () => emitir();

  window.addEventListener('storage', alCambiarStorage);
  window.addEventListener(DEMO_EVENT, alActualizarDemo);

  return () => {
    window.clearTimeout(timer);
    window.removeEventListener('storage', alCambiarStorage);
    window.removeEventListener(DEMO_EVENT, alActualizarDemo);
  };
}

/* ──────────────────────────────────────────────────────────────
 *  API pública
 * ────────────────────────────────────────────────────────────── */

/**
 * Registra un voto en la colección `votos` de Cloud Firestore.
 * Campos: nombre, apellido, eleccion y createdAt (serverTimestamp).
 */
export async function registrarVoto(voto: NuevoVoto): Promise<Voto> {
  const db = obtenerDb();
  if (!db) return registrarVotoDemo(voto);

  const referencia = await addDoc(collection(db, COLECCION_VOTOS), {
    nombre: voto.nombre,
    apellido: voto.apellido,
    eleccion: voto.eleccion,
    createdAt: serverTimestamp(),
  });

  return {
    id: referencia.id,
    nombre: voto.nombre,
    apellido: voto.apellido,
    eleccion: voto.eleccion,
    createdAt: new Date(),
  };
}

/**
 * Escucha los votos en tiempo real con `onSnapshot`.
 * Devuelve la función para cancelar la suscripción.
 */
export function suscribirVotos(
  onData: (votos: Voto[]) => void,
  onError?: (error: Error) => void,
): () => void {
  const db = obtenerDb();
  if (!db) return suscribirVotosDemo(onData);

  const consulta = query(collection(db, COLECCION_VOTOS), orderBy('createdAt', 'asc'));

  return onSnapshot(
    consulta,
    (snapshot) => {
      const votos = snapshot.docs
        .map(mapearDocumento)
        .filter((voto): voto is Voto => voto !== null);
      onData(ordenarVotos(votos));
    },
    (error) => {
      console.error('[votos] Error en onSnapshot:', error);
      onError?.(error);
    },
  );
}

/** Devuelve un mensaje amigable para los errores más comunes de Firestore. */
export function mensajeErrorFirestore(error: unknown): string {
  const codigo =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  if (codigo.includes('permission-denied')) {
    return 'Firestore rechazó la operación. Revisa que las reglas de seguridad estén publicadas.';
  }
  if (codigo.includes('unavailable') || codigo.includes('network')) {
    return 'No hay conexión con Firestore. Revisa tu internet e inténtalo de nuevo.';
  }
  if (codigo.includes('failed-precondition')) {
    return 'Firestore necesita un índice o configuración adicional. Revisa la consola de Firebase.';
  }
  if (codigo.includes('invalid-argument')) {
    return 'Los datos enviados no son válidos. Recarga la página e inténtalo otra vez.';
  }
  return 'No pudimos guardar tu voto en este momento. Inténtalo de nuevo en unos segundos.';
}
