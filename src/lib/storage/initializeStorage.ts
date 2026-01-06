/**
 * Initialize Storage
 * 
 * Initialize application storage with default data
 */

import { STORAGE_KEYS, isStorageAvailable } from '@/types';
import { initialUrls, initialClicks, defaultSettings, shouldLoadInitialData } from '@/data/initialState';

/**
 * Initialize storage with default data if empty
 */
export function initializeStorage(): void {
  if (!isStorageAvailable()) {
    console.warn('Local Storage is not available');
    return;
  }
  
  // Only load initial data if storage is empty
  if (shouldLoadInitialData()) {
    localStorage.setItem(STORAGE_KEYS.URLS, JSON.stringify(initialUrls));
    localStorage.setItem(STORAGE_KEYS.CLICKS, JSON.stringify(initialClicks));
  }
  
  // Always ensure settings exist
  if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(defaultSettings));
  }
}

/**
 * Check if storage is initialized
 */
export function isStorageInitialized(): boolean {
  if (!isStorageAvailable()) return false;
  
  return (
    localStorage.getItem(STORAGE_KEYS.URLS) !== null &&
    localStorage.getItem(STORAGE_KEYS.CLICKS) !== null
  );
}
