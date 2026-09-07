import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

function decodeHtml(str: string): string {
  // Decode named and numeric HTML entities
  const textarea = document.createElement('textarea');
  textarea.innerHTML = str;
  return textarea.value;
}

export default function HtmlDecoder() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const { copied, copy } = useCopyToClipboard();

  const decode = () => {
    if (!input.trim()) {
      setError('Please enter HTML-encoded text to decode');
      setOutput('');
      return;
    }
    try {
      setOutput(decodeHtml(input));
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
          <div className="panel-label">Input HTML Entities</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="&lt;div&gt;Hello &amp; World&lt;/div&gt;"
            aria-label="Input HTML entities"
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
        <button className="btn btn-primary" onClick={decode}>Decode HTML</button>
        {output && (
          <button className="btn" onClick={() => copy(output)}>{copied ? '✓ Copied' : 'Copy'}</button>
        )}
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
