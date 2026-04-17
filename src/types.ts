export type ElectionType = 'PRESIDENTIAL_R1' | 'PRESIDENTIAL_R2';
export type Scope = 'NATIONAL' | 'PERU' | 'FOREIGN';

export interface CandidateDTO {
  id: number;
  externalId: string;
  fullName: string;
  party: string;
  partyAcronym: string;
  ballotOrder: number;
  photoUrl: string | null;
  color: string | null;
}

export interface SnapshotDTO {
  id: number;
  capturedAt: string;
  sourceUrl: string;
  electionType: ElectionType;
  scope: Scope;
  actasProcessed: number;
  actasTotal: number;
  pctActasProcessed: number;
  totalValidVotes: number;
  totalBlankVotes: number;
  totalNullVotes: number;
  totalEmittedVotes: number;
}

export interface DeltaDTO {
  votes: number;
  votesPct: number;
  pctValid: number;
  rankChange: number;
}

export interface CandidateResultDTO {
  candidateId: number;
  fullName: string;
  party: string;
  partyAcronym: string;
  color: string | null;
  rank: number;
  votes: number;
  pctValid: number;
  pctEmitted: number;
  delta: DeltaDTO | null;
}

export interface LatestSnapshotResponse {
  snapshot: SnapshotDTO;
  previousCapturedAt: string | null;
  isFirstSnapshot: boolean;
  results: CandidateResultDTO[];
}

export type SeriesMetric = 'votes' | 'pctValid' | 'pctEmitted';
export type SeriesBucket = '5m' | '15m' | '1h';

export interface SeriesPoint {
  t: string;
  v: number;
}

export interface SeriesResponse {
  candidateId: number | null;
  metric: SeriesMetric;
  points: SeriesPoint[];
}

export interface GapEntry {
  from: { rank: number; name: string; pctValid: number; votes: number };
  to: { rank: number; name: string; pctValid: number; votes: number };
  pctGap: number;
  votesGap: number;
  deltaPctGap: number | null;
  deltaVotesGap: number | null;
}

export interface GapsResponse {
  capturedAt: string;
  gaps: GapEntry[];
}
