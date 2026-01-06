# Tasks: URL Shortener with Click Analytics

**Input**: Design documents from `/specs/001-url-shortener/`  
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/  
**Branch**: `001-url-shortener`  
**Date**: 2026-01-05

**Tests**: Test tasks are included as this is a TDD project per constitution requirements.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

All paths relative to repository root:
- Source: `src/`
- Tests: `tests/`
- Public assets: `public/`
- Config files: repository root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

**Checklist**:

- [ ] T001 Initialize Next.js 14+ project with TypeScript and configure for static export in `next.config.js`
- [ ] T002 [P] Install core dependencies: next, react, react-dom, typescript
- [ ] T003 [P] Install styling dependencies: tailwindcss, postcss, autoprefixer
- [ ] T004 [P] Install validation dependencies: zod
- [ ] T005 [P] Install utility dependencies: nanoid, date-fns, ua-parser-js
- [ ] T006 [P] Install component library: shadcn/ui initialization
- [ ] T007 [P] Install chart library: recharts
- [ ] T008 [P] Install markdown library: react-markdown, remark-gfm
- [ ] T009 [P] Install testing dependencies: jest, @testing-library/react, @testing-library/jest-dom
- [ ] T010 [P] Install E2E testing: playwright
- [ ] T011 Configure TypeScript with strict mode in `tsconfig.json`
- [ ] T012 [P] Configure Tailwind CSS in `tailwind.config.ts`
- [ ] T013 [P] Configure ESLint in `.eslintrc.json`
- [ ] T014 [P] Configure Prettier in `.prettierrc`
- [ ] T015 [P] Configure Jest in `jest.config.js`
- [ ] T016 [P] Configure Playwright in `playwright.config.ts`
- [ ] T017 [P] Setup Git hooks with Husky in `.husky/pre-commit` and `.husky/pre-push`
- [ ] T018 Create project directory structure as per plan.md
- [ ] T019 [P] Add global styles in `src/styles/globals.css`
- [ ] T020 [P] Create root layout with metadata in `src/app/layout.tsx`
- [ ] T021 [P] Add shadcn/ui components: button, card, input, table, tabs, select, toast

**Checkpoint**: Project structure initialized, all dependencies installed, can run `npm run dev`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

**Checklist**:

### Type Definitions

- [ ] T022 [P] Create URL entity types in `src/types/url.types.ts` based on contracts/url.types.ts
- [ ] T023 [P] Create analytics types in `src/types/analytics.types.ts` based on contracts/analytics.types.ts
- [ ] T024 [P] Create storage types in `src/types/storage.types.ts` based on contracts/storage.schema.ts
- [ ] T025 [P] Create index exports in `src/types/index.ts`

### Mock Data

- [ ] T026 [P] Create mock URL data in `src/data/mockUrls.ts` with 10-15 sample URLs
- [ ] T027 [P] Create mock analytics data in `src/data/mockAnalytics.ts` with 50+ click events
- [ ] T028 [P] Create initial state in `src/data/initialState.ts`

### Storage Layer (Foundation)

- [ ] T029 Create storage adapter interface in `src/lib/storage/storageAdapter.ts`
- [ ] T030 Implement URL storage operations in `src/lib/storage/urlStorage.ts`
- [ ] T031 Implement analytics storage operations in `src/lib/storage/analyticsStorage.ts`
- [ ] T032 Implement storage initialization in `src/lib/storage/initializeStorage.ts`
- [ ] T033 [P] Write unit tests for URL storage in `tests/unit/lib/storage/urlStorage.test.ts`
- [ ] T034 [P] Write unit tests for analytics storage in `tests/unit/lib/storage/analyticsStorage.test.ts`

### Core Utilities

