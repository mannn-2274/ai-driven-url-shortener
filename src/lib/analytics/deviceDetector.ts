/**
 * Device Detector
 * 
 * Detect device type from User-Agent
 */

import UAParser from 'ua-parser-js';
import type { DeviceType } from '@/types';

/**
 * Detect device type from User-Agent string
 */
export function detectDeviceType(userAgent?: string): DeviceType {
  if (!userAgent && typeof window !== 'undefined') {
    userAgent = window.navigator.userAgent;
  }
  
  if (!userAgent) return 'unknown';
  
  const parser = new UAParser(userAgent);
  const device = parser.getDevice();
  
  if (device.type === 'mobile' || device.type === 'tablet') {
    return 'mobile';
  } else if (device.type === 'console' || device.type === 'wearable' || device.type === 'embedded') {
    return 'unknown';
  }
  
  return 'desktop';
}

/**
 * Get current device type
 */
export function getCurrentDeviceType(): DeviceType {
  if (typeof window === 'undefined') return 'unknown';
  return detectDeviceType(window.navigator.userAgent);
}
