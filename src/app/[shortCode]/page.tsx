/**
 * Short Code Redirect Page
 * 
 * Handles redirect from short code to original URL and tracks clicks
 */

'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ShortCodePage() {
  const params = useParams();
  const [error, setError] = useState<string | null>(null);
  const [redirecting, setRedirecting] = useState(true);
  const shortCode = params.shortCode as string;

  useEffect(() => {
    const handleRedirect = async () => {
      try {
        // Import dynamically to avoid SSR issues
        const { getUrlByShortCode } = await import('@/lib/storage/urlStorage');
        const { createClick } = await import('@/lib/storage/analyticsStorage');
        const { incrementClickCount } = await import('@/lib/storage/urlStorage');
        const { getCurrentDeviceType } = await import('@/lib/analytics/deviceDetector');

        // Find URL by short code
        const url = getUrlByShortCode(shortCode);

        if (!url) {
          setError('Short URL not found');
          setRedirecting(false);
          return;
        }

        // Track click event
        const deviceType = getCurrentDeviceType();
        const referrer = typeof document !== 'undefined' ? document.referrer : null;

        try {
          await createClick({
            urlId: url.id,
            deviceType,
            referrer: referrer || undefined
          });

          // Increment click count
          incrementClickCount(url.id);
        } catch (clickError) {
          console.error('Failed to track click:', clickError);
          // Continue with redirect even if tracking fails
        }

        // Redirect to original URL
        window.location.href = url.originalUrl;
      } catch (err) {
        console.error('Redirect error:', err);
        setError('Failed to redirect');
        setRedirecting(false);
      }
    };

    if (shortCode) {
      handleRedirect();
    }
  }, [shortCode]);

  if (redirecting) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Redirecting...</CardTitle>
            <CardDescription>
              Please wait while we redirect you to the original URL
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>URL Not Found</CardTitle>
            <CardDescription>
              The short URL you're looking for doesn't exist
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Short code: <span className="font-mono font-bold">{shortCode}</span>
            </p>
            <div className="flex gap-2">
              <Link href="/create">
                <Button>Create Short URL</Button>
              </Link>
              <Link href="/links">
                <Button variant="outline">View All Links</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}
