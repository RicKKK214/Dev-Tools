import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchTools } from '../data/tools';

export default function SearchBar({ home = false }: { home?: boolean }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const results = searchTools(query).slice(0, 8);
  const visible = open && !!query.trim();

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey ||
          event.defaultPrevented || event.isComposing) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable ||
          target.closest('input, textarea, select'))) return;
      event.preventDefault();
      input.current?.focus();
    }
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const menu = list.current;
    const item = menu?.children[index] as HTMLElement | undefined;
    if (!menu || !item) return;
    const bottom = item.offsetTop + item.offsetHeight;
    if (item.offsetTop < menu.scrollTop) menu.scrollTop = item.offsetTop;
    else if (bottom > menu.scrollTop + menu.clientHeight) menu.scrollTop = bottom - menu.clientHeight;
  }, [index, visible, query]);

  function select(slug: string) {
    setOpen(false);
    setQuery('');
    setIndex(0);
    input.current?.blur();
    navigate('/' + slug);
  }

  function handleKey(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Escape' && visible) {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Enter' && visible && results[index]) {
      event.preventDefault();
      select(results[index].slug);
    } else if (results.length && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setIndex(visible ? (index + step + results.length) % results.length : 0);
      setOpen(true);
    }
  }

  return (
    <div className="search-container" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
      </svg>
      <input
        ref={input} type="search" role="combobox" className="search-input"
        placeholder={home ? 'Search developer tools…' : 'Search tools…'}
        value={query}
        onChange={event => { setQuery(event.target.value); setIndex(0); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onKeyDown={handleKey}
        aria-label="Search developer tools" aria-autocomplete="list"
        aria-expanded={visible && results.length > 0}
        aria-controls={visible && results.length ? 'tool-results' : undefined}
        aria-activedescendant={visible && results[index] ? 'option-' + results[index].id : undefined}
      />
      {!query && <span className="search-kbd" aria-hidden="true">/</span>}
      {visible && (results.length ? (
        <div ref={list} id="tool-results" className="search-results" role="listbox" aria-label="Search results">
          {results.map((tool, i) => (
            <button key={tool.id} id={'option-' + tool.id} type="button" tabIndex={-1}
              className={i === index ? 'search-result-item active' : 'search-result-item'}
              onMouseDown={event => event.preventDefault()}
              onClick={() => select(tool.slug)} role="option" aria-selected={i === index}>
              <span className="result-name">{tool.name}</span>
              <span className="result-cat">{tool.category}</span>
              <span className="result-desc">{tool.shortDescription}</span>
            </button>
          ))}
        </div>
      ) : <div className="search-results search-empty" role="status">No tools found. Try “JSON” or “URL”.</div>)}
    </div>
  );
}
