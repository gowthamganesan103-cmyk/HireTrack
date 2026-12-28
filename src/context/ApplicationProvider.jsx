import { useState } from 'react'
import { canScheduleInterview, mockApplications } from '../data/mockApplications.js'
import { interviewOutcomeStages } from '../data/interviews.js'
import { ApplicationContext } from './applicationContext.js'

function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState(mockApplications)
  const [interviews, setInterviews] = useState([])
  const [activity, setActivity] = useState([])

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
        interviews,
        activity,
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
