function countApplicationsForJob(job, applications) {
  return applications.filter((application) => application.jobId === job.id).length
}

export { countApplicationsForJob }
