import { Inbox } from 'lucide-react'
import classNames from '../../utils/classNames.js'

function EmptyState({
  title,
  description,
  action,
  icon = <Inbox size={22} strokeWidth={1.7} />,
  className,
}) {
  return (
    <section
      className={classNames(
        'grid justify-items-center gap-3 rounded-card border border-dashed border-border bg-surface px-6 py-10 text-center',
        className,
      )}
    >
      <span className="grid size-11 place-items-center rounded-full bg-primary-50 text-primary-700" aria-hidden="true">
        {icon}
      </span>
      <div className="grid gap-1.5">
        <h2 className="text-label text-text">{title}</h2>
        {description && <p className="max-w-md text-sm leading-5 text-muted">{description}</p>}
      </div>
      {action}
    </section>
  )
}

export { EmptyState }
