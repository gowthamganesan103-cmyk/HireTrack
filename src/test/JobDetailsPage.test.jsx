import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('JobDetailsPage', () => {
  it('displays role summary, applicants, and allows closing and reopening', () => {
    window.history.pushState({}, '', '/jobs/job-001')
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Product Designer' })).toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'Applicants for Product Designer' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Close job' }))
    expect(screen.getByRole('button', { name: 'Reopen job' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Reopen job' }))
    expect(screen.getByRole('button', { name: 'Close job' })).toBeInTheDocument()
  })

  it('shows a helpful empty state for an unknown job id', () => {
    window.history.pushState({}, '', '/jobs/does-not-exist')
    render(<App />)

    expect(screen.getByText('Job listing not found')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to job listings' })).toBeInTheDocument()
  })
})
