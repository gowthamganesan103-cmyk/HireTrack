import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ApplicationProvider } from '../context/ApplicationProvider.jsx'
import { useApplications } from '../hooks/useApplications.js'

function InterviewOutcomeHarness({ outcome }) {
  const { applications, interviews, scheduleInterview, completeInterview } = useApplications()
  const application = applications.find(({ candidate }) => candidate === 'Jordan Lee')
  const interview = interviews.find(({ applicationId }) => applicationId === application.id)

  return (
    <section>
      <p>Application stage: {application.stage}</p>
      <button
        onClick={() => scheduleInterview({
          applicationId: application.id,
          date: '2027-01-12',
          time: '10:30',
          interviewer: 'Alex Morgan',
        })}
      >
        Schedule interview
      </button>
      {interview && (
        <>
          <p>Interview status: {interview.status}</p>
          <button
            onClick={() => completeInterview(interview.id, { outcome, notes: '' })}
          >
            Complete interview
          </button>
        </>
      )}
    </section>
  )
}

describe('ApplicationProvider interview outcomes', () => {
  it.each([
    ['continue', 'Interview'],
    ['reject', 'Rejected'],
  ])('maps the "%s" outcome to the %s application stage', (outcome, expectedStage) => {
    render(
      <ApplicationProvider>
        <InterviewOutcomeHarness outcome={outcome} />
      </ApplicationProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Schedule interview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Complete interview' }))

    expect(screen.getByText(`Application stage: ${expectedStage}`)).toBeInTheDocument()
    expect(screen.getByText('Interview status: Completed')).toBeInTheDocument()
  })
})
