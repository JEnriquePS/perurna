import type { StoredSnapshot } from './store';

const ELECTION_ID = 10;
const BASE = import.meta.env.VITE_ONPE_BASE || '/onpe';
const TOTALS_URL = `${BASE}/presentacion-backend/resumen-general/totales?idEleccion=${ELECTION_ID}&tipoFiltro=eleccion`;
const CANDIDATES_URL = `${BASE}/presentacion-backend/eleccion-presidencial/participantes-ubicacion-geografica-nombre?idEleccion=${ELECTION_ID}&tipoFiltro=eleccion`;

const CODE_BLANK = '80';
const CODE_NULL = '81';

interface TotalsData {
  actasContabilizadas: number;
  contabilizadas: number;
  totalActas: number;
  fechaActualizacion: number;
  totalVotosEmitidos: number;
  totalVotosValidos: number;
}

interface CandidateData {
  codigoAgrupacionPolitica: string;
  dniCandidato: string;
  totalVotosValidos: number;
  porcentajeVotosValidos?: number;
  porcentajeVotosEmitidos: number;
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`ONPE ${url} → HTTP ${res.status}`);
  const body = await res.json() as { success: boolean; data: T };
  if (!body.success) throw new Error(`ONPE returned success=false for ${url}`);
  return body.data;
}

export async function fetchOnpeSnapshot(): Promise<StoredSnapshot> {
  const [totals, candidates] = await Promise.all([
    getJson<TotalsData>(TOTALS_URL),
    getJson<CandidateData[]>(CANDIDATES_URL),
  ]);

  const blank = candidates.find((c) => c.codigoAgrupacionPolitica === CODE_BLANK);
  const nullC = candidates.find((c) => c.codigoAgrupacionPolitica === CODE_NULL);
  const real = candidates.filter(
    (c) => c.codigoAgrupacionPolitica !== CODE_BLANK && c.codigoAgrupacionPolitica !== CODE_NULL,
  );

  // Sort by pctValid descending, assign rank
  const sorted = [...real].sort(
    (a, b) => (b.porcentajeVotosValidos ?? 0) - (a.porcentajeVotosValidos ?? 0),
  );

  return {
    capturedAt: new Date(totals.fechaActualizacion).toISOString(),
    actasProcessed: totals.contabilizadas,
    actasTotal: totals.totalActas,
    pctActasProcessed: totals.actasContabilizadas,
    totalValidVotes: totals.totalVotosValidos,
    totalBlankVotes: blank?.totalVotosValidos ?? 0,
    totalNullVotes: nullC?.totalVotosValidos ?? 0,
    totalEmittedVotes: totals.totalVotosEmitidos,
    results: sorted.map((c, i) => ({
      externalId: c.dniCandidato || `party-${c.codigoAgrupacionPolitica}`,
      votes: c.totalVotosValidos,
      pctValid: c.porcentajeVotosValidos ?? 0,
      pctEmitted: c.porcentajeVotosEmitidos,
      rank: i + 1,
    })),
  };
}
