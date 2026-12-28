import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('HireTrack job creation', () => {
  it('validates a new listing and updates job listings and dashboard metrics', () => {
    window.history.pushState({}, '', '/dashboard')
    render(<App />)

    fireEvent.click(screen.getByRole('link', { name: 'Create a job' }))
    expect(screen.getByRole('heading', { name: 'Create a job listing' })).toBeInTheDocument()

    const form = screen.getByRole('form', { name: 'Create a job listing' })
    fireEvent.submit(form)
    expect(screen.getByText('Enter a job title.')).toBeInTheDocument()
    expect(screen.getByText('Enter a department.')).toBeInTheDocument()
    expect(screen.getByText('Enter a location.')).toBeInTheDocument()

    fireEvent.change(screen.getByRole('textbox', { name: 'Job title' }), {
      target: { value: '   ' },
    })
    fireEvent.change(screen.getByRole('textbox', { name: 'Department' }), {
      target: { value: 'Engineering' },
    })
    fireEvent.change(screen.getByRole('textbox', { name: 'Location' }), {
      target: { value: 'Remote · Canada' },
    })
    fireEvent.change(screen.getByRole('combobox', { name: 'Employment type' }), {
      target: { value: 'Contract' },
    })
    fireEvent.change(screen.getByRole('combobox', { name: 'Listing status' }), {
      target: { value: 'Active' },
    })
    fireEvent.submit(form)
    expect(screen.getByText('Enter a job title.')).toBeInTheDocument()

    fireEvent.change(screen.getByRole('textbox', { name: 'Job title' }), {
      target: { value: 'Product Designer' },
    })
    fireEvent.submit(form)

    expect(screen.getByRole('heading', { name: 'Job listings' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Showing 7 of 7 job listings')
    const listings = screen.getByRole('list', { name: 'Job listings' })
    const productDesignerCards = within(listings)
      .getAllByRole('heading', { name: 'Product Designer' })
      .map((heading) => heading.closest('article'))
    const createdJob = productDesignerCards.find((card) =>
      within(card).queryByText('Remote · Canada'),
    )
    expect(within(createdJob).getByText('Contract')).toBeInTheDocument()
    expect(within(createdJob).getByText('Active')).toBeInTheDocument()
    expect(within(createdJob).getByText('0 applicants')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Overview' }))
    const metrics = screen.getByRole('region', { name: 'Hiring overview metrics' })
    expect(within(metrics).getByText('4')).toBeInTheDocument()
    const recentJobs = screen.getByRole('table', { name: 'Recent job openings' })
    const productDesignerRows = within(recentJobs)
      .getAllByRole('row', { name: /Product Designer/ })
    expect(productDesignerRows).toHaveLength(2)
    expect(productDesignerRows[0]).toHaveTextContent('0 applicants')
    expect(productDesignerRows[1]).toHaveTextContent('1 applicant')
  }, 10000)
})
