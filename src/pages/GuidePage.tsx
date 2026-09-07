import { useParams, Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';
import { SITE_CONFIG } from '../config/site';
import { guides, getGuideBySlug } from '../data/guides';

export default function GuidePage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;

  if (!guide) {
    return (
      <div className="guide-content">
        <h1>Guide Not Found</h1>
        <p>The guide you're looking for doesn't exist. <Link to="/guides">Browse all guides</Link>.</p>
      </div>
    );
  }

  useSeo({
    title: guide.seoTitle,
    description: guide.seoDescription,
    keywords: guide.keywords,
    canonical: `${SITE_CONFIG.domain}/guides/${guide.slug}`,
  });

  return (
    <article className="guide-content">
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/guides" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>← All Guides</Link>
      </div>
      <h1>{guide.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: guide.content }} />
      
      <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Related Guides</h2>
        <div className="related-tools">
          {guides.filter(g => g.slug !== guide.slug).slice(0, 6).map(g => (
            <Link key={g.slug} to={`/guides/${g.slug}`} className="related-tool-link">{g.title}</Link>
          ))}
        </div>
      </div>
    </article>
  );
}
