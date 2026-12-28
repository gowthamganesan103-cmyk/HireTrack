import { useRef, useState } from 'react'
import { canScheduleInterview, mockApplications } from '../data/mockApplications.js'
import { interviewOutcomeStages } from '../data/interviews.js'
import { jobStatusVariants, mockJobs } from '../data/mockJobs.js'
import { ApplicationContext } from './applicationContext.js'

function validateJobFields({ title, department, location, employmentType }) {
  const fields = { title, department, location, employmentType }
  for (const [field, value] of Object.entries(fields)) {
    if (typeof value !== 'string' || !value.trim()) {
      throw new Error(`Cannot save a job with an empty ${field}.`)
    }
  }

  return Object.fromEntries(
    Object.entries(fields).map(([field, value]) => [field, value.trim()]),
  )
}

function getJobInitials(title) {
  const titleWords = title.split(/\s+/)
  return titleWords.length > 1
    ? `${titleWords[0][0]}${titleWords[titleWords.length - 1][0]}`.toUpperCase()
    : title.slice(0, 2).toUpperCase()
}

function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState(mockApplications)
  const [jobs, setJobs] = useState(mockJobs)
  const [interviews, setInterviews] = useState([])
  const [activity, setActivity] = useState([])
  const nextJobNumber = useRef(mockJobs.length + 1)

  function recordActivity(event) {
    const now = new Date()
    const timeLabel = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    }).format(now)
    const dateTimeLabel = new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(now)

    setActivity((currentActivity) => [
      {
        ...event,
        id: `activity-${currentActivity.length + 1}`,
        createdAt: now.toISOString(),
        timeLabel,
        dateTimeLabel,
      },
      ...currentActivity,
    ])
  }

  function updateApplicationStage(applicationId, nextStage) {
    const application = applications.find(({ id }) => id === applicationId)
    if (!application) {
      throw new Error(`Cannot update unknown application: ${applicationId}`)
    }
    if (application.stage === nextStage) {
      return
    }

    setApplications((currentApplications) =>
      currentApplications.map((application) =>
        application.id === applicationId
          ? { ...application, stage: nextStage }
          : application,
      ),
    )
    recordActivity({
      type: 'stage-updated',
      applicationId,
      candidate: application.candidate,
      role: application.role,
      previousStage: application.stage,
      stage: nextStage,
    })
  }

  function createJob(fields) {
    const jobFields = validateJobFields(fields)
    const { title, department, location, employmentType } = jobFields
    const { status } = fields
    if (!Object.prototype.hasOwnProperty.call(jobStatusVariants, status)) {
      throw new Error(`Cannot create a job with unknown status: ${status}`)
    }

    const now = new Date()
    const job = {
      id: `job-${String(nextJobNumber.current).padStart(3, '0')}`,
      initials: getJobInitials(title),
      title,
      company: mockJobs[0].company,
      department,
      location,
      employmentType,
      status,
      postedAt: [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0'),
      ].join('-'),
      postedLabel: new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(now),
      tone: 'violet',
    }

    nextJobNumber.current += 1
    setJobs((currentJobs) => [job, ...currentJobs])
  }

  function updateJob(jobId, fields) {
    const job = jobs.find((currentJob) => currentJob.id === jobId)
    if (!job) {
      throw new Error(`Cannot update unknown job: ${jobId}`)
    }
    const jobFields = validateJobFields(fields)

    setJobs((currentJobs) =>
      currentJobs.map((currentJob) =>
        currentJob.id === jobId
          ? { ...currentJob, ...jobFields, initials: getJobInitials(jobFields.title) }
          : currentJob,
      ),
    )
  }

  function updateJobStatus(jobId, nextStatus) {
    const job = jobs.find((currentJob) => currentJob.id === jobId)
    if (!job) {
      throw new Error(`Cannot change status for unknown job: ${jobId}`)
    }
    if (!Object.prototype.hasOwnProperty.call(jobStatusVariants, nextStatus)) {
      throw new Error(`Cannot set a job to unknown status: ${nextStatus}`)
    }

    const canClose = nextStatus === 'Closed' && job.status !== 'Closed'
    const canReopen = nextStatus === 'Active' && job.status === 'Closed'
    if (!canClose && !canReopen) {
      throw new Error(`Cannot change job status from ${job.status} to ${nextStatus}`)
    }

    setJobs((currentJobs) =>
      currentJobs.map((currentJob) =>
        currentJob.id === jobId
          ? { ...currentJob, status: nextStatus }
          : currentJob,
      ),
    )
  }

  function closeJob(jobId) {
    updateJobStatus(jobId, 'Closed')
  }

  function reopenJob(jobId) {
    updateJobStatus(jobId, 'Active')
  }

  function scheduleInterview({ applicationId, date, time, interviewer }) {
    const application = applications.find(({ id }) => id === applicationId)
    if (!application) {
      throw new Error(`Cannot schedule an interview for unknown application: ${applicationId}`)
    }
    if (!canScheduleInterview(application)) {
      throw new Error(`Cannot schedule an interview while the application is ${application.stage}`)
    }

    setInterviews((currentInterviews) => [
      ...currentInterviews,
      {
        id: `${applicationId}-interview-${currentInterviews.length + 1}`,
        applicationId,
        candidate: application.candidate,
        role: application.role,
        date,
        time,
        interviewer,
        status: 'Scheduled',
      },
    ])
    updateApplicationStage(applicationId, 'Interview')
    recordActivity({
      type: 'interview-scheduled',
      applicationId,
      candidate: application.candidate,
      role: application.role,
      date,
      time,
      interviewer,
    })
  }

  function completeInterview(interviewId, { outcome, notes }) {
    const interview = interviews.find(({ id }) => id === interviewId)
    if (!interview) {
      throw new Error(`Cannot complete unknown interview: ${interviewId}`)
    }
    if (interview.status !== 'Scheduled') {
      throw new Error(`Cannot complete an interview that is ${interview.status}`)
    }

    if (!Object.prototype.hasOwnProperty.call(interviewOutcomeStages, outcome)) {
      throw new Error(`Cannot complete an interview with unknown outcome: ${outcome}`)
    }
    const nextStage = interviewOutcomeStages[outcome]

    setInterviews((currentInterviews) =>
      currentInterviews.map((currentInterview) =>
        currentInterview.id === interviewId
          ? { ...currentInterview, status: 'Completed', outcome, notes }
          : currentInterview,
      ),
    )
    updateApplicationStage(interview.applicationId, nextStage)
    recordActivity({
      type: 'interview-completed',
      applicationId: interview.applicationId,
      candidate: interview.candidate,
      role: interview.role,
      date: interview.date,
      time: interview.time,
      interviewer: interview.interviewer,
      outcome,
      notes,
    })
  }

  function cancelInterview(interviewId) {
    const interview = interviews.find(({ id }) => id === interviewId)
    if (!interview) {
      throw new Error(`Cannot cancel unknown interview: ${interviewId}`)
    }
    if (interview.status !== 'Scheduled') {
      throw new Error(`Cannot cancel an interview that is ${interview.status}`)
    }

    setInterviews((currentInterviews) =>
      currentInterviews.map((currentInterview) =>
        currentInterview.id === interviewId
          ? { ...currentInterview, status: 'Cancelled' }
          : currentInterview,
      ),
    )
    recordActivity({
      type: 'interview-cancelled',
      applicationId: interview.applicationId,
      candidate: interview.candidate,
      role: interview.role,
      date: interview.date,
      time: interview.time,
      interviewer: interview.interviewer,
    })
  }

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        jobs,
        interviews,
        activity,
        createJob,
        updateJob,
        closeJob,
        reopenJob,
        updateApplicationStage,
        scheduleInterview,
        completeInterview,
        cancelInterview,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  )
}

export { ApplicationProvider }
