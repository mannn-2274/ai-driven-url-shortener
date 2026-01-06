/**
 * Analytics Page
 * 
 * Detailed analytics with device breakdown
 */

'use client';

import { useEffect } from 'react';
import { useAnalytics } from '@/hooks/useAnalytics';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { initializeStorage } from '@/lib/storage/initializeStorage';
import { calculateDeviceBreakdown } from '@/types';

export default function AnalyticsPage() {
  const { clicks, loading } = useAnalytics();

  useEffect(() => {
    initializeStorage();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const deviceBreakdown = calculateDeviceBreakdown(clicks);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Analytics</h1>
        <p className="text-muted-foreground">
          Detailed click analytics and insights
        </p>
      </div>

      {/* Device Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Device Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Mobile</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${deviceBreakdown.mobile.percentage}%` }}
                  />
                </div>
                <span className="text-sm font-semibold w-16 text-right">
                  {deviceBreakdown.mobile.count} ({deviceBreakdown.mobile.percentage.toFixed(1)}%)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Desktop</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${deviceBreakdown.desktop.percentage}%` }}
                  />
                </div>
                <span className="text-sm font-semibold w-16 text-right">
                  {deviceBreakdown.desktop.count} ({deviceBreakdown.desktop.percentage.toFixed(1)}%)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Unknown</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-muted rounded-full h-2">
                  <div 
                    className="bg-muted-foreground h-2 rounded-full"
                    style={{ width: `${deviceBreakdown.unknown.percentage}%` }}
                  />
                </div>
                <span className="text-sm font-semibold w-16 text-right">
                  {deviceBreakdown.unknown.count} ({deviceBreakdown.unknown.percentage.toFixed(1)}%)
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Total Clicks */}
      <Card>
        <CardHeader>
          <CardTitle>Total Click Events</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold">{clicks.length}</p>
          <p className="text-sm text-muted-foreground mt-2">
            Total recorded click events across all URLs
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
