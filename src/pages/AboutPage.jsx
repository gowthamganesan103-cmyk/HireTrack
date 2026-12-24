import {
  ArrowRight,
  BriefcaseBusiness,
  HeartHandshake,
  Lightbulb,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BodyText, Button, Card, Overline, PageHeading, SectionHeading, Subheading } from '../components/ui/index.js'
import PublicLayout from '../components/layout/PublicLayout.jsx'

function AboutPage() {
  return (
    <PublicLayout pageTitle="About">
      <main>
        <section className="bg-gradient-to-br from-primary-50 via-surface to-secondary-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <Overline className="mb-4">About HireTrack</Overline>
            <PageHeading className="public-page-title">
              Hiring works better when people move forward together.
            </PageHeading>
            <BodyText className="mx-auto mt-5 max-w-2xl text-secondary-700">
              HireTrack is a recruitment workspace designed to help teams bring structure and care to the way they find, evaluate, and welcome talent.
            </BodyText>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <Overline className="mb-3">Our purpose</Overline>
              <SectionHeading>Make the hiring process clearer for everyone in it.</SectionHeading>
            </div>
            <div className="grid gap-4">
              <Card className="flex gap-4 p-5 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-700">
                  <Lightbulb size={21} aria-hidden="true" />
                </span>
                <div>
                  <Subheading as="h2">Our mission</Subheading>
                  <BodyText className="mt-2 text-sm leading-6 text-muted">
                    Give hiring teams a thoughtful, shared workspace that helps good decisions happen with better context.
                  </BodyText>
                </div>
              </Card>
              <Card className="flex gap-4 p-5 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-success-50 text-success-800">
                  <HeartHandshake size={21} aria-hidden="true" />
                </span>
                <div>
                  <Subheading as="h2">Our point of view</Subheading>
                  <BodyText className="mt-2 text-sm leading-6 text-muted">
                    Recruiting is a human process. The tools around it should make room for clarity, communication, and respect for people&apos;s time.
                  </BodyText>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="bg-secondary-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <Overline className="mb-3">Who we serve</Overline>
              <SectionHeading>One thoughtful process for recruiters and candidates.</SectionHeading>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Card as="article" className="p-6 sm:p-8">
                <span className="grid size-11 place-items-center rounded-xl bg-primary-50 text-primary-700">
                  <BriefcaseBusiness size={21} aria-hidden="true" />
                </span>
                <Subheading as="h2" className="mt-4">For recruiters</Subheading>
                <BodyText className="mt-2 text-secondary-700">
                  Keep roles, candidate progress, and interview feedback organized so your team can spend more time on meaningful conversations.
                </BodyText>
              </Card>
              <Card as="article" className="p-6 sm:p-8">
                <UsersRound className="text-success-800" size={24} aria-hidden="true" />
                <Subheading as="h2" className="mt-4">For candidates</Subheading>
                <BodyText className="mt-2 text-secondary-700">
                  Make the journey easier to follow, with connected conversations and clearer expectations at each stage.
                </BodyText>
              </Card>
            </div>
            <div className="mt-10 text-center">
              <Button as={Link} to="/features" variant="outline">
                Explore platform features <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </PublicLayout>
  )
}

export default AboutPage
