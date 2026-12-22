import type { ReactNode } from 'react'

export interface FieldProps {
  label: string
  htmlFor: string
  hint?: string
  error?: string
  optional?: boolean
  children: ReactNode
  className?: string
}

/** Form field shell: label + control + hint/error. Control owns the input id. */
export function Field({ label, htmlFor, hint, error, optional, children, className }: FieldProps) {
  const describedBy = error ? `${htmlFor}-error` : hint ? `${htmlFor}-hint` : undefined
  return (
    <div className={['ra-field', className].filter(Boolean).join(' ')}>
      <label className="ra-field__label" htmlFor={htmlFor}>
        {label}
        {optional ? <small>可选</small> : null}
      </label>
      {children}
      {error ? (
        <p className="ra-field__error" id={`${htmlFor}-error`} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="ra-field__hint" id={describedBy}>
          {hint}
        </p>
      ) : null}
    </div>
  )
}
