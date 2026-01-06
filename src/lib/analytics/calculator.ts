/**
 * Analytics Calculator
 * 
 * Calculate analytics metrics and statistics
 */

import type { ShortUrl, ClickEvent, DashboardStats, TopLink, DeviceBreakdown } from '@/types';
import { calculateDeviceBreakdown, groupClicksByDate } from '@/types';
import { format } from 'date-fns';

/**
 * Calculate dashboard statistics
 */
export function calculateDashboardStats(urls: ShortUrl[], clicks: ClickEvent[]): DashboardStats {
  const totalUrls = urls.length;
  const totalClicks = clicks.length;
  const averageClicksPerUrl = totalUrls > 0 ? totalClicks / totalUrls : 0;
  
  // Top 5 links by click count
  const topLinks: TopLink[] = urls
    .sort((a, b) => b.clickCount - a.clickCount)
    .slice(0, 5)
    .map(url => ({
      shortCode: url.shortCode,
      originalUrl: url.originalUrl,
      clickCount: url.clickCount,
      createdAt: url.createdAt
    }));
  
  // Clicks by day
  const clicksByDay = groupClicksByDate(clicks);
  
  // Clicks by week
  const clicksByWeek = clicks.reduce((acc, click) => {
    const week = format(new Date(click.timestamp), "yyyy-'W'II");
    acc[week] = (acc[week] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return {
    totalUrls,
    totalClicks,
    averageClicksPerUrl,
    topLinks,
    clicksByDay,
    clicksByWeek
  };
}

/**
 * Calculate click trend for date range
 */
export function calculateClickTrend(clicks: ClickEvent[], days: number): Array<{ date: string; clicks: number }> {
  const clicksByDay = groupClicksByDate(clicks);
  const trend: Array<{ date: string; clicks: number }> = [];
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = format(date, 'yyyy-MM-dd');
    trend.push({
      date: dateStr,
      clicks: clicksByDay[dateStr] || 0
    });
  }
  
  return trend;
}
