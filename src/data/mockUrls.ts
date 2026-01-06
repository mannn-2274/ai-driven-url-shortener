/**
 * Mock URL Data
 * 
 * Sample short URLs for development and testing
 */

import type { ShortUrl } from '@/types';

/**
 * Mock short URLs with varied data
 * 10-15 samples covering different use cases
 */
export const mockUrls: ShortUrl[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    shortCode: 'gh-repo',
    originalUrl: 'https://github.com/facebook/react',
    description: '**React** - A JavaScript library for building user interfaces',
    createdAt: new Date('2026-01-01T10:00:00Z').toISOString(),
    clickCount: 127
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    shortCode: 'docs-ts',
    originalUrl: 'https://www.typescriptlang.org/docs/',
    description: 'TypeScript official documentation - Learn about types and features',
    createdAt: new Date('2026-01-02T14:30:00Z').toISOString(),
    clickCount: 89
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    shortCode: 'api-ref',
    originalUrl: 'https://developer.mozilla.org/en-US/docs/Web/API',
    description: null,
    createdAt: new Date('2026-01-02T16:45:00Z').toISOString(),
    clickCount: 64
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440004',
    shortCode: 'nx-blog',
    originalUrl: 'https://nextjs.org/blog',
    description: '# Next.js Blog\n\nLatest updates and announcements from the Next.js team.',
    createdAt: new Date('2026-01-03T09:15:00Z').toISOString(),
    clickCount: 52
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440005',
    shortCode: 'tw-docs',
    originalUrl: 'https://tailwindcss.com/docs/installation',
    description: '**Tailwind CSS** installation guide and setup instructions',
    createdAt: new Date('2026-01-03T11:20:00Z').toISOString(),
    clickCount: 43
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440006',
    shortCode: 'zod-lib',
    originalUrl: 'https://zod.dev/',
    description: 'Zod - TypeScript-first schema validation with static type inference',
    createdAt: new Date('2026-01-03T15:00:00Z').toISOString(),
    clickCount: 38
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440007',
    shortCode: 'vscode',
    originalUrl: 'https://code.visualstudio.com/docs',
    description: 'VS Code documentation - Editor tips, extensions, and shortcuts',
    createdAt: new Date('2026-01-04T08:30:00Z').toISOString(),
    clickCount: 31
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440008',
    shortCode: 'jest-ts',
    originalUrl: 'https://jestjs.io/docs/getting-started',
    description: '**Jest** testing framework - Getting started guide',
    createdAt: new Date('2026-01-04T10:45:00Z').toISOString(),
    clickCount: 27
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440009',
    shortCode: 'pwa-web',
    originalUrl: 'https://web.dev/progressive-web-apps/',
    description: null,
    createdAt: new Date('2026-01-04T13:20:00Z').toISOString(),
    clickCount: 19
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440010',
    shortCode: 'vercel',
    originalUrl: 'https://vercel.com/docs',
    description: 'Vercel Platform - Deploy web apps with zero configuration',
    createdAt: new Date('2026-01-04T16:00:00Z').toISOString(),
    clickCount: 15
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440011',
    shortCode: 'git-cmd',
    originalUrl: 'https://git-scm.com/docs',
    description: '# Git Reference\n\nComplete documentation for Git commands and workflows.',
    createdAt: new Date('2026-01-05T09:00:00Z').toISOString(),
    clickCount: 12
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440012',
    shortCode: 'npm-pkg',
    originalUrl: 'https://docs.npmjs.com/',
    description: 'npm documentation - Package manager for JavaScript',
    createdAt: new Date('2026-01-05T10:30:00Z').toISOString(),
    clickCount: 8
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440013',
    shortCode: 'css-ref',
    originalUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference',
    description: '**CSS Reference** - Complete alphabetical reference for CSS properties',
    createdAt: new Date('2026-01-05T12:15:00Z').toISOString(),
    clickCount: 5
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440014',
    shortCode: 'new-url',
    originalUrl: 'https://example.com/just-created',
    description: 'Newly created short URL with minimal clicks',
    createdAt: new Date('2026-01-05T14:00:00Z').toISOString(),
    clickCount: 2
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440015',
    shortCode: 'no-view',
    originalUrl: 'https://example.com/never-visited',
    description: null,
    createdAt: new Date('2026-01-05T15:30:00Z').toISOString(),
    clickCount: 0
  }
];

/**
 * Get mock URL by short code
 */
export function getMockUrlByShortCode(shortCode: string): ShortUrl | undefined {
  return mockUrls.find(url => url.shortCode === shortCode);
}

/**
 * Get mock URL by ID
 */
export function getMockUrlById(id: string): ShortUrl | undefined {
  return mockUrls.find(url => url.id === id);
}
