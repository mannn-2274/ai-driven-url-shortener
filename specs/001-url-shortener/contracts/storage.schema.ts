/**
 * Storage Schema Definitions
 * 
 * Schemas for Local Storage data structures and validation
 */

import { z } from 'zod';
import { ShortUrlSchema } from './url.types';
import { ClickEventSchema } from './analytics.types';

// ============================================================================
// Local Storage Keys
// ============================================================================

/**
 * Storage keys used in Local Storage
 */
export const STORAGE_KEYS = {
  URLS: 'urls',
  CLICKS: 'clicks',
  SETTINGS: 'settings',
  METADATA: '_metadata'
} as const;

export type StorageKey = typeof STORAGE_KEYS[keyof typeof STORAGE_KEYS];

// ============================================================================
// Storage Schemas
// ============================================================================

/**
 * App Settings Schema
 * User preferences and configuration
 */
export const AppSettingsSchema = z.object({
  /** Theme preference */
  theme: z.enum(['light', 'dark', 'system']).default('system'),
  
  /** Default time range for analytics */
  defaultTimeRange: z.enum(['last7days', 'last30days', 'alltime']).default('last7days'),
  
  /** Show markdown preview */
  showMarkdownPreview: z.boolean().default(true),
  
  /** URLs per page in list view */
  urlsPerPage: z.number().int().min(10).max(100).default(25)
});

export type AppSettings = z.infer<typeof AppSettingsSchema>;

/**
 * Storage Metadata Schema
 * Version tracking and migration support
 */
export const StorageMetadataSchema = z.object({
  /** Schema version */
  version: z.string().regex(/^\d+\.\d+\.\d+$/, 'Must be semantic version'),
  
  /** Last update timestamp */
  lastUpdated: z.string().datetime(),
  
  /** Feature flags */
  features: z.record(z.string(), z.boolean()).optional()
});

export type StorageMetadata = z.infer<typeof StorageMetadataSchema>;

/**
 * URLs Storage Schema
 * Array of ShortUrl entities
 */
export const UrlsStorageSchema = z.array(ShortUrlSchema);

/**
 * Clicks Storage Schema
 * Array of ClickEvent entities
 */
export const ClicksStorageSchema = z.array(ClickEventSchema);

// ============================================================================
// Export Data Schema
// ============================================================================

/**
 * Export Data Schema
 * Format for exporting all application data
 */
export const ExportDataSchema = z.object({
  /** Schema version */
  version: z.string(),
  
  /** Export timestamp */
  exportedAt: z.string().datetime(),
  
  /** Application data */
  data: z.object({
    urls: UrlsStorageSchema,
    clicks: ClicksStorageSchema,
    settings: AppSettingsSchema.optional()
  })
});

export type ExportData = z.infer<typeof ExportDataSchema>;

// ============================================================================
// Storage Interface
// ============================================================================

/**
 * Generic Storage Adapter Interface
 * Provides CRUD operations for entities
 */
export interface StorageAdapter<T> {
  /**
   * Get all entities
   * @returns Array of entities
   */
  getAll(): T[];
  
  /**
   * Get entity by ID
   * @param id - Entity identifier
   * @returns Entity or null if not found
   */
  getById(id: string): T | null;
  
  /**
   * Create new entity
   * @param item - Entity data (without auto-generated fields)
   * @returns Created entity
   */
  create(item: Partial<T>): T;
  
  /**
   * Update existing entity
   * @param id - Entity identifier
   * @param updates - Partial entity data to update
   * @returns Updated entity or null if not found
   */
  update(id: string, updates: Partial<T>): T | null;
  
  /**
   * Delete entity
   * @param id - Entity identifier
   * @returns True if deleted, false if not found
   */
  delete(id: string): boolean;
  
  /**
   * Clear all entities
   */
  clear(): void;
  
  /**
   * Count total entities
   * @returns Number of entities
   */
  count(): number;
}

/**
 * Storage Error Types
 */
export enum StorageErrorType {
  QUOTA_EXCEEDED = 'QUOTA_EXCEEDED',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  NOT_FOUND = 'NOT_FOUND',
  DUPLICATE_KEY = 'DUPLICATE_KEY',
  PARSE_ERROR = 'PARSE_ERROR',
  UNKNOWN = 'UNKNOWN'
}

/**
 * Storage Error
 * Custom error for storage operations
 */
export class StorageError extends Error {
  constructor(
    public type: StorageErrorType,
    message: string,
    public originalError?: unknown
  ) {
    super(message);
    this.name = 'StorageError';
  }
}

// ============================================================================
// Validation Functions
// ============================================================================

/**
 * Validate URLs storage data
 * @param data - Raw data from Local Storage
 * @returns Validation result
 */
