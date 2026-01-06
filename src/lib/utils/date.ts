/**
 * Date Utilities
 * 
 * Helper functions for date formatting and manipulation
 */

import { format, formatDistance, subDays, subMonths } from 'date-fns';

/**
 * Format date as human-readable string
 */
export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'MMM d, yyyy');
}

/**
 * Format date with time
 */
export function formatDateTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'MMM d, yyyy HH:mm');
}

/**
 * Get relative time (e.g., "2 days ago")
 */
export function getRelativeTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return formatDistance(dateObj, new Date(), { addSuffix: true });
}

/**
 * Get date range for time filter
 */
export function getDateRange(range: 'last7days' | 'last30days' | 'alltime'): { start: Date; end: Date } | null {
  const end = new Date();
  
  switch (range) {
    case 'last7days':
      return { start: subDays(end, 7), end };
    case 'last30days':
      return { start: subDays(end, 30), end };
    case 'alltime':
      return null;
    default:
      return { start: subDays(end, 7), end };
  }
}
