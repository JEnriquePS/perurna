import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { fetchOnpeSnapshot } from '../lib/onpe';
import { store } from '../lib/store';
import { buildLatest, buildGaps } from '../lib/compute';

const POLL_INTERVAL_MS = 60_000;

export type PollStatus = 'idle' | 'fetching' | 'ok' | 'skipped' | 'error';

export function usePoller() {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<PollStatus>('idle');
  const [lastPollAt, setLastPollAt] = useState<Date | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function poll() {
      if (cancelled) return;
      setStatus('fetching');
      try {
        const snap = await fetchOnpeSnapshot();
        if (cancelled) return;
        const added = store.addSnapshot(snap);
        setStatus(added ? 'ok' : 'skipped');
        if (added) {
          const all = store.getAll();
          queryClient.setQueryData(['latest'], buildLatest(all));
          queryClient.setQueryData(['gaps'], buildGaps(all));
        }
      } catch {
        if (!cancelled) setStatus('error');
      } finally {
        if (!cancelled) setLastPollAt(new Date());
      }
    }

    void poll();
    const id = setInterval(() => void poll(), POLL_INTERVAL_MS);

    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [queryClient]);

  return { status, lastPollAt };
}
