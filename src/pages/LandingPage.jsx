import { useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  CalendarCheck2,
  Check,
  CircleCheck,
  Layers3,
  Menu,
  MessageSquareQuote,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  X,
  Zap,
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
  SectionHeading,
  Subheading,
} from '../components/ui/index.js'
import './LandingPage.css'

const navigation = [
  { label: 'Platform', href: '#platform' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'For teams', href: '#for-teams' },
  { label: 'Stories', href: '#stories' },
]

const features = [
  {
    icon: Target,
    title: 'Find the right people, faster',
    description:
      'Keep every role, candidate, and next step in one clear hiring pipeline.',
    tone: 'bg-primary-50 text-primary-700',
  },
  {
    icon: Layers3,
    title: 'One place for every detail',
    description:
      'Bring feedback, interview plans, and hiring decisions together around each candidate.',
    tone: 'bg-accent-50 text-accent-700',
  },
  {
    icon: BarChart3,
    title: 'Make progress visible',
    description:
      'Give your team a shared view of open roles and what needs attention next.',
    tone: 'bg-success-50 text-success-800',
  },
  {
    icon: CalendarCheck2,
    title: 'Keep interviews moving',
    description:
      'Coordinate conversations and follow-ups without losing momentum between stages.',
    tone: 'bg-secondary-100 text-secondary-700',
  },
  {
    icon: ShieldCheck,
    title: 'A thoughtful candidate journey',
    description:
      'Make communication and timely decisions part of the process from day one.',
    tone: 'bg-warning-100 text-warning-800',
  },
  {
    icon: Zap,
    title: 'Less busywork for recruiters',
    description:
      'Spend less time chasing updates and more time building meaningful connections.',
    tone: 'bg-danger-50 text-danger-700',
  },
]

const steps = [
  {
    number: '01',
    title: 'Bring your roles together',
    description: 'Create a shared home for open positions and the people behind them.',
  },
  {
    number: '02',
    title: 'Move candidates with clarity',
    description: 'Keep conversations, interviews, and team feedback connected.',
  },
  {
    number: '03',
    title: 'Make confident decisions',
    description: 'See what is moving, what is waiting, and where to focus next.',
  },
]

const sampleMetrics = [
  { value: '24', label: 'Active roles', icon: BriefcaseBusiness },
  { value: '128', label: 'Candidates', icon: UsersRound },
  { value: '18', label: 'Interviews', icon: CalendarCheck2 },
]

const sampleCandidates = [
  { name: 'Jordan Lee', role: 'Product Designer', stage: 'Interview', tone: 'primary' },
  { name: 'Sam Rivera', role: 'Senior Engineer', stage: 'Reviewing', tone: 'secondary' },
]

const outcomes = [
  'See every open role and next step at a glance',
  'Keep candidate feedback connected to the process',
  'Build a consistent experience from first look to offer',
]

