/**
 * Type Definitions Index
 * 
 * Central export point for all application types
 */

// URL Types
export type {
  ShortUrl,
  CreateShortUrlInput,
  UpdateShortUrlInput,
  ShortUrlSummary,
  ShortUrlDetail
} from './url.types';

export {
  ShortUrlSchema,
  UrlInputSchema,
  ShortCodeSchema,
  validateUrl,
  validateShortCode,
  validateShortUrl,
  toShortUrlDetail,
  toShortUrlSummary
} from './url.types';

// Analytics Types
export type {
  DeviceType,
  TimeRange,
  ClickEvent,
  CreateClickEventInput,
  DeviceBreakdown,
  TimeRangeStats,
  ClickTrendData,
  AnalyticsData,
  TopLink,
  DashboardStats,
  AnalyticsFilter
} from './analytics.types';

export {
  DEVICE_TYPES,
  TIME_RANGES,
  DeviceTypeSchema,
  TimeRangeSchema,
  ClickEventSchema,
  validateClickEvent,
  validateClickEvents,
  calculateDeviceBreakdown,
  groupClicksByDate,
  toClickTrendData,
  getTimeRangeLabel,
  getTimeRangeDays,
  formatPercentage,
  formatNumber
} from './analytics.types';

// Storage Types
export type {
  StorageKey,
  AppSettings,
  StorageMetadata,
  ExportData,
  StorageAdapter
} from './storage.types';

export {
  STORAGE_KEYS,
  AppSettingsSchema,
  StorageMetadataSchema,
  UrlsStorageSchema,
  ClicksStorageSchema,
  ExportDataSchema,
  StorageErrorType,
  StorageError,
  validateUrlsStorage,
  validateClicksStorage,
  validateAppSettings,
  validateExportData,
  getStorageSize,
  getStorageSizeFormatted,
  isStorageAvailable,
  getStorageQuota,
  clearAllData,
  getDefaultSettings,
  getStorageMetadata,
  updateStorageMetadata
} from './storage.types';
