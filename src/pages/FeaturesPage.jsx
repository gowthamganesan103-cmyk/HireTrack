import {
  BarChart3,
  BriefcaseBusiness,
  CalendarDays,
  CircleUserRound,
  MessageSquareText,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, BodyText, Button, Card, Overline, PageHeading, SectionHeading, Subheading } from '../components/ui/index.js'
import PublicLayout from '../components/layout/PublicLayout.jsx'

const capabilities = [
  {
    icon: BriefcaseBusiness,
    title: 'Job posting and applicant tracking',
    description:
      'Organize open roles, review incoming applicants, and keep each hiring stage visible to the team.',
    tone: 'bg-primary-50 text-primary-700',
  },
  {
    icon: UsersRound,
    title: 'Candidate management',
    description:
      'Keep candidate profiles, application context, and next steps together in one shared workspace.',
    tone: 'bg-success-50 text-success-800',
  },
  {
    icon: CalendarDays,
    title: 'Interview scheduling',
    description:
      'Plan interview stages and make upcoming conversations easy for the hiring team to follow.',
    tone: 'bg-warning-100 text-warning-800',
  },
  {
    icon: BarChart3,
    title: 'Recruitment analytics',
    description:
      'Get a useful overview of hiring activity, pipeline progress, and roles that need attention.',
    tone: 'bg-secondary-100 text-secondary-700',
  },
  {
    icon: MessageSquareText,
    title: 'Connected team feedback',
    description:
      'Bring interviewer notes and team conversations closer to the decisions they support.',
    tone: 'bg-accent-50 text-accent-700',
  },
  {
    icon: CircleUserRound,
    title: 'A considered candidate journey',
    description:
      'Support clear handoffs and a consistent experience from application through decision.',
    tone: 'bg-danger-50 text-danger-700',
  },
]

function FeaturesPage() {
  return (
    <PublicLayout pageTitle="Features">
      <main>
        <section className="bg-gradient-to-br from-primary-50 via-surface to-secondary-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <Badge variant="primary" className="mb-5">The HireTrack platform</Badge>
            <PageHeading className="public-page-title">
              The tools to make every hiring step feel more connected.
            </PageHeading>
            <BodyText className="mx-auto mt-5 max-w-2xl text-secondary-700">
              From publishing a role to sharing a decision, give your team one clear place to move great candidates forward.
            </BodyText>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button as={Link} to="/register" size="lg">
                Explore a demo workspace
              </Button>
              <Button as={Link} to="/contact" size="lg" variant="outline">
                Talk to our team
              </Button>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <Overline className="mb-3">One connected workspace</Overline>
              <SectionHeading>Everything your hiring process needs to move forward.</SectionHeading>
              <BodyText className="mt-4 text-secondary-700">
                Keep the work organized without losing sight of the people behind every application.
              </BodyText>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map(({ icon: Icon, title, description, tone }) => (
                <Card as="article" className="h-full p-6" key={title}>
                  <span className={`mb-5 grid size-11 place-items-center rounded-xl ${tone}`}>
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <Subheading as="h2">{title}</Subheading>
                  <BodyText className="mt-2 text-sm leading-6 text-muted">
                    {description}
                  </BodyText>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-secondary-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <Overline className="mb-3">Designed for the whole team</Overline>
              <SectionHeading>A shared view from first conversation to final decision.</SectionHeading>
              <BodyText className="mt-4 text-secondary-700">
                HireTrack brings roles, candidates, interviews, and team feedback into one understandable process.
              </BodyText>
            </div>
            <Card className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
              {[
                ['For recruiters', 'Spend less time coordinating updates and more time building relationships.'],
                ['For candidates', 'Make each step easier to understand with a more consistent experience.'],
              ].map(([title, description]) => (
                <div key={title}>
                  <Subheading as="h2">{title}</Subheading>
                  <BodyText className="mt-2 text-sm leading-6 text-muted">
                    {description}
                  </BodyText>
                </div>
              ))}
            </Card>
          </div>
        </section>

        <section className="px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <SectionHeading>Make room for better hiring conversations.</SectionHeading>
            <BodyText className="mt-4 text-secondary-700">
              See how a shared workspace can help your team bring every next step into focus.
            </BodyText>
            <Button as={Link} className="mt-7" to="/dashboard" size="lg">
              View the demo dashboard
            </Button>
          </div>
        </section>
      </main>
    </PublicLayout>
  )
}

export default FeaturesPage
