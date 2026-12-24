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

  it('derives pipeline meters from stage counts and labels recent activity as demo data', () => {
    window.history.pushState({}, '', '/dashboard')
    render(<App />)

    expect(screen.getByText('DEMO WORKSPACE · SAMPLE DATA')).toBeInTheDocument()
    expect(screen.getByText('Stage bars are relative to the application count')).toBeInTheDocument()
    expect(screen.getByText('818')).toBeInTheDocument()

    const screeningMeter = screen.getByRole('meter', { name: 'Screening candidates' })
    expect(screen.getByRole('meter', { name: 'Applied candidates' })).toHaveAttribute(
      'aria-valuemax',
      '482',
    )
    expect(screeningMeter).toHaveAttribute('aria-valuenow', '218')
    expect(screeningMeter).toHaveAttribute('aria-valuemax', '482')
    expect(screeningMeter.querySelector('.pipeline-fill')).toHaveStyle({ width: '45%' })

    const activityFeed = screen.getByRole('list', { name: 'Recent activity feed' })
    expect(within(activityFeed).getAllByRole('listitem')).toHaveLength(4)
    expect(within(activityFeed).getByText('Jordan Lee · Product Designer')).toBeInTheDocument()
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
