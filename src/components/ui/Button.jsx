import { Spinner } from './Spinner.jsx'
import classNames from '../../utils/classNames.js'

const variants = {
  primary:
    'bg-primary-600 text-white shadow-sm hover:bg-primary-700 active:bg-primary-800 focus-visible:outline-primary-700',
  secondary:
    'bg-secondary-100 text-secondary-900 hover:bg-secondary-200 active:bg-secondary-300 focus-visible:outline-secondary-700',
  outline:
    'border border-border bg-surface text-secondary-700 hover:bg-secondary-50 active:bg-secondary-100 focus-visible:outline-primary-700',
  danger:
    'bg-danger-700 text-white shadow-sm hover:bg-danger-800 active:bg-danger-800 focus-visible:outline-danger-700',
}

const sizes = {
  xs: 'h-7 px-2.5 text-xs',
  sm: 'h-9 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-base',
}

function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  className,
  children,
  ...props
}) {
  const typeProps = Component === 'button' ? { type } : {}

  return (
    <Component
      {...props}
      {...typeProps}
      disabled={Component === 'button' ? disabled || loading : undefined}
      aria-busy={loading || undefined}
      className={classNames(
        'inline-flex shrink-0 items-center justify-center gap-2 rounded-control font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {loading && <Spinner size="sm" decorative />}
      {children}
    </Component>
  )
}

export { Button }
