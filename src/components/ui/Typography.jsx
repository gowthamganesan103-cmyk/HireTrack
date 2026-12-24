import classNames from '../../utils/classNames.js'

const variants = {
  page: 'type-page-heading max-[480px]:text-2xl max-[480px]:leading-8',
  section: 'type-section-heading',
  subheading: 'type-subheading',
  body: 'type-body',
  muted: 'type-body-muted',
  label: 'type-label',
  caption: 'type-caption',
  overline: 'type-overline',
}

function Typography({
  as: Component = 'p',
  variant = 'body',
  className,
  children,
  ...props
}) {
  return (
    <Component
      {...props}
      className={classNames(variants[variant], className)}
    >
      {children}
    </Component>
  )
}

function PageHeading(props) {
  return <Typography as="h1" variant="page" {...props} />
}

function SectionHeading(props) {
  return <Typography as="h2" variant="section" {...props} />
}

function Subheading(props) {
  return <Typography as="h3" variant="subheading" {...props} />
}

function BodyText({ muted = false, ...props }) {
  return <Typography variant={muted ? 'muted' : 'body'} {...props} />
}

function Caption(props) {
  return <Typography as="span" variant="caption" {...props} />
}

function Overline(props) {
  return <Typography as="p" variant="overline" {...props} />
}

export {
  BodyText,
  Caption,
  Overline,
  PageHeading,
  SectionHeading,
  Subheading,
  Typography,
}
