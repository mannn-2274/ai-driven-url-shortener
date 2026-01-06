/**
 * URL Created Display Component
 * 
 * Displays newly created short URL with copy functionality
 */

'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CopyButton } from './CopyButton';
import type { ShortUrl } from '@/types';

interface UrlCreatedDisplayProps {
  url: ShortUrl;
}

export function UrlCreatedDisplay({ url }: UrlCreatedDisplayProps) {
  const shortUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/${url.shortCode}`
    : `/${url.shortCode}`;

  return (
    <Card className="border-green-200 bg-green-50/50">
      <CardHeader>
        <CardTitle className="text-green-700">URL Created Successfully!</CardTitle>
        <CardDescription>
          Your short URL is ready to use
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Short URL
          </label>
          <div className="flex gap-2">
            <Input
              value={shortUrl}
              readOnly
              className="font-mono"
            />
            <CopyButton text={shortUrl} label="Copy" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Original URL
          </label>
          <Input
            value={url.originalUrl}
            readOnly
            className="text-sm"
          />
        </div>

        {url.description && (
          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>
            <p className="text-sm text-muted-foreground">
              {url.description}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
