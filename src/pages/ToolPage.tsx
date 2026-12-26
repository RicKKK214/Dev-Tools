import { Suspense } from 'react';
import type { ToolDefinition } from '../data/tools';
import { useSeo } from '../hooks/useSeo';
import { SITE_CONFIG } from '../config/site';
import Loading from '../components/Loading';
import PrivacyNotice from '../components/PrivacyNotice';
import RelatedTools from '../components/RelatedTools';
import FaqSection from '../components/FaqSection';

interface ToolPageProps {
  tool: ToolDefinition;
}

// Tool-specific content
const TOOL_CONTENT: Record<string, { explanation: string; howToUse: string[]; example: string; faqs: { question: string; answer: string }[] }> = {
  'pdf-editor': {
    howToUse: [
      'Open a PDF or start with a blank A4 page.',
      'Choose Replace and click a text line, or add a new text box. Double-click any text you added to edit it.',
      'Drag items to move them. Use the corner handles to resize and the top handle to rotate.',
      'Add another PDF to merge it, then use the page controls to change the order.',
      'Download a copy and check the finished pages before sharing.',
    ],
    explanation: 'The editor works locally. Pages with edits become page images in the downloaded copy, so their text will no longer be searchable. Untouched PDF pages are copied. Forms, links, accessibility tags and digital signatures may change or be lost. Keep your original file.',
    example: '',
    faqs: [
      { question: 'Can I change text on a scan?', answer: 'Scans are pictures. Cover an area and add text over it. Replace detects horizontal text in many digital PDFs. It does not perform OCR or reflow paragraphs.' },
      { question: 'Can I use Cover to hide sensitive information?', answer: 'Use a dedicated redaction tool for confidential information. Cover is for visual corrections only.' },
      { question: 'Can I open a locked PDF?', answer: 'Open an unlocked copy you have permission to edit. Large files depend on the memory available on your device.' },
    ],
  },
  'json-formatter': {
    explanation: 'The JSON Formatter takes raw or minified JSON data and reformats it with proper indentation and line breaks, making it easy to read and debug. It also validates the JSON structure, catching syntax errors with helpful messages.',
    howToUse: [
      'Paste your JSON data into the input panel',
      'Choose your preferred indentation (2 or 4 spaces)',
      'Click "Format JSON" to pretty-print the data',
      'Use "Validate" to check for errors without formatting',
      'Copy or download the formatted result',
    ],
    example: '{"name":"John","age":30,"hobbies":["reading","coding"]}',
    faqs: [
      { question: 'Is my JSON data sent to a server?', answer: 'No. All formatting and validation happens entirely in your browser. Your data never leaves your device.' },
      { question: 'What JSON features are supported?', answer: 'The formatter supports all valid JSON including nested objects, arrays, strings, numbers, booleans, and null values.' },
      { question: 'Can I format very large JSON files?', answer: 'Yes, the tool can handle large JSON inputs. However, extremely large files (over 10MB) may be slower to process in the browser.' },
    ],
  },
  'json-validator': {
    explanation: 'The JSON Validator checks whether your JSON data is syntactically correct according to the JSON specification. When errors are found, it provides clear error messages with position information to help you quickly identify and fix issues.',
    howToUse: [
      'Paste your JSON data into the input area',
      'Click "Validate JSON"',
      'If valid, you will see a success message',
      'If invalid, the error message will indicate what is wrong and where',
    ],
    example: '{"valid": true, "count": 42}',
    faqs: [
      { question: 'What makes JSON invalid?', answer: 'Common issues include: trailing commas, single quotes instead of double quotes, unquoted keys, comments, and undefined values.' },
      { question: 'Does it check JSON schema?', answer: 'No, this tool validates JSON syntax only. For schema validation, you would need a JSON Schema validator.' },
    ],
  },
  'json-minifier': {
    explanation: 'The JSON Minifier removes all unnecessary whitespace, newlines, and indentation from JSON data, producing the most compact representation possible. This is useful for reducing file sizes in APIs, configuration files, and storage.',
    howToUse: [
      'Paste your formatted or pretty-printed JSON',
      'Click "Minify JSON" to compress it',
      'The tool validates first, then removes all whitespace',
      'Copy or download the minified result',
    ],
    example: '{\n  "name": "test",\n  "value": 123\n}',
    faqs: [
      { question: 'Does minifying change the data?', answer: 'No. Minifying only removes whitespace. The JSON data structure and values remain exactly the same.' },
    ],
  },
  'base64-encoder': {
    explanation: 'Base64 encoding converts binary data into an ASCII string format using 64 characters (A-Z, a-z, 0-9, +, /). It is commonly used to embed binary data in text formats like JSON, XML, and HTML, and for data URLs.',
    howToUse: [
      'Enter the text you want to encode in the input panel',
      'Click "Encode to Base64"',
      'Copy the encoded result',
    ],
    example: 'Hello, World! → SGVsbG8sIFdvcmxkIQ==',
    faqs: [
      { question: 'Is Base64 encryption?', answer: 'No. Base64 is encoding, not encryption. It provides no security — anyone can decode it. Use it for data format compatibility, not for secrets.' },
      { question: 'Does it support Unicode?', answer: 'Yes, this tool properly handles Unicode characters by using UTF-8 encoding before Base64 conversion.' },
    ],
  },
  'jwt-decoder': {
    explanation: 'A JSON Web Token (JWT) consists of three parts: a header, a payload, and a signature, separated by dots. This tool decodes the header and payload to show you the token\'s contents. Decoding does NOT verify the signature — it only reads the data.',
    howToUse: [
      'Paste your JWT token in the input field',
      'Click "Decode JWT"',
      'View the decoded header and payload',
      'The signature is shown but not verified',
    ],
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
    faqs: [
      { question: 'Does this verify the JWT signature?', answer: 'No. This tool only decodes the JWT contents. Signature verification requires the secret key and a cryptographic library. Never paste secret keys into online tools.' },
      { question: 'Is it safe to decode JWTs online?', answer: 'Decoding is safe — it only reads the data. However, never paste JWTs containing sensitive information into any online tool. This tool processes locally in your browser.' },
    ],
  },
  'uuid-generator': {
    explanation: 'UUIDs (Universally Unique Identifiers) are 128-bit values used to uniquely identify information in computer systems. Version 4 UUIDs are randomly generated and provide a very high probability of uniqueness across space and time.',
    howToUse: [
      'Set the number of UUIDs you want to generate (1-100)',
      'Click "Generate UUIDs"',
      'Copy individual UUIDs or the entire list',
      'Download the list as a text file',
    ],
    example: '550e8400-e29b-41d4-a716-446655440000',
    faqs: [
      { question: 'How unique are UUIDs?', answer: 'UUID v4 has 122 random bits, giving approximately 5.3 × 10^36 possible values. The chance of generating a duplicate is astronomically low.' },
      { question: 'Are these cryptographically random?', answer: 'Yes. This tool uses the browser\'s crypto.getRandomValues() API, which provides cryptographically strong random values.' },
    ],
  },
  'hash-generator': {
    explanation: 'Cryptographic hash functions take input data of any size and produce a fixed-size output (hash). The same input always produces the same hash, but it is computationally infeasible to find two different inputs with the same hash. Hashes are used for data integrity, password storage, and digital signatures.',
    howToUse: [
      'Enter the text you want to hash',
      'Click "Generate Hashes"',
      'View hashes for SHA-256, SHA-384, SHA-512, SHA-1, and MD5',
      'Copy any hash value',
    ],
    example: '"hello" → SHA-256: 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824',
    faqs: [
      { question: 'Which hash algorithm should I use?', answer: 'SHA-256 is recommended for most security purposes. SHA-1 and MD5 are cryptographically broken and should only be used for legacy checksums.' },
      { question: 'Is the hashing done securely?', answer: 'SHA algorithms use the browser\'s Web Crypto API, which is the same API used by security-critical applications. MD5 uses a local implementation for legacy compatibility.' },
    ],
  },
  'regex-tester': {
    explanation: 'Regular expressions (regex) are patterns used to match character combinations in strings. This tester lets you write a regex pattern, set flags, and see matches highlighted in your test string in real time.',
    howToUse: [
      'Enter your regex pattern in the pattern field',
      'Set flags (g for global, i for case-insensitive, m for multiline)',
      'Enter your test string',
      'View matches highlighted in the text and listed in the table',
      'Try common patterns for quick reference',
    ],
    example: 'Pattern: \\b\\w+@\\w+\\.\\w+\\b  Test: "email me at user@example.com"',
    faqs: [
      { question: 'What flags are supported?', answer: 'g (global — find all matches), i (case-insensitive), m (multiline — ^ and $ match line boundaries), s (dotAll — . matches newlines), u (Unicode).' },
      { question: 'Can this cause a ReDoS attack?', answer: 'The tool limits matches to 1000 to prevent runaway regex. However, extremely complex patterns on large inputs may still be slow.' },
    ],
  },
  'timestamp-converter': {
    explanation: 'Unix timestamps represent the number of seconds (or milliseconds) elapsed since January 1, 1970 (the Unix epoch). This tool converts between timestamps and human-readable dates, supporting both seconds and milliseconds formats.',
    howToUse: [
      'View the current time in multiple formats at the top',
      'Enter a Unix timestamp to convert it to a human-readable date',
      'Enter a date string to get the corresponding Unix timestamp',
      'Copy any value with the copy button',
    ],
    example: '1700000000 → November 14, 2023',
    faqs: [
      { question: 'Seconds or milliseconds?', answer: 'The tool auto-detects: timestamps with 10 or fewer digits are treated as seconds, and longer timestamps as milliseconds.' },
    ],
  },
  'color-converter': {
    explanation: 'Convert colors between the most common formats used in web development: HEX (#RRGGBB), RGB (red, green, blue 0-255), HSL (hue, saturation, lightness), and HSV (hue, saturation, value). Use the color picker or enter values directly.',
    howToUse: [
      'Use the color picker to select a color visually',
      'Or enter values in HEX, RGB, or HSL format',
      'All other formats update automatically',
      'Copy any format with the copy buttons',
    ],
    example: '#3b82f6 = rgb(59, 130, 246) = hsl(217, 91%, 60%)',
    faqs: [
      { question: 'Which format should I use in CSS?', answer: 'HEX is the most common for simple colors. HSL is more intuitive for adjusting brightness and saturation. RGB is widely supported and good for opacity via rgba().' },
    ],
  },
};

