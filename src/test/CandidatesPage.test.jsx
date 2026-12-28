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
    expect(
      screen.queryByRole('button', { name: 'Schedule interview for Casey Brooks' }),
    ).not.toBeInTheDocument()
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

  it('schedules an interview, advances the application, and shows it on the calendar', () => {
    window.history.pushState({}, '', '/candidates')
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Schedule interview for Jordan Lee' }))
    const form = screen.getByRole('form', { name: 'Schedule interview for Jordan Lee' })
    fireEvent.change(screen.getByRole('textbox', { name: 'Interviewer for Jordan Lee' }), {
      target: { value: 'Alex Morgan' },
    })
    fireEvent.change(within(form).getByLabelText(/interview date for jordan lee/i), {
      target: { value: '2027-01-12' },
    })
    fireEvent.change(within(form).getByLabelText(/interview time for jordan lee/i), {
      target: { value: '10:30' },
    })
    fireEvent.submit(form)

    expect(screen.getByRole('combobox', { name: 'Application stage for Jordan Lee' }))
      .toHaveValue('Interview')
    expect(screen.getByText('Interview scheduled for Jordan Lee.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('link', { name: 'View calendar' }))

    expect(screen.getByRole('heading', { name: 'Interviews' })).toBeInTheDocument()
    expect(screen.getByRole('list', { name: 'Scheduled interviews' })).toHaveTextContent(
      'Jordan Lee',
    )
    expect(within(screen.getByRole('list', { name: 'Scheduled interviews' }))
      .getByText('Alex Morgan')).toBeInTheDocument()
    expect(screen.getByText('2027-01-12 at 10:30')).toBeInTheDocument()
  })

  it('provides an empty calendar state that links back to applications', () => {
    window.history.pushState({}, '', '/interviews')
    render(<App />)

    expect(screen.getByRole('heading', { name: 'No interviews scheduled' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('link', { name: 'Review applications' }))
    expect(screen.getByRole('heading', { name: 'Applications' })).toBeInTheDocument()
  })
})
