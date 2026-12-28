import { useRef, useState } from 'react'
import { canScheduleInterview, mockApplications } from '../data/mockApplications.js'
import { interviewOutcomeStages } from '../data/interviews.js'
import { jobStatusVariants, mockJobs } from '../data/mockJobs.js'
import { ApplicationContext } from './applicationContext.js'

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

  function createJob({ title, department, location, employmentType, status }) {
    const jobFields = { title, department, location, employmentType }
    for (const [field, value] of Object.entries(jobFields)) {
      if (typeof value !== 'string' || !value.trim()) {
        throw new Error(`Cannot create a job with an empty ${field}.`)
      }
    }
    if (!Object.prototype.hasOwnProperty.call(jobStatusVariants, status)) {
      throw new Error(`Cannot create a job with unknown status: ${status}`)
    }

    const now = new Date()
    const titleWords = title.trim().split(/\s+/)
    const initials = titleWords.length > 1
      ? `${titleWords[0][0]}${titleWords[titleWords.length - 1][0]}`.toUpperCase()
      : title.trim().slice(0, 2).toUpperCase()
    const job = {
      id: `job-${String(nextJobNumber.current).padStart(3, '0')}`,
      initials,
      title: title.trim(),
      company: mockJobs[0].company,
      department: department.trim(),
      location: location.trim(),
      employmentType: employmentType.trim(),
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
