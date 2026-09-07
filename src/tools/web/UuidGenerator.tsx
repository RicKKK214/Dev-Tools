import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { useDownload } from '../../hooks/useDownload';

function generateUUIDv4(): string {
  // Use crypto.getRandomValues for proper randomness
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  
  // Set version (4) and variant (10xx)
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  
  const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0'));
  return [
    hex.slice(0, 4).join(''),
    hex.slice(4, 6).join(''),
    hex.slice(6, 8).join(''),
    hex.slice(8, 10).join(''),
    hex.slice(10, 16).join(''),
  ].join('-');
}

export default function UuidGenerator() {
  const [count, setCount] = useState(1);
  const [uuids, setUuids] = useState<string[]>([]);
  const { copied, copy } = useCopyToClipboard();
  const { download } = useDownload();

  const generate = () => {
    const n = Math.max(1, Math.min(count, 100));
    const list: string[] = [];
    for (let i = 0; i < n; i++) {
      list.push(generateUUIDv4());
    }
    setUuids(list);
  };

  return (
    <div>
      <div className="options-row">
        <label>
          Count:
          <input
            type="number"
            className="tool-input"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            min={1}
            max={100}
            style={{ width: '80px' }}
            aria-label="Number of UUIDs to generate"
          />
        </label>
        <span className="badge">v4 (Random)</span>
      </div>

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={generate}>Generate UUIDs</button>
        {uuids.length > 0 && (
          <>
            <button className="btn" onClick={() => copy(uuids.join('\n'))}>
              {copied ? '✓ Copied' : 'Copy All'}
            </button>
            <button className="btn" onClick={() => download(uuids.join('\n'), 'uuids.txt')}>
              Download
            </button>
          </>
        )}
      </div>

      {uuids.length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          <div className="panel-label">Generated UUIDs ({uuids.length})</div>
          <div className="tool-output uuid-list" role="region" aria-label="Generated UUIDs">
            {uuids.join('\n')}
          </div>
        </div>
      )}

      {uuids.length === 0 && (
        <div style={{ marginTop: '1.5rem' }}>
          <button className="btn" onClick={() => { setCount(1); generate(); }}>Generate One</button>
        </div>
      )}
    </div>
  );
}
