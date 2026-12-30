import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hiretrack_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authApi = {
  login: (payload) => api.post('/auth/login', payload),
  register: (payload) => api.post('/auth/register', payload),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
}

export const dashboardApi = {
  getSummary: () => api.get('/dashboard'),
}

export const jobsApi = {
  list: (params) => api.get('/jobs', { params }),
  getById: (id) => api.get(`/jobs/${id}`),
  create: (payload) => api.post('/jobs', payload),
  update: (id, payload) => api.put(`/jobs/${id}`, payload),
  updateStatus: (id, status) => api.patch(`/jobs/${id}/status`, null, { params: { status } }),
  remove: (id) => api.delete(`/jobs/${id}`),
}

export const candidatesApi = {
  list: (params) => api.get('/candidates', { params }),
  getById: (id) => api.get(`/candidates/${id}`),
  create: (payload) => api.post('/candidates', payload),
  update: (id, payload) => api.put(`/candidates/${id}`, payload),
  remove: (id) => api.delete(`/candidates/${id}`),
  uploadResume: (id, file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post(`/candidates/${id}/resume`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
}

export const applicationsApi = {
  list: () => api.get('/applications'),
  byJob: (jobId) => api.get(`/applications/job/${jobId}`),
  byCandidate: (candidateId) => api.get(`/applications/candidate/${candidateId}`),
  apply: (payload) => api.post('/applications', payload),
  updateStatus: (id, payload) => api.patch(`/applications/${id}/status`, payload),
}

export const interviewsApi = {
  list: () => api.get('/interviews'),
  upcoming: () => api.get('/interviews/upcoming'),
  schedule: (payload) => api.post('/interviews', payload),
  update: (id, payload) => api.put(`/interviews/${id}`, payload),
  cancel: (id) => api.patch(`/interviews/${id}/cancel`),
  submitFeedback: (id, payload) => api.post(`/interviews/${id}/feedback`, payload),
}

export const reportsApi = {
  applications: () => api.get('/reports/applications'),
  jobs: () => api.get('/reports/jobs'),
  pipeline: () => api.get('/reports/pipeline'),
  interviews: () => api.get('/reports/interviews'),
  outcomes: () => api.get('/reports/outcomes'),
}

export default api
