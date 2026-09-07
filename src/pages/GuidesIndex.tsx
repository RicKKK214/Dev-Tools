import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';
import { guides } from '../data/guides';

export default function GuidesIndex() {
  useSeo({
    title: 'Developer Guides',
    description: 'Free developer guides covering JSON, Base64, JWT, timestamps, regex, hashing, and more. Written for developers, by developers.',
  });

  return (
    <div>
      <h1 className="section-title" style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Developer Guides</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '600px' }}>
        Practical guides and explanations for common developer concepts. Written to be genuinely useful, not just filler content.
      </p>

      <div className="tools-grid">
        {guides.map(guide => (
          <Link key={guide.slug} to={`/guides/${guide.slug}`} className="tool-card">
            <h3>{guide.title}</h3>
            <p>{guide.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
