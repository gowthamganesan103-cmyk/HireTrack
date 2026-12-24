import { ArrowLeft, BriefcaseBusiness } from 'lucide-react'
import { Link } from 'react-router-dom'

function ModulePage({ title }) {
  return (
    <section className="module-placeholder">
      <div className="module-icon"><BriefcaseBusiness size={22} aria-hidden="true" /></div>
      <p className="eyebrow">WORKSPACE</p>
      <h1>{title}</h1>
      <p>This workspace is ready for the next HireTrack feature increment.</p>
      <Link className="text-link" to="/">
        <ArrowLeft size={15} aria-hidden="true" /> Back to overview
      </Link>
    </section>
  )
}

export default ModulePage
