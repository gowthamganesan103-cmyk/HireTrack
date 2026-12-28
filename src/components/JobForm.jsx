import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, SelectInput, TextInput } from './ui/index.js'

const employmentTypes = ['Full-time', 'Part-time', 'Contract', 'Temporary', 'Internship']
const jobStatuses = ['Draft', 'Active']

function getInitialValues(job) {
  return {
    title: job?.title ?? '',
    department: job?.department ?? '',
    location: job?.location ?? '',
    employmentType: job?.employmentType ?? 'Full-time',
    status: job?.status ?? 'Draft',
  }
}

function validateJob(values) {
  const errors = {}
  if (!values.title.trim()) errors.title = 'Enter a job title.'
  if (!values.department.trim()) errors.department = 'Enter a department.'
  if (!values.location.trim()) errors.location = 'Enter a location.'
  return errors
}

function JobForm({ job, onSubmit, submitLabel }) {
  const [values, setValues] = useState(() => getInitialValues(job))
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

    onSubmit({
      ...values,
      title: values.title.trim(),
      department: values.department.trim(),
      location: values.location.trim(),
      employmentType: values.employmentType.trim(),
    })
  }

  return (
    <form
      aria-label={job ? 'Edit a job listing' : 'Create a job listing'}
      className="grid gap-5"
      noValidate
      onSubmit={handleSubmit}
    >
      <TextInput
        error={errors.title}
        label="Job title"
        name="title"
        onChange={handleChange}
        required
        value={values.title}
      />
      <div className={`grid gap-5 ${job ? '' : 'sm:grid-cols-2'}`}>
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
        {!job && (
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
        )}
      </div>
      {!job && (
        <p className="m-0 text-sm text-muted">
          New listings are session-only and are not published to an external job board.
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button type="submit">{submitLabel}</Button>
        <Button as={Link} to="/jobs" variant="outline">Cancel</Button>
      </div>
    </form>
  )
}

export default JobForm
