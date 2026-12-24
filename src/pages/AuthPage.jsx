import { useState } from 'react'
import { ArrowLeft, BriefcaseBusiness } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, BodyText, Button, Card, PageHeading, TextInput } from '../components/ui/index.js'

function AuthPage({ mode }) {
  const isRegister = mode === 'register'
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="grid min-h-screen place-items-center bg-background px-4 py-10">
      <div className="w-full max-w-md">
        <Link className="mb-8 inline-flex items-center gap-2 font-bold text-secondary-900" to="/" aria-label="HireTrack home">
          <span className="grid size-9 place-items-center rounded-xl bg-primary-600 text-white">
            <BriefcaseBusiness size={19} aria-hidden="true" />
          </span>
          <span className="text-xl">HireTrack</span>
        </Link>
        <Card className="p-6 sm:p-8">
          <Badge variant="warning" className="mb-5">Mock authentication · Demo only</Badge>
          <PageHeading className="text-2xl">
            {isRegister ? 'Create your workspace' : 'Welcome back'}
          </PageHeading>
          <BodyText className="mt-2 text-sm text-muted">
            {isRegister
              ? 'Set up a sample account experience. No account will be created.'
              : 'This sign-in screen is a frontend demo. No credentials are sent or saved.'}
          </BodyText>
          <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
            {isRegister && <TextInput autoComplete="name" label="Full name" name="name" required />}
            <TextInput autoComplete="email" label="Work email" name="email" required type="email" />
            <TextInput
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              label="Password"
              name="password"
              required
              type="password"
            />
            {isRegister && (
              <label className="grid gap-1.5">
                <span className="type-label">I&apos;m joining as</span>
                <select className="h-10 rounded-control border border-border bg-surface px-3 text-sm text-text focus-visible:outline-2 focus-visible:outline-primary-700" defaultValue="recruiter" name="role">
                  <option value="recruiter">Recruiter</option>
                  <option value="candidate">Candidate</option>
                </select>
              </label>
            )}
            <Button type="submit" className="mt-1 w-full">
              {isRegister ? 'Create demo account' : 'Sign in to demo'}
            </Button>
          </form>
          {submitted && (
            <p className="mt-4 rounded-control bg-warning-50 p-3 text-sm text-warning-800" role="status">
              This is a UI-only demo. No account was created and no credentials were sent or saved.
            </p>
          )}
          <p className="mt-5 text-sm text-muted">
            {isRegister ? 'Already have a demo account?' : 'New to HireTrack?'}{' '}
            <Link className="font-semibold text-primary-700 hover:text-primary-800" to={isRegister ? '/login' : '/register'}>
              {isRegister ? 'Log in' : 'Create an account'}
            </Link>
          </p>
        </Card>
        <Link className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary-700" to="/">
          <ArrowLeft size={16} aria-hidden="true" /> Back to HireTrack
        </Link>
      </div>
    </main>
  )
}

export default AuthPage
