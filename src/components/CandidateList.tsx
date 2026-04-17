import { motion } from 'framer-motion';
import type { CandidateResultDTO } from '../types';
import { formatVotes, formatPct, formatDelta, getDeltaColor } from '../lib/format';

interface CandidateListProps {
  results: CandidateResultDTO[];
  isNew?: boolean;
}

function rankBadge(rank: number): string {
  if (rank === 1) return 'bg-yellow-500 text-black';
  if (rank === 2) return 'bg-gray-400 text-black';
  if (rank === 3) return 'bg-amber-700 text-white';
  return 'bg-surface-border text-text-secondary';
}

export function CandidateList({ results, isNew = false }: CandidateListProps) {
  return (
    <section
      className="bg-surface-card border border-surface-border rounded-lg overflow-hidden flex flex-col h-[460px]"
      aria-labelledby="candidate-list-title"
    >
      <div className="px-4 py-3 border-b border-surface-border flex-shrink-0">
        <h2 id="candidate-list-title" className="text-text-primary font-semibold text-sm">
          Candidatos
        </h2>
      </div>

      <ol className="overflow-y-auto flex-1" aria-label="Candidatos ordenados por votos válidos">
        {results.map((r) => {
          const deltaVotes = r.delta?.votes ?? 0;
          const flashAnim = isNew && r.delta !== null
            ? deltaVotes >= 0
              ? { backgroundColor: ['rgba(34,197,94,0.12)', 'transparent'] }
              : { backgroundColor: ['rgba(239,68,68,0.12)', 'transparent'] }
            : {};

          return (
            <motion.li
              key={r.candidateId}
              animate={flashAnim}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="flex items-center gap-3 px-3 py-2 border-b border-surface-border last:border-0 hover:bg-surface-border/30 transition-colors"
              aria-label={`${r.rank}. ${r.fullName} — ${formatPct(r.pctValid)}`}
            >
              {/* Rank */}
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${rankBadge(r.rank)}`}
              >
                {r.rank}
              </span>

              {/* Color dot */}
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: r.color ?? '#6B7280' }}
                aria-hidden="true"
              />

              {/* Name + party */}
              <div className="flex-1 min-w-0">
                <p className="text-text-primary text-xs font-medium leading-tight truncate">
                  {r.fullName}
                </p>
                <p className="text-text-secondary text-[10px] leading-tight">{r.partyAcronym}</p>
              </div>

              {/* Pct + delta */}
              <div className="text-right flex-shrink-0">
                <p className="font-mono text-text-primary text-sm font-semibold">
                  {formatPct(r.pctValid)}
                </p>
                {r.delta !== null ? (
                  <p className={`font-mono text-[10px] ${getDeltaColor(deltaVotes)}`}>
                    {formatDelta(deltaVotes, 'votes')}
                  </p>
                ) : (
                  <p className="text-[10px] text-text-secondary font-mono">
                    {formatVotes(r.votes)}
                  </p>
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
