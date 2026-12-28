import { ArrowLeft, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  BodyText,
  Button,
  Card,
  EmptyState,
  Overline,
  PageHeading,
  Subheading,
} from '../components/ui/index.js'
import { useApplications } from '../hooks/useApplications.js'

function InterviewsPage() {
  const { interviews } = useApplications()
  const sortedInterviews = [...interviews].sort((first, second) =>
    `${first.date}T${first.time}`.localeCompare(`${second.date}T${second.time}`),
  )

  return (
    <div className="grid gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Overline className="mb-2">INTERVIEW WORKSPACE · SESSION DATA</Overline>
          <PageHeading>Interviews</PageHeading>
          <BodyText className="mt-2 text-secondary-700">
            Review interviews scheduled from your candidate applications.
          </BodyText>
        </div>
        <Link className="text-link shrink-0" to="/dashboard">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to overview
        </Link>
      </header>

      <p aria-live="polite" className="m-0 text-sm text-muted" role="status">
        {sortedInterviews.length} scheduled {sortedInterviews.length === 1 ? 'interview' : 'interviews'}
      </p>

      {sortedInterviews.length > 0 ? (
        <ul aria-label="Scheduled interviews" className="grid gap-4 sm:grid-cols-2">
          {sortedInterviews.map((interview) => (
            <li key={interview.id}>
              <Card as="article" className="grid gap-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Subheading as="h2">{interview.candidate}</Subheading>
                    <BodyText className="mt-1 text-sm text-muted">{interview.role}</BodyText>
                  </div>
                  <CalendarDays className="shrink-0 text-primary-700" size={19} aria-hidden="true" />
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
