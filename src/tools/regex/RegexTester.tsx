import { useState, useMemo } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

interface MatchResult {
  fullMatch: string;
  index: number;
  groups: string[];
  namedGroups: Record<string, string>;
}

const COMMON_PATTERNS = [
  { name: 'Email', pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}', flags: 'g' },
  { name: 'URL', pattern: 'https?://[\\w.-]+(?:\\.[a-zA-Z]{2,})(?:/[^\\s]*)?', flags: 'g' },
  { name: 'Phone (US)', pattern: '\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}', flags: 'g' },
  { name: 'IPv4', pattern: '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b', flags: 'g' },
  { name: 'Date (YYYY-MM-DD)', pattern: '\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])', flags: 'g' },
  { name: 'Hex Color', pattern: '#(?:[0-9a-fA-F]{3}){1,2}\\b', flags: 'g' },
  { name: 'HTML Tag', pattern: '<([a-z][a-z0-9]*)\\b[^>]*>(.*?)</\\1>', flags: 'gi' },
  { name: 'Number', pattern: '-?\\d+\\.?\\d*', flags: 'g' },
];

export default function RegexTester() {
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState('g');
  const [testString, setTestString] = useState('');
  const [error, setError] = useState('');
  const { copied, copy } = useCopyToClipboard();

  const results = useMemo<MatchResult[]>(() => {
    if (!pattern || !testString) return [];
    try {
      const regex = new RegExp(pattern, flags);
      const matches: MatchResult[] = [];
      
      if (flags.includes('g')) {
        let match;
        let safety = 0;
        while ((match = regex.exec(testString)) !== null && safety < 1000) {
          matches.push({
            fullMatch: match[0],
            index: match.index,
            groups: match.slice(1),
            namedGroups: match.groups || {},
          });
          if (match[0].length === 0) regex.lastIndex++;
          safety++;
        }
      } else {
        const match = regex.exec(testString);
        if (match) {
          matches.push({
            fullMatch: match[0],
            index: match.index,
            groups: match.slice(1),
            namedGroups: match.groups || {},
          });
        }
      }
      
      setError('');
      return matches;
    } catch (e: any) {
      setError(`Invalid regex: ${e.message}`);
      return [];
    }
  }, [pattern, flags, testString]);

  const highlightedText = useMemo(() => {
    if (!testString || results.length === 0) return null;
    
    // Build highlighted HTML safely
    const parts: { text: string; highlighted: boolean }[] = [];
    let lastIndex = 0;
    
    const sorted = [...results].sort((a, b) => a.index - b.index);
    for (const match of sorted) {
      if (match.index > lastIndex) {
        parts.push({ text: testString.slice(lastIndex, match.index), highlighted: false });
      }
      parts.push({ text: testString.slice(match.index, match.index + match.fullMatch.length), highlighted: true });
      lastIndex = match.index + match.fullMatch.length;
    }
    if (lastIndex < testString.length) {
      parts.push({ text: testString.slice(lastIndex), highlighted: false });
    }
    
    return parts;
  }, [testString, results]);

  const loadPattern = (p: string, f: string) => {
    setPattern(p);
    setFlags(f);
  };

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <div className="panel-label">Pattern</div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', color: 'var(--text-muted)' }}>/</span>
          <input
            className="tool-input"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="Enter regex pattern..."
            aria-label="Regex pattern"
            style={{ flex: 1, fontFamily: 'var(--font-mono)' }}
          />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', color: 'var(--text-muted)' }}>/</span>
          <input
            className="tool-input"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            placeholder="flags"
            aria-label="Regex flags"
            style={{ width: '60px', fontFamily: 'var(--font-mono)' }}
          />
        </div>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <div className="panel-label">Test String</div>
        <textarea
          className="tool-textarea"
          value={testString}
          onChange={(e) => setTestString(e.target.value)}
          placeholder="Enter text to test against..."
          aria-label="Test string"
          style={{ minHeight: '120px' }}
        />
      </div>

      {error && <div className="message-error" role="alert">{error}</div>}

      {highlightedText && (
        <div style={{ marginBottom: '1.5rem' }}>
          <div className="panel-label">Match Highlighting</div>
          <div className="tool-output" style={{ whiteSpace: 'pre-wrap' }}>
            {highlightedText.map((part, i) => 
              part.highlighted 
                ? <span key={i} className="match-highlight">{part.text}</span>
                : <span key={i}>{part.text}</span>
            )}
          </div>
        </div>
      )}

      {results.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <div className="panel-label">{results.length} Match{results.length !== 1 ? 'es' : ''} Found</div>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Match</th>
                  <th>Index</th>
                  {results.some(r => r.groups.length > 0) && <th>Capture Groups</th>}
                </tr>
              </thead>
              <tbody>
                {results.map((m, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td><code>{m.fullMatch}</code></td>
                    <td>{m.index}</td>
                    {results.some(r => r.groups.length > 0) && (
                      <td>
                        {m.groups.length > 0 
                          ? m.groups.map((g, gi) => <div key={gi}><code>{g}</code></div>)
                          : '—'}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="tool-actions">
        <button className="btn" onClick={() => copy(pattern)}>{copied ? '✓ Copied' : 'Copy Pattern'}</button>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Common Patterns</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {COMMON_PATTERNS.map(p => (
            <button key={p.name} className="btn btn-sm" onClick={() => loadPattern(p.pattern, p.flags)}>
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Regex Quick Reference</h3>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr><th>Token</th><th>Description</th></tr>
            </thead>
            <tbody>
              <tr><td><code>.</code></td><td>Any character (except newline)</td></tr>
              <tr><td><code>\d</code></td><td>Digit (0-9)</td></tr>
              <tr><td><code>\w</code></td><td>Word character (a-z, A-Z, 0-9, _)</td></tr>
              <tr><td><code>\s</code></td><td>Whitespace (space, tab, newline)</td></tr>
              <tr><td><code>^</code></td><td>Start of string/line</td></tr>
              <tr><td><code>$</code></td><td>End of string/line</td></tr>
              <tr><td><code>*</code></td><td>0 or more</td></tr>
              <tr><td><code>+</code></td><td>1 or more</td></tr>
              <tr><td><code>?</code></td><td>0 or 1</td></tr>
              <tr><td><code>&#123;n,m&#125;</code></td><td>Between n and m times</td></tr>
              <tr><td><code>[abc]</code></td><td>Character class (a, b, or c)</td></tr>
              <tr><td><code>(group)</code></td><td>Capturing group</td></tr>
              <tr><td><code>a|b</code></td><td>Alternation (a or b)</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
