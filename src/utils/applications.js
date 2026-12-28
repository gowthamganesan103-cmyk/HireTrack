function countApplicationsForRole(role, applications) {
  return applications.filter((application) => application.role === role).length
}

export { countApplicationsForRole }
