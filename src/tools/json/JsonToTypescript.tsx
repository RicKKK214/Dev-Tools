import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

function inferType(value: any): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) {
    if (value.length === 0) return 'any[]';
    const types = new Set(value.map(v => inferType(v)));
    const typeArr = Array.from(types);
    return typeArr.length === 1 ? `${typeArr[0]}[]` : `(${typeArr.join(' | ')})[]`;
  }
  switch (typeof value) {
    case 'string': return 'string';
    case 'number': return Number.isInteger(value) ? 'number' : 'number';
    case 'boolean': return 'boolean';
    case 'object': return 'object'; // will be replaced with interface name
    default: return 'unknown';
  }
}

function generateInterface(obj: any, name: string, indent = 0): string {
  const pad = '  '.repeat(indent);
  const innerPad = '  '.repeat(indent + 1);
  
  if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
    return `${pad}type ${name} = ${inferType(obj)};`;
  }

  const lines: string[] = [];
  lines.push(`${pad}export interface ${name} {`);
  
  for (const [key, value] of Object.entries(obj)) {
    const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : `"${key}"`;
    
    if (value === null) {
      lines.push(`${innerPad}${safeKey}: null;`);
    } else if (Array.isArray(value)) {
      if (value.length > 0 && typeof value[0] === 'object' && value[0] !== null && !Array.isArray(value[0])) {
        const itemName = capitalize(key) + 'Item';
        lines.push(`${innerPad}${safeKey}: ${itemName}[];`);
      } else {
        lines.push(`${innerPad}${safeKey}: ${inferType(value)};`);
      }
    } else if (typeof value === 'object') {
      const nestedName = capitalize(key);
      lines.push(`${innerPad}${safeKey}: ${nestedName};`);
    } else {
      lines.push(`${innerPad}${safeKey}: ${inferType(value)};`);
    }
  }
  
  lines.push(`${pad}}`);
  return lines.join('\n');
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1).replace(/[^a-zA-Z0-9]/g, '');
}

function jsonToTypescript(input: any, rootName: string): string {
  const parts: string[] = [];
  const nested: string[] = [];
  
  function collectNested(obj: any, name: string) {
    if (typeof obj !== 'object' || obj === null) return;
    
    if (Array.isArray(obj)) {
      if (obj.length > 0) collectNested(obj[0], name + 'Item');
      return;
    }
    
    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === 'object' && value !== null) {
        const nestedName = capitalize(key);
        if (Array.isArray(value)) {
          if (value.length > 0 && typeof value[0] === 'object' && value[0] !== null) {
            collectNested(value[0], nestedName + 'Item');
            nested.push(generateInterface(value[0], nestedName + 'Item'));
          }
        } else {
          collectNested(value, nestedName);
          nested.push(generateInterface(value, nestedName));
        }
      }
    }
  }

  collectNested(input, rootName);
  
  if (nested.length > 0) {
    parts.push(nested.join('\n\n'));
    parts.push('');
  }
  
  if (Array.isArray(input)) {
    if (input.length > 0 && typeof input[0] === 'object' && input[0] !== null) {
      parts.push(generateInterface(input[0], rootName));
      parts.push('');
      parts.push(`export type ${rootName}List = ${rootName}[];`);
    } else {
      parts.push(`export type ${rootName} = ${inferType(input)};`);
    }
  } else if (typeof input === 'object' && input !== null) {
    parts.push(generateInterface(input, rootName));
  } else {
    parts.push(`export type ${rootName} = ${inferType(input)};`);
  }

  return parts.join('\n');
}

export default function JsonToTypescript() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [rootName, setRootName] = useState('Root');
  const { copied, copy } = useCopyToClipboard();

  const convert = () => {
    if (!input.trim()) {
      setError('Please enter JSON to convert');
      setOutput('');
      return;
    }
    try {
      const parsed = JSON.parse(input);
      setOutput(jsonToTypescript(parsed, rootName || 'Root'));
      setError('');
    } catch (e: any) {
      setError(`Invalid JSON: ${e.message}`);
      setOutput('');
    }
  };

  const clear = () => {
    setInput('');
    setOutput('');
    setError('');
  };

  const loadSample = () => {
    setInput(JSON.stringify({
      id: 1,
      name: "Widget",
      active: true,
      tags: ["sale", "new"],
      address: { street: "123 Main St", city: "Anytown", zip: "12345" }
    }, null, 2));
    setOutput('');
    setError('');
  };

  return (
    <div>
      <div className="options-row">
        <label>
          Root name:
          <input
            className="tool-input"
            value={rootName}
            onChange={(e) => setRootName(e.target.value)}
            placeholder="Root"
            style={{ width: '150px' }}
            aria-label="Root interface name"
          />
        </label>
      </div>

      <div className="panels">
        <div>
          <div className="panel-label">Input JSON</div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='{"name": "Example", "count": 42}'
            aria-label="Input JSON"
            style={{ minHeight: '250px' }}
          />
        </div>
        <div>
          <div className="panel-label">TypeScript Output</div>
          <div className="tool-output" role="region" aria-label="TypeScript output" style={{ fontFamily: 'var(--font-mono)' }}>
            {output || 'TypeScript interfaces will appear here...'}
          </div>
        </div>
      </div>

      {error && <div className="message-error" role="alert">{error}</div>}

      <div className="tool-actions">
        <button className="btn btn-primary" onClick={convert}>Generate TypeScript</button>
        {output && (
          <button className="btn" onClick={() => copy(output)}>{copied ? '✓ Copied' : 'Copy'}</button>
        )}
        <button className="btn" onClick={loadSample}>Sample</button>
        <button className="btn btn-danger" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
