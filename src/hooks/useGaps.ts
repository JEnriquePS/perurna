import { useQuery } from '@tanstack/react-query';
import type { GapsResponse } from '../types';
import { store } from '../lib/store';
import { buildGaps } from '../lib/compute';

export function useGaps() {
  return useQuery<GapsResponse | null>({
    queryKey: ['gaps'],
    queryFn: () => buildGaps(store.getAll()),
    retry: false,
  });
}
