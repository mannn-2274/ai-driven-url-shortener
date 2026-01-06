/**
 * URL Card Component
 * 
 * Card displaying a single short URL with actions
 */

'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CopyButton } from './CopyButton';
import { MarkdownRenderer } from '@/components/markdown/MarkdownRenderer';
import type { ShortUrl } from '@/types';
import { formatDate } from '@/lib/utils/date';
import { formatUrlForDisplay } from '@/lib/utils/format';

interface UrlCardProps {
  url: ShortUrl;
  onDelete?: (id: string) => void;
}

export function UrlCard({ url, onDelete }: UrlCardProps) {
  const shortUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/${url.shortCode}`
    : `/${url.shortCode}`;

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-3">
          {/* Short URL */}
          <div className="flex items-center justify-between gap-2">
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-semibold text-primary hover:underline font-mono"
            >
              /{url.shortCode}
            </a>
            <CopyButton text={shortUrl} />
          </div>

          {/* Original URL */}
          <div>
            <p className="text-sm text-muted-foreground mb-1">Original URL:</p>
            <a
              href={url.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:underline break-all"
            >
              {formatUrlForDisplay(url.originalUrl, 80)}
            </a>
          </div>

          {/* Description */}
          {url.description && (
            <div>
              <p className="text-sm text-muted-foreground mb-1">Description:</p>
              <MarkdownRenderer content={url.description} className="text-sm" />
            </div>
          )}

          {/* Stats */}
          <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t">
            <div className="flex items-center gap-4">
              <span>
                <span className="font-semibold text-foreground">{url.clickCount}</span> clicks
              </span>
              <span>Created {formatDate(url.createdAt)}</span>
            </div>
            
            {onDelete && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(url.id)}
                className="text-destructive hover:text-destructive"
              >
                Delete
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
