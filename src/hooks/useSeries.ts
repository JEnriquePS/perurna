import { useQuery } from '@tanstack/react-query';
import type { SeriesResponse, SeriesMetric } from '../types';
import { store } from '../lib/store';
import { buildSeries } from '../lib/compute';

export interface UseSeriesParams {
  metric?: SeriesMetric;
}

export function useSeries(params: UseSeriesParams) {
  const metric: SeriesMetric = params.metric ?? 'pctValid';
  return useQuery<SeriesResponse[]>({
    queryKey: ['series', metric],
    queryFn: () => buildSeries(store.getAll(), metric),
    retry: false,
  });
}
