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
  mockApplications,
} from '../data/mockApplications.js'

function CandidatesPage() {
  const [applications, setApplications] = useState(mockApplications)
  const [search, setSearch] = useState('')
  const [stageFilter, setStageFilter] = useState('all')
  const [stageUpdateMessage, setStageUpdateMessage] = useState('')
  const normalizedSearch = search.trim().toLowerCase()
  const filteredApplications = applications.filter((application) => {
    const matchesSearch = [application.candidate, application.role]
      .some((value) => value.toLowerCase().includes(normalizedSearch))

    return matchesSearch && (stageFilter === 'all' || application.stage === stageFilter)
  })
  const hasFilters = normalizedSearch.length > 0 || stageFilter !== 'all'

  function updateStage(applicationId, nextStage) {
    const application = applications.find(({ id }) => id === applicationId)
    setApplications((currentApplications) =>
      currentApplications.map((currentApplication) =>
        currentApplication.id === applicationId
          ? { ...currentApplication, stage: nextStage }
          : currentApplication,
      ),
    )
    setStageUpdateMessage(`${application.candidate}'s stage updated to ${nextStage}.`)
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
          {filteredApplications.map((application) => (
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
              </Card>
            </li>
          ))}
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
