import { useState } from 'react'
import { ArrowLeft, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Badge,
  BodyText,
  Button,
  Card,
  EmptyState,
  Overline,
  PageHeading,
  SelectInput,
  Subheading,
  Textarea,
} from '../components/ui/index.js'
import {
  interviewOutcomeLabels,
  interviewOutcomeOptions,
  interviewStatusVariants,
} from '../data/interviews.js'
import { useApplications } from '../hooks/useApplications.js'

function InterviewsPage() {
  const { interviews, completeInterview, cancelInterview } = useApplications()
  const [openOutcomeFormId, setOpenOutcomeFormId] = useState(null)
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const sortedInterviews = [...interviews].sort((first, second) =>
    `${first.date}T${first.time}`.localeCompare(`${second.date}T${second.time}`),
  )

  function handleCompleteInterview(event, interview) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const outcome = formData.get('outcome')
    completeInterview(interview.id, {
      outcome,
      notes: formData.get('notes').trim(),
    })
    setOpenOutcomeFormId(null)
    setFeedbackMessage(`${interview.candidate}'s interview completed: ${interviewOutcomeLabels[outcome]}.`)
  }

  function handleCancelInterview(interview) {
    cancelInterview(interview.id)
    setFeedbackMessage(`${interview.candidate}'s interview was cancelled.`)
  }

  return (
    <div className="grid gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Overline className="mb-2">INTERVIEW WORKSPACE · SESSION DATA</Overline>
          <PageHeading>Interviews</PageHeading>
          <BodyText className="mt-2 text-secondary-700">
            Review, complete, or cancel interviews scheduled from candidate applications.
          </BodyText>
        </div>
        <Link className="text-link shrink-0" to="/dashboard">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to overview
        </Link>
      </header>

      <p aria-live="polite" className="m-0 text-sm text-muted" role="status">
        {sortedInterviews.length} {sortedInterviews.length === 1 ? 'interview' : 'interviews'} in this session
      </p>
      <p aria-live="polite" className="sr-only">{feedbackMessage}</p>

      {sortedInterviews.length > 0 ? (
        <ul aria-label="Interviews" className="grid gap-4 sm:grid-cols-2">
          {sortedInterviews.map((interview) => (
            <li key={interview.id}>
              <Card as="article" className="grid gap-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Subheading as="h2">{interview.candidate}</Subheading>
                    <BodyText className="mt-1 text-sm text-muted">{interview.role}</BodyText>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Badge variant={interviewStatusVariants[interview.status]}>
                      {interview.status}
                    </Badge>
                    <CalendarDays className="text-primary-700" size={19} aria-hidden="true" />
                  </div>
                </div>
                <dl className="grid gap-3 border-t border-border pt-4">
                  <div>
                    <dt className="text-xs font-medium text-muted">Date and time</dt>
                    <dd className="m-0 mt-1 text-sm text-secondary-800">
                      <time dateTime={`${interview.date}T${interview.time}`}>
                        {interview.date} at {interview.time}
                      </time>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-muted">Interviewer</dt>
                    <dd className="m-0 mt-1 text-sm text-secondary-800">{interview.interviewer}</dd>
                  </div>
                </dl>
                {interview.status === 'Completed' && (
                  <div className="grid gap-2 border-t border-border pt-4">
                    <p className="m-0 text-sm">
                      <strong>Outcome:</strong> {interviewOutcomeLabels[interview.outcome]}
                    </p>
                    {interview.notes && (
                      <p className="m-0 text-sm text-secondary-700">
                        <strong>Notes:</strong> {interview.notes}
                      </p>
                    )}
                  </div>
                )}
                {interview.status === 'Scheduled' && (
                  openOutcomeFormId === interview.id ? (
                    <form
                      aria-label={`Record outcome for ${interview.candidate}`}
                      className="grid gap-4 border-t border-border pt-4"
                      onSubmit={(event) => handleCompleteInterview(event, interview)}
                    >
                      <SelectInput
                        label={`Interview outcome for ${interview.candidate}`}
                        name="outcome"
                        required
                        defaultValue=""
                      >
                        <option disabled value="">Choose an outcome</option>
                        {interviewOutcomeOptions.map(({ value, label }) => (
                          <option key={value} value={value}>{label}</option>
                        ))}
                      </SelectInput>
                      <Textarea
                        label={`Interview notes for ${interview.candidate}`}
                        name="notes"
                        rows={3}
                      />
                      <div className="flex flex-wrap gap-2">
                        <Button size="sm" type="submit">Save outcome</Button>
                        <Button
                          onClick={() => setOpenOutcomeFormId(null)}
                          size="sm"
                          variant="outline"
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      <Button
                        onClick={() => setOpenOutcomeFormId(interview.id)}
                        size="sm"
                        variant="outline"
                      >
                        Record outcome for {interview.candidate}
                      </Button>
                      <Button
                        aria-label={`Cancel interview for ${interview.candidate}`}
                        onClick={() => handleCancelInterview(interview)}
                        size="sm"
                        variant="outline"
                      >
                        Cancel interview
                      </Button>
                    </div>
                  )
                )}
              </Card>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          action={
            <Button as={Link} to="/candidates" variant="outline">
              Review applications
            </Button>
          }
          description="Schedule an interview from an eligible candidate application to see it here."
          icon={<CalendarDays size={22} strokeWidth={1.7} />}
          title="No interviews scheduled"
        />
      )}
    </div>
  )
}

export default InterviewsPage
