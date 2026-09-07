import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

export default function Base64Encoder() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const { copied, copy } = useCopyToClipboard();

  const encode = () => {
    if (!input) {
      setError('Please enter text to encode');
      setOutput('');
      return;
    }
    try {
      // Handle Unicode properly
      const encoded = btoa(unescape(encodeURIComponent(input)));
      setOutput(encoded);
      setError('');
    } catch (e: any) {
      setError(`Encoding error: ${e.message}`);
      setOutput('');
    }
  };

  const clear = () => { setInput(''); setOutput(''); setError(''); };

  return (
    <div>
      <div className="panels">
        <div>
          <div className="panel-label">Input Text</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter text to encode as Base64..."
            aria-label="Input text"
          />
          <div className="char-count">{input.length} characters</div>
        </div>
        <div>
          <div className="panel-label">Base64 Output</div>
          <div className="tool-output" role="region" aria-label="Base64 output">{output || 'Encoded output will appear here...'}</div>
          <div className="char-count">{output.length} characters</div>
        </div>
      </div>

      {error && <div className="message-error" role="alert">{error}</div>}

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={encode}>Encode to Base64</button>
        {output && (
          <button className="btn" onClick={() => copy(output)}>{copied ? '✓ Copied' : 'Copy'}</button>
        )}
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
