import { Link } from 'react-router-dom';
import { tools } from '../data/tools';

interface RelatedToolsProps {
  relatedToolIds: string[];
}

export default function RelatedTools({ relatedToolIds }: RelatedToolsProps) {
  if (relatedToolIds.length === 0) return null;

  const related = relatedToolIds
    .map(id => tools.find(t => t.id === id))
    .filter(Boolean);

  if (related.length === 0) return null;

  return (
    <div className="tool-section">
      <h2>Related Tools</h2>
      <div className="related-tools">
        {related.map(tool => tool && (
          <Link key={tool.id} to={`/${tool.slug}`} className="related-tool-link">
            {tool.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
