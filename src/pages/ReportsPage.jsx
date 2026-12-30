import { ArrowLeft, BriefcaseBusiness, CalendarDays, Download, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Badge,
  BodyText,
  Button,
  Caption,
  Card,
  EmptyState,
  Overline,
  PageHeading,
  Subheading,
} from '../components/ui/index.js'
import { jobStatusVariants } from '../data/mockJobs.js'
import { useApplications } from '../hooks/useApplications.js'
import { countApplicationsForJob } from '../utils/applications.js'
import { buildCsv, downloadCsv } from '../utils/csvExport.js'

const pipelineStages = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected']

function ReportsPage() {
  const { applications, interviews, jobs } = useApplications()

  const stageCounts = pipelineStages.map((stage) => ({
    stage,
    count: applications.filter((application) => application.stage === stage).length,
  }))
  const maxStageCount = Math.max(1, ...stageCounts.map((item) => item.count))

  const scheduledCount = interviews.filter((i) => i.status === 'Scheduled').length
  const completedCount = interviews.filter((i) => i.status === 'Completed').length
  const cancelledCount = interviews.filter((i) => i.status === 'Cancelled').length
  const hiredCount = applications.filter((a) => a.stage === 'Hired').length
  const hireRate = applications.length > 0 ? Math.round((hiredCount / applications.length) * 100) : 0

  const jobRows = jobs.map((job) => ({
    id: job.id,
    title: job.title,
    department: job.department,
    location: job.location,
    status: job.status,
    applicants: countApplicationsForJob(job, applications),
  }))

  function handleExportCsv() {
    const csv = buildCsv(
      [
        { key: 'title', label: 'Position' },
        { key: 'department', label: 'Department' },
        { key: 'location', label: 'Location' },
        { key: 'status', label: 'Status' },
        { key: 'applicants', label: 'Applicants' },
      ],
      jobRows,
    )
    downloadCsv('hiretrack-job-report.csv', csv)
  }

  return (
    <div className="grid gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Overline className="mb-2">REPORTS WORKSPACE · SESSION DATA</Overline>
          <PageHeading>Reports</PageHeading>
          <BodyText className="mt-2 text-secondary-700">
            Track hiring pipeline conversion, interview outcomes, and job performance.
          </BodyText>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={handleExportCsv} size="sm" variant="outline">
            <Download size={15} aria-hidden="true" />
            Export CSV
          </Button>
          <Link className="text-link shrink-0" to="/dashboard">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to overview
          </Link>
        </div>
      </header>

      <section aria-label="Report summary metrics" className="metric-grid">
        <Card as="article" className="metric-card">
          <div className="metric-heading">
            <span>Total applications</span>
            <span className="metric-icon violet">
              <UsersRound size={18} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </div>
          <div className="metric-value">{applications.length}</div>
          <div className="metric-foot">
            <span className="text-xs text-muted">{hireRate}% hire conversion</span>
          </div>
        </Card>

        <Card as="article" className="metric-card">
          <div className="metric-heading">
            <span>Open roles</span>
            <span className="metric-icon blue">
              <BriefcaseBusiness size={18} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </div>
          <div className="metric-value">{jobs.filter((job) => job.status === 'Active').length}</div>
          <div className="metric-foot">
            <span className="text-xs text-muted">{jobs.length} total tracked jobs</span>
          </div>
        </Card>

        <Card as="article" className="metric-card">
          <div className="metric-heading">
            <span>Interviews scheduled</span>
            <span className="metric-icon amber">
              <CalendarDays size={18} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </div>
          <div className="metric-value">{scheduledCount}</div>
          <div className="metric-foot">
            <span className="text-xs text-muted">
              {completedCount} completed · {cancelledCount} cancelled
            </span>
          </div>
        </Card>

        <Card as="article" className="metric-card">
          <div className="metric-heading">
            <span>Hired candidates</span>
            <span className="metric-icon green">
              <UsersRound size={18} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </div>
          <div className="metric-value">{hiredCount}</div>
          <div className="metric-foot">
            <span className="text-xs text-muted">Across all active pipelines</span>
          </div>
        </Card>
      </section>

      <Card as="section" aria-labelledby="pipeline-breakdown-heading" className="panel">
        <div className="panel-heading">
          <div>
            <Subheading as="h2" id="pipeline-breakdown-heading">Pipeline breakdown</Subheading>
            <Caption as="p">Distribution of applications across every hiring stage</Caption>
          </div>
        </div>
        <div className="pipeline-bars mt-4">
          {stageCounts.map(({ stage, count }) => (
            <div className="pipeline-row" key={stage}>
              <span className="pipeline-stage">{stage}</span>
              <div
                aria-label={`${stage} stage count`}
                aria-valuemax={maxStageCount}
                aria-valuemin={0}
                aria-valuenow={count}
                className="pipeline-track"
                role="meter"
              >
                <span
                  className="pipeline-fill stage-violet"
                  style={{ width: `${Math.round((count / maxStageCount) * 100)}%` }}
                />
              </div>
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      </Card>

      <Card as="section" aria-labelledby="job-performance-heading" className="panel">
        <div className="panel-heading">
          <div>
            <Subheading as="h2" id="job-performance-heading">Job-wise applicant report</Subheading>
            <Caption as="p">Applicant counts for each listing in this workspace</Caption>
          </div>
        </div>
        {jobRows.length > 0 ? (
          <div className="jobs-table-wrap">
            <table aria-label="Job-wise applicant report" className="jobs-table">
              <thead>
                <tr>
                  <th scope="col">POSITION</th>
                  <th scope="col">DEPARTMENT</th>
                  <th scope="col">LOCATION</th>
                  <th scope="col">STATUS</th>
                  <th scope="col">APPLICANTS</th>
                </tr>
              </thead>
              <tbody>
                {jobRows.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <Link className="text-link font-medium" to={`/jobs/${row.id}`}>
                        {row.title}
                      </Link>
                    </td>
                    <td>{row.department}</td>
                    <td>{row.location}</td>
                    <td>
                      <Badge variant={jobStatusVariants[row.status]}>{row.status}</Badge>
                    </td>
                    <td><strong>{row.applicants}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            description="Create a job listing to start tracking applicant conversion reports."
            title="No job reports yet"
          />
        )}
      </Card>
    </div>
  )
}

export default ReportsPage
