import classNames from '../../utils/classNames.js'

const variants = {
  neutral: 'bg-secondary-100 text-secondary-700',
  primary: 'bg-primary-50 text-primary-700',
  success: 'bg-success-50 text-success-800',
  warning: 'bg-warning-100 text-warning-800',
  danger: 'bg-danger-50 text-danger-700',
}

function Badge({ variant = 'neutral', className, children, ...props }) {
  return (
    <span
      {...props}
      className={classNames(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold leading-5',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}

export { Badge }
