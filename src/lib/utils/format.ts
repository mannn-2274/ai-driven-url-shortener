/**
 * Format Utilities
 * 
 * Helper functions for formatting text and numbers
 */

/**
 * Truncate text to specified length
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
}

/**
 * Format number with commas
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format URL for display (remove protocol, truncate if needed)
 */
export function formatUrlForDisplay(url: string, maxLength: number = 50): string {
  try {
    const urlObj = new URL(url);
    const display = urlObj.hostname + urlObj.pathname;
    return truncate(display, maxLength);
  } catch {
    return truncate(url, maxLength);
  }
}
