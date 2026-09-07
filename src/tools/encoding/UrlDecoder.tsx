import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

export default function UrlDecoder() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const { copied, copy } = useCopyToClipboard();

  const decode = () => {
    if (!input.trim()) {
      setError('Please enter URL-encoded text to decode');
      setOutput('');
      return;
    }
    try {
      setOutput(decodeURIComponent(input));
      setError('');
    } catch (e: any) {
      setError(`Decoding error: ${e.message}`);
      setOutput('');
    }
  };

  const clear = () => { setInput(''); setOutput(''); setError(''); };

  return (
    <div>
      <div className="panels">
        <div>
          <div className="panel-label">Input URL-Encoded Text</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter URL-encoded text to decode (e.g., Hello%20World)"
            aria-label="Input URL-encoded text"
          />
          <div className="char-count">{input.length} characters</div>
        </div>
        <div>
          <div className="panel-label">Decoded Output</div>
          <div className="tool-output" role="region" aria-label="Decoded output">{output || 'Decoded output will appear here...'}</div>
        </div>
      </div>

      {error && <div className="message-error" role="alert">{error}</div>}

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={decode}>Decode URL</button>
        {output && (
          <button className="btn" onClick={() => copy(output)}>{copied ? '✓ Copied' : 'Copy'}</button>
        )}
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
