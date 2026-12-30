import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';

/**
 * Configuración pública de Firebase (Web App).
 * Todas las variables son NEXT_PUBLIC_* porque se usan en el navegador.
 */
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? '',
};

/** Detecta valores de ejemplo o vacíos para no intentar inicializar Firebase. */
function esValorReal(valor: string): boolean {
  const limpio = valor.trim();
  if (!limpio) return false;
  if (/^(tu-|tu_|xxx|\.\.\.)/i.test(limpio)) return false;
  if (/x{6,}/i.test(limpio) || limpio.includes('000000000000')) return false;
  return true;
}

/**
 * true cuando hay credenciales reales de Firebase.
 * Si es false, la app usa un modo demo local (localStorage) para poder
 * previsualizarse sin credenciales. En producción debes configurar Firebase.
 */
export const firebaseConfigurado =
  esValorReal(firebaseConfig.apiKey) &&
  esValorReal(firebaseConfig.projectId) &&
  esValorReal(firebaseConfig.appId);

let appFirebase: FirebaseApp | null = null;

/**
 * Devuelve la instancia de Cloud Firestore o `null` si Firebase no está configurado.
 * La inicialización es perezosa para no romper el build ni el render en servidor.
 */
export function obtenerDb(): Firestore | null {
  if (!firebaseConfigurado) return null;

  try {
    if (!appFirebase) {
      appFirebase = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    }
    return getFirestore(appFirebase);
  } catch (error) {
    console.error('[firebase] No se pudo inicializar Firestore:', error);
    return null;
  }
}
