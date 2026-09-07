import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

function formatJs(input: string, indent: number = 2): string {
  try {
    const pad = ' '.repeat(indent);
    let js = input.trim();
    
    // Preserve string literals
    const strings: string[] = [];
    js = js.replace(/(["'`])(?:(?!\1|\\).|\\.)*\1/g, (m) => {
      strings.push(m);
      return `__STR_${strings.length - 1}__`;
    });
    
    // Preserve comments
    const comments: string[] = [];
    js = js.replace(/\/\/.*$/gm, (m) => { comments.push(m); return `__LCOMMENT_${comments.length - 1}__`; });
    js = js.replace(/\/\*[\s\S]*?\*\//g, (m) => { comments.push(m); return `__BCOMMENT_${comments.length - 1}__`; });
    
    // Normalize whitespace
    js = js.replace(/\s+/g, ' ');
    
    // Add newlines after key tokens
    js = js
      .replace(/\s*{\s*/g, ' {\n')
      .replace(/\s*}\s*/g, '\n}\n')
      .replace(/;\s*/g, ';\n')
      .replace(/\)\s*\{/g, ') {');
    
    // Indent
    const lines = js.split('\n');
    let result = '';
    let level = 0;
    
    for (let line of lines) {
      line = line.trim();
      if (!line) continue;
      
      // Restore strings and comments
      line = line.replace(/__STR_(\d+)__/g, (_, i) => strings[parseInt(i)]);
      line = line.replace(/__LCOMMENT_(\d+)__/g, (_, i) => comments[parseInt(i)]);
      line = line.replace(/__BCOMMENT_(\d+)__/g, (_, i) => comments[parseInt(i)]);
      
      if (line.startsWith('}')) {
        level = Math.max(0, level - 1);
      }
      
      result += pad.repeat(level) + line + '\n';
      
      const opens = (line.match(/{/g) || []).length;
      const closes = (line.match(/}/g) || []).length;
      level += opens - closes;
      if (line.startsWith('}')) level = Math.max(0, level);
    }
    
    return result.trim();
  } catch (e) {
    throw new Error('Failed to format JavaScript. Check your input.');
  }
}

export default function JsFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [indent, setIndent] = useState(2);
  const { copied, copy } = useCopyToClipboard();

  const format = () => {
    if (!input.trim()) {
      setError('Please enter JavaScript to format');
      setOutput('');
      return;
    }
    try {
      setOutput(formatJs(input, indent));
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
          <div className="panel-label">Input JavaScript</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="function hello() { return 'world'; }"
            aria-label="Input JavaScript"
            style={{ minHeight: '250px' }}
          />
        </div>
        <div>
          <div className="panel-label">Formatted Output</div>
          <div className="tool-output" role="region" aria-label="Formatted JavaScript">{output || 'Formatted JavaScript will appear here...'}</div>
        </div>
      </div>

      {error && <div className="message-error" role="alert">{error}</div>}

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={format}>Format JavaScript</button>
        {output && (
          <button className="btn" onClick={() => copy(output)}>{copied ? '✓ Copied' : 'Copy'}</button>
        )}
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
