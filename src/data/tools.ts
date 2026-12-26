import { lazy } from 'react';

export interface ToolDefinition {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  shortDescription: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  relatedTools: string[];
  component: React.LazyExoticComponent<React.ComponentType>;
  popular?: boolean;
}

// JSON Tools
const JsonFormatter = lazy(() => import('../tools/json/JsonFormatter'));
const JsonValidator = lazy(() => import('../tools/json/JsonValidator'));
const JsonMinifier = lazy(() => import('../tools/json/JsonMinifier'));
const JsonToCsv = lazy(() => import('../tools/json/JsonToCsv'));
const JsonToTypescript = lazy(() => import('../tools/json/JsonToTypescript'));

// Encoding Tools
const Base64Encoder = lazy(() => import('../tools/encoding/Base64Encoder'));
const Base64Decoder = lazy(() => import('../tools/encoding/Base64Decoder'));
const UrlEncoder = lazy(() => import('../tools/encoding/UrlEncoder'));
const UrlDecoder = lazy(() => import('../tools/encoding/UrlDecoder'));
const HtmlEncoder = lazy(() => import('../tools/encoding/HtmlEncoder'));
const HtmlDecoder = lazy(() => import('../tools/encoding/HtmlDecoder'));

// Web Tools
const JwtDecoder = lazy(() => import('../tools/web/JwtDecoder'));
const UuidGenerator = lazy(() => import('../tools/web/UuidGenerator'));
const TimestampConverter = lazy(() => import('../tools/web/TimestampConverter'));
const HttpStatusCodes = lazy(() => import('../tools/web/HttpStatusCodes'));
const MimeTypeLookup = lazy(() => import('../tools/web/MimeTypeLookup'));

// Hash/Security Tools
const HashGenerator = lazy(() => import('../tools/security/HashGenerator'));

// Text Tools
const TextTools = lazy(() => import('../tools/text/TextTools'));

// Formatters
const HtmlFormatter = lazy(() => import('../tools/formatting/HtmlFormatter'));
const CssFormatter = lazy(() => import('../tools/formatting/CssFormatter'));
const JsFormatter = lazy(() => import('../tools/formatting/JsFormatter'));

// Regex
const RegexTester = lazy(() => import('../tools/regex/RegexTester'));

// Color
const ColorConverter = lazy(() => import('../tools/color/ColorConverter'));

