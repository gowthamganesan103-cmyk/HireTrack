import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="module-placeholder not-found">
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1>We can&apos;t find that page</h1>
      <p>The page may have moved or the address may be incorrect.</p>
      <Link className="text-link" to="/">Return to overview</Link>
    </section>
  )
}

export default NotFoundPage
