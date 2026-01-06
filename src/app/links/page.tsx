/**
 * Links Page
 * 
 * Displays all user's short URLs
 */

'use client';

import { useEffect } from 'react';
import { useUrls } from '@/hooks/useUrls';
import { UrlList } from '@/components/url/UrlList';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { initializeStorage } from '@/lib/storage/initializeStorage';

export default function LinksPage() {
  const { urls, loading, removeUrl, refreshUrls } = useUrls();

  useEffect(() => {
    initializeStorage();
  }, []);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this URL?')) {
      removeUrl(id);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Links</h1>
          <p className="text-muted-foreground">
            Manage all your short URLs
          </p>
        </div>
        <Link href="/create">
          <Button>Create New</Button>
        </Link>
      </div>

      <UrlList urls={urls} onDelete={handleDelete} />
    </div>
  );
}
