import { useSeo } from '../hooks/useSeo';

export default function Terms() {
  useSeo({
    title: 'Terms of Service',
    description: 'Developer Toolbox terms of service.',
  });

  return (
    <div className="guide-content">
      <h1>Terms of Service</h1>
      <p>Last updated: September 2026</p>

      <h2>Acceptance</h2>
      <p>
        By using Developer Toolbox, you agree to these terms. If you do not agree, please do not use the site.
      </p>

      <h2>Use of Tools</h2>
      <p>
        All tools on Developer Toolbox are provided free of charge for personal and commercial use. 
        You may use the tools for any lawful purpose.
      </p>

      <h2>No Warranty</h2>
      <p>
        Tools are provided "as is" without warranty of any kind. While we strive for accuracy, 
        we do not guarantee that tool outputs are error-free. Always verify critical results independently.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        Developer Toolbox shall not be liable for any damages arising from the use or inability to use the tools, 
        including but not limited to data loss, incorrect results, or service interruptions.
      </p>

      <h2>Security Notice</h2>
      <p>
        Do not paste sensitive credentials, private keys, passwords, or production secrets into any online tool, 
        including ours. While our tools process data locally in your browser, it is a best practice to never 
        enter sensitive data into web applications.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms at any time. Continued use of the site after changes constitutes acceptance.
      </p>
    </div>
  );
}
