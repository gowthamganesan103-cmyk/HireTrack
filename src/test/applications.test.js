import { describe, expect, it } from 'vitest'
import { countApplicationsForJob } from '../utils/applications.js'

describe('countApplicationsForJob', () => {
  it('counts only applications matching the job id', () => {
    const applications = [
      { id: 'app-1', jobId: 'job-001' },
      { id: 'app-2', jobId: 'job-002' },
      { id: 'app-3', jobId: 'job-001' },
    ]
    expect(countApplicationsForJob({ id: 'job-001' }, applications)).toBe(2)
    expect(countApplicationsForJob({ id: 'job-003' }, applications)).toBe(0)
  })
})
