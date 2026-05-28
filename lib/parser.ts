/**
 * Parse Coral's ASCII table output into typed JSON arrays.
 *
 * Input:
 * ```
 * +----------+-----------+
 * | name     | language  |
 * +----------+-----------+
 * | Barnacle | TypeScript|
 * +----------+-----------+
 * ```
 *
 * Output: `[{ name: 'Barnacle', language: 'TypeScript' }]`
 */
export function parseCoralTable<T = Record<string, string>>(raw: string): T[] {
  const lines = raw.trim().split('\n').map(l => l.trim())
  if (lines.length < 4) return []

  // Find the header row (starts with |)
  const headerRow = lines.find(l => l.startsWith('|') && !l.startsWith('|--'))
  if (!headerRow) return []

  const headers = parseRow(headerRow)
  if (headers.length === 0) return []

  // Find data rows (starts with |, not a separator line)
  const dataLines = lines.filter(l => {
    if (!l.startsWith('|')) return false
    if (l.startsWith('|--')) return false
    if (l === headerRow) return false
    return true
  })

  return dataLines.map(line => {
    const values = parseRow(line)
    const row: Record<string, string> = {}
    headers.forEach((header, i) => {
      row[header] = (values[i] || '').trim()
    })
    return row as unknown as T
  })
}

function parseRow(line: string): string[] {
  // Remove leading/trailing pipes, split by pipe
  const inner = line.replace(/^\||\|$/g, '')
  return inner.split('|').map(s => s.trim())
}
