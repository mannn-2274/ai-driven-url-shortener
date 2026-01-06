/**
 * URL Storage
 * 
 * Storage operations for short URLs
 */

import type { ShortUrl, CreateShortUrlInput } from '@/types';
import { STORAGE_KEYS, validateShortUrl } from '@/types';
import { StorageError } from './storageAdapter';
import { generateUniqueShortCode } from '../generators/shortCodeGenerator';
import { v4 as uuidv4 } from 'uuid';

/**
 * Get all URLs from storage
 */
export function getAllUrls(): ShortUrl[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.URLS);
    if (!data) return [];
    
    const urls = JSON.parse(data);
    return Array.isArray(urls) ? urls : [];
  } catch (error) {
    console.error('Failed to get URLs:', error);
    return [];
  }
}

/**
 * Get URL by ID
 */
export function getUrlById(id: string): ShortUrl | null {
  const urls = getAllUrls();
  return urls.find(url => url.id === id) || null;
}

/**
 * Get URL by short code
 */
export function getUrlByShortCode(shortCode: string): ShortUrl | null {
  const urls = getAllUrls();
  return urls.find(url => url.shortCode === shortCode) || null;
}

/**
 * Create new short URL
 */
export function createUrl(input: Omit<CreateShortUrlInput, 'shortCode'> & { customShortCode?: string }): ShortUrl {
  const urls = getAllUrls();
  const existingCodes = new Set(urls.map(u => u.shortCode));
  
  // Generate or use custom short code
  const shortCode = input.customShortCode || generateUniqueShortCode(existingCodes);
  
  // Check for duplicate short code
  if (existingCodes.has(shortCode)) {
    throw new StorageError(`Short code "${shortCode}" already exists`, 'DUPLICATE_KEY');
  }
  
  const newUrl: ShortUrl = {
    id: uuidv4(),
    shortCode,
    originalUrl: input.originalUrl,
    description: input.description || null,
    createdAt: new Date().toISOString(),
    clickCount: 0
  };
  
  // Validate
  const validation = validateShortUrl(newUrl);
  if (!validation.success) {
    throw new StorageError(validation.error || 'Invalid URL data', 'VALIDATION_ERROR');
  }
  
  // Save
  urls.push(newUrl);
  saveUrls(urls);
  
  return newUrl;
}

/**
 * Update URL
 */
export function updateUrl(id: string, updates: Partial<ShortUrl>): ShortUrl | null {
  const urls = getAllUrls();
  const index = urls.findIndex(url => url.id === id);
  
  if (index === -1) return null;
  
  urls[index] = { ...urls[index], ...updates };
  saveUrls(urls);
  
  return urls[index];
}

/**
 * Delete URL
 */
export function deleteUrl(id: string): boolean {
  const urls = getAllUrls();
  const filtered = urls.filter(url => url.id !== id);
  
  if (filtered.length === urls.length) return false;
  
  saveUrls(filtered);
  return true;
}

/**
 * Increment click count
 */
export function incrementClickCount(urlId: string): void {
  const url = getUrlById(urlId);
  if (url) {
    updateUrl(urlId, { clickCount: url.clickCount + 1 });
  }
}

/**
 * Save URLs to storage
 */
function saveUrls(urls: ShortUrl[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.URLS, JSON.stringify(urls));
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      throw new StorageError('Storage quota exceeded', 'QUOTA_EXCEEDED');
    }
    throw new StorageError('Failed to save URLs', 'UNKNOWN');
  }
}

/**
 * Clear all URLs
 */
export function clearAllUrls(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEYS.URLS);
  }
}
