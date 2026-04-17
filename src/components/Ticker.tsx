import { useLatestSnapshot } from '../hooks/useLatestSnapshot';
import { formatDelta, getDeltaColor } from '../lib/format';
import type { CandidateResultDTO } from '../types';

function TickerItem({ result }: { result: CandidateResultDTO }) {
  const deltaVotes = result.delta?.votes ?? 0;
  const colorClass = getDeltaColor(deltaVotes);
  const surname = result.fullName.split(' ')[0];

  return (
    <span className="inline-flex items-center gap-2 px-4">
      <span className="text-text-secondary">▸</span>
      <span className="text-text-primary font-medium">{surname}</span>
      <span className={`font-mono text-sm ${colorClass}`}>
        {formatDelta(deltaVotes, 'votes')}
      </span>
    </span>
  );
}

export function Ticker() {
  const { data } = useLatestSnapshot();
  const results = data?.results ?? [];

  if (results.length === 0) {
    return (
      <div className="bg-surface-card border-b border-surface-border h-9 flex items-center px-4">
        <span className="text-text-secondary text-xs">Esperando datos...</span>
      </div>
    );
  }

  return (
    <div
      className="bg-surface-card border-b border-surface-border overflow-hidden h-9 flex items-center"
      aria-label="Ticker de resultados electorales"
      role="marquee"
    >
      <div
        className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused] text-sm"
      >
        {/* Duplicate content for seamless loop */}
        {results.map((r) => (
          <TickerItem key={`a-${r.candidateId}`} result={r} />
        ))}
        {results.map((r) => (
          <TickerItem key={`b-${r.candidateId}`} result={r} />
        ))}
      </div>
    </div>
  );
}
