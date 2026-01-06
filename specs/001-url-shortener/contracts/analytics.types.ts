/**
 * Analytics Type Definitions
 * 
 * Types for click tracking and analytics data
 */

import { z } from 'zod';

// ============================================================================
// Enums & Constants
// ============================================================================

/**
 * Device Type Enum
 * Categories for device detection
 */
export const DEVICE_TYPES = ['mobile', 'desktop', 'unknown'] as const;

/**
 * Time Range Options
 * Available time range filters for analytics
 */
export const TIME_RANGES = ['last7days', 'last30days', 'alltime'] as const;

// ============================================================================
// Schemas (Runtime Validation)
// ============================================================================

/**
 * Device Type Schema
 */
export const DeviceTypeSchema = z.enum(DEVICE_TYPES);

/**
 * Time Range Schema
 */
export const TimeRangeSchema = z.enum(TIME_RANGES);

/**
 * Click Event Schema
 * Represents a single click/access event
 */
export const ClickEventSchema = z.object({
  /** Unique event identifier (UUID v4) */
  id: z.string().uuid(),
  
  /** Foreign key to ShortUrl */
  urlId: z.string().uuid(),
  
  /** ISO 8601 timestamp of click */
  timestamp: z.string().datetime(),
  
  /** Device type category */
  deviceType: DeviceTypeSchema,
  
  /** Optional referrer URL */
  referrer: z.string().url().nullable().optional()
});

// ============================================================================
// TypeScript Types (Compile-time Safety)
// ============================================================================

/**
 * Device Type
 */
export type DeviceType = z.infer<typeof DeviceTypeSchema>;

/**
 * Time Range
 */
export type TimeRange = z.infer<typeof TimeRangeSchema>;

/**
 * Click Event
 */
export type ClickEvent = z.infer<typeof ClickEventSchema>;

/**
 * Create Click Event Input
 */
export type CreateClickEventInput = Omit<ClickEvent, 'id' | 'timestamp'> & {
  /** Optional custom timestamp (defaults to now) */
  timestamp?: string;
};

/**
 * Device Breakdown
 * Click statistics by device type
 */
export interface DeviceBreakdown {
  mobile: {
    count: number;
    percentage: number;
  };
  desktop: {
    count: number;
    percentage: number;
  };
  unknown: {
    count: number;
    percentage: number;
  };
}

/**
 * Time Range Statistics
 * Stats for a specific time period
 */
export interface TimeRangeStats {
  range: TimeRange;
  clicks: number;
  startDate: string; // ISO 8601
  endDate: string;   // ISO 8601
}

/**
 * Click Trend Data Point
 * Single point in time-series data
 */
export interface ClickTrendData {
  date: string; // YYYY-MM-DD
  clicks: number;
}

/**
 * Analytics Data
 * Complete analytics for URL(s)
 */
export interface AnalyticsData {
  /** Total click count */
  totalClicks: number;
  
  /** Breakdown by device type */
  deviceBreakdown: DeviceBreakdown;
  
  /** Stats for selected time range */
  timeRangeStats: TimeRangeStats;
  
  /** Time-series click data */
  clickTrend: ClickTrendData[];
  
  /** Optional URL-specific data */
  urlId?: string;
}

/**
 * Top Link
 * URL with click statistics for dashboard
 */
export interface TopLink {
  shortCode: string;
  originalUrl: string;
  clickCount: number;
  createdAt: string;
}

/**
 * Dashboard Statistics
 * Aggregated stats for overview
 */
export interface DashboardStats {
  /** Total number of URLs */
  totalUrls: number;
  
  /** Total clicks across all URLs */
  totalClicks: number;
  
  /** Average clicks per URL */
  averageClicksPerUrl: number;
  
  /** Top 5 URLs by click count */
  topLinks: TopLink[];
  
  /** Clicks grouped by day (YYYY-MM-DD -> count) */
  clicksByDay: Record<string, number>;
  
  /** Clicks grouped by week (YYYY-Www -> count) */
  clicksByWeek: Record<string, number>;
}

