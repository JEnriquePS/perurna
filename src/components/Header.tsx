import { useLatestSnapshot } from '../hooks/useLatestSnapshot';
import type { PollStatus } from '../hooks/usePoller';
import { formatRelativeTime, formatDelta, getDeltaColor } from '../lib/format';
import type { CandidateResultDTO } from '../types';

interface HeaderProps {
  poller: { status: PollStatus; lastPollAt: Date | null };
}

const STATUS_LABEL: Record<PollStatus, { text: string; cls: string }> = {
  idle:     { text: 'Iniciando...',               cls: 'text-text-secondary' },
  fetching: { text: 'Consultando ONPE...',         cls: 'text-text-secondary' },
  ok:       { text: 'Nuevo dato',                  cls: 'text-market-up' },
  skipped:  { text: 'Consulta ONPE: Sin cambios',  cls: 'text-text-secondary' },
  error:    { text: 'Error ONPE',                  cls: 'text-market-down' },
};

function TickerItem({ result }: { result: CandidateResultDTO }) {
  const deltaVotes = result.delta?.votes ?? 0;
  const surname = result.fullName.split(' ')[0];
  return (
    <span className="inline-flex items-center gap-2 px-4">
      <span className="text-text-secondary">▸</span>
      <span className="text-text-primary font-medium text-sm">{surname}</span>
      <span className={`font-mono text-sm ${getDeltaColor(deltaVotes)}`}>
        {formatDelta(deltaVotes, 'votes')}
      </span>
    </span>
  );
}

export function Header({ poller }: HeaderProps) {
  const { data } = useLatestSnapshot();
  const capturedAt = data?.snapshot.capturedAt ?? null;
  const results = data?.results ?? [];
  const { text: statusText, cls: statusCls } = STATUS_LABEL[poller.status];

  return (
    <header className="sticky top-0 z-20 bg-surface-base border-b border-surface-border">
      {/* Main row: PERURNA + ticker */}
      <div className="max-w-screen-2xl mx-auto px-4 py-2 flex items-center gap-3 min-w-0">
        <span className="flex items-center gap-1.5 flex-shrink-0">
          <img src="/perurna/favicon.svg" alt="" aria-hidden="true" className="w-5 h-5" />
          <span className="text-brand-red font-bold text-xl tracking-widest">PERURNA</span>
        </span>
        <span className="text-text-secondary flex-shrink-0" aria-hidden="true">|</span>

        {/* Inline ticker */}
        <div
          className="flex-1 overflow-hidden min-w-0"
          aria-label="Ticker de resultados"
          role="marquee"
        >
          {results.length > 0 ? (
            <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
              {results.map((r) => <TickerItem key={`a-${r.candidateId}`} result={r} />)}
              {results.map((r) => <TickerItem key={`b-${r.candidateId}`} result={r} />)}
            </div>
          ) : (
            <span className="text-text-secondary text-xs">Esperando datos...</span>
          )}
        </div>
      </div>

      {/* Sub-row: election label + updated + status */}
      <div className="border-t border-surface-border/50 px-4 py-1 max-w-screen-2xl mx-auto flex items-center gap-3 flex-wrap">
        <span className="text-text-secondary text-xs">Elecciones Presidenciales 2026</span>
        {capturedAt && (
          <>
            <span className="text-text-secondary text-xs" aria-hidden="true">·</span>
            <span className="text-text-secondary text-xs" aria-live="polite" aria-atomic="true">
              Actualizado {formatRelativeTime(capturedAt)}
            </span>
          </>
        )}
        <span className="text-text-secondary text-xs" aria-hidden="true">·</span>
        <span className={`text-xs ${statusCls}`} aria-live="polite" aria-atomic="true">
          {statusText}
        </span>
      </div>
    </header>
  );
}
