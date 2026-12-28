const applicationStages = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected']

const applicationStageVariants = {
  Applied: 'neutral',
  Screening: 'primary',
  Interview: 'warning',
  Offer: 'success',
  Hired: 'success',
  Rejected: 'danger',
}

const schedulableStages = ['Applied', 'Screening', 'Interview']

function canScheduleInterview(application) {
  return schedulableStages.includes(application.stage)
}

const mockApplications = [
  {
    id: 'application-001',
    jobId: 'job-001',
    candidate: 'Jordan Lee',
    role: 'Product Designer',
    appliedAt: '2026-12-21',
    appliedLabel: 'Dec 21, 2026',
    stage: 'Interview',
  },
  {
    id: 'application-002',
    jobId: 'job-002',
    candidate: 'Sam Rivera',
    role: 'Senior Software Engineer',
    appliedAt: '2026-12-20',
    appliedLabel: 'Dec 20, 2026',
    stage: 'Screening',
  },
  {
    id: 'application-003',
    jobId: 'job-003',
    candidate: 'Taylor Kim',
    role: 'Growth Marketing Lead',
    appliedAt: '2026-12-19',
    appliedLabel: 'Dec 19, 2026',
    stage: 'Offer',
  },
  {
    id: 'application-004',
    jobId: 'job-005',
    candidate: 'Avery Chen',
    role: 'UX Researcher',
    appliedAt: '2026-12-18',
    appliedLabel: 'Dec 18, 2026',
    stage: 'Applied',
  },
  {
    id: 'application-005',
    jobId: 'job-004',
    candidate: 'Morgan Patel',
    role: 'Customer Success Manager',
    appliedAt: '2026-12-17',
    appliedLabel: 'Dec 17, 2026',
    stage: 'Screening',
  },
  {
    id: 'application-006',
    jobId: 'job-006',
    candidate: 'Casey Brooks',
    role: 'Data Analyst',
    appliedAt: '2026-12-16',
    appliedLabel: 'Dec 16, 2026',
    stage: 'Rejected',
  },
]

export {
  applicationStages,
  applicationStageVariants,
  canScheduleInterview,
  mockApplications,
}
