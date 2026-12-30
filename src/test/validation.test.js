import { describe, expect, it } from 'vitest'
import { isValidEmailAddress } from '../utils/validation.js'

describe('isValidEmailAddress', () => {
  it('accepts valid emails including surrounding whitespace', () => {
    expect(isValidEmailAddress('alex@hiretrack.dev')).toBe(true)
    expect(isValidEmailAddress('  jordan.lee@example.co.uk  ')).toBe(true)
  })

  it('rejects malformed email addresses', () => {
    expect(isValidEmailAddress('')).toBe(false)
    expect(isValidEmailAddress('missing-at.example.com')).toBe(false)
    expect(isValidEmailAddress('name@domain')).toBe(false)
    expect(isValidEmailAddress('name @domain.com')).toBe(false)
  })
})
