import { useState, useMemo } from 'react';

interface MimeType {
  type: string;
  extension: string;
  description: string;
}

const MIME_TYPES: MimeType[] = [
  { type: 'text/html', extension: '.html', description: 'HTML document' },
  { type: 'text/css', extension: '.css', description: 'CSS stylesheet' },
  { type: 'text/javascript', extension: '.js', description: 'JavaScript' },
  { type: 'text/plain', extension: '.txt', description: 'Plain text' },
  { type: 'text/csv', extension: '.csv', description: 'CSV data' },
  { type: 'text/xml', extension: '.xml', description: 'XML data' },
  { type: 'application/json', extension: '.json', description: 'JSON data' },
  { type: 'application/xml', extension: '.xml', description: 'XML data' },
  { type: 'application/pdf', extension: '.pdf', description: 'PDF document' },
  { type: 'application/zip', extension: '.zip', description: 'ZIP archive' },
  { type: 'application/gzip', extension: '.gz', description: 'Gzip archive' },
  { type: 'application/x-tar', extension: '.tar', description: 'TAR archive' },
  { type: 'application/octet-stream', extension: '.bin', description: 'Binary data' },
  { type: 'application/x-www-form-urlencoded', extension: '', description: 'URL-encoded form data' },
  { type: 'multipart/form-data', extension: '', description: 'Form data with files' },
  { type: 'application/javascript', extension: '.js', description: 'JavaScript (legacy)' },
  { type: 'application/typescript', extension: '.ts', description: 'TypeScript' },
  { type: 'application/wasm', extension: '.wasm', description: 'WebAssembly' },
  { type: 'application/sql', extension: '.sql', description: 'SQL file' },
  { type: 'application/graphql', extension: '.graphql', description: 'GraphQL' },
  { type: 'application/yaml', extension: '.yaml', description: 'YAML data' },
  { type: 'application/x-yaml', extension: '.yml', description: 'YAML data' },
  { type: 'application/toml', extension: '.toml', description: 'TOML data' },
  { type: 'application/protobuf', extension: '.proto', description: 'Protocol Buffers' },
  { type: 'image/png', extension: '.png', description: 'PNG image' },
  { type: 'image/jpeg', extension: '.jpg', description: 'JPEG image' },
  { type: 'image/gif', extension: '.gif', description: 'GIF image' },
  { type: 'image/svg+xml', extension: '.svg', description: 'SVG image' },
  { type: 'image/webp', extension: '.webp', description: 'WebP image' },
  { type: 'image/avif', extension: '.avif', description: 'AVIF image' },
  { type: 'image/bmp', extension: '.bmp', description: 'Bitmap image' },
  { type: 'image/x-icon', extension: '.ico', description: 'Icon file' },
  { type: 'audio/mpeg', extension: '.mp3', description: 'MP3 audio' },
  { type: 'audio/wav', extension: '.wav', description: 'WAV audio' },
  { type: 'audio/ogg', extension: '.ogg', description: 'Ogg audio' },
  { type: 'audio/webm', extension: '.weba', description: 'WebM audio' },
  { type: 'audio/flac', extension: '.flac', description: 'FLAC audio' },
  { type: 'video/mp4', extension: '.mp4', description: 'MP4 video' },
  { type: 'video/webm', extension: '.webm', description: 'WebM video' },
  { type: 'video/ogg', extension: '.ogv', description: 'Ogg video' },
  { type: 'video/x-matroska', extension: '.mkv', description: 'Matroska video' },
  { type: 'font/woff', extension: '.woff', description: 'WOFF font' },
  { type: 'font/woff2', extension: '.woff2', description: 'WOFF2 font' },
  { type: 'font/ttf', extension: '.ttf', description: 'TrueType font' },
  { type: 'font/otf', extension: '.otf', description: 'OpenType font' },
  { type: 'application/vnd.ms-excel', extension: '.xls', description: 'Excel (legacy)' },
  { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', extension: '.xlsx', description: 'Excel spreadsheet' },
  { type: 'application/msword', extension: '.doc', description: 'Word (legacy)' },
  { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', extension: '.docx', description: 'Word document' },
  { type: 'application/vnd.ms-powerpoint', extension: '.ppt', description: 'PowerPoint (legacy)' },
  { type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', extension: '.pptx', description: 'PowerPoint presentation' },
];

export default function MimeTypeLookup() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search.trim()) return MIME_TYPES;
    const q = search.toLowerCase();
    return MIME_TYPES.filter(m =>
      m.type.toLowerCase().includes(q) ||
      m.extension.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div>
      <input
        className="tool-input"
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by MIME type, extension, or description..."
        aria-label="Search MIME types"
        style={{ marginBottom: '1rem' }}
      />

      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        {filtered.length} MIME type{filtered.length !== 1 ? 's' : ''} found
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>MIME Type</th>
              <th>Extension</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m, i) => (
              <tr key={i}>
                <td><code>{m.type}</code></td>
                <td>{m.extension || '—'}</td>
                <td>{m.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
          No MIME types match your search.
        </p>
      )}
    </div>
  );
}
