import { describe, expect, it } from 'vitest'
import { getApiErrorMessage } from '../api/api.js'

describe('getApiErrorMessage', () => {
  it('prefers API response message when available', () => {
    const err = { response: { data: { message: '  Invalid credentials  ' } } }
    expect(getApiErrorMessage(err)).toBe('Invalid credentials')
  })

  it('returns friendly message on network errors', () => {
    expect(getApiErrorMessage({ code: 'ERR_NETWORK' })).toBe(
      'Unable to reach the HireTrack API server.',
    )
  })

  it('falls back when no detail is present', () => {
    expect(getApiErrorMessage({}, 'Custom fallback')).toBe('Custom fallback')
  })
})