- [ ] T035 [P] Implement short code generator in `src/lib/generators/shortCodeGenerator.ts`
- [ ] T036 [P] Implement URL validator in `src/lib/validators/urlValidator.ts`
- [ ] T037 [P] Implement schema validator in `src/lib/validators/schemaValidator.ts`
- [ ] T038 [P] Implement device detector in `src/lib/analytics/deviceDetector.ts`
- [ ] T039 [P] Implement analytics aggregator in `src/lib/analytics/aggregator.ts`
- [ ] T040 [P] Implement analytics calculator in `src/lib/analytics/calculator.ts`
- [ ] T041 [P] Implement date utilities in `src/lib/utils/date.ts`
- [ ] T042 [P] Implement clipboard utilities in `src/lib/utils/clipboard.ts`
- [ ] T043 [P] Implement format utilities in `src/lib/utils/format.ts`

### Core Utility Tests

- [ ] T044 [P] Write unit tests for short code generator in `tests/unit/lib/generators/shortCodeGenerator.test.ts`
- [ ] T045 [P] Write unit tests for URL validator in `tests/unit/lib/validators/urlValidator.test.ts`
- [ ] T046 [P] Write unit tests for device detector in `tests/unit/lib/analytics/deviceDetector.test.ts`
- [ ] T047 [P] Write unit tests for analytics calculator in `tests/unit/lib/analytics/calculator.test.ts`
- [ ] T048 [P] Write unit tests for date utilities in `tests/unit/lib/utils/date.test.ts`

### Custom Hooks

- [ ] T049 [P] Implement useLocalStorage hook in `src/hooks/useLocalStorage.ts`
- [ ] T050 [P] Implement useUrls hook in `src/hooks/useUrls.ts`
- [ ] T051 [P] Implement useAnalytics hook in `src/hooks/useAnalytics.ts`
- [ ] T052 [P] Implement useDeviceDetect hook in `src/hooks/useDeviceDetect.ts`
- [ ] T053 [P] Write unit tests for useLocalStorage in `tests/unit/hooks/useLocalStorage.test.ts`

### Layout Components

- [ ] T054 [P] Create Header component in `src/components/layout/Header.tsx`
- [ ] T055 [P] Create Sidebar component in `src/components/layout/Sidebar.tsx`
- [ ] T056 [P] Create Navigation component in `src/components/layout/Navigation.tsx`
- [ ] T057 Update root layout to include Header and Sidebar in `src/app/layout.tsx`

### Shared UI Components

- [ ] T058 [P] Create MarkdownRenderer component in `src/components/markdown/MarkdownRenderer.tsx`
- [ ] T059 [P] Create CopyButton component in `src/components/url/CopyButton.tsx`

**Checkpoint**: Foundation ready - all core utilities, storage, hooks, and layout complete. User story implementation can now begin in parallel.

---

## Phase 3: User Story 1 - Create and Share Short URL (Priority: P1) 🎯 MVP

**Goal**: Users can create a short URL from a long URL and copy it to share

**Independent Test**: Enter a URL on the Create page, click "Shorten URL", verify short URL is generated and displayed with working Copy button

### Tests for User Story 1

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T060 [P] [US1] Write E2E test for URL creation flow in `tests/e2e/create-url.spec.ts`
- [ ] T061 [P] [US1] Write integration test for CreateUrlForm in `tests/integration/components/CreateUrlForm.test.tsx`
- [ ] T062 [P] [US1] Write unit test for URL creation logic in `tests/unit/lib/storage/urlStorage.test.ts` (if not covered)

### Implementation for User Story 1

- [ ] T063 [P] [US1] Create CreateUrlForm component in `src/components/url/CreateUrlForm.tsx`
- [ ] T064 [P] [US1] Create UrlCreatedDisplay component in `src/components/url/UrlCreatedDisplay.tsx`
- [ ] T065 [US1] Create "Create Short URL" page in `src/app/create/page.tsx`
- [ ] T066 [US1] Add form validation and error handling to CreateUrlForm
- [ ] T067 [US1] Add success notifications using toast
- [ ] T068 [US1] Add loading states during URL generation
- [ ] T069 [US1] Style Create page for mobile responsiveness