// Default content for tools without specific content
const DEFAULT_CONTENT = {
  explanation: 'This tool processes your data entirely in your browser using client-side JavaScript. No data is sent to any server.',
  howToUse: [
    'Enter your input data in the provided field',
    'Click the action button to process your data',
    'View and copy the result',
  ],
  example: '',
  faqs: [
    { question: 'Is my data private?', answer: 'Yes. All processing happens in your browser. No data is uploaded to any server.' },
    { question: 'Do I need an account?', answer: 'No. All tools are free to use without registration.' },
  ],
};

export default function ToolPage({ tool }: ToolPageProps) {
  const content = TOOL_CONTENT[tool.id] || { ...DEFAULT_CONTENT, explanation: tool.description };

  useSeo({
    title: tool.seo.title,
    description: tool.seo.description,
    keywords: tool.seo.keywords,
    canonical: `${SITE_CONFIG.domain}/${tool.slug}`,
  });

  const ToolComponent = tool.component;

  // JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.name,
    description: tool.description,
    url: `${SITE_CONFIG.domain}/${tool.slug}`,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <article className="tool-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      
      <h1>{tool.name}</h1>
      <p className="tool-description">{tool.description}</p>
      
      <PrivacyNotice />
      
      <div className="tool-interface">
        <Suspense fallback={<Loading />}>
          <ToolComponent />
        </Suspense>
      </div>

      {/* How to Use */}
      <section className="tool-section">
        <h2>How to Use {tool.name}</h2>
        <ol>
          {content.howToUse.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </section>

      {/* Example */}
      {content.example && (
        <section className="tool-section">
          <h2>Example</h2>
          <pre style={{ background: 'var(--bg-code)', padding: '1rem', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', overflowX: 'auto' }}>
            {content.example}
          </pre>
        </section>
      )}

      {/* Explanation */}
      <section className="tool-section">
        <h2>About {tool.name}</h2>
        <p>{content.explanation}</p>
      </section>

      {/* FAQ */}
      <FaqSection items={content.faqs} />

      {/* Related Tools */}
      <RelatedTools relatedToolIds={tool.relatedTools} />
    </article>
  );
}
