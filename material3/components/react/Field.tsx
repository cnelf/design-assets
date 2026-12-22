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

export function Field({ label, htmlFor, hint, error, optional, children, className }: FieldProps) {
  const describedBy = error ? htmlFor + '-error' : hint ? htmlFor + '-hint' : undefined
  return (
    <div className={['m3-field', className].filter(Boolean).join(' ')}>
      <label className="m3-field__label" htmlFor={htmlFor}>
        {label}
        {optional ? <small>可选</small> : null}
      </label>
      {children}
      {error ? (
        <p className="m3-field__error" id={htmlFor + '-error'} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="m3-field__hint" id={describedBy}>
          {hint}
        </p>
      ) : null}
    </div>
  )
}