**Checkpoint**: User Story 1 complete. Users can create and copy short URLs. This is the MVP - deployable and testable independently.

---

## Phase 4: User Story 2 - Access Shortened URL and Redirect (Priority: P1) 🎯 MVP

**Goal**: Users can access short URLs and be redirected to original URLs

**Independent Test**: Create a short URL, navigate to the short URL path (e.g., /abc123), verify automatic redirect to original URL

### Tests for User Story 2

- [ ] T070 [P] [US2] Write E2E test for redirect flow in `tests/e2e/redirect.spec.ts`
- [ ] T071 [P] [US2] Write unit test for redirect logic and click tracking

### Implementation for User Story 2

- [ ] T072 [US2] Create redirect page component in `src/app/[shortCode]/page.tsx`
- [ ] T073 [US2] Implement redirect logic with click tracking
- [ ] T074 [US2] Create 404 error page in `src/app/not-found.tsx`
- [ ] T075 [US2] Add device detection on redirect
- [ ] T076 [US2] Add referrer capture on redirect
- [ ] T077 [US2] Implement graceful error handling for invalid short codes
- [ ] T078 [US2] Test redirect on mobile viewport

**Checkpoint**: User Story 2 complete. Short URLs redirect properly and track clicks. MVP now includes core shortening + redirect functionality.

---

## Phase 5: User Story 3 - View URL List with Click Counts (Priority: P2)

**Goal**: Users can see all their created short URLs with click statistics

**Independent Test**: Create multiple URLs, navigate to URL List page, verify all URLs displayed with correct click counts

### Tests for User Story 3

- [ ] T079 [P] [US3] Write E2E test for URL list page in `tests/e2e/url-list.spec.ts`
- [ ] T080 [P] [US3] Write integration test for UrlList component in `tests/integration/components/UrlList.test.tsx`

### Implementation for User Story 3

- [ ] T081 [P] [US3] Create UrlList component in `src/components/url/UrlList.tsx`
- [ ] T082 [P] [US3] Create UrlCard component in `src/components/url/UrlCard.tsx`
- [ ] T083 [US3] Create URL List page in `src/app/links/page.tsx`
- [ ] T084 [US3] Implement sorting by creation date (newest first)
- [ ] T085 [US3] Add click-to-copy functionality for short URLs in list
- [ ] T086 [US3] Add truncation for long URLs in list view
- [ ] T087 [US3] Implement mobile-responsive table/card layout
- [ ] T088 [US3] Add empty state when no URLs exist

**Checkpoint**: User Story 3 complete. Users can view and manage their URL list.

---

## Phase 6: User Story 4 - View Dashboard Statistics (Priority: P2)

**Goal**: Users can view overview statistics and top-performing links

**Independent Test**: Create multiple URLs with clicks, navigate to Dashboard, verify total stats and top links displayed correctly

### Tests for User Story 4

- [ ] T089 [P] [US4] Write E2E test for dashboard page in `tests/e2e/dashboard.spec.ts`
- [ ] T090 [P] [US4] Write unit test for dashboard stats calculation in `tests/unit/lib/analytics/calculator.test.ts`

### Implementation for User Story 4

- [ ] T091 [P] [US4] Create StatsCard component in `src/components/dashboard/StatsCard.tsx`
- [ ] T092 [P] [US4] Create TopLinks component in `src/components/dashboard/TopLinks.tsx`
- [ ] T093 [P] [US4] Create ClicksChart component in `src/components/dashboard/ClicksChart.tsx`
- [ ] T094 [US4] Create Dashboard page in `src/app/page.tsx`
- [ ] T095 [US4] Implement stats calculations (total URLs, total clicks, average)
- [ ] T096 [US4] Implement top 5 links ranking
- [ ] T097 [US4] Implement clicks by day chart (last 7 days)
- [ ] T098 [US4] Add daily/weekly toggle for chart view
- [ ] T099 [US4] Style dashboard for mobile (stacked cards)
- [ ] T100 [US4] Add empty state for new users

