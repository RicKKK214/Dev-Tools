import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

export default function Base64Decoder() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const { copied, copy } = useCopyToClipboard();

  const decode = () => {
    if (!input.trim()) {
      setError('Please enter Base64 text to decode');
      setOutput('');
      return;
    }
    try {
      const decoded = decodeURIComponent(escape(atob(input.trim())));
      setOutput(decoded);
      setError('');
    } catch (e: any) {
      setError(`Decoding error: Invalid Base64 input. ${e.message}`);
      setOutput('');
    }
  };

  const clear = () => { setInput(''); setOutput(''); setError(''); };

  return (
    <div>
      <div className="panels">
        <div>
          <div className="panel-label">Input Base64</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter Base64 encoded text to decode..."
            aria-label="Input Base64"
          />
          <div className="char-count">{input.length} characters</div>
        </div>
        <div>
          <div className="panel-label">Decoded Output</div>
          <div className="tool-output" role="region" aria-label="Decoded output">{output || 'Decoded text will appear here...'}</div>
          <div className="char-count">{output.length} characters</div>
        </div>
      </div>

      {error && <div className="message-error" role="alert">{error}</div>}

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={decode}>Decode Base64</button>
        {output && (
          <button className="btn" onClick={() => copy(output)}>{copied ? '✓ Copied' : 'Copy'}</button>
        )}
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
