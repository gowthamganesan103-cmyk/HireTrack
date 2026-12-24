import { Search } from 'lucide-react'
import { useId } from 'react'
import classNames from '../../utils/classNames.js'

const controlClasses =
  'block w-full rounded-control border border-border bg-surface px-3 py-2 text-sm leading-5 text-text shadow-sm placeholder:text-muted transition-colors focus-visible:border-primary-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-600 disabled:cursor-not-allowed disabled:bg-secondary-50 disabled:text-muted aria-invalid:border-danger-700 aria-invalid:focus-visible:outline-danger-700'

function TextInput({
  id,
  label,
  helperText,
  error,
  className,
  required = false,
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
        {required && <span className="ml-1 text-danger-700" aria-hidden="true">*</span>}
      </label>
      <input
        {...props}
        id={controlId}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className={classNames(controlClasses, className)}
      />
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

function SearchInput({
  id,
  label = 'Search',
  placeholder = 'Search...',
  shortcut,
  className,
  ...props
}) {
  const generatedId = useId()

  return (
    <label
      className={classNames(
        'global-search flex h-9 w-[230px] items-center gap-2 rounded-control border border-border px-2.5 text-muted transition-colors focus-within:border-primary-600 focus-within:ring-2 focus-within:ring-primary-100 max-[760px]:w-[34px] max-[760px]:justify-center max-[760px]:border-transparent',
        className,
      )}
      htmlFor={id ?? generatedId}
    >
      <Search className="shrink-0" size={16} aria-hidden="true" />
      <input
        {...props}
        id={id ?? generatedId}
        type="search"
        aria-label={label}
        placeholder={placeholder}
        className="w-full min-w-0 border-0 bg-transparent text-xs text-text outline-none placeholder:text-muted max-[760px]:hidden"
      />
      {shortcut && (
        <kbd className="shrink-0 rounded border border-border px-1 text-[10px] text-muted max-[760px]:hidden">
          {shortcut}
        </kbd>
      )}
    </label>
  )
}

export { SearchInput, TextInput, controlClasses }
