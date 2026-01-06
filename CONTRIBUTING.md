# Contributing to URL Shortener

Thank you for your interest in contributing to the URL Shortener project! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

### Prerequisites

- Node.js 20.x or later
- npm or yarn
- Git
- A code editor (VS Code recommended)

### Setup Development Environment

1. **Fork the repository** on GitHub

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/url-shortener.git
   cd url-shortener
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/url-shortener.git
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

## Development Workflow

### Branch Naming

Use descriptive branch names:
- `feature/add-qr-code` - New features
- `fix/redirect-bug` - Bug fixes
- `docs/update-readme` - Documentation
- `refactor/storage-layer` - Code refactoring
- `test/analytics-component` - Adding tests

### Making Changes

1. **Create a new branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow the existing code style
   - Write clear, concise comments
   - Keep commits atomic and focused

3. **Test your changes**
   ```bash
   npm run type-check    # TypeScript check
   npm run lint          # ESLint check
   npm run format        # Format with Prettier
   npm test              # Run unit tests
   npm run test:e2e      # Run E2E tests
   ```

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add QR code generation"
   ```

### Commit Message Format

Follow conventional commits:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Build process or auxiliary tool changes

**Examples:**
```
feat(analytics): add time range filter
fix(redirect): handle invalid short codes
docs(readme): update installation steps
test(storage): add unit tests for urlStorage
```

### Pull Request Process

1. **Update your fork**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create Pull Request**
   - Go to GitHub and create a PR from your fork
   - Fill out the PR template completely
   - Link related issues
   - Request review from maintainers

4. **PR Requirements**
   - All tests must pass
   - Code must be formatted (Prettier)
   - No TypeScript errors
   - Documentation updated if needed
   - Commit messages follow conventions

## Code Style Guidelines

### TypeScript

- Use TypeScript strict mode
- Define types explicitly
- Avoid `any` type when possible
- Use interfaces for object shapes
- Export types alongside implementations

```typescript
// Good
interface User {
  id: string;
  name: string;
}

export function getUser(id: string): User | null {
  // implementation
}

// Avoid
export function getUser(id: any): any {
  // implementation
}
```

### React Components

- Use functional components with hooks
- Keep components focused and small
- Use TypeScript for props
- Implement proper error boundaries

```typescript
// Good
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
  return <button onClick={onClick}>{label}</button>;
}
```

### File Organization

- One component per file
- Co-locate related files
- Use barrel exports (index.ts)
- Separate concerns (UI, logic, types)

```
components/
├── dashboard/
│   ├── StatsCard.tsx
│   ├── TopLinks.tsx
│   └── index.ts
```

### Testing

- Write tests for new features
- Test edge cases
- Mock external dependencies
- Use descriptive test names

```typescript
describe('ShortCodeGenerator', () => {
  it('should generate 6 character codes by default', () => {
    const code = generateShortCode();
    expect(code).toHaveLength(6);
  });

  it('should generate unique codes', () => {
    const existingCodes = new Set(['abc123']);
    const newCode = generateUniqueShortCode(existingCodes);
    expect(existingCodes.has(newCode)).toBe(false);
  });
});
```

## Project Structure

Understanding the project structure helps with contributions:

```
url-shortener/
├── src/
│   ├── app/              # Next.js pages (App Router)
│   ├── components/       # React components
│   ├── data/            # Mock data and initial state
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility functions and services
│   ├── styles/          # Global styles
│   └── types/           # TypeScript type definitions
├── tests/               # Test files
├── e2e/                 # End-to-end tests
└── public/              # Static assets
```

## Testing Guidelines

### Unit Tests

Test individual functions and components:

```bash
npm test                  # Watch mode
npm run test:ci          # CI mode
npm run test:coverage    # With coverage
```

### E2E Tests

Test user workflows:

```bash
npm run test:e2e         # Headless
npm run test:e2e:ui      # With UI
```

### Writing Tests

- Test behavior, not implementation
- Use meaningful assertions
- Keep tests independent
- Clean up after tests

## Documentation

When adding features:

1. Update README.md if needed
2. Add JSDoc comments to functions
3. Update type definitions
4. Add examples in comments

```typescript
/**
 * Generate a unique short code
 * 
 * @param existingCodes - Set of codes already in use
 * @param maxAttempts - Maximum generation attempts (default: 10)
 * @returns A unique short code
 * @throws Error if unable to generate unique code
 * 
 * @example
 * const code = generateUniqueShortCode(new Set(['abc123']));
 * console.log(code); // 'xY9k2p'
 */
export function generateUniqueShortCode(
  existingCodes: Set<string>,
  maxAttempts: number = 10
): string {
  // implementation
}
```

## Reporting Issues

### Bug Reports

Include:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable
- Browser and OS information

### Feature Requests

Include:
- Clear description of the feature
- Use cases and benefits
- Proposed implementation (optional)
- Mockups or examples (optional)

## Questions?

- Open a discussion on GitHub
- Check existing issues and PRs
- Review the documentation in `/specs/`

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to URL Shortener! 🎉
