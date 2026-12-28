import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('HireTrack application shell', () => {
  it('renders the dashboard with its navigation and hiring overview', () => {
    window.history.pushState({}, '', '/dashboard')
    render(<App />)

    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeDefined()
    expect(screen.getByRole('heading', { name: /good morning, alex/i })).toBeDefined()
    expect(screen.getByRole('region', { name: 'Hiring overview metrics' })).toBeDefined()
    expect(screen.getByRole('img', { name: 'Alex Morgan profile' })).toBeDefined()
  })

  it('derives dashboard metrics and pipeline meters from recruiter workspace data', () => {
    window.history.pushState({}, '', '/dashboard')
    render(<App />)

    expect(screen.getByText('DEMO WORKSPACE · SAMPLE DATA')).toBeInTheDocument()
    expect(screen.getByText('Stage bars are relative to active pipeline applications')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()

    const metrics = screen.getByRole('region', { name: 'Hiring overview metrics' })
    const interviewMetric = within(metrics).getByText('Interviews').closest('article')
    expect(within(metrics).getByText('3')).toBeInTheDocument()
    expect(within(metrics).getByText('6')).toBeInTheDocument()
    expect(within(interviewMetric).getByText('0')).toBeInTheDocument()

    const screeningMeter = screen.getByRole('meter', { name: 'Screening applications' })
    expect(screen.getByRole('meter', { name: 'Applied applications' })).toHaveAttribute(
      'aria-valuemax',
      '2',
    )
    expect(screeningMeter).toHaveAttribute('aria-valuenow', '2')
    expect(screeningMeter).toHaveAttribute('aria-valuemax', '2')
    expect(screeningMeter.querySelector('.pipeline-fill')).toHaveStyle({ width: '100%' })

    const activityFeed = screen.getByRole('list', { name: 'Recent activity feed' })
    expect(within(activityFeed).getByText(
      'No application or interview updates in this session yet.',
    )).toBeInTheDocument()
  })

  it('updates dashboard metrics, pipeline, interview preview and activity from session changes', () => {
    window.history.pushState({}, '', '/candidates')
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Schedule interview for Sam Rivera' }))
    fireEvent.change(screen.getByRole('textbox', { name: 'Interviewer for Sam Rivera' }), {
      target: { value: 'Alex Morgan' },
    })
    const nextDay = new Date()
    nextDay.setDate(nextDay.getDate() + 1)
    const date = [
      nextDay.getFullYear(),
      String(nextDay.getMonth() + 1).padStart(2, '0'),
      String(nextDay.getDate()).padStart(2, '0'),
    ].join('-')
    fireEvent.change(screen.getByLabelText(/interview date for sam rivera/i), {
      target: { value: date },
    })
    fireEvent.change(screen.getByLabelText(/interview time for sam rivera/i), {
      target: { value: '10:30' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Schedule interview' }))
    fireEvent.click(screen.getByRole('link', { name: 'Back to overview' }))

    const metrics = screen.getByRole('region', { name: 'Hiring overview metrics' })
    expect(within(metrics).getByText('1')).toBeInTheDocument()
    expect(screen.getByRole('meter', { name: 'Interview applications' }))
      .toHaveAttribute('aria-valuenow', '2')
    expect(screen.getByText('Senior Software Engineer · Alex Morgan')).toBeInTheDocument()
    expect(within(screen.getByRole('table', { name: 'Recent job openings' }))
      .getByRole('row', { name: /Product Designer/ })).toHaveTextContent('1 applicant')

    const activityFeed = screen.getByRole('list', { name: 'Recent activity feed' })
    expect(within(activityFeed).getAllByRole('listitem')).toHaveLength(2)
    expect(within(activityFeed).getAllByText('Interview scheduled')).toHaveLength(1)
    expect(within(activityFeed).getByText('Application stage updated')).toBeInTheDocument()
  })

  it('shows a useful not-found page for unknown routes', () => {
    window.history.pushState({}, '', '/unknown')
    render(<App />)

    expect(screen.getByRole('heading', { name: /we can't find that page/i })).toBeDefined()
  })

  it('navigates to a workspace module from the sidebar', () => {
    window.history.pushState({}, '', '/dashboard')
    render(<App />)

    fireEvent.click(screen.getByRole('link', { name: 'Jobs' }))

    expect(screen.getByRole('heading', { name: 'Job listings' })).toBeDefined()
  })

  it('returns from a workspace module to the dashboard overview', () => {
    window.history.pushState({}, '', '/jobs')
    render(<App />)

    fireEvent.click(screen.getByRole('link', { name: 'Back to overview' }))

    expect(screen.getByRole('heading', { name: /good morning, alex/i })).toBeInTheDocument()
  })

  it('navigates to the interview calendar from the dashboard', () => {
    window.history.pushState({}, '', '/dashboard')
    render(<App />)

    fireEvent.click(screen.getByRole('link', { name: /view interview calendar/i }))

    expect(screen.getByRole('heading', { name: 'Interviews' })).toBeDefined()
    expect(screen.getByText('Interviews', { selector: '.breadcrumb strong' })).toBeDefined()
  })

  it('opens the job listing from the dashboard jobs panel', () => {
    window.history.pushState({}, '', '/dashboard')
    render(<App />)

    fireEvent.click(screen.getByRole('link', { name: 'View all jobs' }))

    expect(screen.getByRole('heading', { name: 'Job listings' })).toBeInTheDocument()
  })
})
