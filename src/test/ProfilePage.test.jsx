import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../App.jsx'
import { clearAuthSession, getStoredUser } from '../utils/auth.js'

describe('ProfilePage', () => {
  afterEach(() => {
    clearAuthSession()
  })

  it('validates fields and persists valid profile changes locally', () => {
    window.history.pushState({}, '', '/profile')
    render(<App />)

    fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'A' } })
    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'bad-email' } })
    fireEvent.click(screen.getByRole('button', { name: 'Save profile' }))

    expect(screen.getByText('Full name must be at least 2 characters.')).toBeInTheDocument()
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Jordan Lee' } })
    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'JORDAN@HireTrack.dev' } })
    fireEvent.click(screen.getByRole('button', { name: 'Save profile' }))

    expect(screen.getByRole('status')).toHaveTextContent('Profile changes saved')
    expect(getStoredUser()).toMatchObject({
      fullName: 'Jordan Lee',
      email: 'jordan@hiretrack.dev',
    })
  })
})
