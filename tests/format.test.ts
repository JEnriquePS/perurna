import { describe, it, expect } from 'vitest';
import {
  formatVotes,
  formatPct,
  formatRelativeTime,
  formatDelta,
  getDeltaColor,
} from '../src/lib/format';

describe('formatVotes', () => {
  it('formats 2635115 as "2\'635,115"', () => {
    expect(formatVotes(2_635_115)).toBe("2'635,115");
  });

  it('formats 0 as "0"', () => {
    expect(formatVotes(0)).toBe('0');
  });

  it('formats 1000000 correctly', () => {
    expect(formatVotes(1_000_000)).toBe("1'000,000");
  });

  it('formats thousands without apostrophe', () => {
    expect(formatVotes(123_456)).toBe('123,456');
  });

  it('formats small numbers without separator', () => {
    expect(formatVotes(999)).toBe('999');
  });
});

describe('formatPct', () => {
  it('formats 17.04 with 2 decimals as "17.04%"', () => {
    expect(formatPct(17.04, 2)).toBe('17.04%');
  });

  it('uses 2 decimal places by default', () => {
    expect(formatPct(50)).toBe('50.00%');
  });

  it('respects custom decimals parameter', () => {
    expect(formatPct(12.5, 1)).toBe('12.5%');
  });
});

describe('formatRelativeTime', () => {
  it('returns a Spanish relative time string', () => {
    const result = formatRelativeTime(new Date());
    expect(typeof result).toBe('string');
    expect(result.length).toBeGreaterThan(0);
  });

  it('accepts a string date', () => {
    const result = formatRelativeTime(new Date().toISOString());
    expect(typeof result).toBe('string');
  });
});

describe('formatDelta', () => {
  it('formats positive votes delta with up arrow', () => {
    const result = formatDelta(4258, 'votes');
    expect(result).toContain('▲');
    expect(result).toContain('4,258');
  });

  it('formats negative votes delta with down arrow', () => {
    const result = formatDelta(-890, 'votes');
    expect(result).toContain('▼');
  });

  it('formats zero with dash', () => {
    const result = formatDelta(0, 'votes');
    expect(result).toContain('─');
  });

  it('formats pct delta correctly', () => {
    const result = formatDelta(0.02, 'pct');
    expect(result).toContain('▲');
    expect(result).toContain('%');
  });

  it('formats negative pct delta with down arrow', () => {
    const result = formatDelta(-0.06, 'pct');
    expect(result).toContain('▼');
    expect(result).toContain('%');
  });
});

describe('getDeltaColor', () => {
  it('returns green class for positive delta', () => {
    expect(getDeltaColor(1)).toBe('text-[#22C55E]');
  });

  it('returns red class for negative delta', () => {
    expect(getDeltaColor(-1)).toBe('text-[#EF4444]');
  });

  it('returns yellow class for zero delta', () => {
    expect(getDeltaColor(0)).toBe('text-[#EAB308]');
  });
});
