import { useState } from 'react'
import { ArrowLeft, BriefcaseBusiness } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import {
  BodyText,
  Button,
  Card,
  Overline,
  PageHeading,
  SelectInput,
  TextInput,
} from '../components/ui/index.js'
import { useApplications } from '../hooks/useApplications.js'

const employmentTypes = ['Full-time', 'Part-time', 'Contract', 'Temporary', 'Internship']
const jobStatuses = ['Draft', 'Active']

const initialValues = {
  title: '',
  department: '',
  location: '',
  employmentType: 'Full-time',
  status: 'Draft',
}

function validateJob(values) {
  const errors = {}
  if (!values.title.trim()) errors.title = 'Enter a job title.'
  if (!values.department.trim()) errors.department = 'Enter a department.'
  if (!values.location.trim()) errors.location = 'Enter a location.'
  return errors
}

function CreateJobPage() {
  const { createJob } = useApplications()
  const navigate = useNavigate()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const nextErrors = { ...current }
      delete nextErrors[name]
      return nextErrors
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateJob(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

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
        <form aria-label="Create a job listing" className="grid gap-5" noValidate onSubmit={handleSubmit}>
          <TextInput
            error={errors.title}
            label="Job title"
            name="title"
            onChange={handleChange}
            required
            value={values.title}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextInput
              error={errors.department}
              label="Department"
              name="department"
              onChange={handleChange}
              required
              value={values.department}
            />
            <TextInput
              error={errors.location}
              label="Location"
              name="location"
              onChange={handleChange}
              required
              value={values.location}
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectInput
              label="Employment type"
              name="employmentType"
              onChange={handleChange}
              value={values.employmentType}
            >
              {employmentTypes.map((employmentType) => (
                <option key={employmentType} value={employmentType}>{employmentType}</option>
              ))}
            </SelectInput>
            <SelectInput
              label="Listing status"
              name="status"
              onChange={handleChange}
              value={values.status}
            >
              {jobStatuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </SelectInput>
          </div>
          <p className="m-0 flex items-start gap-2 text-sm text-muted">
            <BriefcaseBusiness className="mt-0.5 shrink-0" size={16} aria-hidden="true" />
            New listings are session-only and are not published to an external job board.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button type="submit">Create job listing</Button>
            <Button as={Link} to="/jobs" variant="outline">Cancel</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default CreateJobPage
