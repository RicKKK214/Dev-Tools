import { useSeo } from '../hooks/useSeo';

export default function Privacy() {
  useSeo({
    title: 'Privacy Policy',
    description: 'Developer Toolbox privacy policy. Learn how we handle your data — spoiler: we process everything locally in your browser.',
  });

  return (
    <div className="guide-content">
      <h1>Privacy Policy</h1>
      <p>Last updated: December 2026</p>

      <h2>Overview</h2>
      <p>
        Developer Toolbox is designed with privacy as a core principle. This privacy policy explains what 
        data we collect, how we use it, and what we don't do with your information.
      </p>

      <h2>Tool Data Processing</h2>
      <p>
        All developer tools on this website process your data <strong>entirely in your browser</strong>. 
        When you use any tool — JSON formatter, Base64 encoder, hash generator, or any other — the data 
        you enter is processed locally using JavaScript running on your device.
      </p>
      <p>
        <strong>No tool input or output data is transmitted to our servers or any third party.</strong>
      </p>

      <h2>Local Storage</h2>
      <p>
        We use your browser's local storage to remember your theme preference (light or dark mode). 
        This data never leaves your device and is not transmitted to any server.
      </p>

      <h2>Analytics</h2>
      <p>
        We may use privacy-respecting analytics to understand how the site is used (page views, popular tools). 
        This data is aggregated and does not include any tool input data, personal identifiers, or browsing history.
      </p>

      <h2>Advertising</h2>
      <p>
        We use Google AdSense. Google and its partners may collect your IP address, browser
        information and page URL and use cookies or similar identifiers to deliver and measure ads.
        Depending on your choices, ads may be personalized based on visits to this and other sites.
        Our tools do not send your inputs or results to Google as advertising data.
        Learn <a href="https://policies.google.com/technologies/partner-sites">how Google uses data</a>
        {' '}or change your preferences in <a href="https://myadcenter.google.com/">My Ad Center</a>.
      </p>

      <h2>Cookies</h2>
      <p>
        This site does not set its own cookies. Third-party services (analytics, advertising) may set 
        their own cookies according to their own privacy policies.
      </p>

      <h2>What We Don't Do</h2>
      <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)', lineHeight: 2 }}>
        <li>We do not require user accounts</li>
        <li>We do not collect tool input data</li>
        <li>We do not sell personal information</li>
        <li>We do not use deceptive tracking</li>
        <li>We do not share data with third parties beyond standard analytics/advertising</li>
      </ul>

      <h2>Contact</h2>
      <p>
        If you have questions about this privacy policy, visit our <a href="/contact">contact page</a>.
      </p>
    </div>
  );
}
