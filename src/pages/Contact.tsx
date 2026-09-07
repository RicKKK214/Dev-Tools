import { useSeo } from '../hooks/useSeo';

export default function Contact() {
  useSeo({
    title: 'Contact',
    description: 'Get in touch with Developer Toolbox. Report bugs, suggest features, or send feedback.',
  });

  return (
    <div className="guide-content">
      <h1>Contact Us</h1>
      
      <p>
        We'd love to hear from you! Whether you've found a bug, have a feature request, or just want to 
        share feedback, here's how to reach us.
      </p>

      <h2>Bug Reports</h2>
      <p>
        If you find a tool that isn't working correctly, please let us know with:
      </p>
      <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)', lineHeight: 2 }}>
        <li>Which tool you were using</li>
        <li>What you expected to happen</li>
        <li>What actually happened</li>
        <li>Your browser and device (if relevant)</li>
      </ul>

      <h2>Feature Requests</h2>
      <p>
        Have an idea for a new tool or an improvement to an existing one? We're always looking to expand 
        the toolbox with genuinely useful utilities.
      </p>

      <h2>General Feedback</h2>
      <p>
        We appreciate all feedback — positive or constructive. It helps us improve the experience for everyone.
      </p>

      <h2>Get in Touch</h2>
      <p>
        You can reach us through our GitHub repository or by email. We typically respond within 48 hours.
      </p>
    </div>
  );
}
