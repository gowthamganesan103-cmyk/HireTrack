import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { candidatesApi, interviewsApi, jobsApi, reportsApi } from '../api/api.js'

function ModulePage({ title }) {
  const [items, setItems] = useState([])
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')

    const load = async () => {
      try {
        if (title === 'Job listings') {
          const res = await jobsApi.list({ page: 0, size: 20 })
          if (active) setItems(res.data?.data?.content ?? [])
        } else if (title === 'Candidates') {
          const res = await candidatesApi.list({ page: 0, size: 20 })
          if (active) setItems(res.data?.data?.content ?? [])
        } else if (title === 'Interviews') {
          const res = await interviewsApi.list()
          if (active) setItems(res.data?.data ?? [])
        } else if (title === 'Reports') {
          const [pipelineRes, outcomesRes, jobsRes] = await Promise.all([
            reportsApi.pipeline(),
            reportsApi.outcomes(),
            reportsApi.jobs(),
          ])
          if (active) {
            setReport({
              pipeline: pipelineRes.data?.data ?? {},
              outcomes: outcomesRes.data?.data ?? {},
              jobs: jobsRes.data?.data ?? [],
            })
          }
        }
      } catch {
        if (active) setError('Unable to reach backend API (http://localhost:8080/api).')
      } finally {
        if (active) setLoading(false)
      }
    }

    load()
    return () => {
      active = false
    }
  }, [title])

  return (
    <section className="panel jobs-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">WORKSPACE</p>
          <h1>{title}</h1>
          <p>Live data from HireTrack Spring Boot API</p>
        </div>
        <Link className="text-link" to="/">
          <ArrowLeft size={15} aria-hidden="true" /> Back to overview
        </Link>
      </div>

      {loading && <p className="welcome-subtitle">Loading {title.toLowerCase()}...</p>}
      {!loading && error && <p className="welcome-subtitle">{error}</p>}

      {!loading && !error && title === 'Job listings' && (
        <div className="jobs-table-wrap">
          <table className="jobs-table">
            <thead>
              <tr>
                <th>POSITION</th>
                <th>DEPARTMENT</th>
                <th>LOCATION</th>
                <th>TYPE</th>
                <th>STATUS</th>
                <th>APPLICANTS</th>
              </tr>
            </thead>
            <tbody>
              {items.map((job) => (
                <tr key={job.id}>
                  <td><strong>{job.title}</strong></td>
                  <td>{job.department}</td>
                  <td>{job.location}</td>
                  <td>{job.employmentType}</td>
                  <td>
                    <span className={`status-pill ${job.status === 'ACTIVE' ? 'active-status' : 'review-status'}`}>
                      ● {job.status}
                    </span>
                  </td>
                  <td>{job.applicantCount ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && !error && title === 'Candidates' && (
        <div className="jobs-table-wrap">
          <table className="jobs-table">
            <thead>
              <tr>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>PHONE</th>
                <th>SKILLS</th>
                <th>EXPERIENCE</th>
              </tr>
            </thead>
            <tbody>
              {items.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.fullName}</strong></td>
                  <td>{c.email}</td>
                  <td>{c.phone || '—'}</td>
                  <td>{c.skills || '—'}</td>
                  <td>{c.experienceYears ?? 0} yrs</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && !error && title === 'Interviews' && (
        <div className="jobs-table-wrap">
          <table className="jobs-table">
            <thead>
              <tr>
                <th>CANDIDATE</th>
                <th>JOB</th>
                <th>DATE</th>
                <th>TIME</th>
                <th>TYPE</th>
                <th>INTERVIEWER</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.id}>
                  <td><strong>{i.candidateName}</strong></td>
                  <td>{i.jobTitle}</td>
                  <td>{i.interviewDate}</td>
                  <td>{i.interviewTime}</td>
                  <td>{i.interviewType}</td>
                  <td>{i.interviewerName}</td>
                  <td>
                    <span className={`status-pill ${i.status === 'SCHEDULED' ? 'active-status' : 'review-status'}`}>
                      ● {i.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && !error && title === 'Reports' && report && (
        <div style={{ display: 'grid', gap: '20px' }}>
          <div className="metric-grid">
            {Object.entries(report.outcomes).map(([key, value]) => (
              <article className="metric-card" key={key}>
                <div className="metric-heading"><span>{key.toUpperCase()}</span></div>
                <div className="metric-value">{value}</div>
              </article>
            ))}
          </div>
          <div className="jobs-table-wrap">
            <table className="jobs-table">
              <thead>
                <tr>
                  <th>JOB TITLE</th>
                  <th>DEPARTMENT</th>
                  <th>STATUS</th>
                  <th>APPLICANTS</th>
                </tr>
              </thead>
              <tbody>
                {report.jobs.map((row) => (
                  <tr key={row.jobId}>
                    <td><strong>{row.title}</strong></td>
                    <td>{row.department}</td>
                    <td>{row.status}</td>
                    <td>{row.applicantCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  )
}

export default ModulePage
