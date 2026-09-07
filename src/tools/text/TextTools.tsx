import { useState, useMemo } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

type TabId = 'counter' | 'dedup' | 'sort' | 'case';

export default function TextTools() {
  const [tab, setTab] = useState<TabId>('counter');
  const [text, setText] = useState('');
  const { copied, copy } = useCopyToClipboard();

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const lines = text ? text.split('\n').length : 0;
    const sentences = text ? (text.match(/[.!?]+/g) || []).length : 0;
    const paragraphs = text.trim() ? text.split(/\n\s*\n/).filter(p => p.trim()).length : 0;
    const readingTime = Math.ceil(words / 200);
    return { words, chars, charsNoSpaces, lines, sentences, paragraphs, readingTime };
  }, [text]);

  const [dedupOutput, setDedupOutput] = useState('');
  const [sortOutput, setSortOutput] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [caseOutput, setCaseOutput] = useState('');

  const removeDuplicates = () => {
    const lines = text.split('\n');
    const unique = [...new Set(lines)];
    setDedupOutput(unique.join('\n'));
  };

  const sortLines = () => {
    const lines = text.split('\n');
    const sorted = [...lines].sort((a, b) => 
      sortOrder === 'asc' ? a.localeCompare(b) : b.localeCompare(a)
    );
    setSortOutput(sorted.join('\n'));
  };

  const convertCase = (type: string) => {
    if (!text) { setCaseOutput(''); return; }
    let result = text;
    switch (type) {
      case 'lower': result = text.toLowerCase(); break;
      case 'upper': result = text.toUpperCase(); break;
      case 'title': result = text.replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.substring(1).toLowerCase()); break;
      case 'sentence': result = text.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase()); break;
      case 'camel': result = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()); break;
      case 'snake': result = text.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '').toLowerCase(); break;
      case 'kebab': result = text.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, '').toLowerCase(); break;
    }
    setCaseOutput(result);
  };

  const tabs: { id: TabId; label: string }[] = [
    { id: 'counter', label: 'Counter' },
    { id: 'dedup', label: 'Remove Duplicates' },
    { id: 'sort', label: 'Sort Lines' },
    { id: 'case', label: 'Case Converter' },
  ];

  return (
    <div>
      <div className="tabs" role="tablist">
        {tabs.map(t => (
          <button
            key={t.id}
            className={`tab ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
            role="tab"
            aria-selected={tab === t.id}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'counter' && (
        <div>
          <textarea
            className="tool-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste or type your text here..."
            aria-label="Text input for counting"
            style={{ minHeight: '200px' }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.75rem', marginTop: '1rem' }}>
            <div style={{ padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.words}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Words</div>
            </div>
            <div style={{ padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.chars}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Characters</div>
            </div>
            <div style={{ padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.charsNoSpaces}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Chars (no spaces)</div>
            </div>
            <div style={{ padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.lines}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lines</div>
            </div>
            <div style={{ padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.sentences}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Sentences</div>
            </div>
            <div style={{ padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.readingTime}m</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Reading time</div>
            </div>
          </div>
        </div>
      )}

      {tab === 'dedup' && (
        <div>
          <textarea
            className="tool-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter lines of text (one per line)..."
            aria-label="Text input for removing duplicates"
            style={{ minHeight: '200px' }}
          />
          <div className="tool-actions">
            <button className="btn btn-primary" onClick={removeDuplicates}>Remove Duplicates</button>
          </div>
          {dedupOutput && (
            <>
              <div className="panel-label" style={{ marginTop: '1rem' }}>Result ({dedupOutput.split('\n').length} lines)</div>
              <div className="tool-output">{dedupOutput}</div>
              <button className="btn btn-sm" style={{ marginTop: '0.5rem' }} onClick={() => copy(dedupOutput)}>
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </>
          )}
        </div>
      )}

      {tab === 'sort' && (
        <div>
          <div className="options-row">
            <label>
              Sort order:
              <select className="tool-select" value={sortOrder} onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}>
                <option value="asc">A → Z (Ascending)</option>
                <option value="desc">Z → A (Descending)</option>
              </select>
            </label>
          </div>
          <textarea
            className="tool-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter lines of text to sort..."
            aria-label="Text input for sorting"
            style={{ minHeight: '200px' }}
          />
          <div className="tool-actions">
            <button className="btn btn-primary" onClick={sortLines}>Sort Lines</button>
          </div>
          {sortOutput && (
            <>
              <div className="panel-label" style={{ marginTop: '1rem' }}>Sorted Result</div>
              <div className="tool-output">{sortOutput}</div>
              <button className="btn btn-sm" style={{ marginTop: '0.5rem' }} onClick={() => copy(sortOutput)}>
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </>
          )}
        </div>
      )}

      {tab === 'case' && (
        <div>
          <textarea
            className="tool-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text to convert case..."
            aria-label="Text input for case conversion"
            style={{ minHeight: '150px' }}
          />
          <div className="tool-actions" style={{ flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => convertCase('lower')}>lowercase</button>
            <button className="btn" onClick={() => convertCase('upper')}>UPPERCASE</button>
            <button className="btn" onClick={() => convertCase('title')}>Title Case</button>
            <button className="btn" onClick={() => convertCase('sentence')}>Sentence case</button>
            <button className="btn" onClick={() => convertCase('camel')}>camelCase</button>
            <button className="btn" onClick={() => convertCase('snake')}>snake_case</button>
            <button className="btn" onClick={() => convertCase('kebab')}>kebab-case</button>
          </div>
          {caseOutput && (
            <>
              <div className="panel-label" style={{ marginTop: '1rem' }}>Result</div>
              <div className="tool-output">{caseOutput}</div>
              <button className="btn btn-sm" style={{ marginTop: '0.5rem' }} onClick={() => copy(caseOutput)}>
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
