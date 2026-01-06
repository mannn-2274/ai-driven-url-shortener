/**
 * useAnalytics Hook
 * 
 * React hook for analytics data
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { ClickEvent, CreateClickEventInput, DashboardStats } from '@/types';
import { getAllClicks, getClicksByUrlId, createClick } from '@/lib/storage/analyticsStorage';
import { getAllUrls } from '@/lib/storage/urlStorage';
import { calculateDashboardStats } from '@/lib/analytics/calculator';

export function useAnalytics(urlId?: string) {
  const [clicks, setClicks] = useState<ClickEvent[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [urlId]);

  const loadAnalytics = useCallback(() => {
    setLoading(true);
    
    const allClicks = urlId ? getClicksByUrlId(urlId) : getAllClicks();
    setClicks(allClicks);
    
    // Calculate dashboard stats if no specific URL
    if (!urlId) {
      const urls = getAllUrls();
      const dashboardStats = calculateDashboardStats(urls, allClicks);
      setStats(dashboardStats);
    }
    
    setLoading(false);
  }, [urlId]);

  const trackClick = useCallback(async (input: CreateClickEventInput) => {
    try {
      const newClick = createClick(input);
      setClicks(prev => [...prev, newClick]);
      return { success: true, data: newClick };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }, []);

  return {
    clicks,
    stats,
    loading,
    trackClick,
    refreshAnalytics: loadAnalytics
  };
}
