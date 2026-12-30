import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('AppLayout navigation', () => {
  it('displays the live active job count badge and Interviews link', () => {
    window.history.pushState({}, '', '/dashboard')
    render(<App />)

    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Interviews' })).toHaveAttribute('href', '/interviews')
    expect(within(nav).getByRole('link', { name: 'Jobs' })).toHaveTextContent('3')
  })

  it('links Settings utility to the profile page', () => {
    window.history.pushState({}, '', '/dashboard')
    render(<App />)

    expect(screen.getByRole('link', { name: /settings/i })).toHaveAttribute('href', '/profile')
    expect(screen.getByRole('link', { name: /help center/i })).toHaveAttribute('href', '/contact')
  })
})