**Checkpoint**: User Story 4 complete. Users can view dashboard with statistics and trends.

---

## Phase 7: User Story 5 - View Detailed Click Analytics (Priority: P3)

**Goal**: Users can view detailed analytics with device breakdown and time filters

**Independent Test**: Navigate to Analytics page, verify device breakdown displayed, test time range filters work correctly

### Tests for User Story 5

- [ ] T101 [P] [US5] Write E2E test for analytics page in `tests/e2e/analytics.spec.ts`
- [ ] T102 [P] [US5] Write unit test for device breakdown calculation

### Implementation for User Story 5

- [ ] T103 [P] [US5] Create DeviceBreakdown component in `src/components/analytics/DeviceBreakdown.tsx`
- [ ] T104 [P] [US5] Create TimeRangeFilter component in `src/components/analytics/TimeRangeFilter.tsx`
- [ ] T105 [P] [US5] Create AnalyticsChart component in `src/components/analytics/AnalyticsChart.tsx`
- [ ] T106 [US5] Create Analytics page in `src/app/analytics/page.tsx`
- [ ] T107 [US5] Implement device breakdown calculation (mobile/desktop/unknown)
- [ ] T108 [US5] Implement time range filtering (last 7 days, last 30 days, all time)
- [ ] T109 [US5] Implement per-URL analytics filtering with dropdown
- [ ] T110 [US5] Add percentage display for device types
- [ ] T111 [US5] Style analytics page for mobile responsiveness
- [ ] T112 [US5] Add empty state when no analytics data exists

**Checkpoint**: User Story 5 complete. Users can view detailed analytics with filters.

---

## Phase 8: User Story 6 - Render Markdown Content (Priority: P3)

**Goal**: Users can add markdown-formatted descriptions to their URLs

**Independent Test**: Create URL with markdown description, verify markdown renders correctly in URL list and detail views

### Tests for User Story 6

- [ ] T113 [P] [US6] Write E2E test for markdown rendering in `tests/e2e/markdown.spec.ts`
- [ ] T114 [P] [US6] Write unit test for MarkdownRenderer component

### Implementation for User Story 6

- [ ] T115 [US6] Add description field to CreateUrlForm component
- [ ] T116 [US6] Update UrlCard to display markdown descriptions
- [ ] T117 [US6] Add markdown preview toggle in CreateUrlForm
- [ ] T118 [US6] Test markdown rendering with various syntax (bold, links, lists, code)
- [ ] T119 [US6] Add markdown help text/guide
- [ ] T120 [US6] Test markdown rendering on mobile

**Checkpoint**: User Story 6 complete. Users can add rich formatted descriptions using markdown.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

**Checklist**:

### Performance Optimization

- [ ] T121 [P] Optimize bundle size and implement code splitting
- [ ] T122 [P] Add React memoization for expensive calculations
- [ ] T123 [P] Optimize Local Storage reads/writes with caching
- [ ] T124 [P] Add virtualization for URL list if > 100 items (react-window)

### Accessibility

- [ ] T125 [P] Add ARIA labels to all interactive elements
- [ ] T126 [P] Test keyboard navigation across all pages
- [ ] T127 [P] Verify color contrast meets WCAG 2.1 AA standards
- [ ] T128 [P] Add skip navigation links
- [ ] T129 [P] Test with screen reader (NVDA or JAWS)

### Error Handling

- [ ] T130 [P] Add error boundaries for all major sections
- [ ] T131 [P] Add graceful fallbacks for Local Storage quota errors
- [ ] T132 [P] Add network error handling (though static, for future)
- [ ] T133 [P] Add user-friendly error messages throughout app

### Documentation

