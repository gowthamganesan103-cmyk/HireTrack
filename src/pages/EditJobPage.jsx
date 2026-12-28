import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  Badge,
  BodyText,
  Button,
  Card,
  EmptyState,
  Overline,
  PageHeading,
} from '../components/ui/index.js'
import { jobStatusVariants } from '../data/mockJobs.js'
import JobForm from '../components/JobForm.jsx'
import { useApplications } from '../hooks/useApplications.js'

function EditJobPage() {
  const { jobId } = useParams()
  const { jobs, updateJob } = useApplications()
  const navigate = useNavigate()
  const job = jobs.find((currentJob) => currentJob.id === jobId)

  if (!job) {
    return (
      <EmptyState
        action={
          <Button as={Link} to="/jobs" variant="outline">
            Back to job listings
          </Button>
        }
        description="This job may have been removed or the address may be incorrect."
        title="Job not found"
      />
    )
  }

  function handleSave(values) {
    updateJob(job.id, values)
    navigate('/jobs')
  }

  return (
    <div className="grid gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Overline className="mb-2">JOBS WORKSPACE · SESSION DATA</Overline>
          <div className="flex flex-wrap items-center gap-3">
            <PageHeading>Edit job listing</PageHeading>
            <Badge variant={jobStatusVariants[job.status]}>{job.status}</Badge>
          </div>
          <BodyText className="mt-2 text-secondary-700">
            Update {job.title}. Existing applications will remain attached to this job.
          </BodyText>
        </div>
        <Link className="text-link shrink-0" to="/jobs">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to job listings
        </Link>
      </header>

      <Card as="section" className="max-w-3xl p-5 sm:p-7">
        <JobForm
          key={job.id}
          job={job}
          onSubmit={handleSave}
          submitLabel="Save changes"
        />
      </Card>
    </div>
  )
}

export default EditJobPage
