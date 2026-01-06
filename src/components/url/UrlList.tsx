/**
 * URL List Component
 * 
 * Displays list of all short URLs
 */

'use client';

import { UrlCard } from './UrlCard';
import type { ShortUrl } from '@/types';

interface UrlListProps {
  urls: ShortUrl[];
  onDelete?: (id: string) => void;
}

export function UrlList({ urls, onDelete }: UrlListProps) {
  if (urls.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-semibold mb-2">No URLs yet</h3>
        <p className="text-muted-foreground">
          Create your first short URL to get started
        </p>
      </div>
    );
  }

  const sortedUrls = [...urls].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="space-y-4">
      {sortedUrls.map((url) => (
        <UrlCard key={url.id} url={url} onDelete={onDelete} />
      ))}
    </div>
  );
}
