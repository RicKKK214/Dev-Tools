import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

export default function JsonValidator() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{ valid: boolean; message: string } | null>(null);
  const { copied, copy } = useCopyToClipboard();

  const validate = () => {
    if (!input.trim()) {
      setResult({ valid: false, message: 'Please enter JSON to validate' });
      return;
    }
    try {
      JSON.parse(input);
      setResult({ valid: true, message: '✓ Valid JSON — parsed successfully' });
    } catch (e: any) {
      const msg = e.message || 'Unknown error';
      // Try to extract position info
      const posMatch = msg.match(/position (\d+)/);
      let details = msg;
      if (posMatch) {
        const pos = parseInt(posMatch[1], 10);
        const before = input.substring(Math.max(0, pos - 20), pos);
        const after = input.substring(pos, pos + 20);
        details = `${msg}\n\nNear: ...${before}⟨HERE⟩${after}...`;
      }
      setResult({ valid: false, message: `✗ Invalid JSON: ${details}` });
    }
  };

  const clear = () => {
    setInput('');
    setResult(null);
  };

  return (
    <div>
      <div className="panel-label">Input JSON</div>
      <textarea
        className="tool-textarea"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste your JSON here to validate..."
        aria-label="Input JSON to validate"
        style={{ minHeight: '250px' }}
      />
      <div className="char-count">{input.length} characters</div>

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={validate}>Validate JSON</button>
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>

      {result && (
        <div 
          className={result.valid ? 'message-success' : 'message-error'}
          role="alert"
          style={{ whiteSpace: 'pre-wrap', fontFamily: 'var(--font-mono)' }}
        >
          {result.message}
        </div>
      )}

      {result && result.valid && (
        <div className="tool-actions" style={{ marginTop: '0.75rem' }}>
          <button className="btn btn-sm" onClick={() => copy(result.message)}>
            {copied ? '✓ Copied' : 'Copy Result'}
          </button>
        </div>
      )}
    </div>
  );
}
