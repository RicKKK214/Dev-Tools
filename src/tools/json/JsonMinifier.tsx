import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { useDownload } from '../../hooks/useDownload';

export default function JsonMinifier() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const { copied, copy } = useCopyToClipboard();
  const { download } = useDownload();

  const minify = () => {
    if (!input.trim()) {
      setError('Please enter JSON to minify');
      setOutput('');
      return;
    }
    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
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

  const savings = output && input 
    ? `${Math.round((1 - output.length / input.length) * 100)}% reduction`
    : '';

  return (
    <div>
      <div className="panel-label">Input JSON</div>
      <textarea
        className="tool-textarea"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste your JSON here to minify..."
        aria-label="Input JSON"
        style={{ minHeight: '200px' }}
      />
      <div className="char-count">{input.length} characters</div>

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={minify}>Minify JSON</button>
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>

      {error && <div className="message-error" role="alert">{error}</div>}

      {output && (
        <>
          <div className="panel-label" style={{ marginTop: '1rem' }}>Minified Output {savings && `(${savings})`}</div>
          <div className="tool-output" role="region" aria-label="Minified output">{output}</div>
          <div className="char-count">{output.length} characters</div>
          <div className="tool-actions">
            <button className="btn" onClick={() => copy(output)}>{copied ? '✓ Copied' : 'Copy'}</button>
            <button className="btn" onClick={() => download(output, 'minified.json', 'application/json')}>Download</button>
          </div>
        </>
      )}
    </div>
  );
}
