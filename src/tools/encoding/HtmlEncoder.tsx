import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  '/': '&#x2F;', '`': '&#x60;', '=': '&#x3D;',
};

function encodeHtml(str: string): string {
  return str.replace(/[&<>"'`=/]/g, (char) => HTML_ENTITIES[char] || char);
}

export default function HtmlEncoder() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const { copied, copy } = useCopyToClipboard();

  const encode = () => {
    if (!input) { setOutput(''); return; }
    setOutput(encodeHtml(input));
  };

  const clear = () => { setInput(''); setOutput(''); };

  return (
    <div>
      <div className="panels">
        <div>
          <div className="panel-label">Input Text</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='<div class="example">Hello & World</div>'
            aria-label="Input text"
          />
          <div className="char-count">{input.length} characters</div>
        </div>
        <div>
          <div className="panel-label">HTML Encoded Output</div>
          <div className="tool-output" role="region" aria-label="Encoded output">{output || 'Encoded output will appear here...'}</div>
        </div>
      </div>

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={encode}>Encode HTML</button>
        {output && (
          <button className="btn" onClick={() => copy(output)}>{copied ? '✓ Copied' : 'Copy'}</button>
        )}
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