export function validateUrlsStorage(data: unknown): {
  success: boolean;
  error?: string;
  data?: z.infer<typeof UrlsStorageSchema>;
} {
  try {
    const validated = UrlsStorageSchema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: `Invalid URLs storage: ${error.errors[0]?.message}`
      };
    }
    return { success: false, error: 'Invalid URLs storage data' };
  }
}

/**
 * Validate clicks storage data
 * @param data - Raw data from Local Storage
 * @returns Validation result
 */
export function validateClicksStorage(data: unknown): {
  success: boolean;
  error?: string;
  data?: z.infer<typeof ClicksStorageSchema>;
} {
  try {
    const validated = ClicksStorageSchema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: `Invalid clicks storage: ${error.errors[0]?.message}`
      };
    }
    return { success: false, error: 'Invalid clicks storage data' };
  }
}

/**
 * Validate app settings
 * @param data - Raw settings data
 * @returns Validation result
 */
export function validateAppSettings(data: unknown): {
  success: boolean;
  error?: string;
  data?: AppSettings;
} {
  try {
    const validated = AppSettingsSchema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: `Invalid settings: ${error.errors[0]?.message}`
      };
    }
    return { success: false, error: 'Invalid settings data' };
  }
}

/**
 * Validate export data
 * @param data - Export data to validate
 * @returns Validation result
 */
export function validateExportData(data: unknown): {
  success: boolean;
  error?: string;
  data?: ExportData;
} {
  try {
    const validated = ExportDataSchema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: `Invalid export data: ${error.errors.map((e: any) => e.message).join(', ')}`
      };
    }
    return { success: false, error: 'Invalid export data' };
  }
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Get storage size estimate
 * @returns Estimated storage size in bytes
 */
export function getStorageSize(): number {
  let total = 0;
  for (const key in localStorage) {
    if (localStorage.hasOwnProperty(key)) {
      total += localStorage[key].length + key.length;
    }
  }
  return total * 2; // UTF-16 encoding (2 bytes per character)
}

/**
 * Get storage size as human-readable string
 * @returns Formatted storage size (e.g., "1.2 MB")
 */
export function getStorageSizeFormatted(): string {
  const bytes = getStorageSize();
  const kb = bytes / 1024;
  const mb = kb / 1024;
  
  if (mb >= 1) {
    return `${mb.toFixed(2)} MB`;
  } else if (kb >= 1) {
    return `${kb.toFixed(2)} KB`;
  }
  return `${bytes} bytes`;
}

/**
 * Check if storage is available
 * @returns True if Local Storage is available
 */
export function isStorageAvailable(): boolean {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

/**
 * Get storage quota info
 * @returns Storage quota information if available
 */
export async function getStorageQuota(): Promise<{
  usage: number;
  quota: number;
  available: number;
  percentUsed: number;
} | null> {
  if ('storage' in navigator && 'estimate' in navigator.storage) {
    try {
      const estimate = await navigator.storage.estimate();
      const usage = estimate.usage || 0;
      const quota = estimate.quota || 0;
      return {
        usage,
        quota,
        available: quota - usage,
        percentUsed: quota > 0 ? (usage / quota) * 100 : 0
      };
    } catch {
      return null;
    }
  }
  return null;
}

/**
 * Clear all application data from Local Storage
 * @param confirm - Safety confirmation
 */
export function clearAllData(confirm: boolean = false): void {
  if (!confirm) {
    throw new Error('Must confirm data clearing');
  }
  
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
}

/**
 * Get default app settings
 * @returns Default settings object
 */
export function getDefaultSettings(): AppSettings {
  return AppSettingsSchema.parse({});
}

/**
 * Get storage metadata
 * @returns Current metadata or default
 */
export function getStorageMetadata(): StorageMetadata {
  const raw = localStorage.getItem(STORAGE_KEYS.METADATA);
  if (!raw) {
    const defaultMetadata: StorageMetadata = {
      version: '1.0.0',
      lastUpdated: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.METADATA, JSON.stringify(defaultMetadata));
    return defaultMetadata;
  }
  
  try {
    return StorageMetadataSchema.parse(JSON.parse(raw));
  } catch {
    // Return default if invalid
    return {
      version: '1.0.0',
      lastUpdated: new Date().toISOString()
    };
  }
}

/**
 * Update storage metadata
 * @param updates - Partial metadata updates
 */
export function updateStorageMetadata(updates: Partial<StorageMetadata>): void {
  const current = getStorageMetadata();
  const updated = {
    ...current,
    ...updates,
    lastUpdated: new Date().toISOString()
  };
  
  const validated = StorageMetadataSchema.parse(updated);
  localStorage.setItem(STORAGE_KEYS.METADATA, JSON.stringify(validated));
}
