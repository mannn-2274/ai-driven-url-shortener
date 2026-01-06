# Data Model: URL Shortener

**Feature**: URL Shortener with Click Analytics  
**Date**: 2026-01-05  
**Storage**: Browser Local Storage (client-side only)

## Overview

This document defines the data structures, relationships, and validation rules for the URL shortener application. All data is stored in browser Local Storage as JSON, validated using Zod schemas.

## Entity Definitions

### 1. ShortUrl

Represents a shortened URL with its metadata and analytics.

**Properties**:

| Property | Type | Required | Description | Validation |
|----------|------|----------|-------------|------------|
| `id` | `string` (UUID) | ✅ | Unique identifier | Must be valid UUID v4 |
| `shortCode` | `string` | ✅ | Short URL identifier | 6-8 alphanumeric characters, unique |
| `originalUrl` | `string` | ✅ | Original long URL | Valid URL format, max 2000 chars |
| `description` | `string \| null` | ❌ | Markdown description | Optional, max 500 chars |
| `createdAt` | `string` (ISO 8601) | ✅ | Creation timestamp | ISO 8601 datetime |
| `clickCount` | `number` | ✅ | Total click count | Non-negative integer, default 0 |

**Zod Schema**:
```typescript
import { z } from 'zod';

export const ShortUrlSchema = z.object({
  id: z.string().uuid(),
  shortCode: z.string().min(6).max(8).regex(/^[a-zA-Z0-9_-]+$/),
  originalUrl: z.string().url().max(2000),
  description: z.string().max(500).nullable().optional(),
  createdAt: z.string().datetime(),
  clickCount: z.number().int().nonnegative().default(0)
});

export type ShortUrl = z.infer<typeof ShortUrlSchema>;
```

**Indexes**:
- Primary: `id` (UUID)
- Unique: `shortCode` (for fast lookup)

**Business Rules**:
- `shortCode` must be unique across all URLs
- `originalUrl` cannot be from the same domain (prevent recursion)
- `clickCount` is computed from related ClickEvent records
- `description` supports GitHub Flavored Markdown

**Example**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "shortCode": "abc123",
  "originalUrl": "https://www.example.com/very/long/path/to/resource",
  "description": "**Important**: Documentation link for API reference",
  "createdAt": "2026-01-05T10:30:00.000Z",
  "clickCount": 42
}
```

---

### 2. ClickEvent

Represents a single click/access event for a short URL.

**Properties**:

| Property | Type | Required | Description | Validation |
|----------|------|----------|-------------|------------|
| `id` | `string` (UUID) | ✅ | Unique event identifier | Must be valid UUID v4 |
| `urlId` | `string` (UUID) | ✅ | Foreign key to ShortUrl | Must reference existing ShortUrl.id |
| `timestamp` | `string` (ISO 8601) | ✅ | When click occurred | ISO 8601 datetime |
| `deviceType` | `DeviceType` | ✅ | Device category | Enum: 'mobile', 'desktop', 'unknown' |
| `referrer` | `string \| null` | ❌ | Referrer URL | Optional, URL format if present |

**Zod Schema**:
```typescript
export const DeviceTypeSchema = z.enum(['mobile', 'desktop', 'unknown']);
export type DeviceType = z.infer<typeof DeviceTypeSchema>;

export const ClickEventSchema = z.object({
  id: z.string().uuid(),
  urlId: z.string().uuid(),
  timestamp: z.string().datetime(),
  deviceType: DeviceTypeSchema,
  referrer: z.string().url().nullable().optional()
});

