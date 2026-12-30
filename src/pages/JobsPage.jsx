import { useState } from 'react'
import { ArrowLeft, MapPin, Plus, UsersRound } from 'lucide-react'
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
import { jobStatusVariants } from '../data/mockJobs.js'
import { useApplications } from '../hooks/useApplications.js'
import { countApplicationsForJob } from '../utils/applications.js'

const statusOptions = [
  { value: 'all', label: 'All statuses' },
  { value: 'Active', label: 'Active' },
  { value: 'In review', label: 'In review' },
  { value: 'Draft', label: 'Draft' },
  { value: 'Closed', label: 'Closed' },
]

function JobsPage() {
  const { applications, jobs, closeJob, reopenJob } = useApplications()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [jobActionMessage, setJobActionMessage] = useState('')
  const normalizedSearch = search.trim().toLowerCase()
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = [
      job.title,
      job.company,
      job.department,
      job.location,
      job.employmentType,
    ].some((value) => value.toLowerCase().includes(normalizedSearch))

    return matchesSearch && (status === 'all' || job.status === status)
  })
  const hasFilters = normalizedSearch.length > 0 || status !== 'all'

  function clearFilters() {
    setSearch('')
    setStatus('all')
  }

  function handleCloseJob(job) {
    closeJob(job.id)
    setJobActionMessage(`${job.title} closed. Existing applications remain attached.`)
  }

  function handleReopenJob(job) {
    reopenJob(job.id)
    setJobActionMessage(`${job.title} reopened as active.`)
  }

  return (
    <div className="grid gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Overline className="mb-2">JOBS WORKSPACE · SESSION DATA</Overline>
          <PageHeading>Job listings</PageHeading>
          <BodyText className="mt-2 text-secondary-700">
            Search, filter, and create role listings in your workspace.
          </BodyText>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button as={Link} size="sm" to="/jobs/new">
            <Plus size={16} aria-hidden="true" />
            Create a job
          </Button>
          <Link className="text-link shrink-0" to="/dashboard">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to overview
          </Link>
        </div>
      </header>

      <Card className="grid gap-4 p-4 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-end sm:p-5">
        <TextInput
          label="Search jobs"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Title, department, or location"
          type="search"
          value={search}
        />
        <SelectInput
          label="Filter by status"
          onChange={(event) => setStatus(event.target.value)}
          value={status}
        >
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </SelectInput>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="m-0 text-sm text-muted" role="status">
          Showing {filteredJobs.length} of {jobs.length} job listings
        </p>
        {hasFilters && filteredJobs.length > 0 && (
          <Button onClick={clearFilters} size="sm" variant="outline">
            Clear filters
          </Button>
        )}
      </div>
      <p aria-live="polite" className="sr-only">{jobActionMessage}</p>

      {filteredJobs.length > 0 ? (
        <ul
          aria-label="Job listings"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {filteredJobs.map((job) => (
            <li key={job.id}>
              <JobCard
                applicantCount={countApplicationsForJob(job, applications)}
                job={job}
                onClose={handleCloseJob}
                onReopen={handleReopenJob}
              />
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
          description="Try a different title, department, or status, or clear your filters to see all sample jobs."
          title="No matching jobs"
        />
      )}
    </div>
  )
}

function JobCard({ job, applicantCount, onClose, onReopen }) {
  return (
    <Card as="article" className="flex h-full flex-col gap-5 p-5 transition-shadow hover:shadow-float">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Subheading as="h2" className="break-words">{job.title}</Subheading>
          <BodyText className="mt-1 text-sm text-muted">{job.company}</BodyText>
        </div>
        <Badge className="shrink-0" variant={jobStatusVariants[job.status]}>
          {job.status}
        </Badge>
      </div>

      <dl className="grid gap-3 border-y border-border py-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium text-muted">Department</dt>
          <dd className="m-0 mt-1 text-sm font-medium text-secondary-800">
            {job.department}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-muted">Location</dt>
          <dd className="m-0 mt-1 flex items-start gap-1.5 text-sm text-secondary-800">
            <MapPin className="mt-0.5 shrink-0 text-muted" size={14} aria-hidden="true" />
            {job.location}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-muted">Employment type</dt>
          <dd className="m-0 mt-1 text-sm text-secondary-800">{job.employmentType}</dd>
        </div>
      </dl>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <UsersRound size={14} aria-hidden="true" />
          {applicantCount} {applicantCount === 1 ? 'applicant' : 'applicants'}
        </span>
        <time dateTime={job.postedAt}>
          {job.status === 'Draft' ? 'Created' : 'Posted'} {job.postedLabel}
        </time>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-border pt-4">
        <Button
          aria-label={`View details for ${job.title} — ${job.department} — ${job.location}`}
          as={Link}
          size="sm"
          to={`/jobs/${job.id}`}
          variant="outline"
        >
          View details
        </Button>
        <Button
          aria-label={`Edit ${job.title} — ${job.department} — ${job.location}`}
          as={Link}
          size="sm"
          to={`/jobs/${job.id}/edit`}
          variant="outline"
        >
          Edit
        </Button>
        {job.status === 'Closed' ? (
          <Button
            aria-label={`Reopen ${job.title} — ${job.department} — ${job.location}`}
            onClick={() => onReopen(job)}
            size="sm"
            variant="outline"
          >
            Reopen job
          </Button>
        ) : (
          <Button
            aria-label={`Close ${job.title} — ${job.department} — ${job.location}`}
            onClick={() => onClose(job)}
            size="sm"
            variant="outline"
          >
            Close job
          </Button>
        )}
      </div>
    </Card>
  )
}

export default JobsPage
