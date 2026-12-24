import {
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  CircleHelp,
  LayoutDashboard,
  Search,
  Settings2,
  UsersRound,
} from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'

const pageTitles = {
  '/': 'Overview',
  '/jobs': 'Job listings',
  '/candidates': 'Candidates',
  '/reports': 'Reports',
  '/interviews': 'Interviews',
}

const navigation = [
  { label: 'Overview', to: '/', icon: LayoutDashboard, end: true },
  { label: 'Jobs', to: '/jobs', icon: BriefcaseBusiness, badge: '12' },
  { label: 'Candidates', to: '/candidates', icon: UsersRound },
  { label: 'Reports', to: '/reports', icon: ArrowUpRight },
]

function AppLayout({ children }) {
  const { pathname } = useLocation()
  const pageTitle = pageTitles[pathname] ?? 'Page not found'

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink className="brand" to="/" aria-label="HireTrack home">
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

        <p className="nav-label">WORKSPACE</p>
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
          <a className="sidebar-utility" href="#help">
            <CircleHelp size={18} aria-hidden="true" />
            Help center
          </a>
          <a className="sidebar-utility" href="#settings">
            <Settings2 size={18} aria-hidden="true" />
            Settings
          </a>
          <div className="profile-card">
            <div className="profile-avatar">AM</div>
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
            <label className="global-search">
              <Search size={16} aria-hidden="true" />
              <input aria-label="Search HireTrack" placeholder="Search anything..." />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button notification-button" aria-label="Notifications">
              <Bell size={18} aria-hidden="true" />
              <span />
            </button>
            <div className="topbar-avatar" role="img" aria-label="Alex Morgan profile">
              AM
            </div>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  )
}

export default AppLayout
