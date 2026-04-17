import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { format } from 'date-fns';
import { useSeries } from '../hooks/useSeries';
import { useLatestSnapshot } from '../hooks/useLatestSnapshot';
import type { SeriesMetric } from '../types';

type TimeRange = '6h' | '24h' | '48h' | 'all';

const METRIC_BTNS: { label: string; value: SeriesMetric }[] = [
  { label: '% Válidos', value: 'pctValid' },
  { label: 'Votos', value: 'votes' },
];

const RANGE_BTNS: { label: string; value: TimeRange }[] = [
  { label: '6h', value: '6h' },
  { label: '24h', value: '24h' },
  { label: '48h', value: '48h' },
  { label: 'Todo', value: 'all' },
];

const RANGE_HOURS: Record<TimeRange, number | null> = {
  '6h': 6, '24h': 24, '48h': 48, all: null,
};

type PivotRow = Record<string, string | number>;

export function StockChart() {
  const [timeRange, setTimeRange] = useState<TimeRange>('all');
  const [metric, setMetric] = useState<SeriesMetric>('pctValid');
  // Empty set = all visible by default
  const [hiddenIds, setHiddenIds] = useState<Set<number>>(new Set());

  const { data: seriesData, isLoading, isError } = useSeries({ metric });
  const { data: snapshotData } = useLatestSnapshot();

  // candidateId → display info
  const candidateMap = useMemo(() => {
    const m = new Map<number, { name: string; color: string; acronym: string }>();
    for (const r of snapshotData?.results ?? []) {
      m.set(r.candidateId, {
        name: r.fullName,
        color: r.color ?? '#9CA3AF',
        acronym: r.partyAcronym,
      });
    }
    return m;
  }, [snapshotData?.results]);

  // Sorted by final pctValid descending
  const ranked = useMemo(() => {
    if (!seriesData) return [];
    return [...seriesData]
      .map((s) => ({ id: s.candidateId as number, finalV: s.points.at(-1)?.v ?? 0 }))
      .sort((a, b) => b.finalV - a.finalV);
  }, [seriesData]);

  const toggle = (id: number) =>
    setHiddenIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  // Pivot all series into Recharts row format, then filter by time range
  const chartData = useMemo((): PivotRow[] => {
    if (!seriesData?.length) return [];

    const byTime = new Map<string, PivotRow>();
    for (const s of seriesData) {
      const key = `c${s.candidateId}`;
      for (const pt of s.points) {
        if (!byTime.has(pt.t)) byTime.set(pt.t, { t: pt.t });
        (byTime.get(pt.t) as PivotRow)[key] = pt.v;
      }
    }

    let rows = [...byTime.values()].sort((a, b) =>
      (a.t as string) < (b.t as string) ? -1 : 1,
    );

    const hours = RANGE_HOURS[timeRange];
    if (hours !== null) {
      const cutoff = Date.now() - hours * 3_600_000;
      rows = rows.filter((r) => new Date(r.t as string).getTime() >= cutoff);
    }

    return rows;
  }, [seriesData, timeRange]);

  const fmtAxis = (iso: string) => format(new Date(iso), 'd MMM HH:mm');
  const fmtVal = (v: number) =>
    metric === 'votes' ? v.toLocaleString('es-PE') : `${v.toFixed(3).replace(/\.?0+$/, '')}%`;

  return (
    <section
      className="bg-surface-card border border-surface-border rounded-lg overflow-hidden"
      aria-labelledby="evolution-chart-title"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-surface-border">
        <h2 id="evolution-chart-title" className="text-text-primary font-semibold text-sm">
          Evolución de resultados
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded border border-surface-border overflow-hidden" role="group" aria-label="Métrica">
            {METRIC_BTNS.map((b) => (
              <button
                key={b.value}
                onClick={() => setMetric(b.value)}
                aria-pressed={metric === b.value}
                className={`px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  metric === b.value
                    ? 'bg-brand-red text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-border'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
          <div className="flex rounded border border-surface-border overflow-hidden" role="group" aria-label="Rango">
            {RANGE_BTNS.map((b) => (
              <button
                key={b.value}
                onClick={() => setTimeRange(b.value)}
                aria-pressed={timeRange === b.value}
                className={`px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  timeRange === b.value
                    ? 'bg-brand-red text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-border'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Candidate toggle pills */}
      <div className="flex flex-wrap gap-1.5 px-4 py-2 border-b border-surface-border">
        {ranked.map(({ id }) => {
          const info = candidateMap.get(id);
          const visible = !hiddenIds.has(id);
          return (
            <button
              key={id}
              onClick={() => toggle(id)}
              aria-pressed={visible}
              title={info?.name}
              className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border transition-all duration-150 cursor-pointer"
              style={
                visible
                  ? {
                      backgroundColor: `${info?.color ?? '#9CA3AF'}20`,
                      borderColor: info?.color ?? '#9CA3AF',
                      color: info?.color ?? '#9CA3AF',
                    }
                  : { borderColor: '#374151', color: '#6B7280' }
              }
            >
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: visible ? (info?.color ?? '#9CA3AF') : '#4B5563' }}
              />
              {info?.acronym ?? `#${id}`}
            </button>
          );
        })}
      </div>

      {/* Chart */}
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-surface-card z-10">
            <div className="flex flex-col items-center gap-2">
              <div className="w-6 h-6 border-2 border-brand-red border-t-transparent rounded-full animate-spin" aria-hidden="true" />
              <span className="text-text-secondary text-xs">Cargando datos...</span>
            </div>
          </div>
        )}
        {isError ? (
          <div className="flex items-center justify-center h-[380px]" role="alert">
            <p className="text-market-down text-sm">Error al cargar el gráfico</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={380}>
            <LineChart data={chartData} margin={{ top: 12, right: 16, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" />
              <XAxis
                dataKey="t"
                tickFormatter={fmtAxis}
                tick={{ fill: '#6B7280', fontSize: 10 }}
                tickLine={false}
                axisLine={{ stroke: '#333' }}
                minTickGap={80}
                interval="preserveStartEnd"
              />
              <YAxis
                domain={[0, 'auto']}
                tick={{ fill: '#6B7280', fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v: number) =>
                  metric === 'votes' ? v.toLocaleString('es-PE') : `${v.toFixed(3).replace(/\.?0+$/, '')}%`
                }
                width={42}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #333',
                  borderRadius: 6,
                  fontSize: 12,
                  padding: '8px 12px',
                }}
                labelStyle={{ color: '#9CA3AF', marginBottom: 4 }}
                labelFormatter={(iso: string) => format(new Date(iso), 'd MMM yyyy, HH:mm')}
                formatter={(value: number, name: string) => {
                  const id = parseInt(name.replace('c', ''), 10);
                  const info = candidateMap.get(id);
                  return [fmtVal(value), info?.acronym ?? name];
                }}
                itemSorter={(item) => -(item.value as number)}
              />
              {ranked.map(({ id }, i) => {
                if (hiddenIds.has(id)) return null;
                const info = candidateMap.get(id);
                // Top 3 get thicker lines; the rest get thin lines
                const strokeWidth = i < 3 ? 2.5 : i < 6 ? 1.5 : 1;
                // Lower-ranked candidates get reduced opacity to reduce clutter
                const opacity = i < 6 ? 1 : 0.55;
                return (
                  <Line
                    key={id}
                    type="monotone"
                    dataKey={`c${id}`}
                    stroke={info?.color ?? '#9CA3AF'}
                    strokeWidth={strokeWidth}
                    strokeOpacity={opacity}
                    dot={false}
                    isAnimationActive={false}
                    connectNulls
                    name={`c${id}`}
                  />
                );
              })}
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
