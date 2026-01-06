# URL Shortener Constitution

## Core Principles

### I. Type Safety First
- **TypeScript Strict Mode**: All code must be written in TypeScript with `strict: true` enabled
- **No `any` Types**: Explicit typing required; use `unknown` for uncertain types with proper type guards
- **API Contracts**: Strict validation of input/output using Zod or similar schema validation
- **Database Types**: Auto-generated types from Supabase schema must be used consistently

### II. Component-Based Architecture
- **Modular Components**: React components must be small, focused, and reusable
- **Server/Client Separation**: Clear distinction between Server Components and Client Components
- **API Routes**: All backend logic must be implemented as Next.js API routes or Server Actions
- **Shared Logic**: Common utilities and types must be extracted to shared modules

### III. Test-First Development (NON-NEGOTIABLE)
- **TDD Mandatory**: Write tests before implementation - no exceptions
- **Test Coverage**: Minimum 80% code coverage for critical paths (URL shortening, analytics, redirects)
- **Testing Strategy**:
  - Unit tests for utilities and business logic
  - Integration tests for API routes and database operations
  - E2E tests for critical user flows (create short URL, redirect, view analytics)
- **Red-Green-Refactor**: Strictly follow TDD cycle

### IV. Performance & Scalability
- **Edge Computing**: Design for Cloudflare Workers or Vercel Edge deployment
- **Caching Strategy**: 
  - Short URLs cached at edge (CDN level)
  - Analytics aggregated and cached (Redis/KV store)
  - Database queries optimized with proper indexing
- **Response Time**: 
  - Redirect responses < 100ms (p95)
  - Dashboard loads < 2s (p95)
- **Static Generation**: Use Next.js SSG/ISR where applicable for dashboard pages

### V. Mobile-First Responsive Design
- **Progressive Enhancement**: Mobile → Tablet → Desktop
- **Breakpoints**: Follow Tailwind CSS standard breakpoints
- **Touch-Friendly**: Minimum 44x44px touch targets
- **Accessibility**: WCAG 2.1 AA compliance
- **Markdown Support**: Proper rendering with sanitization (DOMPurify + marked/remark)

### VI. Privacy & Security
- **Data Minimization**: Collect only necessary analytics (clicks, referrer, device type)
- **No PII**: No personally identifiable information stored without consent
- **URL Validation**: Sanitize and validate all input URLs (prevent open redirects)
- **Rate Limiting**: Implement rate limiting on URL creation and API endpoints
- **HTTPS Only**: All production traffic must use HTTPS

### VII. Observability & Monitoring
- **Structured Logging**: JSON-formatted logs with consistent schema
- **Error Tracking**: Integration with error monitoring (Sentry or similar)
- **Analytics Pipeline**: 
  - Real-time click tracking
  - Batch aggregation for statistics
  - Data retention policy (raw data 90 days, aggregated 1 year)
- **Metrics**: Track key metrics (URLs created, total clicks, error rates, latency)

## Technology Stack

### Core Technologies
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript 5+
- **Database**: Supabase (PostgreSQL)
  - Row Level Security (RLS) enabled
  - Realtime subscriptions for live analytics
  - Auto-generated TypeScript types
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: React Context + Server State (React Query/SWR)

### Deployment & Infrastructure
- **Primary Deployment**: Vercel (with edge functions)
- **Alternative**: Cloudflare Workers + Pages (must maintain compatibility)
- **Database**: Supabase hosted service
- **Analytics Storage**: 
  - Supabase for persistent storage
  - Vercel KV or Cloudflare KV for caching

### Development Tools
- **MCP Integration**: Context7 MCP Server
  - Must be configured in `.vscode/settings.json`
  - Use for context-aware development assistance
  - Document MCP setup in README.md
- **Linting**: ESLint + Prettier
- **Testing**: Jest + React Testing Library + Playwright
- **Git Hooks**: Husky for pre-commit checks (lint, type-check, test)

## Development Workflow

### Feature Development Process
1. **Specification**: Document feature in `.specify/specs/` with clear acceptance criteria
2. **Design**: Create component/API designs with type definitions
3. **Test Writing**: Write failing tests covering all acceptance criteria
4. **User Approval**: Get approval on test cases before implementation
5. **Implementation**: Write code to pass tests (Red → Green)
6. **Refactor**: Optimize and clean up while keeping tests green
7. **Integration**: Ensure MCP Context7 is used for context gathering during development
8. **Review**: Code review focusing on constitution compliance

