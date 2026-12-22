import type { HTMLAttributes, ReactNode } from 'react'

export type LabelTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'

export interface LabelProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: LabelTone
  children: ReactNode
}

export function Label({ tone = 'neutral', children, className, ...rest }: LabelProps) {
  return (
    <span
      className={['pr-label', `pr-label--${tone}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </span>
  )
}
