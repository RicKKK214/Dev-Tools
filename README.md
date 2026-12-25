# Developer Toolbox

A production-quality collection of free, fast, privacy-first developer tools that run entirely in the browser.

## Features

- **25+ Developer Tools** — JSON, encoding, web, text, security, formatting, regex, and color tools
- **Privacy-First** — All processing happens locally in the browser. No data is uploaded to any server.
- **Fast** — Optimized bundle with code splitting, lazy loading, and minimal dependencies.
- **SEO-Optimized** — Unique meta tags, structured data, sitemap, semantic HTML for every page.
- **Mobile-First** — Responsive design that works beautifully on all devices.
- **Dark/Light Mode** — Theme preference saved locally.
- **Global Search** — Instant tool search with keyboard navigation.
- **Extensible** — Easy to add new tools with a consistent architecture.

## Tools Included

### JSON
- JSON Formatter & Pretty Printer
- JSON Validator
- JSON Minifier
- JSON to CSV Converter
- JSON to TypeScript Interface Generator

### Encoding / Decoding
- Base64 Encoder
- Base64 Decoder
- URL Encoder
- URL Decoder
- HTML Entity Encoder
- HTML Entity Decoder

### Web / Developer
- JWT Decoder (with security warning)
- UUID v4 Generator
- Unix Timestamp Converter
- HTTP Status Code Reference
- MIME Type Lookup

### Security
- Hash Generator (SHA-256, SHA-384, SHA-512, SHA-1, MD5)

### Text
- Word Counter, Character Counter, Line Counter
- Remove Duplicate Lines
- Sort Lines
- Text Case Converter (lowercase, UPPERCASE, Title Case, Sentence case, camelCase, snake_case, kebab-case)

### Formatting
- HTML Formatter
- CSS Formatter
- JavaScript Formatter

### Regex
- Regex Tester with live matching, capture groups, and common patterns

### Color
- Color Converter (HEX, RGB, HSL, HSV) with color picker

## Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development and optimized builds
- **React Router** for client-side routing
- **Web Crypto API** for cryptographic operations
- **No external CSS framework** — custom CSS for minimal bundle size

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npx tsc --noEmit
```

## Project Structure

```
src/
├── components/       # Shared components (Layout, Header, Footer, SearchBar, etc.)
├── config/           # Site configuration (domain, analytics, ads)
├── data/             # Tool registry, guides data
├── hooks/            # Custom hooks (useCopyToClipboard, useDownload, useSeo)
├── pages/            # Page components (Home, ToolPage, About, Privacy, etc.)
├── styles/           # Global CSS with theme variables
├── tools/            # Tool implementations organized by category
│   ├── json/
│   ├── encoding/
│   ├── web/
│   ├── text/
│   ├── security/
│   ├── formatting/
│   ├── regex/
│   └── color/
└── App.tsx           # Route definitions
```

## Adding a New Tool

1. Create the tool component in `src/tools/<category>/<ToolName>.tsx`
2. Add the tool definition in `src/data/tools.ts`:

```typescript
{
  id: 'my-new-tool',
  name: 'My New Tool',
  slug: 'my-new-tool',
  category: 'json', // or encoding, web, text, security, formatting, regex, color
  description: 'Full description for SEO and tool page',
  shortDescription: 'Short description for cards and search',
  seo: {
    title: 'My New Tool - Free Online Tool',
    description: 'Meta description for SEO',
    keywords: ['keyword1', 'keyword2'],
  },
  relatedTools: ['json-formatter', 'json-validator'],
  component: lazy(() => import('../tools/category/MyNewTool')),
}
```

3. The tool will automatically appear on the homepage, in search, and have its own URL.

## Deployment

### Cloudflare Pages

1. Connect your Git repository to Cloudflare Pages
2. Configure:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Node.js version:** 18+
3. Deploy

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `GA_MEASUREMENT_ID` | Google Analytics measurement ID | (empty) |

Configure these in `src/config/site.ts`.

### Custom Domain

1. Add your domain in Cloudflare Pages settings
2. Update `SITE_CONFIG.domain` in `src/config/site.ts`
3. Update `sitemap.xml` URLs with your production domain

## Monetization Architecture

### Advertising (AdSense)
Production builds use `ADS_CONFIG` in `src/config/site.ts` to add one Auto ads script to the document head and generate `dist/ads.txt`. Set `enabled` to false and rebuild to remove both. Development and staging mode skip ads.

Use a verified site in AdSense, configure a certified consent message where required and enable Auto ads under Ads → By site. Preview placements and exclude sensitive tool pages as appropriate. Check /ads.txt after deployment.

### Future Premium Features
- Architecture supports adding: batch processing, API access, saved presets, custom themes
- All tools remain free; premium features are additive

## Analytics

Google Analytics integration is prepared but disabled by default:
1. Set `ANALYTICS_CONFIG.googleAnalyticsId` to your measurement ID
2. Set `ANALYTICS_CONFIG.enabled = true`

## SEO Strategy

- **Unique meta tags** for every page (title, description, keywords)
- **Open Graph and Twitter Card** metadata
- **Schema.org structured data** (WebApplication) for tool pages
- **Semantic HTML** with proper heading hierarchy
- **Canonical URLs** for all pages
- **Sitemap.xml** with all tool and guide URLs
- **robots.txt** for crawler guidance
- **Internal linking** between related tools
- **Developer guides** for educational content and organic traffic

## Performance

- **Code splitting** — each tool is lazy-loaded on demand
- **Minimal dependencies** — only React, React Router, and Vite
- **Optimized CSS** — no framework overhead
- **No blocking scripts** — all processing is client-side
- **Small vendor bundle** — ~73KB gzipped

## Security

- **No eval()** — never executes user input as code
- **Web Crypto API** — uses browser-native cryptographic functions
- **XSS prevention** — output is escaped, no dangerouslySetInnerHTML with user data
- **No secrets** — no API keys, tokens, or credentials in the codebase
- **ReDoS mitigation** — regex tool limits match count

## Testing

Run `npm test` with Node.js 24. The JSON-to-CSV tests use the built-in
Node test runner and require no package installation.

The converter accepts one object or an array of objects. Columns follow
first appearance across rows. Missing and null values produce empty cells.
Nested objects and arrays are serialized as JSON. Choose Tab to export
tab-separated data. Editing the input or delimiter clears the previous export.


Test every tool manually with:
- Valid input
- Invalid input
- Empty input
- Large input
- Copy and download functionality
- Mobile and desktop layouts
- Dark and light mode
- Keyboard navigation

## License

MIT

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request
