import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  CircleCheck,
  ChevronDown,
  CircleUserRound,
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

const metrics = [
  {
    label: 'Active jobs',
    value: '24',
    change: '+12.5%',
    direction: 'up',
    detail: 'vs. last month',
    icon: BriefcaseBusiness,
    color: 'violet',
  },
  {
    label: 'Total candidates',
    value: '1,284',
    change: '+8.2%',
    direction: 'up',
    detail: 'vs. last month',
    icon: UsersRound,
    color: 'blue',
  },
  {
    label: 'Interviews',
    value: '38',
    change: '−3.4%',
    direction: 'down',
    detail: 'vs. last month',
    icon: CalendarDays,
    color: 'amber',
  },
  {
    label: 'Offers accepted',
    value: '16',
    change: '+18.7%',
    direction: 'up',
    detail: 'vs. last month',
    icon: CircleUserRound,
    color: 'green',
  },
]

const stages = [
  { name: 'Applied', count: 482, color: 'stage-violet' },
  { name: 'Screening', count: 218, color: 'stage-blue' },
  { name: 'Interview', count: 86, color: 'stage-amber' },
  { name: 'Offer', count: 32, color: 'stage-green' },
]

const pipelineTotal = stages.reduce((total, stage) => total + stage.count, 0)
const largestStage = Math.max(...stages.map((stage) => stage.count))

const recentActivity = [
  {
    title: 'Candidate moved to interview',
    detail: 'Jordan Lee · Product Designer',
    time: '15 min ago',
    icon: UsersRound,
    tone: 'violet',
  },
  {
    title: 'Interview scheduled',
    detail: 'Sam Rivera · Senior Engineer',
    time: '1 hr ago',
    icon: CalendarDays,
    tone: 'blue',
  },
  {
    title: 'New role published',
    detail: 'Growth Marketing Lead · Marketing',
    time: 'Yesterday',
    icon: BriefcaseBusiness,
    tone: 'amber',
  },
  {
    title: 'Offer accepted',
    detail: 'Taylor Kim · Product Designer',
    time: 'Yesterday',
    icon: CircleCheck,
    tone: 'green',
  },
]

const recentJobs = [
  {
    initials: 'PD',
    position: 'Product Designer',
    team: 'Design',
    location: 'Remote',
    status: 'Active',
    statusVariant: 'success',
    applicants: 124,
    posted: 'Oct 18, 2024',
    tone: 'violet',
  },
  {
    initials: 'SE',
    position: 'Senior Software Engineer',
    team: 'Engineering',
    location: 'Hybrid',
    status: 'Active',
    statusVariant: 'success',
    applicants: 86,
    posted: 'Oct 16, 2024',
    tone: 'blue',
  },
  {
    initials: 'GM',
    position: 'Growth Marketing Lead',
    team: 'Marketing',
    location: 'On-site',
    status: 'In review',
    statusVariant: 'warning',
    applicants: 52,
    posted: 'Oct 14, 2024',
    tone: 'amber',
  },
]

