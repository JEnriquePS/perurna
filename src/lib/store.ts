const KEY = 'perurna:snapshots';

export interface StoredResult {
  externalId: string;
  votes: number;
  pctValid: number;
  pctEmitted: number;
  rank: number;
}

export interface StoredSnapshot {
  capturedAt: string; // ISO
  actasProcessed: number;
  actasTotal: number;
  pctActasProcessed: number;
  totalValidVotes: number;
  totalBlankVotes: number;
  totalNullVotes: number;
  totalEmittedVotes: number;
  results: StoredResult[];
}

function hashResults(results: StoredResult[]): string {
  const sorted = [...results].sort((a, b) => a.externalId.localeCompare(b.externalId));
  let h = 5381;
  for (const r of sorted) {
    const s = `${r.externalId}:${r.votes}:${r.pctValid}:${r.rank}`;
    for (let i = 0; i < s.length; i++) {
      h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    }
  }
  return h.toString(16);
}

export const store = {
  getAll(): StoredSnapshot[] {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as unknown;
      // Validate it's an array of snapshots with the expected shape
      if (!Array.isArray(parsed) || parsed.length === 0 || !parsed[0].capturedAt || !parsed[0].results) {
        localStorage.removeItem(KEY);
        return [];
      }
      return parsed as StoredSnapshot[];
    } catch {
      localStorage.removeItem(KEY);
      return [];
    }
  },

  addSnapshot(snap: StoredSnapshot): boolean {
    const all = this.getAll();
    const last = all[all.length - 1];
    if (last && hashResults(last.results) === hashResults(snap.results)) {
      return false; // duplicate
    }
    all.push(snap);
    localStorage.setItem(KEY, JSON.stringify(all));
    return true;
  },

  clear(): void {
    localStorage.removeItem(KEY);
  },

  hasData(): boolean {
    return this.getAll().length > 0;
  },
};
