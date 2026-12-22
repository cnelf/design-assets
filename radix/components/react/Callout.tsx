import type { ReactNode } from 'react'

export type CalloutTone = 'info' | 'success' | 'warning' | 'danger'

export interface CalloutProps {
  tone?: CalloutTone
  title?: ReactNode
  children: ReactNode
  className?: string
}

export function Callout({ tone = 'info', title, children, className }: CalloutProps) {
  return (
    <div
      className={['ra-callout', `ra-callout--${tone}`, className].filter(Boolean).join(' ')}
      role={tone === 'danger' ? 'alert' : 'status'}
    >
      {title ? <span className="ra-callout__title">{title}</span> : null}
      <span>{children}</span>
    </div>
  )
}
