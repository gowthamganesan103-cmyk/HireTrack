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
  { name: 'Applied', count: '482', width: '100%', color: 'stage-violet' },
  { name: 'Screening', count: '218', width: '72%', color: 'stage-blue' },
  { name: 'Interview', count: '86', width: '49%', color: 'stage-amber' },
  { name: 'Offer', count: '32', width: '30%', color: 'stage-green' },
]

function DashboardPage() {
  return (
    <>
      <section className="welcome-row">
        <div>
          <Overline className="eyebrow">MONDAY, OCTOBER 21, 2024</Overline>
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
              <Caption as="p">Candidate progress across all open roles</Caption>
            </div>
            <Button className="panel-range-button" size="xs" variant="outline">
              Last 30 days <ChevronDown size={15} aria-hidden="true" />
            </Button>
          </div>
          <div className="pipeline-chart" role="img" aria-label="Candidate pipeline: 482 applied, 218 screening, 86 interviews, 32 offers">
            <div className="pipeline-total">
              <strong>818</strong>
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
              <tr>
                <td><span className="job-avatar job-violet">PD</span><span className="job-name">Product Designer</span><small>Design · Remote</small></td>
                <td><Badge variant="success">Active</Badge></td>
                <td><strong>124</strong><span className="applicant-caption"> applicants</span></td>
                <td>Oct 18, 2024</td>
                <td><button className="row-action" aria-label="Open Product Designer job">•••</button></td>
              </tr>
              <tr>
                <td><span className="job-avatar job-blue">SE</span><span className="job-name">Senior Software Engineer</span><small>Engineering · Hybrid</small></td>
                <td><Badge variant="success">Active</Badge></td>
                <td><strong>86</strong><span className="applicant-caption"> applicants</span></td>
                <td>Oct 16, 2024</td>
                <td><button className="row-action" aria-label="Open Senior Software Engineer job">•••</button></td>
              </tr>
              <tr>
                <td><span className="job-avatar job-amber">GM</span><span className="job-name">Growth Marketing Lead</span><small>Marketing · On-site</small></td>
                <td><Badge variant="warning">In review</Badge></td>
                <td><strong>52</strong><span className="applicant-caption"> applicants</span></td>
                <td>Oct 14, 2024</td>
                <td><button className="row-action" aria-label="Open Growth Marketing Lead job">•••</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <footer className="demo-notice">
        <span className="demo-dot" />
        Demo workspace · Sample data is for preview purposes
      </footer>
    </>
  )
}

export default DashboardPage
