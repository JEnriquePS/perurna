import { useState } from 'react';
import { motion } from 'framer-motion';
import type { CandidateResultDTO } from '../types';
import { formatVotes, formatPct, formatDelta, getDeltaColor } from '../lib/format';

interface CandidateCardProps {
  result: CandidateResultDTO;
  isNew?: boolean;
}

function rankBadgeStyle(rank: number): string {
  switch (rank) {
    case 1:
      return 'bg-yellow-500 text-black';
    case 2:
      return 'bg-gray-400 text-black';
    case 3:
      return 'bg-amber-700 text-white';
    default:
      return 'bg-surface-border text-text-secondary';
  }
}

function CandidateAvatar({
  name,
  color,
  photoUrl,
}: {
  name: string;
  color: string | null;
  photoUrl?: string | null;
}) {
  const [imgError, setImgError] = useState(false);

  const parts = name.trim().split(' ');
  const initials = parts.length >= 2
    ? `${parts[0][0]}${parts[1][0]}`
    : parts[0].slice(0, 2);

  if (photoUrl && !imgError) {
    return (
      <img
        src={photoUrl}
        alt={name}
        className="w-14 h-14 rounded-full object-cover flex-shrink-0 bg-surface-border"
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <div
      className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
      style={{ backgroundColor: color ?? '#374151' }}
      aria-hidden="true"
    >
      {initials.toUpperCase()}
    </div>
  );
}

export function CandidateCard({ result, isNew = false }: CandidateCardProps) {
  const deltaVotes = result.delta?.votes ?? 0;
  const deltaPct = result.delta?.pctValid ?? 0;
  const deltaColorClass = getDeltaColor(deltaPct);

  const flashAnimation = isNew && result.delta !== null
    ? deltaVotes >= 0
      ? { backgroundColor: ['rgba(34,197,94,0.15)', 'rgba(20,20,20,1)'] }
      : { backgroundColor: ['rgba(239,68,68,0.15)', 'rgba(20,20,20,1)'] }
    : {};

  return (
    <motion.article
      className="bg-surface-card border border-surface-border rounded-lg p-4 flex flex-col gap-3 relative"
      animate={flashAnimation}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      aria-label={`${result.fullName}, ${result.partyAcronym}, ${formatPct(result.pctValid)} de votos válidos`}
    >
      {/* Rank badge */}
      <span
        className={`absolute top-3 left-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${rankBadgeStyle(result.rank)}`}
        aria-label={`Posición ${result.rank}`}
      >
        {result.rank}
      </span>

      {/* Candidate info */}
      <div className="flex items-center gap-3 pt-2 pl-4">
        <CandidateAvatar
          name={result.fullName}
          color={result.color}
          photoUrl={null}
        />
        <div className="min-w-0">
          <p className="text-text-primary font-semibold text-sm leading-tight truncate">
            {result.fullName}
          </p>
          <p className="text-text-secondary text-xs truncate">{result.partyAcronym}</p>
        </div>
      </div>

      {/* Numbers */}
      <div className="space-y-1">
        {/* Primary: pctValid */}
        <span
          className="font-mono text-3xl font-semibold text-text-primary block"
          aria-label={`${formatPct(result.pctValid)} de votos válidos`}
        >
          {formatPct(result.pctValid)}
        </span>

        {/* Votes count */}
        <p className="font-mono text-text-secondary text-xs">
          {formatVotes(result.votes)} votos
        </p>

        {/* Delta row */}
        {result.delta !== null && (
          <div className={`flex items-center gap-2 text-xs font-mono ${deltaColorClass}`}>
            <span>{formatDelta(deltaVotes, 'votes')}</span>
            <span className="text-text-secondary" aria-hidden="true">·</span>
            <span>{formatDelta(deltaPct, 'pct')}</span>
          </div>
        )}
      </div>
    </motion.article>
  );
}
