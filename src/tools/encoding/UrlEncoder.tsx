import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

export default function UrlEncoder() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [encodeAll, setEncodeAll] = useState(false);
  const { copied, copy } = useCopyToClipboard();

  const encode = () => {
    if (!input) {
      setOutput('');
      return;
    }
    const encoded = encodeAll ? encodeURIComponent(input) : encodeURIComponent(input);
    setOutput(encoded);
  };

  const clear = () => { setInput(''); setOutput(''); };

  return (
    <div>
      <div className="options-row">
        <label>
          <input type="checkbox" checked={encodeAll} onChange={(e) => setEncodeAll(e.target.checked)} />
          Encode all characters
        </label>
      </div>

      <div className="panels">
        <div>
          <div className="panel-label">Input Text</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => { setInput(e.target.value); }}
            placeholder="Enter text to URL-encode..."
            aria-label="Input text"
          />
          <div className="char-count">{input.length} characters</div>
        </div>
        <div>
          <div className="panel-label">URL Encoded Output</div>
          <div className="tool-output" role="region" aria-label="Encoded output">{output || 'Encoded output will appear here...'}</div>
        </div>
      </div>

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={encode}>Encode URL</button>
        {output && (
          <button className="btn" onClick={() => copy(output)}>{copied ? '✓ Copied' : 'Copy'}</button>
        )}
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
