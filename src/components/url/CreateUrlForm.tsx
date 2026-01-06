/**
 * Create URL Form Component
 * 
 * Form for creating new short URLs
 */

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { validateUrl } from '@/types';
import type { ShortUrl } from '@/types';

interface CreateUrlFormProps {
  onSuccess?: (url: ShortUrl) => void;
}

export function CreateUrlForm({ onSuccess }: CreateUrlFormProps) {
  const [url, setUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validate URL
    const validation = validateUrl(url);
    if (!validation.success) {
      setError(validation.error || 'Invalid URL');
      return;
    }

    setLoading(true);

    try {
      // Import dynamically to avoid SSR issues
      const { createUrl } = await import('@/lib/storage/urlStorage');
      
      const newUrl = createUrl({
        originalUrl: url,
        description: description || null,
        customShortCode: customCode || undefined
      });

      toast({
        title: 'Success!',
        description: 'Short URL created successfully',
      });

      // Reset form
      setUrl('');
      setCustomCode('');
      setDescription('');

      // Call success callback
      if (onSuccess) {
        onSuccess(newUrl);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to create short URL');
      toast({
        title: 'Error',
        description: err.message || 'Failed to create short URL',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Short URL</CardTitle>
        <CardDescription>
          Enter a long URL to generate a short link
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="url" className="block text-sm font-medium mb-2">
              Original URL *
            </label>
            <Input
              id="url"
              type="url"
              placeholder="https://example.com/very/long/url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="customCode" className="block text-sm font-medium mb-2">
              Custom Short Code (Optional)
            </label>
            <Input
              id="customCode"
              type="text"
              placeholder="my-link"
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
              pattern="[a-zA-Z0-9_-]{6,8}"
              maxLength={8}
            />
            <p className="text-xs text-muted-foreground mt-1">
              6-8 characters, alphanumeric with - or _
            </p>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium mb-2">
              Description (Optional)
            </label>
            <textarea
              id="description"
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Add a description (supports Markdown)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={500}
            />
            <p className="text-xs text-muted-foreground mt-1">
              {description.length}/500 characters
            </p>
          </div>

          {error && (
            <div className="bg-destructive/10 text-destructive px-3 py-2 rounded-md text-sm">
              {error}
            </div>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Creating...' : 'Shorten URL'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