export const tools: ToolDefinition[] = [
  {
    id: 'pdf-editor', slug: 'pdf-editor', name: 'PDF Editor', category: 'pdf', popular: true,
    description: 'Edit text, draw a signature, add photos and organize pages. Free, with no watermark.',
    shortDescription: 'Edit, sign, merge and rearrange PDF pages',
    seo: {
      title: 'Free PDF Editor – Edit and Sign PDFs Online',
      description: 'Add or replace text, draw, highlight, insert images and organize PDF pages in your browser.',
      keywords: ['pdf editor', 'edit pdf', 'merge pdf', 'sign pdf', 'highlight', 'rotate pdf', 'annotate'],
    },
    relatedTools: [],
    component: lazy(() => import('../tools/pdf/PdfEditor')),
  },
  // JSON Tools
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    slug: 'json-formatter',
    category: 'json',
    description: 'Format and pretty-print JSON data with customizable indentation. Validate, minify, and download your JSON.',
    shortDescription: 'Format, validate, and pretty-print JSON data',
    seo: {
      title: 'JSON Formatter & Pretty Printer - Free Online Tool',
      description: 'Format and pretty-print JSON data online. Validate JSON, adjust indentation, minify, and download. Free, fast, and private — all processing happens in your browser.',
      keywords: ['json formatter', 'json pretty print', 'json beautifier', 'format json online', 'json validator'],
    },
    relatedTools: ['json-validator', 'json-minifier', 'json-to-csv', 'json-to-typescript'],
    component: JsonFormatter,
    popular: true,
  },
  {
    id: 'json-validator',
    name: 'JSON Validator',
    slug: 'json-validator',
    category: 'json',
    description: 'Validate JSON data with clear error messages and location highlighting. Check if your JSON is valid and get helpful error details.',
    shortDescription: 'Validate JSON with clear error messages',
    seo: {
      title: 'JSON Validator - Check JSON Syntax Online',
      description: 'Validate JSON data online with clear error messages and location details. Free, fast, and private — no data sent to any server.',
      keywords: ['json validator', 'validate json', 'json checker', 'json syntax checker', 'json lint'],
    },
    relatedTools: ['json-formatter', 'json-minifier', 'json-to-csv'],
    component: JsonValidator,
    popular: true,
  },
  {
    id: 'json-minifier',
    name: 'JSON Minifier',
    slug: 'json-minifier',
    category: 'json',
    description: 'Minify JSON data by removing whitespace and formatting. Validate before minifying and download the result.',
    shortDescription: 'Minify JSON by removing whitespace',
    seo: {
      title: 'JSON Minifier - Compress JSON Online',
      description: 'Minify JSON data online by removing whitespace. Validate before compressing. Free, fast, and private — all processing in your browser.',
      keywords: ['json minifier', 'compress json', 'minify json online', 'json compact'],
    },
    relatedTools: ['json-formatter', 'json-validator'],
    component: JsonMinifier,
  },
  {
    id: 'json-to-csv',
    name: 'JSON to CSV',
    slug: 'json-to-csv',
    category: 'json',
    description: 'Convert JSON arrays to CSV format. Transform your JSON data into spreadsheet-compatible format for Excel and Google Sheets.',
    shortDescription: 'Convert JSON arrays to CSV format',
    seo: {
      title: 'JSON to CSV Converter - Free Online Tool',
      description: 'Convert JSON arrays to CSV format online. Export JSON data for Excel and Google Sheets. Free, fast, and private.',
      keywords: ['json to csv', 'convert json to csv', 'json csv converter', 'json to spreadsheet'],
    },
    relatedTools: ['json-formatter', 'json-to-typescript'],
    component: JsonToCsv,
  },
  {
    id: 'json-to-typescript',
    name: 'JSON to TypeScript',
    slug: 'json-to-typescript',
    category: 'json',
    description: 'Generate TypeScript interfaces and types from JSON data. Automatically create type definitions from your JSON objects.',
    shortDescription: 'Generate TypeScript types from JSON',
    seo: {
      title: 'JSON to TypeScript Interface Generator',
      description: 'Generate TypeScript interfaces and types from JSON data automatically. Free, fast, and private — all processing in your browser.',
      keywords: ['json to typescript', 'json to interface', 'typescript generator', 'json types'],
    },
    relatedTools: ['json-formatter', 'json-to-csv'],
    component: JsonToTypescript,
  },

  // Encoding Tools
  {
    id: 'base64-encoder',
    name: 'Base64 Encoder',
    slug: 'base64-encoder',
    category: 'encoding',
    description: 'Encode text and data to Base64 format. Convert strings to Base64 encoding directly in your browser.',
    shortDescription: 'Encode text to Base64 format',
    seo: {
      title: 'Base64 Encoder - Encode Text to Base64 Online',
      description: 'Encode text and data to Base64 format online. Free, fast, and private — all encoding happens in your browser.',
      keywords: ['base64 encoder', 'encode base64', 'text to base64', 'base64 encode online'],
    },
    relatedTools: ['base64-decoder', 'url-encoder', 'url-decoder'],
    component: Base64Encoder,
    popular: true,
  },
  {
    id: 'base64-decoder',
    name: 'Base64 Decoder',
    slug: 'base64-decoder',
    category: 'encoding',
    description: 'Decode Base64 encoded text back to its original form. Free online Base64 decoder with privacy-first processing.',
    shortDescription: 'Decode Base64 text back to original',
    seo: {
      title: 'Base64 Decoder - Decode Base64 Online',
      description: 'Decode Base64 encoded text back to its original form. Free, fast, and private — all decoding happens in your browser.',
      keywords: ['base64 decoder', 'decode base64', 'base64 to text', 'base64 decode online'],
    },
    relatedTools: ['base64-encoder', 'url-encoder', 'url-decoder'],
    component: Base64Decoder,
    popular: true,
  },
  {
    id: 'url-encoder',
    name: 'URL Encoder',
    slug: 'url-encoder',
    category: 'encoding',
    description: 'Encode text for safe use in URLs. Percent-encode special characters for URL parameters and paths.',
    shortDescription: 'Encode text for safe URL usage',
    seo: {
      title: 'URL Encoder - Percent Encode Text for URLs',
      description: 'Encode text for safe use in URLs. Percent-encode special characters online. Free, fast, and private.',
      keywords: ['url encoder', 'percent encode', 'url encode online', 'urlencode'],
    },
    relatedTools: ['url-decoder', 'base64-encoder', 'html-encoder'],
    component: UrlEncoder,
  },
  {
    id: 'url-decoder',
    name: 'URL Decoder',
    slug: 'url-decoder',
    category: 'encoding',
    description: 'Decode percent-encoded URL text back to its original form. Free online URL decoder.',
    shortDescription: 'Decode percent-encoded URL text',
    seo: {
      title: 'URL Decoder - Decode Percent-Encoded URLs',
      description: 'Decode percent-encoded URL text back to its original form. Free, fast, and private — all processing in your browser.',
      keywords: ['url decoder', 'decode url', 'percent decode', 'urldecode online'],
    },
    relatedTools: ['url-encoder', 'base64-decoder', 'html-decoder'],
    component: UrlDecoder,
  },
  {
    id: 'html-encoder',
    name: 'HTML Encoder',
    slug: 'html-encoder',
    category: 'encoding',
    description: 'Encode special characters as HTML entities. Prevent XSS and display special characters safely in HTML.',
    shortDescription: 'Encode text as HTML entities',
    seo: {
      title: 'HTML Entity Encoder - Encode Special Characters',
      description: 'Encode special characters as HTML entities online. Prevent XSS issues. Free, fast, and private.',
      keywords: ['html encoder', 'html entity encoder', 'encode html', 'html special characters'],
    },
    relatedTools: ['html-decoder', 'url-encoder', 'base64-encoder'],
    component: HtmlEncoder,
  },
  {
    id: 'html-decoder',
    name: 'HTML Decoder',
    slug: 'html-decoder',
    category: 'encoding',
    description: 'Decode HTML entities back to their original characters. Convert &amp;, &lt;, &gt; and other entities.',
    shortDescription: 'Decode HTML entities to characters',
    seo: {
      title: 'HTML Entity Decoder - Decode HTML Entities',
      description: 'Decode HTML entities back to their original characters. Free, fast, and private — all processing in your browser.',
      keywords: ['html decoder', 'html entity decoder', 'decode html', 'unescape html'],
    },
    relatedTools: ['html-encoder', 'url-decoder', 'base64-decoder'],
    component: HtmlDecoder,
  },

  // Web Tools
  {
    id: 'jwt-decoder',
    name: 'JWT Decoder',
    slug: 'jwt-decoder',
    category: 'web',
    description: 'Decode JSON Web Tokens (JWT) to view the header and payload. Note: decoding does not verify the signature.',
    shortDescription: 'Decode JWT tokens to view contents',
    seo: {
      title: 'JWT Decoder - Decode JSON Web Tokens Online',
      description: 'Decode JWT tokens to view header and payload. Free, fast, and private — all decoding happens in your browser. Note: decoding does not verify signatures.',
      keywords: ['jwt decoder', 'decode jwt', 'json web token', 'jwt viewer', 'jwt parser'],
    },
    relatedTools: ['base64-decoder', 'hash-generator'],
    component: JwtDecoder,
    popular: true,
  },
  {
    id: 'uuid-generator',
    name: 'UUID Generator',
    slug: 'uuid-generator',
    category: 'web',
    description: 'Generate UUIDs (v4) for use in databases, APIs, and applications. Generate single or multiple UUIDs at once.',
    shortDescription: 'Generate UUIDs (v4) instantly',
    seo: {
      title: 'UUID Generator - Generate UUID v4 Online',
      description: 'Generate UUID v4 identifiers online. Create single or multiple UUIDs. Free, fast, and private.',
      keywords: ['uuid generator', 'generate uuid', 'uuid v4', 'guid generator', 'unique id generator'],
    },
    relatedTools: ['timestamp-converter', 'hash-generator'],
    component: UuidGenerator,
    popular: true,
  },
  {
    id: 'timestamp-converter',
    name: 'Timestamp Converter',
    slug: 'timestamp-converter',
    category: 'web',
    description: 'Convert Unix timestamps to human-readable dates and vice versa. Support for seconds, milliseconds, UTC, and local time.',
    shortDescription: 'Convert Unix timestamps to dates',
    seo: {
      title: 'Unix Timestamp Converter - Date to Timestamp',
      description: 'Convert Unix timestamps to human-readable dates and back. Support for seconds, milliseconds, UTC, and local time. Free and private.',
      keywords: ['timestamp converter', 'unix timestamp', 'epoch converter', 'date to timestamp'],
    },
    relatedTools: ['uuid-generator'],
    component: TimestampConverter,
    popular: true,
  },
  {
    id: 'http-status-codes',
    name: 'HTTP Status Codes',
    slug: 'http-status-codes',
    category: 'web',
    description: 'Complete reference of HTTP status codes with explanations. Search and browse all standard HTTP response codes.',
    shortDescription: 'Searchable HTTP status code reference',
    seo: {
      title: 'HTTP Status Codes Reference - Complete List',
      description: 'Complete reference of HTTP status codes with explanations. Search and browse all standard HTTP response codes.',
      keywords: ['http status codes', 'http response codes', 'status code reference', 'http codes list'],
    },
    relatedTools: ['mime-type-lookup'],
    component: HttpStatusCodes,
  },
  {
    id: 'mime-type-lookup',
    name: 'MIME Type Lookup',
    slug: 'mime-type-lookup',
    category: 'web',
    description: 'Look up MIME types by file extension and vice versa. Complete reference of common MIME types.',
    shortDescription: 'Look up MIME types and extensions',
    seo: {
      title: 'MIME Type Lookup - Find MIME Types by Extension',
      description: 'Look up MIME types by file extension and vice versa. Complete reference of common MIME types for web development.',
      keywords: ['mime type', 'mime lookup', 'content type', 'file extension mime'],
    },
    relatedTools: ['http-status-codes'],
    component: MimeTypeLookup,
  },

  // Security Tools
  {
    id: 'hash-generator',
    name: 'Hash Generator',
    slug: 'hash-generator',
    category: 'security',
    description: 'Generate cryptographic hashes including SHA-256, SHA-1, and MD5. Uses the Web Crypto API for secure hashing.',
    shortDescription: 'Generate SHA-256, SHA-1, and MD5 hashes',
    seo: {
      title: 'Hash Generator - SHA-256, SHA-1, MD5 Online',
      description: 'Generate cryptographic hashes (SHA-256, SHA-1, MD5) online. Uses Web Crypto API. Free, fast, and private.',
      keywords: ['hash generator', 'sha256', 'sha-256', 'md5 hash', 'sha1 hash', 'hash calculator'],
    },
    relatedTools: ['jwt-decoder', 'base64-encoder'],
    component: HashGenerator,
    popular: true,
  },

  // Text Tools
  {
    id: 'text-tools',
    name: 'Text Tools',
    slug: 'text-tools',
    category: 'text',
    description: 'Word counter, character counter, line counter, remove duplicate lines, sort lines, and text case converter.',
    shortDescription: 'Count words, characters, sort lines, convert case',
    seo: {
      title: 'Text Tools - Word Counter, Case Converter & More',
      description: 'Free text tools: word counter, character counter, line counter, remove duplicates, sort lines, and case converter. All processing in your browser.',
      keywords: ['word counter', 'character counter', 'text case converter', 'remove duplicate lines', 'sort lines'],
    },
    relatedTools: ['regex-tester'],
    component: TextTools,
    popular: true,
  },

  // Formatters
  {
    id: 'html-formatter',
    name: 'HTML Formatter',
    slug: 'html-formatter',
    category: 'formatting',
    description: 'Format and beautify HTML code with proper indentation. Make messy HTML readable and well-structured.',
    shortDescription: 'Format and beautify HTML code',
    seo: {
      title: 'HTML Formatter - Beautify HTML Code Online',
      description: 'Format and beautify HTML code with proper indentation online. Free, fast, and private — all formatting in your browser.',
      keywords: ['html formatter', 'html beautifier', 'format html', 'html indenter', 'html prettifier'],
    },
    relatedTools: ['css-formatter', 'js-formatter'],
    component: HtmlFormatter,
  },
  {
    id: 'css-formatter',
    name: 'CSS Formatter',
    slug: 'css-formatter',
    category: 'formatting',
    description: 'Format and beautify CSS code with proper indentation. Make minified or messy CSS readable.',
    shortDescription: 'Format and beautify CSS code',
    seo: {
      title: 'CSS Formatter - Beautify CSS Code Online',
      description: 'Format and beautify CSS code with proper indentation online. Free, fast, and private — all formatting in your browser.',
      keywords: ['css formatter', 'css beautifier', 'format css', 'css indenter', 'css prettifier'],
    },
    relatedTools: ['html-formatter', 'js-formatter'],
    component: CssFormatter,
  },
  {
    id: 'js-formatter',
    name: 'JavaScript Formatter',
    slug: 'js-formatter',
    category: 'formatting',
    description: 'Format and beautify JavaScript code with proper indentation. Make minified or messy JS readable.',
    shortDescription: 'Format and beautify JavaScript code',
    seo: {
      title: 'JavaScript Formatter - Beautify JS Code Online',
      description: 'Format and beautify JavaScript code with proper indentation online. Free, fast, and private — all formatting in your browser.',
      keywords: ['javascript formatter', 'js beautifier', 'format javascript', 'js indenter', 'javascript prettifier'],
    },
    relatedTools: ['html-formatter', 'css-formatter'],
    component: JsFormatter,
  },

  // Regex
  {
    id: 'regex-tester',
    name: 'Regex Tester',
    slug: 'regex-tester',
    category: 'regex',
    description: 'Test regular expressions with live matching, capture groups, and match highlighting. Includes common regex examples.',
    shortDescription: 'Test regex with live matching and highlighting',
    seo: {
      title: 'Regex Tester - Test Regular Expressions Online',
      description: 'Test regular expressions with live matching, capture groups, match highlighting, and common examples. Free and private.',
      keywords: ['regex tester', 'regular expression tester', 'regex checker', 'regex online', 'test regex'],
    },
    relatedTools: ['text-tools'],
    component: RegexTester,
    popular: true,
  },

  // Color
  {
    id: 'color-converter',
    name: 'Color Converter',
    slug: 'color-converter',
    category: 'color',
    description: 'Convert colors between HEX, RGB, HSL, and HSV formats. Includes color picker and live preview.',
    shortDescription: 'Convert colors between HEX, RGB, HSL, HSV',
    seo: {
      title: 'Color Converter - HEX, RGB, HSL, HSV Converter',
      description: 'Convert colors between HEX, RGB, HSL, and HSV formats. Includes color picker and live preview. Free and private.',
      keywords: ['color converter', 'hex to rgb', 'rgb to hsl', 'color picker', 'hex converter'],
    },
    relatedTools: [],
    component: ColorConverter,
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return tools.find(t => t.slug === slug);
}

export function getToolsByCategory(category: string): ToolDefinition[] {
  return tools.filter(t => t.category === category);
}

export function getPopularTools(): ToolDefinition[] {
  return tools.filter(t => t.popular);
}

export function searchTools(query: string): ToolDefinition[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return tools.filter(t =>
    t.name.toLowerCase().includes(q) ||
    t.description.toLowerCase().includes(q) ||
    t.category.toLowerCase().includes(q) ||
    t.seo.keywords.some(k => k.toLowerCase().includes(q))
  );
}
