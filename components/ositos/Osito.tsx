'use client';

import { useId } from 'react';
import type { Eleccion } from '@/lib/votos';
import { cn } from '@/lib/utils';

interface PaletaOsito {
  cuerpoClaro: string;
  cuerpo: string;
  cuerpoOscuro: string;
  interior: string;
  barriga: string;
  mejilla: string;
  globo: string;
  globoClaro: string;
  globoOscuro: string;
  lazo: string;
  lazoOscuro: string;
}

const PALETAS: Record<Eleccion, PaletaOsito> = {
  nino: {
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
  },
  nina: {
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
  },
};

const ESTRELLA = 'M0 -10 L2.94 -3.09 L10 -2.5 L4.7 2.2 L6.2 9.1 L0 5.5 L-6.2 9.1 L-4.7 2.2 L-10 -2.5 L-2.94 -3.09 Z';

function idSeguro(prefijo: string, idReact: string): string {
  return `${prefijo}-${idReact.replace(/[^a-zA-Z0-9]/g, '')}`;
}

interface OsitoProps {
  variante: Eleccion;
  className?: string;
  /** Muestra un halo circular pastel detrás de la carita. */
  conFondo?: boolean;
}

/** Carita de osito ideal para badges, pases y avatares. */
export function Osito({ variante, className, conFondo = false }: OsitoProps) {
  const paleta = PALETAS[variante];
  const uid = idSeguro('osito', useId());
  const idCabeza = `${uid}-cabeza`;
  const idFondo = `${uid}-fondo`;

  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={variante === 'nino' ? 'Osito azul tierno' : 'Osita rosa tierna'}
      className={cn('select-none', className)}
    >
      <defs>
        <radialGradient id={idCabeza} cx="35%" cy="25%" r="85%">
          <stop offset="0%" stopColor={paleta.cuerpoClaro} />
          <stop offset="65%" stopColor={paleta.cuerpo} />
          <stop offset="100%" stopColor={paleta.cuerpoOscuro} />
        </radialGradient>
        <radialGradient id={idFondo} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={paleta.interior} />
        </radialGradient>
      </defs>

      {conFondo && <circle cx="60" cy="60" r="58" fill={`url(#${idFondo})`} />}

      {/* Orejas */}
      <circle cx="27" cy="29" r="19" fill={paleta.cuerpo} />
      <circle cx="93" cy="29" r="19" fill={paleta.cuerpo} />
      <circle cx="27" cy="29" r="10" fill={paleta.interior} />
      <circle cx="93" cy="29" r="10" fill={paleta.interior} />

      {/* Cabeza */}
      <ellipse cx="60" cy="59" rx="45" ry="41" fill={`url(#${idCabeza})`} />

      {/* Mejillas */}
      <ellipse cx="26" cy="72" rx="9" ry="5" fill={paleta.mejilla} opacity="0.48" />
      <ellipse cx="94" cy="72" rx="9" ry="5" fill={paleta.mejilla} opacity="0.48" />

      {/* Hocico */}
      <ellipse cx="60" cy="73" rx="21" ry="16" fill="#FFFDF9" />
      <path
        d="M60 66 C63.6 66 66.5 68.4 66.5 71.2 C66.5 74.4 63.5 76.5 60 76.5 C56.5 76.5 53.5 74.4 53.5 71.2 C53.5 68.4 56.4 66 60 66 Z"
        fill="#5B4636"
      />
      <ellipse cx="58" cy="68.8" rx="1.8" ry="1" fill="#FFFFFF" opacity="0.35" />
      <path
        d="M60 76.5 V80 M60 80 C57 84 51.8 83.2 50 79.6 M60 80 C63 84 68.2 83.2 70 79.6"
        stroke="#5B4636"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Ojos */}
      <circle cx="41" cy="56" r="4.8" fill="#4A3728" />
      <circle cx="79" cy="56" r="4.8" fill="#4A3728" />
      <circle cx="39.4" cy="54.4" r="1.6" fill="#FFFFFF" />
      <circle cx="77.4" cy="54.4" r="1.6" fill="#FFFFFF" />

      {variante === 'nino' ? (
        /* Moño de corbatín */
        <g transform="translate(60 101)">
          <path
            d="M0 0 C-8 -7 -19 -8 -22 -3 C-24 3 -21 10 -14 8.5 C-8 7.5 -3 3.5 0 0 Z"
            fill={paleta.lazo}
          />
          <path
            d="M0 0 C8 -7 19 -8 22 -3 C24 3 21 10 14 8.5 C8 7.5 3 3.5 0 0 Z"
            fill={paleta.lazo}
          />
          <circle cx="0" cy="0" r="5" fill="#F6D77A" stroke="#D4AF37" strokeWidth="1.2" />
        </g>
      ) : (
        /* Moño en la orejita */
        <g transform="translate(98 18) rotate(18)">
          <path
            d="M0 0 C-7 -12 -19 -13 -21 -4 C-22 4 -11 8 0 0 Z"
            fill={paleta.lazo}
          />
          <path
            d="M0 0 C1 -14 12 -18 17 -10 C20 -3 11 4 0 0 Z"
            fill={paleta.lazo}
          />
          <path
            d="M-3 3 C-7 10 -9 14 -12 15 M3 3 C7 10 9 13 13 14"
            stroke={paleta.lazoOscuro}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="0" cy="-1" r="4.5" fill="#F6D77A" stroke="#D4AF37" strokeWidth="1.1" />
        </g>
      )}
    </svg>
  );
}

