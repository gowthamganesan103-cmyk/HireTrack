import { useState } from 'react'
import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  BodyText,
  Button,
  Card,
  Overline,
  PageHeading,
  SectionHeading,
  TextInput,
  Textarea,
} from '../components/ui/index.js'
import PublicLayout from '../components/layout/PublicLayout.jsx'
import { isValidEmailAddress } from '../utils/validation.js'

const initialValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Enter your email address.'
  } else if (!isValidEmailAddress(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.subject.trim()) errors.subject = 'Enter a subject.'
  if (!values.message.trim()) errors.message = 'Enter a message.'
  return errors
}

function ContactPage() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submission, setSubmission] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setSubmission(null)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSubmission({
        type: 'error',
        message: 'Please review the highlighted fields and try again.',
      })
      return
    }

    setSubmission({
      type: 'success',
      message: 'Thanks for reaching out. This is a demo form, so your message was not sent or stored.',
    })
  }

  return (
    <PublicLayout pageTitle="Contact">
      <main>
        <section className="bg-gradient-to-br from-primary-50 via-surface to-secondary-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <Overline className="mb-4">Contact</Overline>
            <PageHeading className="public-page-title">
              Let&apos;s make your next hiring step clearer.
            </PageHeading>
            <BodyText className="mx-auto mt-5 max-w-2xl text-secondary-700">
              Have a question about the HireTrack demo? Send a note using the sample form or review the demo contact details below.
            </BodyText>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <aside>
              <Overline className="mb-3">Demo contact details</Overline>
              <SectionHeading>Sample contact channels.</SectionHeading>
              <BodyText className="mt-3 text-secondary-700">
                The contact details below are fictional examples for this frontend demo and are not monitored.
              </BodyText>
              <Card className="mt-6 grid gap-5 p-5 sm:p-6">
                <ContactDetail
                  icon={Mail}
                  label="Email"
                  value="hello@hiretrack.example"
                  href="mailto:hello@hiretrack.example"
                />
                <ContactDetail
                  icon={Phone}
                  label="Phone"
                  value="+1 (555) 010-0100"
                  href="tel:+15550100100"
                />
                <ContactDetail
                  icon={MapPin}
                  label="Location"
                  value="Remote-first · Demo details"
                />
                <ContactDetail
                  icon={Clock3}
                  label="Availability"
                  value="Weekdays · Sample hours"
                />
              </Card>
              <BodyText className="mt-4 text-xs text-muted">
                These details are placeholders and do not represent a real office or support service.
              </BodyText>
            </aside>

            <Card className="p-5 sm:p-8">
              <SectionHeading>Send a message</SectionHeading>
              <BodyText className="mt-2 text-sm text-muted">
                The form validates in your browser only. It will not submit to a server.
              </BodyText>
              <form className="mt-6 grid gap-4" noValidate onSubmit={handleSubmit}>
                <TextInput
                  autoComplete="name"
                  error={errors.name}
                  label="Name"
                  name="name"
                  onChange={handleChange}
                  required
                  value={values.name}
                />
                <TextInput
                  autoComplete="email"
                  error={errors.email}
                  label="Email"
                  name="email"
                  onChange={handleChange}
                  required
                  type="email"
                  value={values.email}
                />
                <TextInput
                  error={errors.subject}
                  label="Subject"
                  name="subject"
                  onChange={handleChange}
                  required
                  value={values.subject}
                />
                <Textarea
                  error={errors.message}
                  label="Message"
                  name="message"
                  onChange={handleChange}
                  required
                  rows={5}
                  value={values.message}
                />
                {submission && (
                  <p
                    className={`rounded-control p-3 text-sm ${submission.type === 'error' ? 'bg-danger-50 text-danger-700' : 'bg-success-50 text-success-800'}`}
                    role={submission.type === 'error' ? 'alert' : 'status'}
                  >
                    {submission.message}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-3">
                  <Button type="submit">Send demo message</Button>
                  <BodyText className="text-xs text-muted">
                    Nothing is sent or saved.
                  </BodyText>
                </div>
              </form>
            </Card>
          </div>
          <p className="mx-auto mt-8 max-w-7xl text-sm text-muted">
            Looking for the platform overview?{' '}
            <Link className="font-semibold text-primary-700 hover:text-primary-800" to="/features">
              Explore HireTrack features
            </Link>
            .
          </p>
        </section>
      </main>
    </PublicLayout>
  )
}

function ContactDetail({ icon: Icon, label, value, href }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-50 text-primary-700">
        <Icon size={18} aria-hidden="true" />
      </span>
      <div>
        <p className="m-0 text-sm font-semibold text-secondary-900">{label}</p>
        {href ? (
          <a className="mt-1 inline-block text-sm text-primary-700 hover:text-primary-800" href={href}>
            {value}
          </a>
        ) : (
          <p className="m-0 mt-1 text-sm text-muted">{value}</p>
        )}
      </div>
    </div>
  )
}

export default ContactPage
