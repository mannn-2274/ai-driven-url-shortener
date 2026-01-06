/**
 * Initial State
 * 
 * Default application state for initialization
 */

import type { ShortUrl, ClickEvent, AppSettings } from '@/types';
import { mockUrls } from './mockUrls';
import { mockClicks } from './mockAnalytics';

/**
 * Initial URLs state
 * Uses mock data for development, empty for production
 */
export const initialUrls: ShortUrl[] = 
  process.env.NODE_ENV === 'development' ? mockUrls : [];

/**
 * Initial clicks state
 * Uses mock data for development, empty for production
 */
export const initialClicks: ClickEvent[] = 
  process.env.NODE_ENV === 'development' ? mockClicks : [];

/**
 * Default application settings
 */
export const defaultSettings: AppSettings = {
  theme: 'system',
  defaultTimeRange: 'last7days',
  showMarkdownPreview: true,
  urlsPerPage: 25
};

/**
 * Initial storage version
 */
export const STORAGE_VERSION = '1.0.0';

/**
 * Check if initial data should be loaded
 * Returns true if storage is empty or in development mode
 */
export function shouldLoadInitialData(): boolean {
  if (typeof window === 'undefined') return false;
  
  try {
    const urlsData = localStorage.getItem('urls');
    return !urlsData || urlsData === '[]';
  } catch {
    return false;
  }
}
