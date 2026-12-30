/**
 * Genera public/og-image.png (1200×630) a partir de config/evento.ts.
 * Usa Chrome/Edge en modo headless para renderizar HTML con las fuentes reales.
 *
 * Uso: npm run og
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.resolve(__dirname, '..');

/* ── 1. Leer datos del evento desde config/evento.ts ─────────────── */
const configTexto = fs.readFileSync(path.join(raiz, 'config', 'evento.ts'), 'utf8');

function leerTexto(clave, respaldo) {
  // Solo lee propiedades de primer nivel de `evento` (dos espacios de sangría),
  // para no confundir, por ejemplo, `titulo` del evento con `regalos.titulo`.
  const coincidencia = configTexto.match(new RegExp(`^  ${clave}:\\s*'([^']+)'`, 'm'));
  return coincidencia ? coincidencia[1] : respaldo;
}

function escaparHtml(texto) {
  return texto
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const fechaISO = leerTexto('fechaISO', '2027-01-17T15:30:00-06:00');
const [fechaParte] = fechaISO.split('T');
const [anio, mes, dia] = fechaParte.split('-');
const fechaCorta = anio && mes && dia ? `${dia} · ${mes} · ${anio}` : fechaParte;
const nombresPapas = leerTexto('nombresPapas', 'Andrés & Valentina');

function construirNombresHtml(texto) {
  const partes = texto
    .split('&')
    .map((parte) => parte.trim())
    .filter(Boolean);

  if (partes.length === 2) {
    return `<span>${escaparHtml(partes[0])}</span><span class="amp">&amp;</span><span>${escaparHtml(partes[1])}</span>`;
  }
  return `<span>${escaparHtml(texto)}</span>`;
}

const datos = {
  titulo: leerTexto('titulo', '¿Niño o Niña?'),
  celebracion: leerTexto('celebracion', 'Gender Reveal'),
  frase: leerTexto('frase', '¿Será niño o será niña? Acompáñanos a descubrir este dulce secreto.'),
  fechaCorta,
  horaTexto: leerTexto('horaTexto', '3:30 PM'),
  nombresHtml: construirNombresHtml(nombresPapas),
};

/* ── 2. Ilustración de los ositos (misma geometría que OsitoEscena) ─ */
const ESTRELLA =
  'M0 -10 L2.94 -3.09 L10 -2.5 L4.7 2.2 L6.2 9.1 L0 5.5 L-6.2 9.1 L-4.7 2.2 L-10 -2.5 L-2.94 -3.09 Z';

function ositoSvg(variante) {
  const esNino = variante === 'nino';
  const p = esNino
    ? {
        cuerpoClaro: '#BAE6FD',
        cuerpo: '#7DD3FC',
        cuerpoOscuro: '#38BDF8',
        interior: '#E0F2FE',
        barriga: '#F0F9FF',
        mejilla: '#FB9DB5',
        globo: '#60A5FA',
        globoClaro: '#93C5FD',
        globoOscuro: '#3B82F6',
        lazo: '#38BDF8',
        lazoOscuro: '#0EA5E9',
      }
    : {
        cuerpoClaro: '#FBCFE8',
        cuerpo: '#F9A8D4',
        cuerpoOscuro: '#F472B6',
        interior: '#FCE7F3',
        barriga: '#FFF1F7',
        mejilla: '#FB7185',
        globo: '#F472B6',
        globoClaro: '#F9A8D4',
        globoOscuro: '#DB2777',
        lazo: '#F472B6',
        lazoOscuro: '#DB2777',
      };

  const id = variante;
  return `
<svg viewBox="0 0 300 350" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;overflow:visible;display:block">
  <defs>
    <radialGradient id="cabeza-${id}" cx="34%" cy="24%" r="86%">
      <stop offset="0%" stop-color="${p.cuerpoClaro}"/><stop offset="62%" stop-color="${p.cuerpo}"/><stop offset="100%" stop-color="${p.cuerpoOscuro}"/>
    </radialGradient>
    <linearGradient id="cuerpo-${id}" x1="20%" y1="0%" x2="85%" y2="100%">
      <stop offset="0%" stop-color="${p.cuerpoClaro}"/><stop offset="48%" stop-color="${p.cuerpo}"/><stop offset="100%" stop-color="${p.cuerpoOscuro}"/>
    </linearGradient>
    <radialGradient id="barriga-${id}" cx="45%" cy="35%" r="75%">
      <stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="${p.barriga}"/>
    </radialGradient>
    <radialGradient id="globo-${id}" cx="32%" cy="28%" r="80%">
      <stop offset="0%" stop-color="${p.globoClaro}"/><stop offset="55%" stop-color="${p.globo}"/><stop offset="100%" stop-color="${p.globoOscuro}"/>
    </radialGradient>
    <radialGradient id="globo2-${id}" cx="32%" cy="28%" r="82%">
      <stop offset="0%" stop-color="#FFF3C4"/><stop offset="55%" stop-color="#FBE08B"/><stop offset="100%" stop-color="#EEC65B"/>
    </radialGradient>
  </defs>

  <ellipse cx="140" cy="337" rx="80" ry="9" fill="#C9B6A6" opacity="0.28"/>

  <g>
    <path d="${ESTRELLA}" transform="translate(62 46) scale(1.35) rotate(12)" fill="#E8D3A2" opacity="0.9"/>
    <path d="${ESTRELLA}" transform="translate(23 104) scale(0.62) rotate(-14)" fill="${p.cuerpoOscuro}" opacity="0.55"/>
    <path d="${ESTRELLA}" transform="translate(268 232) scale(0.8) rotate(18)" fill="#E8D3A2" opacity="0.85"/>
    <circle cx="72" cy="104" r="3" fill="#D4AF37" opacity="0.6"/>
    <circle cx="266" cy="268" r="3.4" fill="${p.cuerpoOscuro}" opacity="0.55"/>
    <circle cx="16" cy="204" r="3" fill="#D4AF37" opacity="0.45"/>
    <path d="${ESTRELLA}" transform="translate(232 26) scale(0.5) rotate(24)" fill="#D4AF37" opacity="0.55"/>
  </g>

  <g>
    <path d="M224 119 C224 166 240 214 201 258" fill="none" stroke="#B9A394" stroke-width="1.9" stroke-linecap="round" opacity="0.85"/>
    <path d="M263 169 C250 194 236 224 203 256" fill="none" stroke="#B9A394" stroke-width="1.9" stroke-linecap="round" opacity="0.85"/>
    <ellipse cx="263" cy="141" rx="21" ry="27" fill="url(#globo2-${id})"/>
    <ellipse cx="255" cy="130" rx="5" ry="8" transform="rotate(-28 255 130)" fill="#FFFFFF" opacity="0.5"/>
    <path d="M263 166 L257 174 L269 174 Z" fill="#E3B94C"/>
    <ellipse cx="224" cy="71" rx="38" ry="46" fill="url(#globo-${id})"/>
    <ellipse cx="239" cy="90" rx="11" ry="16" transform="rotate(32 239 90)" fill="#FFFFFF" opacity="0.14"/>
    <ellipse cx="210" cy="54" rx="8" ry="14" transform="rotate(-30 210 54)" fill="#FFFFFF" opacity="0.42"/>
    <circle cx="224" cy="84" r="3" fill="#FFFFFF" opacity="0.28"/>
    <path d="M224 115 L216 124 L232 124 Z" fill="${p.globoOscuro}"/>
  </g>

  <path d="M140 206 C104 206 82 238 82 272 C82 300 104 316 140 316 C176 316 198 300 198 272 C198 238 176 206 140 206 Z" fill="url(#cuerpo-${id})"/>
  <ellipse cx="140" cy="273" rx="36" ry="31" fill="url(#barriga-${id})" opacity="0.95"/>
  ${
    esNino
      ? `<path d="${ESTRELLA}" transform="translate(140 273) scale(0.92)" fill="#F2CF68" stroke="#D4AF37" stroke-width="0.8"/>`
      : `<path d="M140 280 C140 280 129 273.4 129 266.6 C129 262.6 132.2 259.8 135.8 259.8 C138 259.8 139.5 260.9 140 262 C140.5 260.9 142 259.8 144.2 259.8 C147.8 259.8 151 262.6 151 266.6 C151 273.4 140 280 140 280 Z" fill="#F2CF68" stroke="#D4AF37" stroke-width="0.8"/>`
  }

  <g>
    <ellipse cx="102" cy="310" rx="27" ry="16" fill="url(#cuerpo-${id})"/>
    <ellipse cx="178" cy="310" rx="27" ry="16" fill="url(#cuerpo-${id})"/>
    <ellipse cx="102" cy="312" rx="11" ry="7" fill="${p.interior}" opacity="0.92"/>
    <ellipse cx="178" cy="312" rx="11" ry="7" fill="${p.interior}" opacity="0.92"/>
    <circle cx="90" cy="301" r="3.4" fill="${p.interior}" opacity="0.92"/><circle cx="102" cy="297.5" r="3.9" fill="${p.interior}" opacity="0.92"/><circle cx="114" cy="301" r="3.4" fill="${p.interior}" opacity="0.92"/>
    <circle cx="166" cy="301" r="3.4" fill="${p.interior}" opacity="0.92"/><circle cx="178" cy="297.5" r="3.9" fill="${p.interior}" opacity="0.92"/><circle cx="190" cy="301" r="3.4" fill="${p.interior}" opacity="0.92"/>
  </g>

  <g>
    <ellipse cx="91" cy="246" rx="16" ry="28" transform="rotate(24 91 246)" fill="url(#cuerpo-${id})"/>
    <ellipse cx="189" cy="246" rx="16" ry="28" transform="rotate(-24 189 246)" fill="url(#cuerpo-${id})"/>
    <ellipse cx="82" cy="266" rx="8" ry="6" transform="rotate(24 82 266)" fill="${p.interior}" opacity="0.9"/>
    <ellipse cx="198" cy="266" rx="8" ry="6" transform="rotate(-24 198 266)" fill="${p.interior}" opacity="0.9"/>
  </g>

  <circle cx="101" cy="124" r="28" fill="url(#cabeza-${id})"/><circle cx="179" cy="124" r="28" fill="url(#cabeza-${id})"/>
  <circle cx="101" cy="124" r="14" fill="${p.interior}"/><circle cx="179" cy="124" r="14" fill="${p.interior}"/>
  <ellipse cx="140" cy="158" rx="65" ry="58" fill="url(#cabeza-${id})"/>
  <ellipse cx="115" cy="123" rx="24" ry="11" transform="rotate(-22 115 123)" fill="#FFFFFF" opacity="0.16"/>

  <ellipse cx="99" cy="178" rx="11" ry="6" fill="${p.mejilla}" opacity="0.5"/>
  <ellipse cx="181" cy="178" rx="11" ry="6" fill="${p.mejilla}" opacity="0.5"/>
  <ellipse cx="140" cy="176" rx="28" ry="21" fill="#FFFDF9"/>
  <path d="M140 163 C145 163 148.5 166 148.5 169.5 C148.5 173.5 144.5 176 140 176 C135.5 176 131.5 173.5 131.5 169.5 C131.5 166 135 163 140 163 Z" fill="#5B4636"/>
  <ellipse cx="137.6" cy="166.6" rx="2.1" ry="1.2" fill="#FFFFFF" opacity="0.32"/>
  <path d="M140 176 V180 M140 180 C136 185 129 184.2 127 179.8 M140 180 C144 185 151 184.2 153 179.8" stroke="#5B4636" stroke-width="2.3" stroke-linecap="round" fill="none"/>

  <circle cx="114" cy="154" r="6.4" fill="#4A3728"/><circle cx="166" cy="154" r="6.4" fill="#4A3728"/>
  <circle cx="112" cy="152" r="2.1" fill="#FFFFFF"/><circle cx="164" cy="152" r="2.1" fill="#FFFFFF"/>
  <circle cx="116.6" cy="156.6" r="1" fill="#FFFFFF" opacity="0.65"/><circle cx="168.6" cy="156.6" r="1" fill="#FFFFFF" opacity="0.65"/>

  ${
    esNino
      ? `<g>
          <path d="M140 218 C128 207 112 205 107 212 C104 221 108 232 118 230 C126 229 134 224 140 218 Z" fill="${p.lazo}" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.2"/>
          <path d="M140 218 C152 207 168 205 173 212 C176 221 172 232 162 230 C154 229 146 224 140 218 Z" fill="${p.lazo}" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.2"/>
          <circle cx="140" cy="218" r="7" fill="#F6D77A" stroke="#D4AF37" stroke-width="1.5"/>
        </g>`
      : `<g transform="translate(102 100) rotate(-18)">
          <path d="M0 0 C-18 -18 -34 -12 -30 2 C-27 14 -10 12 0 0 Z" fill="${p.lazo}" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.2"/>
          <path d="M0 0 C6 -20 22 -22 26 -10 C28 2 12 8 0 0 Z" fill="${p.lazo}" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.2"/>
          <path d="M-3 3 C-8 10 -11 14 -15 16 M3 3 C8 10 11 13 16 14" stroke="${p.lazoOscuro}" stroke-width="2.4" stroke-linecap="round" fill="none"/>
          <circle cx="0" cy="0" r="6.5" fill="#F6D77A" stroke="#D4AF37" stroke-width="1.5"/>
        </g>`
  }
</svg>`;
}

/* ── 3. HTML de la imagen ────────────────────────────────────────── */
function fuenteBase64(nombreArchivo) {
  const ruta = path.join(__dirname, 'og-fonts', nombreArchivo);
  return fs.readFileSync(ruta).toString('base64');
}

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<style>
  @font-face { font-family: 'Playfair'; src: url(data:font/ttf;base64,${fuenteBase64('PlayfairDisplay.ttf')}) format('truetype'); font-weight: 400 900; font-style: normal; }
  @font-face { font-family: 'Playfair'; src: url(data:font/ttf;base64,${fuenteBase64('PlayfairDisplay-Italic.ttf')}) format('truetype'); font-weight: 400 900; font-style: italic; }
  @font-face { font-family: 'Great Vibes'; src: url(data:font/ttf;base64,${fuenteBase64('GreatVibes-Regular.ttf')}) format('truetype'); font-weight: 400; font-style: normal; }
  @font-face { font-family: 'Jakarta'; src: url(data:font/ttf;base64,${fuenteBase64('PlusJakartaSans.ttf')}) format('truetype'); font-weight: 200 800; font-style: normal; }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body { position: relative; font-family: 'Jakarta', sans-serif; background: #FDFBF7; color: #5B4636; }

  .fondo { position: absolute; inset: 0; background:
    radial-gradient(ellipse at 6% 6%, rgba(224,242,254,.98), transparent 46%),
    radial-gradient(ellipse at 94% 6%, rgba(252,231,243,.98), transparent 46%),
    radial-gradient(ellipse at 50% 112%, rgba(247,238,219,.95), transparent 56%),
    linear-gradient(180deg, #FDFBF7, #FFFBF6); }
  .puntitos { position: absolute; inset: 0; opacity: .3;
    background-image: radial-gradient(#D4AF37 1.2px, transparent 1.2px); background-size: 27px 27px;
    -webkit-mask-image: radial-gradient(ellipse at center, black, transparent 76%); }
  .marco { position: absolute; inset: 18px; border: 1.5px solid rgba(212,175,55,.55); border-radius: 32px; }
  .marco::before { content: ''; position: absolute; inset: 6px; border: 1px solid rgba(212,175,55,.22); border-radius: 25px; }

  .nube { position: absolute; color: rgba(255,255,255,.92); }
  .nube-izq { left: -28px; top: 52px; width: 200px; filter: drop-shadow(0 10px 18px rgba(125,211,252,.28)); }
  .nube-der { right: -30px; top: 70px; width: 210px; filter: drop-shadow(0 10px 18px rgba(249,168,212,.26)); }

  .estrella { position: absolute; color: #D4AF37; opacity: .75; }
  .destello { position: absolute; opacity: .8; }

  .osito { position: absolute; bottom: 14px; width: 286px; z-index: 2; filter: drop-shadow(0 22px 24px rgba(91,70,54,.16)); }
  .osito-izq { left: -6px; }
  .osito-der { right: -6px; }

  .contenido { position: absolute; inset: 0; z-index: 5; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding-bottom: 16px; }

  .pill { display: inline-flex; align-items: center; gap: 9px; border: 1px solid rgba(232,211,162,.95); background: rgba(255,255,255,.72); border-radius: 999px; padding: 7px 20px; font-size: 13px; font-weight: 800; letter-spacing: .27em; text-transform: uppercase; color: #A8841F; box-shadow: 0 8px 22px -14px rgba(91,70,54,.35); }
  .pill svg { width: 14px; height: 14px; color: #D4AF37; }

  .script { margin-top: 6px; font-family: 'Great Vibes', cursive; font-size: 58px; line-height: 1; color: #A8841F; }
  h1 { margin-top: 2px; font-family: 'Playfair', Georgia, serif; font-weight: 900; font-size: 110px; line-height: 1.02; letter-spacing: -3.2px; white-space: nowrap;
    background: linear-gradient(90deg, #2F8FE6 0%, #38BDF8 16%, #D4AF37 52%, #F472B6 100%); -webkit-background-clip: text; background-clip: text; color: transparent; padding: 0 8px 6px; }
  .frase { margin-top: 4px; max-width: 660px; font-size: 21px; line-height: 1.5; font-weight: 500; color: #8B6F5C; text-wrap: balance; }

  .nombres { margin-top: 18px; display: flex; align-items: center; gap: 13px; font-family: 'Playfair', Georgia, serif; font-weight: 800; font-size: 31px; color: #5B4636; letter-spacing: .3px; }
  .nombres .amp { font-family: 'Great Vibes', cursive; font-weight: 400; font-size: 42px; color: #A8841F; line-height: 1; margin-top: -5px; }
  .nombres .linea { width: 34px; height: 1px; background: linear-gradient(90deg, transparent, #E8D3A2); }
  .nombres .linea.der { background: linear-gradient(90deg, #E8D3A2, transparent); }

  .fecha { margin-top: 15px; display: inline-flex; align-items: center; gap: 10px; border: 1px solid rgba(232,211,162,.9); background: rgba(255,255,255,.82); border-radius: 999px; padding: 9px 24px; font-size: 14px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #5B4636; box-shadow: 0 10px 26px -18px rgba(91,70,54,.45); }
  .fecha .punto { width: 8px; height: 8px; border-radius: 999px; background: #7DD3FC; }
  .fecha .punto.rosa { background: #F9A8D4; }
  .fecha .sep { width: 1px; height: 14px; background: #E8D3A2; }
</style>
</head>
<body>
  <div class="fondo"></div>
  <div class="puntitos"></div>
  <div class="marco"></div>

  <svg class="nube nube-izq" viewBox="0 0 180 90" aria-hidden="true"><path d="M36 76 C18 76 7 65 7 52 C7 40 17 30 30 29 C35 14 49 5 66 5 C84 5 98 15 104 30 C110 27 117 25 124 25 C143 25 158 40 158 58 C158 68 151 76 140 76 Z" fill="currentColor"/><path d="M132 64 C124 64 118 59 118 52 C118 45 124 40 131 40 C135 33 142 29 150 29 C162 29 172 39 172 52 C172 59 167 64 160 64 Z" fill="currentColor" opacity=".65"/></svg>
  <svg class="nube nube-der" viewBox="0 0 180 90" aria-hidden="true"><path d="M36 76 C18 76 7 65 7 52 C7 40 17 30 30 29 C35 14 49 5 66 5 C84 5 98 15 104 30 C110 27 117 25 124 25 C143 25 158 40 158 58 C158 68 151 76 140 76 Z" fill="currentColor"/><path d="M132 64 C124 64 118 59 118 52 C118 45 124 40 131 40 C135 33 142 29 150 29 C162 29 172 39 172 52 C172 59 167 64 160 64 Z" fill="currentColor" opacity=".65"/></svg>

  <svg class="estrella" style="left:31%;top:74px;width:24px;transform:rotate(12deg)" viewBox="-12 -12 24 24"><path d="${ESTRELLA}" fill="currentColor"/></svg>
  <svg class="destello" style="right:30%;top:82px;width:28px;color:#7DD3FC" viewBox="-16 -16 32 32"><path d="M0 -15 C2 -5 5 -2 15 0 C5 2 2 5 0 15 C-2 5 -5 2 -15 0 C-5 -2 -2 -5 0 -15 Z" fill="currentColor"/></svg>
  <svg class="estrella" style="left:25%;bottom:92px;width:18px;color:#F9A8D4;opacity:.9" viewBox="-12 -12 24 24"><path d="${ESTRELLA}" fill="currentColor"/></svg>
  <svg class="destello" style="right:25%;bottom:102px;width:20px;color:#D4AF37" viewBox="-16 -16 32 32"><path d="M0 -15 C2 -5 5 -2 15 0 C5 2 2 5 0 15 C-2 5 -5 2 -15 0 C-5 -2 -2 -5 0 -15 Z" fill="currentColor"/></svg>

  <div class="osito osito-izq">${ositoSvg('nino')}</div>
  <div class="osito osito-der">${ositoSvg('nina')}</div>

  <div class="contenido">
    <div class="pill">
      <svg viewBox="-16 -16 32 32"><path d="M0 -15 C2 -5 5 -2 15 0 C5 2 2 5 0 15 C-2 5 -5 2 -15 0 C-5 -2 -2 -5 0 -15 Z" fill="currentColor"/></svg>
      ${escaparHtml(datos.celebracion)}
      <svg viewBox="-16 -16 32 32"><path d="M0 -15 C2 -5 5 -2 15 0 C5 2 2 5 0 15 C-2 5 -5 2 -15 0 C-5 -2 -2 -5 0 -15 Z" fill="currentColor"/></svg>
    </div>
    <div class="script">Nuestra dulce espera</div>
    <h1>${escaparHtml(datos.titulo)}</h1>
    <p class="frase">${escaparHtml(datos.frase)}</p>
    <div class="nombres">
      <span class="linea"></span>
      ${datos.nombresHtml}
      <span class="linea der"></span>
    </div>
    <div class="fecha">
      <span class="punto"></span>
      <span>${escaparHtml(datos.fechaCorta)}</span>
      <span class="sep"></span>
      <span>${escaparHtml(datos.horaTexto)}</span>
      <span class="punto rosa"></span>
    </div>
  </div>
</body>
</html>`;

/* ── 4. Buscar navegador y capturar ──────────────────────────────── */
function buscarNavegador() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;

  const candidatos = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
  ];
  return candidatos.find((ruta) => fs.existsSync(ruta));
}

const navegador = buscarNavegador();
if (!navegador) {
  console.error('No se encontró Chrome ni Edge. Define CHROME_PATH y vuelve a intentarlo.');
  process.exit(1);
}

const dirTemporal = fs.mkdtempSync(path.join(os.tmpdir(), 'og-gender-reveal-'));
const htmlTemporal = path.join(dirTemporal, 'og.html');
const perfilTemporal = path.join(dirTemporal, 'perfil');
const salida = path.join(raiz, 'public', 'og-image.png');

fs.writeFileSync(htmlTemporal, html, 'utf8');
fs.mkdirSync(path.dirname(salida), { recursive: true });

execFileSync(
  navegador,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    '--virtual-time-budget=3500',
    `--user-data-dir=${perfilTemporal}`,
    `--screenshot=${salida}`,
    pathToFileURL(htmlTemporal).href,
  ],
  { stdio: 'pipe' },
);

fs.rmSync(dirTemporal, { recursive: true, force: true });

// Optimizamos el PNG (paleta de 256 colores + compresión máxima) para que
// WhatsApp lo muestre rápido sin perder calidad apreciable.
const optimizado = path.join(dirTemporal, '..', `og-opt-${Date.now()}.png`);
await sharp(salida)
  .png({ compressionLevel: 9, effort: 10, palette: true, quality: 94, dither: 0.7 })
  .toFile(optimizado);
fs.copyFileSync(optimizado, salida);
fs.rmSync(optimizado, { force: true });

const info = fs.statSync(salida);
console.log(
  `✓ Imagen Open Graph generada en ${path.relative(raiz, salida)} (${(info.size / 1024).toFixed(0)} KB)`,
);
