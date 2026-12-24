import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('HireTrack mock authentication forms', () => {
  it('validates login fields and only shows demo feedback for valid input', () => {
    window.history.pushState({}, '', '/login')
    render(<App />)

    const email = screen.getByRole('textbox', { name: 'Work email' })
    const password = screen.getByLabelText(/^Password/)
    const submit = screen.getByRole('button', { name: 'Sign in to demo' })

    fireEvent.click(submit)

    expect(screen.getByText('Enter your work email address.')).toBeInTheDocument()
    expect(screen.getByText('Enter your password.')).toBeInTheDocument()
    expect(email).toHaveAttribute('aria-invalid', 'true')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    fireEvent.change(email, { target: { value: 'invalid-email' } })
    fireEvent.change(password, { target: { value: 'demo-password' } })
    fireEvent.click(submit)

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    fireEvent.change(email, { target: { value: 'alex@example.com' } })
    fireEvent.click(submit)

    expect(screen.getByRole('status')).toHaveTextContent(
      'No account was created and no credentials were sent or saved.',
    )
  })

  it('toggles password visibility with an accessible button', () => {
    window.history.pushState({}, '', '/login')
    render(<App />)

    const password = screen.getByLabelText(/^Password/)
    const showButton = screen.getByRole('button', { name: 'Show password' })

    expect(password).toHaveAttribute('type', 'password')
    expect(showButton).toHaveAttribute('aria-controls', password.id)

    fireEvent.click(showButton)

    expect(password).toHaveAttribute('type', 'text')
    expect(screen.getByRole('button', { name: 'Hide password' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Hide password' }))
    expect(password).toHaveAttribute('type', 'password')
  })

  it('validates registration details and confirms passwords before demo feedback', () => {
    window.history.pushState({}, '', '/register')
    render(<App />)

    const name = screen.getByRole('textbox', { name: 'Full name' })
    const email = screen.getByRole('textbox', { name: 'Work email' })
    const password = screen.getByLabelText(/^Password/)
    const confirmPassword = screen.getByLabelText(/^Confirm password/)
    const submit = screen.getByRole('button', { name: 'Create demo account' })

    fireEvent.click(submit)
    expect(screen.getByText('Enter your full name.')).toBeInTheDocument()
    expect(screen.getByText('Confirm your password.')).toBeInTheDocument()

    fireEvent.change(name, { target: { value: 'Alex Morgan' } })
    fireEvent.change(email, { target: { value: 'alex@example.com' } })
    fireEvent.change(password, { target: { value: 'short' } })
    fireEvent.change(confirmPassword, { target: { value: 'different' } })
    fireEvent.click(submit)

    expect(screen.getByText('Use at least 8 characters.')).toBeInTheDocument()
    expect(screen.getByText('Passwords do not match.')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    fireEvent.change(password, { target: { value: 'demo-password' } })
    fireEvent.change(confirmPassword, { target: { value: 'demo-password' } })
    fireEvent.click(submit)

    expect(screen.getByRole('status')).toHaveTextContent(
      'No account was created and no credentials were sent or saved.',
    )
  })

  it('navigates between login and registration forms', () => {
    window.history.pushState({}, '', '/login')
    render(<App />)

    fireEvent.click(screen.getByRole('link', { name: 'Create an account' }))
    expect(screen.getByRole('heading', { name: 'Create your workspace' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Log in' }))
    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument()
  })
})
