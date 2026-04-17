import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { store } from '../lib/store';
import { buildLatest, buildGaps } from '../lib/compute';

export function useHistoricalLoad() {
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(!store.hasData());

  useEffect(() => {
    const all = store.getAll();
    if (all.length > 0) {
      queryClient.setQueryData(['latest'], buildLatest(all));
      queryClient.setQueryData(['gaps'], buildGaps(all));
    }
    setLoading(false);
  }, [queryClient]);

  return { loading, error: false };
}
