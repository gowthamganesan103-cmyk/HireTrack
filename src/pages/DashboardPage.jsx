import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CircleUserRound,
  Pencil,
  Plus,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Avatar,
  Badge,
  BodyText,
  Button,
  Caption,
  Card,
  Overline,
  PageHeading,
  Subheading,
} from '../components/ui/index.js'
import { jobStatusVariants } from '../data/mockJobs.js'
import { interviewOutcomeLabels } from '../data/interviews.js'
import { useApplications } from '../hooks/useApplications.js'
import { countApplicationsForJob } from '../utils/applications.js'

const pipelineStages = [
  { name: 'Applied', color: 'stage-violet' },
  { name: 'Screening', color: 'stage-blue' },
  { name: 'Interview', color: 'stage-amber' },
  { name: 'Offer', color: 'stage-green' },
]

function DashboardPage() {
  const { applications, interviews, activity, jobs } = useApplications()
  const activeJobs = jobs.filter((job) => job.status === 'Active').length
  const hiredCandidates = applications.filter((application) => application.stage === 'Hired').length
  const scheduledInterviews = interviews.filter((interview) => interview.status === 'Scheduled')
  const metrics = [
    {
      label: 'Active jobs',
      value: activeJobs,
      detail: 'currently open',
      icon: BriefcaseBusiness,
      color: 'violet',
    },
    {
      label: 'Total candidates',
      value: applications.length,
      detail: 'tracked applications',
      icon: UsersRound,
      color: 'blue',
    },
    {
      label: 'Interviews',
      value: scheduledInterviews.length,
      detail: 'scheduled this session',
      icon: CalendarDays,
      color: 'amber',
    },
    {
      label: 'Offers accepted',
      value: hiredCandidates,
      detail: 'marked as hired',
      icon: CircleUserRound,
      color: 'green',
    },
  ]
  const stages = pipelineStages.map((stage) => ({
    ...stage,
    count: applications.filter((application) => application.stage === stage.name).length,
  }))
  const pipelineTotal = stages.reduce((total, stage) => total + stage.count, 0)
  const largestStage = Math.max(1, ...stages.map((stage) => stage.count))
  const upcomingInterviews = [...scheduledInterviews]
    .sort((first, second) =>
      `${first.date}T${first.time}`.localeCompare(`${second.date}T${second.time}`),
    )
    .slice(0, 3)
  const recentJobs = jobs.slice(0, 3).map((job) => ({
    ...job,
    applicants: countApplicationsForJob(job, applications),
  }))

  return (
    <>
      <section className="welcome-row">
        <div>
          <Overline className="eyebrow">DEMO WORKSPACE · SAMPLE DATA</Overline>
          <PageHeading className="welcome-title">
            Good morning, Alex <span aria-hidden="true">✦</span>
          </PageHeading>
          <BodyText className="welcome-subtitle" muted>
            Here&apos;s what&apos;s happening with your hiring pipeline today.
          </BodyText>
        </div>
        <Button as={Link} size="sm" to="/jobs/new">
          <Plus size={17} aria-hidden="true" />
          Create a job
        </Button>
      </section>

      <section className="metric-grid" aria-label="Hiring overview metrics">
        {metrics.map(({ label, value, detail, icon: Icon, color }) => (
          <Card as="article" className="metric-card" key={label}>
            <div className="metric-heading">
              <span>{label}</span>
              <span className={`metric-icon ${color}`}>
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </div>
            <div className="metric-value">{value}</div>
            <div className="metric-foot">
              <span className="text-xs text-muted">{detail}</span>
            </div>
          </Card>
        ))}
      </section>

      <section className="dashboard-grid">
        <Card as="article" className="panel pipeline-panel">
          <div className="panel-heading">
            <div>
              <Subheading as="h2">Hiring pipeline</Subheading>
              <Caption as="p">Stage bars are relative to active pipeline applications</Caption>
            </div>
            <Caption as="p">All tracked applications</Caption>
          </div>
          <div className="pipeline-chart">
            <div className="pipeline-total">
              <strong>{pipelineTotal.toLocaleString('en-US')}</strong>
              <span>active applications in pipeline</span>
            </div>
            <div className="pipeline-bars">
              {stages.map((stage) => (
                <div className="pipeline-row" key={stage.name}>
                  <span className="pipeline-stage">{stage.name}</span>
                  <div
                    aria-label={`${stage.name} applications`}
                    aria-valuemax={largestStage}
                    aria-valuemin={0}
                    aria-valuenow={stage.count}
                    aria-valuetext={`${stage.count} applications`}
                    className="pipeline-track"
                    role="meter"
                  >
                    <span
                      className={`pipeline-fill ${stage.color}`}
                      style={{ width: `${Math.round((stage.count / largestStage) * 100)}%` }}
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
        </Card>

        <Card as="article" className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <Subheading as="h2">Upcoming interviews</Subheading>
              <Caption as="p">Scheduled from candidate applications</Caption>
            </div>
          </div>
          {upcomingInterviews.length > 0 ? (
            <div className="interview-list">
              {upcomingInterviews.map((interview) => (
                <div className="interview-item" key={interview.id}>
                  <div className="interview-time">
                    <strong>{interview.time}</strong>
                    <span>{interview.date}</span>
                  </div>
                  <div className="interview-marker violet-marker" />
                  <div className="interview-info">
                    <strong>{interview.candidate}</strong>
                    <span>{interview.role} · {interview.interviewer}</span>
                  </div>
                  <Avatar name={interview.candidate} size="xs" tone="primary" />
                </div>
              ))}
            </div>
          ) : (
            <p className="my-5 text-sm text-muted">
              No interviews scheduled yet.{' '}
              <Link className="text-link" to="/candidates">Review applications</Link>
            </p>
          )}
          <Link className="text-link" to="/interviews">
            View interview calendar <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </Card>
      </section>

      <Card
        as="section"
        aria-labelledby="recent-activity-heading"
        className="panel activity-feed-panel"
      >
        <div className="panel-heading">
          <div>
            <Subheading as="h2" id="recent-activity-heading">Recent activity</Subheading>
            <Caption as="p">Updates in this session</Caption>
          </div>
        </div>
        <ul aria-label="Recent activity feed" className="activity-feed">
          {activity.length > 0 ? activity.slice(0, 4).map((item) => {
            const isInterview = item.type.startsWith('interview-')
            const Icon = isInterview ? CalendarDays : UsersRound
            const activityTitles = {
              'stage-updated': 'Application stage updated',
              'interview-scheduled': 'Interview scheduled',
              'interview-completed': 'Interview completed',
              'interview-cancelled': 'Interview cancelled',
            }
            const detail = item.type === 'stage-updated'
              ? `${item.candidate} · ${item.role}: ${item.previousStage} → ${item.stage}`
              : item.type === 'interview-completed'
                ? `${item.candidate} · ${item.role} · ${interviewOutcomeLabels[item.outcome]}`
                : `${item.candidate} · ${item.role} · ${item.date} at ${item.time}`

            return (
              <li className="activity-feed-item" key={item.id}>
                <span className={`activity-icon ${isInterview ? 'blue' : 'violet'}`}>
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span className="activity-copy">
                  <strong>{activityTitles[item.type]}</strong>
                  <span>{detail}</span>
                </span>
                <time className="activity-feed-time" dateTime={item.createdAt}>
                  {item.timeLabel}
                </time>
              </li>
            )
          }) : (
            <li className="py-3 text-sm text-muted">
              No application or interview updates in this session yet.
            </li>
          )}
        </ul>
      </Card>

      <Card as="section" className="panel jobs-panel">
        <div className="panel-heading">
          <div>
            <Subheading as="h2">Recent job openings</Subheading>
            <Caption as="p">Keep an eye on how your roles are performing</Caption>
          </div>
          <Link className="text-link" to="/jobs">
            View all jobs <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="jobs-table-wrap">
          <table aria-label="Recent job openings" className="jobs-table">
            <thead>
              <tr>
                <th scope="col">POSITION</th>
                <th scope="col">STATUS</th>
                <th scope="col">APPLICANTS</th>
                <th scope="col">DATE ADDED</th>
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {recentJobs.map((job) => (
                <tr key={job.id}>
                  <td>
                    <span className={`job-avatar job-${job.tone}`}>{job.initials}</span>
                    <span className="job-name">{job.title}</span>
                    <small>{job.department} · {job.location}</small>
                  </td>
                  <td><Badge variant={jobStatusVariants[job.status]}>{job.status}</Badge></td>
                  <td>
                    <strong>{job.applicants}</strong>
                    <span className="applicant-caption">
                      {' '}{job.applicants === 1 ? 'applicant' : 'applicants'}
                    </span>
                  </td>
                  <td>{job.postedLabel}</td>
                  <td>
                    <Link
                      aria-label={`Edit ${job.title} job in ${job.location}`}
                      className="row-action inline-grid size-8 place-items-center rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
                      to={`/jobs/${job.id}/edit`}
                    >
                      <Pencil size={14} aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul aria-label="Recent job openings" className="mobile-jobs-list">
          {recentJobs.map((job) => (
            <li key={job.id}>
              <article className="mobile-job-card">
                <div className="mobile-job-header">
                  <div className="mobile-job-identity">
                    <span className={`job-avatar job-${job.tone}`}>{job.initials}</span>
                    <div className="mobile-job-copy">
                      <strong>{job.title}</strong>
                      <span>{job.department} · {job.location}</span>
                    </div>
                  </div>
                  <Badge variant={jobStatusVariants[job.status]}>{job.status}</Badge>
                </div>
                <div className="mobile-job-meta">
                  <span>
                    <strong>{job.applicants}</strong>{' '}
                    {job.applicants === 1 ? 'applicant' : 'applicants'}
                  </span>
                  <span>{job.status === 'Draft' ? 'Created' : 'Posted'} {job.postedLabel}</span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Card>

      <footer className="demo-notice">
        <span className="demo-dot" />
        Demo workspace · Sample data is for preview purposes
      </footer>
    </>
  )
}

export default DashboardPage
