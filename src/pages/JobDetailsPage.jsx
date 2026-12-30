import { ArrowLeft, BriefcaseBusiness, CalendarDays, MapPin, Pencil, UsersRound } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import {
  Badge,
  BodyText,
  Button,
  Caption,
  Card,
  EmptyState,
  Overline,
  PageHeading,
  Subheading,
} from '../components/ui/index.js'
import { jobStatusVariants } from '../data/mockJobs.js'
import { useApplications } from '../hooks/useApplications.js'
import { countApplicationsForJob } from '../utils/applications.js'

function JobDetailsPage() {
  const { jobId } = useParams()
  const { applications, jobs, closeJob, reopenJob } = useApplications()
  const job = jobs.find((item) => item.id === jobId)

  if (!job) {
    return (
      <EmptyState
        action={
          <Button as={Link} to="/jobs" variant="outline">
            Back to job listings
          </Button>
        }
        description="The requested job listing could not be found in this workspace."
        title="Job listing not found"
      />
    )
  }

  const applicantCount = countApplicationsForJob(job, applications)
  const jobApplications = applications.filter((application) => application.jobId === job.id)

  return (
    <div className="grid gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Overline className="mb-2">{job.company.toUpperCase()} · JOB DETAILS</Overline>
          <div className="flex flex-wrap items-center gap-3">
            <PageHeading>{job.title}</PageHeading>
            <Badge variant={jobStatusVariants[job.status]}>{job.status}</Badge>
          </div>
          <BodyText className="mt-2 text-secondary-700">
            {job.department} · {job.location}
          </BodyText>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button as={Link} size="sm" to={`/jobs/${job.id}/edit`}>
            <Pencil size={15} aria-hidden="true" />
            Edit job
          </Button>
          {job.status === 'Closed' ? (
            <Button onClick={() => reopenJob(job.id)} size="sm" variant="outline">
              Reopen job
            </Button>
          ) : (
            <Button onClick={() => closeJob(job.id)} size="sm" variant="outline">
              Close job
            </Button>
          )}
          <Link className="text-link shrink-0" to="/jobs">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to jobs
          </Link>
        </div>
      </header>

      <Card className="p-6">
        <Subheading as="h2">Role summary</Subheading>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <BriefcaseBusiness size={14} aria-hidden="true" />
              Department
            </dt>
            <dd className="m-0 mt-1 text-sm font-semibold text-secondary-800">{job.department}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <MapPin size={14} aria-hidden="true" />
              Location
            </dt>
            <dd className="m-0 mt-1 text-sm font-semibold text-secondary-800">{job.location}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <CalendarDays size={14} aria-hidden="true" />
              Employment type
            </dt>
            <dd className="m-0 mt-1 text-sm font-semibold text-secondary-800">{job.employmentType}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <UsersRound size={14} aria-hidden="true" />
              Applicants
            </dt>
            <dd className="m-0 mt-1 text-sm font-semibold text-secondary-800">
              {applicantCount} {applicantCount === 1 ? 'applicant' : 'applicants'}
            </dd>
          </div>
        </dl>
      </Card>

      <Card as="section" aria-labelledby="job-applicants-heading" className="panel">
        <div className="panel-heading">
          <div>
            <Subheading as="h2" id="job-applicants-heading">Applicants for this role</Subheading>
            <Caption as="p">Candidates currently linked to {job.title}</Caption>
          </div>
          <Link className="text-link" to="/candidates">Manage candidates</Link>
        </div>

        {jobApplications.length > 0 ? (
          <div className="jobs-table-wrap">
            <table aria-label={`Applicants for ${job.title}`} className="jobs-table">
              <thead>
                <tr>
                  <th scope="col">CANDIDATE</th>
                  <th scope="col">EMAIL</th>
                  <th scope="col">STAGE</th>
                </tr>
              </thead>
              <tbody>
                {jobApplications.map((application) => (
                  <tr key={application.id}>
                    <td><strong>{application.candidateName}</strong></td>
                    <td>{application.email || '—'}</td>
                    <td><Badge variant="neutral">{application.stage}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            description="No candidates have applied to this role in the current workspace yet."
            title="No applicants yet"
          />
        )}
      </Card>
    </div>
  )
}

export default JobDetailsPage
