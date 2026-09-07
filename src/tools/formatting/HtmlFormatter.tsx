import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

function formatHtml(input: string, indent: number = 2): string {
  try {
    // Simple HTML formatter
    let formatted = '';
    let level = 0;
    const pad = ' '.repeat(indent);
    
    // Normalize
    let html = input.replace(/>\s*</g, '><').trim();
    
    // Split tags
    const tokens = html.match(/<[^>]+>|[^<]+/g) || [];
    
    for (const token of tokens) {
      if (!token.trim()) continue;
      
      if (token.startsWith('</')) {
        // Closing tag
        level = Math.max(0, level - 1);
        formatted += pad.repeat(level) + token + '\n';
      } else if (token.startsWith('<') && !token.endsWith('/>') && !token.startsWith('<!') && 
                 !token.startsWith('<?') && !/^<(br|hr|img|input|meta|link|col|area|base)\b/i.test(token)) {
        // Opening tag
        formatted += pad.repeat(level) + token + '\n';
        level++;
      } else if (token.startsWith('<')) {
        // Self-closing or void tag
        formatted += pad.repeat(level) + token + '\n';
      } else {
        // Text content
        formatted += pad.repeat(level) + token.trim() + '\n';
      }
    }
    
    return formatted.trim();
  } catch (e) {
    throw new Error('Failed to format HTML. Check your input.');
  }
}

export default function HtmlFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [indent, setIndent] = useState(2);
  const { copied, copy } = useCopyToClipboard();

  const format = () => {
    if (!input.trim()) {
      setError('Please enter HTML to format');
      setOutput('');
      return;
    }
    try {
      setOutput(formatHtml(input, indent));
      setError('');
    } catch (e: any) {
      setError(e.message);
      setOutput('');
    }
  };

  const clear = () => { setInput(''); setOutput(''); setError(''); };

  return (
    <div>
      <div className="options-row">
        <label>
          Indentation:
          <select className="tool-select" value={indent} onChange={(e) => setIndent(Number(e.target.value))}>
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
          </select>
        </label>
      </div>

      <div className="panels">
        <div>
          <div className="panel-label">Input HTML</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="<div><p>Hello</p></div>"
            aria-label="Input HTML"
            style={{ minHeight: '250px' }}
          />
        </div>
        <div>
          <div className="panel-label">Formatted Output</div>
          <div className="tool-output" role="region" aria-label="Formatted HTML">{output || 'Formatted HTML will appear here...'}</div>
        </div>
      </div>

      {error && <div className="message-error" role="alert">{error}</div>}

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={format}>Format HTML</button>
        {output && (
          <button className="btn" onClick={() => copy(output)}>{copied ? '✓ Copied' : 'Copy'}</button>
        )}
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
