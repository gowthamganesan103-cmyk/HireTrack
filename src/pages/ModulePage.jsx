import { ArrowLeft, BriefcaseBusiness } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BodyText, Overline, PageHeading } from '../components/ui/index.js'

function ModulePage({ title }) {
  return (
    <section className="module-placeholder">
      <div className="module-icon"><BriefcaseBusiness size={22} aria-hidden="true" /></div>
      <Overline className="eyebrow">WORKSPACE</Overline>
      <PageHeading>{title}</PageHeading>
      <BodyText className="module-description" muted>
        This workspace is ready for the next HireTrack feature increment.
      </BodyText>
      <Link className="text-link" to="/dashboard">
        <ArrowLeft size={15} aria-hidden="true" /> Back to overview
      </Link>
    </section>
  )
}

export default ModulePage
