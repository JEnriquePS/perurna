import type {
  LatestSnapshotResponse,
  CandidateResultDTO,
  DeltaDTO,
  GapsResponse,
  GapEntry,
  SeriesResponse,
  SeriesMetric,
} from '../types';
import type { StoredSnapshot, StoredResult } from './store';
import { CANDIDATE_BY_EXTERNAL } from './candidates';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function toDTO(
  r: StoredResult,
  delta: DeltaDTO | null,
): CandidateResultDTO {
  const meta = CANDIDATE_BY_EXTERNAL.get(r.externalId);
  return {
    candidateId: meta?.id ?? 0,
    fullName: meta?.fullName ?? r.externalId,
    party: meta?.fullName ?? r.externalId,
    partyAcronym: meta?.partyAcronym ?? '???',
    color: meta?.color ?? null,
    rank: r.rank,
    votes: r.votes,
    pctValid: r.pctValid,
    pctEmitted: r.pctEmitted,
    delta,
  };
}

function computeDelta(cur: StoredResult, prev: StoredResult | undefined): DeltaDTO | null {
  if (!prev) return null;
  const deltaVotes = cur.votes - prev.votes;
  return {
    votes: deltaVotes,
    votesPct: prev.votes > 0 ? (deltaVotes / prev.votes) * 100 : 0,
    pctValid: cur.pctValid - prev.pctValid,
    rankChange: prev.rank - cur.rank,
  };
}

// ---------------------------------------------------------------------------
// Latest snapshot
// ---------------------------------------------------------------------------

export function buildLatest(snapshots: StoredSnapshot[]): LatestSnapshotResponse | null {
  if (snapshots.length === 0) return null;

  const cur = snapshots[snapshots.length - 1];
  const prev = snapshots.length > 1 ? snapshots[snapshots.length - 2] : null;

  const prevMap = new Map<string, StoredResult>(prev?.results.map((r) => [r.externalId, r]));

  const results: CandidateResultDTO[] = cur.results.map((r) =>
    toDTO(r, computeDelta(r, prevMap.get(r.externalId))),
  );

  return {
    snapshot: {
      id: snapshots.length,
      capturedAt: cur.capturedAt,
      sourceUrl: '',
      electionType: 'PRESIDENTIAL_R1',
      scope: 'NATIONAL',
      actasProcessed: cur.actasProcessed,
      actasTotal: cur.actasTotal,
      pctActasProcessed: cur.pctActasProcessed,
      totalValidVotes: cur.totalValidVotes,
      totalBlankVotes: cur.totalBlankVotes,
      totalNullVotes: cur.totalNullVotes,
      totalEmittedVotes: cur.totalEmittedVotes,
    },
    previousCapturedAt: prev?.capturedAt ?? null,
    isFirstSnapshot: snapshots.length === 1,
    results,
  };
}

// ---------------------------------------------------------------------------
// Gaps
// ---------------------------------------------------------------------------

export function buildGaps(snapshots: StoredSnapshot[]): GapsResponse | null {
  if (snapshots.length === 0) return null;

  const cur = snapshots[snapshots.length - 1];
  const prev = snapshots.length > 1 ? snapshots[snapshots.length - 2] : null;

  const curDTOs = cur.results.map((r) => toDTO(r, null)).sort((a, b) => a.rank - b.rank);
  const prevMap = new Map<number, CandidateResultDTO>(
    prev?.results.map((r) => toDTO(r, null)).map((d) => [d.candidateId, d]),
  );

  const gaps: GapEntry[] = [];
  for (let i = 0; i < curDTOs.length - 1; i++) {
    const hi = curDTOs[i];
    const lo = curDTOs[i + 1];
    const pctGap = hi.pctValid - lo.pctValid;
    const votesGap = hi.votes - lo.votes;

    let deltaPctGap: number | null = null;
    let deltaVotesGap: number | null = null;
    if (prev) {
      const pH = prevMap.get(hi.candidateId);
      const pL = prevMap.get(lo.candidateId);
      if (pH && pL) {
        deltaPctGap = pctGap - (pH.pctValid - pL.pctValid);
        deltaVotesGap = votesGap - (pH.votes - pL.votes);
      }
    }

    gaps.push({
      from: { rank: hi.rank, name: hi.fullName, pctValid: hi.pctValid, votes: hi.votes },
      to: { rank: lo.rank, name: lo.fullName, pctValid: lo.pctValid, votes: lo.votes },
      pctGap,
      votesGap,
      deltaPctGap,
      deltaVotesGap,
    });
  }

  return { capturedAt: cur.capturedAt, gaps };
}

// ---------------------------------------------------------------------------
// Series
// ---------------------------------------------------------------------------

export function buildSeries(snapshots: StoredSnapshot[], metric: SeriesMetric): SeriesResponse[] {
  const grouped = new Map<number, { t: string; v: number }[]>();

  for (const snap of snapshots) {
    for (const r of snap.results) {
      const meta = CANDIDATE_BY_EXTERNAL.get(r.externalId);
      if (!meta) continue;
      const id = meta.id;
      if (!grouped.has(id)) grouped.set(id, []);
      let v: number;
      switch (metric) {
        case 'votes':      v = r.votes;      break;
        case 'pctEmitted': v = r.pctEmitted; break;
        default:           v = r.pctValid;
      }
      grouped.get(id)!.push({ t: snap.capturedAt, v });
    }
  }

  return Array.from(grouped.entries()).map(([candidateId, points]) => ({
    candidateId,
    metric,
    points,
  }));
}
