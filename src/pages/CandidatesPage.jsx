import { useState } from 'react'
import { ArrowLeft, CalendarDays, UsersRound } from 'lucide-react'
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
  TextInput,
} from '../components/ui/index.js'
import {
  applicationStages,
  applicationStageVariants,
  canScheduleInterview,
} from '../data/mockApplications.js'
import { interviewOutcomeLabels } from '../data/interviews.js'
import { useApplications } from '../hooks/useApplications.js'

function CandidatesPage() {
  const {
    applications,
    interviews,
    activity,
    scheduleInterview,
    updateApplicationStage,
  } = useApplications()
  const [search, setSearch] = useState('')
  const [stageFilter, setStageFilter] = useState('all')
  const [stageUpdateMessage, setStageUpdateMessage] = useState('')
  const [openInterviewApplicationId, setOpenInterviewApplicationId] = useState(null)
  const [minimumInterviewDate] = useState(() => {
    const currentDate = new Date()
    return [
      currentDate.getFullYear(),
      String(currentDate.getMonth() + 1).padStart(2, '0'),
      String(currentDate.getDate()).padStart(2, '0'),
    ].join('-')
  })
  const normalizedSearch = search.trim().toLowerCase()
  const filteredApplications = applications.filter((application) => {
    const matchesSearch = [application.candidate, application.role]
      .some((value) => value.toLowerCase().includes(normalizedSearch))

    return matchesSearch && (stageFilter === 'all' || application.stage === stageFilter)
  })
  const hasFilters = normalizedSearch.length > 0 || stageFilter !== 'all'

  function updateStage(applicationId, nextStage) {
    const application = applications.find(({ id }) => id === applicationId)
    updateApplicationStage(applicationId, nextStage)
    setStageUpdateMessage(`${application.candidate}'s stage updated to ${nextStage}.`)
  }

  function handleScheduleInterview(event, application) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    scheduleInterview({
      applicationId: application.id,
      date: formData.get('date'),
      time: formData.get('time'),
      interviewer: formData.get('interviewer').trim(),
    })
    setOpenInterviewApplicationId(null)
    setStageUpdateMessage(`Interview scheduled for ${application.candidate}.`)
  }

  function clearFilters() {
    setSearch('')
    setStageFilter('all')
  }

  return (
    <div className="grid gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Overline className="mb-2">CANDIDATE WORKSPACE · SAMPLE DATA</Overline>
          <PageHeading>Applications</PageHeading>
          <BodyText className="mt-2 text-secondary-700">
            Review applicants and keep each application moving through your hiring pipeline.
          </BodyText>
        </div>
        <Link className="text-link shrink-0" to="/dashboard">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to overview
        </Link>
      </header>

      <Card className="grid gap-4 p-4 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-end sm:p-5">
        <TextInput
          label="Search applications"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Candidate or job title"
          type="search"
          value={search}
        />
        <SelectInput
          label="Filter by stage"
          onChange={(event) => setStageFilter(event.target.value)}
          value={stageFilter}
        >
          <option value="all">All stages</option>
          {applicationStages.map((stage) => (
            <option key={stage} value={stage}>{stage}</option>
          ))}
        </SelectInput>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="m-0 text-sm text-muted" role="status">
          Showing {filteredApplications.length} of {applications.length} sample applications
        </p>
        {hasFilters && filteredApplications.length > 0 && (
          <Button onClick={clearFilters} size="sm" variant="outline">
            Clear filters
          </Button>
        )}
      </div>
      <p aria-live="polite" className="sr-only">{stageUpdateMessage}</p>

      {filteredApplications.length > 0 ? (
        <ul
          aria-label="Candidate applications"
          className="grid grid-cols-1 gap-4 lg:grid-cols-2"
        >
          {filteredApplications.map((application) => {
            const latestInterview = [...interviews]
              .reverse()
              .find(({ applicationId }) => applicationId === application.id)
            const applicationHistory = activity
              .filter(({ applicationId }) => applicationId === application.id)
              .reverse()
            const historyEntryCount = applicationHistory.length + 1

            return (
              <li key={application.id}>
                <Card as="article" className="grid gap-5 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Subheading as="h2" className="break-words">
                        {application.candidate}
                      </Subheading>
                      <BodyText className="mt-1 text-sm text-muted">
                        {application.role}
                      </BodyText>
                    </div>
                    <Badge variant={applicationStageVariants[application.stage]}>
                      {application.stage}
                    </Badge>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-border pt-4 sm:flex-row sm:items-end sm:justify-between">
                    <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                      <CalendarDays size={15} aria-hidden="true" />
                      Applied <time dateTime={application.appliedAt}>{application.appliedLabel}</time>
                    </span>
                    <SelectInput
                      className="sm:max-w-52"
                      label={`Application stage for ${application.candidate}`}
                      onChange={(event) => updateStage(application.id, event.target.value)}
                      value={application.stage}
                    >
                      {applicationStages.map((stage) => (
                        <option key={stage} value={stage}>{stage}</option>
                      ))}
                    </SelectInput>
                  </div>
                  {latestInterview && (
                    <p className="m-0 text-sm text-secondary-700">
                      Interview {latestInterview.status.toLowerCase()} for{' '}
                      <time dateTime={`${latestInterview.date}T${latestInterview.time}`}>
                        {latestInterview.date} at {latestInterview.time}
                      </time>
                      {' '}with {latestInterview.interviewer}.{' '}
                      {latestInterview.outcome && (
                        <>Outcome: {interviewOutcomeLabels[latestInterview.outcome]}.{' '}</>
                      )}
                      <Link className="text-link" to="/interviews">View calendar</Link>
                    </p>
                  )}
                  <details className="border-t border-border pt-3">
                    <summary className="cursor-pointer text-sm font-semibold text-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700">
                      Application history · this session ({historyEntryCount}{' '}
                      {historyEntryCount === 1 ? 'entry' : 'entries'})
                    </summary>
                    <ol
                      aria-label={`Application history for ${application.candidate}`}
                      className="mt-3 grid gap-3 border-l-2 border-primary-100 pl-4"
                    >
                      <li className="grid gap-1 text-sm">
                        <strong className="text-secondary-800">Application submitted</strong>
                        <time className="text-xs text-muted" dateTime={application.appliedAt}>
                          {application.appliedLabel}
                        </time>
                      </li>
                      {applicationHistory.map((event) => (
                        <li className="grid gap-1 text-sm" key={event.id}>
                          <strong className="text-secondary-800">
                            {event.type === 'stage-updated'
                              ? 'Stage changed'
                              : event.type === 'interview-scheduled'
                                ? 'Interview scheduled'
                                : event.type === 'interview-completed'
                                  ? 'Interview completed'
                                  : 'Interview cancelled'}
                          </strong>
                          <span className="text-secondary-700">
                            {event.type === 'stage-updated'
                              ? `${event.previousStage} → ${event.stage}`
                              : event.type === 'interview-completed'
                                ? `${interviewOutcomeLabels[event.outcome]} · ${event.notes || 'No notes'}`
                                : `${event.interviewer} · ${event.date} at ${event.time}`}
                          </span>
                          <time className="text-xs text-muted" dateTime={event.createdAt}>
                            {event.dateTimeLabel}
                          </time>
                        </li>
                      ))}
                    </ol>
                  </details>
                  {canScheduleInterview(application) && (
                    openInterviewApplicationId === application.id ? (
                      <form
                        aria-label={`Schedule interview for ${application.candidate}`}
                        className="grid gap-4 border-t border-border pt-4"
                        onSubmit={(event) => handleScheduleInterview(event, application)}
                      >
                        <div className="grid gap-4 sm:grid-cols-2">
                          <TextInput
                            label={`Interview date for ${application.candidate}`}
                            min={minimumInterviewDate}
                            name="date"
                            required
                            type="date"
                          />
                          <TextInput
                            label={`Interview time for ${application.candidate}`}
                            name="time"
                            required
                            type="time"
                          />
                        </div>
                        <TextInput
                          label={`Interviewer for ${application.candidate}`}
                          name="interviewer"
                          required
                        />
                        <div className="flex flex-wrap gap-2">
                          <Button size="sm" type="submit">Schedule interview</Button>
                          <Button
                            onClick={() => setOpenInterviewApplicationId(null)}
                            size="sm"
                            variant="outline"
                          >
                            Cancel
                          </Button>
                        </div>
                      </form>
                    ) : (
                      <Button
                        aria-label={`Schedule interview for ${application.candidate}`}
                        className="justify-self-start"
                        onClick={() => setOpenInterviewApplicationId(application.id)}
                        size="sm"
                        variant="outline"
                      >
                        Schedule interview
                      </Button>
                    )
                  )}
                </Card>
              </li>
            )
          })}
        </ul>
      ) : (
        <EmptyState
          action={
            <Button onClick={clearFilters} variant="outline">
              Clear search and filters
            </Button>
          }
          description="Try another candidate name, job title, or stage, or clear your filters to see all sample applications."
          icon={<UsersRound size={22} strokeWidth={1.7} />}
          title="No matching applications"
        />
      )}
    </div>
  )
}

export default CandidatesPage
