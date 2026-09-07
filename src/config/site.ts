// Site Configuration
export const SITE_CONFIG = {
  name: 'Developer Toolbox',
  tagline: 'Free Developer Tools',
  subtitle: 'Fast, private, browser-based utilities for developers.',
  domain: 'https://devtoolbox.dev', // Change to your production domain
  description: 'Free online developer tools. Format JSON, encode Base64, decode JWT, generate UUIDs, test regex, and more. All processing happens in your browser.',
  locale: 'en_US',
  twitterHandle: '@devtoolbox',
};

// Analytics - disabled by default, set to your measurement ID to enable
export const ANALYTICS_CONFIG = {
  googleAnalyticsId: '', // e.g., 'G-XXXXXXXXXX'
  googleSearchConsoleVerification: '', // e.g., 'verification-code'
  enabled: false,
};

// Ads - disabled by default
export const ADS_CONFIG = {
  enabled: false,
  adSensePublisherId: '', // e.g., 'ca-pub-XXXXXXXXXXXXXXXX'
  adSenseClientId: '', // e.g., 'XXXXXXXXXX'
};

// Tool categories
export const CATEGORIES = [
  { id: 'json', name: 'JSON', icon: '{}', description: 'Format, validate, convert JSON data' },
  { id: 'encoding', name: 'Encoding', icon: '🔐', description: 'Encode and decode data formats' },
  { id: 'web', name: 'Web', icon: '🌐', description: 'Web development utilities' },
  { id: 'text', name: 'Text', icon: '📝', description: 'Text manipulation tools' },
  { id: 'security', name: 'Security', icon: '🔒', description: 'Hash and cryptographic utilities' },
  { id: 'formatting', name: 'Formatting', icon: '🎨', description: 'Code formatters' },
  { id: 'regex', name: 'Regex', icon: '.*', description: 'Regular expression testing' },
  { id: 'color', name: 'Color', icon: '🎨', description: 'Color conversion tools' },
  { id: 'generators', name: 'Generators', icon: '⚡', description: 'Generate IDs, timestamps, and more' },
] as const;
