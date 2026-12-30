/**
 * Genera public/apple-touch-icon.png (180×180) a partir del mismo osito del favicon.
 * Uso: npm run icons
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.resolve(__dirname, '..');

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="fondo" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="48%" stop-color="#FFF9F0"/>
      <stop offset="100%" stop-color="#FCE7F3"/>
    </linearGradient>
    <linearGradient id="cabeza" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#7DD3FC"/>
      <stop offset="50%" stop-color="#BAE6FD"/>
      <stop offset="50%" stop-color="#FBCFE8"/>
      <stop offset="100%" stop-color="#F9A8D4"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" fill="url(#fondo)"/>
  <circle cx="32" cy="32" r="28" fill="none" stroke="#D4AF37" stroke-opacity=".45" stroke-width="1.2"/>
  <circle cx="16" cy="17" r="9" fill="#7DD3FC"/>
  <circle cx="48" cy="17" r="9" fill="#F9A8D4"/>
  <circle cx="16" cy="17" r="4.6" fill="#E0F2FE"/>
  <circle cx="48" cy="17" r="4.6" fill="#FCE7F3"/>
  <ellipse cx="32" cy="33" rx="21" ry="19" fill="url(#cabeza)"/>
  <ellipse cx="32" cy="40" rx="12" ry="9" fill="#FFFDF9"/>
  <ellipse cx="15.5" cy="38" rx="4.2" ry="2.4" fill="#FB7185" opacity=".5"/>
  <ellipse cx="48.5" cy="38" rx="4.2" ry="2.4" fill="#FB7185" opacity=".5"/>
  <circle cx="23" cy="32" r="2.8" fill="#4A3728"/>
  <circle cx="41" cy="32" r="2.8" fill="#4A3728"/>
  <circle cx="22" cy="31" r=".9" fill="#FFFFFF"/>
  <circle cx="40" cy="31" r=".9" fill="#FFFFFF"/>
  <path d="M32 37 C34 37 35.7 38.2 35.7 40 C35.7 42 33.8 43.2 32 43.2 C30.2 43.2 28.3 42 28.3 40 C28.3 38.2 30 37 32 37 Z" fill="#5B4636"/>
  <path d="M32 43.2 V45.2 M32 45.2 C30.4 47.4 27.5 47 26.6 45 M32 45.2 C33.6 47.4 36.5 47 37.4 45" fill="none" stroke="#5B4636" stroke-width="1.25" stroke-linecap="round"/>
  <path d="M36 12 C33 4 44 2 46 7 C48 5 52 7 51 11 C50 15 44 15 41 14 Z" fill="#F472B6" stroke="#FFFFFF" stroke-width=".8"/>
  <circle cx="43.5" cy="10.5" r="2.3" fill="#F6D77A" stroke="#D4AF37" stroke-width=".6"/>
</svg>`;

const salida = path.join(raiz, 'public', 'apple-touch-icon.png');
fs.mkdirSync(path.dirname(salida), { recursive: true });
await sharp(Buffer.from(svg)).resize(180, 180).png().toFile(salida);
console.log(`✓ Icono generado en ${path.relative(raiz, salida)}`);
