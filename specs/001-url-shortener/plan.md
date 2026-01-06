# Implementation Plan: URL Shortener with Click Analytics

**Branch**: `001-url-shortener` | **Date**: 2026-01-05 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-url-shortener/spec.md`

**Note**: This is a **static site implementation** using mock data embedded in source code (no database). This deviates from the constitution's Supabase requirement to meet the static site constraint.

## Summary

Build a fully client-side URL shortener application with click analytics using Next.js 14+ (App Router), TypeScript, and Tailwind CSS. The application will use mock data embedded in source code to simulate URL shortening and analytics functionality. All data persistence will use browser Local Storage for a realistic demo experience. The application must be fully responsive, support markdown rendering, and provide dashboard statistics with device-based analytics.

**Key Technical Approach**:
- Next.js 14+ with Static Site Generation (SSG) and Client Components
- Mock data embedded in TypeScript modules for initial state
- Browser Local Storage API for runtime data persistence
- Tailwind CSS + shadcn/ui for responsive design
- Chart.js or Recharts for analytics visualizations
- React Markdown for markdown rendering
- Client-side URL generation using nanoid or similar

## Technical Context

**Language/Version**: TypeScript 5+ with strict mode enabled  
**Primary Dependencies**: Next.js 14+, React 18+, Tailwind CSS 3+, shadcn/ui, Recharts/Chart.js, react-markdown, nanoid, date-fns  
**Storage**: Browser Local Storage (no database - static site with embedded mock data)  
**Testing**: Jest + React Testing Library for unit/integration tests, Playwright for E2E tests  
**Target Platform**: Static site deployment (Vercel, Netlify, Cloudflare Pages, or any static host)  
**Project Type**: Web application (frontend only - no backend/API routes)  
**Performance Goals**: 
  - Initial page load < 2 seconds
  - URL creation/redirect < 500ms
  - Dashboard render with 100+ URLs < 2 seconds
  - Lighthouse score > 90 for Performance, Accessibility, Best Practices  
**Constraints**: 
  - No backend server or API routes (pure static export)
  - All logic client-side (browser JavaScript)
  - Local Storage size limit (~5-10MB)
  - Must work offline after initial load (PWA capabilities optional)  
**Scale/Scope**: 
  - Support 1000+ short URLs in Local Storage
  - Handle 10,000+ click events for analytics
  - 6 main pages (Dashboard, Create, List, Analytics, Redirect, 404)
  - ~20-30 React components

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Compliance Status

✅ **I. Type Safety First**
  - TypeScript strict mode enabled
  - No `any` types allowed
  - Zod validation for Local Storage data integrity
  - Type-safe mock data structures

✅ **II. Component-Based Architecture**
  - React Server Components for static pages
  - Client Components for interactive features (form, analytics)
  - Shared utilities and types in dedicated modules
  
⚠️ **III. Test-First Development** - COMPLIANT (but adapted)
  - TDD approach for all business logic
  - Unit tests for utilities (URL generation, validation, device detection)
  - Integration tests for Local Storage operations
  - E2E tests for critical flows (create URL, redirect, view analytics)
  - Target: 80% coverage for critical paths
  
✅ **IV. Performance & Scalability** - ADAPTED FOR STATIC SITE
  - ❌ No Edge Computing (static site)
  - ✅ Static Generation for all pages
  - ✅ Client-side caching via Local Storage
  - ✅ Response time targets met via SSG
  - ✅ Optimized bundle size with code splitting

✅ **V. Mobile-First Responsive Design**
  - Tailwind CSS mobile-first approach
  - Touch-friendly UI (44x44px minimum)
  - Markdown rendering with react-markdown + remark-gfm
  - WCAG 2.1 AA compliance target

✅ **VI. Privacy & Security** - ADAPTED FOR MOCK DATA
  - No PII collection (mock analytics only)
  - URL validation and sanitization
  - No open redirect vulnerabilities
  - ❌ Rate limiting not applicable (client-side)
  
⚠️ **VII. Observability & Monitoring** - LIMITED
  - Console logging for development
  - ❌ No error tracking service (static site)
  - ❌ No real analytics pipeline (mock data)
  - Client-side error boundaries

### Technology Stack Deviations

| Constitution Requirement | This Implementation | Justification |
|--------------------------|---------------------|---------------|
| Database: Supabase | Browser Local Storage | Static site requirement - no backend allowed |
| API Routes | Client-side functions | No server-side processing for static export |
| Edge Functions | Static HTML/JS | Static hosting doesn't support edge compute |
| Rate Limiting | None | Client-side only - not enforceable |
| Error Tracking (Sentry) | Console + Error Boundaries | No backend for error aggregation |

## Project Structure

### Documentation (this feature)

```text
specs/001-url-shortener/
├── spec.md              # Feature specification
├── plan.md              # This file (implementation plan)
├── research.md          # Phase 0 output (tech decisions & best practices)
├── data-model.md        # Phase 1 output (data structures)
├── quickstart.md        # Phase 1 output (setup & dev guide)
├── contracts/           # Phase 1 output (type definitions & schemas)
│   ├── url.types.ts     # URL entity types
│   ├── analytics.types.ts # Analytics data types
│   └── storage.schema.ts  # Local Storage schema with Zod
└── checklists/
    └── requirements.md  # Spec validation checklist
