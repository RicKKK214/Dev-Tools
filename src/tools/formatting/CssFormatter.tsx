import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

function formatCss(input: string, indent: number = 2): string {
  try {
    const pad = ' '.repeat(indent);
    let css = input.trim();
    
    // Remove comments for processing, then re-add
    const comments: string[] = [];
    css = css.replace(/\/\*[\s\S]*?\*\//g, (m) => {
      comments.push(m);
      return `__COMMENT_${comments.length - 1}__`;
    });

    // Normalize whitespace
    css = css.replace(/\s+/g, ' ');
    
    // Add newlines
    css = css
      .replace(/\s*{\s*/g, ' {\n')
      .replace(/\s*}\s*/g, '\n}\n')
      .replace(/;\s*/g, ';\n')
      .replace(/,\s*/g, ',\n');
    
    // Indent properties
    const lines = css.split('\n');
    let result = '';
    let level = 0;
    
    for (let line of lines) {
      line = line.trim();
      if (!line) continue;
      
      // Restore comments
      line = line.replace(/__COMMENT_(\d+)__/g, (_, i) => comments[parseInt(i)]);
      
      if (line === '}') {
        level = Math.max(0, level - 1);
        result += pad.repeat(level) + line + '\n';
      } else if (line.endsWith('{')) {
        result += pad.repeat(level) + line + '\n';
        level++;
      } else if (line === '}' || line === '') {
        result += '\n';
      } else {
        result += pad.repeat(level) + line + '\n';
      }
    }
    
    return result.trim().replace(/\n{3,}/g, '\n\n');
  } catch (e) {
    throw new Error('Failed to format CSS. Check your input.');
  }
}

export default function CssFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [indent, setIndent] = useState(2);
  const { copied, copy } = useCopyToClipboard();

  const format = () => {
    if (!input.trim()) {
      setError('Please enter CSS to format');
      setOutput('');
      return;
    }
    try {
      setOutput(formatCss(input, indent));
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
          <div className="panel-label">Input CSS</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder=".class { color: red; font-size: 14px; }"
            aria-label="Input CSS"
            style={{ minHeight: '250px' }}
          />
        </div>
        <div>
          <div className="panel-label">Formatted Output</div>
          <div className="tool-output" role="region" aria-label="Formatted CSS">{output || 'Formatted CSS will appear here...'}</div>
        </div>
      </div>

      {error && <div className="message-error" role="alert">{error}</div>}

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={format}>Format CSS</button>
        {output && (
          <button className="btn" onClick={() => copy(output)}>{copied ? '✓ Copied' : 'Copy'}</button>
        )}
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
