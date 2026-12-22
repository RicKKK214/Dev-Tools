import { convertJsonToCsv } from './convertJsonToCsv.ts';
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

  const resetResult = () => {
    setOutput('');
    setError('');
  };

  const convert = () => {
    try {
      setOutput(convertJsonToCsv(input, delimiter));
      setError('');
    } catch (error) {
      setOutput('');
      if (error instanceof SyntaxError) setError(`Invalid JSON: ${error.message}`);
      else setError(error instanceof Error ? error.message : 'Conversion failed');
    }
  };

  const clear = () => {
    setInput('');
    resetResult();
  };

  const loadSample = () => {
    setInput(JSON.stringify([
      { name: "Alice", age: 30, city: "New York" },
      { name: "Bob", age: 25, city: "London" },
      { name: "Charlie", age: 35, city: "Tokyo" }
    ], null, 2));
    resetResult();
  };

  return (
    <div>
      <div className="options-row">
        <label>
          Delimiter:
          <select className="tool-select" value={delimiter} onChange={(e) => { setDelimiter(e.target.value); resetResult(); }}>
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
            <option value={'\t'}>Tab</option>
          </select>
        </label>
      </div>

      <div className="panels">
        <div>
          <div className="panel-label">Input JSON (object or array)</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => { setInput(e.target.value); resetResult(); }}
            placeholder='[{"name": "Alice", "age": 30}, ...]'
            aria-label="Input JSON object or array"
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
