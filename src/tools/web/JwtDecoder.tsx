import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

interface JwtParts {
  header: string;
  payload: string;
  signature: string;
}

function decodeJwtPart(part: string): string {
  // Add padding if needed
  const padded = part + '='.repeat((4 - part.length % 4) % 4);
  const decoded = atob(padded.replace(/-/g, '+').replace(/_/g, '/'));
  return decoded;
}

export default function JwtDecoder() {
  const [input, setInput] = useState('');
  const [parts, setParts] = useState<JwtParts | null>(null);
  const [error, setError] = useState('');
  const { copied, copy } = useCopyToClipboard();

  const decode = () => {
    if (!input.trim()) {
      setError('Please enter a JWT token to decode');
      setParts(null);
      return;
    }
    
    const token = input.trim();
    const segments = token.split('.');
    
    if (segments.length !== 3) {
      setError('Invalid JWT: A JWT must have exactly 3 parts separated by dots (header.payload.signature)');
      setParts(null);
      return;
    }

    try {
      const headerRaw = decodeJwtPart(segments[0]);
      const payloadRaw = decodeJwtPart(segments[1]);
      
      // Pretty-print JSON
      const header = JSON.stringify(JSON.parse(headerRaw), null, 2);
      const payload = JSON.stringify(JSON.parse(payloadRaw), null, 2);
      
      setParts({ header, payload, signature: segments[2] });
      setError('');
    } catch (e: any) {
      setError(`Failed to decode JWT: ${e.message}`);
      setParts(null);
    }
  };

  const clear = () => { setInput(''); setParts(null); setError(''); };

  const loadSample = () => {
    // Standard sample JWT (from jwt.io)
    setInput('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
    setParts(null);
    setError('');
  };

  return (
    <div>
      <div className="warning-notice" role="note">
        <span className="warning-icon" aria-hidden="true">⚠️</span>
        <div>
          <p><strong>Important:</strong> Decoding a JWT does <strong>NOT</strong> verify its signature. This tool only reads the contents — it does not validate the token's authenticity. Never paste secret keys or sensitive tokens into online tools.</p>
        </div>
      </div>

      <div className="panel-label">JWT Token</div>
      <textarea
        className="tool-textarea"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste your JWT token here (eyJhbGci...)"
        aria-label="JWT token input"
        style={{ minHeight: '100px' }}
      />

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={decode}>Decode JWT</button>
        <button className="btn" onClick={loadSample}>Sample JWT</button>
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>

      {error && <div className="message-error" role="alert">{error}</div>}

      {parts && (
        <div style={{ marginTop: '1.5rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <div className="panel-label">Header</div>
            <div className="tool-output">{parts.header}</div>
            <button className="btn btn-sm" style={{ marginTop: '0.5rem' }} onClick={() => copy(parts.header)}>
              {copied ? '✓ Copied' : 'Copy Header'}
            </button>
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <div className="panel-label">Payload</div>
            <div className="tool-output">{parts.payload}</div>
            <button className="btn btn-sm" style={{ marginTop: '0.5rem' }} onClick={() => copy(parts.payload)}>
              {copied ? '✓ Copied' : 'Copy Payload'}
            </button>
          </div>

          <div>
            <div className="panel-label">Signature</div>
            <div className="tool-output" style={{ wordBreak: 'break-all' }}>{parts.signature}</div>
            <button className="btn btn-sm" style={{ marginTop: '0.5rem' }} onClick={() => copy(parts.signature)}>
              {copied ? '✓ Copied' : 'Copy Signature'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
