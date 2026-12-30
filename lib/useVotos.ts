'use client';

import { useEffect, useMemo, useState } from 'react';
import { firebaseConfigurado } from '@/lib/firebase';
import {
  mensajeErrorFirestore,
  suscribirVotos,
  type Eleccion,
  type Voto,
} from '@/lib/votos';

export interface ResumenVotos {
  nino: Voto[];
  nina: Voto[];
  total: number;
  porcentajeNino: number;
  porcentajeNina: number;
}

export interface EstadoVotos extends ResumenVotos {
  votos: Voto[];
  cargando: boolean;
  error: string | null;
  esDemo: boolean;
}

export function calcularResumen(votos: Voto[]): ResumenVotos {
  const nino = votos.filter((voto) => voto.eleccion === 'nino');
  const nina = votos.filter((voto) => voto.eleccion === 'nina');
  const total = votos.length;

  // Redondeamos un equipo y el otro es el complemento para que siempre sumen 100 %.
  const porcentajeNino = total > 0 ? Math.round((nino.length / total) * 100) : 0;
  const porcentajeNina = total > 0 ? 100 - porcentajeNino : 0;

  return { nino, nina, total, porcentajeNino, porcentajeNina };
}

/** Suscribe la UI a la colección `votos` en tiempo real. */
export function useVotos(): EstadoVotos {
  const [votos, setVotos] = useState<Voto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cancelar = suscribirVotos(
      (nuevosVotos) => {
        setVotos(nuevosVotos);
        setError(null);
        setCargando(false);
      },
      (err) => {
        setError(mensajeErrorFirestore(err));
        setCargando(false);
      },
    );

    return cancelar;
  }, []);

  const resumen = useMemo(() => calcularResumen(votos), [votos]);
  const esDemo = !firebaseConfigurado;

  return {
    ...resumen,
    votos,
    cargando,
    error,
    esDemo,
  };
}

export function votosPorEquipo(votos: Voto[], eleccion: Eleccion): Voto[] {
  return votos.filter((voto) => voto.eleccion === eleccion);
}