export type ClickEvent = z.infer<typeof ClickEventSchema>;
```

**Indexes**:
- Primary: `id`
- Foreign Key: `urlId` (references ShortUrl.id)
- Index: `timestamp` (for time-range queries)

**Business Rules**:
- `urlId` must reference an existing ShortUrl
- `timestamp` defaults to current time
- `deviceType` detected from User-Agent string
- `referrer` captured from document.referrer

**Example**:
```json
{
  "id": "660e8400-e29b-41d4-a716-446655440000",
  "urlId": "550e8400-e29b-41d4-a716-446655440000",
  "timestamp": "2026-01-05T14:22:33.000Z",
  "deviceType": "mobile",
  "referrer": "https://twitter.com/status/123456"
}
```

---

### 3. DashboardStats (Computed)

Aggregated statistics for the dashboard. This is not stored but computed on-demand from ShortUrl and ClickEvent data.

**Properties**:

| Property | Type | Description |
|----------|------|-------------|
| `totalUrls` | `number` | Count of all ShortUrls |
| `totalClicks` | `number` | Sum of all clicks across all URLs |
| `averageClicksPerUrl` | `number` | Total clicks / total URLs |
| `topLinks` | `TopLink[]` | Top 5 URLs by click count |
| `clicksByDay` | `Record<string, number>` | Clicks grouped by date |
| `clicksByWeek` | `Record<string, number>` | Clicks grouped by week |

**TypeScript Interface**:
```typescript
export interface TopLink {
  shortCode: string;
  originalUrl: string;
  clickCount: number;
  createdAt: string;
}

