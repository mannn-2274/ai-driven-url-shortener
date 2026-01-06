# URL Shortener with Click Analytics

A modern, static URL shortener application built with Next.js 14, TypeScript, and Tailwind CSS. Features include click tracking, device analytics, and markdown support - all running entirely in the browser with no backend required.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14.2-black.svg)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8.svg)](https://tailwindcss.com/)

## ✨ Features

### Core Functionality
- 🔗 **Create Short URLs** - Transform long URLs into short, shareable links
- ⚡ **Instant Redirects** - Fast client-side redirects with automatic click tracking
- 📊 **Analytics Dashboard** - View statistics and top-performing links
- 📱 **Device Detection** - Track clicks by device type (mobile/desktop)
- 📝 **Markdown Support** - Add rich formatted descriptions using GitHub Flavored Markdown
- 💾 **No Backend Required** - All data stored in browser Local Storage

### User Interface
- 🎨 **Modern Design** - Clean, professional UI with shadcn/ui components
- 📱 **Fully Responsive** - Mobile-first design with adaptive navigation
- 🌙 **Accessible** - Keyboard navigation and screen reader support
- ⚡ **Fast & Lightweight** - Static site with optimized bundle size

## 🚀 Quick Start

### Prerequisites

- Node.js 20.x or later
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd url-shortener
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   ```
   Navigate to http://localhost:3000
   ```

### Available Scripts

```bash
# Development
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format code with Prettier
npm run type-check       # TypeScript type checking

# Testing
npm test                 # Run unit tests (watch mode)
npm run test:ci          # Run tests in CI mode
npm run test:coverage    # Generate coverage report
npm run test:e2e         # Run E2E tests with Playwright
npm run test:e2e:ui      # Run E2E tests with UI
```

## 📖 Usage

### Creating a Short URL

1. Navigate to the **Create** page
2. Enter your long URL
3. (Optional) Add a custom short code (6-8 characters)
4. (Optional) Add a markdown description
5. Click **"Shorten URL"**
6. Copy your new short URL and share it!

### Viewing Your Links

- **Dashboard** (`/`) - Overview statistics and top links
- **My Links** (`/links`) - View all your shortened URLs
- **Analytics** (`/analytics`) - Detailed device breakdown and insights

### Using Short URLs

Access any short URL using: `http://your-domain/{shortCode}`

The app will automatically:
- Track the click event
- Detect the device type
- Capture the referrer
- Redirect to the original URL

## 🏗️ Architecture

### Tech Stack

- **Framework**: Next.js 14.2+ (App Router, Static Export)
- **Language**: TypeScript 5+ (Strict Mode)
- **Styling**: Tailwind CSS 3+ with shadcn/ui components
- **Validation**: Zod for runtime schema validation
- **Storage**: Browser Local Storage (client-side only)
- **Testing**: Jest + React Testing Library + Playwright

### Key Libraries

- `nanoid` - Unique short code generation
- `date-fns` - Date formatting and manipulation
- `ua-parser-js` - User agent parsing for device detection
- `react-markdown` - Markdown rendering with remark-gfm
- `recharts` - Analytics charts (ready for future use)

### Project Structure

```
url-shortener/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── [shortCode]/        # Dynamic redirect handler
│   │   ├── analytics/          # Analytics page
│   │   ├── create/             # Create URL page
│   │   ├── links/              # URL list page
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Dashboard
│   ├── components/
│   │   ├── dashboard/          # Dashboard components
│   │   ├── layout/             # Layout components (Header, Sidebar)
│   │   ├── markdown/           # Markdown renderer
│   │   ├── ui/                 # shadcn/ui components
│   │   └── url/                # URL-related components
│   ├── data/                   # Mock data & initial state
│   ├── hooks/                  # Custom React hooks
│   ├── lib/
│   │   ├── analytics/          # Analytics utilities
│   │   ├── generators/         # Short code generation
│   │   ├── storage/            # Local Storage operations
│   │   ├── utils/              # Utility functions
│   │   └── validators/         # Validation functions
│   ├── styles/                 # Global styles
│   └── types/                  # TypeScript type definitions
├── tests/                      # Test files
├── public/                     # Static assets
└── e2e/                        # E2E tests
```

## 💾 Data Storage

### Local Storage Schema

All data is stored in browser Local Storage as JSON:

**Keys:**
- `urls` - Array of ShortUrl objects
- `clicks` - Array of ClickEvent objects
- `settings` - App settings (theme, preferences)
- `_metadata` - Storage version and metadata

**Storage Limits:**
- Most browsers: ~5-10 MB per domain
- The app handles quota exceeded errors gracefully

**Data Persistence:**
- Data persists across browser sessions
- Clearing browser data will remove all stored URLs

### Data Models

#### ShortUrl
```typescript
{
  id: string;              // UUID
  shortCode: string;       // 6-8 characters
  originalUrl: string;     // Full URL
  description?: string;    // Markdown text
  createdAt: string;       // ISO 8601 timestamp
  clickCount: number;      // Total clicks
}
```

#### ClickEvent
```typescript
{
  id: string;              // UUID
  urlId: string;           // Foreign key to ShortUrl
  timestamp: string;       // ISO 8601 timestamp
  deviceType: string;      // 'mobile' | 'desktop' | 'unknown'
  referrer?: string;       // Referrer URL
}
```

## 🔒 Security

- ✅ URL validation prevents invalid/malicious URLs
- ✅ XSS protection with React's built-in escaping
- ✅ Markdown rendering sanitized via react-markdown
- ✅ No server-side code execution (static site)
- ✅ All data stored locally (no data leaves the browser)

## 🌐 Deployment

### Static Export

The app is configured for static export and can be deployed to any static hosting service:

```bash
npm run build
```

This generates an `out/` directory with static files.

### Deployment Options

#### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

#### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=out
```

#### Cloudflare Pages
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `out`

#### GitHub Pages
```bash
# Add to package.json
"homepage": "https://yourusername.github.io/url-shortener"

# Build and deploy
npm run build
# Copy out/ contents to gh-pages branch
```

## 🧪 Testing

### Unit Tests
```bash
npm test                  # Watch mode
npm run test:ci           # CI mode
npm run test:coverage     # With coverage
```

### E2E Tests
```bash
npm run test:e2e         # Headless mode
npm run test:e2e:ui      # Interactive UI
```

### Manual Testing Checklist

- [ ] Create short URL with valid long URL
- [ ] Create short URL with custom code
- [ ] Create short URL with markdown description
- [ ] Access short URL and verify redirect
- [ ] Verify click is tracked in analytics
- [ ] View all URLs in list
- [ ] Delete a URL
- [ ] View dashboard statistics
- [ ] Check device breakdown in analytics
- [ ] Test on mobile device
- [ ] Test keyboard navigation
- [ ] Test with screen reader

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript strict mode
- Use functional components with hooks
- Write tests for new features
- Follow the existing code style
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [shadcn/ui](https://ui.shadcn.com/) - Component library
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Zod](https://zod.dev/) - Schema validation
- [nanoid](https://github.com/ai/nanoid) - Unique ID generation

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check the documentation in `/specs/001-url-shortener/`
- Review the quickstart guide in `/specs/001-url-shortener/quickstart.md`

## 🗺️ Roadmap

Future enhancements:
- [ ] Export/import data functionality
- [ ] QR code generation for short URLs
- [ ] Advanced analytics with charts
- [ ] URL expiration/TTL support
- [ ] Password protection for URLs
- [ ] Custom domains support
- [ ] Dark mode toggle

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
