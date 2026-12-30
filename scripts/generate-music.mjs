/**
 * Genera public/musica.mp3: una nana instrumental original de caja de música
 * (≈54 s, en bucle) compuesta y sintetizada desde cero para esta invitación.
 *
 * Uso: npm run musica
 * Requiere: lamejs (devDependency).
 */
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.resolve(__dirname, '..');
const salida = path.join(raiz, 'public', 'musica.mp3');

const SR = 44100;
const BPM = 76;
const BEAT = 60 / BPM;
const BAR = BEAT * 4;
const SLOT = BEAT / 2; // corcheas
const COMPASES = 16;
const TAIL = 3.6;
const DURACION = COMPASES * BAR + TAIL;
const N = Math.ceil(DURACION * SR);

const L = new Float32Array(N);
const R = new Float32Array(N);

const midiAFreq = (midi) => 440 * 2 ** ((midi - 69) / 12);

/* ── Voces ───────────────────────────────────────────────────────── */

/** Caja de música: seno fundamental + parciales brillantes que decaen rápido. */
function agregarCaja(startSec, midi, ganancia, pan = 0.5, decaimiento = 0.82) {
  const inicio = Math.floor(startSec * SR);
  const freq = midiAFreq(midi);
  const dur = Math.min(3.2, TAIL + 2);
  const fin = Math.min(N, inicio + Math.floor(dur * SR));
  const gananciaL = Math.cos((pan * Math.PI) / 2) * ganancia;
  const gananciaR = Math.sin((pan * Math.PI) / 2) * ganancia;
  const fase2 = 0.3;
  const desv = 1.0016;
  const w = (2 * Math.PI * freq) / SR;

  for (let i = inicio; i < fin; i++) {
    const t = (i - inicio) / SR;
    const ataque = 1 - Math.exp(-t / 0.004);
    const env = ataque * Math.exp(-t / decaimiento);
    const fase = t * w;
    // Fundamental + octava + tercera parcial ligeramente inarmónica
    const brillo = Math.exp(-t / 0.2);
    const tono =
      Math.sin(fase) * 0.66 +
      Math.sin(fase * desv + fase2) * 0.24 +
      Math.sin(fase * 2 + 0.1) * 0.2 * brillo +
      Math.sin(fase * 3.01) * 0.085 * brillo +
      Math.sin(fase * 5.42) * 0.025 * Math.exp(-t / 0.09);
    const muestra = tono * env;
    L[i] += muestra * gananciaL;
    R[i] += muestra * gananciaR;
  }
}

/** Colchón armónico muy suave (pad) con ataque y liberación lentos. */
function agregarPad(startSec, midis, duracionSec, ganancia) {
  const inicio = Math.floor(startSec * SR);
  const ataque = 0.95;
  const liberacion = 2.1;
  const fin = Math.min(N, inicio + Math.floor((duracionSec + liberacion) * SR));

  midis.forEach((midi, indice) => {
    const freq = midiAFreq(midi);
    const wL = (2 * Math.PI * freq * 0.9988) / SR;
    const wR = (2 * Math.PI * freq * 1.0012) / SR;
    const reparto = midis.length > 1 ? indice / (midis.length - 1) : 0.5;
    const panL = 0.5 + (0.5 - reparto) * 0.5;
    const panR = 0.5 + (reparto - 0.5) * 0.5;

    for (let i = inicio; i < fin; i++) {
      const t = (i - inicio) / SR;
      let env;
      if (t < ataque) {
        env = 0.5 - 0.5 * Math.cos((Math.PI * t) / ataque);
      } else if (t < duracionSec) {
        env = 1;
      } else {
        const x = Math.min(1, (t - duracionSec) / liberacion);
        env = 0.5 + 0.5 * Math.cos(Math.PI * x);
      }
      // Respiración lenta y cálida
      const respiracion = 0.86 + 0.14 * Math.sin(t * 0.9 + indice * 0.8);
      const muestraL = Math.sin(wL * (i - inicio)) * env * respiracion * ganancia * panL;
      const muestraR = Math.sin(wR * (i - inicio)) * env * respiracion * ganancia * panR;
      L[i] += muestraL;
      R[i] += muestraR;
    }
  });
}

