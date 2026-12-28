import { useState } from 'react'
import { canScheduleInterview, mockApplications } from '../data/mockApplications.js'
import { ApplicationContext } from './applicationContext.js'

function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState(mockApplications)
  const [interviews, setInterviews] = useState([])

  function updateApplicationStage(applicationId, nextStage) {
    setApplications((currentApplications) =>
      currentApplications.map((application) =>
        application.id === applicationId
          ? { ...application, stage: nextStage }
          : application,
      ),
    )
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
      },
    ])
    updateApplicationStage(applicationId, 'Interview')
  }

  return (
    <ApplicationContext.Provider
      value={{ applications, interviews, updateApplicationStage, scheduleInterview }}
    >
      {children}
    </ApplicationContext.Provider>
  )
}

export { ApplicationProvider }
