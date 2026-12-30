'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';
import { Osito } from '@/components/ositos/Osito';
import { EQUIPOS } from '@/lib/equipos';
import { cn } from '@/lib/utils';
import type { Eleccion } from '@/lib/votos';

interface GraficaVotosProps {
  nino: number;
  nina: number;
  total: number;
  porcentajeNino: number;
  porcentajeNina: number;
  cargando: boolean;
  /** Modo presentación: solo gráfica gigante + marcadores grandes a los lados. */
  modoPresentacion: boolean;
}

interface PanelDonutProps {
  nino: number;
  nina: number;
  total: number;
  porcentajeNino: number;
  porcentajeNina: number;
  cargando: boolean;
  gigante?: boolean;
}

function PanelDonut({
  nino,
  nina,
  total,
  porcentajeNino,
  porcentajeNina,
  cargando,
  gigante = false,
}: PanelDonutProps) {
  const hayAmbos = nino > 0 && nina > 0;
  const datos =
    total > 0
      ? [
          { name: 'Team Niño', value: nino, color: '#7DD3FC' },
          { name: 'Team Niña', value: nina, color: '#F9A8D4' },
        ]
      : [{ name: 'Sin votos', value: 1, color: '#EFE7DB' }];

  const etiqueta =
    total === 0
      ? 'Todavía no hay votos registrados.'
      : `Team Niño: ${porcentajeNino}% con ${nino} ${nino === 1 ? 'voto' : 'votos'}. Team Niña: ${porcentajeNina}% con ${nina} ${nina === 1 ? 'voto' : 'votos'}. Total: ${total} ${total === 1 ? 'voto' : 'votos'}.`;

  return (
    <div role="img" aria-label={etiqueta} className="relative h-full min-h-0 w-full">
      <div className="absolute inset-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart accessibilityLayer={false}>
            <Pie
              data={datos}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="63%"
              outerRadius="94%"
              startAngle={90}
              endAngle={-270}
              paddingAngle={hayAmbos ? 2.2 : 0}
              cornerRadius={total > 0 ? 10 : 0}
              stroke="none"
              isAnimationActive
              animationDuration={900}
              animationEasing="ease-out"
            >
              {datos.map((entrada) => (
                <Cell key={entrada.name} fill={entrada.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Sombra interior suave para dar profundidad al anillo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full [box-shadow:inset_0_0_60px_rgba(212,175,55,0.05)]"
      />

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={cn(
            'font-extrabold uppercase tracking-[0.24em] text-dorado-oscuro',
            gigante
              ? 'text-[10px] sm:text-xs lg:text-[clamp(0.68rem,1vw,0.95rem)]'
              : 'text-[9px] sm:text-[10px] lg:text-[clamp(0.58rem,0.8vw,0.78rem)]',
          )}
        >
          Votos totales
        </span>

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={total}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={cn(
              'font-display font-black leading-none tabular-nums text-cacao',
              gigante
                ? 'text-[clamp(4rem,10vh,8.5rem)]'
                : 'text-[clamp(2.7rem,6vh,4.8rem)]',
            )}
          >
            {total}
          </motion.span>
        </AnimatePresence>

        <span
          className={cn(
            'mt-1 font-semibold text-cacao-suave',
            gigante
              ? 'text-xs sm:text-sm lg:text-[clamp(0.8rem,1.05vw,1.1rem)]'
              : 'text-[10px] sm:text-[11px] lg:text-[clamp(0.66rem,0.8vw,0.86rem)]',
          )}
        >
          {cargando ? 'cargando...' : total === 1 ? 'voto registrado' : 'votos registrados'}
        </span>
      </div>
    </div>
  );
}

interface EstadisticaEquipoProps {
  eleccion: Eleccion;
  cantidad: number;
  porcentaje: number;
  gigante?: boolean;
}

function EstadisticaEquipo({ eleccion, cantidad, porcentaje, gigante = false }: EstadisticaEquipoProps) {
  const equipo = EQUIPOS[eleccion];
  const esNino = eleccion === 'nino';

  if (gigante) {
    return (
      <div
        className={cn(
          'relative flex flex-col items-center justify-center overflow-hidden rounded-[1.75rem] border px-3 py-4 text-center lg:rounded-[2.25rem] lg:px-3 lg:py-6',
          esNino
            ? 'border-nino-200/80 bg-gradient-to-b from-nino-50 via-white to-nino-100/80'
            : 'border-nina-200/80 bg-gradient-to-b from-nina-50 via-white to-nina-100/80',
        )}
      >
        <Osito
          variante={eleccion}
          conFondo
          className="h-20 w-20 drop-shadow-sm sm:h-28 sm:w-28 lg:h-[clamp(4.25rem,10vh,7.5rem)] lg:w-[clamp(4.25rem,10vh,7.5rem)]"
        />
        <p
          className={cn(
            'mt-2 font-display text-xl font-extrabold leading-tight sm:text-2xl lg:mt-3 lg:text-[clamp(1.2rem,1.9vw,2.15rem)]',
            equipo.texto,
          )}
        >
          {equipo.nombre}
        </p>
        <p
          className={cn(
            'mt-1 font-display text-[clamp(2.9rem,7vw,6.75rem)] font-black leading-none tabular-nums lg:mt-2',
            equipo.texto,
          )}
        >
          {porcentaje}%
        </p>
        <p className="mt-2 text-sm font-bold text-cacao-suave lg:text-[clamp(0.85rem,1.05vw,1.1rem)]">
          <span className="font-extrabold text-cacao">{cantidad}</span>{' '}
          {cantidad === 1 ? 'voto' : 'votos'}
        </p>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-white/60">
          <div
            className={cn(
              'h-full rounded-r-full transition-[width] duration-700 ease-out',
              esNino ? 'bg-nino-300' : 'bg-nina-300',
            )}
            style={{ width: `${porcentaje}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative flex items-center gap-3 overflow-hidden rounded-[1.35rem] border px-3.5 py-3 text-left sm:gap-3.5 sm:rounded-[1.6rem] sm:px-4 sm:py-4 lg:gap-2.5 lg:px-3.5 xl:gap-4 xl:px-5',
        esNino
          ? 'border-nino-200/80 bg-gradient-to-br from-nino-50 via-white to-nino-100'
          : 'border-nina-200/80 bg-gradient-to-br from-nina-50 via-white to-nina-100',
      )}
    >
      <Osito
        variante={eleccion}
        conFondo
        className="h-12 w-12 shrink-0 drop-shadow-sm sm:h-14 sm:w-14 lg:h-[clamp(2.4rem,5vw,3.4rem)] lg:w-[clamp(2.4rem,5vw,3.4rem)] xl:h-[clamp(2.9rem,5.4vh,4rem)] xl:w-[clamp(2.9rem,5.4vh,4rem)]"
      />
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            'flex items-center gap-1.5 whitespace-nowrap font-display text-base font-extrabold leading-tight sm:text-lg lg:gap-1 lg:text-[clamp(0.86rem,1.2vw,1.15rem)] xl:gap-1.5 xl:text-[clamp(1rem,1.3vw,1.35rem)]',
            equipo.texto,
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'h-2 w-2 shrink-0 rounded-full',
              esNino ? 'bg-nino-400' : 'bg-nina-400',
            )}
          />
          {equipo.nombre}
        </p>
        <p className="mt-0.5 text-xs font-semibold text-cacao-suave lg:text-[clamp(0.64rem,0.78vw,0.82rem)] xl:text-[clamp(0.72rem,0.82vw,0.9rem)]">
          <span className="font-extrabold text-cacao">{cantidad}</span>{' '}
          {cantidad === 1 ? 'voto' : 'votos'}
        </p>
      </div>
      <p
        className={cn(
          'shrink-0 font-display text-3xl font-black leading-none tabular-nums sm:text-4xl lg:text-[clamp(1.65rem,2.55vw,2.5rem)] xl:text-[clamp(2rem,3vw,3.15rem)]',
          equipo.texto,
        )}
      >
        {porcentaje}%
      </p>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-white/60">
        <div
          className={cn(
            'h-full rounded-r-full transition-[width] duration-700 ease-out',
            esNino ? 'bg-nino-300' : 'bg-nina-300',
          )}
          style={{ width: `${porcentaje}%` }}
        />
      </div>
    </div>
  );
}

export function GraficaVotos({
  nino,
  nina,
  total,
  porcentajeNino,
  porcentajeNina,
  cargando,
  modoPresentacion,
}: GraficaVotosProps) {
  const datosDonut = { nino, nina, total, porcentajeNino, porcentajeNina, cargando };

  return (
    <section
      aria-label="Gráfica de resultados en tiempo real"
      className={cn(
        'resultado-panel relative flex min-h-0 flex-1 flex-col overflow-hidden border border-dorado-suave/50 bg-white/80 shadow-tarjeta backdrop-blur-md',
        modoPresentacion
          ? 'rounded-[2rem] p-4 sm:p-6 lg:rounded-[2.5rem] lg:p-[clamp(1rem,2vw,2.1rem)]'
          : 'rounded-[2rem] p-4 sm:p-5 lg:p-[clamp(1rem,1.9vw,1.9rem)]',
      )}
    >
      {/* Listón y halos decorativos */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-nino-300 via-dorado to-nina-300"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-1/3 h-52 w-52 rounded-full bg-nino-100/60 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-nina-100/60 blur-3xl" />
      </div>

      {modoPresentacion ? (
        <div className="relative z-10 flex min-h-0 flex-1 flex-col">
          {/* Escritorio / TV: marcador · dona gigante · marcador */}
          <div className="hidden min-h-0 flex-1 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)_minmax(0,1fr)] lg:items-stretch lg:gap-2 xl:gap-4">
            <EstadisticaEquipo eleccion="nino" cantidad={nino} porcentaje={porcentajeNino} gigante />
            <div className="min-h-0 py-1">
              <PanelDonut {...datosDonut} gigante />
            </div>
            <EstadisticaEquipo eleccion="nina" cantidad={nina} porcentaje={porcentajeNina} gigante />
          </div>

          {/* Móvil / tablet: dona arriba y marcadores debajo */}
          <div className="flex min-h-0 flex-1 flex-col lg:hidden">
            <div className="relative h-[300px] w-full sm:h-[380px]">
              <PanelDonut {...datosDonut} gigante />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <EstadisticaEquipo eleccion="nino" cantidad={nino} porcentaje={porcentajeNino} gigante />
              <EstadisticaEquipo eleccion="nina" cantidad={nina} porcentaje={porcentajeNina} gigante />
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="relative z-10 flex shrink-0 flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-dorado-oscuro">
                Conteo en tiempo real
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-extrabold leading-tight tracking-tight text-cacao sm:text-[1.7rem] lg:text-[clamp(1.45rem,2.05vw,2.3rem)]">
                Así van las apuestas
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-dorado-suave/60 bg-white/75 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-cacao-suave">
              <Users className="h-3.5 w-3.5 text-dorado-oscuro" />
              {total} {total === 1 ? 'voto' : 'votos'}
            </span>
          </div>

          <div className="relative z-10 mt-1 min-h-0 w-full sm:mt-2 lg:flex-1">
            <div className="relative h-[270px] w-full sm:h-[330px] lg:h-full">
              <PanelDonut {...datosDonut} />
            </div>
          </div>

          <div className="relative z-10 mt-3 grid shrink-0 grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:mt-3 lg:gap-[clamp(0.55rem,0.85vw,0.9rem)]">
            <EstadisticaEquipo eleccion="nino" cantidad={nino} porcentaje={porcentajeNino} />
            <EstadisticaEquipo eleccion="nina" cantidad={nina} porcentaje={porcentajeNina} />
          </div>
        </>
      )}
    </section>
  );
}
