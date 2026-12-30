import { afterEach, describe, expect, it } from 'vitest'
import {
  clearAuthSession,
  getStoredToken,
  getStoredUser,
  hasRole,
  saveAuthSession,
} from '../utils/auth.js'

describe('auth session helpers', () => {
  afterEach(() => {
    clearAuthSession()
  })

  it('stores and retrieves token and user profile', () => {
    saveAuthSession('jwt-123', { id: 1, email: 'alex@hiretrack.dev', role: 'RECRUITER' })

    expect(getStoredToken()).toBe('jwt-123')
    expect(getStoredUser()).toEqual({ id: 1, email: 'alex@hiretrack.dev', role: 'RECRUITER' })
  })

  it('clears session keys cleanly', () => {
    saveAuthSession('jwt-123', { role: 'ADMIN' })
    clearAuthSession()

    expect(getStoredToken()).toBeNull()
    expect(getStoredUser()).toBeNull()
  })

  it('handles malformed user JSON gracefully', () => {
    window.localStorage.setItem('hiretrack_user', '{not-json')
    expect(getStoredUser()).toBeNull()
  })

  it('checks user roles safely', () => {
    expect(hasRole({ role: 'RECRUITER' }, ['ADMIN', 'RECRUITER'])).toBe(true)
    expect(hasRole({ role: 'CANDIDATE' }, ['ADMIN', 'RECRUITER'])).toBe(false)
    expect(hasRole(null, ['ADMIN'])).toBe(false)
    expect(hasRole({ role: 'ADMIN' }, [])).toBe(false)
  })
})