### Code Review Requirements
- **TypeScript**: No type errors, no `any` types
- **Tests**: All new code covered by tests
- **Performance**: No unnecessary re-renders, proper memoization
- **Accessibility**: Keyboard navigation, ARIA labels, semantic HTML
- **Security**: Input validation, no injection vulnerabilities
- **Documentation**: JSDoc for public APIs, README updates

### Database Schema Management
- **Migrations**: All schema changes via Supabase migrations
- **Versioning**: Migration files must be numbered and dated
- **Rollback Plan**: Every migration must have a down migration
- **Type Generation**: Run `supabase gen types typescript` after schema changes

### Quality Gates
- **Pre-commit**: Linting, type-checking
- **Pre-push**: Unit tests must pass
- **CI/CD**: 
  - All tests pass (unit + integration + E2E)
  - Build succeeds for target platform
  - No TypeScript errors
  - Test coverage threshold met
- **Deployment**: Automated deployment on `main` branch (Vercel/Cloudflare)

## Application Architecture

### Core Features
1. **URL Shortening**
   - Generate unique short codes (alphanumeric, 6-8 characters)
   - Custom alias support (optional)
   - URL validation and sanitization
   - Duplicate detection
   - Expiration dates (optional)

2. **Click Analytics**
   - Track clicks with timestamp
   - Capture referrer source
   - Device type detection (mobile/desktop/tablet)
   - Basic geographic data (optional)
   - Privacy-respecting (no fingerprinting)

3. **Dashboard & Statistics**
   - List all created short URLs
   - Click count per URL
   - Time-series charts (daily/weekly)
   - Top performing links
   - Markdown notes/descriptions for URLs
   - Export data (CSV/JSON)

4. **User Interface**
   - Landing page with URL shortener form
   - Dashboard with statistics
   - Individual URL detail page with analytics
   - Responsive design (mobile-first)
   - Dark mode support
   - Markdown rendering for notes/descriptions

### Database Schema (Supabase)
```typescript
// urls table
{
  id: uuid (PK)
  short_code: string (unique, indexed)
  original_url: string
  custom_alias: string | null
  description: string | null (markdown)
  created_at: timestamp
  expires_at: timestamp | null
  user_id: uuid | null (FK, for future auth)
}

// clicks table
{
  id: uuid (PK)
  url_id: uuid (FK)
  clicked_at: timestamp
  referrer: string | null
  device_type: string
  created_at: timestamp
}

// analytics_daily (materialized view)
{
  url_id: uuid
  date: date
  click_count: integer
  unique_referrers: integer
}
```

### API Design
- `POST /api/urls` - Create short URL
- `GET /api/urls` - List all URLs
- `GET /api/urls/[shortCode]` - Get URL details
- `GET /api/urls/[shortCode]/analytics` - Get analytics
- `GET /[shortCode]` - Redirect to original URL (edge optimized)
- `DELETE /api/urls/[shortCode]` - Delete short URL

## MCP Integration Requirements

### Context7 MCP Server Setup
- **Configuration**: Must be configured in workspace settings
- **Usage**: Use for gathering project context during development
- **Documentation**: Setup instructions in `docs/mcp-setup.md`
- **Best Practices**:
  - Query Context7 when working on cross-cutting features
  - Use for understanding component dependencies
  - Leverage for refactoring assistance

### Development Workflow with MCP
1. Use Context7 to understand existing codebase structure
2. Query for relevant components before making changes
3. Validate architectural decisions against existing patterns
4. Document MCP queries that provide value for future reference

## Governance

### Constitution Authority
- This constitution supersedes all other development practices
- All code reviews must verify compliance with these principles
- Deviations require explicit documentation and justification
- Amendments require team consensus and version update

### Amendment Process
1. Propose amendment with rationale
2. Document impact on existing code
3. Get team approval
4. Update constitution version
5. Create migration plan for affected code

### Enforcement
- All PRs must include constitution compliance checklist
- CI/CD pipeline enforces automated checks
- Code reviewers verify manual compliance items
- Non-compliant code will not be merged

### Continuous Improvement
- Quarterly review of constitution effectiveness
- Collect feedback from development team
- Update based on lessons learned
- Maintain changelog of constitution versions

**Version**: 1.0.0 | **Ratified**: 2026-01-05 | **Last Amended**: 2026-01-05