function DashboardPage() {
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
        <Button size="sm">
          <Plus size={17} aria-hidden="true" />
          Create a job
        </Button>
      </section>

      <section className="metric-grid" aria-label="Hiring overview metrics">
        {metrics.map(({ label, value, change, direction, detail, icon: Icon, color }) => (
          <Card as="article" className="metric-card" key={label}>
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
          </Card>
        ))}
      </section>

      <section className="dashboard-grid">
        <Card as="article" className="panel pipeline-panel">
          <div className="panel-heading">
            <div>
              <Subheading as="h2">Hiring pipeline</Subheading>
              <Caption as="p">Stage bars are relative to the application count</Caption>
            </div>
            <Button className="panel-range-button" size="xs" variant="outline">
              Last 30 days <ChevronDown size={15} aria-hidden="true" />
            </Button>
          </div>
          <div className="pipeline-chart">
            <div className="pipeline-total">
              <strong>{pipelineTotal.toLocaleString('en-US')}</strong>
              <span>candidates in pipeline</span>
            </div>
            <div className="pipeline-bars">
              {stages.map((stage) => (
                <div className="pipeline-row" key={stage.name}>
                  <span className="pipeline-stage">{stage.name}</span>
                  <div
                    aria-label={`${stage.name} candidates`}
                    aria-valuemax={largestStage}
                    aria-valuemin={0}
                    aria-valuenow={stage.count}
                    aria-valuetext={`${stage.count} candidates`}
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
              <Caption as="p">Your team&apos;s next conversations</Caption>
            </div>
            <button className="more-button" aria-label="More interview options">•••</button>
          </div>
          <div className="interview-list">
            <div className="interview-item">
              <div className="interview-time"><strong>10:30</strong><span>AM</span></div>
              <div className="interview-marker violet-marker" />
              <div className="interview-info">
                <strong>Product Designer</strong>
                <span>Jordan Lee · Round 2</span>
              </div>
              <Avatar name="Jordan Lee" size="xs" tone="primary" />
            </div>
            <div className="interview-item">
              <div className="interview-time"><strong>01:00</strong><span>PM</span></div>
              <div className="interview-marker blue-marker" />
              <div className="interview-info">
                <strong>Senior Engineer</strong>
                <span>Sam Rivera · Technical</span>
              </div>
              <Avatar name="Sam Rivera" size="xs" tone="secondary" />
            </div>
            <div className="interview-item">
              <div className="interview-time"><strong>03:15</strong><span>PM</span></div>
              <div className="interview-marker amber-marker" />
              <div className="interview-info">
                <strong>Growth Marketing Lead</strong>
                <span>Taylor Kim · Intro call</span>
              </div>
              <Avatar name="Taylor Kim" size="xs" tone="warm" />
            </div>
          </div>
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
            <Caption as="p">Latest updates in your sample hiring workflow</Caption>
          </div>
        </div>
        <ul aria-label="Recent activity feed" className="activity-feed">
          {recentActivity.map(({ title, detail, time, icon: Icon, tone }) => (
            <li className="activity-feed-item" key={`${title}-${detail}`}>
              <span className={`activity-icon ${tone}`}>
                <Icon size={16} aria-hidden="true" />
              </span>
              <span className="activity-copy">
                <strong>{title}</strong>
                <span>{detail}</span>
              </span>
              <span className="activity-feed-time">{time}</span>
            </li>
          ))}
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
                <th scope="col">POSTED</th>
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {recentJobs.map((job) => (
                <tr key={job.position}>
                  <td>
                    <span className={`job-avatar job-${job.tone}`}>{job.initials}</span>
                    <span className="job-name">{job.position}</span>
                    <small>{job.team} · {job.location}</small>
                  </td>
                  <td><Badge variant={job.statusVariant}>{job.status}</Badge></td>
                  <td><strong>{job.applicants}</strong><span className="applicant-caption"> applicants</span></td>
                  <td>{job.posted}</td>
                  <td><button className="row-action" aria-label={`Open ${job.position} job`}>•••</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul aria-label="Recent job openings" className="mobile-jobs-list">
          {recentJobs.map((job) => (
            <li key={job.position}>
              <article className="mobile-job-card">
                <div className="mobile-job-header">
                  <div className="mobile-job-identity">
                    <span className={`job-avatar job-${job.tone}`}>{job.initials}</span>
                    <div className="mobile-job-copy">
                      <strong>{job.position}</strong>
                      <span>{job.team} · {job.location}</span>
                    </div>
                  </div>
                  <Badge variant={job.statusVariant}>{job.status}</Badge>
                </div>
                <div className="mobile-job-meta">
                  <span><strong>{job.applicants}</strong> applicants</span>
                  <span>Posted {job.posted}</span>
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
