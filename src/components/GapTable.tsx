import { useGaps } from '../hooks/useGaps';
import { formatPct, formatVotes } from '../lib/format';
import type { GapEntry } from '../types';

function ordinal(n: number): string {
  return `${n}°`;
}

function DeltaCell({ delta }: { delta: number | null }) {
  if (delta === null) {
    return <span className="text-text-secondary font-mono text-xs">─</span>;
  }
  if (delta > 0) {
    return (
      <span className="text-market-down font-mono text-xs">
        ▲ +{formatVotes(delta)} <span className="font-normal">amplía</span>
      </span>
    );
  }
  if (delta < 0) {
    return (
      <span className="text-market-up font-mono text-xs">
        ▼ {formatVotes(Math.abs(delta))} <span className="font-normal">cierra</span>
      </span>
    );
  }
  return <span className="text-market-neutral font-mono text-xs">─ sin cambio</span>;
}

function GapRow({ gap, showDelta }: { gap: GapEntry; showDelta: boolean }) {
  return (
    <tr className="border-t border-surface-border hover:bg-surface-card/50 transition-colors">
      <td className="px-3 py-2 text-text-secondary text-sm whitespace-nowrap">
        {ordinal(gap.from.rank)} → {ordinal(gap.to.rank)}
      </td>
      <td className="px-3 py-2 font-mono text-text-primary text-sm text-right">
        {formatPct(gap.pctGap)}
      </td>
      <td className="px-3 py-2 font-mono text-text-primary text-sm text-right">
        {formatVotes(gap.votesGap)}
      </td>
      {showDelta && (
        <td className="px-3 py-2 text-right">
          <DeltaCell delta={gap.deltaVotesGap} />
        </td>
      )}
    </tr>
  );
}

function SkeletonRow({ cols }: { cols: number }) {
  return (
    <tr className="border-t border-surface-border">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-3 py-2">
          <div className="h-4 bg-surface-border rounded animate-pulse" />
        </td>
      ))}
    </tr>
  );
}

export function GapTable() {
  const { data: rawData, isLoading, isError } = useGaps();
  const data = rawData ?? null;
  const showDelta = (data?.gaps ?? []).some((g) => g.deltaVotesGap !== null);
  const cols = showDelta ? 4 : 3;

  return (
    <section
      className="bg-surface-card border border-surface-border rounded-lg overflow-hidden flex flex-col h-[460px]"
      aria-labelledby="gap-table-title"
    >
      <div className="px-4 py-3 border-b border-surface-border flex-shrink-0">
        <h2 id="gap-table-title" className="text-text-primary font-semibold text-sm">
          Brechas entre candidatos
        </h2>
      </div>

      {isError ? (
        <div className="px-4 py-6 text-market-down text-sm text-center" role="alert">
          Error al cargar brechas
        </div>
      ) : (
        <div className="overflow-auto flex-1">
          <table className="w-full text-sm" aria-label="Brechas entre candidatos">
            <thead className="sticky top-0 bg-surface-card z-10">
              <tr className="text-text-secondary text-xs">
                <th scope="col" className="px-3 py-2 text-left font-medium">Posición</th>
                <th scope="col" className="px-3 py-2 text-right font-medium">% Válidos</th>
                <th scope="col" className="px-3 py-2 text-right font-medium">Votos</th>
                {showDelta && <th scope="col" className="px-3 py-2 text-right font-medium">Δ brecha</th>}
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? Array.from({ length: 10 }).map((_, i) => <SkeletonRow key={i} cols={cols} />)
                : (data?.gaps ?? []).map((gap, i) => (
                    <GapRow key={i} gap={gap} showDelta={showDelta} />
                  ))}
              {!isLoading && !isError && (data?.gaps ?? []).length === 0 && (
                <tr>
                  <td colSpan={cols} className="px-3 py-6 text-center text-text-secondary text-sm">
                    Sin datos disponibles
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
