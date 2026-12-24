import { Link } from 'react-router-dom'
import { BodyText, Overline, PageHeading } from '../components/ui/index.js'

function NotFoundPage() {
  return (
    <section className="module-placeholder not-found">
      <Overline className="eyebrow">404 · PAGE NOT FOUND</Overline>
      <PageHeading>We can&apos;t find that page</PageHeading>
      <BodyText className="module-description" muted>
        The page may have moved or the address may be incorrect.
      </BodyText>
      <Link className="text-link" to="/dashboard">Return to overview</Link>
    </section>
  )
}

export default NotFoundPage
