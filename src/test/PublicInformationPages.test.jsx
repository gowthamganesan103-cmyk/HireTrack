import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('HireTrack public information pages', () => {
  it('navigates between features, about, and contact with page headings and titles', () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole(
        'link',
        { name: 'Features' },
      ),
    )
    expect(screen.getByRole('heading', { name: /tools to make every hiring step/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Job posting and applicant tracking' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Candidate management' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Interview scheduling' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Recruitment analytics' })).toBeInTheDocument()
    expect(document.title).toBe('Features | HireTrack')
    expect(
      within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole(
        'link',
        { name: 'Features', current: 'page' },
      ),
    ).toBeInTheDocument()

    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'Footer navigation' })).getByRole(
        'link',
        { name: 'About' },
      ),
    )
    expect(screen.getByRole('heading', { name: /hiring works better when people move forward together/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Our mission' })).toBeInTheDocument()
    expect(document.title).toBe('About | HireTrack')

    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole(
        'link',
        { name: 'Contact' },
      ),
    )
    expect(screen.getByRole('heading', { name: /let's make your next hiring step clearer/i })).toBeInTheDocument()
    expect(screen.getByText('Demo contact details')).toBeInTheDocument()
    expect(document.title).toBe('Contact | HireTrack')
  }, 10000)

  it('validates contact fields and shows a demo-only success message for valid input', () => {
    window.history.pushState({}, '', '/contact')
    render(<App />)

    const form = screen.getByRole('button', { name: 'Send demo message' }).closest('form')
    fireEvent.submit(form)

    expect(screen.getByText('Enter your name.')).toBeInTheDocument()
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument()
    expect(screen.getByText('Enter a subject.')).toBeInTheDocument()
    expect(screen.getByText('Enter a message.')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    expect(screen.getByText('Please review the highlighted fields and try again.'))
      .toHaveAttribute('role', 'alert')

    fireEvent.change(screen.getByRole('textbox', { name: 'Name' }), {
      target: { value: 'Alex Morgan' },
    })
    fireEvent.change(screen.getByRole('textbox', { name: 'Email' }), {
      target: { value: 'invalid-email' },
    })
    fireEvent.change(screen.getByRole('textbox', { name: 'Subject' }), {
      target: { value: 'Hiring workflow question' },
    })
    fireEvent.change(screen.getByRole('textbox', { name: 'Message' }), {
      target: { value: 'I would like to learn about the demo.' },
    })
    fireEvent.submit(form)
    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()

    fireEvent.change(screen.getByRole('textbox', { name: 'Email' }), {
      target: { value: 'alex@example.com' },
    })
    fireEvent.submit(form)

    expect(screen.getByRole('status')).toHaveTextContent(
      'This is a demo form, so your message was not sent or stored.',
    )
  })

  it('uses a responsive contact layout and clearly marks sample contact details', () => {
    window.history.pushState({}, '', '/contact')
    render(<App />)

    const formHeading = screen.getByRole('heading', { name: 'Send a message' })
    expect(formHeading.parentElement.parentElement).toHaveClass(
      'grid',
      'lg:grid-cols-[0.8fr_1.2fr]',
    )
    expect(screen.getByText('hello@hiretrack.example')).toBeInTheDocument()
    expect(screen.getByText(/fictional examples for this frontend demo/i)).toBeInTheDocument()
  })
})
