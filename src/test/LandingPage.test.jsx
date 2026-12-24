import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('HireTrack landing page', () => {
  it('renders the main marketing sections and labels demo content clearly', () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    const mainNavigation = within(
      screen.getByRole('navigation', { name: 'Main navigation' }),
    )
    expect(mainNavigation.getByRole('link', { name: 'Platform' })).toHaveAttribute(
      'href',
      '#platform',
    )
    expect(screen.getByRole('heading', { name: /great teams start with better hiring/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /a more human way to hire/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /a clear next step at every stage/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /one process\. better days for everyone/i })).toBeInTheDocument()
    expect(screen.getByText('Illustrative demo figures')).toBeInTheDocument()
    expect(screen.getByText('The testimonials below are illustrative demo content.')).toBeInTheDocument()
    const footerNavigation = within(
      screen.getByRole('navigation', { name: 'Footer navigation' }),
    )
    const footerLinks = footerNavigation.getAllByRole('link')
    expect(footerLinks.map((link) => link.getAttribute('href'))).toEqual([
      '#platform',
      '#how-it-works',
      '#for-teams',
      '#stories',
      '/features',
      '/about',
      '/contact',
    ])
    footerLinks.filter((link) => link.getAttribute('href').startsWith('#')).forEach((link) => {
      expect(document.getElementById(link.getAttribute('href').slice(1))).toBeInTheDocument()
    })

    const accountNavigation = within(
      screen.getByRole('navigation', { name: 'Account navigation' }),
    )
    expect(accountNavigation.getAllByRole('link').map((link) => link.getAttribute('href')))
      .toEqual(['/register', '/login', '/dashboard'])
  })

  it('routes primary calls to action to the demo registration and dashboard pages', () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    fireEvent.click(screen.getByRole('link', { name: /build your hiring workspace/i }))
    expect(screen.getByRole('heading', { name: 'Create your workspace' })).toBeInTheDocument()
    expect(screen.getByText(/no account will be created/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: /back to hiretrack/i }))
    fireEvent.click(screen.getByRole('link', { name: /explore the demo/i }))
    expect(screen.getByRole('heading', { name: /good morning, alex/i })).toBeInTheDocument()
  })

  it('shows a clear non-persistent message when the mock login form is submitted', () => {
    window.history.pushState({}, '', '/login')
    render(<App />)

    fireEvent.change(screen.getByRole('textbox', { name: 'Work email' }), {
      target: { value: 'alex@example.com' },
    })
    fireEvent.change(screen.getByLabelText(/^Password/), {
      target: { value: 'demo-password' },
    })
    fireEvent.submit(screen.getByRole('button', { name: 'Sign in to demo' }).closest('form'))

    expect(screen.getByRole('status')).toHaveTextContent(
      'No account was created and no credentials were sent or saved.',
    )
  })

  it('opens and closes the mobile navigation menu accessibly', () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    const menuButton = screen.getByRole('button', { name: 'Open navigation menu' })
    fireEvent.click(menuButton)

    expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument()

    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'Mobile navigation' })).getByRole(
        'link',
        { name: 'Platform' },
      ),
    )
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveFocus()
  })

  it('closes the mobile menu on Escape and restores focus to its trigger', () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    fireEvent.keyDown(screen.getByRole('button', { name: 'Close navigation menu' }), {
      key: 'Escape',
    })

    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveFocus()
  })
})
