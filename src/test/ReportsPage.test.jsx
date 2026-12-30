import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from '../App.jsx'

describe('ReportsPage', () => {
  it('renders summary metrics, pipeline breakdown, and job applicant report', () => {
    window.history.pushState({}, '', '/reports')
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Reports' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Report summary metrics' })).toBeInTheDocument()
    expect(screen.getByRole('meter', { name: 'Screening stage count' })).toHaveAttribute('aria-valuenow', '2')

    const reportTable = screen.getByRole('table', { name: 'Job-wise applicant report' })
    expect(within(reportTable).getByText('Product Designer')).toBeInTheDocument()
    expect(within(reportTable).getByText('Senior Software Engineer')).toBeInTheDocument()
  })

  it('triggers CSV export when Export CSV is clicked', () => {
    const originalCreate = URL.createObjectURL
    const originalRevoke = URL.revokeObjectURL
    const createUrl = vi.fn(() => 'blob:mock-url')
    const revokeUrl = vi.fn()
    Object.defineProperty(URL, 'createObjectURL', { value: createUrl, configurable: true, writable: true })
    Object.defineProperty(URL, 'revokeObjectURL', { value: revokeUrl, configurable: true, writable: true })

    try {
      window.history.pushState({}, '', '/reports')
      render(<App />)

      fireEvent.click(screen.getByRole('button', { name: /export csv/i }))
      expect(createUrl).toHaveBeenCalledTimes(1)
      expect(revokeUrl).toHaveBeenCalledWith('blob:mock-url')
    } finally {
      Object.defineProperty(URL, 'createObjectURL', { value: originalCreate, configurable: true, writable: true })
      Object.defineProperty(URL, 'revokeObjectURL', { value: originalRevoke, configurable: true, writable: true })
    }
  })
})
