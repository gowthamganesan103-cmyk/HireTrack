import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

function tomorrow() {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

function scheduleInterview(candidate) {
  fireEvent.click(screen.getByRole('button', { name: `Schedule interview for ${candidate}` }))
  fireEvent.change(screen.getByRole('textbox', { name: `Interviewer for ${candidate}` }), {
    target: { value: 'Alex Morgan' },
  })
  fireEvent.change(screen.getByLabelText(new RegExp(`interview date for ${candidate}`, 'i')), {
    target: { value: tomorrow() },
  })
  fireEvent.change(screen.getByLabelText(new RegExp(`interview time for ${candidate}`, 'i')), {
    target: { value: '10:30' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Schedule interview' }))
  fireEvent.click(screen.getByRole('link', { name: 'View calendar' }))
}

describe('HireTrack interview management', () => {
  it('records an interview outcome and advances the application with history', () => {
    window.history.pushState({}, '', '/candidates')
    render(<App />)
    scheduleInterview('Jordan Lee')

    fireEvent.click(screen.getByRole('button', { name: 'Record outcome for Jordan Lee' }))
    fireEvent.change(screen.getByRole('combobox', { name: 'Interview outcome for Jordan Lee' }), {
      target: { value: 'advance' },
    })
    fireEvent.change(screen.getByRole('textbox', { name: 'Interview notes for Jordan Lee' }), {
      target: { value: 'Strong product thinking and clear communication.' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save outcome' }))

    const interviewCard = within(screen.getByRole('list', { name: 'Interviews' }))
      .getByRole('article')
    expect(within(interviewCard).getByText('Completed')).toBeInTheDocument()
    expect(within(interviewCard).getByText(/Advance to offer/)).toBeInTheDocument()
    expect(within(interviewCard).getByText(/Strong product thinking and clear communication\./))
      .toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Candidates' }))
    expect(screen.getByRole('combobox', { name: 'Application stage for Jordan Lee' }))
      .toHaveValue('Offer')
    fireEvent.click(screen.getByText('Application history · this session (4 entries)'))

    const history = screen.getByRole('list', { name: 'Application history for Jordan Lee' })
    expect(within(history).getByText('Interview completed')).toBeInTheDocument()
    expect(within(history).getByText(/Advance to offer · Strong product thinking/))
      .toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Overview' }))
    const metrics = screen.getByRole('region', { name: 'Hiring overview metrics' })
    const interviewMetric = within(metrics).getByText('Interviews').closest('article')
    expect(within(interviewMetric).getByText('0')).toBeInTheDocument()
    expect(screen.getByText(/No interviews scheduled yet/)).toBeInTheDocument()
  }, 10000)

  it('cancels a scheduled interview without changing the application stage or upcoming count', () => {
    window.history.pushState({}, '', '/candidates')
    render(<App />)
    scheduleInterview('Jordan Lee')

    fireEvent.click(screen.getByRole('button', { name: 'Cancel interview for Jordan Lee' }))
    expect(screen.getByText('Cancelled')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Candidates' }))
    expect(screen.getByRole('combobox', { name: 'Application stage for Jordan Lee' }))
      .toHaveValue('Interview')
    fireEvent.click(screen.getByRole('link', { name: 'Overview' }))

    const metrics = screen.getByRole('region', { name: 'Hiring overview metrics' })
    const interviewMetric = within(metrics).getByText('Interviews').closest('article')
    expect(within(interviewMetric).getByText('0')).toBeInTheDocument()
    expect(screen.getByText(/No interviews scheduled yet/)).toBeInTheDocument()
    expect(screen.getByText('Interview cancelled')).toBeInTheDocument()
  })
})