/**
 * Analytics Filter Options
 * Configuration for analytics queries
 */
export interface AnalyticsFilter {
  /** Filter by specific URL ID */
  urlId?: string;
  
  /** Time range filter */
  timeRange?: TimeRange;
  
  /** Start date for custom range */
  startDate?: string;
  
  /** End date for custom range */
  endDate?: string;
  
  /** Filter by device type */
  deviceType?: DeviceType;
}

// ============================================================================
// Validation Functions
// ============================================================================

/**
 * Validate ClickEvent object
 * @param data - ClickEvent data to validate
 * @returns Validation result
 */
export function validateClickEvent(data: unknown): {
  success: boolean;
  error?: string;
  data?: ClickEvent;
} {
  try {
    const validated = ClickEventSchema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.errors.map((e: any) => e.message).join(', ')
      };
    }
    return { success: false, error: 'Invalid ClickEvent data' };
  }
}

/**
 * Validate array of ClickEvents
 * @param data - Array of ClickEvent data
 * @returns Validation result
 */
export function validateClickEvents(data: unknown): {
  success: boolean;
  error?: string;
  data?: ClickEvent[];
} {
  try {
    const validated = z.array(ClickEventSchema).parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: 'Invalid ClickEvent array'
      };
    }
    return { success: false, error: 'Invalid ClickEvent data' };
  }
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Calculate device breakdown from click events
 * @param clicks - Array of click events
 * @returns Device breakdown with counts and percentages
 */
export function calculateDeviceBreakdown(clicks: ClickEvent[]): DeviceBreakdown {
  const total = clicks.length;
  
  if (total === 0) {
    return {
      mobile: { count: 0, percentage: 0 },
      desktop: { count: 0, percentage: 0 },
      unknown: { count: 0, percentage: 0 }
    };
  }
  
  const counts = clicks.reduce((acc, click) => {
    acc[click.deviceType] = (acc[click.deviceType] || 0) + 1;
    return acc;
  }, {} as Record<DeviceType, number>);
  
  return {
    mobile: {
      count: counts.mobile || 0,
      percentage: ((counts.mobile || 0) / total) * 100
    },
    desktop: {
      count: counts.desktop || 0,
      percentage: ((counts.desktop || 0) / total) * 100
    },
    unknown: {
      count: counts.unknown || 0,
      percentage: ((counts.unknown || 0) / total) * 100
    }
  };
}

/**
 * Group clicks by date
 * @param clicks - Array of click events
 * @returns Record of date -> click count
 */
export function groupClicksByDate(clicks: ClickEvent[]): Record<string, number> {
  return clicks.reduce((acc, click) => {
    const date = new Date(click.timestamp).toISOString().split('T')[0]; // YYYY-MM-DD
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}

/**
 * Convert clicks by date to trend data array
 * @param clicksByDate - Record of date -> count
 * @returns Sorted array of trend data points
 */
export function toClickTrendData(clicksByDate: Record<string, number>): ClickTrendData[] {
  return Object.entries(clicksByDate)
    .map(([date, clicks]) => ({ date, clicks }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * Get date range label
 * @param range - Time range enum
 * @returns Human-readable label
 */
export function getTimeRangeLabel(range: TimeRange): string {
  const labels: Record<TimeRange, string> = {
    last7days: 'Last 7 Days',
    last30days: 'Last 30 Days',
    alltime: 'All Time'
  };
  return labels[range];
}

/**
 * Get date range in days
 * @param range - Time range enum
 * @returns Number of days (null for all time)
 */
export function getTimeRangeDays(range: TimeRange): number | null {
  const days: Record<TimeRange, number | null> = {
    last7days: 7,
    last30days: 30,
    alltime: null
  };
  return days[range];
}

/**
 * Format percentage for display
 * @param value - Percentage value (0-100)
 * @param decimals - Number of decimal places
 * @returns Formatted percentage string
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format large numbers with abbreviations
 * @param value - Number to format
 * @returns Formatted string (e.g., "1.2K", "3.4M")
 */
export function formatNumber(value: number): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  } else if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toString();
}
