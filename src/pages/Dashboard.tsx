import { useLatestSnapshot } from '../hooks/useLatestSnapshot';
import { usePoller } from '../hooks/usePoller';
import { useHistoricalLoad } from '../hooks/useHistoricalLoad';
import { Header } from '../components/Header';
import { CandidateList } from '../components/CandidateList';
import { GapTable } from '../components/GapTable';
import { TurnoutBar } from '../components/TurnoutBar';
import { Footer } from '../components/Footer';

function SkeletonList() {
  return (
    <div className="bg-surface-card border border-surface-border rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-surface-border">
        <div className="h-4 w-24 bg-surface-border rounded animate-pulse" />
      </div>
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 px-3 py-2 border-b border-surface-border animate-pulse">
          <div className="w-5 h-5 rounded-full bg-surface-border" />
          <div className="w-2 h-2 rounded-full bg-surface-border" />
          <div className="flex-1 space-y-1">
            <div className="h-3 bg-surface-border rounded w-3/4" />
            <div className="h-2 bg-surface-border rounded w-1/2" />
          </div>
          <div className="w-12 space-y-1 text-right">
            <div className="h-3 bg-surface-border rounded" />
            <div className="h-2 bg-surface-border rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const { loading: loadingHistory, error: historyError } = useHistoricalLoad();
  const { data, isLoading, isError } = useLatestSnapshot();
  const poller = usePoller();

  const results = data?.results ?? [];
  const isEmpty = !isLoading && !isError && !loadingHistory && (data === null || results.length === 0);

  return (
    <div className="min-h-screen bg-surface-base text-text-primary">
      <Header poller={poller} />

      {isError && (
        <div className="bg-market-down/10 border-b border-market-down/30 px-4 py-3 text-center" role="alert">
          <p className="text-market-down text-sm font-medium">Error al cargar datos.</p>
        </div>
      )}

      {historyError && (
        <div className="bg-market-down/10 border-b border-market-down/30 px-4 py-2 text-center" role="alert">
          <p className="text-market-down text-xs font-medium">
            No se pudo conectar con ONPE para cargar el historial. Reintenta recargando la página.
          </p>
        </div>
      )}

      {poller.status === 'error' && (
        <div className="bg-market-neutral/10 border-b border-market-neutral/30 px-4 py-2 text-center" role="status" aria-live="polite">
          <p className="text-market-neutral text-xs font-medium">
            No se pudo conectar con ONPE — reintentando en 60 segundos
          </p>
        </div>
      )}

      <main className="max-w-screen-2xl mx-auto px-4 py-6 space-y-6">
        {isEmpty && (
          <div className="flex flex-col items-center justify-center py-24 gap-4" role="status" aria-live="polite">
            {(loadingHistory || poller.status === 'fetching') ? (
              <>
                <div className="w-10 h-10 border-2 border-brand-red border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                <p className="text-text-secondary text-base text-center max-w-sm">
                  {loadingHistory ? 'Cargando historial...' : 'Cargando datos de ONPE...'}
                </p>
              </>
            ) : (
              <p className="text-text-secondary text-base text-center max-w-sm">
                Sin datos disponibles.
              </p>
            )}
          </div>
        )}

        {(isLoading || results.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4 items-start">
            <div className="lg:sticky lg:top-[72px]">
              {isLoading ? <SkeletonList /> : (
                <CandidateList
                  results={results}
                  isNew={data?.isFirstSnapshot === false}
                />
              )}
            </div>
            <div className="min-w-0">
              <GapTable />
            </div>
          </div>
        )}

        {!isEmpty && <TurnoutBar />}
      </main>

      <Footer />
    </div>
  );
}