const testimonials = [
  {
    quote:
      'Having one shared view makes it easier for our whole team to stay thoughtful and move with purpose.',
    name: 'Morgan Ellis',
    title: 'Talent lead · Demo content',
    initials: 'ME',
  },
  {
    quote:
      'The process feels calmer when everyone knows what is happening and what needs attention next.',
    name: 'Riley Chen',
    title: 'People operations · Demo content',
    initials: 'RC',
  },
  {
    quote:
      'It gives our candidates a more considered experience without adding another layer of busywork.',
    name: 'Avery Brooks',
    title: 'Recruiting manager · Demo content',
    initials: 'AB',
  },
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

function DashboardPreview() {
  return (
    <div className="landing-preview relative mx-auto w-full max-w-[610px] rounded-[2rem] border border-primary-100 p-3 shadow-float sm:p-5">
      <Card className="overflow-hidden rounded-2xl p-0 shadow-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-primary-50 text-primary-700">
              <BriefcaseBusiness size={18} aria-hidden="true" />
            </span>
            <div>
              <Subheading as="h2">Hiring overview</Subheading>
              <Caption className="mt-0.5 block">Your team workspace</Caption>
            </div>
          </div>
          <Badge variant="neutral">Sample data</Badge>
        </div>
        <div className="grid grid-cols-3 gap-2 p-4 sm:gap-3 sm:p-6">
          {sampleMetrics.map(({ value, label, icon: Icon }) => (
            <div className="rounded-xl bg-secondary-50 p-3 sm:p-4" key={label}>
              <Icon className="mb-3 text-primary-600" size={17} aria-hidden="true" />
              <p className="m-0 text-xl font-bold tracking-tight text-secondary-900 sm:text-2xl">{value}</p>
              <Caption className="mt-1 block text-[0.68rem] sm:text-xs">{label}</Caption>
            </div>
          ))}
        </div>
        <div className="grid gap-5 px-4 pb-5 sm:grid-cols-[1.1fr_0.9fr] sm:px-6 sm:pb-6">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <Subheading as="h3">Pipeline activity</Subheading>
              <Caption>This month</Caption>
            </div>
            <div className="grid gap-3.5">
              {[
                ['Applied', '78%', 'bg-primary-500'],
                ['In review', '56%', 'bg-blue-500'],
                ['Interview', '34%', 'bg-amber-500'],
              ].map(([label, width, color]) => (
                <div className="grid grid-cols-[4.5rem_1fr_2.25rem] items-center gap-2" key={label}>
                  <Caption>{label}</Caption>
                  <div className="h-2 overflow-hidden rounded-full bg-secondary-100">
                    <span className={`block h-full rounded-full ${color}`} style={{ width }} />
                  </div>
                  <Caption className="text-right">{width}</Caption>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-3 flex items-center justify-between">
              <Subheading as="h3">Recent candidates</Subheading>
              <ArrowUpRight size={16} className="text-muted" aria-hidden="true" />
            </div>
            <div className="grid gap-3">
              {sampleCandidates.map((candidate) => (
                <div className="flex min-w-0 items-center gap-2.5" key={candidate.name}>
                  <Avatar name={candidate.name} size="sm" tone={candidate.tone} />
                  <div className="min-w-0 flex-1">
                    <p className="m-0 truncate text-xs font-semibold text-secondary-900">{candidate.name}</p>
                    <Caption className="block truncate">{candidate.role}</Caption>
                  </div>
                  <Badge variant={candidate.stage === 'Interview' ? 'primary' : 'neutral'}>
                    {candidate.stage}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
      <div className="absolute -bottom-4 -left-2 hidden items-center gap-3 rounded-xl border border-border bg-surface p-3 shadow-card sm:flex">
        <span className="grid size-9 place-items-center rounded-lg bg-success-50 text-success-800">
          <CircleCheck size={18} aria-hidden="true" />
        </span>
        <span>
          <span className="block text-xs font-semibold text-secondary-900">Team aligned</span>
          <Caption>Every next step, in view</Caption>
        </span>
      </div>
    </div>
  )
}

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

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

  return (
    <div className="min-h-screen bg-surface text-text">
      <header
        className="sticky top-0 z-30 border-b border-border/80 bg-surface/95 backdrop-blur"
        onKeyDown={handleMenuKeyDown}
      >
        <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Brand />
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {navigation.map(({ label, href }) => (
              <a className="text-sm font-medium text-secondary-700 transition-colors hover:text-primary-700" href={href} key={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <Button as={Link} to="/login" variant="outline" size="sm" className="landing-header-login">
              Log in
            </Button>
            <Button as={Link} to="/register" size="sm">
              <span className="landing-header-cta-full">Get started</span>
              <span className="landing-header-cta-short">Start</span>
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
            {navigation.map(({ label, href }) => (
              <a className="rounded-lg px-3 py-2.5 text-sm font-medium text-secondary-700 hover:bg-secondary-50 hover:text-primary-700" href={href} key={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <Link className="rounded-lg px-3 py-2.5 text-sm font-medium text-secondary-700 hover:bg-secondary-50 hover:text-primary-700" to="/login" onClick={closeMenu}>
              Log in
            </Link>
          </nav>
        )}
      </header>

      <main>
        <section className="landing-hero relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28" id="top">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
            <div className="relative z-10">
              <Badge variant="primary" className="mb-6 gap-1.5 px-3 py-1.5">
                <Sparkles size={14} aria-hidden="true" /> Hiring, with a clearer path
              </Badge>
              <PageHeading className="landing-hero-title">
                Great teams start with <span className="text-primary-700">better hiring.</span>
              </PageHeading>
              <BodyText className="mt-6 max-w-xl text-lg leading-8 text-secondary-700">
                Bring your people, process, and next great hire together in one thoughtful workspace.
              </BodyText>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button as={Link} to="/register" size="lg">
                  Build your hiring workspace <ArrowRight size={17} aria-hidden="true" />
                </Button>
                <Button as={Link} to="/dashboard" variant="outline" size="lg">
                  Explore the demo
                </Button>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                {['No real account needed', 'Frontend demo', 'Sample content'].map((item) => (
                  <span className="inline-flex items-center gap-1.5" key={item}>
                    <Check size={15} className="text-success-700" aria-hidden="true" /> {item}
                  </span>
                ))}
              </div>
            </div>
            <DashboardPreview />
          </div>
        </section>

        <section className="border-y border-border bg-surface px-4 py-7 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-4 text-center">
            <Caption className="font-semibold uppercase tracking-wider">One connected hiring journey</Caption>
            {['Plan', 'Attract', 'Evaluate', 'Welcome'].map((item, index) => (
              <span className="flex items-center gap-2 text-sm font-semibold text-secondary-700" key={item}>
                <span className="grid size-7 place-items-center rounded-full bg-primary-50 text-xs font-bold text-primary-700">{index + 1}</span>
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24 lg:px-8" id="platform">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Overline className="mb-3">The HireTrack platform</Overline>
              <SectionHeading className="landing-section-title">A more human way to hire, built for the whole team.</SectionHeading>
              <BodyText className="mt-4 text-secondary-700">
                The right structure helps recruiters stay focused and gives every candidate a more considered experience.
              </BodyText>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, description, tone }) => (
                <Card as="article" className="h-full p-6 transition duration-200 hover:-translate-y-1 hover:shadow-float" key={title}>
                  <span className={`mb-5 grid size-11 place-items-center rounded-xl ${tone}`}>
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <CardHeading>{title}</CardHeading>
                  <BodyText className="mt-2 text-sm leading-6 text-muted">{description}</BodyText>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 bg-secondary-50 px-4 py-20 sm:px-6 sm:py-24 lg:px-8" id="how-it-works">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
            <div>
              <Overline className="mb-3">How it works</Overline>
              <SectionHeading className="landing-section-title">A clear next step at every stage.</SectionHeading>
              <BodyText className="mt-4 text-secondary-700">
                Make the process easier to follow, from the first role briefing through the final decision.
              </BodyText>
              <Button as={Link} to="/register" className="mt-7">
                See what your team can do <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
            <div className="grid gap-3">
              {steps.map(({ number, title, description }) => (
                <Card as="article" className="flex gap-4 p-5 sm:gap-5 sm:p-6" key={number}>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-sm font-bold text-primary-700">{number}</span>
                  <div>
                    <CardHeading>{title}</CardHeading>
                    <BodyText className="mt-1 text-sm leading-6 text-muted">{description}</BodyText>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24 lg:px-8" id="for-teams">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Overline className="mb-3">Designed around people</Overline>
              <SectionHeading className="landing-section-title">One process. Better days for everyone.</SectionHeading>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              <Card as="article" className="overflow-hidden p-0">
                <div className="bg-primary-50 p-6 sm:p-8">
                  <span className="mb-5 grid size-11 place-items-center rounded-xl bg-surface text-primary-700 shadow-sm">
                    <BriefcaseBusiness size={21} aria-hidden="true" />
                  </span>
                  <Subheading as="p" className="text-primary-800">For recruiters</Subheading>
                  <SectionHeading className="mt-2 text-2xl">More focus on people, less chasing updates.</SectionHeading>
                </div>
                <ul className="grid gap-3 p-6 sm:p-8">
                  {outcomes.map((outcome) => (
                    <li className="flex gap-2.5 text-sm leading-6 text-secondary-700" key={outcome}>
                      <CircleCheck size={18} className="mt-0.5 shrink-0 text-primary-700" aria-hidden="true" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </Card>
              <Card as="article" className="overflow-hidden p-0">
                <div className="bg-success-50 p-6 sm:p-8">
                  <span className="mb-5 grid size-11 place-items-center rounded-xl bg-surface text-success-800 shadow-sm">
                    <UsersRound size={21} aria-hidden="true" />
                  </span>
                  <Subheading as="p" className="text-success-800">For candidates</Subheading>
                  <SectionHeading className="mt-2 text-2xl">A hiring journey that respects your time.</SectionHeading>
                </div>
                <ul className="grid gap-3 p-6 sm:p-8">
                  {[
                    'Know where you are in the process',
                    'Have each conversation feel connected',
                    'Get a thoughtful, consistent experience',
                  ].map((outcome) => (
                    <li className="flex gap-2.5 text-sm leading-6 text-secondary-700" key={outcome}>
                      <CircleCheck size={18} className="mt-0.5 shrink-0 text-success-800" aria-hidden="true" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </section>

        <section className="landing-stats px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <Badge className="mb-4 border border-white/20 bg-white/10 text-white">Illustrative demo figures</Badge>
              <SectionHeading className="landing-section-title">A little perspective for your next great hire.</SectionHeading>
              <BodyText className="mt-4 text-white/75">
                These sample metrics show the kinds of signals a connected hiring process can bring into view. They are demo content, not customer results.
              </BodyText>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                ['24%', 'less time to shortlist'],
                ['3.2×', 'more qualified pipeline'],
                ['86%', 'team alignment score'],
              ].map(([value, label]) => (
                <div className="rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-6" key={label}>
                  <p className="m-0 text-4xl font-bold tracking-tight text-white sm:text-5xl">{value}</p>
                  <Caption className="mt-2 block text-white/75">{label}</Caption>
                  <Caption className="mt-4 block text-white/55">Illustrative demo figure</Caption>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24 lg:px-8" id="stories">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Overline className="mb-3">The human side of hiring</Overline>
              <SectionHeading className="landing-section-title">A better process makes room for better conversations.</SectionHeading>
              <Caption className="mt-3 block">The testimonials below are illustrative demo content.</Caption>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {testimonials.map(({ quote, name, title, initials }) => (
                <Card as="blockquote" className="flex h-full flex-col p-6" key={name}>
                  <MessageSquareQuote size={22} className="mb-4 text-primary-600" aria-hidden="true" />
                  <BodyText className="flex-1 text-sm leading-6 text-secondary-700">&ldquo;{quote}&rdquo;</BodyText>
                  <footer className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                    <span className="grid size-10 place-items-center rounded-full bg-primary-50 text-xs font-bold text-primary-700" aria-hidden="true">{initials}</span>
                    <span>
                      <span className="block text-sm font-semibold text-secondary-900">{name}</span>
                      <Caption>{title}</Caption>
                    </span>
                  </footer>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
          <div className="landing-cta mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-3xl px-6 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-14">
            <div className="relative z-10 max-w-2xl">
              <Overline className="mb-3 text-white/75">Make your next hire a team effort</Overline>
              <SectionHeading className="landing-section-title text-white">Ready for a clearer way to hire?</SectionHeading>
              <BodyText className="mt-3 text-white/75">Start with a workspace built to keep people and progress connected.</BodyText>
            </div>
            <div className="relative z-10 flex flex-wrap gap-3">
              <Button as={Link} to="/register" variant="secondary" size="lg">
                Get started <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button as={Link} to="/login" variant="outline" size="lg" className="border-white/30 bg-transparent text-white hover:bg-white/10">
                Log in
              </Button>
            </div>
          </div>
        </section>
      </main>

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
            <nav aria-label="Footer navigation" className="mt-4 grid justify-items-start gap-3 text-sm text-white/70">
              <a className="transition-colors hover:text-white" href="#platform">Platform</a>
              <a className="transition-colors hover:text-white" href="#how-it-works">How it works</a>
              <a className="transition-colors hover:text-white" href="#for-teams">For teams</a>
              <a className="transition-colors hover:text-white" href="#stories">Stories</a>
            </nav>
          </div>
          <div>
            <Subheading as="h2" className="text-white">Get started</Subheading>
            <nav aria-label="Account navigation" className="mt-4 grid justify-items-start gap-3 text-sm text-white/70">
              <Link className="transition-colors hover:text-white" to="/register">Create a workspace</Link>
              <Link className="transition-colors hover:text-white" to="/login">Log in</Link>
              <Link className="transition-colors hover:text-white" to="/dashboard">Explore demo dashboard</Link>
            </nav>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-white/15 pt-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© HireTrack. Frontend demo.</span>
          <span>Sample content and figures are illustrative only.</span>
        </div>
      </footer>
    </div>
  )
}

function CardHeading({ children }) {
  return <Subheading as="h3">{children}</Subheading>
}

export default LandingPage
