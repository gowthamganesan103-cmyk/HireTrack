import classNames from '../../utils/classNames.js'

const sizes = {
  sm: 'size-4 border-2',
  md: 'size-5 border-2',
  lg: 'size-7 border-[3px]',
}

function Spinner({
  label = 'Loading',
  size = 'md',
  decorative = false,
  className,
}) {
  return (
    <span
      className={classNames(
        'inline-block animate-spin rounded-full border-current border-r-transparent',
        sizes[size],
        className,
      )}
      role={decorative ? undefined : 'status'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
    >
      {!decorative && <span className="sr-only">{label}</span>}
    </span>
  )
}

export { Spinner }
