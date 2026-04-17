import { useLatestSnapshot } from '../hooks/useLatestSnapshot';
import { formatVotes, formatPct } from '../lib/format';

export function TurnoutBar() {
  const { data, isLoading, isError } = useLatestSnapshot();

  return (
    <section
      className="bg-surface-card border border-surface-border rounded-lg overflow-hidden"
      aria-labelledby="turnout-bar-title"
    >
      <div className="px-4 py-3 border-b border-surface-border">
        <h2 id="turnout-bar-title" className="text-text-primary font-semibold text-sm">
          Actas procesadas
        </h2>
      </div>

      <div className="px-4 py-5">
        {isError ? (
          <p className="text-market-down text-sm" role="alert">Error al cargar datos</p>
        ) : isLoading ? (
          <div className="space-y-3">
            <div className="h-4 bg-surface-border rounded animate-pulse" />
            <div className="h-6 bg-surface-border rounded animate-pulse" />
          </div>
        ) : data ? (
          <div className="space-y-2">
            {/* Counter label */}
            <div className="flex items-center justify-between text-sm">
              <span className="font-mono text-text-secondary">
                <span className="text-text-primary font-semibold">
                  {formatVotes(data.snapshot.actasProcessed)}
                </span>
                {' '}/{' '}
                {formatVotes(data.snapshot.actasTotal)}
              </span>
              <span
                className="font-mono text-2xl font-bold text-text-primary"
                aria-label={`${formatPct(data.snapshot.pctActasProcessed)} de actas procesadas`}
              >
                {formatPct(data.snapshot.pctActasProcessed)}
              </span>
            </div>

            {/* Progress bar */}
            <div
              className="h-6 w-full bg-surface-border rounded overflow-hidden"
              role="progressbar"
              aria-valuenow={data.snapshot.pctActasProcessed}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${formatPct(data.snapshot.pctActasProcessed)} de actas procesadas`}
            >
              <div
                className="h-full bg-brand-red rounded transition-all duration-500"
                style={{ width: `${Math.min(data.snapshot.pctActasProcessed, 100)}%` }}
              />
            </div>
          </div>
        ) : (
          <p className="text-text-secondary text-sm">Sin datos disponibles</p>
        )}
      </div>
    </section>
  );
}
