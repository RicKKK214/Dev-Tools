export interface Guide {
  slug: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  content: string;
}

export const guides: Guide[] = [
  {
    slug: 'what-is-json',
    title: 'What is JSON?',
    description: 'Learn what JSON is, its syntax, data types, and why it became the standard for data interchange.',
    seoTitle: 'What is JSON? A Complete Guide for Developers',
    seoDescription: 'Learn what JSON (JavaScript Object Notation) is, its syntax rules, data types, and why it is the standard data interchange format for web APIs.',
    keywords: ['json', 'javascript object notation', 'json format', 'json tutorial', 'what is json'],
    content: `
      <p>JSON (JavaScript Object Notation) is a lightweight data interchange format that is easy for humans to read and write, and easy for machines to parse and generate. Despite its name, JSON is language-independent and is used by virtually every programming language.</p>

      <h2>Basic Syntax</h2>
      <p>JSON is built on two structures:</p>
      <ul>
        <li><strong>Objects:</strong> Unordered collections of key-value pairs, enclosed in curly braces <code>{}</code></li>
        <li><strong>Arrays:</strong> Ordered lists of values, enclosed in square brackets <code>[]</code></li>
      </ul>
      <pre><code>{
  "name": "Developer Toolbox",
  "version": 1.0,
  "features": ["fast", "private", "free"],
  "settings": {
    "theme": "dark",
    "notifications": true
  }
}</code></pre>

      <h2>Data Types</h2>
      <p>JSON supports six data types:</p>
      <ul>
        <li><strong>String:</strong> Text enclosed in double quotes — <code>"hello"</code></li>
        <li><strong>Number:</strong> Integer or floating point — <code>42</code>, <code>3.14</code></li>
        <li><strong>Boolean:</strong> <code>true</code> or <code>false</code></li>
        <li><strong>Null:</strong> <code>null</code></li>
        <li><strong>Object:</strong> <code>{"key": "value"}</code></li>
        <li><strong>Array:</strong> <code>[1, 2, 3]</code></li>
      </ul>

      <h2>Common Mistakes</h2>
      <p>These will make JSON invalid:</p>
      <ul>
        <li>Using single quotes instead of double quotes</li>
        <li>Adding trailing commas after the last item</li>
        <li>Using comments (// or /* */)</li>
        <li>Unquoted property names</li>
        <li>Using <code>undefined</code></li>
      </ul>

      <h2>Why JSON?</h2>
      <p>JSON replaced XML for most web APIs because it is:</p>
      <ul>
        <li>More compact (less bandwidth)</li>
        <li>Easier to read and write</li>
        <li>Natively supported in JavaScript</li>
        <li>Simpler to parse in most languages</li>
      </ul>

      <h2>Related Tools</h2>
      <p>Use our <a href="/json-formatter">JSON Formatter</a> to format JSON data, or the <a href="/json-validator">JSON Validator</a> to check for errors.</p>
    `,
  },
  {
    slug: 'what-is-base64',
    title: 'What is Base64?',
    description: 'Understand Base64 encoding, how it works, when to use it, and common misconceptions.',
    seoTitle: 'What is Base64 Encoding? How It Works and When to Use It',
    seoDescription: 'Learn how Base64 encoding works, when to use it, and common misconceptions. Base64 is encoding, not encryption.',
    keywords: ['base64', 'base64 encoding', 'what is base64', 'base64 explained'],
    content: `
      <p>Base64 is a binary-to-text encoding scheme that represents binary data as an ASCII string. It uses a set of 64 characters (A-Z, a-z, 0-9, +, /) to encode data, with = used for padding.</p>

      <h2>How It Works</h2>
      <p>Base64 takes 3 bytes of binary data (24 bits) and encodes them as 4 ASCII characters (6 bits each). This means Base64-encoded data is approximately 33% larger than the original.</p>
      <pre><code>Input:  "Hello" (5 bytes)
Output: "SGVsbG8=" (8 characters)</code></pre>

      <h2>When to Use Base64</h2>
      <ul>
        <li><strong>Data URLs:</strong> Embedding images in CSS or HTML</li>
        <li><strong>Email attachments:</strong> Sending binary data through text-only protocols</li>
        <li><strong>API payloads:</strong> Including binary data in JSON or XML</li>
        <li><strong>Basic Authentication:</strong> Encoding credentials in HTTP headers</li>
      </ul>

      <h2>What Base64 is NOT</h2>
      <p><strong>Base64 is NOT encryption.</strong> It provides zero security. Anyone can decode Base64 data instantly. Never use Base64 to protect sensitive information — use proper encryption instead.</p>

      <h2>Unicode Support</h2>
      <p>Standard Base64 works with bytes. To encode Unicode text properly, first convert the text to UTF-8 bytes, then Base64-encode those bytes. Our <a href="/base64-encoder">Base64 Encoder</a> handles this automatically.</p>

      <h2>Related Tools</h2>
      <p>Use our <a href="/base64-encoder">Base64 Encoder</a> and <a href="/base64-decoder">Base64 Decoder</a> to work with Base64 data.</p>
    `,
  },
  {
    slug: 'what-is-jwt',
    title: 'What is a JWT?',
    description: 'Learn about JSON Web Tokens — their structure, use cases, security considerations, and best practices.',
    seoTitle: 'What is a JWT? JSON Web Tokens Explained',
    seoDescription: 'Learn about JSON Web Tokens (JWT) — their three-part structure, common use cases, security considerations, and best practices.',
    keywords: ['jwt', 'json web token', 'jwt explained', 'jwt authentication'],
    content: `
      <p>A JSON Web Token (JWT) is a compact, URL-safe token format used to securely transmit information between parties. JWTs are commonly used for authentication and information exchange in web applications.</p>

      <h2>Structure</h2>
      <p>A JWT consists of three parts separated by dots:</p>
      <pre><code>header.payload.signature</code></pre>
      <ul>
        <li><strong>Header:</strong> Contains the token type and signing algorithm (e.g., HS256, RS256)</li>
        <li><strong>Payload:</strong> Contains the claims (user data, expiration, etc.)</li>
        <li><strong>Signature:</strong> Verifies the token hasn't been tampered with</li>
      </ul>

      <h2>Common Claims</h2>
      <pre><code>{
  "sub": "1234567890",
  "name": "John Doe",
  "iat": 1516239022,
  "exp": 1516242622
}</code></pre>
      <ul>
        <li><code>sub</code> — Subject (user ID)</li>
        <li><code>iat</code> — Issued at time</li>
        <li><code>exp</code> — Expiration time</li>
        <li><code>iss</code> — Issuer</li>
      </ul>

      <h2>Important Security Notes</h2>
      <ul>
        <li><strong>Decoding ≠ Verification:</strong> You can read a JWT's contents without verifying its signature. Always verify on the server side.</li>
        <li><strong>Payload is not encrypted:</strong> JWT payload is Base64-encoded, not encrypted. Anyone can read it.</li>
        <li><strong>Keep tokens short-lived:</strong> Use short expiration times and refresh tokens.</li>
        <li><strong>Never store secrets in JWTs:</strong> The payload is readable by anyone.</li>
      </ul>

      <h2>Related Tools</h2>
      <p>Use our <a href="/jwt-decoder">JWT Decoder</a> to inspect JWT contents locally in your browser.</p>
    `,
  },
  {
    slug: 'unix-timestamps-explained',
    title: 'How Unix Timestamps Work',
    description: 'Understand Unix timestamps, the epoch, and how to convert between timestamps and dates.',
    seoTitle: 'Unix Timestamps Explained - How They Work',
    seoDescription: 'Learn how Unix timestamps work, what the Unix epoch is, and how to convert between timestamps and human-readable dates.',
    keywords: ['unix timestamp', 'epoch', 'timestamp converter', 'unix time'],
    content: `
      <p>A Unix timestamp (also called epoch time or POSIX time) is the number of seconds that have elapsed since January 1, 1970, 00:00:00 UTC — known as the Unix epoch.</p>

      <h2>Why 1970?</h2>
      <p>Unix was developed in the early 1970s at Bell Labs. The epoch was set to the beginning of 1970 as a convenient reference point. It's an arbitrary choice that became a standard.</p>

      <h2>Seconds vs. Milliseconds</h2>
      <p>There are two common formats:</p>
      <ul>
        <li><strong>Seconds:</strong> 10 digits — <code>1700000000</code></li>
        <li><strong>Milliseconds:</strong> 13 digits — <code>1700000000000</code></li>
      </ul>
      <p>JavaScript's <code>Date.now()</code> returns milliseconds. Most server-side languages use seconds. Always be clear about which format you're using.</p>

      <h2>Converting in Code</h2>
      <pre><code>// JavaScript
const now = Math.floor(Date.now() / 1000); // seconds
const date = new Date(timestamp * 1000);    // from seconds

// Python
import time
now = int(time.time())
from datetime import datetime
date = datetime.fromtimestamp(timestamp)</code></pre>

      <h2>Year 2038 Problem</h2>
      <p>Systems using 32-bit signed integers for timestamps will overflow on January 19, 2038. Most modern systems use 64-bit integers, which won't overflow for billions of years.</p>

      <h2>Related Tools</h2>
      <p>Use our <a href="/timestamp-converter">Timestamp Converter</a> to convert between Unix timestamps and human-readable dates.</p>
    `,
  },
  {
    slug: 'regex-basics',
    title: 'Regex Basics',
    description: 'A practical introduction to regular expressions — patterns, quantifiers, groups, and common examples.',
    seoTitle: 'Regex Basics - A Practical Introduction to Regular Expressions',
    seoDescription: 'Learn regular expression basics: character classes, quantifiers, groups, anchors, and common patterns with practical examples.',
    keywords: ['regex', 'regular expressions', 'regex tutorial', 'regex basics'],
    content: `
      <p>Regular expressions (regex) are patterns used to search, match, and manipulate text. They're supported in virtually every programming language and are essential for data validation, search and replace, and text processing.</p>

      <h2>Character Classes</h2>
      <pre><code>.    Any character (except newline)
\\d   Digit (0-9)
\\D   Non-digit
\\w   Word character (a-z, A-Z, 0-9, _)
\\W   Non-word character
\\s   Whitespace (space, tab, newline)
\\S   Non-whitespace</code></pre>

      <h2>Quantifiers</h2>
      <pre><code>*    0 or more times
+    1 or more times
?    0 or 1 time
{n}  Exactly n times
{n,} At least n times
{n,m} Between n and m times</code></pre>

      <h2>Anchors</h2>
      <pre><code>^    Start of string/line
$    End of string/line
\\b   Word boundary</code></pre>

      <h2>Common Patterns</h2>
      <pre><code>Email:  [\\w.-]+@[\\w.-]+\\.\\w{2,}
URL:    https?://[\\w.-]+(?:/[^\\s]*)?
Phone:  \\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}
IPv4:   \\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b</code></pre>

      <h2>Groups and Capturing</h2>
      <p>Parentheses create capture groups that you can reference later:</p>
      <pre><code>(\\d{4})-(\\d{2})-(\\d{2})  // Captures year, month, day</code></pre>

      <h2>Related Tools</h2>
      <p>Use our <a href="/regex-tester">Regex Tester</a> to test patterns with live matching and highlighting.</p>
    `,
  },
  {
    slug: 'sha256-explained',
    title: 'SHA-256 Explained',
    description: 'Understand SHA-256 hashing — how it works, when to use it, and why it matters for security.',
    seoTitle: 'SHA-256 Explained - How Cryptographic Hashing Works',
    seoDescription: 'Learn how SHA-256 cryptographic hashing works, its properties, common use cases, and why it matters for security.',
    keywords: ['sha-256', 'sha256', 'cryptographic hash', 'hash function', 'hashing explained'],
    content: `
      <p>SHA-256 (Secure Hash Algorithm 256-bit) is a cryptographic hash function that takes any input and produces a fixed 256-bit (32-byte) hash value. It's part of the SHA-2 family designed by the NSA and published by NIST.</p>

      <h2>Key Properties</h2>
      <ul>
        <li><strong>Deterministic:</strong> Same input always produces the same hash</li>
        <li><strong>Fast to compute:</strong> Easy to calculate for any input</li>
        <li><strong>One-way:</strong> Computationally infeasible to reverse</li>
        <li><strong>Avalanche effect:</strong> Small input changes produce completely different hashes</li>
        <li><strong>Collision-resistant:</strong> Extremely unlikely to find two inputs with the same hash</li>
      </ul>

      <h2>Output Format</h2>
      <pre><code>Input:  "hello"
SHA-256: 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824</code></pre>

      <h2>Common Uses</h2>
      <ul>
        <li><strong>Password storage:</strong> Hash passwords before storing (use bcrypt/argon2 for passwords specifically)</li>
        <li><strong>Data integrity:</strong> Verify files haven't been tampered with</li>
        <li><strong>Digital signatures:</strong> Sign documents and messages</li>
        <li><strong>Blockchain:</strong> Bitcoin and other cryptocurrencies use SHA-256</li>
        <li><strong>SSL/TLS certificates:</strong> Certificate fingerprinting</li>
      </ul>

      <h2>SHA-256 vs. MD5 vs. SHA-1</h2>
      <p>MD5 and SHA-1 have known collision vulnerabilities and should not be used for security. SHA-256 remains secure for all current applications.</p>

      <h2>Related Tools</h2>
      <p>Use our <a href="/hash-generator">Hash Generator</a> to compute SHA-256 and other hashes directly in your browser.</p>
    `,
  },
  {
    slug: 'uuid-explained',
    title: 'UUID Explained',
    description: 'Learn about UUIDs — what they are, the different versions, and when to use them.',
    seoTitle: 'UUID Explained - Universally Unique Identifiers',
    seoDescription: 'Learn about UUIDs (Universally Unique Identifiers) — the different versions, how they work, and when to use them.',
    keywords: ['uuid', 'universally unique identifier', 'uuid v4', 'guid'],
    content: `
      <p>A UUID (Universally Unique Identifier) is a 128-bit value used to uniquely identify information in computer systems. UUIDs are also called GUIDs (Globally Unique Identifiers) in Microsoft systems.</p>

      <h2>Format</h2>
      <p>UUIDs are displayed as 32 hexadecimal digits in five groups separated by hyphens:</p>
      <pre><code>550e8400-e29b-41d4-a716-446655440000
8-4-4-4-12 (hex digits per group)</code></pre>

      <h2>Versions</h2>
      <ul>
        <li><strong>v1:</strong> Based on timestamp and MAC address</li>
        <li><strong>v4:</strong> Randomly generated (most common)</li>
        <li><strong>v5:</strong> Based on a namespace and name (deterministic)</li>
        <li><strong>v7:</strong> Time-ordered random (newer standard)</li>
      </ul>

      <h2>Version 4 (Random)</h2>
      <p>UUID v4 uses 122 random bits, providing approximately 5.3 × 10³⁶ possible values. The probability of generating a duplicate is vanishingly small — you would need to generate billions of UUIDs per second for centuries to have a meaningful chance of a collision.</p>

      <h2>When to Use UUIDs</h2>
      <ul>
        <li>Database primary keys (especially in distributed systems)</li>
        <li>Session identifiers</li>
        <li>File names to avoid collisions</li>
        <li>API request tracking</li>
        <li>Any situation requiring unique IDs without a central authority</li>
      </ul>

      <h2>Related Tools</h2>
      <p>Use our <a href="/uuid-generator">UUID Generator</a> to generate UUID v4 values with cryptographic randomness.</p>
    `,
  },
  {
    slug: 'url-encoding-explained',
    title: 'URL Encoding Explained',
    description: 'Understand URL encoding (percent-encoding), why it exists, and how special characters are handled in URLs.',
    seoTitle: 'URL Encoding Explained - Percent Encoding for Web URLs',
    seoDescription: 'Learn about URL encoding (percent-encoding), why certain characters must be encoded, and how it works in web URLs.',
    keywords: ['url encoding', 'percent encoding', 'urlencode', 'url decode'],
    content: `
      <p>URL encoding (also called percent-encoding) converts characters into a format that can be safely transmitted over the internet. URLs can only contain a limited set of characters, so others must be encoded.</p>

      <h2>Why URL Encoding Exists</h2>
      <p>URLs have a restricted character set. Characters like spaces, ampersands, and non-ASCII characters can have special meaning in URLs or may not be transmittable, so they must be encoded.</p>

      <h2>How It Works</h2>
      <p>Characters are replaced with a percent sign (%) followed by two hexadecimal digits representing the character's ASCII/UTF-8 value:</p>
      <pre><code>Space  → %20
&amp;     → %26
&lt;     → %3C
?     → %3F
é     → %C3%A9</code></pre>

      <h2>Reserved Characters</h2>
      <p>These characters have special meaning in URLs and must be encoded when used as data:</p>
      <pre><code>: / ? # [ ] @ ! $ & ' ( ) * + , ; =</code></pre>

      <h2>Common Mistakes</h2>
      <ul>
        <li>Not encoding query parameter values</li>
        <li>Double-encoding already encoded data</li>
        <li>Using <code>encodeURI</code> when <code>encodeURIComponent</code> is needed (or vice versa)</li>
      </ul>

      <h2>Related Tools</h2>
      <p>Use our <a href="/url-encoder">URL Encoder</a> and <a href="/url-decoder">URL Decoder</a> to work with percent-encoded URLs.</p>
    `,
  },
  {
    slug: 'http-status-codes-guide',
    title: 'HTTP Status Codes Guide',
    description: 'A practical guide to the most important HTTP status codes you need to know as a developer.',
    seoTitle: 'HTTP Status Codes Guide - The Most Important Codes Explained',
    seoDescription: 'A practical guide to the most important HTTP status codes: 200 OK, 301 redirect, 404 not found, 500 server error, and more.',
    keywords: ['http status codes', 'http response codes', '404', '500', '301 redirect'],
    content: `
      <p>HTTP status codes are three-digit numbers returned by a server to indicate the result of an HTTP request. They are grouped into five classes based on their first digit.</p>

      <h2>1xx — Informational</h2>
      <p>The request was received and processing continues.</p>
      <ul>
        <li><strong>100 Continue:</strong> Server received headers, client should send body</li>
        <li><strong>101 Switching Protocols:</strong> Server is switching protocols (e.g., WebSocket upgrade)</li>
      </ul>

      <h2>2xx — Success</h2>
      <p>The request was successfully received and accepted.</p>
      <ul>
        <li><strong>200 OK:</strong> Standard success response</li>
        <li><strong>201 Created:</strong> Resource successfully created (common for POST)</li>
        <li><strong>204 No Content:</strong> Success with no response body (common for DELETE)</li>
      </ul>

      <h2>3xx — Redirection</h2>
      <p>Further action needed to complete the request.</p>
      <ul>
        <li><strong>301 Moved Permanently:</strong> Resource has a new permanent URL</li>
        <li><strong>302 Found:</strong> Temporary redirect</li>
        <li><strong>304 Not Modified:</strong> Cached version is still valid</li>
      </ul>

      <h2>4xx — Client Error</h2>
      <p>The request contains bad syntax or cannot be fulfilled.</p>
      <ul>
        <li><strong>400 Bad Request:</strong> Malformed request syntax</li>
        <li><strong>401 Unauthorized:</strong> Authentication required</li>
        <li><strong>403 Forbidden:</strong> Authenticated but not authorized</li>
        <li><strong>404 Not Found:</strong> Resource does not exist</li>
        <li><strong>429 Too Many Requests:</strong> Rate limit exceeded</li>
      </ul>

      <h2>5xx — Server Error</h2>
      <p>The server failed to fulfill a valid request.</p>
      <ul>
        <li><strong>500 Internal Server Error:</strong> Unexpected server failure</li>
        <li><strong>502 Bad Gateway:</strong> Invalid response from upstream server</li>
        <li><strong>503 Service Unavailable:</strong> Server temporarily overloaded</li>
        <li><strong>504 Gateway Timeout:</strong> Upstream server didn't respond in time</li>
      </ul>

      <h2>Related Tools</h2>
      <p>Browse all status codes with our <a href="/http-status-codes">HTTP Status Code Reference</a>.</p>
    `,
  },
  {
    slug: 'how-to-format-json',
    title: 'How to Format JSON',
    description: 'Learn how to format JSON data for readability, including indentation options and best practices.',
    seoTitle: 'How to Format JSON - Pretty Print and Beautify JSON Data',
    seoDescription: 'Learn how to format and pretty-print JSON data with proper indentation for better readability and debugging.',
    keywords: ['format json', 'pretty print json', 'json formatting', 'beautify json'],
    content: `
      <p>Formatting JSON (also called pretty-printing) adds indentation and line breaks to make JSON data human-readable. This is essential for debugging, code reviews, and understanding data structures.</p>

      <h2>Before Formatting</h2>
      <pre><code>{"name":"John","age":30,"hobbies":["reading","coding"],"address":{"city":"New York","zip":"10001"}}</code></pre>

      <h2>After Formatting (2-space indent)</h2>
      <pre><code>{
  "name": "John",
  "age": 30,
  "hobbies": [
    "reading",
    "coding"
  ],
  "address": {
    "city": "New York",
    "zip": "10001"
  }
}</code></pre>

      <h2>In Programming Languages</h2>
      <pre><code>// JavaScript
JSON.stringify(data, null, 2);

// Python
json.dumps(data, indent=2)

// PHP
json_encode($data, JSON_PRETTY_PRINT);</code></pre>

      <h2>Best Practices</h2>
      <ul>
        <li>Use 2-space indentation for most projects (standard in web development)</li>
        <li>Use 4-space indentation if your team/project convention requires it</li>
        <li>Minify JSON for production APIs and storage to save bandwidth</li>
        <li>Always validate before formatting to catch syntax errors</li>
      </ul>

      <h2>Related Tools</h2>
      <p>Use our <a href="/json-formatter">JSON Formatter</a> to format JSON with customizable indentation, or the <a href="/json-minifier">JSON Minifier</a> to compress it.</p>
    `,
  },
  {
    slug: 'how-to-validate-json',
    title: 'How to Validate JSON',
    description: 'Learn how to check if JSON data is valid, common errors, and how to fix them.',
    seoTitle: 'How to Validate JSON - Check JSON Syntax and Fix Errors',
    seoDescription: 'Learn how to validate JSON data, understand common JSON syntax errors, and how to fix them quickly.',
    keywords: ['validate json', 'json validation', 'json syntax', 'json checker'],
    content: `
      <p>JSON validation checks whether a string conforms to the JSON specification (RFC 8259). Invalid JSON will cause errors when parsed by any JSON library.</p>

      <h2>Common Errors</h2>

      <h3>1. Trailing Commas</h3>
      <pre><code>// INVALID
{"name": "John", "age": 30,}
// VALID
{"name": "John", "age": 30}</code></pre>

      <h3>2. Single Quotes</h3>
      <pre><code>// INVALID
{'name': 'John'}
// VALID
{"name": "John"}</code></pre>

      <h3>3. Unquoted Keys</h3>
      <pre><code>// INVALID
{name: "John"}
// VALID
{"name": "John"}</code></pre>

      <h3>4. Comments</h3>
      <pre><code>// INVALID (JSON does not support comments)
{
  "name": "John" // This is a comment
}</code></pre>

      <h2>Validation in Code</h2>
      <pre><code>// JavaScript
try {
  JSON.parse(jsonString);
  console.log('Valid JSON');
} catch (e) {
  console.error('Invalid:', e.message);
}</code></pre>

      <h2>Related Tools</h2>
      <p>Use our <a href="/json-validator">JSON Validator</a> to check your JSON with clear error messages and location details.</p>
    `,
  },
  {
    slug: 'how-base64-encoding-works',
    title: 'How Base64 Encoding Works',
    description: 'A technical explanation of the Base64 encoding algorithm with step-by-step examples.',
    seoTitle: 'How Base64 Encoding Works - Step by Step Explanation',
    seoDescription: 'A technical explanation of how Base64 encoding works, with step-by-step examples and the character set used.',
    keywords: ['how base64 works', 'base64 algorithm', 'base64 encoding process'],
    content: `
      <p>Base64 encoding converts binary data into ASCII text by representing every 3 bytes of input as 4 characters from a 64-character alphabet.</p>

      <h2>The Alphabet</h2>
      <pre><code>A-Z (26) + a-z (26) + 0-9 (10) + + and / = 64 characters
= is used for padding</code></pre>

      <h2>Step-by-Step Example</h2>
      <p>Encoding "Hi":</p>
      <ol>
        <li>Convert to bytes: H=72, i=105</li>
        <li>Convert to binary: 01001000 01101001</li>
        <li>Pad to 24 bits: 01001000 01101001 00000000</li>
        <li>Split into 6-bit groups: 010010 000110 100100 000000</li>
        <li>Convert to decimal: 18, 6, 36, 0</li>
        <li>Look up in alphabet: S, G, k, A</li>
        <li>Add padding: SGk=</li>
      </ol>

      <h2>Size Overhead</h2>
      <p>Base64 encoding increases data size by approximately 33% (4 output characters for every 3 input bytes). A 1MB file becomes approximately 1.33MB when Base64-encoded.</p>

      <h2>Related Tools</h2>
      <p>Use our <a href="/base64-encoder">Base64 Encoder</a> and <a href="/base64-decoder">Base64 Decoder</a> for quick encoding and decoding.</p>
    `,
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find(g => g.slug === slug);
}
