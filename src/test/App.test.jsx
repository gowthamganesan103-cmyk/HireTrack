import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('HireTrack application shell', () => {
  it('renders the dashboard with its navigation and hiring overview', () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeDefined()
    expect(screen.getByRole('heading', { name: /good morning, alex/i })).toBeDefined()
    expect(screen.getByRole('region', { name: 'Hiring overview metrics' })).toBeDefined()
  })

  it('shows a useful not-found page for unknown routes', () => {
    window.history.pushState({}, '', '/unknown')
    render(<App />)

    expect(screen.getByRole('heading', { name: /we can't find that page/i })).toBeDefined()
  })

  it('navigates to a workspace module from the sidebar', () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    fireEvent.click(screen.getByRole('link', { name: 'Jobs' }))

    expect(screen.getByRole('heading', { name: 'Job listings' })).toBeDefined()
  })
})
