import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { useDownload } from '../../hooks/useDownload';

export default function JsonToCsv() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [delimiter, setDelimiter] = useState(',');
  const { copied, copy } = useCopyToClipboard();
  const { download } = useDownload();

  const convert = () => {
    if (!input.trim()) {
      setError('Please enter JSON to convert');
      setOutput('');
      return;
    }
    try {
      const parsed = JSON.parse(input);
      let data: any[];
      
      if (Array.isArray(parsed)) {
        data = parsed;
      } else if (typeof parsed === 'object' && parsed !== null) {
        data = [parsed];
      } else {
        setError('JSON must be an array of objects or a single object');
        setOutput('');
        return;
      }

      if (data.length === 0) {
        setError('JSON array is empty');
        setOutput('');
        return;
      }

      // Collect all unique keys
      const allKeys = new Set<string>();
      data.forEach(row => {
        if (typeof row === 'object' && row !== null) {
          Object.keys(row).forEach(k => allKeys.add(k));
        }
      });

      const headers = Array.from(allKeys);
      
      const escapeCSV = (val: any): string => {
        if (val === null || val === undefined) return '';
        const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
        if (str.includes(delimiter) || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      };

      const headerRow = headers.map(h => escapeCSV(h)).join(delimiter);
      const dataRows = data.map(row =>
        headers.map(h => escapeCSV(row[h])).join(delimiter)
      );

      setOutput([headerRow, ...dataRows].join('\n'));
      setError('');
    } catch (e: any) {
      setError(`Invalid JSON: ${e.message}`);
      setOutput('');
    }
  };

  const clear = () => {
    setInput('');
    setOutput('');
    setError('');
  };

  const loadSample = () => {
    setInput(JSON.stringify([
      { name: "Alice", age: 30, city: "New York" },
      { name: "Bob", age: 25, city: "London" },
      { name: "Charlie", age: 35, city: "Tokyo" }
    ], null, 2));
    setOutput('');
    setError('');
  };

  return (
    <div>
      <div className="options-row">
        <label>
          Delimiter:
          <select className="tool-select" value={delimiter} onChange={(e) => setDelimiter(e.target.value)}>
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
            <option value="\t">Tab</option>
          </select>
        </label>
      </div>

      <div className="panels">
        <div>
          <div className="panel-label">Input JSON (Array)</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='[{"name": "Alice", "age": 30}, ...]'
            aria-label="Input JSON array"
            style={{ minHeight: '250px' }}
          />
        </div>
        <div>
          <div className="panel-label">CSV Output</div>
          <div className="tool-output" role="region" aria-label="CSV output">{output || 'CSV output will appear here...'}</div>
        </div>
      </div>

      {error && <div className="message-error" role="alert">{error}</div>}

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={convert}>Convert to CSV</button>
        {output && (
          <>
            <button className="btn" onClick={() => copy(output)}>{copied ? '✓ Copied' : 'Copy'}</button>
            <button className="btn" onClick={() => download(output, 'data.csv', 'text/csv')}>Download CSV</button>
          </>
        )}
        <button className="btn" onClick={loadSample}>Sample</button>
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
