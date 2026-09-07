import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { useDownload } from '../../hooks/useDownload';

const SAMPLE_JSON = `{
  "name": "Developer Toolbox",
  "version": "1.0.0",
  "features": ["formatting", "validation", "minification"],
  "settings": {
    "indentation": 2,
    "sortKeys": false
  },
  "active": true
}`;

export default function JsonFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [indent, setIndent] = useState(2);
  const { copied, copy } = useCopyToClipboard();
  const { download } = useDownload();

  const format = () => {
    if (!input.trim()) {
      setError('Please enter JSON to format');
      setOutput('');
      return;
    }
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, indent));
      setError('');
    } catch (e: any) {
      setError(`Invalid JSON: ${e.message}`);
      setOutput('');
    }
  };

  const minify = () => {
    if (!input.trim()) {
      setError('Please enter JSON to minify');
      setOutput('');
      return;
    }
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError('');
    } catch (e: any) {
      setError(`Invalid JSON: ${e.message}`);
      setOutput('');
    }
  };

  const validate = () => {
    if (!input.trim()) {
      setError('Please enter JSON to validate');
      return;
    }
    try {
      JSON.parse(input);
      setError('');
      setOutput('✓ Valid JSON');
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
    setInput(SAMPLE_JSON);
    setOutput('');
    setError('');
  };

  return (
    <div>
      <div className="options-row">
        <label>
          Indentation:
          <select 
            className="tool-select" 
            value={indent} 
            onChange={(e) => setIndent(Number(e.target.value))}
            aria-label="Indentation size"
          >
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
            <option value={8}>Tab (8 spaces)</option>
          </select>
        </label>
      </div>

      <div className="panels">
        <div>
          <div className="panel-label">Input JSON</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your JSON here..."
            aria-label="Input JSON"
            style={{ minHeight: '300px' }}
          />
          <div className="char-count">{input.length} characters</div>
        </div>
        <div>
          <div className="panel-label">Output</div>
          <div className="tool-output" role="region" aria-label="Formatted output" aria-live="polite">
            {output || 'Formatted JSON will appear here...'}
          </div>
          <div className="char-count">{output.length} characters</div>
        </div>
      </div>

      {error && <div className="message-error" role="alert">{error}</div>}

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={format}>Format JSON</button>
        <button className="btn" onClick={minify}>Minify</button>
        <button className="btn" onClick={validate}>Validate</button>
        {output && output !== '✓ Valid JSON' && (
          <>
            <button className="btn" onClick={() => copy(output)}>
              {copied ? '✓ Copied' : 'Copy'}
            </button>
            <button className="btn" onClick={() => download(output, 'formatted.json', 'application/json')}>
              Download
            </button>
          </>
        )}
        <button className="btn" onClick={loadSample}>Sample JSON</button>
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
