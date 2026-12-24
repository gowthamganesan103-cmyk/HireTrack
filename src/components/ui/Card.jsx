import classNames from '../../utils/classNames.js'

function Card({ as: Component = 'div', className, children, ...props }) {
  return (
    <Component
      {...props}
      className={classNames(
        'rounded-card border border-border bg-surface p-card shadow-card',
        className,
      )}
    >
      {children}
    </Component>
  )
}

function CardHeader({ className, children, ...props }) {
  return (
    <div
      {...props}
      className={classNames('flex items-start justify-between gap-3', className)}
    >
      {children}
    </div>
  )
}

function CardTitle({ as: Component = 'h2', className, children, ...props }) {
  return (
    <Component
      {...props}
      className={classNames('text-section text-text', className)}
    >
      {children}
    </Component>
  )
}

function CardDescription({ className, children, ...props }) {
  return (
    <p {...props} className={classNames('text-sm leading-5 text-muted', className)}>
      {children}
    </p>
  )
}

export { Card, CardDescription, CardHeader, CardTitle }
