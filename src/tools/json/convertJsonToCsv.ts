function field(value: unknown, delimiter: string): string {
  if (value == null) return '';
  const text = typeof value === 'object' ? JSON.stringify(value) : String(value);
  return text.includes(delimiter) || /["\r\n]/.test(text)
    ? '"' + text.replaceAll('"', '""') + '"'
    : text;
}

export function convertJsonToCsv(input: string, delimiter: string): string {
  if (!input.trim()) throw new Error('Please enter JSON to convert');
  const parsed: unknown = JSON.parse(input);
  const rows: unknown[] = Array.isArray(parsed) ? parsed : [parsed];
  if (!rows.length) throw new Error('JSON array is empty');

  const keys = new Set<string>();
  const records = rows.map((row, index) => {
    if (row === null || typeof row !== 'object' || Array.isArray(row)) {
      throw new Error(`Row ${index + 1} must be a JSON object`);
    }
    for (const key of Object.keys(row)) keys.add(key);
    return row as Record<string, unknown>;
  });
  if (!keys.size) throw new Error('Add at least one property to export');

  const headers = [...keys];
  const lines = [headers.map(key => field(key, delimiter)).join(delimiter)];
  for (const row of records) {
    lines.push(headers.map(key =>
      Object.hasOwn(row, key) ? field(row[key], delimiter) : ''
    ).join(delimiter));
  }
  return lines.join('\n');
}
