import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  CircleUserRound,
  Plus,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { dashboardApi } from '../api/api.js'

const avatarColors = ['job-violet', 'job-blue', 'job-amber']
const markerColors = ['violet-marker', 'blue-marker', 'amber-marker']
const personColors = ['', 'blue-person', 'amber-person']

function getInitials(text = '') {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')
}

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatTime(timeStr) {
  if (!timeStr) return { time: '—', period: '' }
  const [hourStr, minStr] = timeStr.split(':')
  const hour = Number(hourStr)
  const period = hour >= 12 ? 'PM' : 'AM'
  const h12 = hour % 12 || 12
  return { time: `${String(h12).padStart(2, '0')}:${minStr}`, period }
}

function DashboardPage() {
  const [dashboard, setDashboard] = useState(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    let active = true
    dashboardApi
      .getSummary()
      .then((res) => {
        if (active && res?.data?.data) {
          setDashboard(res.data.data)
          setLive(true)
        }
      })
      .catch(() => {
        // Backend offline; keep graceful fallback UI
      })
    return () => {
      active = false
    }
  }, [])

  const totalActiveJobs = dashboard?.totalActiveJobs ?? 0
  const totalCandidates = dashboard?.totalCandidates ?? 0
  const scheduledInterviews = dashboard?.scheduledInterviews ?? 0
  const acceptedOffers = dashboard?.acceptedOffers ?? 0

  const metrics = [
    {
      label: 'Active jobs',
      value: String(totalActiveJobs),
      change: live ? 'Live' : 'Offline',
      direction: 'up',
      detail: 'from MySQL database',
      icon: BriefcaseBusiness,
      color: 'violet',
    },
    {
      label: 'Total candidates',
      value: String(totalCandidates),
      change: live ? 'Live' : 'Offline',
      direction: 'up',
      detail: 'from MySQL database',
      icon: UsersRound,
      color: 'blue',
    },
    {
      label: 'Interviews',
      value: String(scheduledInterviews),
      change: live ? 'Scheduled' : 'Offline',
      direction: 'up',
      detail: 'from MySQL database',
      icon: CalendarDays,
      color: 'amber',
    },
    {
      label: 'Offers accepted',
      value: String(acceptedOffers),
      change: live ? 'Hired' : 'Offline',
      direction: 'up',
      detail: 'from MySQL database',
      icon: CircleUserRound,
      color: 'green',
    },
  ]

  const pipeline = dashboard?.hiringPipeline ?? {}
  const applied = pipeline.APPLIED ?? 0
  const screening = pipeline.SCREENING ?? 0
  const interview = pipeline.INTERVIEW ?? 0
  const offer = (pipeline.OFFERED ?? 0) + (pipeline.HIRED ?? 0)
  const pipelineTotal = applied + screening + interview + offer
  const maxStage = Math.max(applied, screening, interview, offer, 1)

  const stages = [
    { name: 'Applied', count: String(applied), width: `${Math.round((applied / maxStage) * 100)}%`, color: 'stage-violet' },
    { name: 'Screening', count: String(screening), width: `${Math.round((screening / maxStage) * 100)}%`, color: 'stage-blue' },
    { name: 'Interview', count: String(interview), width: `${Math.round((interview / maxStage) * 100)}%`, color: 'stage-amber' },
    { name: 'Offer', count: String(offer), width: `${Math.round((offer / maxStage) * 100)}%`, color: 'stage-green' },
  ]

  const upcomingInterviews = dashboard?.upcomingInterviews ?? []
  const recentJobs = dashboard?.recentJobs ?? []

  return (
    <>
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()}</p>
          <h1>Good morning, Alex <span aria-hidden="true">✦</span></h1>
          <p className="welcome-subtitle">
            Here&apos;s what&apos;s happening with your hiring pipeline today.
          </p>
        </div>
        <Link className="primary-button" to="/jobs">
          <Plus size={17} aria-hidden="true" />
          Create a job
        </Link>
      </section>

      <section className="metric-grid" aria-label="Hiring overview metrics">
        {metrics.map(({ label, value, change, direction, detail, icon: Icon, color }) => (
          <article className="metric-card" key={label}>
            <div className="metric-heading">
              <span>{label}</span>
              <span className={`metric-icon ${color}`}>
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </div>
            <div className="metric-value">{value}</div>
            <div className="metric-foot">
              <span className={`metric-change ${direction}`}>
                {direction === 'up' ? (
                  <ArrowUpRight size={14} aria-hidden="true" />
                ) : (
                  <ArrowDownRight size={14} aria-hidden="true" />
                )}
                {change}
              </span>
              <span>{detail}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="panel pipeline-panel">
          <div className="panel-heading">
            <div>
              <h2>Hiring pipeline</h2>
              <p>Candidate progress across all open roles</p>
            </div>
            <button className="select-button" type="button">
              All time <ChevronDown size={15} aria-hidden="true" />
            </button>
          </div>
          <div className="pipeline-chart" role="img" aria-label={`Candidate pipeline: ${applied} applied, ${screening} screening, ${interview} interviews, ${offer} offers`}>
            <div className="pipeline-total">
              <strong>{pipelineTotal}</strong>
              <span>candidates in pipeline</span>
            </div>
            <div className="pipeline-bars">
              {stages.map((stage) => (
                <div className="pipeline-row" key={stage.name}>
                  <span className="pipeline-stage">{stage.name}</span>
                  <div className="pipeline-track">
                    <span
                      className={`pipeline-fill ${stage.color}`}
                      style={{ width: stage.width }}
                    />
                  </div>
                  <strong>{stage.count}</strong>
                </div>
              ))}
            </div>
          </div>
          <Link className="text-link" to="/reports">
            View pipeline report <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </article>

        <article className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <h2>Upcoming interviews</h2>
              <p>Your team&apos;s next conversations</p>
            </div>
            <button className="more-button" type="button" aria-label="More interview options">•••</button>
          </div>
          <div className="interview-list">
            {upcomingInterviews.length === 0 ? (
              <p className="welcome-subtitle" style={{ padding: '12px 0' }}>
                {live ? 'No upcoming interviews scheduled.' : 'Connect backend to view upcoming interviews.'}
              </p>
            ) : (
              upcomingInterviews.slice(0, 3).map((item, idx) => {
                const { time, period } = formatTime(item.interviewTime)
                return (
                  <div className="interview-item" key={item.id}>
                    <div className="interview-time"><strong>{time}</strong><span>{period}</span></div>
                    <div className={`interview-marker ${markerColors[idx % markerColors.length]}`} />
                    <div className="interview-info">
                      <strong>{item.jobTitle}</strong>
                      <span>{item.candidateName} · {item.interviewType}</span>
                    </div>
                    <div className={`interview-person ${personColors[idx % personColors.length]}`}>
                      {getInitials(item.candidateName)}
                    </div>
                  </div>
                )
              })
            )}
          </div>
          <Link className="text-link" to="/interviews">
            View interview calendar <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </article>
      </section>

      <section className="panel jobs-panel">
        <div className="panel-heading">
          <div>
            <h2>Recent job openings</h2>
            <p>Keep an eye on how your roles are performing</p>
          </div>
          <Link className="text-link" to="/jobs">
            View all jobs <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="jobs-table-wrap">
          <table className="jobs-table">
            <thead>
              <tr>
                <th scope="col">POSITION</th>
                <th scope="col">STATUS</th>
                <th scope="col">APPLICANTS</th>
                <th scope="col">POSTED</th>
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {recentJobs.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '18px' }}>
                    {live ? 'No job openings found.' : 'Connect Spring Boot backend on http://localhost:8080/api to load live jobs.'}
                  </td>
                </tr>
              ) : (
                recentJobs.slice(0, 5).map((job, idx) => (
                  <tr key={job.id}>
                    <td>
                      <span className={`job-avatar ${avatarColors[idx % avatarColors.length]}`}>{getInitials(job.title)}</span>
                      <span className="job-name">{job.title}</span>
                      <small>{job.department} · {job.location}</small>
                    </td>
                    <td>
                      <span className={`status-pill ${job.status === 'ACTIVE' ? 'active-status' : 'review-status'}`}>
                        ● {job.status === 'ACTIVE' ? 'Active' : job.status === 'IN_REVIEW' ? 'In review' : job.status}
                      </span>
                    </td>
                    <td><strong>{job.applicantCount ?? 0}</strong><span className="applicant-caption"> applicants</span></td>
                    <td>{formatDate(job.postedAt)}</td>
                    <td><button className="row-action" type="button" aria-label={`Open ${job.title} job`}>•••</button></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="demo-notice">
        <span className="demo-dot" />
        {live ? 'Connected to HireTrack Spring Boot API · Live MySQL data' : 'Backend offline · Start Spring Boot server on port 8080'}
      </footer>
    </>
  )
}

export default DashboardPage
