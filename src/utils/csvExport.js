const FORMULA_PREFIX = /^[=+\-@\t\r]/

export function escapeCsvCell(value) {
  const raw = value === null || value === undefined ? '' : String(value)
  const safe = FORMULA_PREFIX.test(raw) ? `'${raw}` : raw
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replaceAll('"', '""')}"`
  }
  return safe
}

export function buildCsv(headers, rows) {
  const headerLine = headers.map((header) => escapeCsvCell(header.label)).join(',')
  const bodyLines = rows.map((row) =>
    headers.map((header) => escapeCsvCell(row[header.key])).join(','),
  )
  return [headerLine, ...bodyLines].join('\n')
}

export function downloadCsv(filename, csvContent) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