export interface DashboardStats {
  totalUrls: number;
  totalClicks: number;
  averageClicksPerUrl: number;
  topLinks: TopLink[];
  clicksByDay: Record<string, number>; // YYYY-MM-DD -> count
  clicksByWeek: Record<string, number>; // YYYY-Www -> count
}
```

**Computation Logic**:
```typescript
export function calculateDashboardStats(
  urls: ShortUrl[],
  clicks: ClickEvent[]
): DashboardStats {
  const totalUrls = urls.length;
  const totalClicks = clicks.length;
  const averageClicksPerUrl = totalUrls > 0 ? totalClicks / totalUrls : 0;
  
  // Top 5 links
  const topLinks = urls
    .sort((a, b) => b.clickCount - a.clickCount)
    .slice(0, 5)
    .map(url => ({
      shortCode: url.shortCode,
      originalUrl: url.originalUrl,
      clickCount: url.clickCount,
      createdAt: url.createdAt
    }));
  
  // Clicks by day
  const clicksByDay = clicks.reduce((acc, click) => {
    const day = format(new Date(click.timestamp), 'yyyy-MM-dd');
    acc[day] = (acc[day] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  // Clicks by week
  const clicksByWeek = clicks.reduce((acc, click) => {
    const week = format(new Date(click.timestamp), 'yyyy-\'W\'II');
    acc[week] = (acc[week] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return {
    totalUrls,
    totalClicks,
    averageClicksPerUrl,
    topLinks,
    clicksByDay,
    clicksByWeek
  };
}
```

---

### 4. AnalyticsData (Computed)

Detailed analytics for a specific URL or all URLs.

**Properties**:

| Property | Type | Description |
|----------|------|-------------|
| `totalClicks` | `number` | Total click count |
| `deviceBreakdown` | `DeviceBreakdown` | Clicks by device type |
| `timeRangeStats` | `TimeRangeStats` | Stats for selected time range |
| `clickTrend` | `ClickTrendData[]` | Time-series data |

**TypeScript Interfaces**:
```typescript
export interface DeviceBreakdown {
  mobile: {
    count: number;
    percentage: number;
  };
  desktop: {
    count: number;
    percentage: number;
  };
  unknown: {
    count: number;
    percentage: number;
  };
}

export interface TimeRangeStats {
  range: 'last7days' | 'last30days' | 'alltime';
  clicks: number;
  startDate: string;
  endDate: string;
}

export interface ClickTrendData {
  date: string; // YYYY-MM-DD
  clicks: number;
}

export interface AnalyticsData {
  totalClicks: number;
  deviceBreakdown: DeviceBreakdown;
  timeRangeStats: TimeRangeStats;
  clickTrend: ClickTrendData[];
}
```

**Computation Logic**:
```typescript
export function calculateAnalytics(
  clicks: ClickEvent[],
  timeRange: 'last7days' | 'last30days' | 'alltime' = 'alltime'
): AnalyticsData {
  // Filter by time range
  const filteredClicks = filterClicksByTimeRange(clicks, timeRange);
  
  // Device breakdown
  const deviceCounts = filteredClicks.reduce((acc, click) => {
    acc[click.deviceType] = (acc[click.deviceType] || 0) + 1;
    return acc;
  }, {} as Record<DeviceType, number>);
  
  const totalClicks = filteredClicks.length;
  const deviceBreakdown: DeviceBreakdown = {
    mobile: {
      count: deviceCounts.mobile || 0,
      percentage: (deviceCounts.mobile || 0) / totalClicks * 100
    },
    desktop: {
      count: deviceCounts.desktop || 0,
      percentage: (deviceCounts.desktop || 0) / totalClicks * 100
    },
    unknown: {
      count: deviceCounts.unknown || 0,
      percentage: (deviceCounts.unknown || 0) / totalClicks * 100
    }
  };
  
  // Click trend
  const clickTrend = Object.entries(
    filteredClicks.reduce((acc, click) => {
      const date = format(new Date(click.timestamp), 'yyyy-MM-dd');
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  )
    .map(([date, clicks]) => ({ date, clicks }))
    .sort((a, b) => a.date.localeCompare(b.date));
  
  return {
    totalClicks,
    deviceBreakdown,
    timeRangeStats: {
      range: timeRange,
      clicks: totalClicks,
      startDate: filteredClicks[0]?.timestamp || new Date().toISOString(),
      endDate: new Date().toISOString()
    },
    clickTrend
  };
}
```

---

## Data Relationships

```
┌─────────────┐       1:N        ┌──────────────┐
│  ShortUrl   │──────────────────│  ClickEvent  │
│             │                  │              │
│ - id (PK)   │◄─────────────────│ - id (PK)    │
│ - shortCode │                  │ - urlId (FK) │
│ - ...       │                  │ - timestamp  │
└─────────────┘                  │ - deviceType │
                                 │ - referrer   │
                                 └──────────────┘
      │
      │ Aggregates to
      ▼
┌──────────────────┐
│ DashboardStats   │
│ (Computed)       │
└──────────────────┘

      │
      │ Aggregates to
      ▼
┌──────────────────┐
│ AnalyticsData    │
│ (Computed)       │
└──────────────────┘
```

**Relationships**:
- **ShortUrl → ClickEvent**: One-to-Many (one URL can have many clicks)
- **ShortUrl → DashboardStats**: Many-to-One (many URLs aggregate to dashboard)
- **ClickEvent → AnalyticsData**: Many-to-One (many clicks aggregate to analytics)

---

## Local Storage Schema

### Storage Keys

| Key | Type | Description |
|-----|------|-------------|
| `urls` | `ShortUrl[]` | Array of all short URLs |
| `clicks` | `ClickEvent[]` | Array of all click events |
| `settings` | `AppSettings` | User preferences (future) |

### Storage Structure

```typescript
// LocalStorage layout
{
  "urls": [
    {
      "id": "550e8400-...",
      "shortCode": "abc123",
      "originalUrl": "https://...",
      "description": "...",
      "createdAt": "2026-01-05T10:30:00.000Z",
      "clickCount": 42
    }
  ],
  "clicks": [
    {
      "id": "660e8400-...",
      "urlId": "550e8400-...",
      "timestamp": "2026-01-05T14:22:33.000Z",
      "deviceType": "mobile",
      "referrer": "https://..."
    }
  ],
  "settings": {
    "theme": "light",
    "defaultTimeRange": "last7days"
  }
}
```

### Storage Adapter Interface

```typescript
export interface StorageAdapter<T> {
  getAll(): T[];
  getById(id: string): T | null;
  create(item: Omit<T, 'id' | 'createdAt'>): T;
  update(id: string, updates: Partial<T>): T | null;
  delete(id: string): boolean;
  clear(): void;
}
```

### Implementation Example

```typescript
export class UrlStorageAdapter implements StorageAdapter<ShortUrl> {
  private readonly STORAGE_KEY = 'urls';
  
  getAll(): ShortUrl[] {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return z.array(ShortUrlSchema).parse(parsed);
  }
  
  getById(id: string): ShortUrl | null {
    const urls = this.getAll();
    return urls.find(url => url.id === id) || null;
  }
  
  getByShortCode(shortCode: string): ShortUrl | null {
    const urls = this.getAll();
    return urls.find(url => url.shortCode === shortCode) || null;
  }
  
  create(data: Omit<ShortUrl, 'id' | 'createdAt' | 'clickCount'>): ShortUrl {
    const urls = this.getAll();
    
    // Ensure unique short code
    if (urls.some(url => url.shortCode === data.shortCode)) {
      throw new Error('Short code already exists');
    }
    
    const newUrl: ShortUrl = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      clickCount: 0
    };
    
    const validated = ShortUrlSchema.parse(newUrl);
    urls.push(validated);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(urls));
    
    return validated;
  }
  
  update(id: string, updates: Partial<ShortUrl>): ShortUrl | null {
    const urls = this.getAll();
    const index = urls.findIndex(url => url.id === id);
    
    if (index === -1) return null;
    
    const updated = { ...urls[index], ...updates };
    const validated = ShortUrlSchema.parse(updated);
    
    urls[index] = validated;
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(urls));
    
    return validated;
  }
  
  delete(id: string): boolean {
    const urls = this.getAll();
    const filtered = urls.filter(url => url.id !== id);
    
    if (filtered.length === urls.length) return false;
    
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filtered));
    return true;
  }
  
  clear(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }
  
  incrementClickCount(shortCode: string): void {
    const url = this.getByShortCode(shortCode);
    if (url) {
      this.update(url.id, { clickCount: url.clickCount + 1 });
    }
  }
}
```

---

## Validation Rules

### URL Validation

```typescript
export const UrlInputSchema = z.string()
  .min(1, "URL is required")
  .url("Please enter a valid URL")
  .max(2000, "URL is too long (max 2000 characters)")
  .refine(
    (url) => {
      const parsed = new URL(url);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    },
    { message: "URL must use http:// or https://" }
  )
  .refine(
    (url) => {
      // Prevent shortening our own domain
      if (typeof window !== 'undefined') {
        return !url.includes(window.location.host);
      }
      return true;
    },
    { message: "Cannot shorten URLs from this domain" }
  );
```

### Short Code Validation

```typescript
export const ShortCodeSchema = z.string()
  .min(6, "Short code must be at least 6 characters")
  .max(8, "Short code must be at most 8 characters")
  .regex(/^[a-zA-Z0-9_-]+$/, "Short code must contain only alphanumeric characters, hyphens, and underscores");
```

### Description Validation

```typescript
export const DescriptionSchema = z.string()
  .max(500, "Description must be at most 500 characters")
  .nullable()
  .optional();
```

---

## State Transitions

### ShortUrl Lifecycle

```
┌─────────┐   create()   ┌─────────┐   click    ┌─────────┐
│ Initial │─────────────►│ Created │───────────►│ Tracked │
└─────────┘              └─────────┘            └─────────┘
                              │                       │
                              │ delete()              │
                              ▼                       ▼
                         ┌─────────┐            ┌─────────┐
                         │ Deleted │            │ Deleted │
                         └─────────┘            └─────────┘
```

**States**:
1. **Initial**: Before URL is created
2. **Created**: URL exists with 0 clicks
3. **Tracked**: URL has received clicks (clickCount > 0)
4. **Deleted**: URL removed from storage

**Transitions**:
- `create()`: Initial → Created
- First `click`: Created → Tracked
- `delete()`: Any state → Deleted

---

## Data Migration Strategy

### Version 1.0.0 (Initial)

Current schema as defined above.

### Future Migrations

If schema changes are needed:

1. **Add version field** to storage:
```typescript
interface StorageMetadata {
  version: string;
  lastUpdated: string;
}

localStorage.setItem('_metadata', JSON.stringify({
  version: '1.0.0',
  lastUpdated: new Date().toISOString()
}));
```

2. **Migration function**:
```typescript
export function migrateStorage(fromVersion: string, toVersion: string) {
  if (fromVersion === '1.0.0' && toVersion === '1.1.0') {
    // Migration logic
    const urls = JSON.parse(localStorage.getItem('urls') || '[]');
    const migrated = urls.map(url => ({
      ...url,
      newField: 'defaultValue' // Add new field
    }));
    localStorage.setItem('urls', JSON.stringify(migrated));
    
    // Update version
    localStorage.setItem('_metadata', JSON.stringify({
      version: '1.1.0',
      lastUpdated: new Date().toISOString()
    }));
  }
}
```

3. **Run migration on app load**:
```typescript
export function checkAndMigrate() {
  const metadata = JSON.parse(localStorage.getItem('_metadata') || '{"version":"1.0.0"}');
  const currentVersion = '1.1.0'; // App version
  
  if (metadata.version !== currentVersion) {
    migrateStorage(metadata.version, currentVersion);
  }
}
```

---

## Data Export/Import

### Export Format (JSON)

```json
{
  "version": "1.0.0",
  "exportedAt": "2026-01-05T16:30:00.000Z",
  "data": {
    "urls": [...],
    "clicks": [...]
  }
}
```

### Export Function

```typescript
export function exportData(): string {
  const data = {
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    data: {
      urls: JSON.parse(localStorage.getItem('urls') || '[]'),
      clicks: JSON.parse(localStorage.getItem('clicks') || '[]')
    }
  };
  
  return JSON.stringify(data, null, 2);
}
```

### Import Function

```typescript
export function importData(jsonString: string): void {
  const imported = JSON.parse(jsonString);
  
  // Validate version
  if (imported.version !== '1.0.0') {
    throw new Error('Incompatible data version');
  }
  
  // Validate data
  z.array(ShortUrlSchema).parse(imported.data.urls);
  z.array(ClickEventSchema).parse(imported.data.clicks);
  
  // Import
  localStorage.setItem('urls', JSON.stringify(imported.data.urls));
  localStorage.setItem('clicks', JSON.stringify(imported.data.clicks));
}
```

---

## Performance Considerations

### Indexing Strategy

Since Local Storage is flat JSON, implement in-memory indexes for faster lookups:

```typescript
class IndexedUrlStorage {
  private urlsCache: Map<string, ShortUrl> = new Map();
  private shortCodeIndex: Map<string, string> = new Map(); // shortCode -> id
  
  constructor() {
    this.rebuildIndexes();
  }
  
  private rebuildIndexes(): void {
    const urls = this.getAll();
    this.urlsCache.clear();
    this.shortCodeIndex.clear();
    
    urls.forEach(url => {
      this.urlsCache.set(url.id, url);
      this.shortCodeIndex.set(url.shortCode, url.id);
    });
  }
  
  getByShortCode(shortCode: string): ShortUrl | null {
    const id = this.shortCodeIndex.get(shortCode);
    return id ? this.urlsCache.get(id) || null : null;
  }
}
```

### Data Retention

Limit stored data to prevent Local Storage overflow:

```typescript
export function pruneOldClicks(daysToKeep: number = 90): void {
  const clicks = JSON.parse(localStorage.getItem('clicks') || '[]');
  const cutoffDate = subDays(new Date(), daysToKeep);
  
  const recentClicks = clicks.filter(click => 
    new Date(click.timestamp) > cutoffDate
  );
  
  localStorage.setItem('clicks', JSON.stringify(recentClicks));
}
```

---

## Summary

This data model provides:
- ✅ Type-safe structures with Zod validation
- ✅ Clear relationships between entities
- ✅ Efficient Local Storage usage
- ✅ Computed analytics without redundant storage
- ✅ Migration strategy for future changes
- ✅ Export/import capabilities
- ✅ Performance optimizations

All data operations are client-side, ensuring the application works as a pure static site with no backend dependencies.
