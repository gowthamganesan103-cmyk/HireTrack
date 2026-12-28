import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('HireTrack job listings', () => {
  it('renders sample job details and consistent status badges', () => {
    window.history.pushState({}, '', '/jobs')
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Job listings' })).toBeInTheDocument()
    expect(screen.getByText('JOBS WORKSPACE · SESSION DATA')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Showing 6 of 6 job listings')

    const listings = screen.getByRole('list', { name: 'Job listings' })
    expect(within(listings).getAllByRole('listitem')).toHaveLength(6)
    expect(within(listings).getByRole('heading', { name: 'Product Designer' })).toBeInTheDocument()
    expect(within(listings).getAllByText('Remote · United States')).toHaveLength(4)
    expect(within(listings).getAllByText('Full-time')).toHaveLength(5)
    expect(within(listings).getByText('In review')).toHaveClass('bg-warning-100')
    expect(within(listings).getByText('Closed')).toHaveClass('bg-secondary-100')
    const productDesignerCard = within(listings)
      .getByRole('heading', { name: 'Product Designer' })
      .closest('article')
    expect(within(productDesignerCard).getByText('1 applicant')).toBeInTheDocument()
  })

  it('searches job titles and details without case sensitivity', () => {
    window.history.pushState({}, '', '/jobs')
    render(<App />)

    const search = screen.getByRole('searchbox', { name: 'Search jobs' })
    fireEvent.change(search, { target: { value: 'ENGINEERING' } })

    expect(screen.getByRole('status')).toHaveTextContent('Showing 1 of 6 job listings')
    expect(screen.getByRole('heading', { name: 'Senior Software Engineer' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Product Designer' })).not.toBeInTheDocument()

    fireEvent.change(search, { target: { value: 'remote' } })
    expect(screen.getByRole('status')).toHaveTextContent('Showing 4 of 6 job listings')
  })

  it('filters by status and clears combined filters from the no-results state', () => {
    window.history.pushState({}, '', '/jobs')
    render(<App />)

    const statusFilter = screen.getByRole('combobox', { name: 'Filter by status' })
    fireEvent.change(statusFilter, { target: { value: 'In review' } })

    expect(screen.getByRole('status')).toHaveTextContent('Showing 1 of 6 job listings')
    expect(screen.getByRole('heading', { name: 'Growth Marketing Lead' })).toBeInTheDocument()

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search jobs' }), {
      target: { value: 'engineering' },
    })

    expect(screen.getByRole('status')).toHaveTextContent('Showing 0 of 6 job listings')
    expect(screen.getByRole('heading', { name: 'No matching jobs' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Clear search and filters' }))

    expect(screen.getByRole('status')).toHaveTextContent('Showing 6 of 6 job listings')
    expect(screen.getByRole('list', { name: 'Job listings' })).toBeInTheDocument()
  })

  it('edits job details and closes or reopens the role without losing applications', () => {
    window.history.pushState({}, '', '/jobs')
    render(<App />)

    const jobList = screen.getByRole('list', { name: 'Job listings' })
    const productDesignerCard = within(jobList)
      .getByRole('heading', { name: 'Product Designer' })
      .closest('article')
    fireEvent.click(within(productDesignerCard).getByRole('link', {
      name: 'Edit Product Designer — Design — Remote · United States',
    }))

    expect(screen.getByRole('heading', { name: 'Edit job listing' })).toBeInTheDocument()
    const editForm = screen.getByRole('form', { name: 'Edit a job listing' })
    fireEvent.change(screen.getByRole('textbox', { name: 'Location' }), {
      target: { value: 'Remote · Canada' },
    })
    fireEvent.submit(editForm)

    const updatedJobList = screen.getByRole('list', { name: 'Job listings' })
    const updatedJobCard = within(updatedJobList)
      .getByRole('heading', { name: 'Product Designer' })
      .closest('article')
    expect(within(updatedJobCard).getByText('Remote · Canada')).toBeInTheDocument()
    expect(within(updatedJobCard).getByText('1 applicant')).toBeInTheDocument()

    fireEvent.click(within(updatedJobCard).getByRole('button', {
      name: 'Close Product Designer — Design — Remote · Canada',
    }))
    expect(within(updatedJobCard).getByText('Closed')).toBeInTheDocument()
    expect(screen.getByText('Product Designer closed. Existing applications remain attached.'))
      .toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Overview' }))
    const metrics = screen.getByRole('region', { name: 'Hiring overview metrics' })
    expect(within(metrics).getByText('2')).toBeInTheDocument()
    const recentJobs = screen.getByRole('table', { name: 'Recent job openings' })
    expect(within(recentJobs).getByRole('row', { name: /Product Designer/ }))
      .toHaveTextContent('1 applicant')

    fireEvent.click(screen.getByRole('link', { name: 'Jobs' }))
    const closedJobCard = within(screen.getByRole('list', { name: 'Job listings' }))
      .getByRole('heading', { name: 'Product Designer' })
      .closest('article')
    fireEvent.click(within(closedJobCard).getByRole('button', {
      name: 'Reopen Product Designer — Design — Remote · Canada',
    }))

    expect(within(closedJobCard).getByText('Active')).toBeInTheDocument()
    expect(within(closedJobCard).getByText('1 applicant')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('link', { name: 'Overview' }))
    expect(within(screen.getByRole('region', { name: 'Hiring overview metrics' }))
      .getByText('3')).toBeInTheDocument()
  }, 10000)
})
