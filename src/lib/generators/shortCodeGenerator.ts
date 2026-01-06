/**
 * Short Code Generator
 * 
 * Generates unique short codes for URLs
 */

import { nanoid, customAlphabet } from 'nanoid';

/**
 * Default short code length
 */
const SHORT_CODE_LENGTH = 6;

/**
 * Custom alphabet (alphanumeric + hyphen + underscore)
 */
const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_-';

/**
 * Generate a unique short code
 * @param length - Length of the short code (default: 6)
 * @returns Generated short code
 */
export function generateShortCode(length: number = SHORT_CODE_LENGTH): string {
  return nanoid(length);
}

/**
 * Generate a custom short code with specific alphabet
 * @param length - Length of the short code
 * @returns Generated short code using custom alphabet
 */
export function generateCustomShortCode(length: number = SHORT_CODE_LENGTH): string {
  const customNanoid = customAlphabet(ALPHABET, length);
  return customNanoid();
}

/**
 * Check if short code is valid format
 * @param code - Short code to validate
 * @returns True if valid format
 */
export function isValidShortCode(code: string): boolean {
  return /^[a-zA-Z0-9_-]{6,8}$/.test(code);
}

/**
 * Generate unique short code with collision check
 * @param existingCodes - Set of existing short codes
 * @param maxAttempts - Maximum number of generation attempts
 * @returns Unique short code
 * @throws Error if unable to generate unique code
 */
export function generateUniqueShortCode(
  existingCodes: Set<string>,
  maxAttempts: number = 10
): string {
  for (let i = 0; i < maxAttempts; i++) {
    const code = generateShortCode();
    if (!existingCodes.has(code)) {
      return code;
    }
  }
  
  // If collision after maxAttempts, use longer code
  for (let i = 0; i < maxAttempts; i++) {
    const code = generateShortCode(8);
    if (!existingCodes.has(code)) {
      return code;
    }
  }
  
  throw new Error('Unable to generate unique short code after maximum attempts');
}
