import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchTools } from '../data/tools';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim().length > 0) {
      const found = searchTools(query).slice(0, 8);
      setResults(found);
      setIsOpen(found.length > 0);
      setActiveIndex(0);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(i => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      navigate(`/${results[activeIndex].slug}`);
      setIsOpen(false);
      setQuery('');
    }
  };

  const handleSelect = (slug: string) => {
    navigate(`/${slug}`);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <div className="search-container" ref={containerRef} style={{ maxWidth: '400px', margin: 0 }}>
      <span className="search-icon" aria-hidden="true">🔍</span>
      <input
        ref={inputRef}
        type="search"
        className="search-input"
        placeholder="Search tools..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => query && results.length > 0 && setIsOpen(true)}
        onKeyDown={handleKeyDown}
        aria-label="Search developer tools"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      />
      <span className="search-kbd" aria-hidden="true">/</span>
      
      {isOpen && (
        <div className="search-results" role="listbox" aria-label="Search results">
          {results.map((tool, i) => (
            <button
              key={tool.id}
              className={`search-result-item ${i === activeIndex ? 'active' : ''}`}
              onClick={() => handleSelect(tool.slug)}
              role="option"
              aria-selected={i === activeIndex}
            >
              <div className="result-cat">{tool.category}</div>
              <div className="result-name">{tool.name}</div>
              <div className="result-desc">{tool.shortDescription}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