```

### Source Code (repository root)

```text
url-shortener/
├── public/
│   ├── favicon.ico
│   └── logo.svg
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx            # Root layout with header/sidebar
│   │   ├── page.tsx              # Dashboard page (/)
│   │   ├── create/
│   │   │   └── page.tsx          # Create Short URL page
│   │   ├── links/
│   │   │   └── page.tsx          # URL List page
│   │   ├── analytics/
│   │   │   └── page.tsx          # Analytics page
│   │   ├── [shortCode]/
│   │   │   └── page.tsx          # Redirect handler
│   │   └── not-found.tsx         # 404 page
│   ├── components/               # React components
│   │   ├── ui/                   # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── table.tsx
│   │   │   └── ...
│   │   ├── layout/               # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Navigation.tsx
│   │   ├── dashboard/            # Dashboard components
│   │   │   ├── StatsCard.tsx
│   │   │   ├── TopLinks.tsx
│   │   │   └── ClicksChart.tsx
│   │   ├── url/                  # URL management components
│   │   │   ├── CreateUrlForm.tsx
│   │   │   ├── UrlList.tsx
│   │   │   ├── UrlCard.tsx
│   │   │   └── CopyButton.tsx
│   │   ├── analytics/            # Analytics components
│   │   │   ├── DeviceBreakdown.tsx
│   │   │   ├── TimeRangeFilter.tsx
│   │   │   └── AnalyticsChart.tsx
│   │   └── markdown/             # Markdown components
│   │       └── MarkdownRenderer.tsx
│   ├── lib/                      # Utilities & business logic
│   │   ├── storage/              # Local Storage abstraction
│   │   │   ├── urlStorage.ts     # URL CRUD operations
│   │   │   ├── analyticsStorage.ts # Analytics operations
│   │   │   └── storageAdapter.ts # Generic storage adapter
│   │   ├── generators/           # Code generators
│   │   │   └── shortCodeGenerator.ts # Short code generation
│   │   ├── validators/           # Validation logic
│   │   │   ├── urlValidator.ts   # URL validation
│   │   │   └── schemaValidator.ts # Zod schema validation
│   │   ├── analytics/            # Analytics logic
│   │   │   ├── deviceDetector.ts # Device type detection
│   │   │   ├── aggregator.ts     # Data aggregation
│   │   │   └── calculator.ts     # Stats calculations
│   │   └── utils/                # Helper functions
│   │       ├── date.ts           # Date formatting (date-fns)
│   │       ├── clipboard.ts      # Clipboard API wrapper
│   │       └── format.ts         # Number/text formatting
│   ├── data/                     # Mock data & initial state
│   │   ├── mockUrls.ts           # Sample URL data
│   │   ├── mockAnalytics.ts      # Sample analytics data
│   │   └── initialState.ts       # App initial state
│   ├── types/                    # TypeScript type definitions
│   │   ├── url.types.ts          # URL entity types
│   │   ├── analytics.types.ts    # Analytics types
│   │   ├── storage.types.ts      # Storage interfaces
│   │   └── index.ts              # Type exports
│   ├── hooks/                    # Custom React hooks
│   │   ├── useLocalStorage.ts    # Local Storage hook
│   │   ├── useUrls.ts            # URL management hook
│   │   ├── useAnalytics.ts       # Analytics hook
│   │   └── useDeviceDetect.ts    # Device detection hook
│   └── styles/
│       └── globals.css           # Global Tailwind styles
├── tests/
│   ├── unit/                     # Unit tests
│   │   ├── lib/
│   │   │   ├── generators/
│   │   │   │   └── shortCodeGenerator.test.ts
│   │   │   ├── validators/
│   │   │   │   └── urlValidator.test.ts
│   │   │   └── analytics/
│   │   │       └── deviceDetector.test.ts
│   │   └── hooks/
│   │       └── useLocalStorage.test.ts
│   ├── integration/              # Integration tests
│   │   ├── storage/
│   │   │   └── urlStorage.test.ts
│   │   └── components/
│   │       └── CreateUrlForm.test.tsx
│   └── e2e/                      # End-to-end tests (Playwright)
│       ├── create-url.spec.ts
│       ├── redirect.spec.ts
│       ├── analytics.spec.ts
│       └── responsive.spec.ts
├── .vscode/
│   └── settings.json             # VS Code + MCP config
├── .husky/                       # Git hooks
│   ├── pre-commit                # Lint + type check
│   └── pre-push                  # Run tests
├── package.json
├── tsconfig.json                 # TypeScript config (strict mode)
├── tailwind.config.ts            # Tailwind configuration
├── next.config.js                # Next.js config (static export)
├── jest.config.js                # Jest configuration
├── playwright.config.ts          # Playwright configuration
├── .eslintrc.json                # ESLint config
├── .prettierrc                   # Prettier config
└── README.md                     # Setup & usage instructions
```

**Structure Decision**: Chose Next.js App Router structure for static site generation with clear separation between pages (`app/`), reusable components (`components/`), business logic (`lib/`), and mock data (`data/`). This structure supports:
- Static export via Next.js
- Component-based architecture
- Testable business logic
- Mock data injection
- Type-safe development

## Complexity Tracking

> This section documents deviations from the constitution and justifications.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| No Supabase database | Static site requirement with embedded mock data | User explicitly requested static site with no database; Local Storage provides realistic demo experience |
| No API routes | Static export incompatible with server-side code | Next.js static export doesn't support API routes; all logic must be client-side |
| No Edge Functions | Static hosting limitation | Static files cannot execute server-side code; redirect handled via client-side routing |
| No rate limiting | Client-side only application | Cannot enforce server-side rate limiting without backend; not critical for demo/mock data app |
| No error tracking service | No backend for aggregation | External error tracking requires backend; client-side error boundaries sufficient for static demo |

**Justification**: The requirement for a static site fundamentally changes the architecture from the constitution's server-side approach. However, we maintain core principles:
- ✅ Type safety (TypeScript strict mode)
- ✅ Component architecture (React)
- ✅ Test-first development (TDD)
- ✅ Mobile-first design (Tailwind CSS)
- ✅ Performance targets (SSG)

The mock data approach provides a realistic demonstration of the URL shortener functionality while meeting the static site constraint.
