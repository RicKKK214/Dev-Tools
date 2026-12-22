import { Link } from 'react-router-dom';
import { getPopularTools, getToolsByCategory } from '../data/tools';
import { CATEGORIES } from '../config/site';
import { useSeo } from '../hooks/useSeo';
import SearchBar from '../components/SearchBar';
import AdSlot from '../components/AdSlot';

export default function Home() {
  useSeo({
    title: 'Free Online Developer Tools',
    description: 'Fast, free developer tools that run in your browser. Format JSON, encode Base64, decode JWT, generate UUIDs, test regex, hash text, and more. No account required.',
    keywords: ['developer tools', 'json formatter', 'base64 encoder', 'jwt decoder', 'uuid generator', 'regex tester', 'online developer tools'],
  });

  const categories = CATEGORIES.filter(cat => getToolsByCategory(cat.id).length > 0);
  const popular = getPopularTools();

  return (
    <div>
      <section className="hero">
        <h1>Free Developer Tools</h1>
        <p className="hero-subtitle">
          Fast, private, browser-based utilities for developers. No account required.
        </p>
        <SearchBar home />
      </section>

      <AdSlot slot="home-top" format="horizontal" />

      {/* Categories */}
      <section>
        <h2 className="section-title">Categories</h2>
        <div className="categories-grid">
          {categories.map(cat => (
            <Link key={cat.id} to={`#cat-${cat.id}`} className="category-card">
              <span className="cat-icon" aria-hidden="true">{cat.icon}</span>
              <div className="cat-name">{cat.name}</div>
              <div className="cat-desc">{cat.description}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Tools */}
      <section>
        <h2 className="section-title">Popular Tools</h2>
        <div className="tools-grid">
          {popular.map(tool => (
            <Link key={tool.id} to={`/${tool.slug}`} className="tool-card">
              <h3>{tool.name}</h3>
              <p>{tool.shortDescription}</p>
            </Link>
          ))}
        </div>
      </section>

      <AdSlot slot="home-mid" format="horizontal" />

      {/* All Tools by Category */}
      {categories.map(cat => {
        const catTools = getToolsByCategory(cat.id);
        return (
          <section key={cat.id} id={`cat-${cat.id}`}>
            <h2 className="section-title">{cat.name} Tools</h2>
            <div className="tools-grid">
              {catTools.map(tool => (
                <Link key={tool.id} to={`/${tool.slug}`} className="tool-card">
                  <h3>{tool.name}</h3>
                  <p>{tool.shortDescription}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      {/* Privacy Section */}
      <section style={{ marginTop: '2rem', padding: '2rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
        <h2 className="section-title" style={{ marginBottom: '1rem' }}>🔒 Privacy-First Tools</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', lineHeight: 1.7 }}>
          All tools on Developer Toolbox process your data directly in your browser. 
          Nothing is uploaded to any server. Your data stays on your device. No account required. 
          No tracking of your inputs. Use any tool freely without privacy concerns.
        </p>
        <ul style={{ marginTop: '0.75rem', color: 'var(--text-secondary)', lineHeight: 2, paddingLeft: '1.5rem' }}>
          <li>No account or registration required</li>
          <li>All processing happens in your browser</li>
          <li>No data uploaded to any server</li>
          <li>Free to use, forever</li>
          <li>No hidden tracking of tool inputs</li>
        </ul>
      </section>
    </div>
  );
}
