/**
 * useUrls Hook
 * 
 * React hook for managing URLs
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { ShortUrl, CreateShortUrlInput } from '@/types';
import { getAllUrls, createUrl, updateUrl, deleteUrl, getUrlByShortCode } from '@/lib/storage/urlStorage';

export function useUrls() {
  const [urls, setUrls] = useState<ShortUrl[]>([]);
  const [loading, setLoading] = useState(true);

  // Load URLs on mount
  useEffect(() => {
    loadUrls();
  }, []);

  const loadUrls = useCallback(() => {
    setLoading(true);
    const loadedUrls = getAllUrls();
    setUrls(loadedUrls);
    setLoading(false);
  }, []);

  const addUrl = useCallback(async (input: Omit<CreateShortUrlInput, 'shortCode'> & { customShortCode?: string }) => {
    try {
      const newUrl = createUrl(input);
      setUrls(prev => [...prev, newUrl]);
      return { success: true, data: newUrl };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }, []);

  const editUrl = useCallback((id: string, updates: Partial<ShortUrl>) => {
    const updated = updateUrl(id, updates);
    if (updated) {
      setUrls(prev => prev.map(url => url.id === id ? updated : url));
      return { success: true, data: updated };
    }
    return { success: false, error: 'URL not found' };
  }, []);

  const removeUrl = useCallback((id: string) => {
    const deleted = deleteUrl(id);
    if (deleted) {
      setUrls(prev => prev.filter(url => url.id !== id));
      return { success: true };
    }
    return { success: false, error: 'URL not found' };
  }, []);

  const findByShortCode = useCallback((shortCode: string) => {
    return getUrlByShortCode(shortCode);
  }, []);

  return {
    urls,
    loading,
    addUrl,
    editUrl,
    removeUrl,
    findByShortCode,
    refreshUrls: loadUrls
  };
}
