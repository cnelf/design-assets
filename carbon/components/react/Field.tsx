import {
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from 'react'

export interface FieldProps {
  label: string
  htmlFor: string
  hint?: string
  error?: string
  optional?: boolean
  children: ReactNode
  className?: string
}

/** Form field shell: label + control + hint/error with automatic described-by wiring. */
export function Field({
  label,
  htmlFor,
  hint,
  error,
  optional = false,
  children,
  className,
}: FieldProps) {
  const describedBy = error ? htmlFor + '-error' : hint ? htmlFor + '-hint' : undefined
  let control = children
  if (isValidElement(children) && describedBy) {
    const element = children as ReactElement<Record<string, unknown>>
    const existing = typeof element.props['aria-describedby'] === 'string'
      ? element.props['aria-describedby']
      : ''
    control = cloneElement(element, {
      'aria-describedby': [existing, describedBy].filter(Boolean).join(' '),
      'aria-invalid': error ? true : element.props['aria-invalid'],
    })
  }
  return (
    <div className={['cb-field', className].filter(Boolean).join(' ')}>
      <label className="cb-field__label" htmlFor={htmlFor}>
        {label}
        {optional ? <span className="cb-field__optional">Optional</span> : null}
      </label>
      {control}
      {error ? (
        <p className="cb-field__error" id={htmlFor + '-error'} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="cb-field__hint" id={htmlFor + '-hint'}>
          {hint}
        </p>
      ) : null}
    </div>
  )
}
