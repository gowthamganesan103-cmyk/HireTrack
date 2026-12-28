const interviewOutcomeOptions = [
  { value: 'advance', label: 'Advance to offer' },
  { value: 'continue', label: 'Continue interview process' },
  { value: 'reject', label: 'Reject candidate' },
]

const interviewOutcomeLabels = Object.fromEntries(
  interviewOutcomeOptions.map(({ value, label }) => [value, label]),
)

const interviewOutcomeStages = {
  advance: 'Offer',
  continue: 'Interview',
  reject: 'Rejected',
}

const interviewStatusVariants = {
  Scheduled: 'primary',
  Completed: 'success',
  Cancelled: 'neutral',
}

export {
  interviewOutcomeLabels,
  interviewOutcomeOptions,
  interviewOutcomeStages,
  interviewStatusVariants,
}