- [ ] T134 [P] Create comprehensive README.md with setup instructions
- [ ] T135 [P] Add JSDoc comments to all public functions
- [ ] T136 [P] Create inline code documentation for complex logic
- [ ] T137 [P] Document Local Storage schema in README

### Testing

- [ ] T138 [P] Run full E2E test suite and fix any failures
- [ ] T139 [P] Verify test coverage meets 80% threshold
- [ ] T140 [P] Add additional unit tests for edge cases
- [ ] T141 [P] Test responsive design on various mobile devices

### Build & Deployment

- [ ] T142 Build static export with `npm run build`
- [ ] T143 Test static build locally with `npx serve out`
- [ ] T144 [P] Optimize images and assets
- [ ] T145 [P] Add meta tags for SEO
- [ ] T146 [P] Add favicon and app icons
- [ ] T147 Configure deployment (Vercel/Netlify/Cloudflare Pages)
- [ ] T148 Run Lighthouse audit (target: 90+ on all metrics)
- [ ] T149 Validate quickstart.md instructions

### Security

- [ ] T150 [P] Audit URL validation for XSS prevention
- [ ] T151 [P] Audit markdown rendering for XSS prevention
- [ ] T152 [P] Add Content Security Policy headers
- [ ] T153 [P] Verify no sensitive data in Local Storage

**Checkpoint**: All polish tasks complete. Application is production-ready.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-8)**: All depend on Foundational phase completion
  - User Story 1 & 2 (P1): Core MVP - should be completed first
  - User Story 3 & 4 (P2): Can start after Foundational or in parallel with US1/US2
  - User Story 5 & 6 (P3): Can start anytime after Foundational
- **Polish (Phase 9)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Independent - only depends on Foundational
- **User Story 2 (P1)**: Independent - only depends on Foundational (uses data created by US1)
- **User Story 3 (P2)**: Independent - only depends on Foundational (displays data from US1)
- **User Story 4 (P2)**: Independent - only depends on Foundational (aggregates data from US1/US2)
- **User Story 5 (P3)**: Independent - only depends on Foundational (filters data from US2)
- **User Story 6 (P3)**: Enhances US1/US3 - can be added anytime

### Within Each User Story

1. Tests MUST be written FIRST and FAIL before implementation
2. Components before pages
3. Core logic before UI enhancements
4. Desktop functionality before mobile optimizations
5. Happy path before edge cases

### Parallel Opportunities

**Phase 1 (Setup)**:
- All tasks marked [P] (T002-T021) can run in parallel after T001

**Phase 2 (Foundational)**:
- Type definitions (T022-T025): All parallel
- Mock data (T026-T028): All parallel
- Storage layer (T033-T034): Tests parallel after implementation
- Core utilities (T035-T043): All parallel
- Core utility tests (T044-T048): All parallel
- Custom hooks (T049-T052): All parallel
- Layout components (T054-T056): All parallel
- Shared UI (T058-T059): All parallel

**After Foundational (Phase 2) completes**:
- All User Stories (US1-US6) can be developed in parallel by different team members
- Within each story, tasks marked [P] can run in parallel

**Phase 9 (Polish)**:
- Most tasks marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Step 1: Write all tests in parallel
Task T060: E2E test for URL creation
Task T061: Integration test for CreateUrlForm
Task T062: Unit test for URL creation logic
# → All 3 can be written simultaneously

# Step 2: Verify tests FAIL
npm test

# Step 3: Implement components in parallel
Task T063: CreateUrlForm component
Task T064: UrlCreatedDisplay component
# → Both can be built simultaneously (different files)

# Step 4: Integrate and polish sequentially
Task T065: Create page
Task T066: Add validation
Task T067: Add notifications
Task T068: Add loading states
Task T069: Mobile styling

# Step 5: Verify tests PASS
npm test
```

---

## Parallel Example: User Story 4

```bash
# Step 1: Write tests in parallel
Task T089: E2E test
Task T090: Unit test for calculations
# → Both parallel

