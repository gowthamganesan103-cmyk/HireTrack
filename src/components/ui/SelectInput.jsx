import { useId } from 'react'
import classNames from '../../utils/classNames.js'
import { controlClasses } from './Input.jsx'

function SelectInput({
  id,
  label,
  helperText,
  error,
  className,
  children,
  ...props
}) {
  const generatedId = useId()
  const controlId = id ?? generatedId
  const helperId = helperText ? `${controlId}-help` : undefined
  const errorId = error ? `${controlId}-error` : undefined
  const describedBy = [helperId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="grid gap-1.5">
      <label className="text-label text-secondary-700" htmlFor={controlId}>
        {label}
      </label>
      <select
        {...props}
        id={controlId}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className={classNames(controlClasses, 'min-h-10 appearance-none', className)}
      >
        {children}
      </select>
      {helperText && (
        <p className="text-xs leading-5 text-muted" id={helperId}>
          {helperText}
        </p>
      )}
      {error && (
        <p className="text-xs leading-5 text-danger-700" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export { SelectInput }
