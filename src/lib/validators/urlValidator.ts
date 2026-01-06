/**
 * URL Validator
 * 
 * Validation functions for URLs
 */

import { validateUrl as validateUrlSchema, validateShortCode as validateShortCodeSchema } from '@/types';

/**
 * Validate URL format
 */
export function validateUrl(url: string): { valid: boolean; error?: string } {
  const result = validateUrlSchema(url);
  return {
    valid: result.success,
    error: result.error
  };
}

/**
 * Validate short code format
 */
export function validateShortCode(code: string): { valid: boolean; error?: string } {
  const result = validateShortCodeSchema(code);
  return {
    valid: result.success,
    error: result.error
  };
}

/**
 * Check if URL is from same domain (prevent recursion)
 */
export function isSameDomain(url: string, currentDomain: string = typeof window !== 'undefined' ? window.location.origin : ''): boolean {
  try {
    const urlObj = new URL(url);
    const currentObj = new URL(currentDomain);
    return urlObj.origin === currentObj.origin;
  } catch {
    return false;
  }
}
