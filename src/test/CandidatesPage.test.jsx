import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('HireTrack candidate applications', () => {
  it('renders sample applications with an accessible stage control for each candidate', () => {
    window.history.pushState({}, '', '/candidates')
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Applications' })).toBeInTheDocument()
    expect(screen.getByText('CANDIDATE WORKSPACE · SAMPLE DATA')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Showing 6 of 6 sample applications')

    const applications = screen.getByRole('list', { name: 'Candidate applications' })
    expect(within(applications).getAllByRole('listitem')).toHaveLength(6)
    expect(within(applications).getByRole('heading', { name: 'Jordan Lee' })).toBeInTheDocument()
    expect(
      within(applications).getByRole('combobox', { name: 'Application stage for Jordan Lee' }),
    ).toHaveValue('Interview')
  })

  it('updates an application stage in the local workspace', () => {
    window.history.pushState({}, '', '/candidates')
    render(<App />)

    fireEvent.change(
      screen.getByRole('combobox', { name: 'Application stage for Jordan Lee' }),
      { target: { value: 'Offer' } },
    )

    expect(screen.getByRole('combobox', { name: 'Application stage for Jordan Lee' }))
      .toHaveValue('Offer')
    expect(screen.getByText('Jordan Lee\'s stage updated to Offer.')).toBeInTheDocument()
  })

  it('filters applications by candidate or role and stage, with a clear empty state', () => {
    window.history.pushState({}, '', '/candidates')
    render(<App />)

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search applications' }), {
      target: { value: 'senior software' },
    })
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1 of 6 sample applications')
    expect(screen.getByRole('heading', { name: 'Sam Rivera' })).toBeInTheDocument()

    fireEvent.change(screen.getByRole('combobox', { name: 'Filter by stage' }), {
      target: { value: 'Offer' },
    })
    expect(screen.getByRole('status')).toHaveTextContent('Showing 0 of 6 sample applications')
    expect(screen.getByRole('heading', { name: 'No matching applications' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Clear search and filters' }))
    expect(screen.getByRole('status')).toHaveTextContent('Showing 6 of 6 sample applications')
  })
})
