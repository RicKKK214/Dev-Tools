import { useState } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const m = hex.replace('#', '').match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (!m) {
    const short = hex.replace('#', '').match(/^([0-9a-f])([0-9a-f])([0-9a-f])$/i);
    if (!short) return null;
    return { r: parseInt(short[1] + short[1], 16), g: parseInt(short[2] + short[2], 16), b: parseInt(short[3] + short[3], 16) };
  }
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(c => Math.max(0, Math.min(255, Math.round(c))).toString(16).padStart(2, '0')).join('');
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  h /= 360; s /= 100; l /= 100;
  let r, g, b;
  if (s === 0) { r = g = b = l; }
  else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
}

function rgbToHsv(r: number, g: number, b: number): { h: number; s: number; v: number } {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  const s = max === 0 ? 0 : d / max;
  const v = max;
  if (max !== min) {
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), v: Math.round(v * 100) };
}

export default function ColorConverter() {
  const [hexInput, setHexInput] = useState('#3b82f6');
  const [rgbR, setRgbR] = useState(59);
  const [rgbG, setRgbG] = useState(130);
  const [rgbB, setRgbB] = useState(246);
  const { copied, copy } = useCopyToClipboard();

  const currentHex = rgbToHex(rgbR, rgbG, rgbB);
  const hsl = rgbToHsl(rgbR, rgbG, rgbB);
  const hsv = rgbToHsv(rgbR, rgbG, rgbB);

  const updateFromHex = (hex: string) => {
    setHexInput(hex);
    const rgb = hexToRgb(hex);
    if (rgb) {
      setRgbR(rgb.r);
      setRgbG(rgb.g);
      setRgbB(rgb.b);
    }
  };

  const updateFromRgb = (r: number, g: number, b: number) => {
    setRgbR(r); setRgbG(g); setRgbB(b);
    setHexInput(rgbToHex(r, g, b));
  };

  const updateFromHsl = (h: number, s: number, l: number) => {
    const rgb = hslToRgb(h, s, l);
    updateFromRgb(rgb.r, rgb.g, rgb.b);
  };

  const formats = [
    { label: 'HEX', value: currentHex },
    { label: 'RGB', value: `rgb(${rgbR}, ${rgbG}, ${rgbB})` },
    { label: 'HSL', value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
    { label: 'HSV', value: `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)` },
  ];

  return (
    <div>
      <div className="color-preview" style={{ backgroundColor: currentHex }} aria-label={`Color preview: ${currentHex}`} />

      <div style={{ marginBottom: '1rem' }}>
        <div className="panel-label">Color Picker</div>
        <input
          type="color"
          value={currentHex}
          onChange={(e) => updateFromHex(e.target.value)}
          style={{ width: '100%', height: '50px', border: 'none', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
          aria-label="Color picker"
        />
      </div>

      <div className="color-inputs">
        <div>
          <div className="panel-label">HEX</div>
          <input
            className="tool-input"
            value={hexInput}
            onChange={(e) => updateFromHex(e.target.value)}
            placeholder="#000000"
            aria-label="Hex color input"
          />
        </div>

        <div>
          <div className="panel-label">RGB</div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input className="tool-input" type="number" min={0} max={255} value={rgbR} onChange={(e) => updateFromRgb(Number(e.target.value), rgbG, rgbB)} placeholder="R" aria-label="Red" style={{ width: '33%' }} />
            <input className="tool-input" type="number" min={0} max={255} value={rgbG} onChange={(e) => updateFromRgb(rgbR, Number(e.target.value), rgbB)} placeholder="G" aria-label="Green" style={{ width: '33%' }} />
            <input className="tool-input" type="number" min={0} max={255} value={rgbB} onChange={(e) => updateFromRgb(rgbR, rgbG, Number(e.target.value))} placeholder="B" aria-label="Blue" style={{ width: '33%' }} />
          </div>
        </div>

        <div>
          <div className="panel-label">HSL</div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input className="tool-input" type="number" min={0} max={360} value={hsl.h} onChange={(e) => updateFromHsl(Number(e.target.value), hsl.s, hsl.l)} placeholder="H" aria-label="Hue" style={{ width: '33%' }} />
            <input className="tool-input" type="number" min={0} max={100} value={hsl.s} onChange={(e) => updateFromHsl(hsl.h, Number(e.target.value), hsl.l)} placeholder="S" aria-label="Saturation" style={{ width: '33%' }} />
            <input className="tool-input" type="number" min={0} max={100} value={hsl.l} onChange={(e) => updateFromHsl(hsl.h, hsl.s, Number(e.target.value))} placeholder="L" aria-label="Lightness" style={{ width: '33%' }} />
          </div>
        </div>

        <div>
          <div className="panel-label">HSV</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', padding: '0.5rem 0', color: 'var(--text-secondary)' }}>
            H: {hsv.h}° S: {hsv.s}% V: {hsv.v}%
          </div>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <div className="panel-label">Copy Values</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {formats.map(f => (
            <button key={f.label} className="btn btn-sm" onClick={() => copy(f.value)}>
              {copied ? '✓' : 'Copy'} {f.label}: {f.value}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
