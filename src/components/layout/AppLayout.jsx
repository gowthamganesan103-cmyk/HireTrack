import {
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  LayoutDashboard,
  Settings2,
  UsersRound,
} from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { useApplications } from '../../hooks/useApplications.js'
import { Avatar, Overline, SearchInput } from '../ui/index.js'

const pageTitles = {
  '/dashboard': 'Overview',
  '/jobs': 'Job listings',
  '/jobs/new': 'Create a job',
  '/candidates': 'Candidates',
  '/reports': 'Reports',
  '/interviews': 'Interviews',
  '/profile': 'Profile',
}

function AppLayout({ children }) {
  const { pathname } = useLocation()
  const { jobs } = useApplications()
  const activeJobsCount = jobs.filter((job) => job.status === 'Active').length
  const isEditJobPage = /^\/jobs\/[^/]+\/edit$/.test(pathname)
  const isJobDetailsPage = /^\/jobs\/(?!new$)[^/]+$/.test(pathname)
  const pageTitle = pageTitles[pathname]
    ?? (isEditJobPage ? 'Edit job' : isJobDetailsPage ? 'Job details' : 'Page not found')

  const navigation = [
    { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
    { label: 'Jobs', to: '/jobs', icon: BriefcaseBusiness, badge: String(activeJobsCount) },
    { label: 'Candidates', to: '/candidates', icon: UsersRound },
    { label: 'Interviews', to: '/interviews', icon: CalendarDays },
    { label: 'Reports', to: '/reports', icon: ArrowUpRight },
  ]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink className="brand" to="/dashboard" aria-label="HireTrack dashboard">
          <span className="brand-mark">H</span>
          <span>hiretrack</span>
        </NavLink>

        <div className="workspace-picker">
          <span className="workspace-avatar">N</span>
          <span className="workspace-copy">
            <strong>Northstar Studio</strong>
            <small>Workspace</small>
          </span>
          <ChevronDown size={16} aria-hidden="true" />
        </div>

        <Overline className="nav-label">WORKSPACE</Overline>
        <nav className="primary-nav" aria-label="Main navigation">
          {navigation.map(({ label, to, icon: Icon, badge, end }) => (
            <NavLink
              aria-label={label}
              className={({ isActive }) =>
                `nav-link${isActive ? ' active' : ''}`
              }
              end={end}
              key={to}
              to={to}
            >
              <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
              {badge && <span className="nav-badge">{badge}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <NavLink className="sidebar-utility" to="/contact">
            <CircleHelp size={18} aria-hidden="true" />
            Help center
          </NavLink>
          <NavLink className="sidebar-utility" to="/profile">
            <Settings2 size={18} aria-hidden="true" />
            Settings
          </NavLink>
          <div className="profile-card">
            <Avatar
              className="profile-avatar"
              name="Alex Morgan"
              size="sm"
              tone="warm"
            />
            <div className="profile-copy">
              <strong>Alex Morgan</strong>
              <small>Workspace admin</small>
            </div>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>{pageTitle}</strong>
          </div>
          <div className="topbar-actions">
            <SearchInput
              label="Search HireTrack"
              placeholder="Search anything..."
              shortcut="⌘ K"
            />
            <button className="icon-button notification-button" aria-label="Notifications">
              <Bell size={18} aria-hidden="true" />
              <span />
            </button>
            <Avatar name="Alex Morgan profile" size="sm" tone="warm" />
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  )
}

export default AppLayout
