/**
 * 404 Not Found Page
 */

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>404 - Page Not Found</CardTitle>
          <CardDescription>
            The page you're looking for doesn't exist
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            This could be because the short URL is invalid or has been removed.
          </p>
          <div className="flex gap-2">
            <Link href="/">
              <Button>Go to Dashboard</Button>
            </Link>
            <Link href="/create">
              <Button variant="outline">Create Short URL</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