/** Bajo cálido y redondo. */
function agregarBajo(startSec, midi, ganancia) {
  const inicio = Math.floor(startSec * SR);
  const freq = midiAFreq(midi);
  const dur = 3.0;
  const fin = Math.min(N, inicio + Math.floor(dur * SR));
  const w = (2 * Math.PI * freq) / SR;
  for (let i = inicio; i < fin; i++) {
    const t = (i - inicio) / SR;
    const env = (1 - Math.exp(-t / 0.1)) * Math.exp(-t / 0.95);
    const m = (Math.sin(w * (i - inicio)) + 0.16 * Math.sin(2 * w * (i - inicio))) * env * ganancia;
    L[i] += m;
    R[i] += m;
  }
}

/* ── Composición ─────────────────────────────────────────────────── */

// Acordes: [notas del pad, nota de bajo]
const ACORDES = {
  Cmaj7: [[48, 55, 64, 67, 71], 36],
  Am7: [[45, 52, 60, 64, 67], 33],
  Fmaj7: [[41, 48, 57, 60, 64], 29],
  G6: [[43, 50, 59, 62, 64], 31],
  Em7: [[40, 47, 55, 59, 62], 28],
  Dm7: [[38, 45, 53, 57, 60], 26],
  Cadd9: [[36, 43, 52, 55, 60, 62], 24],
};

// Progresión de 16 compases (nana dulce en Do mayor)
const PROGRESION = [
  'Cmaj7',
  'Am7',
  'Fmaj7',
  'G6',
  'Em7',
  'Am7',
  'Dm7',
  'G6',
  'Fmaj7',
  'Cmaj7',
  'Dm7',
  'G6',
  'Am7',
  'Fmaj7',
  'G6',
  'Cadd9',
];

// Melodía: 8 corcheas por compás (null = silencio)
const MELODIA = [
  [79, 76, 79, 84, 83, 79, 76, 74], // Cmaj7
  [76, 72, 76, 81, 79, 76, 72, 71], // Am7
  [69, 72, 76, 77, 76, 72, 69, 67], // Fmaj7
  [71, 74, 79, 81, 79, 76, 74, 71], // G6
  [76, 79, 83, 86, 83, 79, 76, 74], // Em7
  [72, 76, 81, 84, 83, 81, 79, 76], // Am7
  [74, 77, 81, 84, 81, 77, 74, 72], // Dm7
  [71, 74, 79, 83, 81, 79, 74, null], // G6
  [69, 72, 77, 81, 79, 77, 76, 72], // Fmaj7
  [76, 79, 84, 88, 86, 84, 79, 76], // Cmaj7
  [74, 77, 81, 86, 84, 81, 77, 74], // Dm7
  [79, 83, 86, 83, 81, 79, 76, 74], // G6
  [72, 76, 81, 84, 83, 81, 76, 72], // Am7
  [69, 72, 76, 77, 81, 79, 77, 76], // Fmaj7
  [74, 79, 83, 86, 84, 83, 79, 74], // G6
  [72, 76, 79, 83, 86, 84, null, null], // Cadd9 (resolución)
];

// Notas de acompañamiento (una por compás, grave y suave)
const CONTRACANTO = [
  60, 57, 53, 55, 52, 57, 53, 55, 53, 60, 53, 55, 57, 53, 55, 60,
];

