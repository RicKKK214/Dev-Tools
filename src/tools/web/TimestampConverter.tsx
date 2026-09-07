import { useState, useEffect } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

export default function TimestampConverter() {
  const [timestamp, setTimestamp] = useState('');
  const [dateInput, setDateInput] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const { copied, copy } = useCopyToClipboard();

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const convertTimestamp = () => {
    if (!timestamp.trim()) return null;
    
    let num = parseInt(timestamp.trim(), 10);
    if (isNaN(num)) return null;
    
    // Detect seconds vs milliseconds
    const isMs = timestamp.length > 10;
    const date = new Date(isMs ? num : num * 1000);
    
    if (isNaN(date.getTime())) return null;
    
    return {
      date,
      unix: Math.floor(date.getTime() / 1000),
      unixMs: date.getTime(),
      iso: date.toISOString(),
      utc: date.toUTCString(),
      local: date.toLocaleString(),
    };
  };

  const convertDate = () => {
    if (!dateInput.trim()) return null;
    
    const date = new Date(dateInput);
    if (isNaN(date.getTime())) return null;
    
    return {
      date,
      unix: Math.floor(date.getTime() / 1000),
      unixMs: date.getTime(),
      iso: date.toISOString(),
      utc: date.toUTCString(),
      local: date.toLocaleString(),
    };
  };

  const tsResult = convertTimestamp();
  const dateResult = convertDate();

  const now = {
    unix: Math.floor(currentTime.getTime() / 1000),
    unixMs: currentTime.getTime(),
    iso: currentTime.toISOString(),
    utc: currentTime.toUTCString(),
    local: currentTime.toLocaleString(),
  };

  return (
    <div>
      <div className="tool-section" style={{ marginBottom: '1.5rem', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
        <h3 style={{ marginTop: 0 }}>Current Time</h3>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', lineHeight: 2 }}>
          <div><strong>Unix (seconds):</strong> {now.unix} <button className="btn btn-sm" onClick={() => copy(String(now.unix))}>{copied ? '✓' : 'Copy'}</button></div>
          <div><strong>Unix (milliseconds):</strong> {now.unixMs} <button className="btn btn-sm" onClick={() => copy(String(now.unixMs))}>{copied ? '✓' : 'Copy'}</button></div>
          <div><strong>ISO 8601:</strong> {now.iso} <button className="btn btn-sm" onClick={() => copy(now.iso)}>{copied ? '✓' : 'Copy'}</button></div>
          <div><strong>UTC:</strong> {now.utc}</div>
          <div><strong>Local:</strong> {now.local}</div>
        </div>
      </div>

      <div className="panels">
        <div>
          <div className="panel-label">Unix Timestamp → Date</div>
          <input
            className="tool-input"
            type="text"
            value={timestamp}
            onChange={(e) => setTimestamp(e.target.value)}
            placeholder="Enter Unix timestamp (seconds or ms)"
            aria-label="Unix timestamp input"
            style={{ marginBottom: '0.75rem' }}
          />
          {tsResult && (
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', lineHeight: 2 }}>
              <div>Unix (s): {tsResult.unix}</div>
              <div>Unix (ms): {tsResult.unixMs}</div>
              <div>ISO: {tsResult.iso}</div>
              <div>UTC: {tsResult.utc}</div>
              <div>Local: {tsResult.local}</div>
            </div>
          )}
          {timestamp && !tsResult && <div className="message-error">Invalid timestamp</div>}
        </div>

        <div>
          <div className="panel-label">Date → Unix Timestamp</div>
          <input
            className="tool-input"
            type="text"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            placeholder="Enter date (e.g., 2024-01-15 or Jan 15 2024)"
            aria-label="Date input"
            style={{ marginBottom: '0.75rem' }}
          />
          {dateResult && (
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', lineHeight: 2 }}>
              <div>Unix (s): {dateResult.unix} <button className="btn btn-sm" onClick={() => copy(String(dateResult.unix))}>{copied ? '✓' : 'Copy'}</button></div>
              <div>Unix (ms): {dateResult.unixMs} <button className="btn btn-sm" onClick={() => copy(String(dateResult.unixMs))}>{copied ? '✓' : 'Copy'}</button></div>
              <div>ISO: {dateResult.iso} <button className="btn btn-sm" onClick={() => copy(dateResult.iso)}>{copied ? '✓' : 'Copy'}</button></div>
              <div>UTC: {dateResult.utc}</div>
              <div>Local: {dateResult.local}</div>
            </div>
          )}
          {dateInput && !dateResult && <div className="message-error">Invalid date format</div>}
        </div>
      </div>
    </div>
  );
}
