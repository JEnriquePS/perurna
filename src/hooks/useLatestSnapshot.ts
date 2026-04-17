import { useQuery } from '@tanstack/react-query';
import type { LatestSnapshotResponse } from '../types';
import { store } from '../lib/store';
import { buildLatest } from '../lib/compute';

export function useLatestSnapshot() {
  return useQuery<LatestSnapshotResponse | null>({
    queryKey: ['latest'],
    queryFn: () => buildLatest(store.getAll()),
    retry: false,
  });
}