for (let compas = 0; compas < COMPASES; compas++) {
  const inicioCompas = compas * BAR;
  const nombreAcorde = PROGRESION[compas];
  const [notasPad, notaBajo] = ACORDES[nombreAcorde];

  // Pad y bajo
  agregarPad(inicioCompas, notasPad, BAR + 0.25, compas === COMPASES - 1 ? 0.03 : 0.026);
  agregarBajo(inicioCompas, notaBajo, 0.105);

  // Melodía de caja de música con leve paneo alternado y eco
  const melodia = MELODIA[compas];
  for (let paso = 0; paso < melodia.length; paso++) {
    const midi = melodia[paso];
    if (midi === null) continue;

    const tiempo = inicioCompas + paso * SLOT;
    const esTiempoFuerte = paso % 4 === 0;
    const esUltimoCompas = compas === COMPASES - 1;
    const ganancia = (esTiempoFuerte ? 0.2 : 0.155) * (esUltimoCompas ? 0.92 : 1);
    const pan = paso % 2 === 0 ? 0.42 : 0.58;
    const decaimiento = 1.0 - Math.min(0.25, (midi - 69) * 0.006);

    agregarCaja(tiempo, midi, ganancia, pan, decaimiento);

    // Eco suave tipo caja de música
    agregarCaja(tiempo + SLOT * 0.75, midi, ganancia * 0.2, 1 - pan, decaimiento * 0.9);
    if (esTiempoFuerte) {
      agregarCaja(tiempo + SLOT * 1.5, midi, ganancia * 0.08, pan, decaimiento * 0.8);
    }
  }

  // Contracanto cálido una octava abajo
  agregarCaja(inicioCompas, CONTRACANTO[compas], 0.055, 0.5, 1.6);

  // Destellos ocasionales muy suaves
  if (compas % 4 === 2) {
    agregarCaja(inicioCompas + BEAT * 2.5, 91, 0.032, 0.68, 1.2);
    agregarCaja(inicioCompas + BEAT * 3.25, 96, 0.022, 0.3, 1.0);
  }
  if (compas === COMPASES - 1) {
    // Pequeño destello final que invita a reiniciar el bucle
    agregarCaja(inicioCompas + BEAT * 2, 88, 0.05, 0.6, 1.8);
    agregarCaja(inicioCompas + BEAT * 3, 91, 0.038, 0.4, 1.8);
  }
}

/* ── Mezcla final: normalización y fundidos ─────────────────────── */

let pico = 0;
for (let i = 0; i < N; i++) {
  pico = Math.max(pico, Math.abs(L[i]), Math.abs(R[i]));
}
const escala = pico > 0 ? 0.86 / pico : 1;

const fadeInMuestras = Math.floor(0.65 * SR);
const fadeOutMuestras = Math.floor(2.4 * SR);

for (let i = 0; i < N; i++) {
  let factor = 1;
  if (i < fadeInMuestras) factor *= i / fadeInMuestras;
  if (i > N - fadeOutMuestras) factor *= (N - i) / fadeOutMuestras;
  // Saturación suave para redondear los picos
  L[i] = Math.tanh(L[i] * escala * factor * 1.08) * 0.93;
  R[i] = Math.tanh(R[i] * escala * factor * 1.08) * 0.93;
}

/* ── Codificación MP3 (lamejs) ───────────────────────────────────── */

// lamejs 1.2.1 tiene un bug de módulos en Node moderno; su build `lame.all.js`
// sí funciona y expone `lamejs.Mp3Encoder` al ejecutarse en un contexto aislado.
const require = createRequire(import.meta.url);
const rutaLame = require.resolve('lamejs/lame.all.js');
const contexto = vm.createContext({});
vm.runInContext(fs.readFileSync(rutaLame, 'utf8'), contexto, { filename: rutaLame });
const Mp3Encoder = contexto.lamejs?.Mp3Encoder;
if (!Mp3Encoder) {
  console.error('No se encontró Mp3Encoder en lamejs.');
  process.exit(1);
}

const kbps = 128;
const encoder = new Mp3Encoder(2, SR, kbps);
const tamBloque = 1152;
const trozos = [];

function aInt16(muestras) {
  const salida16 = new Int16Array(muestras.length);
  for (let i = 0; i < muestras.length; i++) {
    const s = Math.max(-1, Math.min(1, muestras[i]));
    salida16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return salida16;
}

const left16 = aInt16(L);
const right16 = aInt16(R);

for (let i = 0; i < left16.length; i += tamBloque) {
  const bloqueL = left16.subarray(i, i + tamBloque);
  const bloqueR = right16.subarray(i, i + tamBloque);
  const mp3buf = encoder.encodeBuffer(bloqueL, bloqueR);
  if (mp3buf.length > 0) trozos.push(Buffer.from(mp3buf));
}
const fin = encoder.flush();
if (fin.length > 0) trozos.push(Buffer.from(fin));

fs.mkdirSync(path.dirname(salida), { recursive: true });
fs.writeFileSync(salida, Buffer.concat(trozos));

const info = fs.statSync(salida);
console.log(
  `✓ Música generada en ${path.relative(raiz, salida)} · ${DURACION.toFixed(1)} s · ${(info.size / 1024).toFixed(0)} KB`,
);
