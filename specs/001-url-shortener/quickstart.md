# Quickstart Guide: URL Shortener

**Feature**: URL Shortener with Click Analytics  
**Branch**: `001-url-shortener`  
**Last Updated**: 2026-01-05

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Initial Setup](#initial-setup)
3. [Development Workflow](#development-workflow)
4. [Project Structure](#project-structure)
5. [Testing](#testing)
6. [Building & Deployment](#building--deployment)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software

- **Node.js**: v18.17.0 or higher
- **npm**: v9.0.0 or higher (comes with Node.js)
- **Git**: Latest version
- **VS Code**: Latest version (recommended)

### Recommended VS Code Extensions

- **ESLint** (dbaeumer.vscode-eslint)
- **Prettier** (esbenp.prettier-vscode)
- **Tailwind CSS IntelliSense** (bradlc.vscode-tailwindcss)
- **TypeScript and JavaScript Language Features** (built-in)

### Verify Installation

```bash
node --version  # Should be v18.17.0+
npm --version   # Should be v9.0.0+
git --version   # Any recent version
```

---

## Initial Setup

### 1. Clone Repository & Checkout Branch

```bash
# If not already cloned
git clone <repository-url>
cd url-shortener

# Checkout feature branch
git checkout 001-url-shortener
```

### 2. Install Dependencies

```bash
npm install
```

This installs:
- **Next.js 14+**: React framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **shadcn/ui**: UI components
- **Zod**: Schema validation
- **Recharts**: Data visualization
- **react-markdown**: Markdown rendering
- **nanoid**: Short code generation
- **ua-parser-js**: Device detection
- **date-fns**: Date utilities
- **Jest & React Testing Library**: Unit/integration testing
- **Playwright**: E2E testing

### 3. Initialize shadcn/ui Components

```bash
# Initialize shadcn/ui
npx shadcn-ui@latest init

# Add required components
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add table
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add select
npx shadcn-ui@latest add toast
```

### 4. Configure Environment

Create `.env.local` (optional, for any future configuration):

```bash
# No environment variables needed for static site
# This file is for future extensibility
```

### 5. Verify Setup

```bash
# Run development server
npm run dev

# Open browser to http://localhost:3000
# You should see the application homepage
```

---

## Development Workflow

### Starting Development

```bash
# Start dev server with hot reload
npm run dev

# Server runs on http://localhost:3000
```

### Coding Standards

1. **TypeScript Strict Mode**: Always enabled
2. **No `any` Types**: Use `unknown` with type guards
3. **Zod Validation**: Validate all external data
4. **Component Structure**:
   - Server Components by default
   - Use `'use client'` only when needed (interactivity, hooks)
5. **File Naming**:
   - Components: `PascalCase.tsx`
   - Utilities: `camelCase.ts`
   - Types: `*.types.ts`
   - Tests: `*.test.ts(x)` or `*.spec.ts(x)`

### Test-Driven Development (TDD)

**Always write tests before implementation:**

```bash
# 1. Write failing test
npm test -- --watch <test-file>

# 2. Implement feature to pass test
# Edit source files

# 3. Refactor while keeping tests green
# Clean up code

# 4. Run all tests
npm test
```

### Git Workflow

```bash
# 1. Create feature branch (if not exists)
git checkout -b 001-url-shortener

# 2. Make changes and commit frequently
git add .
git commit -m "feat: implement short URL generation"

# 3. Push to remote
git push origin 001-url-shortener

# 4. Create pull request for review
```

### Commit Message Convention

Follow Conventional Commits:

```
feat: add URL shortening form
fix: correct device detection logic
docs: update README with setup instructions
test: add tests for analytics calculations
refactor: extract storage adapter interface
style: format code with Prettier
chore: update dependencies
```

---

## Project Structure

```
url-shortener/
├── src/
│   ├── app/                    # Next.js pages (App Router)
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Dashboard (/)
│   │   ├── create/             # Create URL page
│   │   ├── links/              # URL list page
│   │   ├── analytics/          # Analytics page
│   │   └── [shortCode]/        # Redirect page
│   ├── components/             # React components
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── layout/             # Layout components
│   │   ├── dashboard/          # Dashboard components
│   │   ├── url/                # URL management
│   │   └── analytics/          # Analytics components
│   ├── lib/                    # Business logic
│   │   ├── storage/            # Local Storage operations
│   │   ├── generators/         # Code generation
│   │   ├── validators/         # Validation logic
│   │   ├── analytics/          # Analytics calculations
│   │   └── utils/              # Helper functions
│   ├── data/                   # Mock data
│   ├── types/                  # TypeScript types
│   ├── hooks/                  # Custom React hooks
│   └── styles/                 # Global styles
├── tests/
│   ├── unit/                   # Unit tests
│   ├── integration/            # Integration tests
│   └── e2e/                    # E2E tests (Playwright)
├── public/                     # Static assets
├── specs/                      # Feature specifications
└── ...config files
```

### Key Files

- **`next.config.js`**: Next.js configuration (static export enabled)
- **`tsconfig.json`**: TypeScript configuration (strict mode)
- **`tailwind.config.ts`**: Tailwind CSS configuration
- **`jest.config.js`**: Jest configuration
- **`playwright.config.ts`**: Playwright configuration
- **`package.json`**: Dependencies and scripts

---

## Testing

### Unit Tests (Jest + React Testing Library)

```bash
# Run all unit tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run specific test file
npm test -- shortCodeGenerator.test.ts

# Run tests with coverage
npm test -- --coverage
```

### Integration Tests

```bash
# Run integration tests
npm test -- integration/

# Example: Test storage operations
npm test -- integration/storage/
```

### E2E Tests (Playwright)

```bash
# Install Playwright browsers (first time only)
npx playwright install

# Run E2E tests
npm run test:e2e

# Run E2E tests in UI mode (interactive)
npm run test:e2e:ui

# Run specific E2E test
npm run test:e2e -- create-url.spec.ts
```

### Test Coverage

```bash
# Generate coverage report
npm test -- --coverage

# View HTML coverage report
# Open coverage/lcov-report/index.html in browser
```

**Coverage Goals**:
- Overall: 80%+
- Critical paths (URL creation, redirect, analytics): 95%+

---

## Building & Deployment

### Build Static Site

```bash
# Create production build
npm run build

# Output directory: ./out
# Contains static HTML/CSS/JS files
```

### Preview Production Build

```bash
# Build and serve static files
npm run build
npx serve@latest out

# Open http://localhost:3000
```

### Deployment Options

#### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

**Auto-deploy**: Connect GitHub repo to Vercel for automatic deployments on push.

#### Option 2: Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --dir=out --prod
```

#### Option 3: Cloudflare Pages

1. Go to Cloudflare Dashboard → Pages
2. Connect GitHub repository
3. Set build command: `npm run build`
4. Set output directory: `out`
5. Deploy

#### Option 4: GitHub Pages

```bash
# Build
npm run build

# Deploy to gh-pages branch
npx gh-pages -d out
```

Configure GitHub repo settings:
- Settings → Pages → Source: Deploy from branch
- Branch: `gh-pages` / `/ (root)`

---

## Development Commands

### Main Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server (not for static export)
npm test             # Run unit/integration tests
npm run test:e2e     # Run E2E tests
npm run lint         # Lint code
npm run format       # Format code with Prettier
npm run type-check   # TypeScript type checking
```

### Utility Commands

```bash
# Install new dependency
npm install <package-name>

# Install dev dependency
npm install -D <package-name>

# Update dependencies
npm update

# Check outdated packages
npm outdated

# Clean install (if issues)
rm -rf node_modules package-lock.json
npm install
```

---

## Troubleshooting

### Issue: Port 3000 Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### Issue: TypeScript Errors

```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build

# Check for type errors
npm run type-check
```

### Issue: Tailwind Styles Not Working

```bash
# Verify Tailwind config
# Check tailwind.config.ts has correct content paths

# Restart dev server
npm run dev
```

### Issue: Tests Failing

```bash
# Clear Jest cache
npm test -- --clearCache

# Update snapshots (if using snapshot tests)
npm test -- -u

# Run tests with verbose output
npm test -- --verbose
```

### Issue: Local Storage Not Persisting

- Check browser settings (cookies/storage enabled)
- Check browser console for errors
- Try incognito/private mode
- Clear Local Storage and reload:
  ```javascript
  // In browser console
  localStorage.clear();
  location.reload();
  ```

### Issue: Build Fails

```bash
# Clean build artifacts
rm -rf .next out

# Clean install dependencies
rm -rf node_modules package-lock.json
npm install

# Build again
npm run build
```

### Issue: E2E Tests Not Running

```bash
# Reinstall Playwright browsers
npx playwright install --with-deps

# Run with debug mode
PWDEBUG=1 npm run test:e2e
```

---

## Additional Resources

### Documentation

- **Next.js**: https://nextjs.org/docs
- **TypeScript**: https://www.typescriptlang.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **shadcn/ui**: https://ui.shadcn.com
- **Zod**: https://zod.dev
- **Recharts**: https://recharts.org
- **Jest**: https://jestjs.io/docs
- **Playwright**: https://playwright.dev

### Project-Specific Docs

- **Feature Spec**: `specs/001-url-shortener/spec.md`
- **Technical Plan**: `specs/001-url-shortener/plan.md`
- **Data Model**: `specs/001-url-shortener/data-model.md`
- **Research**: `specs/001-url-shortener/research.md`

### Getting Help

1. Check this quickstart guide
2. Review project documentation in `specs/`
3. Check GitHub issues
4. Ask in team chat/Slack
5. Review constitution: `.specify/memory/constitution.md`

---

## Next Steps

After setup:

1. ✅ Verify all tests pass: `npm test`
2. ✅ Run linting: `npm run lint`
3. ✅ Check type safety: `npm run type-check`
4. ✅ Start development: `npm run dev`
5. 📝 Review feature spec: `specs/001-url-shortener/spec.md`
6. 🎯 Begin TDD cycle: Write tests → Implement → Refactor

---

**Ready to code!** 🚀

For questions or issues, refer to the project documentation or contact the team.
