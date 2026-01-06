/**
 * Analytics Storage
 * 
 * Storage operations for click events
 */

import type { ClickEvent, CreateClickEventInput } from '@/types';
import { STORAGE_KEYS, validateClickEvent } from '@/types';
import { StorageError } from './storageAdapter';
import { v4 as uuidv4 } from 'uuid';

/**
 * Get all click events
 */
export function getAllClicks(): ClickEvent[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CLICKS);
    if (!data) return [];
    
    const clicks = JSON.parse(data);
    return Array.isArray(clicks) ? clicks : [];
  } catch (error) {
    console.error('Failed to get clicks:', error);
    return [];
  }
}

/**
 * Get clicks by URL ID
 */
export function getClicksByUrlId(urlId: string): ClickEvent[] {
  const clicks = getAllClicks();
  return clicks.filter(click => click.urlId === urlId);
}

/**
 * Create new click event
 */
export function createClick(input: CreateClickEventInput): ClickEvent {
  const newClick: ClickEvent = {
    id: uuidv4(),
    urlId: input.urlId,
    timestamp: input.timestamp || new Date().toISOString(),
    deviceType: input.deviceType,
    referrer: input.referrer || null
  };
  
  // Validate
  const validation = validateClickEvent(newClick);
  if (!validation.success) {
    throw new StorageError(validation.error || 'Invalid click data', 'VALIDATION_ERROR');
  }
  
  // Save
  const clicks = getAllClicks();
  clicks.push(newClick);
  saveClicks(clicks);
  
  return newClick;
}

/**
 * Save clicks to storage
 */
function saveClicks(clicks: ClickEvent[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CLICKS, JSON.stringify(clicks));
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      throw new StorageError('Storage quota exceeded', 'QUOTA_EXCEEDED');
    }
    throw new StorageError('Failed to save clicks', 'UNKNOWN');
  }
}

/**
 * Clear all clicks
 */
export function clearAllClicks(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEYS.CLICKS);
  }
}
