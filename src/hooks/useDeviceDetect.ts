/**
 * useDeviceDetect Hook
 * 
 * React hook for device detection
 */

'use client';

import { useState, useEffect } from 'react';
import type { DeviceType } from '@/types';
import { getCurrentDeviceType } from '@/lib/analytics/deviceDetector';

export function useDeviceDetect() {
  const [deviceType, setDeviceType] = useState<DeviceType>('unknown');

  useEffect(() => {
    setDeviceType(getCurrentDeviceType());
  }, []);

  return deviceType;
}
