import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

/**
 * Format votes in Peruvian style.
 * 2635115 → "2'635,115"  (apostrophe = millions separator, comma = thousands)
 */
export function formatVotes(n: number): string {
  if (n === 0) return '0';
  const abs = Math.abs(n);
  const s = abs.toString();

  if (s.length <= 3) return s;
  if (s.length <= 6) {
    // e.g. 123456 → "123,456"
    return s.slice(0, s.length - 3) + ',' + s.slice(-3);
  }
  // 7+ digits: e.g. 2635115 → "2'635,115"
  const units = s.slice(-3);
  const thousands = s.slice(-6, -3);
  const millions = s.slice(0, -6);
  return `${millions}'${thousands},${units}`;
}

/**
 * Format percentage: 17.04 → "17.04%"
 */
export function formatPct(n: number): string {
  const s = n.toFixed(3).replace(/\.?0+$/, '');
  return `${s}%`;
}

/**
 * Format relative time in Spanish: "hace 2 min"
 */
export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return formatDistanceToNow(d, { addSuffix: true, locale: es });
}

/**
 * Format delta with arrow indicator
 * formatDelta(4258, 'votes') → "▲ 4,258"
 * formatDelta(-890, 'votes') → "▼ 890"
 * formatDelta(0.02, 'pct') → "▲ 0.02%"
 */
export function formatDelta(n: number, type: 'votes' | 'pct'): string {
  const arrow = n > 0 ? '▲' : n < 0 ? '▼' : '─';
  const abs = Math.abs(n);
  const formatted = type === 'votes' ? formatVotes(abs) : formatPct(abs);
  return `${arrow} ${formatted}`;
}

/**
 * Get Tailwind color class for a delta value
 */
export function getDeltaColor(n: number): string {
  if (n > 0) return 'text-[#22C55E]';
  if (n < 0) return 'text-[#EF4444]';
  return 'text-[#EAB308]';
}
