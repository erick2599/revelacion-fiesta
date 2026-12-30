import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './config/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        crema: '#FDFBF7',
        marfil: '#FFF9F0',
        dorado: {
          DEFAULT: '#D4AF37',
          suave: '#E8D3A2',
          claro: '#F7EEDB',
          oscuro: '#8A6A16',
        },
        nino: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#60A5FA',
          600: '#3B82F6',
          700: '#2563EB',
          900: '#1E3A5F',
        },
        nina: {
          50: '#FFF5FA',
          100: '#FCE7F3',
          200: '#FBCFE8',
          300: '#F9A8D4',
          400: '#F472B6',
          500: '#EC4899',
          600: '#DB2777',
          700: '#BE185D',
          900: '#701A45',
        },
        cacao: {
          DEFAULT: '#5B4636',
          suave: '#8B6F5C',
          claro: '#B9A394',
        },
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        script: ['var(--font-great-vibes)', 'cursive'],
      },
      boxShadow: {
        suave: '0 18px 50px -22px rgba(91, 70, 54, 0.22)',
        tarjeta: '0 24px 70px -30px rgba(91, 70, 54, 0.28), 0 4px 18px -8px rgba(212, 175, 55, 0.18)',
        'brillo-nino': '0 0 0 3px rgba(125, 211, 252, 0.55), 0 24px 55px -18px rgba(56, 189, 248, 0.55)',
        'brillo-nina': '0 0 0 3px rgba(249, 168, 212, 0.6), 0 24px 55px -18px rgba(244, 114, 182, 0.5)',
        'brillo-dorado': '0 12px 30px -10px rgba(212, 175, 55, 0.55)',
      },
      keyframes: {
        flotar: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1.2deg)' },
        },
        flotarLento: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        brillar: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(0.9)' },
          '50%': { opacity: '1', transform: 'scale(1.12)' },
        },
        latido: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.06)' },
        },
        'brillo-pasada': {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '100%': { transform: 'translateX(220%) skewX(-18deg)' },
        },
        ecualizador: {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'girar-suave': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        flotar: 'flotar 6s ease-in-out infinite',
        'flotar-lento': 'flotarLento 4.5s ease-in-out infinite',
        brillar: 'brillar 2.4s ease-in-out infinite',
        latido: 'latido 1.6s ease-in-out infinite',
        'brillo-pasada': 'brillo-pasada 3.8s ease-in-out infinite',
        ecualizador: 'ecualizador 0.9s ease-in-out infinite',
        'girar-suave': 'girar-suave 26s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
