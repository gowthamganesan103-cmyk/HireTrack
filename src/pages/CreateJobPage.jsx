import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import {
  BodyText,
  Card,
  Overline,
  PageHeading,
} from '../components/ui/index.js'
import JobForm from '../components/JobForm.jsx'
import { useApplications } from '../hooks/useApplications.js'

function CreateJobPage() {
  const { createJob } = useApplications()
  const navigate = useNavigate()

  function handleCreateJob(values) {
    createJob(values)
    navigate('/jobs')
  }

  return (
    <div className="grid gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Overline className="mb-2">JOBS WORKSPACE · SESSION DATA</Overline>
          <PageHeading>Create a job listing</PageHeading>
          <BodyText className="mt-2 text-secondary-700">
            Add a role to the Northstar Studio workspace. This demo keeps new listings in memory for this session.
          </BodyText>
        </div>
        <Link className="text-link shrink-0" to="/jobs">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to job listings
        </Link>
      </header>

      <Card as="section" className="max-w-3xl p-5 sm:p-7">
        <JobForm onSubmit={handleCreateJob} submitLabel="Create job listing" />
      </Card>
    </div>
  )
}

export default CreateJobPage
