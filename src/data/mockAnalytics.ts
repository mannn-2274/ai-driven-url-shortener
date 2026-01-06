/**
 * Mock Analytics Data
 * 
 * Sample click events for development and testing
 */

import type { ClickEvent, DeviceType } from '@/types';
import { mockUrls } from './mockUrls';

/**
 * Generate mock click events
 * 50+ click events distributed across URLs with realistic patterns
 */
function generateMockClicks(): ClickEvent[] {
  const clicks: ClickEvent[] = [];
  let clickIdCounter = 1;
  
  // Helper to create a click event
  const createClick = (
    urlId: string,
    daysAgo: number,
    hoursOffset: number,
    deviceType: DeviceType,
    referrer?: string | null
  ): ClickEvent => ({
    id: `660e8400-e29b-41d4-a716-44665544${String(clickIdCounter++).padStart(4, '0')}`,
    urlId,
    timestamp: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000 + hoursOffset * 60 * 60 * 1000).toISOString(),
    deviceType,
    referrer: referrer || null
  });
  
  // URL 1: gh-repo (127 clicks) - Most popular
  const url1 = mockUrls[0].id;
  for (let i = 0; i < 30; i++) {
    clicks.push(createClick(url1, Math.floor(i / 5), i % 24, i % 3 === 0 ? 'mobile' : 'desktop', 'https://twitter.com'));
  }
  for (let i = 0; i < 30; i++) {
    clicks.push(createClick(url1, Math.floor(i / 4) + 7, i % 24, i % 2 === 0 ? 'mobile' : 'desktop', 'https://reddit.com'));
  }
  for (let i = 0; i < 30; i++) {
    clicks.push(createClick(url1, Math.floor(i / 3) + 14, i % 24, i % 4 === 0 ? 'mobile' : 'desktop', null));
  }
  for (let i = 0; i < 37; i++) {
    clicks.push(createClick(url1, Math.floor(i / 5) + 21, i % 24, i % 3 === 1 ? 'mobile' : 'desktop', 'https://linkedin.com'));
  }
  
  // URL 2: docs-ts (89 clicks)
  const url2 = mockUrls[1].id;
  for (let i = 0; i < 25; i++) {
    clicks.push(createClick(url2, Math.floor(i / 4), i % 24, 'desktop', 'https://google.com'));
  }
  for (let i = 0; i < 30; i++) {
    clicks.push(createClick(url2, Math.floor(i / 3) + 5, i % 24, i % 2 === 0 ? 'mobile' : 'desktop', null));
  }
  for (let i = 0; i < 34; i++) {
    clicks.push(createClick(url2, Math.floor(i / 4) + 10, i % 24, 'desktop', 'https://stackoverflow.com'));
  }
  
  // URL 3: api-ref (64 clicks)
  const url3 = mockUrls[2].id;
  for (let i = 0; i < 20; i++) {
    clicks.push(createClick(url3, Math.floor(i / 3), i % 24, i % 2 === 0 ? 'mobile' : 'desktop', 'https://dev.to'));
  }
  for (let i = 0; i < 22; i++) {
    clicks.push(createClick(url3, Math.floor(i / 3) + 6, i % 24, 'mobile', null));
  }
  for (let i = 0; i < 22; i++) {
    clicks.push(createClick(url3, Math.floor(i / 2) + 12, i % 24, 'desktop', 'https://twitter.com'));
  }
  
  // URL 4: nx-blog (52 clicks)
  const url4 = mockUrls[3].id;
  for (let i = 0; i < 18; i++) {
    clicks.push(createClick(url4, Math.floor(i / 3), i % 24, 'desktop', 'https://news.ycombinator.com'));
  }
  for (let i = 0; i < 17; i++) {
    clicks.push(createClick(url4, Math.floor(i / 2) + 5, i % 24, i % 3 === 0 ? 'mobile' : 'desktop', null));
  }
  for (let i = 0; i < 17; i++) {
    clicks.push(createClick(url4, Math.floor(i / 2) + 10, i % 24, 'mobile', 'https://reddit.com'));
  }
  
  // URL 5: tw-docs (43 clicks)
  const url5 = mockUrls[4].id;
  for (let i = 0; i < 15; i++) {
    clicks.push(createClick(url5, Math.floor(i / 2), i % 24, i % 2 === 0 ? 'mobile' : 'desktop', 'https://google.com'));
  }
  for (let i = 0; i < 14; i++) {
    clicks.push(createClick(url5, Math.floor(i / 2) + 6, i % 24, 'desktop', null));
  }
  for (let i = 0; i < 14; i++) {
    clicks.push(createClick(url5, i + 12, i % 24, 'mobile', 'https://pinterest.com'));
  }
  
  // URL 6: zod-lib (38 clicks)
  const url6 = mockUrls[5].id;
  for (let i = 0; i < 13; i++) {
    clicks.push(createClick(url6, Math.floor(i / 2), i % 24, 'desktop', 'https://github.com'));
  }
  for (let i = 0; i < 13; i++) {
    clicks.push(createClick(url6, Math.floor(i / 2) + 7, i % 24, i % 2 === 0 ? 'mobile' : 'desktop', null));
  }
  for (let i = 0; i < 12; i++) {
    clicks.push(createClick(url6, i + 14, i % 24, 'desktop', 'https://twitter.com'));
  }
  
  // URL 7: vscode (31 clicks)
  const url7 = mockUrls[6].id;
  for (let i = 0; i < 11; i++) {
    clicks.push(createClick(url7, Math.floor(i / 2), i % 24, 'desktop', 'https://microsoft.com'));
  }
  for (let i = 0; i < 10; i++) {
    clicks.push(createClick(url7, i + 5, i % 24, i % 3 === 0 ? 'mobile' : 'desktop', null));
  }
  for (let i = 0; i < 10; i++) {
    clicks.push(createClick(url7, i + 15, i % 24, 'desktop', 'https://dev.to'));
  }
  
  // URL 8: jest-ts (27 clicks)
  const url8 = mockUrls[7].id;
  for (let i = 0; i < 9; i++) {
    clicks.push(createClick(url8, Math.floor(i / 2), i % 24, 'desktop', 'https://jestjs.io'));
  }
  for (let i = 0; i < 9; i++) {
    clicks.push(createClick(url8, i + 5, i % 24, 'mobile', null));
  }
  for (let i = 0; i < 9; i++) {
    clicks.push(createClick(url8, i + 12, i % 24, i % 2 === 0 ? 'mobile' : 'desktop', 'https://stackoverflow.com'));
  }
  
  // URL 9: pwa-web (19 clicks)
  const url9 = mockUrls[8].id;
  for (let i = 0; i < 7; i++) {
    clicks.push(createClick(url9, Math.floor(i / 2), i % 24, 'mobile', 'https://web.dev'));
  }
  for (let i = 0; i < 6; i++) {
    clicks.push(createClick(url9, i + 5, i % 24, 'desktop', null));
  }
  for (let i = 0; i < 6; i++) {
    clicks.push(createClick(url9, i + 10, i % 24, 'mobile', 'https://google.com'));
  }
  
  // URL 10: vercel (15 clicks)
  const url10 = mockUrls[9].id;
  for (let i = 0; i < 5; i++) {
    clicks.push(createClick(url10, i, i % 24, 'desktop', 'https://vercel.com'));
  }
  for (let i = 0; i < 5; i++) {
    clicks.push(createClick(url10, i + 5, i % 24, 'mobile', null));
  }
  for (let i = 0; i < 5; i++) {
    clicks.push(createClick(url10, i + 10, i % 24, i % 2 === 0 ? 'mobile' : 'desktop', 'https://twitter.com'));
  }
  
  // URL 11: git-cmd (12 clicks)
  const url11 = mockUrls[10].id;
  for (let i = 0; i < 6; i++) {
    clicks.push(createClick(url11, Math.floor(i / 2), i % 24, 'desktop', 'https://github.com'));
  }
  for (let i = 0; i < 6; i++) {
    clicks.push(createClick(url11, i + 5, i % 24, 'mobile', null));
  }
  
  // URL 12: npm-pkg (8 clicks)
  const url12 = mockUrls[11].id;
  for (let i = 0; i < 4; i++) {
    clicks.push(createClick(url12, i, i % 24, 'desktop', 'https://npmjs.com'));
  }
  for (let i = 0; i < 4; i++) {
    clicks.push(createClick(url12, i + 3, i % 24, 'mobile', null));
  }
  
  // URL 13: css-ref (5 clicks)
  const url13 = mockUrls[12].id;
  for (let i = 0; i < 3; i++) {
    clicks.push(createClick(url13, i, i % 24, i % 2 === 0 ? 'mobile' : 'desktop', 'https://mozilla.org'));
  }
  for (let i = 0; i < 2; i++) {
    clicks.push(createClick(url13, i + 3, i % 24, 'desktop', null));
  }
  
  // URL 14: new-url (2 clicks)
  const url14 = mockUrls[13].id;
  clicks.push(createClick(url14, 0, 10, 'desktop', null));
  clicks.push(createClick(url14, 0, 14, 'mobile', 'https://example.com'));
  
  // URL 15: no-view (0 clicks) - intentionally no clicks
  
  return clicks;
}

/**
 * Mock click events (50+ samples)
 */
export const mockClicks: ClickEvent[] = generateMockClicks();

/**
 * Get mock clicks by URL ID
 */
export function getMockClicksByUrlId(urlId: string): ClickEvent[] {
  return mockClicks.filter(click => click.urlId === urlId);
}

/**
 * Get mock clicks in date range
 */
export function getMockClicksInRange(startDate: Date, endDate: Date): ClickEvent[] {
  return mockClicks.filter(click => {
    const timestamp = new Date(click.timestamp);
    return timestamp >= startDate && timestamp <= endDate;
  });
}