interface OsitoEscenaProps {
  variante: Eleccion;
  className?: string;
  /** Oculta los globos para usarlo como ícono compacto. */
  sinGlobos?: boolean;
}

/**
 * Ilustración completa: osito tierno con globos, estrellas y destellos.
 * Un osito azul (niño) y una osita rosa con moño (niña).
 */
export function OsitoEscena({ variante, className, sinGlobos = false }: OsitoEscenaProps) {
  const paleta = PALETAS[variante];
  const uid = idSeguro('escena', useId());
  const idCuerpo = `${uid}-cuerpo`;
  const idCabeza = `${uid}-cabeza`;
  const idBarriga = `${uid}-barriga`;
  const idGlobo = `${uid}-globo`;
  const idGloboDos = `${uid}-globo-dos`;
  const esNino = variante === 'nino';

  return (
    <svg
      viewBox="0 0 300 350"
      role="img"
      aria-label={
        esNino
          ? 'Osito azul tierno con globos y estrellas'
          : 'Osita rosa tierna con moño, globos y estrellas'
      }
      className={cn('select-none overflow-visible', className)}
    >
      <defs>
        <radialGradient id={idCabeza} cx="34%" cy="24%" r="86%">
          <stop offset="0%" stopColor={paleta.cuerpoClaro} />
          <stop offset="62%" stopColor={paleta.cuerpo} />
          <stop offset="100%" stopColor={paleta.cuerpoOscuro} />
        </radialGradient>
        <linearGradient id={idCuerpo} x1="20%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor={paleta.cuerpoClaro} />
          <stop offset="48%" stopColor={paleta.cuerpo} />
          <stop offset="100%" stopColor={paleta.cuerpoOscuro} />
        </linearGradient>
        <radialGradient id={idBarriga} cx="45%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={paleta.barriga} />
        </radialGradient>
        <radialGradient id={idGlobo} cx="32%" cy="28%" r="80%">
          <stop offset="0%" stopColor={paleta.globoClaro} />
          <stop offset="55%" stopColor={paleta.globo} />
          <stop offset="100%" stopColor={paleta.globoOscuro} />
        </radialGradient>
        <radialGradient id={idGloboDos} cx="32%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="55%" stopColor="#FBE08B" />
          <stop offset="100%" stopColor="#EEC65B" />
        </radialGradient>
      </defs>

      {/* Sombra en el piso */}
      <ellipse cx="140" cy="337" rx="80" ry="9" fill="#C9B6A6" opacity="0.28" />

      {/* Destellos y estrellas de fondo */}
      <g aria-hidden="true">
        <path d={ESTRELLA} transform="translate(62 46) scale(1.35) rotate(12)" fill="#E8D3A2" opacity="0.9" />
        <path d={ESTRELLA} transform="translate(23 104) scale(0.62) rotate(-14)" fill={paleta.cuerpoOscuro} opacity="0.55" />
        <path d={ESTRELLA} transform="translate(268 232) scale(0.8) rotate(18)" fill="#E8D3A2" opacity="0.85" />
        <path
          d="M42 62 C44.2 76 50 81.8 64 84 C50 86.2 44.2 92 42 106 C39.8 92 34 86.2 20 84 C34 81.8 39.8 76 42 62 Z"
          transform="translate(-4 130) scale(0.72)"
          fill="#F7EEDB"
          stroke="#E8D3A2"
          strokeWidth="1.4"
        />
        <circle cx="72" cy="104" r="3" fill="#D4AF37" opacity="0.6" />
        <circle cx="266" cy="268" r="3.4" fill={paleta.cuerpoOscuro} opacity="0.55" />
        <circle cx="16" cy="204" r="3" fill="#D4AF37" opacity="0.45" />
        <circle cx="279" cy="180" r="2.4" fill="#D4AF37" opacity="0.55" />
        <path d={ESTRELLA} transform="translate(232 26) scale(0.5) rotate(24)" fill="#D4AF37" opacity="0.55" />
      </g>

      {/* Globos */}
      {!sinGlobos && (
        <g aria-hidden="true">
          {/* Hilos */}
          <path
            d="M224 119 C224 166 240 214 201 258"
            fill="none"
            stroke="#B9A394"
            strokeWidth="1.9"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M263 169 C250 194 236 224 203 256"
            fill="none"
            stroke="#B9A394"
            strokeWidth="1.9"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Globo dorado pequeño */}
          <g>
            <ellipse cx="263" cy="141" rx="21" ry="27" fill={`url(#${idGloboDos})`} />
            <ellipse
              cx="255"
              cy="130"
              rx="5"
              ry="8"
              transform="rotate(-28 255 130)"
              fill="#FFFFFF"
              opacity="0.5"
            />
            <path d="M263 166 L257 174 L269 174 Z" fill="#E3B94C" />
          </g>

          {/* Globo principal */}
          <g>
            <ellipse cx="224" cy="71" rx="38" ry="46" fill={`url(#${idGlobo})`} />
            <ellipse
              cx="239"
              cy="90"
              rx="11"
              ry="16"
              transform="rotate(32 239 90)"
              fill="#FFFFFF"
              opacity="0.14"
            />
            <ellipse
              cx="210"
              cy="54"
              rx="8"
              ry="14"
              transform="rotate(-30 210 54)"
              fill="#FFFFFF"
              opacity="0.42"
            />
            <circle cx="224" cy="84" r="3" fill="#FFFFFF" opacity="0.28" />
            <path d="M224 115 L216 124 L232 124 Z" fill={paleta.globoOscuro} />
          </g>
        </g>
      )}

      {/* Cuerpo */}
      <path
        d="M140 206 C104 206 82 238 82 272 C82 300 104 316 140 316 C176 316 198 300 198 272 C198 238 176 206 140 206 Z"
        fill={`url(#${idCuerpo})`}
      />
      <ellipse cx="140" cy="273" rx="36" ry="31" fill={`url(#${idBarriga})`} opacity="0.95" />

      {/* Detalle dorado en la barriga */}
      {esNino ? (
        <path d={ESTRELLA} transform="translate(140 273) scale(0.92)" fill="#F2CF68" stroke="#D4AF37" strokeWidth="0.8" />
      ) : (
        <path
          d="M140 280 C140 280 129 273.4 129 266.6 C129 262.6 132.2 259.8 135.8 259.8 C138 259.8 139.5 260.9 140 262 C140.5 260.9 142 259.8 144.2 259.8 C147.8 259.8 151 262.6 151 266.6 C151 273.4 140 280 140 280 Z"
          fill="#F2CF68"
          stroke="#D4AF37"
          strokeWidth="0.8"
        />
      )}

      {/* Patitas */}
      <g>
        <ellipse cx="102" cy="310" rx="27" ry="16" fill={`url(#${idCuerpo})`} />
        <ellipse cx="178" cy="310" rx="27" ry="16" fill={`url(#${idCuerpo})`} />
        <ellipse cx="102" cy="312" rx="11" ry="7" fill={paleta.interior} opacity="0.92" />
        <ellipse cx="178" cy="312" rx="11" ry="7" fill={paleta.interior} opacity="0.92" />
        <circle cx="90" cy="301" r="3.4" fill={paleta.interior} opacity="0.92" />
        <circle cx="102" cy="297.5" r="3.9" fill={paleta.interior} opacity="0.92" />
        <circle cx="114" cy="301" r="3.4" fill={paleta.interior} opacity="0.92" />
        <circle cx="166" cy="301" r="3.4" fill={paleta.interior} opacity="0.92" />
        <circle cx="178" cy="297.5" r="3.9" fill={paleta.interior} opacity="0.92" />
        <circle cx="190" cy="301" r="3.4" fill={paleta.interior} opacity="0.92" />
      </g>

      {/* Brazos */}
      <g>
        <ellipse cx="91" cy="246" rx="16" ry="28" transform="rotate(24 91 246)" fill={`url(#${idCuerpo})`} />
        <ellipse cx="189" cy="246" rx="16" ry="28" transform="rotate(-24 189 246)" fill={`url(#${idCuerpo})`} />
        <ellipse cx="82" cy="266" rx="8" ry="6" transform="rotate(24 82 266)" fill={paleta.interior} opacity="0.9" />
        <ellipse cx="198" cy="266" rx="8" ry="6" transform="rotate(-24 198 266)" fill={paleta.interior} opacity="0.9" />
      </g>

      {/* Orejas */}
      <circle cx="101" cy="124" r="28" fill={`url(#${idCabeza})`} />
      <circle cx="179" cy="124" r="28" fill={`url(#${idCabeza})`} />
      <circle cx="101" cy="124" r="14" fill={paleta.interior} />
      <circle cx="179" cy="124" r="14" fill={paleta.interior} />

      {/* Cabeza */}
      <ellipse cx="140" cy="158" rx="65" ry="58" fill={`url(#${idCabeza})`} />
      <ellipse cx="115" cy="123" rx="24" ry="11" transform="rotate(-22 115 123)" fill="#FFFFFF" opacity="0.16" />

      {/* Mejillas */}
      <ellipse cx="99" cy="178" rx="11" ry="6" fill={paleta.mejilla} opacity="0.5" />
      <ellipse cx="181" cy="178" rx="11" ry="6" fill={paleta.mejilla} opacity="0.5" />

      {/* Hocico */}
      <ellipse cx="140" cy="176" rx="28" ry="21" fill="#FFFDF9" />
      <path
        d="M140 163 C145 163 148.5 166 148.5 169.5 C148.5 173.5 144.5 176 140 176 C135.5 176 131.5 173.5 131.5 169.5 C131.5 166 135 163 140 163 Z"
        fill="#5B4636"
      />
      <ellipse cx="137.6" cy="166.6" rx="2.1" ry="1.2" fill="#FFFFFF" opacity="0.32" />
      <path
        d="M140 176 V180 M140 180 C136 185 129 184.2 127 179.8 M140 180 C144 185 151 184.2 153 179.8"
        stroke="#5B4636"
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Ojos */}
      <circle cx="114" cy="154" r="6.4" fill="#4A3728" />
      <circle cx="166" cy="154" r="6.4" fill="#4A3728" />
      <circle cx="112" cy="152" r="2.1" fill="#FFFFFF" />
      <circle cx="164" cy="152" r="2.1" fill="#FFFFFF" />
      <circle cx="116.6" cy="156.6" r="1" fill="#FFFFFF" opacity="0.65" />
      <circle cx="168.6" cy="156.6" r="1" fill="#FFFFFF" opacity="0.65" />

      {/* Accesorio: corbatín (niño) o moño (niña) */}
      {esNino ? (
        <g>
          <path
            d="M140 218 C128 207 112 205 107 212 C104 221 108 232 118 230 C126 229 134 224 140 218 Z"
            fill={paleta.lazo}
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <path
            d="M140 218 C152 207 168 205 173 212 C176 221 172 232 162 230 C154 229 146 224 140 218 Z"
            fill={paleta.lazo}
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <circle cx="140" cy="218" r="7" fill="#F6D77A" stroke="#D4AF37" strokeWidth="1.5" />
        </g>
      ) : (
        <g transform="translate(102 100) rotate(-18)">
          <path
            d="M0 0 C-18 -18 -34 -12 -30 2 C-27 14 -10 12 0 0 Z"
            fill={paleta.lazo}
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <path
            d="M0 0 C6 -20 22 -22 26 -10 C28 2 12 8 0 0 Z"
            fill={paleta.lazo}
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <path
            d="M-3 3 C-8 10 -11 14 -15 16 M3 3 C8 10 11 13 16 14"
            stroke={paleta.lazoOscuro}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="0" cy="0" r="6.5" fill="#F6D77A" stroke="#D4AF37" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}
