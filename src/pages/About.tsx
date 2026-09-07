import { useSeo } from '../hooks/useSeo';

export default function About() {
  useSeo({
    title: 'About Developer Toolbox',
    description: 'Learn about Developer Toolbox — free, fast, privacy-first developer tools that run entirely in your browser.',
  });

  return (
    <div className="guide-content">
      <h1>About Developer Toolbox</h1>
      
      <p>
        Developer Toolbox is a collection of free, fast, and privacy-focused utilities for software developers, 
        web developers, and anyone who works with code and data formats.
      </p>

      <h2>Our Principles</h2>
      <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)', lineHeight: 2 }}>
        <li><strong>Privacy-first:</strong> All tools process data locally in your browser. Nothing is uploaded to any server.</li>
        <li><strong>Free to use:</strong> All tools are free with no account required.</li>
        <li><strong>Fast:</strong> Optimized for speed with minimal JavaScript and no unnecessary dependencies.</li>
        <li><strong>Accurate:</strong> Every tool is tested and verified to produce correct results.</li>
        <li><strong>Accessible:</strong> Designed to work on any device with keyboard navigation and screen reader support.</li>
      </ul>

      <h2>What We Offer</h2>
      <p>
        Our toolbox includes JSON formatters and validators, Base64 encoders and decoders, JWT decoders, 
        UUID generators, hash generators, regex testers, color converters, code formatters, text utilities, 
        and more. Every tool runs entirely in your browser using modern web APIs.
      </p>

      <h2>Technology</h2>
      <p>
        Developer Toolbox is built with React, TypeScript, and Vite. It uses the Web Crypto API for 
        cryptographic operations, ensuring the same level of security used by professional applications. 
        All processing is client-side, which means fast performance and complete privacy.
      </p>

      <h2>Contact</h2>
      <p>
        Have feedback, found a bug, or have a suggestion? Visit our <a href="/contact">contact page</a> to get in touch.
      </p>
    </div>
  );
}
