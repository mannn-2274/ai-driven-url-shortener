/**
 * Create Short URL Page
 * 
 * Page for creating new short URLs
 */

'use client';

import { useState, useEffect } from 'react';
import { CreateUrlForm } from '@/components/url/CreateUrlForm';
import { UrlCreatedDisplay } from '@/components/url/UrlCreatedDisplay';
import type { ShortUrl } from '@/types';
import { initializeStorage } from '@/lib/storage/initializeStorage';

export default function CreatePage() {
  const [createdUrl, setCreatedUrl] = useState<ShortUrl | null>(null);

  useEffect(() => {
    initializeStorage();
  }, []);

  const handleSuccess = (url: ShortUrl) => {
    setCreatedUrl(url);
    // Scroll to top to show success message
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Create Short URL</h1>
        <p className="text-muted-foreground">
          Transform long URLs into short, shareable links
        </p>
      </div>

      {createdUrl && (
        <UrlCreatedDisplay url={createdUrl} />
      )}

      <CreateUrlForm onSuccess={handleSuccess} />
    </div>
  );
}
