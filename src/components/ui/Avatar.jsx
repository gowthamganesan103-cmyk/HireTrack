import classNames from '../../utils/classNames.js'

const sizes = {
  xs: 'size-6 text-[10px]',
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-12 text-base',
}

const tones = {
  primary: 'bg-primary-100 text-primary-700',
  secondary: 'bg-secondary-100 text-secondary-700',
  success: 'bg-success-100 text-success-800',
  warning: 'bg-warning-100 text-warning-800',
  danger: 'bg-danger-100 text-danger-700',
  warm: 'bg-accent-100 text-accent-700',
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase()
}

function Avatar({
  name,
  src,
  size = 'md',
  tone = 'primary',
  shape = 'circle',
  className,
}) {
  const shapeClass = shape === 'square' ? 'rounded-control' : 'rounded-full'
  const avatarClass = classNames(
    'inline-grid shrink-0 place-items-center overflow-hidden object-cover font-semibold',
    sizes[size],
    tones[tone],
    shapeClass,
    className,
  )

  if (src) {
    return <img className={avatarClass} src={src} alt={name} />
  }

  return (
    <span className={avatarClass} role="img" aria-label={name}>
      {getInitials(name)}
    </span>
  )
}

export { Avatar }
