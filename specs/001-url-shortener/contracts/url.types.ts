/**
 * URL Entity Type Definitions
 * 
 * Core types for short URL management
 */

import { z } from 'zod';

// ============================================================================
// Schemas (Runtime Validation)
// ============================================================================

/**
 * Short URL Schema
 * Represents a shortened URL with metadata
 */
export const ShortUrlSchema = z.object({
  /** Unique identifier (UUID v4) */
  id: z.string().uuid(),
  
  /** Short code identifier (6-8 alphanumeric characters) */
  shortCode: z.string()
    .min(6, 'Short code must be at least 6 characters')
    .max(8, 'Short code must be at most 8 characters')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Short code must contain only alphanumeric characters, hyphens, and underscores'),
  
  /** Original long URL */
  originalUrl: z.string()
    .url('Please enter a valid URL')
    .max(2000, 'URL is too long (max 2000 characters)'),
  
  /** Optional markdown description */
  description: z.string()
    .max(500, 'Description must be at most 500 characters')
    .nullable()
    .optional(),
  
  /** ISO 8601 timestamp of creation */
  createdAt: z.string().datetime(),
  
  /** Total number of clicks */
  clickCount: z.number().int().nonnegative().default(0)
});

/**
 * URL Input Schema
 * Validation for user-provided URL input
 */
export const UrlInputSchema = z.string()
  .min(1, 'URL is required')
  .url('Please enter a valid URL')
  .max(2000, 'URL is too long (max 2000 characters)')
  .refine(
    (url) => {
      try {
        const parsed = new URL(url);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
      } catch {
        return false;
      }
    },
    { message: 'URL must use http:// or https://' }
  );

/**
 * Short Code Schema
 * Validation for short code format
 */
export const ShortCodeSchema = z.string()
  .min(6, 'Short code must be at least 6 characters')
  .max(8, 'Short code must be at most 8 characters')
  .regex(/^[a-zA-Z0-9_-]+$/, 'Short code must contain only alphanumeric characters, hyphens, and underscores');

// ============================================================================
// TypeScript Types (Compile-time Safety)
// ============================================================================

/**
 * ShortUrl Entity
 * Inferred from Zod schema for type safety
 */
export type ShortUrl = z.infer<typeof ShortUrlSchema>;

/**
 * Create ShortUrl Input
 * Data required to create a new short URL
 */
export type CreateShortUrlInput = Omit<ShortUrl, 'id' | 'createdAt' | 'clickCount'> & {
  /** Optional custom short code (if not provided, will be auto-generated) */
  customShortCode?: string;
};

/**
 * Update ShortUrl Input
 * Data allowed to be updated on existing URL
 */
export type UpdateShortUrlInput = Partial<Pick<ShortUrl, 'description'>>;

/**
 * ShortUrl Summary
 * Lightweight version for list views
 */
export interface ShortUrlSummary {
  id: string;
  shortCode: string;
  originalUrl: string;
  createdAt: string;
  clickCount: number;
}

/**
 * ShortUrl Detail
 * Full version with computed fields for detail views
 */
export interface ShortUrlDetail extends ShortUrl {
  /** Full short URL (e.g., https://short.ly/abc123) */
  fullShortUrl: string;
  
  /** Truncated original URL for display */
  truncatedOriginalUrl: string;
  
  /** Human-readable creation date */
  formattedCreatedAt: string;
  
  /** Has received clicks */
  hasClicks: boolean;
}

// ============================================================================
// Validation Functions
// ============================================================================

/**
 * Validate URL input
 * @param input - URL string to validate
 * @returns Validation result with error message if invalid
 */
export function validateUrl(input: string): { 
  success: boolean; 
  error?: string;
  data?: string;
} {
  try {
    const validated = UrlInputSchema.parse(input);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { 
        success: false, 
        error: error.errors[0]?.message || 'Invalid URL' 
      };
    }
    return { success: false, error: 'Invalid URL' };
  }
}

/**
 * Validate short code format
 * @param code - Short code to validate
 * @returns Validation result
 */
export function validateShortCode(code: string): {
  success: boolean;
  error?: string;
  data?: string;
} {
  try {
    const validated = ShortCodeSchema.parse(code);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.errors[0]?.message || 'Invalid short code'
      };
    }
    return { success: false, error: 'Invalid short code' };
  }
}

/**
 * Validate ShortUrl object
 * @param data - ShortUrl data to validate
 * @returns Validation result
 */
export function validateShortUrl(data: unknown): {
  success: boolean;
  error?: string;
  data?: ShortUrl;
} {
  try {
    const validated = ShortUrlSchema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.errors.map(e => e.message).join(', ')
      };
    }
    return { success: false, error: 'Invalid ShortUrl data' };
  }
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Create ShortUrl detail from entity
 * @param url - ShortUrl entity
 * @param baseUrl - Base URL for short links (e.g., 'https://short.ly')
 * @returns ShortUrl detail with computed fields
 */
export function toShortUrlDetail(
  url: ShortUrl, 
  baseUrl: string = typeof window !== 'undefined' ? window.location.origin : ''
): ShortUrlDetail {
  return {
    ...url,
    fullShortUrl: `${baseUrl}/${url.shortCode}`,
    truncatedOriginalUrl: url.originalUrl.length > 50 
      ? url.originalUrl.substring(0, 47) + '...' 
      : url.originalUrl,
    formattedCreatedAt: new Date(url.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }),
    hasClicks: url.clickCount > 0
  };
}

/**
 * Create ShortUrl summary from entity
 * @param url - ShortUrl entity
 * @returns Lightweight summary for list views
 */
export function toShortUrlSummary(url: ShortUrl): ShortUrlSummary {
  return {
    id: url.id,
    shortCode: url.shortCode,
    originalUrl: url.originalUrl,
    createdAt: url.createdAt,
    clickCount: url.clickCount
  };
}
