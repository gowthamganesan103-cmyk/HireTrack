import { useState } from 'react'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Avatar,
  Badge,
  BodyText,
  Button,
  Card,
  Overline,
  PageHeading,
  Subheading,
  TextInput,
} from '../components/ui/index.js'
import { clearAuthSession, getStoredToken, getStoredUser, saveAuthSession } from '../utils/auth.js'
import { isValidEmailAddress } from '../utils/validation.js'

const defaultProfile = {
  fullName: 'Alex Morgan',
  email: 'alex.morgan@hiretrack.dev',
  phone: '+1 (555) 014-8920',
  role: 'RECRUITER',
}

function ProfilePage() {
  const initialUser = getStoredUser() ?? defaultProfile
  const [form, setForm] = useState({
    fullName: initialUser.fullName || defaultProfile.fullName,
    email: initialUser.email || defaultProfile.email,
    phone: initialUser.phone || '',
  })
  const [errors, setErrors] = useState({})
  const [statusMessage, setStatusMessage] = useState('')
  const roleLabel = initialUser.role || defaultProfile.role

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
    setStatusMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Full name must be at least 2 characters.'
    } else if (form.fullName.trim().length > 120) {
      nextErrors.fullName = 'Full name must not exceed 120 characters.'
    }

    if (!isValidEmailAddress(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (form.phone.trim().length > 30) {
      nextErrors.phone = 'Phone number must not exceed 30 characters.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const updatedUser = {
      ...initialUser,
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      role: roleLabel,
    }
    saveAuthSession(getStoredToken(), updatedUser)
    setStatusMessage('Profile changes saved to your local session.')
  }

  function handleResetSession() {
    clearAuthSession()
    setForm({
      fullName: defaultProfile.fullName,
      email: defaultProfile.email,
      phone: defaultProfile.phone,
    })
    setErrors({})
    setStatusMessage('Local session cleared.')
  }

  return (
    <div className="grid gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Overline className="mb-2">ACCOUNT SETTINGS · SESSION PROFILE</Overline>
          <PageHeading>Profile</PageHeading>
          <BodyText className="mt-2 text-secondary-700">
            Manage your display details and workspace contact information.
          </BodyText>
        </div>
        <Link className="text-link shrink-0" to="/dashboard">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to overview
        </Link>
      </header>

      <Card className="p-6">
        <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-border pb-5">
          <Avatar name={form.fullName || 'HireTrack User'} size="md" tone="warm" />
          <div>
            <Subheading as="h2">{form.fullName || 'HireTrack User'}</Subheading>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted">{form.email}</span>
              <Badge variant="neutral">{roleLabel}</Badge>
            </div>
          </div>
        </div>

        <form className="grid max-w-xl gap-4" noValidate onSubmit={handleSubmit}>
          <TextInput
            error={errors.fullName}
            label="Full name"
            onChange={(event) => handleChange('fullName', event.target.value)}
            value={form.fullName}
          />
          <TextInput
            error={errors.email}
            label="Email address"
            onChange={(event) => handleChange('email', event.target.value)}
            type="email"
            value={form.email}
          />
          <TextInput
            error={errors.phone}
            helperText="Optional contact number for interview coordination."
            label="Phone number"
            onChange={(event) => handleChange('phone', event.target.value)}
            type="tel"
            value={form.phone}
          />

          {statusMessage && (
            <p
              className="flex items-center gap-2 text-sm font-medium text-success-700"
              role="status"
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              {statusMessage}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <Button size="sm" type="submit">Save profile</Button>
            <Button onClick={handleResetSession} size="sm" type="button" variant="outline">
              Clear session
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default ProfilePage
