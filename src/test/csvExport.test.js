import { describe, expect, it } from 'vitest'
import { buildCsv, escapeCsvCell } from '../utils/csvExport.js'

describe('csvExport utilities', () => {
  it('escapes quotes, commas, and newlines', () => {
    expect(escapeCsvCell('Senior, "Frontend" Engineer')).toBe('"Senior, ""Frontend"" Engineer"')
    expect(escapeCsvCell('Line 1\nLine 2')).toBe('"Line 1\nLine 2"')
  })

  it('neutralizes CSV formula-injection prefixes', () => {
    expect(escapeCsvCell('=SUM(A1:A2)')).toBe("'=SUM(A1:A2)")
    expect(escapeCsvCell('+cmd|calc')).toBe("'+cmd|calc")
    expect(escapeCsvCell('-1+2')).toBe("'-1+2")
    expect(escapeCsvCell('@alert')).toBe("'@alert")
  })

  it('builds a header and row CSV string', () => {
    const csv = buildCsv(
      [
        { key: 'title', label: 'Job Title' },
        { key: 'applicants', label: 'Applicants' },
      ],
      [
        { title: 'Product Designer', applicants: 2 },
        { title: 'Data Analyst', applicants: 0 },
      ],
    )
    expect(csv).toBe('Job Title,Applicants\nProduct Designer,2\nData Analyst,0')
  })
})
