'use client';

import { useEffect } from 'react';
import { useUrls } from '@/hooks/useUrls';
import { useAnalytics } from '@/hooks/useAnalytics';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { TopLinks } from '@/components/dashboard/TopLinks';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { initializeStorage } from '@/lib/storage/initializeStorage';

export default function DashboardPage() {
  const { urls, loading: urlsLoading } = useUrls();
  const { stats, loading: analyticsLoading } = useAnalytics();

  useEffect(() => {
    initializeStorage();
  }, []);

  const loading = urlsLoading || analyticsLoading;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your URL shortener analytics
          </p>
        </div>
        <Link href="/create">
          <Button>Create Short URL</Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard
          title="Total URLs"
          value={stats?.totalUrls || 0}
          description="All short links created"
        />
        <StatsCard
          title="Total Clicks"
          value={stats?.totalClicks || 0}
          description="Across all links"
        />
        <StatsCard
          title="Average Clicks"
          value={stats?.averageClicksPerUrl.toFixed(1) || '0.0'}
          description="Per URL"
        />
      </div>

      {/* Top Links */}
      <div className="grid gap-6 md:grid-cols-2">
        <TopLinks links={stats?.topLinks || []} />
        
        <div className="space-y-4">
          <Link href="/links">
            <Button variant="outline" className="w-full">
              View All Links
            </Button>
          </Link>
          <Link href="/analytics">
            <Button variant="outline" className="w-full">
              View Detailed Analytics
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