# Step 2: Build all components in parallel
Task T091: StatsCard component
Task T092: TopLinks component  
Task T093: ClicksChart component
# → All 3 can be built simultaneously (different files)

# Step 3: Integrate
Task T094: Dashboard page
Task T095-T100: Sequential integration and enhancements
```

---

## Implementation Strategy

### MVP First (User Stories 1 & 2 Only - P1)

**Week 1:**
1. Complete Phase 1: Setup (T001-T021) - 1-2 days
2. Complete Phase 2: Foundational (T022-T059) - 3-4 days
3. Start Phase 3: User Story 1 (T060-T069) - 2-3 days

**Week 2:**
4. Complete Phase 4: User Story 2 (T070-T078) - 2-3 days
5. **STOP and VALIDATE**: Test MVP independently
6. Deploy MVP to staging

**Result**: Working URL shortener with redirect. Demonstrates core value.

### Incremental Delivery

**Week 3:**
- Add User Story 3: URL List (T079-T088)
- Deploy and demo

**Week 4:**
- Add User Story 4: Dashboard (T089-T100)
- Deploy and demo

**Week 5:**
- Add User Story 5: Analytics (T101-T112)
- Add User Story 6: Markdown (T113-T120)
- Deploy and demo

**Week 6:**
- Polish & Cross-Cutting (T121-T153)
- Production deployment

### Parallel Team Strategy

With 3 developers after Foundational phase completes:

**Developer A (Frontend Lead)**:
- User Story 1: Create URL (Phase 3)
- User Story 4: Dashboard (Phase 6)
- Polish: Performance & Accessibility

**Developer B (Full Stack)**:
- User Story 2: Redirect (Phase 4)
- User Story 5: Analytics (Phase 7)
- Polish: Error Handling & Testing

**Developer C (UI/UX)**:
- User Story 3: URL List (Phase 5)
- User Story 6: Markdown (Phase 8)
- Polish: Documentation & Deployment

Stories complete and integrate independently without conflicts.

---

## Task Summary

**Total Tasks**: 153 tasks

**Breakdown by Phase**:
- Phase 1 (Setup): 21 tasks
- Phase 2 (Foundational): 38 tasks (CRITICAL - blocks everything)
- Phase 3 (US1 - P1 MVP): 10 tasks
- Phase 4 (US2 - P1 MVP): 9 tasks
- Phase 5 (US3 - P2): 10 tasks
- Phase 6 (US4 - P2): 12 tasks
- Phase 7 (US5 - P3): 12 tasks
- Phase 8 (US6 - P3): 8 tasks
- Phase 9 (Polish): 33 tasks

**MVP Scope** (Phases 1-4): 78 tasks
**Full Implementation**: 153 tasks

**Parallel Opportunities**: 95+ tasks marked [P] can run in parallel within their phase

**Independent Test Criteria**:
- ✅ US1: Can create and copy short URL
- ✅ US2: Short URL redirects correctly
- ✅ US3: URL list displays all links
- ✅ US4: Dashboard shows statistics
- ✅ US5: Analytics filters work
- ✅ US6: Markdown renders properly

**Estimated Timeline**:
- MVP (US1 + US2): 2 weeks
- Full Feature Set: 6 weeks
- With 3 parallel developers: 3-4 weeks

---

## Notes

- All tasks follow strict checklist format: `- [ ] [ID] [P?] [Story?] Description with file path`
- [P] indicates parallelizable tasks (different files, no blocking dependencies)
- [Story] labels (US1-US6) map to user stories from spec.md for traceability
- Tests are included (TDD approach per constitution)
- Each user story is independently completable and testable
- Foundational phase (Phase 2) is CRITICAL and blocks all user stories
- Stop at any checkpoint to validate story independently before continuing
- Commit frequently (after each task or logical group)
- MVP can be deployed after Phase 4 (US1 + US2)
