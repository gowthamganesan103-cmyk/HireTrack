import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BriefcaseBusiness, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { Button, BodyText, Subheading } from '../ui/index.js'
import './PublicLayout.css'

const defaultPageTitle = 'HireTrack — Recruitment workspace'

const landingNavigation = [
  { label: 'Platform', href: '#platform' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Features', to: '/features' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Stories', href: '#stories' },
]

const publicNavigation = [
  { label: 'Features', to: '/features' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const landingFooterLinks = [
  { label: 'Platform', href: '#platform' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'For teams', href: '#for-teams' },
  { label: 'Stories', href: '#stories' },
  { label: 'Features', to: '/features' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const publicFooterLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function Brand({ footer = false }) {
  return (
    <Link
      className={`inline-flex items-center gap-2.5 font-bold tracking-tight ${footer ? 'text-white' : 'text-secondary-900'}`}
      to="/"
      aria-label="HireTrack home"
    >
      <span className="grid size-9 place-items-center rounded-xl bg-primary-600 text-white shadow-sm">
        <BriefcaseBusiness size={19} aria-hidden="true" />
      </span>
      <span className="text-xl">HireTrack</span>
    </Link>
  )
}

function PublicNavLink({ item, onClick, className }) {
  if (item.href) {
    return (
      <a className={className} href={item.href} onClick={onClick}>
        {item.label}
      </a>
    )
  }

  return (
    <NavLink
      className={`${className} public-nav-link`}
      end={item.to === '/'}
      onClick={onClick}
      to={item.to}
    >
      {item.label}
    </NavLink>
  )
}

function PublicHeader({ landing }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const links = landing ? landingNavigation : publicNavigation

  function closeMenu() {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  function handleMenuKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      event.preventDefault()
      closeMenu()
    }
  }

  const desktopLinkClass =
    'text-sm font-medium text-secondary-700 transition-colors hover:text-primary-700'
  const mobileLinkClass =
    'rounded-lg px-3 py-2.5 text-sm font-medium text-secondary-700 hover:bg-secondary-50 hover:text-primary-700'

  return (
    <header
      className="sticky top-0 z-30 border-b border-border/80 bg-surface/95 backdrop-blur"
      onKeyDown={handleMenuKeyDown}
    >
      <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Brand />
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {links.map((item) => (
            <PublicNavLink
              className={desktopLinkClass}
              item={item}
              key={item.label}
            />
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            as={Link}
            className="public-header-login"
            size="sm"
            to="/login"
            variant="outline"
          >
            Log in
          </Button>
          <Button as={Link} size="sm" to="/register">
            <span className="public-header-cta-full">Get started</span>
            <span className="public-header-cta-short">Start</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Button>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="grid size-9 place-items-center rounded-control text-secondary-700 hover:bg-secondary-100 focus-visible:outline-2 focus-visible:outline-primary-700 lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            ref={menuButtonRef}
            type="button"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="grid gap-1 border-t border-border bg-surface p-3 lg:hidden"
        >
          {links.map((item) => (
            <PublicNavLink
              className={mobileLinkClass}
              item={item}
              key={item.label}
              onClick={closeMenu}
            />
          ))}
          <Link className={mobileLinkClass} onClick={closeMenu} to="/login">
            Log in
          </Link>
        </nav>
      )}
    </header>
  )
}

function PublicFooter({ landing }) {
  const links = landing ? landingFooterLinks : publicFooterLinks

  return (
    <footer className="bg-secondary-900 px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Brand footer />
          <BodyText className="mt-4 max-w-sm text-sm leading-6 text-white/65">
            A connected workspace for the people and decisions behind every great hire.
          </BodyText>
        </div>
        <div>
          <Subheading as="h2" className="text-white">Explore</Subheading>
          <nav
            aria-label="Footer navigation"
            className="mt-4 grid justify-items-start gap-3 text-sm text-white/70"
          >
            {links.map((item) => (
              <PublicNavLink
                className="transition-colors hover:text-white"
                item={item}
                key={item.label}
              />
            ))}
          </nav>
        </div>
        <div>
          <Subheading as="h2" className="text-white">Get started</Subheading>
          <nav
            aria-label="Account navigation"
            className="mt-4 grid justify-items-start gap-3 text-sm text-white/70"
          >
            <Link className="transition-colors hover:text-white" to="/register">
              Create a workspace
            </Link>
            <Link className="transition-colors hover:text-white" to="/login">
              Log in
            </Link>
            <Link className="transition-colors hover:text-white" to="/dashboard">
              Explore demo dashboard
            </Link>
          </nav>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-white/15 pt-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <span>© HireTrack. Frontend demo.</span>
        <span>Sample content and figures are illustrative only.</span>
      </div>
    </footer>
  )
}

function PublicLayout({ children, landing = false, pageTitle }) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | HireTrack` : defaultPageTitle

    return () => {
      document.title = defaultPageTitle
    }
  }, [pageTitle])

  return (
    <div className="min-h-screen bg-surface text-text">
      <PublicHeader landing={landing} />
      {children}
      <PublicFooter landing={landing} />
    </div>
  )
}

export default PublicLayout
